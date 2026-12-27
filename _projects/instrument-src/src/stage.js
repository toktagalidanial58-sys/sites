// Живая сцена: стена с нарисованными местами, перфоратор снимается, разбирается, собирается обратно
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {patchShadows,patchTone,patchLight,planeShadow,PSG,studio,concrete,grain,mats,hex} from './look.js';
const {PI,min,max,abs,sin,cos,exp,round}=Math,cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,oc=x=>1-Math.pow(1-x,3);
export const loader=()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l};
let patched=0;
export function makeRenderer(canvas,lite,alpha){if(!patched){patched=1;patchShadows(lite?10:14,lite?20:26);patchTone();patchLight()}
  const r=new T.WebGLRenderer({canvas,antialias:true,alpha:!!alpha,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__shot});r.shadowMap.enabled=true;r.shadowMap.type=T.BasicShadowMap;r.toneMapping=T.AgXToneMapping;return r}
// куда уезжает деталь: x вперёд к буру, y от зрителя, z вверх (мм), порядок появления 0…1
const EX={handle:[-205,0,0,0],grip:[-205,0,0,0],trigger:[-205,-34,0,.05],bellows:[-150,0,0,.02],boot:[-205,0,0,0],
 shellF:[-60,-300,-285,.0],screwsF:[-60,-330,-285,.0],selbase:[-60,-300,-285,.0],selector:[-60,-340,-285,.0],label:[-60,-300,-285,0],shellB:[-10,150,34,.04],spine:[-10,150,96,.04],
 cap2:[-96,0,-66,.16],stator:[-96,0,-48,.14],statwind:[-96,0,-48,.14],armshaft:[-96,-8,74,.12],armcore:[-96,-8,74,.12],armwind:[-96,-8,74,.12],commut:[-96,-8,74,.12],fan:[-96,-8,92,.12],brushes:[-96,-8,74,.12],carbon:[-96,-8,74,.12],
 gearcase:[72,0,0,.2],crank:[226,0,0,.24],piston:[226,0,0,.24],oring:[226,0,0,.24],cylinder:[312,0,0,.27],striker:[386,0,0,.3],anvil:[406,0,0,.32],spindle:[474,0,0,.34],nose:[612,0,0,.37],bolts:[634,0,0,.37],clamp:[640,0,0,.4],side:[640,0,0,.4],sideend:[640,0,0,.4],rod:[640,0,0,.4],rodclip:[640,0,0,.4],ring:[664,0,0,.43],spring:[676,0,0,.44],sleeve:[716,0,0,.46],cap:[748,0,0,.48],bit:[784,0,0,.5]};
