import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const cv=document.getElementById('gl'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('nogl')}
if(R)start();
function start(){
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setClearColor(0,0);
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.05,60);
/* студия: длинные софтбоксы с мягкими краями дают блики по кузову */
const soft=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d'),im=x.createImageData(128,64);for(let j=0;j<64;j++)for(let i=0;i<128;i++){const u=Math.min(i,127-i)/22,v=Math.min(j,63-j)/20,k=Math.min(1,u)*Math.min(1,v),o=(j*128+i)*4,q=255*k*k*(3-2*k);im.data[o]=im.data[o+1]=im.data[o+2]=q;im.data[o+3]=255}x.putImageData(im,0,0);return new THREE.CanvasTexture(c)})();
const E=new THREE.Scene();E.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.ShaderMaterial({side:1,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float h=v.y;vec3 c=mix(vec3(.012,.016,.017),vec3(.05,.066,.07),smoothstep(-.1,.5,h));c+=vec3(.10,.12,.12)*exp(-abs(h-.04)*16.);gl_FragColor=vec4(c,1.);}'})));
const box=(w,h,c,k,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:soft,color:new THREE.Color(c).multiplyScalar(k),side:2,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));m.position.set(...p);m.lookAt(0,0,0);E.add(m)};
box(5,15,0xffffff,7,[0,11,0]);box(14,1.3,0xf2fbff,9,[-9,4.2,1]);box(14,1.3,0xf2fbff,9,[9,4.6,-1]);box(9,2.2,0xffffff,5,[1,4,11]);box(9,1.2,0xffe2a8,4,[-2,3,-11]);box(3,.5,0xffffff,8,[6,2,9]);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(E,.012).texture;S.environmentIntensity=1.1;
const key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(3,6,4);S.add(key);
const V=(x,y,z)=>new THREE.Vector3(x,y,z),car=new THREE.Group();S.add(car);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,eo=x=>1-Math.pow(1-x,3);
/* пол: мягкая тень и отражение */
const rad=(f)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);f(g);x.fillStyle=g;x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const flat=(w,h,m,y,o)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.rotation.x=-Math.PI/2;p.position.y=y;p.renderOrder=o;S.add(p);return p};
const floor=flat(15,15,new THREE.MeshBasicMaterial({map:rad(g=>{g.addColorStop(0,'rgba(23,32,33,.90)');g.addColorStop(.45,'rgba(16,23,24,.88)');g.addColorStop(.8,'rgba(11,17,18,.6)');g.addColorStop(1,'rgba(11,17,18,0)')}),transparent:true,depthWrite:false,toneMapped:false}),-.002,-3);
const shade=flat(1,1,new THREE.MeshBasicMaterial({map:rad(g=>{g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)')}),transparent:true,depthWrite:false}),.001,-2);
const glowT=rad(g=>{g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,250,235,.55)');g.addColorStop(.4,'rgba(255,235,190,.12)');g.addColorStop(1,'rgba(255,220,150,0)')});
const add=(o={})=>({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,...o});
const pool=flat(5,6,new THREE.MeshBasicMaterial(add({map:glowT,opacity:0})),.004,-1);
/* состояние: всё движение времени, не прокрутки */
const st={scene:'hero',t0:0,g:0,step:0,step0:0};const G={};let ready=false,ws,U={k:{value:null},r:{value:0},a:{value:1}},bead,beadN=0,layers=[],lights=[],head=[],stone,sparks,crumbs,cr=[],shine={value:-1};
/* трещина: линии по стеклу */
function crackTex(){const N=1024,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');let s=9176;const q=()=>(s=(s*16807)%2147483647)/2147483647;x.fillStyle='#000';x.fillRect(0,0,N,N);x.globalCompositeOperation='lighter';x.lineCap='round';
const ln=(p,w,a)=>{x.strokeStyle=`rgb(${a},${a},${a})`;for(let j=1;j<p.length;j++){x.lineWidth=Math.max(1.1,w*(1-j/p.length*.65));x.beginPath();x.moveTo(...p[j-1]);x.lineTo(...p[j]);x.stroke()}};const n=15,rays=[];
for(let i=0;i<n;i++){let a=(i+q()*.75)/n*6.283,p=[[512,512]],l=0,mx=i%3==0?500:130+q()*250;while(l<mx){const d=11+q()*24;l+=d;a+=(q()-.5)*.36;const z=p[p.length-1];p.push([z[0]+Math.cos(a)*d,z[1]+Math.sin(a)*d])}rays.push(p);ln(p,6.5,235);if(p.length>9){const b=p[6+(q()*3|0)];let u=Math.atan2(b[1]-512,b[0]-512)+(q()>.5?.6:-.6),k=[b];for(let j=0;j<6;j++){u+=(q()-.5)*.4;const z=k[k.length-1];k.push([z[0]+Math.cos(u)*22,z[1]+Math.sin(u)*22])}ln(k,3.4,190)}}
[1,2,3,5].forEach(j=>{for(let i=0;i<n;i++)if(q()>.1*j){const a=rays[i][j],b=rays[(i+1)%n][j];if(a&&b)ln([a,[(a[0]+b[0])/2+(q()-.5)*6,(a[1]+b[1])/2+(q()-.5)*6],b],3.6,175)}});
for(let i=0;i<260;i++){const a=q()*6.283,d=q()*q()*24;x.fillStyle=`rgba(255,255,255,${.2+q()*.6})`;x.fillRect(512+Math.cos(a)*d,512+Math.sin(a)*d,1+q()*5,1+q()*5)}
const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t}
/* край стекла: по нему ложится клей */
function rim(geo){const p=geo.attributes.position,ix=geo.index.array,key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(4)).join(),id={},pts=[],m=[];for(let i=0;i<p.count;i++){const k=key(i);if(!(k in id)){id[k]=pts.length;pts.push(V(p.getX(i),p.getY(i),p.getZ(i)))}m[i]=id[k]}return pts}
new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('m/car.glb',g=>{
const o=g.scene;o.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(o),c=b.getCenter(V());const sz=b.getSize(V()),k=4.5/Math.max(sz.x,sz.z);o.scale.multiplyScalar(k);o.position.set(-c.x*k,-b.min.y*k,-c.z*k);car.add(o);o.updateMatrixWorld(true);
const glass=new THREE.MeshPhysicalMaterial({color:0x07120f,metalness:0,roughness:.03,transparent:true,opacity:.46,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.02,side:2,depthWrite:false});
glass.onBeforeCompile=s=>{s.uniforms.shine=shine;s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vWp;void main(){').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec3 vWp;uniform float shine;void main(){').replace('#include <opaque_fragment>','float sw=vWp.x*.85+vWp.z*.25-shine;float sh=smoothstep(.16,0.,abs(sw))+.7*smoothstep(.05,0.,abs(sw-.3));outgoingLight+=vec3(.9,1.,.97)*sh*.9;diffuseColor.a=min(1.,diffuseColor.a+sh*.4+dot(outgoingLight,vec3(.15)));\n#include <opaque_fragment>');};
const done=new Set();
o.traverse(m=>{if(!m.isMesh)return;const n=m.material.name||'',nm=(m.name+' '+(m.parent?.name||''));
if(!done.has(m.material)){done.add(m.material);const a=m.material;if(/Paint 1/.test(n)){a.color.set(0xa9b3b5);a.map=null;a.metalness=.92;a.roughness=.27;a.clearcoat=1;a.clearcoatRoughness=.03;a.iridescence=0;a.normalMap=a.roughnessMap=a.metalnessMap=a.clearcoatNormalMap=null}else if(/Paint 2/.test(n)){a.color.set(0x15191a);a.map=null;a.metalness=.6;a.roughness=.22;a.clearcoat=1;a.clearcoatRoughness=.04;a.iridescence=0;a.normalMap=a.roughnessMap=a.metalnessMap=a.clearcoatNormalMap=null}else if(/Interior 3/.test(n)){a.color.set(0x2c3233);a.map=null}else if(/Headlight/.test(n)){a.emissive=new THREE.Color(0xfff3d6);head.push(a)}else if(/Brakelight/.test(n)){a.emissive=new THREE.Color(0xff1508);a.emissiveIntensity=2.2}}
if(n=='Glass'){m.material=glass.clone();m.material.onBeforeCompile=glass.onBeforeCompile;m.renderOrder=4;const t=nm.match(/BodyWindshield|BodyRearwindow|BodyWindowsRearSides|BodyDoor[RL]Window/);if(t)(G[t[0]]=m)}
if(/BodyHeadlights/.test(nm)){lights.push(m)}});
ws=G.BodyWindshield;
// в мировых координатах, чтобы удобно двигать
[ws,G.BodyRearwindow,G.BodyWindowsRearSides,G.BodyDoorRWindow,G.BodyDoorLWindow].forEach(m=>{const g2=m.geometry.clone();for(const a of ['position','normal']){const s=g2.attributes[a],f=new Float32Array(s.count*3);for(let i=0;i<s.count;i++){f[i*3]=s.getX(i);f[i*3+1]=s.getY(i);f[i*3+2]=s.getZ(i)}g2.setAttribute(a,new THREE.BufferAttribute(f,3))}
for(const a of Object.keys(g2.attributes))if(a!='position'&&a!='normal')g2.deleteAttribute(a);
g2.applyMatrix4(m.matrixWorld);const n=new THREE.Mesh(g2,m.material);n.renderOrder=4;m.visible=false;m.userData.off=1;car.add(n);g2.computeBoundingBox();n.userData={c:g2.boundingBox.getCenter(V()),op:m.material.opacity};const key=Object.keys(G).find(k=>G[k]==m);G[key]=n});ws=G.BodyWindshield;
// нормаль лобового
const nn=V(),na=ws.geometry.attributes.normal;for(let i=0;i<na.count;i++){const y=na.getY(i);if(y>0)nn.add(V(na.getX(i),y,na.getZ(i)))}nn.normalize();ws.userData.n=nn;const fz=Math.sign(nn.z)||1;if(fz<0){car.rotation.y=Math.PI;car.updateMatrixWorld(true)}
const ax=V(1,0,0),up=nn.clone().cross(ax).normalize();if(up.y<0)up.negate();const bb=ws.geometry.boundingBox,hit=ws.userData.c.clone();{const p=ws.geometry.attributes.position;let best=9,tx=ws.userData.c.x+.28*fz,ty=.06;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i),d=v.clone().sub(ws.userData.c),e=Math.hypot(v.x-tx,d.dot(up)-ty);if(e<best&&na.getY(i)>0){best=e;hit.copy(v)}}}ws.userData.hit=hit;
U.k.value=crackTex();const cm=new THREE.ShaderMaterial(add({side:2,uniforms:{...U,h:{value:hit},ax:{value:ax},up:{value:up}},vertexShader:'uniform vec3 h,ax,up;varying vec2 q;varying vec3 vn,vv;void main(){vec3 d=position-h;q=vec2(dot(d,ax),dot(d,up));vn=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position+normal*.004,1.);vv=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform sampler2D k;uniform float r,a;varying vec2 q;varying vec3 vn,vv;void main(){vec2 u=q/1.7+.5;float d=length(q);float l=texture2D(k,u).r;float s=smoothstep(r,r-.06,d);float t=smoothstep(r-.12,r,d)*s;float f=.75+.5*abs(dot(normalize(vn),normalize(vv)));gl_FragColor=vec4((vec3(.95,1.1,1.08)*f+vec3(1.,.72,.1)*t*1.6)*l*s*a,1.);}'}));
const ck=new THREE.Mesh(ws.geometry,cm);ck.renderOrder=6;ws.add(ck);
// слои триплекса
[[0x8fe0cd,.20],[0xffc83a,.13]].forEach(([c,op],i)=>{const m=new THREE.Mesh(ws.geometry,new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:0,roughness:.08,envMapIntensity:1.2,side:2,depthWrite:false}));m.userData.op=op;m.renderOrder=5;m.visible=false;car.add(m);layers.push(m)});
// клей: огибаем край стекла по углу
{const pts=rim(ws.geometry).map(v=>{const d=v.clone().sub(ws.userData.c);return{v,x:d.dot(ax),y:d.dot(up)}}).sort((p,q)=>p.x-q.x||p.y-q.y),cr2=(o,p,q)=>(p.x-o.x)*(q.y-o.y)-(p.y-o.y)*(q.x-o.x),half=A=>{const h=[];for(const p of A){while(h.length>1&&cr2(h[h.length-2],h[h.length-1],p)<=1e-6)h.pop();h.push(p)}h.pop();return h};
const hull=[...half(pts),...half([...pts].reverse())].map(p=>p.v),L=new THREE.CatmullRomCurve3(hull,true,'centripetal').getSpacedPoints(90).slice(0,-1).map(v=>v.clone().lerp(ws.userData.c,.03).addScaledVector(nn,-.004));
const cu=new THREE.CatmullRomCurve3(L,true,'centripetal'),lg=new THREE.BufferGeometry().setFromPoints(cu.getSpacedPoints(240)),gm=new THREE.TubeGeometry(cu,300,.013,8,true);beadN=gm.index.count;bead=new THREE.Mesh(gm,new THREE.MeshStandardMaterial({color:0x2a2000,emissive:0xff9a00,emissiveIntensity:1.2,roughness:.4}));bead.userData.cu=cu;bead.renderOrder=3;car.add(bead);[[ws,0xbff5e6],[layers[0],0x8fe0cd],[layers[1],0xffc83a]].forEach(([m,c])=>{const l=new THREE.Line(lg,new THREE.LineBasicMaterial({color:c,transparent:true,opacity:0}));l.renderOrder=7;m.add(l);m.userData.ln=l});
const noz=new THREE.Sprite(new THREE.SpriteMaterial(add({map:glowT,color:0xffcf3a})));noz.scale.setScalar(.34);noz.renderOrder=8;car.add(noz);bead.userData.noz=noz}
// камень и искры
stone=new THREE.Mesh(new THREE.IcosahedronGeometry(.035,1),new THREE.MeshStandardMaterial({color:0x6d6a64,roughness:.95}));{const p=stone.geometry.attributes.position;for(let i=0;i<p.count;i++){const f=.75+.4*Math.abs(Math.sin(p.getX(i)*190+p.getY(i)*70+p.getZ(i)*130));p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.8,p.getZ(i)*f)}stone.geometry.computeVertexNormals()}stone.visible=false;car.add(stone);
// крошка закалённого стекла
const M=innerWidth<800?700:1300;crumbs=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.013,0),new THREE.MeshPhysicalMaterial({color:0xbfeadf,roughness:.05,metalness:.1,envMapIntensity:2.6,transparent:true,opacity:.85,flatShading:true}),M);crumbs.frustumCulled=false;crumbs.visible=false;crumbs.renderOrder=7;car.add(crumbs);
// фары
lights.forEach(m=>{const g=m.geometry.attributes.position,A=[V(),V()],n=[0,0];for(let i=0;i<g.count;i++){const v=V().fromBufferAttribute(g,i);m.localToWorld(v);const k=v.x>0?1:0;A[k].add(v);n[k]++}A.forEach((v,i)=>{if(!n[i])return;v.divideScalar(n[i]);const s=new THREE.Sprite(new THREE.SpriteMaterial(add({map:glowT,opacity:0,color:0xfff0cc})));s.position.copy(v).add(V(0,.01,.10));s.renderOrder=9;S.add(s);(m.userData.s??=[]).push(s)})});
// отражение в полу
const mir=o.clone(true),drop=[];mir.traverse(m=>{if(m.isMesh&&(/^Interior|Wipers|Engine|Pedal/.test(m.name)||m.userData.off))drop.push(m)});drop.forEach(m=>m.visible=false);const mg=new THREE.Group();mg.add(mir);mg.scale.y=-1;car.add(mg);mg.traverse(m=>m.renderOrder=-5);G.mir=mg;
shade.scale.set(2.5,5.2,1);pool.position.z=2.9;
S.add(new THREE.Group());ready=true;st.t0=now();window.__G=G;document.documentElement.classList.add('ready');
},e=>{const b=document.getElementById('ld');if(b)b.style.transform=`scaleX(${cl(e.loaded/2577552)})`},()=>document.documentElement.classList.add('nogl'));
/* время */
let T=0,last=performance.now(),hold=0;const now=()=>T;
/* ракурсы: азимут, высота, дистанция, цель y,z, сдвиг кадра x (десктоп), y (телефон) */
const P={hero:[.55,.17,8.6,.62,0,.215,.155,.0],pick0:[.42,.40,8.2,.7,.2,-.235,.03],pick1:[Math.PI-.55,.46,8.2,.7,-.2,-.235,.03],pick2:[1.15,.24,8.6,.7,0,-.235,.03],how:[.46,.62,5.8,.86,.3,.24,.02],now:[-.10,.10,10.2,.55,0,0,.0]};
const C={az:1.5,el:.1,d:9,ty:.6,tz:0,sx:.2,sy:.15};
let W=0,H=0,q=1;function size(){W=cv.clientWidth;H=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,2)*q);R.setSize(W,H,false);cam.aspect=W/H}addEventListener('resize',()=>{if(Math.abs(innerWidth-W)>2||Math.abs(cv.clientHeight-H)>120)size()});size();
const pt={x:0,y:0};addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){pt.x=e.clientX/innerWidth-.5;pt.y=e.clientY/innerHeight-.5}},{passive:true});
const lab=document.getElementById('lab');let labK='';
function label(k,p){if(!lab)return;if(k!=labK){labK=k;lab.classList.remove('on');if(k){lab.firstElementChild.textContent=window.TX?TX(k):k;lab.dataset.k=k;void lab.offsetWidth;lab.classList.add('on')}}if(k&&p){const v=p.clone();car.localToWorld(v);v.project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;lab.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;lab.classList.toggle('l',x>W*(W<861?.45:.62))}}
/* замена лобового: x — секунды от начала */
function swap(x,o){const n=ws.userData.n;let r=0,lift=0,op=1,bd=0,a=1,sp=0;
if(x>=o.hit){r=.10;const y=x-o.hit;r+=.17*eo(cl(y/.25))+.13*eo(cl((y-.9)/.3))+.2*eo(cl((y-1.7)/.45))+.35*eo(cl((y-2.5)/.6))}
if(x>o.off){const y=eio(cl((x-o.off)/1.5));lift=y;op=1-cl((x-o.off-.9)/.6)}
if(x>o.glue)bd=cl((x-o.glue)/2.1);
if(x>o.on){r=0;const y=cl((x-o.on)/1.7);lift=1-eio(y);op=cl((x-o.on)/.4);sp=cl((x-o.on-.2)/1.45);if(y>=1)bd=1}
ws.position.copy(n).multiplyScalar(lift*1.15);ws.position.y+=lift*.25;ws.rotation.set(0,0,Math.sin(lift*Math.PI)*.05);ws.visible=op>.01;ws.userData.ln.material.opacity=op*cl(lift*5)*.9;ws.material.opacity=ws.userData.op*op;U.r.value=r;U.a.value=op;
const land=x>o.on+1.7?Math.exp(-(x-o.on-1.7)*2.2):0;
setBead(bd,x>o.on+1.7?land*1.6:.95,x>o.on+1.7?land:1);
shine.value=x>o.on+1.7?-1.6+(x-o.on-1.7)*2.3:-9;
layers.forEach((l,i)=>{const y=o.split?(1-sp)*(i+1)*.24:0;l.visible=!!o.split&&x>o.on&&sp<1;l.position.copy(ws.position).addScaledVector(n,-y);l.rotation.copy(ws.rotation);l.material.opacity=l.userData.op*cl((x-o.on)/.4)*cl((1-sp)*6);l.userData.ln.material.opacity=l.material.opacity/l.userData.op*.9});
const y=(x-o.hit)/.32+1;stone.visible=y>0&&x<o.hit+1.1;if(stone.visible){const h=ws.userData.hit;if(x<o.hit){const k=1-y;stone.position.copy(h).add(V(k*.6,k*.75,(n.z>0?1:-1)*k*4.2))}else{const k=x-o.hit;stone.position.copy(h).add(V(-k*.8,k*1.5-k*k*2.6,(n.z>0?1:-1)*k*1.6))}stone.rotation.set(x*17,x*11,0)}
return{r,lift,bd}}
function setBead(p,em,vis){bead.geometry.setDrawRange(0,Math.floor(beadN*p/3)*3);bead.visible=p>0&&vis>.02;bead.material.emissiveIntensity=em;const z=bead.userData.noz;z.visible=p>0&&p<1;if(z.visible)z.position.copy(bead.userData.cu.getPointAt(p%1))}
/* закалённое стекло: крошка, затем новое */
const sm=[];function burst(ms){let i=0;const M=crumbs.count;ms.forEach((m,j)=>{const p=m.geometry.attributes.position,e=Math.floor(M/ms.length);for(let k=0;k<e;k++,i++){const a=Math.random()*p.count|0,v=V().fromBufferAttribute(p,a);if(Math.random()>.3)v.lerp(V().fromBufferAttribute(p,Math.random()*p.count|0),Math.random()*.9);const out=m.userData.c.clone().setY(0).normalize().multiplyScalar(.5+Math.random()*1.1);sm[i]={p:v,v:out.add(V((Math.random()-.5)*.9,.3+Math.random()*1.3,(Math.random()-.5)*.9)),r:Math.random()*9,s:.45+Math.random()*1.05,d:Math.random()*.09}}})}
const D=new THREE.Object3D();function fly(t){crumbs.visible=t>=0&&t<2.7;if(!crumbs.visible)return;for(let i=0;i<sm.length;i++){const c=sm[i],y=Math.max(0,t-c.d);let py=c.p.y+c.v.y*y-4.9*y*y;const g=.012;let k=1;if(py<g){const tl=(c.v.y+Math.sqrt(c.v.y*c.v.y+19.6*Math.max(.01,c.p.y-g)))/9.8;py=g+Math.abs(Math.sin((y-tl)*13))*.10*Math.exp(-(y-tl)*7);k=tl/y+(1-tl/y)*.35}D.position.set(c.p.x+c.v.x*y*k,py,c.p.z+c.v.z*y*k);D.rotation.set(c.r+y*7*k,c.r*2+y*5*k,0);D.scale.setScalar(c.s*(1-cl((t-2.1)/.6)));D.updateMatrix();crumbs.setMatrixAt(i,D.matrix)}crumbs.instanceMatrix.needsUpdate=true}
let bst=-1;const others=()=>[G.BodyRearwindow,G.BodyWindowsRearSides,G.BodyDoorRWindow,G.BodyDoorLWindow];
function frame(dt){if(!ready)return;const m=W<861,s=st.scene;let key=s=='pick'?'pick'+st.g:s,p=P[key],x=T-st.t0,amb=0,li=.25,shk=0;
others().forEach(o=>{o.position.set(0,0,0);o.visible=true;o.material.opacity=o.userData.op});
if(s=='hero'){const L=15.5,y=(x%L);const o={hit:2.2,off:6.6,glue:8.2,on:10.4};const z=swap(y,o);amb=Math.sin(x*.16)*.42;li=.25+.75*eo(cl((x-.5)/.5))*(x<.9?(Math.sin(x*46)>0?1:.25):1);shk=y>o.hit?Math.exp(-(y-o.hit)*7):0;
label(y<o.hit?'':y<o.hit+1.6?'l0':y<o.off?'l1':y<o.glue?'l2':y<o.on?'l3':y<13.9?'l4':'',ws.userData.hit);fly(-1)}
else if(s=='pick'){if(st.g==0){const o={hit:.7,off:3.9,glue:5.3,on:7.3};swap(Math.min(x,14),o);shk=x>o.hit?Math.exp(-(x-o.hit)*7):0;label(x<o.hit?'':x<o.off?'l1':x<o.glue?'l2':x<o.on?'l3':x<11?'l4':'',ws.userData.hit);fly(-1)}
else{swap(99,{hit:0,off:0,glue:0,on:0});const ms=st.g==1?[others()[0]]:others().slice(1);if(bst!=st.t0){bst=st.t0;burst(ms)}const h=.9;fly(x-h);shk=x>h?Math.exp(-(x-h)*7)*.7:0;const on=3.5;ms.forEach(o=>{const c=o.userData.c,k=1-eio(cl((x-on)/1.4));o.visible=x<h||x>on;if(x>on){const d=st.g==1?V(0,.8,Math.sign(c.z)*.9):V(Math.abs(c.x)>.1?Math.sign(c.x)*1.2:0,Math.abs(c.x)>.1?0:.9,0);o.position.copy(d).multiplyScalar(k);o.material.opacity=o.userData.op*cl((x-on)/.4)}});if(x>on+1.4)shine.value=st.g==1?-1.6+(x-on-1.4)*2.3:-1.9+(x-on-1.4)*2.3;
const lp=(st.g==1?others()[0]:others().slice(2).sort((p,q)=>q.userData.c.x*(car.rotation.y?-1:1)-p.userData.c.x*(car.rotation.y?-1:1))[0]).userData.c;label(x<h?'':x<2.9?'l5':x<on+1?'':x<9?'l4':'',lp)}amb=Math.sin(x*.25)*.10}
else if(s=='how'){const y=T-st.step0,i=st.step;const o={hit:-9,off:99,glue:99,on:99,split:1};
if(i==0){o.off=.9;swap(y,o)}else if(i==1){swap(50,{hit:0,off:0,glue:99,on:99});setBead(1,.35+.35*Math.sin(y*4),1);bead.userData.noz.visible=true;bead.userData.noz.position.copy(bead.userData.cu.getPointAt((y*.32)%1))}else if(i==2){swap(50+y,{hit:0,off:0,glue:50.4,on:99})}else swap(50+y,{hit:0,off:0,glue:0,on:50.3,split:1});
label('',null);fly(-1);amb=Math.sin(T*.22)*.13}
else if(s=='now'){swap(99,{hit:0,off:0,glue:0,on:0});label('');fly(-1);amb=Math.sin(x*.2)*.22;li=1.25}
if(RM)amb=0;
const f=m?cl(1.02/cam.aspect*.76,1,1.75):1,k=1-Math.exp(-dt*2.6),to=(a,v)=>C[a]+=(v-C[a])*k;let az=p[0]+amb+pt.x*.22;while(az-C.az>Math.PI)az-=6.28319;while(az-C.az<-Math.PI)az+=6.28319;to('az',az);to('el',p[1]+pt.y*.08);to('d',p[2]*f);to('ty',p[3]);to('tz',p[4]);to('sx',m?0:p[5]);{const fl=s=='now'?0:1;floor.material.opacity+=(fl-floor.material.opacity)*k*1.6;G.mir.visible=q>.74&&floor.material.opacity>.93;floor.visible=floor.material.opacity>.02}to('sy',m?p[6]:(s=='now'?-.09:0));
const ce=Math.cos(C.el);cam.position.set(Math.sin(C.az)*ce*C.d,C.ty+Math.sin(C.el)*C.d,C.tz+Math.cos(C.az)*ce*C.d);cam.lookAt(0,C.ty,C.tz);if(shk>.01){cam.rotation.z+=Math.sin(T*70)*.006*shk;cam.rotation.x+=Math.cos(T*61)*.005*shk}
cam.setViewOffset(W,H,-C.sx*W,C.sy*H,W,H);cam.updateProjectionMatrix();
head.forEach(a=>a.emissiveIntensity=li*6);lights.forEach(l=>l.userData.s?.forEach(z=>{const v=cl(Math.cos(C.az)*1.3);z.material.opacity=cl(li)*v*.9;z.scale.setScalar(.7+li*.7)}));pool.material.opacity=cl(li)*.17;
R.render(S,cam)}
let slow=0,n=0;function loop(t){const raw=t-last,dt=Math.min(.05,raw/1000);last=t;if(!window.__hold&&!document.hidden&&st.on!==false){T+=dt;frame(dt);if(ready&&raw<250&&++n>50){slow=slow*.95+raw*.05;if(slow>25&&q>.5){q-=.15;slow=16;n=0;size();}}}requestAnimationFrame(loop)}requestAnimationFrame(loop);
window.CAR={go(s,g,f){if(f)st.t0=T;if(s=='pick'&&g!=null)st.g=g;if(st.scene!=s||g!=null){st.scene=s;st.t0=T;}},step(i){st.step=i;st.step0=T},on(v){st.on=v},relabel(){labK='~'},hitTest(x,y){if(!ready)return-1;const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(x/W*2-1,1-y/H*2),cam);const L=[ws,...others()],h=r.intersectObjects(L,false)[0];if(!h)return-1;const i=L.indexOf(h.object);return i==0?0:i==1?1:2},
sim(sec){for(let i=0;i<sec*30;i++){T+=1/30;frame(1/30)}},sim2(t){for(let i=0;i<12;i++){T+=t/12;const r=R.render;if(i<11)R.render=()=>{};frame(Math.max(.4,t/12));R.render=r}},ready:()=>ready};
}
