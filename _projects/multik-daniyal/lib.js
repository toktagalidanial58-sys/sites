import * as T from './three.js';
export {T};
export const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,
 seg=(t,a,b)=>cl((t-a)/(b-a)),sm=k=>k*k*(3-2*k),ss=(t,a,b)=>sm(seg(t,a,b)),eo=k=>1-Math.pow(1-k,3),
 back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2),pop=(t,a,d=.4)=>back(seg(t,a,a+d)),
 V=(x,y,z)=>new T.Vector3(x,y,z),mix3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
export function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
export const rim={value:new T.Color(.25,.35,.6)};
export function M(c,o={}){const m=new T.MeshStandardMaterial({color:c,roughness:.8,metalness:0,...o});
 if(o.norim)return m;
 m.onBeforeCompile=s=>{s.uniforms.rimC=rim;s.fragmentShader='uniform vec3 rimC;\n'+s.fragmentShader.replace('#include <opaque_fragment>','float fr_=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=rimC*fr_*.6*(.3+.7*saturate(normal.y+.3));\n#include <opaque_fragment>')};return m}
export const E_=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)});
export function mesh(g,m,p,r,s){const o=new T.Mesh(g,m);if(p)o.position.set(...p);if(r)o.rotation.set(...r);if(s)typeof s=='number'?o.scale.setScalar(s):o.scale.set(...s);o.castShadow=o.receiveShadow=true;return o}
export const G=(...c)=>{const g=new T.Group();c.forEach(x=>g.add(x));return g};
export const sph=(r,a=28,b=20)=>new T.SphereGeometry(r,a,b),cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),box=(x,y,z)=>new T.BoxGeometry(x,y,z),tor=(r,t,a=10,b=36,arc)=>new T.TorusGeometry(r,t,a,b,arc),cap=(r,l)=>new T.CapsuleGeometry(r,l,10,28);
export function rrect(w,h,r){const p=[],n=8;[[1,-1,-.5],[1,1,0],[-1,1,.5],[-1,-1,1]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n*.5)*Math.PI;p.push(new T.Vector2(a*(w/2-r)+Math.cos(t)*r,b*(h/2-r)+Math.sin(t)*r))}});return new T.Shape(p)}
function rpoly(P,r){const s=new T.Shape(),n=P.length,L=(a,b,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.min(.45,d/l);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};P.forEach((p,i)=>{const a=L(p,P[(i+n-1)%n],r),b=L(p,P[(i+1)%n],r);i?s.lineTo(...a):s.moveTo(...a);s.quadraticCurveTo(p[0],p[1],b[0],b[1])});return new T.Shape(s.getPoints(6).slice(0,-1).filter((p,i,A)=>!i||p.distanceTo(A[i-1])>.004))}
export function rbox(w,h,d,r=.05,b=.02){const g=new T.ExtrudeGeometry(rrect(w-2*b,h-2*b,Math.max(.001,r-b)),{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});g.translate(0,0,-d/2+b);return g}
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
export function planeUV(w,h,r){const g=new T.ShapeGeometry(rrect(w,h,r),8),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g}
export function phone(w=.27,h=.56,screen=null,col=0x1d4f78){const d=w*.13,g=G(mesh(rbox(w,h,d,w*.17,d*.3),M(col,{metalness:.55,roughness:.32})));
 const m=screen?new T.MeshBasicMaterial({map:screen}):E_(0x9fd0ff,1.6);
 const s=mesh(planeUV(w*.92,h*.96,w*.13),m,[0,0,d/2+.002]);s.castShadow=false;g.add(s);g.screen=s;
 g.add(mesh(rbox(w*.88,h*.24,d*.5,w*.12,d*.12),M(col,{metalness:.5,roughness:.35}),[0,h*.34,-d*.62]));
 [[-.26,.40],[-.26,.27],[-.03,.335]].forEach(p=>{g.add(mesh(cyl(w*.1,w*.1,d*.5),M(0x0a0d12,{roughness:.1,metalness:.6}),[-p[0]*w,p[1]*h,-d*1.0],[Math.PI/2,0,0]))});return g}
