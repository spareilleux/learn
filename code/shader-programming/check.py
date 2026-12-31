#!/usr/bin/env python3
"""Offline source-to-SPIR-V checks. No GPU execution; this is not a SPIR-V validator."""
import argparse, hashlib, json, pathlib, struct, subprocess, tempfile

CASES = [
    ("solid.slang","main","fragment",[]), ("solid.frag","main","fragment",[]),
    ("triangle.slang","vertexMain","vertex",[]), ("triangle.slang","fragmentMain","fragment",[]),
    ("triangle.vert","main","vertex",[]), ("triangle.frag","main","fragment",[]),
    ("transform.slang","main","vertex",[(0,0)]), ("transform.vert","main","vertex",[(0,0)]),
    ("uv.slang","main","vertex",[]), ("uv.vert","main","vertex",[]),
    ("normal.slang","main","vertex",[]), ("normal.vert","main","vertex",[]),
    ("texture.slang","main","fragment",[(1,0),(1,1)]), ("texture.frag","main","fragment",[(1,0)]),
    ("lambert.slang","main","fragment",[]), ("lambert.frag","main","fragment",[]),
    ("double.slang","main","compute",[(0,0),(0,1),(0,2)]), ("double.comp","main","compute",[(0,0),(0,1),(0,2)]),
    ("strata.slang","main","fragment",[]), ("strata.frag","main","fragment",[]),
    ("terrain.slang","main","fragment",[]), ("terrain.frag","main","fragment",[]),
    ("array-texture.slang","main","fragment",[(1,0),(1,1)]), ("module-example.slang","main","fragment",[])
]
MODE={"vertex":0,"fragment":4,"compute":5}
def reflection(data):
    if len(data)<20 or len(data)%4: raise ValueError("bad SPIR-V length")
    w=struct.unpack("<"+"I"*(len(data)//4),data)
    if w[0]!=0x07230203: raise ValueError("bad SPIR-V magic")
    sets,bindings,types,variables,entries,groups={}, {}, {}, {}, [], []
    i=5
    while i<len(w):
        n,op=w[i]>>16,w[i]&65535
        if n<1 or i+n>len(w): raise ValueError("invalid instruction size")
        a=w[i+1:i+n]
        if op==15 and len(a)>=2: entries.append(a[0])
        if op==16 and len(a)>=5 and a[1]==17: groups.append(tuple(a[2:5]))
        if op==71 and len(a)>=3:
            if a[1]==33: bindings[a[0]]=a[2]
            if a[1]==34: sets[a[0]]=a[2]
        if op in (25,27,32): types[a[0]]=(op,a[1:])
        if op==59 and len(a)>=3: variables[a[1]]=a[0]
        i+=n
    images=[]
    for var in sets.keys() & bindings.keys():
        ptr=types.get(variables.get(var),None)
        if ptr and ptr[0]==32:
            typ=types.get(ptr[1][1],None)
            if typ and typ[0]==27: typ=types.get(typ[1][0],None)
            if typ and typ[0]==25 and len(typ[1])>=6:
                images.append((sets[var],bindings[var],typ[1][1],typ[1][3]))
    return {"spirv_version":hex(w[1]),"stages":entries,"bindings":sorted((sets[k],bindings[k]) for k in sets.keys()&bindings.keys()),
            "images":sorted(images),"local_size":groups}
def invoke(args):
    return subprocess.run(args,text=True,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,timeout=60)
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--slangc",default="slangc")
    p.add_argument("--glslang",help="optional standalone glslangValidator; otherwise slangc GLSL input")
    p.add_argument("--spirv-val",help="optional standalone SPIR-V validator")
    p.add_argument("--receipt",type=pathlib.Path,help="write a fresh JSON receipt")
    opt=p.parse_args()
    version=invoke([opt.slangc,"-version"])
    if version.returncode: raise SystemExit(version.stdout)
    print("slangc",version.stdout.strip())
    root=pathlib.Path(__file__).resolve().parent/"examples"; rows=[]
    with tempfile.TemporaryDirectory(prefix="learn-shaders-") as tmp:
        out=pathlib.Path(tmp)/"output.spv"
        cases=CASES+([("texture-separate.frag","main","fragment",[(1,0),(1,1)])] if opt.glslang else [])
        for file,entry,stage,expected in cases:
            if out.exists(): out.unlink()
            source=root/file
            if source.suffix!=".slang" and opt.glslang:
                cmd=[opt.glslang,"-V","--target-env","vulkan1.2",str(source),"-o",str(out)]
                compiler="glslangValidator"
            else:
                cmd=[opt.slangc,str(source),"-entry",entry,"-stage",stage,"-target","spirv","-I",str(root),"-o",str(out)]
                if source.suffix!=".slang": cmd[2:2]=["-lang","glsl"]
                compiler="slangc" if source.suffix==".slang" else "slangc GLSL input"
            result=invoke(cmd)
            if result.returncode or not out.is_file(): raise SystemExit(f"FAIL {file}:{entry}\n{result.stdout}")
            data=out.read_bytes()
            r=reflection(data)
            if r["stages"]!=[MODE[stage]] or r["bindings"]!=expected:
                raise SystemExit(f"ABI mismatch {file}:{entry}: {r}")
            if file=="double.slang" or file=="double.comp":
                if r["local_size"]!=[(64,1,1)]: raise SystemExit(f"local size mismatch: {r}")
            if file in ("texture.slang","texture.frag","texture-separate.frag"):
                if (1,0,1,0) not in r["images"]: raise SystemExit(f"2D image mismatch: {r}")
            if file=="array-texture.slang":
                if (1,0,1,1) not in r["images"]: raise SystemExit(f"array image mismatch: {r}")
            validator="NOT_RUN"
            if opt.spirv_val:
                v=invoke([opt.spirv_val,"--target-env","vulkan1.2",str(out)])
                if v.returncode: raise SystemExit(v.stdout)
                validator="PASS"
            rows.append({"file":file,"source_sha256":hashlib.sha256(source.read_bytes()).hexdigest(),"dependencies":{"palette.slang":hashlib.sha256((root/"palette.slang").read_bytes()).hexdigest()} if file=="module-example.slang" else {},"entry":entry,"stage":stage,"compiler":compiler,"sha256":hashlib.sha256(data).hexdigest(),
                "size":len(data),"compiler_output":result.stdout.strip(),"reflection":r,"validator":validator})
            print(f"PASS {file}:{entry} {stage}, bindings={expected}, bytes={len(data)}; validator={validator}")
        if out.exists(): out.unlink()
        bad=invoke([opt.slangc,str(root/"reject-undefined.slang"),"-entry","main","-stage","fragment","-target","spirv","-I",str(root),"-o",str(out)])
        if bad.returncode==0 or out.exists(): raise SystemExit("negative undefined identifier unexpectedly compiled")
        print("PASS negative: undefined identifier rejected")
        receipt={"scope":"offline compile and limited structural reflection; no native GPU execution","slang_version":version.stdout.strip(),
                 "cases":rows,"negative":{"source_sha256":hashlib.sha256((root/"reject-undefined.slang").read_bytes()).hexdigest(),"returncode":bad.returncode,"message":bad.stdout.strip()},"native":"NOT_RUN"}
        if opt.receipt:
            with opt.receipt.open("x",encoding="utf-8") as f: json.dump(receipt,f,indent=2);f.write("\n")
    print(f"{len(rows)} positive compile/ABI cases + 1 negative. Native GPU NOT_RUN.")
if __name__=="__main__": main()
