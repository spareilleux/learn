const finite=(x,name)=>{if(!Number.isFinite(x))throw new RangeError(name);return x;};
export function perspectiveWeights(weights,w){
  if(weights.length!==3||w.length!==3||weights.some(x=>!Number.isFinite(x)||x<0)||w.some(x=>!Number.isFinite(x)||x<=0))throw new RangeError("interpolation");
  const factors=weights.map((v,i)=>v/w[i]);const sum=factors.reduce((a,b)=>a+b,0);
  if(sum<=0)throw new RangeError("zero sum");
  return factors.map(v=>v/sum);
}
export function depthStep(n,f,d){
  finite(n,"near");finite(f,"far");finite(d,"distance");
  if(n<=0||f<=n||d<n||d>f)throw new RangeError("depth");
  return 2**-24*d*d*(f-n)/(f*n); // nominal near z=1 float spacing
}
export function pixelScale(height,fovDegrees,d,zoom){
  [height,fovDegrees,d,zoom].forEach(x=>finite(x,"projection"));
  if(height<=0||fovDegrees<=0||fovDegrees>=180||d<=0||zoom<=0)throw new RangeError("projection domain");
  return height*zoom/(2*Math.tan(fovDegrees*Math.PI/360)*d);
}
export function shadowTexel(width,resolution,pxPerM){
  [width,resolution,pxPerM].forEach(x=>finite(x,"shadow"));
  if(width<=0||!Number.isInteger(resolution)||resolution<1||pxPerM<=0)throw new RangeError("shadow domain");
  const metres=width/resolution;return {metres,pixels:metres*pxPerM};
}
export function filteredContrast(footprint){
  finite(footprint,"footprint");if(footprint<0)throw new RangeError("negative footprint");
  const t=Math.min(1,Math.max(0,(footprint-.25)/.75));
  return 1-t*t*(3-2*t);
}
export function diffuseFactor(degrees){
  finite(degrees,"angle");if(degrees<0||degrees>180)throw new RangeError("angle");
  return .12+.88*Math.max(0,Math.cos(degrees*Math.PI/180));
}
export function detailMultiplier(strength,visible,micro){
  [strength,visible,micro].forEach(x=>finite(x,"detail"));
  if(visible<0||visible>1||micro < -1||micro>1)throw new RangeError("detail");
  return 1+Math.max(0,Math.min(.12,strength))*visible*micro;
}
export function groupsAndGuards(n,local=64){
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(local)||n<0||local<1||n>2**31-1)throw new RangeError("dispatch");
  const groups=Math.ceil(n/local);return {groups,guards:groups*local-n};
}