/* ---------- герой ---------- */
const up=V(0,1,0);
function place(m,a,b){m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())}
export function guy(o={}){
 o={hood:true,top:0x747a81,pants:0x3a3b3e,shoe:0xf3f2ee,skin:0xe3ab80,hair:0x14110f,glasses:true,...o};
 const g=new T.Group(),mt=M(o.top,{roughness:.95}),mp=M(o.pants,{roughness:.95}),ms=M(o.skin,{roughness:.6}),mh=M(o.hair,{roughness:.55}),mw=M(o.shoe,{roughness:.5});
 const up_=new T.Group();g.add(up_);
 const prof=(o.skirt?[[.02,-.5],[.44,-.5],[.43,-.44],[.33,-.1],[.27,.15],[.29,.4],[.24,.57],[.13,.68],[.02,.7]]:[[.02,-.12],[.3,-.12],[.35,-.06],[.37,.1],[.355,.35],[.3,.52],[.2,.64],[.1,.7],[.02,.71]]).map(p=>new T.Vector2(...p));
 const torso=mesh(new T.LatheGeometry(new T.SplineCurve(prof).getPoints(40),36),mt,null,null,[1,1,.84]);up_.add(torso);
 if(!o.skirt)up_.add(mesh(tor(.325,.05),mt,[0,-.08,0],[Math.PI/2,0,0],[1,.84,1]));
 if(o.hood){up_.add(mesh(rbox(.42,.24,.1,.09,.04),mt,[0,.08,.27],[-.05,0,0]));
  [-1,1].forEach(s=>{up_.add(mesh(cyl(.011,.011,.24,8),M(0xf0f0f0),[s*.08,.42,.28],[-.28,0,s*.06]));up_.add(mesh(cyl(.016,.016,.04,8),M(0xb9c0c8,{metalness:.8,roughness:.3}),[s*.087,.3,.315]))});
  up_.add(mesh(tor(.2,.085),mt,[0,.63,-.01],[Math.PI/2,0,0],[1.1,.95,1]));
  if(o.back){const bg=new T.CylinderGeometry(.372,.385,.34,24,1,true,Math.PI-.75,1.5);const bm=mesh(bg,M(0xffffff,{map:o.back,transparent:true,roughness:.7,norim:true}),[0,.28,0],null,[1,1,.86]);bm.castShadow=false;up_.add(bm)}}
 if(o.coat)up_.add(mesh(box(.02,.6,.02),M(0xbfd0dc),[0,.2,.31]));
 if(o.belt)up_.add(mesh(tor(.345,.055),M(o.belt,{roughness:.4}),[0,-.06,0],[Math.PI/2,0,0],[1,.86,1.5]));
 /* голова */
 const hd=new T.Group();hd.position.y=1.02;up_.add(hd);
 up_.add(mesh(cyl(.13,.15,.2),ms,[0,.7,0]));
 hd.add(mesh(sph(.41,36,28),ms,null,null,[1,1.02,.95]));
 hd.add(mesh(sph(.042),ms,[0,-.095,.4],null,[1.05,.85,.9]));
 if(o.hood){const th=Math.PI*.64,R=.468,h=mesh(new T.SphereGeometry(R,40,28,0,Math.PI*2,0,th),M(o.top,{roughness:.95,side:T.DoubleSide}),[0,.02,-.01],[-Math.PI/2,0,0],[1.03,1.04,1.08]);hd.add(h);
  const r=mesh(tor(R*Math.sin(th),.056,16,64),mt,[0,.02,-.01-R*Math.cos(th)*1.04],[0,0,0],[1.03,1.08,1.15]);hd.add(r);
  hd.add(mesh(sph(.15),mt,[0,.36,-.3],[.6,0,0],[1.1,.8,1.2]));
  hd.add(mesh(new T.SphereGeometry(.424,40,20,0,Math.PI*2,0,Math.PI*.33),mh,[0,.0,.004],[.06,0,.1],[1,1.02,.97]));[[-.2,.225,.33,.5,1.0],[-.09,.245,.375,.32,1.15],[.05,.25,.385,.12,1.2],[.18,.235,.345,-.28,1.05]].forEach(p=>hd.add(mesh(sph(.1),mh,[p[0],p[1],p[2]],[-.35,p[0]*1.2,p[3]],[1.15*p[4],.42,.42])));
 }else if(o.hairstyle!='none'){hd.add(mesh(new T.SphereGeometry(.445,36,24,0,Math.PI*2,0,Math.PI*.54),mh,[0,.03,-.03],[-.42,0,0],[1.01,1,1]));
  if(o.hairstyle=='bun'){hd.add(mesh(sph(.17),mh,[0,.36,-.32]));[-1,1].forEach(s=>hd.add(mesh(sph(.13),mh,[s*.3,.2,.2],[0,0,s*.6],[.6,1.2,.7])))}
  if(o.hairstyle=='long'){hd.add(mesh(sph(.36),mh,[0,-.28,-.24],null,[1.2,1.35,.75]));[-1,1].forEach(q=>hd.add(mesh(cap(.105,.42),mh,[q*.37,-.2,.02],[0,0,q*.1])))}
  if(o.hairstyle=='short')[[-.22,.24,.31,.5,1.0],[-.1,.27,.36,.3,1.15],[.05,.275,.375,.1,1.2],[.19,.25,.33,-.3,1.05]].forEach(p=>hd.add(mesh(sph(.1),mh,[p[0],p[1],p[2]],[-.35,p[0]*1.2,p[3]],[1.15*p[4],.45,.42])));
  [-1,1].forEach(s=>hd.add(mesh(sph(.085),ms,[s*.41,-.04,0],null,[.5,1,.8])))}
 const ey=[-1,1].map(s=>{const e=G(mesh(sph(.058),M(0x15110f,{roughness:.15}),null,null,[.85,1.2,.5]),mesh(sph(.017),E_(0xffffff,1.3),[.018,.03,.028]));e.position.set(s*.15,.03,.365);e.rotation.y=s*.3;hd.add(e);return e});
 const br=[-1,1].map(s=>{const b=mesh(cap(.02,.1),mh,[s*.155,.165,.372],[0,s*.35,Math.PI/2+s*.05]);hd.add(b);return b});
 const gl=new T.Group();if(o.glasses){const lm=M(0x07090d,{roughness:.06,metalness:.7,norim:true});[-1,1].forEach(s=>gl.add(mesh(rbox(.235,.165,.05,.07,.018),lm,[s*.142,.04,.42],[0,s*.26,0])));gl.add(mesh(cyl(.016,.016,.09,10),lm,[0,.06,.435],[0,0,Math.PI/2]));[-1,1].forEach(s=>{const c=mesh(cyl(.013,.013,.3,8),lm);place(c,V(s*.262,.07,.39),V(s*.405,.07,.09));gl.add(c)});hd.add(gl)}
 const mm=E_(0x5a2320,.8),cv=(a,b,c)=>new T.TubeGeometry(new T.QuadraticBezierCurve3(V(...a),V(...b),V(...c)),14,.013,8);
 const mouths={smile:mesh(cv([-.085,-.185,.36],[.0,-.26,.41],[.095,-.165,.36]),mm),flat:mesh(cv([-.06,-.2,.365],[0,-.2,.395],[.06,-.2,.365]),mm),sad:mesh(cv([-.07,-.22,.355],[0,-.165,.4],[.07,-.22,.355]),mm),
  open:G(mesh(new T.CircleGeometry(.105,24,Math.PI,Math.PI),E_(0x4a1512,.8),[0,-.155,.4],[.22,0,0]),mesh(rbox(.17,.035,.012,.01,.004),E_(0xffffff,.95),[0,-.172,.402],[.22,0,0]))};
 Object.values(mouths).forEach(m=>{hd.add(m);m.traverse(q=>q.castShadow=false)});
 if(o.mus)hd.add(mesh(cap(.03,.13),mh,[0,-.13,.4],[0,0,Math.PI/2]));
 /* руки/ноги */
 const A1=.3,A2=.28,L1=.31,L2=.31,mk=(m,r,l)=>{const q=mesh(cap(r,l-.02),m);g.add(q);return q};
 const arm=[-1,1].map(()=>({a:mk(mt,.125,A1),b:mk(o.bare?ms:mt,.108,A2-.04),h:(()=>{const h=G(mesh(sph(o.gloves?.17:.098),o.gloves?M(o.gloves,{roughness:.35}):ms,null,null,[.95,.95,1.1]));if(!o.gloves)h.add(mesh(sph(.042),ms,[0,.075,.02],null,[1,1.5,1]));g.add(h);return h})()}));
 const leg=[-1,1].map(()=>({a:mk(mp,.155,L1),b:mk(o.skirt?ms:mp,o.skirt?.09:.145,L2-.05),f:(()=>{const f=G(mesh(sph(.15),mw,[0,.02,.07],null,[.8,.68,1.35]),mesh(rbox(.23,.42,.07,.11,.02),M(0xffffff,{roughness:.6}),[0,-.06,.07],[Math.PI/2,0,0]));g.add(f);return f})()}));
 if(o.hood){const w=G(mesh(cyl(.118,.118,.05),M(0xc9d0d6,{metalness:.9,roughness:.25})),mesh(cyl(.075,.075,.03),M(0x37b9b0,{roughness:.2,emissive:0x0c4f4c}),[0,0,.12],[Math.PI/2,0,0]));g.add(w);g.watch=w}
 const cuffs=[-1,1].map(()=>{const c=mesh(tor(.088,.042,12,30),o.bare?ms:mt);g.add(c);return c});
 function ik(A,B,l1,l2,pole){const d=B.clone().sub(A);let L=d.length();const mx=l1+l2-.004;if(L>mx){d.multiplyScalar(mx/L);B=A.clone().add(d);L=mx}
  const n=d.clone().normalize(),a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a)),p=pole.clone().sub(n.clone().multiplyScalar(pole.dot(n))).normalize();return[A.clone().addScaledVector(n,a).addScaledVector(p,h),B]}
 g.pose=(p={})=>{p={hip:[0,.7,0],lean:0,side:0,twist:0,hL:[-.44,.68,.08],hR:[.44,.68,.08],fL:[-.16,.1,0],fR:[.16,.1,0],aL:0,aR:0,yL:-.15,yR:.15,hx:0,hy:0,hz:0,mouth:'smile',blink:0,gu:0,brow:0,eL:[-1,-.4,-.5],eR:[1,-.4,-.5],kL:[-.25,0,1],kR:[.25,0,1],...p};
  up_.position.set(...p.hip);up_.rotation.set(p.lean,p.twist,p.side,'YXZ');up_.updateMatrix();
  hd.rotation.set(p.hx,p.hy,p.hz,'YXZ');
  for(const k in mouths)mouths[k].visible=k==p.mouth;ey.forEach(e=>e.scale.y=lerp(1,.08,p.blink));
  br.forEach((b,i)=>{b.position.y=.165+p.brow*.05;});
  gl.position.set(0,p.gu*.15,p.gu*.03);gl.rotation.x=-p.gu*1.02;
  [['hL','eL',-1],['hR','eR',1]].forEach(([k,e,s],i)=>{const S_=V(s*.27,.5,0).applyMatrix4(up_.matrix);const[E1,H]=ik(S_,V(...p[k]),A1,A2,V(...p[e]));place(arm[i].a,S_,E1);const W=E1.clone().lerp(H,.86);place(arm[i].b,E1,W);arm[i].h.position.copy(H).addScaledVector(H.clone().sub(E1).normalize(),.05);
   const q=new T.Quaternion().setFromUnitVectors(V(0,0,1),H.clone().sub(E1).normalize());arm[i].h.quaternion.copy(q);cuffs[i].position.copy(W);cuffs[i].quaternion.copy(q);cuffs[i].visible=!o.gloves;if(i==0&&g.watch){g.watch.position.copy(E1).lerp(H,.97);place({position:V(0,0,0),quaternion:g.watch.quaternion},E1,H)}});
  [['fL','kL','aL','yL',-1],['fR','kR','aR','yR',1]].forEach(([k,e,a,y,s],i)=>{const S_=V(s*.15,-.05,0).applyMatrix4(up_.matrix);const[K,F]=ik(S_,V(...p[k]),L1,L2,V(...p[e]));leg[i].a.visible=!o.skirt;place(leg[i].a,S_,K);place(leg[i].b,K,F);leg[i].f.position.copy(F);leg[i].f.rotation.set(p[a],p[y],0,'YXZ')});
  if(g.phone&&p.ph){g.phone.visible=true;g.phone.position.set(...p.ph);g.phone.rotation.set(...(p.pr||[0,0,0]),'YXZ')}else if(g.phone)g.phone.visible=false};
 g.addPhone=(scr)=>{g.phone=phone(.26,.54,scr);g.add(g.phone);return g};
 g.head=hd;g.pose();return g}
