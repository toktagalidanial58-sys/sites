import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {mergeGeometries};
export function tag(g,k,c){g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');const n=g.attributes.position.count,a=new Float32Array(n).fill(k);g.setAttribute('aK',new THREE.BufferAttribute(a,1));
 const q=new THREE.Color(c??0xffffff),C=new Float32Array(n*3);for(let i=0;i<n;i++){C[i*3]=q.r;C[i*3+1]=q.g;C[i*3+2]=q.b}g.setAttribute('aC',new THREE.BufferAttribute(C,3));return g}
export const mv=(g,x,y,z,rx=0,ry=0,rz=0)=>{if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
const ext=(pts,w,b,seg=3)=>{const s=new THREE.Shape();pts.forEach((p,i)=>{if(!i)s.moveTo(p[0],p[1]);else if(p.length==2)s.lineTo(p[0],p[1]);else s.quadraticCurveTo(p[2],p[3],p[0],p[1])});
 const g=new THREE.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:seg,curveSegments:8});g.translate(0,0,-(w-2*b)/2);return g};
// k: 0 кузов, 1 стекло, 2 резина/чёрное, 3 фара, 4 стоп, 5 хром. Машина смотрит в +x
export function car(coupe){const P=[];
 if(coupe){P.push(tag(ext([[-2.1,.42],[-2.14,.8,-2.2,.6],[-1.5,.93],[.7,.86],[2.0,.68,1.6,.83],[2.18,.42,2.24,.55]],1.82,.09),0));
  P.push(tag(ext([[-1.6,.9],[-.75,1.27,-1.2,1.2],[-.1,1.28],[.95,.86,.5,1.12]],1.42,.12),1));P.push(tag(ext([[-.85,1.25],[-.5,1.31],[-.05,1.3],[.02,1.27]],1.32,.05),0));P.push(tag(mv(new THREE.BoxGeometry(.28,.04,1.6),-2.02,1.12,0),2));
  [-.6,.6].forEach(z=>P.push(tag(mv(new THREE.BoxGeometry(.06,.22,.05),-1.98,1.0,z),2)))}
 else{P.push(tag(ext([[-2.12,.4],[-2.16,.82,-2.2,.6],[-2.0,.96],[-1.3,1.0],[.85,.98],[1.95,.82,1.6,.95],[2.14,.4,2.2,.6]],1.72,.07),0));
  P.push(tag(ext([[-1.42,.98],[-.92,1.4,-1.2,1.3],[.12,1.42],[.98,.98]],1.4,.1),1));P.push(tag(ext([[-.95,1.41],[-.7,1.47],[-.05,1.47],[.1,1.42]],1.34,.04),0));
  [-.68,.68].forEach(z=>{P.push(tag(mv(new THREE.BoxGeometry(.07,.46,.05),-.32,1.2,z),0))})}
 const wx=coupe?[-1.35,1.38]:[-1.28,1.32];wx.forEach(x=>[-.8,.8].forEach(z=>{P.push(tag(mv(new THREE.CylinderGeometry(.335,.335,.24,16),x,.335,z,Math.PI/2),2));P.push(tag(mv(new THREE.CylinderGeometry(.2,.2,.02,8),x,.335,z*1.155,Math.PI/2),5))}));
 [-.6,.6].forEach(z=>{P.push(tag(mv(new THREE.BoxGeometry(.1,.13,.4),coupe?2.1:2.11,coupe?.62:.72,z),3));P.push(tag(mv(new THREE.BoxGeometry(.08,.15,.4),coupe?-2.25:-2.235,coupe?.7:.78,z),4))});
 P.push(tag(mv(new THREE.BoxGeometry(.1,.2,.9),2.2,.45,0),2));P.push(tag(mv(new THREE.BoxGeometry(.06,.2,1.5),-2.22,.46,0),2));P.push(tag(mv(new THREE.BoxGeometry(.05,.12,.5),-2.25,.6,0),5));[-.89,.89].forEach(z=>{const s=coupe?1.06:1;P.push(tag(mv(new THREE.BoxGeometry(2.0,.05,.03),0,.6,z*s*.985),2));P.push(tag(mv(new THREE.BoxGeometry(.2,.13,.16),.72,1.0,z*s*1.06),0))});P.push(tag(mv(new THREE.BoxGeometry(4.0,.12,1.6),0,.3,0),2));
 return mergeGeometries(P)}
