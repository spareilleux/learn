"use strict";
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), crypto=require('node:crypto');
const base=path.resolve(__dirname,'..','..','public','shader-lab');
const implementation=fs.readFileSync(path.join(base,'lab.js'),'utf8');
const local={exports:{}};
vm.runInThisContext('(function(module,exports){'+implementation+'\n})')(local,local.exports);
const m=local.exports;
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const results=[];
let count=0;
function test(name,fn){fn();count++; results.push(name);}
const p=m.parameters(-45,.35,.65);
const img=s=>m.render(320,256,s,p);
test('normal outside sphere rejected',()=>assert.equal(m.normal(1.2,.1),null));
test('exact center normal',()=>assert.deepEqual(m.normal(0,0),[0,0,1]));
test('normals unit length',()=>{for(let x=-1;x<=1;x+=.05) for(let y=-1;y<=1;y+=.05){const n=m.normal(x,y); if(n)assert.ok(Math.abs(Math.hypot(...n)-1)<1e-12);}});
test('invalid non-finite controls refused',()=>assert.throws(()=>m.parameters(NaN,.5,1),TypeError));
test('invalid stages refused',()=>assert.throws(()=>m.shade(0,0,5,p),RangeError));
test('oversize image refused',()=>assert.throws(()=>m.render(10000,10000,0,p),RangeError));
test('all five deterministic images distinct',()=>{const h=Array.from({length:5},(_,s)=>hash(img(s)));assert.equal(new Set(h).size,5);assert.deepEqual(h,Array.from({length:5},(_,s)=>hash(img(s))));});
test('same analytic geometry/support in all stages',()=>{for(let x=-1.2;x<=1.2;x+=.04) for(let y=-1.2;y<=1.2;y+=.04) for(let s=0;s<5;s++)assert.equal(m.shade(x,y,s,p)===null,m.normal(x,y)===null);});
test('finite bounded RGB for controls and stages',()=>{for(const a of [-180,-45,0,45,180])for(const r of [.1,.9])for(const t of [0,1])for(let s=0;s<5;s++)for(let x=-1;x<=1;x+=.1)for(let y=-1;y<=1;y+=.1){const c=m.shade(x,y,s,m.parameters(a,r,t));if(c)assert.ok(c.rgb.every(v=>Number.isFinite(v)&&v>=0&&v<=1));}});
test('rotating light changes side of illumination',()=>{const r=m.parameters(0,.5,0),l=m.parameters(180,.5,0);assert.ok(m.shade(.6,0,2,r).nl > m.shade(-.6,0,2,r).nl); assert.ok(m.shade(.6,0,2,l).nl < m.shade(-.6,0,2,l).nl);});
test('roughness changes gloss only after stage 2',()=>{const a=m.parameters(-45,.1,0),b=m.parameters(-45,.9,0);assert.deepEqual(m.shade(.25,.25,2,a),m.shade(.25,.25,2,b));assert.notDeepEqual(m.shade(.25,.25,3,a).rgb,m.shade(.25,.25,3,b).rgb);});
test('zero texture equals stage 3 exactly',()=>{const q=m.parameters(-45,.35,0);for(let x=-1;x<=1;x+=.1)for(let y=-1;y<=1;y+=.1)assert.deepEqual(m.shade(x,y,3,q),m.shade(x,y,4,q));});
test('texture only changes RGB not normal/light',()=>{const a=m.parameters(-45,.35,0), b=m.parameters(-45,.35,1);const v=m.shade(.125,.25,4,a),w=m.shade(.125,.25,4,b);assert.notDeepEqual(v.rgb,w.rgb);assert.equal(v.nl,w.nl);assert.equal(v.nh,w.nh);});
for(const lang of ['en','fr','es']){
 test(lang+' actual event handlers with DOM mock: five steps, sliders, reset, labels',()=>{
  const nodes={},buttons=Array.from({length:5},(_,i)=>({dataset:{step:String(i)},attrs:{},listeners:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this.listeners[k]=v}}));
  for(const id of ['angle','rough','texture','angleOut','roughOut','textureOut','desc','sample','reset']) nodes[id]={value:({angle:-45,rough:.35,texture:.65})[id],listeners:{},addEventListener(k,v){this.listeners[k]=v}};
  nodes.scene={width:320,height:256,setAttribute(k,v){this[k]=v},getContext(){return {putImageData(data){nodes.last=hash(data.data)}}}};
  const doc={getElementById:id=>nodes[id],querySelectorAll:()=>buttons};
  const context=vm.createContext({document:doc,ImageData:function(data){this.data=data;}});
  vm.runInContext(fs.readFileSync(path.join(base,lang,'config.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(base,'lab.js'),'utf8'),context);
  const initial=nodes.last;
  for(let s=0;s<5;s++){buttons[s].listeners.click();assert.equal(buttons[s].attrs['aria-pressed'],'true');assert.ok(nodes.desc.textContent);assert.equal(nodes.last,hash(img(s)));}
  nodes.angle.value=40;nodes.angle.listeners.input();assert.notEqual(nodes.last,hash(img(4)));
  nodes.rough.value=.9;nodes.rough.listeners.input(); assert.equal(nodes.roughOut.value,'0.90');
  nodes.texture.value=0;nodes.texture.listeners.input();assert.equal(nodes.textureOut.value,'0.00');
  nodes.reset.listeners.click();assert.equal(nodes.last,initial);assert.equal(buttons[0].attrs['aria-pressed'],'true');
 });
}
console.log(JSON.stringify({kind:'CPU numerical + DOM event mock; not actual browser or GPU',pass:count,checks:results,frame_sha256:Array.from({length:5},(_,s)=>hash(img(s)))},null,2));