/* ходьба: фаза ph в радианах */
export function walk(ph,k=1){const s=Math.sin(ph),c=Math.cos(ph),f=(a)=>[.1+Math.max(0,Math.cos(a))*.17*k,Math.sin(a)*.3*k];const[yl,zl]=f(ph),[yr,zr]=f(ph+Math.PI);
 return{hip:[0,.69-.035*k*Math.abs(s),0],twist:s*.13*k,lean:.05*k,fL:[-.14,yl,zl],fR:[.14,yr,zr],aL:-Math.cos(ph)*.0+(zl<0?.45:-.25)*k*Math.abs(s),aR:(zr<0?.45:-.25)*k*Math.abs(s),hL:[-.43,.74,-s*.3*k],hR:[.43,.74,s*.3*k],hz:s*.04*k}}
export function car(col,suv){const g=new T.Group(),b=M(col,{metalness:.55,roughness:.28}),gl=M(0x0c1218,{metalness:.5,roughness:.08});
 const P=suv?[[-1.7,.35],[-1.72,.95],[-1.6,1.05],[1.05-1.75,1.1],[1.72,1.08],[1.76,.95],[1.74,.35]]:[[-1.8,.35],[-1.84,.62],[-1.7,.8],[-.75,.9],[1.0,.93],[1.78,.86],[1.84,.62],[1.8,.35]];
 
 const ex=(sh,w,bv)=>{const q=new T.ExtrudeGeometry(sh,{depth:w-2*bv,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:4});q.translate(0,0,-w/2+bv);return q};
 g.add(mesh(ex(rpoly(P,.28),1.5,.11),b));const R=suv?[[-.85,1.05],[-.45,1.62],[1.55,1.62],[1.66,1.05]]:[[-.85,.88],[-.2,1.32],[.72,1.34],[1.3,.9]];const r=rpoly(R,.2);
 g.add(mesh(ex(r,1.32,.07),gl));const y=suv?1.66:1.36;g.add(mesh(rbox(suv?2.1:.95,1.22,.09,.12,.035),b,[suv?.55:.26,y,0],[Math.PI/2,0,0]));
 (suv?[.35]:[.22]).forEach((x,i)=>[-1,1].forEach(z=>g.add(mesh(box(.09,suv?.6:.46,.05),b,[x,suv?1.35:1.12,z*.68],[0,0,0]))));
 [-1.1,1.12].forEach(x=>[-1,1].forEach(z=>{const w=G(mesh(cyl(.37,.37,.26,32),M(0x101113,{roughness:.9}),null,[Math.PI/2,0,0]),mesh(cyl(.24,.24,.28,24),M(0xc6ccd2,{metalness:.85,roughness:.25}),null,[Math.PI/2,0,0]));for(let i=0;i<5;i++)w.add(mesh(box(.05,.4,.3),M(0x55595e,{metalness:.6}),null,[0,0,i*Math.PI/5]));w.position.set(x,.37,z*.68);g.add(w)}));
 [-1,1].forEach(z=>{g.add(mesh(rbox(.36,.13,.08,.05,.015),E_(0xfff3d6,3.2),[suv?-1.78:-1.86,suv?.86:.68,z*.5],[0,Math.PI/2,0]));g.add(mesh(rbox(.36,.12,.06,.04,.015),E_(0xff2a1a,1.6),[suv?1.82:1.9,suv?.88:.72,z*.5],[0,Math.PI/2,0]))});
 g.add(mesh(rbox(.8,.24,.06,.05,.02),M(0x0b0d10,{roughness:.3}),[suv?-1.8:-1.9,suv?.62:.5,0],[0,Math.PI/2,0]));return g}