// человек. aSw: качание ног и рук. k: 0 куртка(цвет экземпляра), 6 — цвет из aC
export function human(o={}){const P=[],sw=(g,s,py)=>{const n=g.attributes.position.count,a=new Float32Array(n*2);for(let i=0;i<n;i++){a[i*2]=s;a[i*2+1]=py}g.setAttribute('aSw',new THREE.BufferAttribute(a,2));P.push(g)};
 const cap=(r,l,s=10)=>new THREE.CapsuleGeometry(r,l,4,s),pants=o.pants??0x1b1f2a,shoe=o.shoe??0xd9d9d4;
 [-1,1].forEach(s=>{sw(tag(mv(cap(.108,.5),s*.11,.5,0),6,pants),s,.9);const f=new THREE.SphereGeometry(.12,10,8);f.scale(.8,.62,1.4);sw(tag(mv(f,s*.11,.08,-.05),6,shoe),s,.9)});
 // пуховик из «колец»
 for(let i=0;i<4;i++){const g=new THREE.SphereGeometry(.27-(i==3?.02:0),16,10);g.scale(1,.56,.74);sw(tag(mv(g,0,.93+i*.145,0),0),0,0)}
 [-1,1].forEach(s=>{for(let i=0;i<3;i++){const g=new THREE.SphereGeometry(.095,10,8);g.scale(1,1.35,1);sw(tag(mv(g,s*(.29+i*.012),1.32-i*.15,0),0),-s*.8,1.38)}sw(tag(mv(new THREE.SphereGeometry(.062,8,8),s*.325,.88,0),6,0x15171d),-s*.8,1.38)});
 sw(tag(mv(new THREE.TorusGeometry(.12,.06,8,16),0,1.5,.01,Math.PI/2),6,o.scarf??0xb8a58c),0,0); // шарф закрывает лицо
 const hd=new THREE.SphereGeometry(.125,16,12);hd.scale(.95,1.1,1);sw(tag(mv(hd,0,1.63,0),6,0xc99a78),0,0);
 const ht=new THREE.SphereGeometry(.142,16,10,0,6.3,0,1.65);ht.scale(1,1.1,1.04);sw(tag(mv(ht,0,1.655,.01),6,o.hat??0x22252e),0,0);const br=new THREE.TorusGeometry(.135,.026,6,18);sw(tag(mv(br,0,1.65,.01,Math.PI/2),6,o.hat2??0x343946),0,0);
 if(o.pack){const b=new THREE.CapsuleGeometry(.17,.2,4,12);b.scale(1,1,.62);sw(tag(mv(b,0,1.16,.25),6,0x11131a),0,0);const p=new THREE.CapsuleGeometry(.11,.08,3,10);p.scale(1,.8,.5);sw(tag(mv(p,0,1.06,.36),6,0x1d2130),0,0)}
 return mergeGeometries(P)}
export function fir(){const P=[];P.push(tag(mv(new THREE.CylinderGeometry(.1,.16,1,7),0,.5,0),7));
 for(let l=0;l<8;l++){const t=l/8,r=1.55*(1-t)**.9+.12,h=.95*(1-t*.45),n=44,g=new THREE.ConeGeometry(r,h,n,3,true),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(z,x),q=Math.hypot(x,z)/r,j=1+(Math.round(a/(6.283/n))%2?.07:-.07)*q;p.setXYZ(i,x*j,y-(Math.round(a/(6.283/n))%2?.1:-.05)*q,z*j)}
  g.computeVertexNormals();P.push(tag(mv(g,0,1.0+l*.52,0,0,l*1.7),8))}
 return mergeGeometries(P)}
export function tree(rnd){const P=[],q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
 const br=(o,d,len,r,dep)=>{const g=new THREE.CylinderGeometry(r*.62,r,len,dep>1?6:4,1);g.translate(0,len/2,0);g.applyQuaternion(q.setFromUnitVectors(up,d));g.translate(o.x,o.y,o.z);P.push(tag(g,7));if(dep<=0)return;const e=o.clone().addScaledVector(d,len);const n=dep==3?4:3;
  for(let i=0;i<n;i++){const a=i/n*6.28+rnd()*1.4,s=.55+rnd()*.35,v=new THREE.Vector3(Math.cos(a)*s,.8,Math.sin(a)*s).add(d).normalize();br(e,v,len*(.6+rnd()*.2),r*.6,dep-1)}};
 br(new THREE.Vector3(),up.clone(),2,.13,3);return mergeGeometries(P)}
