const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,"..","..");
for(const lang of ['en','fr','es']){
 const html=fs.readFileSync(path.join(root,'public','gaussian-splatting-lab',lang+'.html'),'utf8');
 const source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const nodes={};
 for(const m of html.matchAll(/\bid="([^"]+)"/g)) nodes[m[1]]={value:'',attrs:{},textContent:'',events:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,fn){this.events[k]=fn},appendChild(n){this.last=n}};
 for(const [id,value] of Object.entries({zoom:'1',angle:'30',alpha:'.5',order:'red',depth:'3',zoomLod:'1'})) nodes[id].value=value;
 const ctx={document:{documentElement:{lang},getElementById:id=>nodes[id]},Math,Number,String};vm.createContext(ctx);vm.runInContext(source,ctx);
 assert.equal(nodes.inner.attrs.rx,'6');assert.equal(nodes.inner.attrs.ry,'12');
 nodes.zoom.value='4';nodes.zoom.events.input();assert.equal(nodes.inner.attrs.rx,'24');assert.equal(nodes.outer.attrs.ry,'96');assert.equal(nodes.soft.attrs.ry,'134.39999999999998');
 nodes.angle.value='180';nodes.angle.events.input();assert.match(nodes.ellipses.attrs.transform,/rotate\(180\)/);
 assert.equal(nodes.redBar.attrs.width,'83');assert.equal(nodes.blueBar.attrs.width,'41.5');
 nodes.order.value='blue';nodes.order.events.input();assert.equal(nodes.redBar.attrs.width,'41.5');assert.equal(nodes.blueBar.attrs.width,'83');
 nodes.alpha.value='0';nodes.alpha.events.input();assert.equal(nodes.redBar.attrs.width,'0');assert.equal(nodes.transBar.attrs.width,'83');
 nodes.depth.value='8';nodes.depth.events.input();assert.equal(nodes.particle.attrs.opacity,'0.2');
 nodes.depth.value='4';nodes.depth.events.input();assert.equal(nodes.particle.attrs.opacity,'1');
 nodes.zoomLod.value='4';nodes.zoomLod.events.input();assert.equal(nodes.lodBar.attrs.width,'132');
 console.log(lang+': PASS initial, zoom, rotation, order, alpha=0, occlusion, LOD clamp (mock DOM; browser NOT_RUN)');
}