const winT=[];export function wins(seed,cols,rows,wall='#4a5670',lit=.45){const r=rng(seed);const cs=['#ffd58a','#ffc060','#ffe6b8','#9fd2ff'],W=cols*32,H=rows*36,data=[];for(let i=0;i<cols*rows;i++)data.push(r()<lit?cs[Math.floor(r()*r()*4)]:null);
 const f=(em)=>tex(W,H,c=>{c.fillStyle=em?'#000':wall;c.fillRect(0,0,W,H);for(let y=0;y<rows;y++){if(!em){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y*36,W,2)}for(let x=0;x<cols;x++){const d=data[y*cols+x];if(em){if(d){c.fillStyle=d;c.fillRect(x*32+7,y*36+8,18,20)}}else{c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x*32+5,y*36+6,22,24);c.fillStyle=d||'#141c2c';c.fillRect(x*32+7,y*36+8,18,20);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(x*32+15,y*36+8,2,20)}}}});return[f(0),f(1)]}
export function bld(w,h,d,seed,wall,lit=.45,ei=1.5){const u=.36,[a,b]=wins(seed,Math.max(2,Math.round(w/u)),Math.max(2,Math.round(h/u)),wall,lit),[c,e]=wins(seed+77,Math.max(2,Math.round(d/u)),Math.max(2,Math.round(h/u)),wall,lit);
 const m1=M(0xffffff,{map:a,emissive:0xffffff,emissiveMap:b,emissiveIntensity:ei,norim:true}),m2=M(0xffffff,{map:c,emissive:0xffffff,emissiveMap:e,emissiveIntensity:ei,norim:true}),r=M(0xdfe8f5);
 const g=G(mesh(box(w,h,d),[m2,m2,r,r,m1,m1],[0,h/2,0]),mesh(box(w+.1,.12,d+.1),r,[0,h+.05,0]));return g}
