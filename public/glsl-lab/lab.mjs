import {perspectiveWeights,depthStep,pixelScale,shadowTexel,filteredContrast,diffuseFactor} from "./math.mjs";
const el=id=>document.getElementById(id);
const get=id=>Number(el(id).value);
const locale=document.documentElement.lang;
const num=v=>v.toLocaleString(locale,{maximumFractionDigits:4});
function write(id,v){el(id).textContent=v;}
function drawPattern(){
 const c=el("stripes"),ctx=c.getContext("2d");
 const w=c.width,h=c.height,phase=get("foot");
 const contrast=filteredContrast(phase);
 const image=ctx.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const wave=Math.sin(2*Math.PI*(x+.37)*phase*.9);
   const amp=y<h/2?1:contrast;
   const tone=.5+.48*amp*wave;
   const i=(y*w+x)*4;
   image.data.set([Math.round(55+150*tone),Math.round(34+103*tone),Math.round(20+65*tone),255],i);
 }
 ctx.putImageData(image,0,0);
}
function update(){
 const w2=get("w2"),w3=get("w3");
 const p=perspectiveWeights([.2,.3,.5],[1,w2,w3]);
 write("interpolated",p.map(num).join(" / "));
 el("mix").style.backgroundColor="rgb("+p.map(x=>Math.round(x*255)).join(",")+")";
 write("depth",num(depthStep(.1,1600,get("distance"))*1000)+" mm");
 const scale=pixelScale(2160,60,get("distance"),get("zoom"));
 const s=shadowTexel(get("width"),get("resolution"),scale);
 write("shadow",num(s.metres*1000)+" mm / "+num(s.pixels)+" px");
 write("contrast",num(filteredContrast(get("foot"))));
 write("light",num(diffuseFactor(get("angle"))));
 drawPattern();
}
document.querySelectorAll("input").forEach(input=>input.addEventListener("input",update));
update();
