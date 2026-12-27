// Реальная физика падения лома на весы; наружу идут только ключевые кадры
import * as C from 'cannon-es'; import fs from 'fs';
const w=new C.World({gravity:new C.Vec3(0,-9.8,0)});w.allowSleep=true;w.solver.iterations=40;w.defaultContactMaterial.friction=.55;w.defaultContactMaterial.restitution=.12;
const top=.2,st=(s,p,q)=>{const b=new C.Body({mass:0});b.addShape(s);b.position.set(...p);if(q)b.quaternion.setFromEuler(...q);w.addBody(b)};
st(new C.Box(new C.Vec3(3,.5,3)),[0,top-.5,0]);
for(const [x,z,a,b] of [[.98,0,.1,1],[-.98,0,.1,1],[0,.74,1.2,.1],[0,-.74,1.2,.1]])st(new C.Box(new C.Vec3(a,2,b)),[x,2,z]);
const cyl=(r,h,n=14)=>new C.Cylinder(r,r,h,n),V=(...a)=>new C.Vec3(...a),Q=(x,y,z)=>{const q=new C.Quaternion();q.setFromEuler(x,y,z);return q};
const mk={
 beam:b=>b.addShape(new C.Box(V(.5,.075,.06))),
 radiator:b=>b.addShape(new C.Box(V(.2,.29,.07))),
 wheel:b=>b.addShape(cyl(.27,.19,18)),
 coil:b=>{for(let i=0;i<12;i++){const a=i/12*Math.PI*2;b.addShape(new C.Box(V(.06,.07,.09)),V(Math.cos(a)*.27,0,Math.sin(a)*.27),Q(0,-a,0))}},
 rebar:b=>b.addShape(new C.Box(V(.55,.014,.014))),
 disc:b=>b.addShape(cyl(.15,.05,16)),
 battery:b=>b.addShape(new C.Box(V(.14,.1,.09))),
 pipe:b=>b.addShape(cyl(.028,.8,10)),
 valve:b=>{b.addShape(new C.Box(V(.09,.04,.04)));b.addShape(new C.Box(V(.04,.07,.04)),V(0,.07,0));b.addShape(cyl(.065,.02,10),V(0,.15,0))},
 can:b=>b.addShape(cyl(.036,.12,10))};
// тип, масса, x, z, время, поворот
const L=[['beam',18,-.1,-.45,0,[0,.12,0]],['beam',18,.1,.3,.1,[0,-.3,0]],['radiator',28,-.55,.05,.25,[1.45,.5,0]],['wheel',9,.5,-.2,.4,[.5,0,-.35]],['rebar',2,.1,-.1,.55,[0,.6,.2]],['rebar',2,0,.1,.6,[0,.35,.1]],['rebar',2,.05,.25,.65,[0,-.2,-.1]],['coil',14,-.05,.15,.8,[.25,0,.2]],['disc',8,.62,.4,.95,[.4,0,.6]],['battery',15,-.68,.5,1.0,[0,.5,.1]],['pipe',2,.2,.25,1.15,[0,.3,1.4]],['pipe',2,-.1,.0,1.25,[0,-.5,1.5]],['pipe',2,.1,.35,1.3,[0,.1,1.6]],['valve',3,.35,.5,1.45,[0,.5,0]],['can',.3,-.3,.5,1.55,[.4,0,1]],['can',.3,.1,.55,1.6,[1,0,.3]],['can',.3,.55,.1,1.65,[.2,0,1.3]],['can',.3,-.35,-.1,1.7,[.8,0,.8]],['can',.3,.0,.3,1.75,[1.5,.4,0]],['can',.3,.75,.6,1.8,[.1,0,1.5]]];
const B=L.map(([t,m,x,z,at,r],i)=>{const b=new C.Body({mass:m,linearDamping:.05,angularDamping:.25,allowSleep:true,sleepSpeedLimit:.12,sleepTimeLimit:.3});mk[t](b);b.position.set(x,1.9+ (i%3)*.12,z);b.quaternion.setFromEuler(...r);b.at=at;return b});
const H=1/240,FPS=30,T=4.2,F=[];let t=0;const N=Math.round(T*FPS);
for(let f=0;f<=N;f++){while(t<f/FPS){for(const b of B)if(!b.on&&t>=b.at){b.on=1;w.addBody(b)}w.step(H);t+=H}
 F.push(B.map(b=>b.on?[...b.position.toArray(),...b.quaternion.toArray()].map(v=>+v.toFixed(4)):0))}
// досчитать до покоя для финала
for(let i=0;i<240*4;i++)w.step(H);
const fin=B.map(b=>[...b.position.toArray(),...b.quaternion.toArray()].map(v=>+v.toFixed(4)));
console.log(fin.map((p,i)=>L[i][0]+' '+p.slice(0,3).join(',')).join('\n'));
const kg=L.map(l=>l[1]);
const flat=new Int16Array((N+1)*B.length*7);F.forEach((fr,f)=>{const mix=Math.max(0,(f-N+12)/12);fr.forEach((p,i)=>{p=p||[0,-50,0,0,0,0,1];const e=fin[i];for(let k=0;k<7;k++){let v=p[k];if(mix)v+=(e[k]*(k>2&&p.slice(3).reduce((s,x,j)=>s+x*e[j+3],0)<0?-1:1)-v)*mix;flat[(f*B.length+i)*7+k]=Math.round(Math.max(-1.95,Math.min(3.2,v))*10000)}})});
fs.writeFileSync('out/drop.bin',Buffer.from(flat.buffer));
fs.writeFileSync('src/items.js','export const FPS='+FPS+',FR='+(N+1)+',ITEMS='+JSON.stringify(L.map(l=>[l[0],l[1],l[4]]))+';\n');
console.log((N+1),flat.byteLength);