export function mountains(seed,W,D,H,snow=.35,c1=0x33405e,c2=0xe9f1ff){const g=new T.PlaneGeometry(W,D,90,22).toNonIndexed();g.rotateX(-Math.PI/2);const p=g.attributes.position,r=rng(seed),o=[...Array(6)].map(()=>r()*9),h=(x,z)=>{let a=0,f=2.2/W*9,q=1;for(let i=0;i<5;i++){a+=(1-Math.abs(Math.sin(x*f+o[i])*Math.cos(z*f*1.3+o[5-i]+x*f*.4)))*q;f*=2.03;q*=.46}return Math.pow(a/1.9,2.2)*H*Math.sin(Math.PI*cl(z/D+.5))};
 const col=[],A=new T.Color(c1),B=new T.Color(c2);for(let i=0;i<p.count;i++)p.setY(i,h(p.getX(i),p.getZ(i)));for(let i=0;i<p.count;i+=3){const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3/H,k=sm(cl((y-snow)/.12)),c=A.clone().lerp(B,k);for(let j=0;j<3;j++)col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=mesh(g,M(0xffffff,{vertexColors:true,flatShading:true,norim:true,roughness:1}));m.castShadow=false;return m}
export function sky(stops,stars=0){const t=tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(s=>g.addColorStop(s[0],s[1]));c.fillStyle=g;c.fillRect(0,0,w,h);});
 const m=new T.Mesh(sph(170,32,24),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false}));m.rotation.y=1;if(stars){const p=pts(stars*5,1,0xffffff,true,1),r=rng(5),a=p.geometry.attributes.position,c=p.geometry.attributes.color;p.material.fog=false;for(let i=0;i<stars*5;i++){const y=.12+r()*.85,q=r()*6.283,h=Math.sqrt(1-y*y),b=Math.pow(r(),3)*1.1+.06;a.setXYZ(i,Math.cos(q)*h*150,y*150,Math.sin(q)*h*150);c.setXYZ(i,b,b,b*1.1)}m.add(p)}return m}
