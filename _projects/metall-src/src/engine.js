import * as T from 'three';
import {mats,build,scale,env,me,J,mv,lathe} from './models.js';
import {FPS,FR,ITEMS} from './items.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>x*x*x*(x*(x*6-15)+10),mix=(a,b,t)=>a+(b-a)*t;
export function base(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.92;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
 const s=new T.Scene();s.environment=env(r);s.environmentIntensity=.8;
 const k=new T.DirectionalLight('#fff1dc',2.6);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.bias=-.0004;k.shadow.normalBias=.012;k.shadow.radius=5;s.add(k,k.target);
 const f=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:'#0b1f1c',opacity:.42}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
 return{r,s,k,c:new T.PerspectiveCamera(32,1,.1,60)};
}
/* сцена 1: лом падает на весы, при прокрутке раскладывается по видам */
export async function heap(canvas,url,onLabels){
 const {r,s,k,c}=base(canvas),D=new Int16Array(await (await fetch(url)).arrayBuffer()),m=mats(),sc=scale(m);s.add(sc.g);
 const n=ITEMS.length,ob=ITEMS.map(([t])=>{const o=build[t](m);s.add(o);return o});
 const P=ob.map(()=>new T.Vector3()),Q=ob.map(()=>new T.Quaternion()),v=new T.Vector3(),q=new T.Quaternion(),pose=(i,f)=>{f=cl(f,0,FR-1);const a=f|0,b=Math.min(FR-1,a+1),t=f-a,A=(a*n+i)*7,B=(b*n+i)*7,g=j=>D[j]/1e4;P[i].set(mix(g(A),g(B),t),mix(g(A+1),g(B+1),t),mix(g(A+2),g(B+2),t));Q[i].set(g(A+3),g(A+4),g(A+5),g(A+6));q.set(g(B+3),g(B+4),g(B+5),g(B+6));Q[i].slerp(q,t).normalize()};
 const E=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
 // раскладка: 5 групп [медь, латунь, алюминий, чёрный, аккумулятор]
 const Z=9;let W=1,H=1,port=true,SL=[],AN=[];const SC={battery:1.9,valve:2.1,can:1.5,disc:1.15,pipe:1.05};
 const layout=()=>{const g=port?i=>[-.28,(i-2)*1.02]:i=>[(i-2)*1.32,0],put=(gr,x,y,z,e)=>{const[a,b]=g(gr);return[new T.Vector3(Z+a+x,y,b+z),e]};
  const c={};SL=ITEMS.map(([t])=>{const j=c[t]=(c[t]||0)+1;
   switch(t){case'coil':return put(0,-.16,.07,-.06,E(0,.4,0));case'pipe':return put(0,.24+j*.075,.03,-.02+j*.03,E(Math.PI/2,0,.12-j*.05));
    case'valve':return put(1,-.05,.09,0,E(.35,.5,0));
    case'wheel':return put(2,-.2,.1,0,E(0,.2,0));case'can':return put(2,.2+((j-1)%3)*.16,j>3?.055:.09,-.17+((j-1)/3|0)*.3,j>3?E(Math.PI/2,0,.5*j):E(0,j,0));
    case'radiator':return put(3,-.2,.075,-.0,E(-Math.PI/2,0,.16));case'disc':return put(3,.2,.03,.02,E(0,0,0));case'beam':return put(3,.02,.075,j>1?-.36:.44,E(0,j>1?.05:-.04,0));case'rebar':return put(3,.5,.02,-.1+j*.02,E(0,1.35+j*.09,0));
    default:return put(4,-.05,.19,0,E(0,.35,0))}});
  AN=[0,1,2,3,4].map(i=>{const[a,b]=g(i);return new T.Vector3(Z+a+(port?.82:0),0,b+(port?0:.62))})};
 const cam=(p)=>{const as=W/H,A=new T.Vector3(),B=new T.Vector3(),t1=new T.Vector3(),t2=new T.Vector3();
  if(port){const d=Math.max(5.8,4.7/as)*(W>480?1.22:1);A.set(-d*.33,d*.42,d*.86);t1.set(.06,.86,-.1);const e=Math.max(5*H/(H-236)/.536,3.05/as/.536),sh=78/H*e*.536;B.set(Z+.3,e*.93,e*.38-sh);t2.set(Z+.3,0,-sh)}
  else{const d=6.4;A.set(-d*.36,d*.4,d*.88);t1.set(-1.35,.72,-.1);const e=Math.max(7,13.2/as);B.set(Z,e*.62,e*.8);t2.set(Z,0,.1)}
  const u=ss(cl(p));c.position.lerpVectors(A,B,u);c.position.y+=Math.sin(u*Math.PI)*1.2;v.lerpVectors(t1,t2,u);c.lookAt(v);k.target.position.set(mix(0,Z,u),0,0);k.position.set(mix(0,Z,u)-3.2,7,3.6);const w=mix(2.1,port?3.3:3.9,u),h=port?mix(2.1,3.4,u):2.4;Object.assign(k.shadow.camera,{left:-w,right:w,top:h,bottom:-h,near:1,far:16});k.shadow.camera.updateProjectionMatrix()};
 let p=0,time=0,done=false,dirty=true,raf=0,on=false,last=0,shown=0;
 const tot=ITEMS.reduce((a,i)=>a+i[1],0);
 const draw=()=>{const f=time*FPS;let kg=0;
  ob.forEach((o,i)=>{pose(i,f);if(f>ITEMS[i][2]*FPS+16)kg+=ITEMS[i][1];const st=(i*7%n)/n*.38,u=ss(cl((p-st*.9)/.6));o.visible=P[i].y>-5;o.position.lerpVectors(P[i],SL[i][0],u);o.position.y+=Math.sin(u*Math.PI)*(1.1+(i%4)*.22);o.scale.setScalar(mix(1,SC[ITEMS[i][0]]||1,u));o.quaternion.copy(Q[i]).slerp(SL[i][1],u);if(u>0&&u<1){q.setFromAxisAngle(v.set(.3,1,.2).normalize(),Math.sin(u*Math.PI)*1.1*(i%2?1:-1));o.quaternion.premultiply(q)}kg-=u>.12?ITEMS[i][1]*(kg>0?1:0):0});
  kg=Math.max(0,kg);shown+=(kg-shown)*.22;if(Math.abs(kg-shown)<.15)shown=kg;sc.show(shown);sc.g.visible=p<.75;
  cam(p);r.render(s,c);onLabels&&onLabels(AN.map(a=>{v.copy(a).project(c);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}),cl((p-.78)/.18));return shown!==kg};
 const loop=t=>{raf=0;const dt=Math.max(.001,Math.min(.05,(t-last)/1000||0));last=t;if(!done){time+=dt;if(time*FPS>=FR-1){time=(FR-1)/FPS;done=true}dirty=true}
  if(dirty)dirty=draw();if(on&&(dirty||!done))raf=requestAnimationFrame(loop)};
 const kick=()=>{dirty=true;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 const size=()=>{W=canvas.clientWidth;H=canvas.clientHeight;if(!W)return;port=W/H<.95;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H,false);c.aspect=W/H;c.fov=port?30:32;c.updateProjectionMatrix();layout();kick()};
 size();
 return{size,run(v){on=v;if(v)kick();else if(raf){cancelAnimationFrame(raf);raf=0}},progress(v){if(Math.abs(v-p)>.0004){p=v;kick()}},end(){done=true;time=(FR-1)/FPS;shown=tot;kick()},still(pp){done=true;time=(FR-1)/FPS;p=pp;for(let i=0;i<60;i++)if(!draw())break},at(t){done=true;time=t;draw()},frame:draw};
}
/* сцена 2: магнит */
export function magnet(canvas,onState){
 const {r,s,k,c}=base(canvas),m=mats(),v=new T.Vector3(),q=new T.Quaternion();
 const X=[-.93,-.31,.31,.93];
 // магнитная шайба на цепи
 const M=new T.Group();s.add(M);const pk=lathe([[0,0],[.2,0],[.235,.012],[.24,.04],[.24,.13],[.225,.15],[.08,.165],[.075,.21],[0,.21]],64),pm=me(pk,m.frame);M.add(pm,Object.assign(me(new T.CylinderGeometry(.2,.2,.006,48),m.zinc),{}));M.children[1].position.y=-.002;
 const lk=[];for(let i=0;i<13;i++){const g=new T.TorusGeometry(.032,.0085,10,20);g.scale(1,1.55,1);lk.push(mv(g,0,.255+i*.079,0,0,i%2?Math.PI/2:0,0))}M.add(me(J(lk),m.zinc));
 // детали
 const it=[],hex=(R0,h,ri)=>{const a=new T.Shape();for(let i=0;i<6;i++)a[i?'lineTo':'moveTo'](Math.cos(i*1.0472)*R0,Math.sin(i*1.0472)*R0);if(ri){const p=new T.Path();p.absarc(0,0,ri,0,Math.PI*2,true);a.holes.push(p)}const g=new T.ExtrudeGeometry(a,{depth:h,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:20});g.translate(0,0,-h/2);g.rotateX(Math.PI/2);return g};
 const bolt=()=>{const a=me(J([mv(hex(.042,.03),0,.1,0),mv(new T.CylinderGeometry(.021,.021,.19,20),0,0,0)]),m.zinc);const th=me(mv(new T.TorusGeometry(.021,.003,6,20),0,0,0,Math.PI/2),m.zinc);for(let i=0;i<9;i++){const t=th.clone();t.position.y=-.09+i*.011;a.add(t)}return a};
 const sp=[[0,0,.0,1],[.13,.05,1.1,1],[-.12,.06,2.2,1],[.02,-.13,.6,0],[-.11,-.09,1.9,0],[.14,-.09,2.7,0],[-.01,.14,.3,0]];
 sp.forEach(([x,z,a,b],i)=>{const o=b?bolt():me(hex(.055,.04,.024),i%2?m.zinc:m.rust);const e=b?new T.Euler(Math.PI/2,0,a):new T.Euler(0,a,0);s.add(o);const ang=i*2.4,rr=i?.045+.04*Math.sqrt(i):0;it.push({o,p:new T.Vector3(X[0]+x,b?.043:.024,z),q:new T.Quaternion().setFromEuler(e),h:new T.Vector3(Math.cos(ang)*rr*1.05,b?-.1:-.03,Math.sin(ang)*rr*1.05),hq:new T.Quaternion().setFromEuler(b?new T.Euler(.12*Math.cos(ang)+(0),a,.14*Math.sin(ang)):new T.Euler(.1,a,.1)),b,u:0,i})});
 const put=(t,x,y,z,e,sc=1)=>{const o=build[t](m);o.position.set(x,y,z);o.rotation.set(...e);o.scale.setScalar(sc);s.add(o)};
 put('coil',X[1],.05,0,[0,.3,0],.62);put('can',X[2]-.11,.105,.02,[0,.4,0],1.75);put('can',X[2]+.1,.063,.06,[Math.PI/2,0,.7],1.75);put('can',X[2]+.03,.105,-.16,[0,2,0],1.75);put('valve',X[3],.066,0,[0,.5,0],1.55);
 let W=1,H=1,x=X[0]-.1,tx=X[1],y=1.05,ty=.9,on=false,raf=0,last=0,cap=false,st=-1,sw=0,hold=0;
 const size=()=>{W=canvas.clientWidth;H=canvas.clientHeight;if(!W)return;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H,false);c.aspect=W/H;const need=2.36/(2*Math.tan(14*Math.PI/180)*c.aspect),d=Math.max(3.7,need);c.fov=28;c.position.set(0,d*.34+.25,d*.94);c.lookAt(0,.47,0);c.updateProjectionMatrix();k.position.set(-2.4,5,3);k.target.position.set(0,0,0);Object.assign(k.shadow.camera,{left:-2.2,right:2.2,top:2,bottom:-1.6,near:1,far:12});k.shadow.camera.updateProjectionMatrix();kick()};
 const step=dt=>{const px=x;x+=(tx-x)*Math.min(1,dt*6);const near=X.reduce((b,a,i)=>Math.abs(a-x)<Math.abs(X[b]-x)?i:b,0),over=Math.abs(X[near]-x)<.15;const low=over&&(near!==0||!cap);ty=low?[.3,.2,.27,.42][near]:.78;y+=(ty-y)*Math.min(1,dt*5);sw+=(cl((px-x)/Math.max(dt,.001)*.12,-.3,.3)-sw)*Math.min(1,dt*7);
  if(near===0&&over&&y<.44)cap=true;let mv=Math.abs(tx-x)>.002||Math.abs(ty-y)>.002||Math.abs(sw)>.002;
  M.position.set(x,y,0);M.rotation.z=sw;
  it.forEach(a=>{const t=cap?1:0,d=cap?dt*(3.6-a.i*.25):dt*2.2;if(a.u!==t){a.u=t>a.u?Math.min(1,a.u+d):Math.max(0,a.u-d);mv=true}const e=cap?a.u*a.u:1-(1-a.u)*(1-a.u);v.copy(a.h).applyQuaternion(M.quaternion).add(M.position);a.o.position.lerpVectors(a.p,v,cap?e:a.u*a.u);q.copy(M.quaternion).multiply(a.hq);a.o.quaternion.copy(a.q).slerp(q,e)});
  const ns=over&&(near||cap)&&Math.abs(y-ty)<.12?near:-1;if(ns!==st&&ns>=0){st=ns;onState&&onState(near)}return mv};
 const loop=t=>{raf=0;const dt=Math.max(.001,Math.min(.04,(t-last)/1000||0));last=t;const mv=step(dt);r.render(s,c);if(on&&mv)raf=requestAnimationFrame(loop)};
 const kick=()=>{if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 size();
 return{size,run(v){on=v;if(v)kick();else if(raf){cancelAnimationFrame(raf);raf=0}},go(i){tx=X[i];if(i===0&&!cap)st=-1;kick()},drag(f){tx=mix(-1.28,1.28,cl(f));kick()},reset(){cap=false;tx=.0;x=-.0;st=-1;kick()},sim(n){for(let i=0;i<n;i++)step(1/30);r.render(s,c)},x:()=>x};
}

