"use strict";
// Original illustrative CPU image generator. No WebGL/WebGPU, network, geometry mutation or measurement.
const ShaderLab = (() => {
  const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
  const srgb = x => { x = clamp(x); return x <= .0031308 ? 12.92*x : 1.055*Math.pow(x, 1/2.4)-.055; };
  const unit = a => { const n = Math.hypot(...a); return a.map(x => x/n); };
  const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
  function normal(x,y) {
    const r2 = x*x + y*y;
    return r2 > 1 ? null : [x, y, Math.sqrt(Math.max(0, 1-r2))];
  }
  function parameters(angle, rough, texture) {
    if (![angle,rough,texture].every(Number.isFinite)) throw new TypeError("Finite controls required");
    const a=clamp(angle,-180,180)*Math.PI/180;
    const l=unit([Math.cos(a)*.83,Math.sin(-a)*.83,.55]);
    return {l,h:unit([l[0],l[1],l[2]+1]),rough:clamp(rough,.1,.9),texture:clamp(texture)};
  }
  function shade(x,y,stage,p) {
    if (!Number.isInteger(stage) || stage<0 || stage>4) throw new RangeError("Invalid stage");
    const n=normal(x,y);
    if (!n) return null;
    const base=[.45,.22,.12], nl=clamp(dot(n,p.l)), nh=clamp(dot(n,p.h));
    if (stage===0) return {rgb:base.map(srgb),nl,nh};
    if (stage===1) return {rgb:n.map(v=>v*.5+.5),nl,nh}; // visual encoding, not albedo
    // Diffuse with constant illustrative fill; not a physically calibrated BRDF.
    const diffuse=.13+.87*nl;
    const exponent=4+156*Math.pow(1-p.rough,3);
    const gloss=stage>=3 && nl>0 ? .48*Math.pow(nh,exponent)*(1-.55*p.rough) : 0;
    // Bounded deterministic color noise, continuous at this toy scale. No displacement.
    const wave=(Math.sin(37*x+19*y+5*Math.sin(3*y))*Math.sin(27*y-11*x)+.45*Math.sin(61*x-29*y))/1.45;
    const texture=stage===4 ? 1+.22*p.texture*wave : 1;
    return {rgb:base.map(v=>srgb(v*texture*diffuse+gloss)),nl,nh};
  }
  function render(w,h,stage,p) {
    if (!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w*h>1048576) throw new RangeError("Bounded dimensions required");
    const out=new Uint8ClampedArray(w*h*4), radius=Math.min(w,h)*.39;
    for(let j=0;j<h;j++) for(let i=0;i<w;i++) {
      const x=(i+.5-w/2)/radius, y=(h/2-j-.5)/radius;
      const s=shade(x,y,stage,p), k=(j*w+i)*4;
      const rgb=s ? s.rgb.map(c=>255*c) : [19,32,47];
      out[k]=rgb[0];out[k+1]=rgb[1];out[k+2]=rgb[2];out[k+3]=255;
    }
    return out;
  }
  return Object.freeze({normal,parameters,shade,render});
})();
if (typeof module !== "undefined" && module.exports) module.exports=ShaderLab;
if (typeof document !== "undefined") {
  const $=id=>document.getElementById(id), c=$("scene"), g=c.getContext("2d");
  const L=globalThis.ShaderLabLocale;
  let stage=0;
  const redraw=()=>{
    const p=ShaderLab.parameters(Number($("angle").value),Number($("rough").value),Number($("texture").value));
    $("angleOut").value=$("angle").value+"°";
    $("roughOut").value=Number($("rough").value).toFixed(2);
    $("textureOut").value=Number($("texture").value).toFixed(2);
    const pixels=ShaderLab.render(c.width,c.height,stage,p);
    g.putImageData(new ImageData(pixels,c.width,c.height),0,0);
    $("desc").textContent=L.desc[stage];
    c.setAttribute("aria-label", L.stages[stage]+": "+L.desc[stage]);
    $("sample").textContent=L.pixel+": N=(0.6, 0, 0.8)  ·  max(N·L, 0) = "+ShaderLab.shade(.6,0,stage,p).nl.toFixed(3);
    for(const b of document.querySelectorAll("[data-step]")) b.setAttribute("aria-pressed",String(Number(b.dataset.step)===stage));
  };
  for(const b of document.querySelectorAll("[data-step]")) b.addEventListener("click",()=>{stage=Number(b.dataset.step);redraw();});
  for(const id of ["angle","rough","texture"]) $(id).addEventListener("input",redraw);
  $("reset").addEventListener("click",()=>{
    stage=0;$("angle").value=-45;$("rough").value=.35;$("texture").value=.65;redraw();
  });
  redraw();
}
