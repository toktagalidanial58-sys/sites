import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tx=(c,srgb,rx=1,ry=1)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
const speck=(g,w,h,n,col,a,b)=>{for(let i=0;i<n;i++){g.fillStyle=col[(R()*col.length)|0];g.globalAlpha=.08+R()*.35;const r=a+R()*R()*(b-a);g.beginPath();g.ellipse(R()*w,R()*h,r,r*(.4+R()*.7),R()*3,0,7);g.fill()}g.globalAlpha=1};
const scratch=(g,w,h,n,c0)=>{g.lineCap='round';for(let i=0;i<n;i++){g.strokeStyle=c0;g.globalAlpha=.05+R()*.35;g.lineWidth=.4+R()*1.2;const x=R()*w,y=R()*h,a=R()*6.28,l=8+R()*70;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}g.globalAlpha=1};
export function mats(){
 const rough=(b,sc)=>tx(cv(512,512,(g,w,h)=>{g.fillStyle=`rgb(${b},${b},${b})`;g.fillRect(0,0,w,h);speck(g,w,h,260,['#fff','#000','#777'],4,60);scratch(g,w,h,sc,'#fff')}),0);
 const rust=tx(cv(512,512,(g,w,h)=>{g.fillStyle='#6d4430';g.fillRect(0,0,w,h);speck(g,w,h,900,['#3a231a','#8d5433','#a8683a','#54311f','#4b4340'],2,34);speck(g,w,h,1500,['#2c1a14','#b67c48','#7b4a2e'],.6,4)}),1);
 const rustR=tx(cv(256,256,(g,w,h)=>{g.fillStyle='#d6d6d6';g.fillRect(0,0,w,h);speck(g,w,h,300,['#fff','#999','#777'],1,18)}),0);
 const paint=tx(cv(512,512,(g,w,h)=>{g.fillStyle='#bdb9ad';g.fillRect(0,0,w,h);speck(g,w,h,120,['#bdb5a2','#d2cec2'],8,60);speck(g,w,h,150,['#7a4d33','#5a3626','#8d5b3a'],1,9);speck(g,w,h,30,['#6b4029'],6,22)}),1);
 const steel=tx(cv(512,512,(g,w,h)=>{g.fillStyle='#8d9391';g.fillRect(0,0,w,h);speck(g,w,h,240,['#6d7472','#a9afac','#7d6a58'],6,50);scratch(g,w,h,420,'#c9cfcc')}),1);
 const tread=tx(cv(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.filter='blur(2px)';g.fillStyle='#fff';for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.save();g.translate((x+.5)*64,(y+.5)*64);g.rotate((x+y)%2?.78:-.78);g.beginPath();g.ellipse(0,0,23,6,0,0,7);g.fill();g.restore()}}),0,3,2.3);
 const M=(o)=>new T.MeshStandardMaterial({metalness:1,...o});
 return{
  copper:M({color:'#d9814f',roughness:.5,roughnessMap:rough(120,120)}),
  copperOld:M({color:'#b0623c',roughness:.75,roughnessMap:rough(150,160)}),
  brass:M({color:'#d6ab55',roughness:.55,roughnessMap:rough(130,120)}),
  alu:M({color:'#d8dcdd',roughness:.55,roughnessMap:rough(135,260)}),
  can:M({color:'#e3e6e7',roughness:.4,roughnessMap:rough(120,60),side:T.DoubleSide}),
  rust:M({map:rust,roughness:1,roughnessMap:rustR,metalness:.45,bumpMap:rustR,bumpScale:.6}),
  cut:M({color:'#a7aaa8',roughness:.42}),
  paint:M({map:paint,metalness:.05,roughness:.62}),
  red:M({color:'#8c2f22',metalness:.1,roughness:.5}),
  black:M({color:'#17191a',metalness:0,roughness:.55,roughnessMap:rough(190,80)}),
  lid:M({color:'#2a2d2e',metalness:0,roughness:.5}),
  lead:M({color:'#8d8f92',roughness:.6}),
  deck:M({map:steel,roughness:.62,metalness:.85,bumpMap:tread,bumpScale:3}),
  frame:M({color:'#e9b23a',metalness:.05,roughness:.5}),
  dark:M({color:'#2b3231',metalness:.5,roughness:.5}),
  zinc:M({map:steel,roughness:.5,metalness:.9})};
}
const lathe=(p,n=48)=>new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),n);
const mv=(g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1)));return g};
const J=a=>mergeGeometries(a.map(g=>g.index?g.toNonIndexed():g));
const me=(g,m)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o};
const G=(...a)=>{const g=new T.Group();a.forEach(x=>g.add(x));return g};
const ext=(sh,d,b=.004,seg=2)=>{const g=new T.ExtrudeGeometry(sh,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:seg,curveSegments:28});g.translate(0,0,-(d-2*b)/2);return g};
export const build={
 beam:m=>{const s=new T.Shape(),w=.06,h=.075,t=.011,f=.013;[[-w,-h],[w,-h],[w,-h+f],[t/2,-h+f+.008],[t/2,h-f-.008],[w,h-f],[w,h],[-w,h],[-w,h-f],[-t/2,h-f-.008],[-t/2,-h+f+.008],[-w,-h+f]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
  const g=ext(s,1,.002,1);g.rotateY(Math.PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2,u.getY(i)*2);const o=me(g,[m.cut,m.rust]);return G(o)},
 radiator:m=>{const p=[];for(let i=0;i<4;i++){const x=(i-1.5)*.1;for(const z of[-.042,.042]){const c=new T.CapsuleGeometry(.03,.44,6,16);c.scale(1.18,1,.86);p.push(mv(c,x,0,z))}
   p.push(mv(new RoundedBoxGeometry(.05,.4,.07,2,.012),x,0,0));for(const y of[-.225,.225]){p.push(mv(new T.CylinderGeometry(.043,.043,.104,20),x,y,0,0,0,Math.PI/2));p.push(mv(new T.TorusGeometry(.043,.006,8,20),x+.05,y,0,0,Math.PI/2,0));const k=new T.SphereGeometry(.05,18,12);k.scale(.95,.9,1.35);p.push(mv(k,x,y,0))}}
  return G(me(J(p),m.paint),me(J([-.225,.225].flatMap(y=>[-1,1].map(k=>mv(new T.CylinderGeometry(.028,.028,.016,6),k*.206,y,0,0,0,Math.PI/2)))),m.rust))},
 wheel:m=>{const b=lathe([[.235,-.095],[.27,-.095],[.272,-.082],[.25,-.07],[.236,-.03],[.236,.04],[.25,.075],[.272,.084],[.27,.096],[.248,.096],[.24,.08],[.226,.045],[.224,-.03],[.235,-.095]],72),p=[];
  for(let i=0;i<5;i++)for(const k of[-1,1]){const s=new T.Shape();s.moveTo(.055,k*.004);s.lineTo(.235,k*.052-.013);s.lineTo(.235,k*.052+.013);s.lineTo(.05,k*.03);const g=ext(s,.03,.006,2);g.rotateX(-Math.PI/2);const q=g.attributes.position;for(let j=0;j<q.count;j++){const r=Math.hypot(q.getX(j),q.getZ(j));q.setY(j,q.getY(j)+.05+.028*Math.sin((r-.05)/.19*1.7))}g.computeVertexNormals();g.rotateY(i/5*Math.PI*2);p.push(g)}
  const hub=lathe([[.02,.0],[.07,.0],[.078,.03],[.074,.066],[.034,.072],[.03,.06],[0,.06]],40);const nuts=[];for(let i=0;i<5;i++){const a=(i+.5)/5*6.283;nuts.push(mv(new T.CylinderGeometry(.009,.009,.01,16),Math.cos(a)*.054,.07,Math.sin(a)*.054))}
  return G(me(b,m.can),me(J(p),m.alu),me(hub,m.alu),me(J(nuts),m.black))},
 coil:m=>{const pt=[],n=11,S=n*44;let dr=0,dy=0;for(let i=0;i<=S;i++){const a=i/44*Math.PI*2,k=(i/44)|0;if(i%44==0){dr=(R()-.5)*.09;dy=(R()-.5)*.09}const f=(i%44)/44,w=Math.sin(f*Math.PI);pt.push(new T.Vector3(Math.cos(a)*(.275+dr*w+Math.sin(a*3+k)*.008),(k-n/2)*.004+dy*w,Math.sin(a)*(.275+dr*w)))}
  const c=new T.CatmullRomCurve3(pt),g=new T.TubeGeometry(c,S,.0155,10,false),ties=[0,2.1,4.2].map(a=>{const t=new T.TorusGeometry(.05,.005,8,24);t.scale(1,.9,1);return mv(t,Math.cos(a)*.275,0,Math.sin(a)*.275,0,-a,0)});
  return G(me(g,m.copper),me(J(ties),m.copperOld))},
 rebar:m=>{const g=new T.CylinderGeometry(.014,.014,1.1,16,260),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i));const f=((y*52+a/3.1416)%1+1)%1,r=1+.2*Math.max(0,1-Math.abs(f-.5)*7)+(Math.abs(Math.sin(a))<.16?.2:0);p.setX(i,p.getX(i)*r);p.setZ(i,p.getZ(i)*r)}g.computeVertexNormals();g.rotateZ(Math.PI/2);return G(me(g,[m.rust,m.cut,m.cut]))},
 disc:m=>{const s=new T.Shape();s.absarc(0,0,.15,0,Math.PI*2);const h=new T.Path();h.absarc(0,0,.03,0,Math.PI*2,true);s.holes.push(h);for(let i=0;i<24;i++){const a=i/24*6.283,r=i%2?.105:.128,q=new T.Path();q.absarc(Math.cos(a)*r,Math.sin(a)*r,.0055,0,Math.PI*2,true);s.holes.push(q)}
  const g=ext(s,.022,.002,1);g.rotateX(-Math.PI/2);const hat=lathe([[.031,.05],[.07,.05],[.078,.044],[.08,.008]],40);const hs=hat.clone();return G(me(g,m.cut),me(hs,m.rust),me(new T.CylinderGeometry(.1503,.1503,.016,64,1,true),m.rust))},
 battery:m=>{const t=tx(cv(512,256,(g,w,h)=>{g.fillStyle='#1c1f20';g.fillRect(0,0,w,h);g.fillStyle='#d8d2c2';g.fillRect(40,44,432,150);g.fillStyle='#24453f';g.fillRect(40,44,432,34);g.fillStyle='#1c1f20';g.font='700 74px Arial';g.fillText('12 V',62,158);g.font='600 38px Arial';g.fillText('60 A·h',290,152)}),1);
  const l=me(new T.PlaneGeometry(.23,.13),new T.MeshStandardMaterial({map:t,roughness:.6}));l.position.set(0,-.012,.0915);l.castShadow=false;
  const term=x=>mv(lathe([[0,.024],[.0095,.024],[.0115,0]],20),x,.1,.045);
  return G(me(mv(new RoundedBoxGeometry(.28,.155,.18,3,.008),0,-.022,0),m.black),me(mv(new RoundedBoxGeometry(.284,.036,.184,3,.008),0,.078,0),m.lid),me(J([term(-.1),term(.1)]),m.lead),me(mv(new T.CylinderGeometry(.021,.023,.012,24),-.1,.1,.045),m.red),me(mv(new T.CylinderGeometry(.021,.023,.012,24),.1,.1,.045),m.dark),me(J([-.05,0,.05].map(x=>mv(new T.CylinderGeometry(.016,.016,.006,20),x,.098,-.03))),m.black),l)},
 pipe:m=>{const g=lathe([[.022,-.4],[.027,-.4],[.027,.4],[.022,.4],[.022,-.4]],28);return G(me(g,R()>.4?m.copper:m.copperOld))},
 valve:m=>{const x=Math.PI/2,b=[mv(lathe([[.0,-.08],[.026,-.09],[.034,-.088],[.034,-.055],[.028,-.05],[.04,-.02],[.04,.02],[.028,.05],[.034,.055],[.034,.088],[.026,.09],[0,.08]],36),0,0,0,0,0,x),mv(new T.CylinderGeometry(.043,.043,.03,6),-.068,0,0,0,0,x),mv(new T.CylinderGeometry(.043,.043,.03,6),.068,0,0,0,0,x),mv(lathe([[.03,0],[.03,.05],[.036,.052],[.036,.07],[.02,.075],[.016,.1],[.006,.102],[.006,.16],[0,.162]],24),0,.01,0)];
  const w=[mv(new T.TorusGeometry(.058,.009,12,40),0,.155,0,x)];for(let i=0;i<5;i++)w.push(mv(new T.CylinderGeometry(.005,.005,.055,8),Math.cos(i*1.2566)*.029,.155,Math.sin(i*1.2566)*.029,0,-i*1.2566,x));w.push(mv(new T.CylinderGeometry(.014,.014,.014,20),0,.156,0));
  return G(me(J(b),m.brass),me(J(w),m.red))},
 can:m=>{const g=lathe([[0,-.054],[.024,-.052],[.027,-.06],[.036,-.047],[.036,.046],[.03,.057],[.0305,.06],[.028,.06],[.028,.056],[0,.055]],36);const nv=g.toNonIndexed?g:g,p=nv.attributes.position,a=R()*6,f=.5+R()*.6;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=Math.atan2(z,x),d=Math.exp(-Math.pow(Math.cos(t-a)-1,2)*2.2)*Math.exp(-Math.pow(y/.03,2))*f,k=1-d*.75;p.setXYZ(i,x*k+Math.sin(y*90)*.0015,y-d*.006,z*k)}nv.computeVertexNormals();return G(me(nv,m.can))}};
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcfgd'};
export function scale(m){
 const g=new T.Group(),add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const o=me(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
 add(new T.BoxGeometry(1.96,.02,1.46),m.deck,0,.19,0);
 for(const z of[-.755,.755])add(new RoundedBoxGeometry(2.06,.11,.055,3,.012),m.frame,0,.145,z);
 for(const x of[-1.005,1.005])add(new RoundedBoxGeometry(.055,.11,1.46,3,.012),m.frame,x,.145,0);
 for(const x of[-.85,.85])for(const z of[-.6,.6])add(new T.CylinderGeometry(.07,.085,.09,28),m.dark,x,.045,z);
 add(new T.CylinderGeometry(.034,.034,1.35,24),m.zinc,.72,.78,-.9);add(new RoundedBoxGeometry(.3,.03,.2,3,.01),m.zinc,.72,.12,-.86);
 const c=cv(512,200,()=>{}),t=tx(c,1),q=c.getContext('2d');
 const hd=new T.Group();hd.position.set(.72,1.46,-.86);hd.rotation.x=-.16;g.add(hd);const h=(geo,mat,z=0)=>{const o=me(geo,mat);o.position.z=z;hd.add(o);return o};
 h(new RoundedBoxGeometry(.62,.32,.09,5,.03),m.dark);h(new RoundedBoxGeometry(.56,.235,.02,3,.01),m.black,.042);
 const f=h(new T.PlaneGeometry(.53,.207),new T.MeshBasicMaterial({map:t,toneMapped:false}),.0535);f.castShadow=f.receiveShadow=false;
 let last=-1;const show=v=>{v=Math.round(v*10)/10;if(v===last)return;last=v;q.fillStyle='#b9c7a4';q.fillRect(0,0,512,200);const s=v.toFixed(1).padStart(5,' ');let x=26;
  const dg=(ch,x)=>{const on=ch===' '?'':SEG[ch],P={a:[[8,0],[52,0],[42,12],[18,12]],b:[[56,4],[56,62],[44,54],[44,16]],c:[[56,70],[56,130],[44,118],[44,78]],d:[[8,134],[52,134],[42,122],[18,122]],e:[[4,70],[4,130],[16,118],[16,78]],f:[[4,4],[4,62],[16,54],[16,16]],g:[[14,61],[46,61],[52,67],[46,73],[14,73],[8,67]]};for(const k in P){q.fillStyle=on.includes(k)?'#17211a':'rgba(23,33,26,.06)';q.beginPath();P[k].forEach((p,i)=>q[i?'lineTo':'moveTo'](x+p[0],34+p[1]));q.fill()}};
  for(const ch of s){if(ch==='.'){q.fillStyle='#17211a';q.fillRect(x-4,156,13,13);x+=18}else{dg(ch,x);x+=76}}
  q.fillStyle='#17211a';q.font='700 54px Commissioner,Arial';q.fillText('кг',x+12,168);t.needsUpdate=true};show(0);
 return{g,show};
}
export function env(renderer){
 const s=new T.Scene();s.background=new T.Color('#39504c');const L=(w,h,x,y,z,i,c='#fff')=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));o.position.set(x,y,z);o.lookAt(0,0,0);s.add(o)};
 L(7,4,0,8,1,7);L(2.2,8,-8,3,3,6,'#fff3e2');L(2,7,8,2,-1,3.4,'#dcecff');L(9,1.1,0,3.5,9,3.2);L(8,2,0,1.5,-9,1.6,'#ffdcbf');L(24,24,0,-6,0,.16,'#7e9a94');
 const p=new T.PMREMGenerator(renderer),r=p.fromScene(s,.02).texture;p.dispose();return r;
}
export {me,G,J,mv,lathe};