export function thumbs(canvas,list){const {r,s,k,c}=base(canvas),m=mats(),o={};r.setPixelRatio(1);r.setSize(360,300,false);c.aspect=1.2;c.fov=24;c.updateProjectionMatrix();s.children.filter(x=>x.material&&x.material.type==='ShadowMaterial').forEach(x=>x.material.opacity=.3);
 k.position.set(-2,4,2.4);Object.assign(k.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:1,far:9});k.shadow.camera.updateProjectionMatrix();
 for(const [t,n,rot] of list){const g=new T.Group();if(n==='cans'){[[-.07,.06,.0,0,0],[.02,.06,-.05,0,1],[.1,.06,.02,0,2],[-.02,.036,.09,1.57,.6],[.07,.036,.1,1.57,-.4]].forEach(a=>{const x=build.can(m);x.position.set(a[0],a[1],a[2]);x.rotation.set(a[3],0,a[4]);g.add(x)})}else if(n==='bars'){for(let i=0;i<7;i++){const x=build.rebar(m);x.position.set(i%2*.03,.014+(i>4?.024:0),(i%5-2)*.036);x.rotation.y=(i%3-1)*.03;g.add(x)}}else{const x=build[t](m);x.rotation.set(...rot);g.add(x)}
  s.add(g);let b=new T.Box3().setFromObject(g);g.position.y-=b.min.y;b=new T.Box3().setFromObject(g);const z=b.getSize(new T.Vector3()),q=b.getCenter(new T.Vector3()),R0=Math.max(z.x,z.y*1.2,z.z*1.0);const d=R0*2.75;c.position.set(q.x+d*.28,q.y+d*.5,q.z+d*.78);c.lookAt(q);r.render(s,c);o[n]=canvas.toDataURL('image/webp',.9);s.remove(g)}return o}