const dot=tex(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
export function pts(n,size,col,add=true,op=1){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));const p=new T.Points(g,new T.PointsMaterial({size,map:dot,color:col,transparent:true,opacity:op,depthWrite:false,vertexColors:true,blending:add?T.AdditiveBlending:T.NormalBlending}));p.frustumCulled=false;return p}
export function snow(n,W,H,D,seed=3,size=.07){const p=pts(n,size,0xffffff,false,.9),r=rng(seed),b=[...Array(n)].map(()=>[r()*W-W/2,r()*H,r()*D-D/2,.5+r()*.7,r()*6]);p.up=t=>{const a=p.geometry.attributes.position;b.forEach((q,i)=>a.setXYZ(i,q[0]+Math.sin(t*.8+q[4])*.25,((q[1]-t*q[3])%H+H)%H,q[2]+Math.cos(t*.6+q[4])*.2));a.needsUpdate=true};return p}
export function bubble(txt,bg,fg,h=.42,glow){const c=document.createElement('canvas').getContext('2d');c.font='700 60px Mr';const w=(c.measureText(txt).width/60)*h*.46+h*.75;
 const s=rrect(w,h,h*.42),g=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:10}),m=glow?M(bg,{emissive:bg,emissiveIntensity:glow,roughness:.4}):M(bg,{roughness:.5});
 const tl=new T.Shape();tl.moveTo(-w*.5+.05,-h*.1);tl.lineTo(-w*.5-.06,-h*.62);tl.lineTo(-w*.5+h*.55,-h*.44);const q=G(mesh(g,m),mesh(new T.ExtrudeGeometry(tl,{depth:.05,bevelEnabled:false}),m));
 const t=tex(Math.round(w*400),Math.round(h*400),(c,W,H)=>{c.font=`700 ${H*.46}px Mr`;c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H*.53)});
 const f=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});const p=mesh(new T.PlaneGeometry(w,h),f,[0,0,.086]);p.castShadow=false;q.add(p);q.w=w;return q}
