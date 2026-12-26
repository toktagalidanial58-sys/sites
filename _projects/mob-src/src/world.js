import * as THREE from 'three';
import {rnd,asphalt,snowT,wall,pave,fbm} from './tex.js';
import {car,human,fir,tree,tag,mv,mergeGeometries} from './geo.js';
export const CELL=56,ROAD=7,BL=21,N=4,W=CELL*(2*N+1);
export const U={uT:{value:0},uLM:{value:null},uAs:{value:null},uSn:{value:null},uWa:{value:null},uPa:{value:null},uRef:{value:null},uRM:{value:new THREE.Matrix4()},uSg:{value:null},uTree:{value:1},uPx:{value:1}};
export const colliders=[];export const stats={n:0};
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color();
export const mat4=(x,y,z,ry=0,sx=1,sy=sx,sz=sx,rz=0,rx=0)=>M.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),S.set(sx,sy,sz));
const pick=a=>a[Math.floor(rnd()*a.length)],R=(a,b)=>a+rnd()*(b-a);

/* общий патч: свет города из карты освещения + крючки */
const HEAD=`varying vec3 vWP;varying vec3 vWN;uniform float uT;uniform sampler2D uLM;
float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 cityLight(vec3 p,vec3 n){vec2 q=(p.xz+n.xz*1.1)/${W.toFixed(1)}+.5;vec3 c=texture2D(uLM,q).rgb;float h=exp(-max(p.y-3.,0.)*.2);float f=.62+.38*abs(n.y);return pow(max(c,0.),vec3(1.7))*1.75*h*f;}\n`;
export function patch(m,o={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform float uT;\n'+(o.vd||''))
 .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(o.vn||''))
 .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.v||''))
 .replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 w=vec4(transformed,1.);vec3 nn=normal;
 #ifdef USE_INSTANCING
 w=instanceMatrix*w;nn=mat3(instanceMatrix)*nn;
 #endif
 vWP=(modelMatrix*w).xyz;vWN=normalize(mat3(modelMatrix)*nn);}`);
 let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD+(o.fd||''));
 const a=(k,c)=>{if(c)f=f.replace(k,k+'\n'+c)};
 a('#include <color_fragment>',o.c);a('#include <roughnessmap_fragment>',o.r);a('#include <metalnessmap_fragment>',o.m);a('#include <normal_fragment_maps>',o.n);a('#include <emissivemap_fragment>',o.e);
 a('#include <lights_fragment_end>','{vec3 cn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=cityLight(vWP,cn)*BRDF_Lambert(material.diffuseColor)*3.14;}');
 if(o.o)f=f.replace('#include <opaque_fragment>',o.o+'\n#include <opaque_fragment>');
 s.fragmentShader=f};m.customProgramCacheKey=()=>o.key||'x';return m}
const nrm=(uv,k,T,B)=>`{vec4 nt=${uv};vec2 nn=(nt.xy*2.-1.)*${k};vec3 gn=normalize(inverseTransformDirection(normal,viewMatrix)+${T}*nn.x+${B}*nn.y);normal=normalize((viewMatrix*vec4(gn,0.)).xyz);}`;

/* предметы с метками материалов */
export const thingMat=(lt={value:1})=>{const mm=patch(new THREE.MeshStandardMaterial({roughness:.8}),{key:'thing',
 vd:'attribute float aK;attribute vec3 aC;varying float vK;varying vec3 vC;',v:'vK=aK;vC=aC;',fd:'uniform float uOn;varying float vK;varying vec3 vC;uniform sampler2D uSn;',
 c:`float K=floor(vK+.5);float snowUp=smoothstep(.25,.7,normalize(vWN).y+(texture2D(uSn,vWP.xz*.35).b-.5)*.5);vec3 inst=diffuseColor.rgb;
 if(K==1.)diffuseColor.rgb=vec3(.012,.016,.022);else if(K==2.)diffuseColor.rgb=vec3(.018);else if(K==3.)diffuseColor.rgb=vec3(.8);else if(K==4.)diffuseColor.rgb=vec3(.4,.01,.01);else if(K==5.)diffuseColor.rgb=vec3(.5);
 else if(K==6.)diffuseColor.rgb=vC;else if(K==7.)diffuseColor.rgb=mix(vec3(.05,.036,.03),vec3(.8,.86,.95),snowUp);else if(K==8.)diffuseColor.rgb=mix(vec3(.02,.085,.05),vec3(.6,.68,.8),snowUp*smoothstep(.5,.66,texture2D(uSn,vWP.xz*.9+vWP.y*.6).b)*.75);`,
 r:'if(K==0.)roughnessFactor=roughness;else if(K==1.)roughnessFactor=.06;else if(K==5.)roughnessFactor=.25;else roughnessFactor=.88;',
 m:'if(K==5.)metalnessFactor=.9;else if(K!=0.)metalnessFactor=0.;',
 e:'if(K==3.)totalEmissiveRadiance+=vec3(1.,.9,.72)*(.12+4.9*uOn);else if(K==4.)totalEmissiveRadiance+=vec3(1.,.03,.02)*(.1+2.5*uOn);'}),bb=mm.onBeforeCompile;mm.onBeforeCompile=s=>{bb(s);s.uniforms.uOn=lt};return mm};
export const carMat=l=>{const m=thingMat(l);m.roughness=.27;m.metalness=.12;return m};
export const humanMat=()=>{const m=thingMat(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'human';m.onBeforeCompile=s=>{b(s);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aSw;attribute vec2 aPh;').replace('#include <begin_vertex>',`#include <begin_vertex>
 {float a=sin(aPh.x)*aPh.y*aSw.x;float c=cos(a),s=sin(a);vec3 q=transformed-vec3(0.,aSw.y,0.);if(aSw.x!=0.){transformed.y=aSw.y+q.y*c-q.z*s;transformed.z=q.y*s+q.z*c;}transformed.y+=abs(cos(aPh.x))*aPh.y*.05;}`)};return m};
export const inst=(g,m,n,sh)=>{const i=new THREE.InstancedMesh(g,m,n);i.frustumCulled=false;i.castShadow=!!sh;i.receiveShadow=!!sh;stats.n+=n;return i};
function fill(g,m,list,sh){const i=inst(g,m,list.length,sh);list.forEach((l,k)=>{i.setMatrixAt(k,l.m);if(l.c!==undefined)i.setColorAt(k,C.set(l.c))});return i}

export function build(scene,aniso,mobile){
 U.uAs.value=asphalt(aniso);U.uSn.value=snowT(aniso);U.uWa.value=wall(aniso);U.uPa.value=pave(aniso);
 const noRef=[]; // что не рисуем в отражении
 /* карта света */
 const lc=document.createElement('canvas');lc.width=lc.height=1024;const L=lc.getContext('2d');L.fillStyle='#05070d';L.fillRect(0,0,1024,1024);L.globalCompositeOperation='lighter';const w2=v=>(v/W+.5)*1024,k2=1024/W;
 const glow=(x,z,r,c,a=1)=>{const g=L.createRadialGradient(w2(x),w2(z),0,w2(x),w2(z),r*k2);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.5})`);g.addColorStop(1,`rgba(${c},0)`);L.fillStyle=g;L.fillRect(w2(x-r),w2(z-r),r*2*k2,r*2*k2)};
 /* здания */
 const B=[],det=[],signs=[],trees=[],firs=[],poles=[],heads=[],cones=[],pillars=[],bulbs=[],wires=[],ac=[],snowp=[];
 const col=(x,z,w,d,h=99)=>colliders.push([x-w/2,x+w/2,z-d/2,z+d/2,h]);
 const pal=[0xb9a88d,0xa9917a,0x8f9aa6,0xc4b7a2,0x9c7f6c,0xaeb4b8,0xc9a98a,0x7d8791];
 const bld=(x,z,w,d,fl,type,shop)=>{const h=4.4+fl*3.1+.5;B.push({x,z,w,d,h,s:rnd()*99,type,shop:shop?1:0,c:pick(pal)});col(x,z,w,d);
  det.push({m:mat4(x,h,z,0,w+.7,.35,d+.7).clone(),c:0x8b8f96});det.push({m:mat4(x,4.4,z,0,w+.5,.22,d+.5).clone(),c:0x9a9ea6});
  const near=Math.hypot(x,z)<150;
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([nx,nz])=>{const L2=nx?d:w,cols=Math.floor(L2/3.2),cw=L2/cols;
   if(shop){for(let i=0,n=Math.max(1,Math.floor(L2/9));i<n;i++){const u=(i+.5)*L2/n-L2/2,sx=x+nx*(w/2+.16)+(nz?u:0),sz=z+nz*(d/2+.16)+(nx?u:0);if(rnd()<.8)signs.push({m:mat4(sx,4.0,sz,Math.atan2(nx,nz),5.6,1.05,1).clone(),r:Math.floor(rnd()*14)});glow(sx+nx*2,sz+nz*2,7.5,pick(['255,190,120','255,205,150','170,200,255','255,170,130']),.42)}}
   if(type!==1&&near)for(let f=0;f<fl;f++)for(let c=0;c<cols;c++){const u=(c+.5)*cw-L2/2,px=x+nx*(w/2)+(nz?u:0),pz=z+nz*(d/2)+(nx?u:0),y=4.4+f*3.1;
     if(type===0&&(c%3===1)){det.push({m:mat4(px+nx*.5,y+.55,pz+nz*.5,0,nx?1.0:cw*.9,1.0,nz?1.0:cw*.9).clone(),c:0x8e949d});det.push({m:mat4(px+nx*.5,y+1.09,pz+nz*.5,0,nx?1.06:cw*.92,.1,nz?1.06:cw*.92).clone(),c:0xe9f0fa})}
     else{det.push({m:mat4(px+nx*.12,y+.74,pz+nz*.12,0,nx?.3:cw*.62,.1,nz?.3:cw*.62).clone(),c:0xdfe8f5});if(rnd()<.12)det.push({m:mat4(px+nx*.25+(nz?cw*.42:0),y+.6,pz+nz*.25+(nx?cw*.42:0),0,nx?.4:.75,.55,nz?.4:.75).clone(),c:0xc8ccd0})}}
  });
  for(let i=0;i<3;i++)det.push({m:mat4(x+R(-.35,.35)*w,h+.8,z+R(-.35,.35)*d,0,R(1,3),R(1,2),R(1,3)).clone(),c:0x6d737c})};
 const slabs=[];
 for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const x=i*CELL,z=j*CELL;slabs.push({m:mat4(x,-.5,z,0,BL*2,.66,BL*2).clone()});
  if(!i&&!j)continue;
  if(i===-1&&j===1){for(let a=0;a<34;a++){const t=a/34*6.283,r=R(17,19.4);firs.push({m:mat4(x+Math.cos(t)*r,.1,z+Math.sin(t)*r,R(0,6),R(.8,1.5)).clone()})}continue}
  const far=Math.max(Math.abs(i),Math.abs(j))>2,t=rnd();
  if(t<.36||(i===1&&!j)){const a=rnd()<.5;[-1,1].forEach(s=>{const f=pick([4,5,8]);a?bld(x,z+s*10.4,33,12,f,0,1):bld(x+s*10.4,z,12,33,f,0,1)});for(let q=0;q<4;q++)trees.push({m:mat4(x+(a?R(-14,14):R(-2,2)),.15,z+(a?R(-2,2):R(-14,14)),R(0,6),R(.8,1.1)).clone()})}
  else if(t<.7){[-1,1].forEach(a=>[-1,1].forEach(b=>bld(x+a*9.3,z+b*9.3,14.6,14.6,pick(far?[6,9,12]:[3,4,5,9]),2,1)))}
  else{bld(x+R(-4,4),z+R(-3,3),19,19,Math.floor(R(far?14:11,far?27:19)),1,1)}}
 /* фонари, гирлянды */
 const bc=[0xffb35c,0xff4f3a,0x5fb0ff,0xffd27a,0x58e08a];
 const lamp=(x,z,dx,dz)=>{poles.push({m:mat4(x,.1,z,Math.atan2(-dz,dx)).clone()});const hx=x+dx*1.9,hz=z+dz*1.9;heads.push({m:mat4(hx,7.05,hz,Math.atan2(-dz,dx)).clone()});cones.push({m:mat4(hx,.05,hz,0,4.6,7,4.6).clone()});pillars.push([hx,7.1,hz,R(7,15),0]);glow(hx,hz,13.5,'255,176,98',.62);colliders.push([x-.16,x+.16,z-.16,z+.16,1.5])};
 const string=(a,b,sag,n,cs)=>{for(let i=0;i<=n;i++){const t=i/n,y=a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t;if(i)bulbs.push([x,y-.08,z,cs[i%cs.length],.055]);if(i<n){const s=(i+1)/n;wires.push(x,y,z,a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s-sag*4*s*(1-s),a[2]+(b[2]-a[2])*s)}}};
 for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const x=i*CELL,z=j*CELL,inn=Math.max(Math.abs(i),Math.abs(j))<=2;
  for(const o of[-14,0,14]){if(!inn&&o)continue;lamp(x+o,z+BL-.7,0,1);lamp(x+o,z-BL+.7,0,-1);lamp(x+BL-.7,z+o,1,0);lamp(x-BL+.7,z+o,-1,0)}
  if(inn){for(const o of[-7,7]){[[o,BL-1.6],[o,-BL+1.6],[BL-1.6,o],[-BL+1.6,o]].forEach(p=>{trees.push({m:mat4(x+p[0],.15,z+p[1],R(0,6),R(.62,.85)).clone(),g:1});for(let k=0;k<26;k++)bulbs.push([x+p[0]+Math.cos(k*1.3)*(.13+k*.003),.5+k*.09,z+p[1]+Math.sin(k*1.3)*(.13+k*.003),0xffc37a,.04]);glow(x+p[0],z+p[1],4.5,'255,190,120',.35)})}
   if(i<2)for(const o of[-14,0,14])string([x+BL-.7,6.7,z+o],[x+CELL-BL+.7,6.7,z+o],1.1,24,Math.abs(i+.5)<1?[bc[0],bc[3]]:bc);
   if(j<2)for(const o of[-14,14])string([x+o,6.7,z+BL-.7],[x+o,6.7,z+CELL-BL+.7],1.1,24,[bc[0],bc[3]])}
  if(inn)for(let k=0;k<16;k++){const s=pick([-1,1]),o=R(-19,19),q=rnd()<.5;snowp.push({m:mat4(x+(q?o:s*(BL-.2)),.1,z+(q?s*(BL-.2):o),R(0,6),R(.5,1.6),R(.15,.42),R(.4,.8)).clone()})}}
 /* площадь: ёлка, ёлочки, арка из гирлянд */
 const TH=17;for(let i=0;i<1100;i++){const t=i/1100,y=1.7+t*13.9,r=(5.0*(1-t)**.92+.35)*R(.86,1.06),a=i*2.39996;bulbs.push([Math.cos(a)*r,y,Math.sin(a)*r,pick([0xffc070,0xffc070,0xffd9a0,0xff4632,0x6db8ff]),R(.05,.1),1])}
 for(let a=0;a<12;a++){const t=a/12*6.283,x=Math.cos(t)*15.5,z=Math.sin(t)*15.5;if(a%3)firs.push({m:mat4(x,.1,z,t,.75).clone()});string([0,14.6,0],[x*1.12,4.2,z*1.12],2.2,34,[bc[0],bc[3]])}
 glow(0,0,23,'255,180,105',.45);colliders.push([-3.4,3.4,-3.4,3.4,20]);glow(-CELL,CELL,20,'255,190,130',.55);glow(1.5*CELL,1.5*CELL,15,'190,205,255',.7);
 for(let q=0;q<4;q++){const a=q/4*6.28+.78;cones.push({m:mat4(-CELL+Math.cos(a)*14,.05,CELL+Math.sin(a)*14,0,4.6,7,4.6).clone()});heads.push({m:mat4(-CELL+Math.cos(a)*14,7.05,CELL+Math.sin(a)*14).clone()});poles.push({m:mat4(-CELL+Math.cos(a)*15.9,.1,CELL+Math.sin(a)*15.9,Math.PI-a).clone()});pillars.push([-CELL+Math.cos(a)*14,7.1,CELL+Math.sin(a)*14,12,0])}
 const lt=new THREE.CanvasTexture(lc);lt.flipY=false;lt.generateMipmaps=true;lt.minFilter=THREE.LinearMipmapLinearFilter;U.uLM.value=lt;

 /* здания: материал с окнами и комнатами внутри */
 const bm=patch(new THREE.MeshStandardMaterial({roughness:.9}),{key:'bld',vd:'attribute vec4 aS;flat varying vec4 vS;flat varying vec3 vB;flat varying vec3 vZ;',v:'vS=aS;vB=instanceMatrix[3].xyz;vZ=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));',
  fd:`flat varying vec4 vS;flat varying vec3 vB;flat varying vec3 vZ;uniform sampler2D uWa;uniform sampler2D uSn;float gGl;vec3 gEm;vec4 gTx;
  vec3 room(vec2 p,vec3 d,vec3 dim,float id,vec3 tint){d/=dim;vec3 t=vec3(d.x>0.?(1.-p.x)/d.x:-p.x/d.x,d.y>0.?(1.-p.y)/d.y:-p.y/d.y,1./max(d.z,.001));float m=min(min(t.x,t.y),t.z);vec3 h=vec3(p,0.)+d*m;
   vec3 c=tint*(m==t.z?.62:.42);if(m==t.y)c=d.y>0.?tint*.9:tint*.2;if(m==t.z){float f=step(.5,h1(id*3.1));vec2 q=abs(h.xy-vec2(.3+.4*h1(id),.52));if(max(q.x*1.2,q.y)<.16)c=mix(c,vec3(.2,.3,.45)*f+vec3(.5,.2,.1)*(1.-f),.7);if(h.y<.34&&h.x>.15&&h.x<.8)c*=.4;}
   float l=length((h-vec3(.5,1.,.5))*vec3(1.,1.3,1.));return c*(.25+1.1/(1.+l*l*5.));}`,
  c:`gEm=vec3(0.);gGl=0.;vec3 bn=normalize(vWN);bool sx=abs(bn.x)>.5;vec3 Lp=vWP-vB;float u=sx?-Lp.z*sign(bn.x):Lp.x*sign(bn.z);float BW=sx?vZ.z:vZ.x;gTx=texture2D(uWa,vec2(u,vWP.y)*vec2(.42,.42));
  if(bn.y>.5){diffuseColor.rgb=vec3(.72,.79,.9);}else if(bn.y>-.5){
   vec3 T=sx?vec3(0.,0.,-sign(bn.x)):vec3(sign(bn.z),0.,0.);vec3 vd=normalize(vWP-cameraPosition);vec3 d=vec3(dot(vd,T),vd.y,max(.02,-dot(vd,bn)));
   float brick=vS.z==2.?1.:0.;diffuseColor.rgb*=mix(.82+.2*gTx.a,(.5+.75*gTx.a)*mix(.55,1.,gTx.b),brick);diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.5,.42),brick*.8);
   if(vS.z==0.){vec2 pn=abs(fract(vec2(u/6.4,(vWP.y-4.4)/3.1))-.5);float jt=smoothstep(.488,.498,max(pn.x,pn.y));diffuseColor.rgb*=1.-jt*.5;}
   if(Lp.y<4.4&&vS.w>.5){float n=max(1.,floor(BW/4.5)),cw=BW/n,q=(u+BW*.5)/cw,id=floor(q)+vS.x*7.+bn.x*31.+bn.z*57.;vec2 p=vec2(fract(q),(Lp.y-.55)/2.75);vec2 aa=fwidth(vec2(q,p.y))+.0001;
     float g=smoothstep(.05,.05+aa.x,p.x)*smoothstep(.95,.95-aa.x,p.x)*smoothstep(0.,aa.y,p.y)*smoothstep(1.,1.-aa.y,p.y);float mu=smoothstep(.012,.012-aa.x,abs(p.x-.5));
     if(g>0.){vec3 tn=mix(vec3(1.,.66,.33),mix(vec3(1.,.82,.62),vec3(.62,.8,1.),step(.6,h1(id*2.3))),step(.35,h1(id*1.7)));gEm=room(p,d,vec3(cw,2.75,4.),id,tn)*1.55*g*(1.-mu);gGl=g*(1.-mu);}
     diffuseColor.rgb=mix(diffuseColor.rgb*.45,vec3(.02),g);}
   else if(Lp.y>4.4){float n=floor(BW/3.2),cw=BW/n,q=(u+BW*.5)/cw,r=(Lp.y-4.4)/3.1;vec2 id=vec2(floor(q),floor(r));vec2 p=vec2(fract(q),fract(r));vec2 aa=fwidth(vec2(q,r))+.0001;
     vec4 e=vS.z==1.?vec4(.04,.96,.06,.95):vec4(.22,.78,.27,.84);float g=smoothstep(e.x,e.x+aa.x,p.x)*smoothstep(e.y,e.y-aa.x,p.x)*smoothstep(e.z,e.z+aa.y,p.y)*smoothstep(e.w,e.w-aa.y,p.y);g*=step(r,floor((vZ.y-4.9)/3.1+.01));
     vec2 wp=(p-e.xz)/(e.yw-e.xz);float mu=max(smoothstep(.03,.0,abs(wp.x-.5)),vS.z==1.?0.:smoothstep(.03,0.,abs(wp.y-.72))*step(.5,wp.x));
     float hs=h2(id+vS.x*13.1+bn.xz*17.);float lit=step(vS.z==1.?.62:.54,hs);float hh=h1(hs*91.);
     if(g>0.){vec3 tn=mix(vec3(1.,.6,.27),vec3(1.,.8,.55),hh);if(hh>.86)tn=vec3(.45,.65,1.);float cu=smoothstep(.0,.05,abs(wp.x-.5)-.5+.38*h1(hs*7.));gEm=room(wp,d,vec3(cw*.6,1.9,3.2),hs*50.,tn)*mix(1.,.5,cu)*(1.25*lit)*g*(1.-mu);gGl=g*(1.-mu);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.55),vec3(.012,.016,.024),1.-mu),g);}
   }}`,
  r:'roughnessFactor=mix(.93-.18*gTx.b*step(1.5,vS.z),.09,gGl);',
  n:`if(gGl<.5&&abs(bn.y)<.5)${nrm('gTx','(vS.z==2.?.9:.3)','(sx?vec3(0.,0.,-sign(bn.x)):vec3(sign(bn.z),0.,0.))','vec3(0.,1.,0.)')}`,e:'totalEmissiveRadiance+=gEm;'});
 const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,.5,0);const bi=inst(bg,bm,B.length,true),aS=new Float32Array(B.length*4);
 B.forEach((b,i)=>{bi.setMatrixAt(i,mat4(b.x,0,b.z,0,b.w,b.h,b.d));bi.setColorAt(i,C.set(b.c));aS.set([b.s,b.h,b.type,b.shop],i*4)});bg.setAttribute('aS',new THREE.InstancedBufferAttribute(aS,4));scene.add(bi);
 const box=new THREE.BoxGeometry(1,1,1),dm=patch(new THREE.MeshStandardMaterial({roughness:.9}),{key:'det',fd:'uniform sampler2D uSn;',c:'diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.76,.83,.93),smoothstep(.4,.8,normalize(vWN).y));'});
 const di=fill(box,dm,det,true);scene.add(di);noRef.push(di);
 /* тротуары */
 const pm=patch(new THREE.MeshStandardMaterial({roughness:.9}),{key:'pave',fd:'uniform sampler2D uPa;uniform sampler2D uSn;float gS;vec4 gP;vec4 gN;',
  c:`vec2 pq=vWP.xz+vWP.y*.7;gP=texture2D(uPa,pq*.25);gN=texture2D(uSn,pq*.16);vec4 nl=texture2D(uSn,vWP.xz*.021);vec2 bl=abs(mod(vWP.xz+28.,56.)-28.);float ed=max(bl.x,bl.y);float path=smoothstep(2.3,1.1,abs(ed-18.4));gS=smoothstep(.36,.56,nl.b+gN.b*.35-.1+ (1.-path)*.35-path*.12);
  diffuseColor.rgb=mix(vec3(.2,.2,.215)*(.65+.5*gP.a)*mix(.45,1.,gP.b),vec3(.74,.81,.92)*(.8+.25*gN.b),gS);`,
  r:'roughnessFactor=mix(mix(.35,.7,gP.a),.82,gS);if(gN.a>.93&&gS>.6)roughnessFactor=.25;',
  n:`{vec4 mm=mix(gP,gN,gS);${nrm('mm','1.1','vec3(1.,0.,0.)','vec3(0.,0.,1.)')}}`});
 const si=fill(box,pm,slabs,true);si.castShadow=false;scene.add(si);
 /* мокрая дорога с настоящим отражением */
 const rm=patch(new THREE.MeshStandardMaterial({roughness:.8}),{key:'road',vd:'uniform mat4 uRM;varying vec4 vR;',v:'vR=uRM*modelMatrix*vec4(position,1.);',
  fd:'uniform sampler2D uAs;uniform sampler2D uSn;uniform sampler2D uRef;varying vec4 vR;vec4 gA;float gPd;float gSn;',
  c:`gA=texture2D(uAs,vWP.xz*.17);float p1=texture2D(uAs,vWP.xz*.023).a,p2=texture2D(uAs,vWP.zx*.071+.3).a;gPd=smoothstep(.3,.62,p1*.75+p2*.35);
  vec2 f=mod(vWP.xz,56.)-28.;vec2 af=abs(f);bool rx=af.x<7.,rz=af.y<7.;vec4 sn=texture2D(uSn,vWP.xz*.13);float edge=(rx&&rz)?0.:(rx?af.x:af.y);
  gSn=smoothstep(5.9,7.,edge+(sn.b-.5)*2.2)*.95;float tr=(rx&&rz)?0.:smoothstep(.55,.0,abs(abs(edge-3.4)-.85));gSn=max(gSn,smoothstep(.62,.72,sn.b)*.35*(1.-tr));gPd*=1.-gSn;
  vec3 al=vec3(.052,.054,.06)*(.55+.9*gA.b);float mk=0.;if(rx!=rz){float a=rx?f.x:f.y,b=rx?vWP.z:vWP.x,ab=rx?af.y:af.x;mk=step(abs(a),.09)*step(fract(b/7.),.5)*step(12.5,ab);mk=max(mk,step(8.2,ab)*step(ab,11.4)*step(fract(a/1.25),.5)*step(abs(a),6.6));}
  al=mix(al,vec3(.5),mk*smoothstep(.25,.5,gA.b)*.8);diffuseColor.rgb=mix(al*mix(1.,.45,gPd),vec3(.62,.69,.8),gSn);`,
  r:'roughnessFactor=mix(mix(.62,.05,gPd),.85,gSn);',
  n:nrm('gA','mix(.9,.06,gPd)*(1.-gSn)+gSn*.5','vec3(1.,0.,0.)','vec3(0.,0.,1.)'),
  o:`{vec3 gn=inverseTransformDirection(normal,viewMatrix);vec3 vv=normalize(cameraPosition-vWP);float fr=.05+.95*pow(1.-max(vv.y,0.),4.);vec2 uv=vR.xy/vR.w+gn.xz*mix(.05,.012,gPd);float ds=length(cameraPosition-vWP);float bl=mix(4.2,.6,gPd);float st=mix(.03,.004,gPd);
   vec3 rf=vec3(0.);float ww=0.;for(int i=-3;i<=3;i++){float k=1.-abs(float(i))*.22;rf+=min(textureLod(uRef,uv+vec2(0.,float(i)*st),bl).rgb,vec3(9.))*k;ww+=k;}rf/=ww;outgoingLight+=rf*fr*mix(.55,1.15,gPd)*(1.-gSn*.94);}`});
 const road=new THREE.Mesh(new THREE.PlaneGeometry(W+160,W+160).rotateX(-Math.PI/2),rm);road.receiveShadow=true;scene.add(road);
 /* фонари */
 const pg=mergeGeometries([tag(mv(new THREE.CylinderGeometry(.06,.1,7,8),0,3.5,0),6,0x14181f),tag(mv(new THREE.CylinderGeometry(.16,.2,.8,8),0,.4,0),6,0x14181f),tag(mv(new THREE.CylinderGeometry(.045,.045,2,6),1,7.0,0,0,0,Math.PI/2),6,0x14181f)]);
 const tm=thingMat();scene.add(fill(pg,tm,poles,true));
 const hg=new THREE.BoxGeometry(.75,.09,.3),hm=new THREE.MeshBasicMaterial({color:new THREE.Color(5,3.2,1.7)});scene.add(fill(hg,hm,heads));
 /* лучи в морозном воздухе */
 const add={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};
 const cg=new THREE.CylinderGeometry(.07,1,1,20,1,true);cg.translate(0,.5,0);
 const cm=new THREE.ShaderMaterial({...add,side:THREE.DoubleSide,uniforms:{uT:U.uT,uSn:U.uSn},vertexShader:`varying vec3 vN,vV,vW;varying float vH;void main(){vec4 w=instanceMatrix*vec4(position,1.);vH=position.y;vN=normalize(mat3(instanceMatrix)*normal);vW=w.xyz;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`varying vec3 vN,vV,vW;varying float vH;uniform float uT;uniform sampler2D uSn;void main(){float d=length(vV);vec3 v=vV/d;float f=abs(dot(normalize(vN.xz+1e-4),normalize(v.xz+1e-4)));f=pow(max(f,0.),2.6);float n=texture2D(uSn,vec2(vW.x+vW.z,vW.y*.6-uT*.25)*.06).b;float a=f*pow(max(vH,0.),1.5)*(.35+1.1*n)*smoothstep(1.5,7.,d)*exp(-d*.012)*smoothstep(1.02,.9,vH);gl_FragColor=vec4(vec3(1.,.66,.36)*a*.2,1.);}`});
 const ci=fill(cg,cm,cones);ci.renderOrder=5;scene.add(ci);
 const qd=new THREE.PlaneGeometry(1,1);qd.translate(0,.5,0);const pi=new THREE.InstancedBufferGeometry();pi.index=qd.index;pi.setAttribute('position',qd.attributes.position);
 // aP: x,y,z,h (упакуем в vec4)
 pi.setAttribute('aP',new THREE.InstancedBufferAttribute(new Float32Array(pillars.flatMap(p=>p.slice(0,4))),4));pi.instanceCount=pillars.length;
 const plm=new THREE.Mesh(pi,new THREE.ShaderMaterial({...add,uniforms:{uT:U.uT},vertexShader:`attribute vec4 aP;varying vec2 q;varying float vD;void main(){q=position.xy;vec2 d=cameraPosition.xz-aP.xz;vD=length(d);vec2 r=normalize(vec2(-d.y,d.x));vec3 w=vec3(aP.x+r.x*position.x*1.3,aP.y+position.y*aP.w,aP.z+r.y*position.x*1.3);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec2 q;varying float vD;void main(){float a=exp(-q.x*q.x*42.)*exp(-q.y*3.4)*smoothstep(1.,.75,q.y)*smoothstep(8.,40.,vD)*exp(-vD*.007);gl_FragColor=vec4(vec3(1.,.62,.32)*a*.5,1.);}`}));plm.frustumCulled=false;plm.renderOrder=6;scene.add(plm);stats.n+=pillars.length;
 /* гирлянды */
 const bu=new THREE.InstancedBufferGeometry(),ic=new THREE.OctahedronGeometry(1,1);bu.setAttribute('position',ic.attributes.position);const bA=new Float32Array(bulbs.length*4),bC=new Float32Array(bulbs.length*4);
 bulbs.forEach((b,i)=>{bA.set([b[0],b[1],b[2],b[4]],i*4);C.set(b[3]);bC.set([C.r,C.g,C.b,b[5]||0],i*4)});bu.setAttribute('aP',new THREE.InstancedBufferAttribute(bA,4));bu.setAttribute('aQ',new THREE.InstancedBufferAttribute(bC,4));bu.instanceCount=bulbs.length;stats.n+=bulbs.length;
 const bmsh=new THREE.Mesh(bu,new THREE.ShaderMaterial({uniforms:{uT:U.uT,uTree:U.uTree},vertexShader:`attribute vec4 aP,aQ;varying vec3 c;uniform float uT,uTree;void main(){float s=fract(sin(dot(aP.xyz,vec3(12.9,78.2,37.7)))*4375.5);float on=aQ.a>.5?smoothstep(aP.y-1.,aP.y,uTree*17.):1.;float tw=.55+.45*sin(uT*(1.2+s*2.)+s*40.);float d=distance(cameraPosition,aP.xyz);c=aQ.rgb*(aQ.a>.5?1.2+2.6*tw:1.6+4.*tw)*on+.02;gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+position*aP.w*(1.+d*.012),1.);}`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));bmsh.frustumCulled=false;scene.add(bmsh);
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wires,3));const wi=new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x05070b}));scene.add(wi);noRef.push(wi);
 /* деревья */
 const t1=tree(rnd);scene.add(fill(t1,tm,trees,true));const fg=fir();firs.push({m:mat4(0,.1,0,0,3.05).clone()});scene.add(fill(fg,tm,firs,true));
 const star=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:new THREE.Color(4,2.7,1.2)}));star.position.set(0,16.4,0);star.scale.set(1,1.5,1);scene.add(star);
 const sg=new THREE.SphereGeometry(1,10,6,0,6.3,0,1.6);const sp=fill(sg,patch(new THREE.MeshStandardMaterial({color:0xc4d2e8,roughness:.85}),{key:'sp',fd:'uniform sampler2D uSn;',n:nrm('texture2D(uSn,vWP.xz*.5)','1.2','vec3(1.,0.,0.)','vec3(0.,0.,1.)')}),snowp,true);scene.add(sp);
 /* вывески */
 const sc=document.createElement('canvas');sc.width=1024;sc.height=2048;const X=sc.getContext('2d'),names=['КОФЕ','ГҮЛДЕР','ДӘМХАНА','БАРБЕР','24 / 7','НАН','СТУДИЯ 888','АПТЕКА','ДОНЕР','КИНО','ОПТИКА','ШАЙ','ВЕЛО','КІТАП'],cl=['#ffb45a','#ff6f8e','#ff9d42','#7cc4ff','#7dffb0','#ffd48a','#ffffff','#66ffa0','#ff6a3d','#ff4d5e','#8ad0ff','#ffbf70','#b6ff7a','#ffe3b0'];
 names.forEach((n,i)=>{const y=i*146;X.fillStyle='#07090d';X.fillRect(0,y,1024,146);X.font='800 104px Manrope,Arial,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillStyle=cl[i];X.shadowColor=cl[i];X.shadowBlur=26;X.fillText(n,512,y+76);X.shadowBlur=0;X.strokeStyle=cl[i];X.lineWidth=5;X.globalAlpha=.6;X.strokeRect(12,y+10,1000,126);X.globalAlpha=1});
 const st=new THREE.CanvasTexture(sc);st.colorSpace=THREE.SRGBColorSpace;st.anisotropy=aniso;st.flipY=false;
 const sgm=new THREE.PlaneGeometry(1,1),sr=new Float32Array(signs.map(s=>s.r));sgm.setAttribute('aR',new THREE.InstancedBufferAttribute(sr,1));
 const sm=new THREE.ShaderMaterial({uniforms:{t:{value:st}},vertexShader:`attribute float aR;varying vec2 q;varying float d;void main(){q=vec2(uv.x,(aR+1.-uv.y)*146./2048.);vec4 w=viewMatrix*instanceMatrix*vec4(position,1.);d=-w.z;gl_Position=projectionMatrix*w;}`,fragmentShader:`uniform sampler2D t;varying vec2 q;varying float d;void main(){vec3 c=texture2D(t,q).rgb;gl_FragColor=vec4(c*c*3.2*exp(-d*.006)+.004,1.);}`});
 const sgi=fill(sgm,sm,signs);scene.add(sgi);

 /* машины на обочине */
 const cs=[0x9aa1a8,0x15181d,0xd8dadd,0x5b1218,0x17263f,0x3c4a40,0xb59a63],pk=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const s of[-1,1])for(const o of[-10,-3,4,11])if(rnd()<.42){const x=i*CELL+o,z=j*CELL+s*(BL+1.35);if(Math.abs(x)<13&&z>15&&z<42)continue;if(Math.abs(x-1.5*CELL)<16&&Math.abs(z-1.5*CELL)<12)continue;pk.push({m:mat4(x,0,z,rnd()<.5?0:Math.PI).clone(),c:pick(cs)});colliders.push([x-2.2,x+2.2,z-.95,z+.95,1.4])}
 const cgeo=car(0),cmat=carMat();const parked=fill(cgeo,carMat({value:0}),pk,true);scene.add(parked);
 /* небо и горы */
 const sky=new THREE.Mesh(new THREE.SphereGeometry(900,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uT:U.uT},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w*.99999;}`,
  fragmentShader:`varying vec3 d;uniform float uT;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,45.1)))*43758.5);}void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.052,.05,.075),vec3(.008,.018,.045),smoothstep(0.,.5,y));c+=vec3(.13,.07,.035)*exp(-max(y,0.)*9.);
  vec3 g=floor(n*210.);float s=h(g);vec3 q=fract(n*210.)-.5;c+=step(.9965,s)*smoothstep(.45,.0,length(q))*vec3(.8,.9,1.)*(.5+.5*sin(uT*2.+s*900.))*smoothstep(.08,.35,y);
  vec3 m=normalize(vec3(-.45,.42,-.55));float a=dot(n,m);c+=vec3(1.,.94,.82)*smoothstep(.99955,.9997,a)*2.6+vec3(.22,.27,.4)*pow(max(a,0.),350.)*.9+vec3(.05,.07,.13)*pow(max(a,0.),14.);gl_FragColor=vec4(c,1.);}`}));sky.frustumCulled=false;sky.renderOrder=-5;scene.add(sky);
 const mg=new THREE.PlaneGeometry(1,1,200,26),mp=mg.attributes.position;for(let i=0;i<mp.count;i++){const u=mp.getX(i)+.5,v=mp.getY(i)+.5,a=-Math.PI/2+(u-.5)*3.6,r=430+v*230,rd=1-Math.abs(fbm(u*.999,v*.33,9,5,4)*2-1),e=Math.sin(u*Math.PI)**.5;mp.setXYZ(i,Math.cos(a)*r,(rd**1.5*185+45)*Math.sin(Math.min(1,v*1.25)*Math.PI*.5)*e-6,Math.sin(a)*r)}mg.computeVertexNormals();
 scene.add(new THREE.Mesh(mg,new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:`varying vec3 n,p;void main(){n=normal;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n,p;void main(){vec3 q=normalize(n);if(q.y<0.)q=-q;float l=max(dot(q,normalize(vec3(-.55,.5,.25))),0.);float s=smoothstep(30.,95.,p.y+q.y*30.);vec3 c=mix(vec3(.012,.02,.035),vec3(.17,.23,.36),s)*(.12+1.1*l*l);c=mix(vec3(.075,.062,.075),c,smoothstep(5.,105.,p.y));gl_FragColor=vec4(c,1.);}`})));
 return{noRef,signs:sgi,parked,cgeo,cmat,star,bulbs:bmsh}}