const INNER=new Set('gearcase spindle spring cylinder piston oring striker anvil crank armshaft armcore armwind commut fan stator statwind brushes carbon'.split(' '));
// остановки осмотра: центр кадра по оси, якорь подписи (в координатах детали)
export const STOPS=[{x:-352,a:['trigger',-150,-10,-38]},{x:-120,a:['armwind',-21,-24,-60]},{x:112,a:['crank',-57,-20,-30]},{x:448,a:['striker',30,-14,0]},{x:842,a:['sleeve',132,-20,0]}];
export async function createStage(o){
  const lite=o.lite,r=makeRenderer(o.canvas,lite);const S=new T.Scene(),env=studio(r);S.environment=env;const con=concrete(r,lite?1024:1536),gr=grain(r,lite?512:1024);
  const U={ex:{value:0},sc:{value:1},kF:{value:new T.Vector4(-60,60,520,620)},kF2:{value:new T.Vector4(.12,0,0,0)}},M=mats(env,gr,U);
  const cam=new T.PerspectiveCamera(20,1,200,9000),key=new T.DirectionalLight('#fff5ea',4),fill=new T.DirectionalLight('#cddcf5',.5),rim=new T.DirectionalLight('#dfe9ff',0);
  key.castShadow=true;const sc=key.shadow.camera;key.shadow.mapSize.setScalar(lite?1536:2560);key.shadow.bias=-.0005;key.shadow.normalBias=.9;S.add(key,key.target,fill,rim);fill.position.set(900,-100,700);
  const L=loader(),tx=new T.TextureLoader(),img=u=>new Promise((k,e)=>tx.load(u,t=>{t.colorSpace=T.NoColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;k(t)},0,e));
  const [sdf,g]=await Promise.all([img(o.base+'wall.webp'),L.loadAsync(o.base+'perf.glb')]);const B=o.wall; // x0,y0,w,h,диапазон мм
  // стена
  const ps=planeShadow(r,key,'w,-61.4',lite?20:24,lite?30:44),wu={...ps.U,con:{value:con},gr:{value:gr},sdf:{value:sdf},sb:{value:new T.Vector4(B[0],B[1],B[2],B[3])},pc:{value:hex('#0d3aa2')},uD:{value:0},uC:{value:1},uP:{value:9e3},kF:U.kF,kF2:U.kF2,gl:{value:new T.Vector4(0,0,300,0)}},wm=new T.MeshStandardMaterial({roughness:.86,metalness:0,envMap:env,envMapIntensity:.62});wm.defines={...wm.defines,KFALL:1,WSH:'vWP.xy'};
  wm.onBeforeCompile=s=>{Object.assign(s.uniforms,wu);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform sampler2D con,sdf,gr;uniform vec4 sb,kF,kF2,gl;uniform vec3 pc;uniform float uD;vec4 cA,cB;float kP,kJ,kH,kC;vec2 kHd;uniform float uC,uP;'+PSG)
   .replace('#include <map_fragment>',`vec2 w=vWP.xy;cA=texture2D(con,w/690.+.13);cB=texture2D(gr,w.yx/2300.+.37);vec4 cC=texture2D(gr,w/760.+.61);float al=.475*(1.+(cA.b-.5)*.26+(cB.a-.5)*.85+(cC.a-.5)*.42);al=mix(al,.34,uD*.75);al*=mix(.70,1.,cA.a);
    float d=(texture2D(sdf,(w-sb.xy)/sb.zw).r-.5)*${B[4].toFixed(1)};float e=(cA.b-.5)*2.6+(cA.r-.5)*2.;kP=smoothstep(-.8,.8,d+e)*step(w.x,uP)*step(abs(w.x-sb.x-sb.z*.5),sb.z*.5)*step(abs(w.y-sb.y-sb.w*.5),sb.w*.5);
    vec3 col=vec3(al)*vec3(.955,1.,1.035);vec3 pt=pc*(1.+(cA.b-.5)*.22+(cC.a-.5)*.55);float pore=smoothstep(.15,.7,cA.a);col=mix(col,pt,kP*mix(.4,1.,pore)*(1.-uD));
    vec2 jw=vec2(mod(w.x+330.+600.,1200.)-600.,mod(w.y-240.+1200.,2400.)-1200.);vec2 ja=abs(jw);float j=max(exp(-pow(ja.x/1.5,2.)),exp(-pow(ja.y/1.5,2.)));kJ=j;col*=1.-.55*j;col*=1.-.10*max(exp(-pow(ja.x/14.,2.)),exp(-pow(ja.y/14.,2.)));
    vec2 hq=vec2(mod(jw.x-424.+600.,1200.)-600.,mod(jw.y-92.+600.,1200.)-600.);float hr=length(hq);kH=(1.-smoothstep(12.2,13.6,hr))*step(300.,uP);kHd=step(300.,uP)*hq/max(hr,1.)*smoothstep(9.,13.,hr)*(1.-smoothstep(13.,14.5,hr));col*=1.-.55*kH;
    kC=1.-uC*.72*smoothstep(-26.,9.,d);diffuseColor.rgb=col*mix(vec3(1.),vec3(.020,.0265,.034),uD);`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.90,.60,kP*(1.-uD));')
   .replace('#include <normal_fragment_maps>','{vec2 n=(cA.rg-.5)*.62;n*=mix(1.,.6,kP)*(1.-uD*.8);n-=kHd*1.1;normal=normalize(normal+vec3(n,0.));}')
   .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=kC;reflectedLight.indirectSpecular*=kC;')
   .replace('#include <opaque_fragment>','{vec2 q=(vWP.xy-gl.xy)/gl.z;outgoingLight+=vec3(.0135,.0160,.0205)*exp(-dot(q,q))*gl.w;}\n#include <opaque_fragment>')};
  const wall=new T.Mesh(new T.PlaneGeometry(9000,7000),wm);wall.position.z=-62;wall.onBeforeRender=ps.draw;S.add(wall);
  // инструмент
  const R=new T.Group(),G=g.scene;G.rotation.x=-PI/2;R.add(G);S.add(R);const P={},all=[];G.updateMatrixWorld(true);
  const ms=[];G.traverse(m=>m.isMesh&&ms.push(m));U.sc.value=ms[0].scale.x;
  for(const m of ms){m.material=M(m.material.name);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const n=m.name,h=new T.Group();m.parent.remove(m);const piv={crank:[-57,0,0],armshaft:[-21,0,0],armcore:[-21,0,0],armwind:[-21,0,0],commut:[-21,0,0],fan:[-21,0,0]}[n]||[0,0,0];m.position.x-=piv[0];m.position.y-=piv[1];m.position.z-=piv[2];h.position.set(...piv);h.add(m);G.add(h);P[n]={m,h,piv,e:EX[n]||[0,0,0,0],i:INNER.has(n)};all.push(P[n]);if(P[n].i)h.visible=false}
  // название прокатчика на корпусе
  if(o.name){const c=document.createElement('canvas');c.width=1024;c.height=640;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#14171a';const nm=o.name.toUpperCase();let fs=230;const ft=()=>x.font=`800 ${fs}px "RF",Arial,sans-serif`;ft();let ln=[nm];if(x.measureText(nm).width>980&&nm.includes(' ')){const w=nm.split(' ');let b=1,bd=1e9;for(let i=1;i<w.length;i++){const q=max(x.measureText(w.slice(0,i).join(' ')).width,x.measureText(w.slice(i).join(' ')).width);if(q<bd){bd=q;b=i}}ln=[w.slice(0,b).join(' '),w.slice(b).join(' ')]}
   while(max(...ln.map(l=>x.measureText(l).width))>980&&fs>30){fs-=4;ft()}if(ln.length>1&&fs>230){fs=230;ft()}ln.forEach((l,i)=>x.fillText(l,512,320+(i-(ln.length-1)/2)*fs*1.0));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
   // полоса на цилиндре мотора
   const w=55,hh=w*640/1024,ge=new T.PlaneGeometry(1,1,2,14),p=ge.attributes.position,nn=ge.attributes.normal;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),a=-v*hh/43.4;const y=-cos(a)*42.36;p.setXYZ(i,-21+sin(a)*42.36,y,-82+u*w);nn.setXYZ(i,sin(a),-cos(a),0)}
   const dm=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,envMap:env,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:T.DoubleSide});const d=new T.Mesh(ge,dm),h=new T.Group();h.add(d);G.add(h);P.label={m:d,h,piv:[0,0,0],e:EX.label};all.push(P.label);d.receiveShadow=true}
  // кабель: гибкая трубка, один конец держится за хвостовик
  const CN=46,CR=7,cg=new T.BufferGeometry(),cp=new Float32Array((CN+1)*(CR+1)*3),cq=new Float32Array(cp.length),cc=new Uint8Array((CN+1)*(CR+1)*4).fill(255),ci=[];for(let i=0;i<CN;i++)for(let j=0;j<CR;j++){const a=i*(CR+1)+j,b=a+CR+1;ci.push(a,b,a+1,b,b+1,a+1)}
  cg.setIndex(ci);cg.setAttribute('position',new T.BufferAttribute(cp,3).setUsage(T.DynamicDrawUsage));cg.setAttribute('normal',new T.BufferAttribute(cq,3).setUsage(T.DynamicDrawUsage));cg.setAttribute('color',new T.BufferAttribute(cc,4,true));
  const cm=new T.MeshStandardMaterial({color:hex('#16181b'),roughness:.55,envMap:env}),cab=new T.Mesh(cg,cm);cab.castShadow=cab.receiveShadow=true;cab.frustumCulled=false;S.add(cab);
  const c0=new T.Vector3(),c1=new T.Vector3(),cd=new T.Vector3(),crv=new T.CatmullRomCurve3([],false,'centripetal'),ta=new T.Vector3(),nb=new T.Vector3(),bb=new T.Vector3(),pt=new T.Vector3();
  function cable(l,land){const b=P.boot.h.position;c0.set(-190.5+b.x,b.y,-211+b.z);c1.set(-193.5+b.x,b.y,-220.5+b.z);G.localToWorld(c0);G.localToWorld(c1);cd.copy(c1).sub(c0).normalize();
    const w=land?[[-262,180,-24],[-260,132,-40],[-238,70,-48],[-222,-20,-52],[-216,-130,-54],[-222,-260,-55],[-216,-520,-55]]:[[-262,196,-20],[-306,186,-38],[-380,150,-50],[-520,60,-54],[-760,-80,-54]];
    const q=[c0.clone(),c0.clone().addScaledVector(cd,30)],n=w.length;for(let i=0;i<n;i++){const f=(i+1)/n,d=q[1].clone().addScaledVector(cd,land?60+260*f:80+300*f);if(land){d.y-=420*f*f;d.x-=40*f}else{d.x-=240*f;d.y+=50*f}q.push(new T.Vector3(...w[i]).lerp(d,l))}
    crv.points=q;crv.updateArcLengths();for(let i=0;i<=CN;i++){const u=i/CN;crv.getPoint(u,pt);crv.getTangent(u,ta);nb.set(0,0,1).addScaledVector(ta,-ta.z).normalize();bb.crossVectors(ta,nb);for(let j=0;j<=CR;j++){const a=j/CR*PI*2,x=cos(a),y=sin(a),k=(i*(CR+1)+j)*3,nx=nb.x*x+bb.x*y,ny=nb.y*x+bb.y*y,nz=nb.z*x+bb.z*y;cq[k]=nx;cq[k+1]=ny;cq[k+2]=nz;cp[k]=pt.x+nx*5.4;cp[k+1]=pt.y+ny*5.4;cp[k+2]=pt.z+nz*5.4}}
    cg.attributes.position.needsUpdate=cg.attributes.normal.needsUpdate=true}
  // болгарка на соседнем месте, только на широком экране
  let gr2=null;async function neighbour(){if(gr2)return;const q=await L.loadAsync(o.base+'grinder.glb');gr2=new T.Group();const a=q.scene;const E=new T.Matrix4().makeRotationX(-PI/2).multiply(new T.Matrix4().makeRotationY(-1.36)).multiply(new T.Matrix4().makeRotationX(PI/2));const U2={...U,ex:{value:0},sc:{value:1}},M2=mats(env,gr,U2);a.traverse(m=>{if(m.isMesh){U2.sc.value=m.scale.x;m.material=M2(m.material.name);m.castShadow=m.receiveShadow=true}});a.applyMatrix4(E);gr2.add(a);gr2.position.set(302,-205,8);S.add(gr2);wu.uC.value=1;out.dirty=1}
  const st={s:0,px:0,py:0,W:1,H:1,land:false,t:0,enter:0,spin:0};const v=new T.Vector3(),qa=new T.Quaternion(),qb=new T.Quaternion(),eu=new T.Euler();
  function size(W,H,dpr){st.W=W;st.H=H;st.land=W/H>1.05;r.setPixelRatio(dpr);r.setSize(W,H,false);{const k=min(lite?1.3:1.15,Math.sqrt(1.7e6/W/H));ps.size(round(W*k),round(H*k))}cam.aspect=W/H;cam.updateProjectionMatrix()}
  function setShadow(w,rad,cx,cy){sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.near=200;sc.far=2600;sc.updateProjectionMatrix();key.shadow.radius=2400/(2*w)*rad}
  // s: 0 стена … .10 снимаем … .22 разбираем … .40 … .84 осмотр … .96 собран
  function pose(){const s=st.s,land=st.land,asp=st.W/st.H,t20=Math.tan(10*PI/180);
    const lift=io(cl((s-.045)/.125)),ex=io(cl((s-.15)/.17))*(1-io(cl((s-.86)/.10))),trav=cl((s-.33)/.50),dark=ss(.05,.17,s);
    const en=st.enter,ent=1-oc(cl(en)); // прилёт на стену
    U.ex.value=ss(0,.35,ex);wu.uD.value=dark;wu.uC.value=(1-lift)*(1-ent);
    // кадр на стене
    wu.uP.value=land?9e3:172;const h0=st.hp||{sc:st.H/833,x:st.W*.672,y:st.H*.5},hv=st.H/h0.sc,D0=hv/2/t20,cx0=(st.W/2-h0.x)/h0.sc,cy0=(h0.y-st.H/2)/h0.sc;
    // кадр осмотра
    const k=trav*(STOPS.length-1),i=min(STOPS.length-2,Math.floor(k)),f=ss(.18,.82,k-i),ax=mix(STOPS[i].x,STOPS[i+1].x,f);
    const hs=land?max(720,1500/asp*.62):640,Ds=hs/2/t20;
    const back=ss(.86,.97,s),axc=mix(-28,ax,io(cl((s-.17)/.15))*(1-back)),open=ss(.15,.33,s);
    const D=mix(D0,Ds*(1+.10*back),lift),mx=st.px*(1-lift*.6),my=st.py*(1-lift*.6);
    // поворот: на стене бур вниз, дальше три четверти
    eu.set(0,0,-PI/2);qa.setFromEuler(eu);const yaw=land?-.42:-.60,pit=land?.26:.10;
    if(land)eu.set(pit,yaw+.10*back,0,'YXZ');else{eu.set(pit,yaw,-PI/2,'YXZ')}qb.setFromEuler(eu);R.quaternion.slerpQuaternions(qa,qb,lift);
    const z=mix(0,210,lift);
    v.set(axc,0,land?-52:-34).applyAxisAngle(new T.Vector3(1,0,0),-PI/2).applyQuaternion(R.quaternion);
    const offx=land?0:0,offy=land?hs*.06:hs*.12;
    R.position.set(mix(0,offx-v.x,lift),mix(0,offy-v.y,lift),z);
    if(ent>0){R.position.z+=ent*620;R.position.y-=ent*140;R.position.x+=ent*60;eu.set(ent*.5,ent*-.7,ent*.22);qb.setFromEuler(eu);R.quaternion.premultiply(qb)}
    cam.position.set(mix(cx0,0,lift)+mx*34,mix(cy0,0,lift)+my*26,D);cam.lookAt(mix(cx0,0,lift)-mx*10,mix(cy0,0,lift)-my*8,0);
    {const t=(D+62)/D,hh=(D+62)*t20*1.05,hw=hh*asp,x=mix(cx0,0,lift)+mx*34-mx*44*t,y=mix(cy0,0,lift)+my*26-my*34*t;ps.U.psR.value.set(x-hw,y-hh,hw*2,hh*2)}
    // свет ходит за рукой
    const lx=-760+mx*620,ly=860-my*300+0,lz=mix(900,760,lift);key.position.set(mix(lx,-420,lift),mix(ly,760,lift),mix(lz,980,lift)).setLength(1500);key.target.position.set(mix(-20,0,lift),mix(-40,0,lift),0);key.position.add(key.target.position);
    setShadow(mix(land?620:520,560,lift),mix(.15,.10,lift));key.intensity=mix(6.2,4.2,dark);fill.intensity=mix(.5,.2,dark);rim.intensity=5.2*dark;rim.position.set(820,420,-560);S.environmentIntensity=mix(.42,.50,dark);r.toneMappingExposure=mix(1.14,1.10,dark);
    U.kF.value.set(mix(cx0*.35-40+mx*150,0,lift),mix(120-my*90,60,lift),mix(land?760:430,900,dark),mix(land?640:560,900,dark));U.kF2.value.x=mix(.16,.7,dark);wu.gl.value.set(0,offy,land?620:430,dark);
    // детали
    const run=ex>.9?1:0,th=st.spin;for(const n in P){const p=P[n],e=p.e,q=ss(e[3]*.55,e[3]*.55+.5,ex);p.h.position.set(p.piv[0]+e[0]*q,p.piv[1]+e[1]*q,p.piv[2]+e[2]*q);if(p.i)p.h.visible=ex>.002}
    const near=j=>run*(1-ss(.3,.62,abs(k-j)));const wm_=near(1),wh=near(3)+near(2)*.6;
    for(const n of ['armshaft','armcore','armwind','commut','fan'])if(P[n])P[n].h.rotation.z=th*3.1*(wm_>0?1:0);
    if(P.crank){P.crank.h.rotation.z=th*(wh>0?1:0);const a=wh*8*(1-cos(th));for(const n of ['piston','oring'])P[n].h.position.x+=a;const b=wh*11*(1-cos(th-.9));P.striker.h.position.x+=b;P.anvil.h.position.x+=wh*3.2*Math.pow(max(0,-cos(th-.9)),8)}
    cable(lift,land);if(gr2){gr2.visible=lift<.5;gr2.position.z=8+lift*240;gr2.position.x=302+lift*900}
    const c=near(4);P.sleeve.h.position.x-=c*9*max(0,sin(th*.35));
    st.k=k;st.ex=ex;st.lift=lift;st.run=wm_+wh+c}
  const out={st,neighbour,dirty:1,cam,scene:S,renderer:r,size,parts:P,
    render(dt){st.t+=dt;st.spin+=dt*4.2;pose();r.render(S,cam)},
    // экранные координаты якоря подписи
    anchor(i){const a=STOPS[i].a,p=P[a[0]];v.set(a[1],a[2],a[3]).sub(new T.Vector3(...p.piv)).add(p.h.position);G.localToWorld(v);v.project(cam);return[(v.x*.5+.5)*st.W,(-v.y*.5+.5)*st.H]}};
  r.compile(S,cam);return out}
