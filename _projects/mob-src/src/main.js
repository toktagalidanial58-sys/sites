import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {build,U,colliders,stats,CELL,BL,W,mat4,inst,thingMat,humanMat,carMat,patch} from './world.js';
import {rnd} from './tex.js';import {car,human} from './geo.js';
const $=s=>document.querySelector(s),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const adiff=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
const Qs=new URLSearchParams(location.search),TEST=Qs.has('test');
const touch=matchMedia('(pointer:coarse)').matches;
let R;try{R=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance'})}catch(e){$('#load p').textContent='Телефон не смог включить 3D. Откройте ссылку в Safari или Chrome.';throw e}
R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;
let PR=Math.min(devicePixelRatio||1,touch?1.7:1.5);if(TEST)PR=1;
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x12131c,.0075);
const cam=new THREE.PerspectiveCamera(58,1,.12,1200);
// окружение для PBR-отражений
{const e=new THREE.Scene(),b=(c,x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);e.add(m)};
 e.add(new THREE.Mesh(new THREE.SphereGeometry(50,16,12),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;vec3 c=mix(vec3(.10,.065,.045),vec3(.02,.04,.10),smoothstep(-.05,.6,y));gl_FragColor=vec4(y<0.?c*.4:c,1.);}'})));
 for(let i=0;i<14;i++){const a=i/14*6.283;b(new THREE.Color(4,2.5,1.3),Math.cos(a)*20,5+i%3*2,Math.sin(a)*20,1.2,.5,1.2)}for(let i=0;i<9;i++){const a=i/9*6.283+.3;b(new THREE.Color(1.4,.85,.45),Math.cos(a)*26,2,Math.sin(a)*26,5,2.4,.5)}
 const p=new THREE.PMREMGenerator(R);scene.environment=p.fromScene(e,.02).texture;scene.environmentIntensity=.95;p.dispose()}
scene.add(new THREE.HemisphereLight(0x5876b8,0x3a2a20,.95));
const moon=new THREE.DirectionalLight(0x9db8ff,1.15);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:10,far:190});moon.shadow.bias=-.0006;moon.shadow.normalBias=.06;scene.add(moon,moon.target);
const world=build(scene,Qs.has('an')?+Qs.get('an'):Math.min(8,R.capabilities.getMaxAnisotropy()),touch);

/* ===== герой, прохожие, машины ===== */
const mkHuman=(o,n)=>{const g=human(o),i=inst(g,humanMat(),n,true);const ph=new THREE.InstancedBufferAttribute(new Float32Array(n*2),2);ph.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aPh',ph);i.userData.ph=ph;scene.add(i);return i};
const hero=mkHuman({pants:0x14161c,shoe:0xf2f2ee,scarf:0x20242e,hat:0xe07a1f,hat2:0xc96612,pack:1},1);hero.setColorAt(0,new THREE.Color(0x4b5670));
const NP=64,peds=mkHuman({},NP),pd=[];{const pc=[0x7d2230,0x2c4d6e,0x3d5a44,0xc8bfae,0x4a3550,0xb08030,0x222831,0x8c4a2a];
 for(let i=0;i<NP;i++){let bx,bz;do{bx=Math.round(rnd()*4-2);bz=Math.round(rnd()*4-2)}while(0);pd.push({bx:bx*CELL,bz:bz*CELL,s:rnd()*147,v:(.9+rnd()*.7)*(rnd()<.5?1:-1),r:17.9+rnd()*1.3,h:.92+rnd()*.14,p:rnd()*6});peds.setColorAt(i,new THREE.Color(pc[i%pc.length]))}}
const phone=new THREE.Mesh(new THREE.BoxGeometry(.085,.17,.012),new THREE.MeshBasicMaterial({color:new THREE.Color(.8,1.1,1.6)}));scene.add(phone);
const NT=26,traf=inst(world.cgeo,world.cmat,NT,true);scene.add(traf);const td=[];{const lanes=[-2.5,-1.5,-.5,.5];const tc=[0xc9ccd0,0x111318,0x7a1a22,0x24406a,0xe4e0d6,0x3b4248];
 for(let i=0;i<NT;i++){const l=lanes[i%4],d=(i>>2)%2?1:-1;td.push({x:l*CELL+(d>0?-3.4:3.4),d,z:-W/2+((i>>3)+.5*((i>>2)%2)+rnd()*.3)*W/4,v:0,vm:8+rnd()*4});traf.setColorAt(i,new THREE.Color(tc[i%6]))}}
// моя Приора
const myL={value:0},my=inst(world.cgeo,carMat(myL),1,true);my.setColorAt(0,new THREE.Color(0xa9b4c2));scene.add(my);
// дрифт-купе
const cg2=car(1),dr=inst(cg2,carMat(),1,true);dr.setColorAt(0,new THREE.Color(0xf4f5f7));scene.add(dr);
// свет фар на дороге
const hbG=new THREE.PlaneGeometry(13,6).rotateX(-Math.PI/2);hbG.translate(8.4,.05,0);const hb=new THREE.InstancedMesh(hbG,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float x=q.x,y=(q.y-.5)*2.;float w=.3+x*.7;float a=smoothstep(w,w*.2,abs(y))*pow(max(1.-x,0.),1.6)*smoothstep(0.,.06,x);gl_FragColor=vec4(vec3(1.,.86,.62)*a*.34,1.);}'}),NT+2);hb.frustumCulled=false;hb.renderOrder=3;scene.add(hb);
// конь
let horse,mix;const HC=[-CELL,CELL];new GLTFLoader().load('horse.glb',g=>{horse=g.scene.children[0];const m=patch(new THREE.MeshStandardMaterial({color:0xb0683a,roughness:.5,flatShading:true}),{key:'horse'});horse.material=m;horse.scale.setScalar(.0118);horse.castShadow=true;horse.frustumCulled=false;scene.add(horse);mix=new THREE.AnimationMixer(horse);mix.clipAction(g.animations[0]).setDuration(.62).play()});
// снег и алмазная пыль
const sN=touch?2200:3600,sg=new THREE.BufferGeometry(),sp=new Float32Array(sN*3);for(let i=0;i<sN*3;i++)sp[i]=rnd()*40;sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
const snow=new THREE.Points(sg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uLM:U.uLM,uPx:U.uPx},vertexShader:`uniform float uT,uPx;uniform sampler2D uLM;varying vec3 c;void main(){vec3 p=position;float s=fract(p.x*7.3+p.z*3.1);bool ice=s>.72;p.y-=uT*(ice?.12:.75+s*.6);p.x+=sin(uT*.5+s*40.)*.6;p=mod(p-cameraPosition,40.)-20.+cameraPosition;vec4 v=viewMatrix*vec4(p,1.);vec3 l=texture2D(uLM,p.xz/${W.toFixed(1)}+.5).rgb;float d=-v.z;float tw=ice?pow(.5+.5*sin(uT*5.+s*900.+p.y*3.),14.)*5.:1.;c=(l*l*2.2*exp(-max(p.y-5.,0.)*.3)+.035)*tw*smoothstep(.4,2.,d);gl_PointSize=min(uPx*(ice?16.:34.)*(.6+s*.7)/d,uPx*9.);gl_Position=p.y<.05?vec4(9.,9.,9.,1.):projectionMatrix*v;}`,fragmentShader:'varying vec3 c;void main(){float a=smoothstep(.5,.1,length(gl_PointCoord-.5));gl_FragColor=vec4(c*a,1.);}'}));snow.frustumCulled=false;snow.renderOrder=8;scene.add(snow);
// салют
const fN=1400,fp=new Float32Array(fN*3).fill(-99),fc=new Float32Array(fN*3),fv=new Float32Array(fN*3),fl=new Float32Array(fN),fb=new Float32Array(fN*3);let fi=0;const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));fg.setAttribute('color',new THREE.BufferAttribute(fc,3));
const dc=document.createElement('canvas');dc.width=dc.height=32;{const g=dc.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32)}const dot=new THREE.CanvasTexture(dc);
const fw=new THREE.Points(fg,new THREE.PointsMaterial({size:.85,map:dot,vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));fw.frustumCulled=false;fw.visible=false;scene.add(fw);
const spark=(x,y,z,vx,vy,vz,c,l)=>{const i=fi++%fN;fp.set([x,y,z],i*3);fv.set([vx,vy,vz],i*3);fb.set([c.r,c.g,c.b],i*3);fl[i]=l};
const burst=(x,y,z)=>{const c=new THREE.Color().setHSL([.08,.12,.98,.55,.33][Math.floor(rnd()*5)],1,.55).multiplyScalar(3.4);for(let i=0;i<230;i++){const a=rnd()*6.283,b=Math.acos(rnd()*2-1),s=9+rnd()*2.4;spark(x,y,z,Math.sin(b)*Math.cos(a)*s,Math.cos(b)*s,Math.sin(b)*Math.sin(a)*s,c,1.5+rnd()*.7)}snd.boom()};
function stepFw(dt){for(let i=0;i<fN;i++){if(fl[i]<=0){fp[i*3+1]=-99;continue}fl[i]-=dt;const k=Math.exp(-1.5*dt);for(let a=0;a<3;a++){fv[i*3+a]*=k;fp[i*3+a]+=fv[i*3+a]*dt}fv[i*3+1]-=3*dt;const f=clamp(fl[i],0,1);fc[i*3]=fb[i*3]*f;fc[i*3+1]=fb[i*3+1]*f;fc[i*3+2]=fb[i*3+2]*f}fg.attributes.position.needsUpdate=fg.attributes.color.needsUpdate=true}
// маяк заказа
const bcn=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,26,28,1,true).translate(0,13,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uT;void main(){float a=pow(max(1.-q.y,0.),3.)*.2+smoothstep(.02,0.,abs(fract(q.y*7.-uT*.5)-.5)*.2)*.05*(1.-q.y);gl_FragColor=vec4(vec3(1.,.45,.12)*a,1.);}'}));bcn.renderOrder=7;scene.add(bcn);

/* ===== отражение дороги ===== */
const ref=new THREE.WebGLRenderTarget(16,16,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});U.uRef.value=ref.texture;
const mc=new THREE.PerspectiveCamera(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),hide=[...world.noRef,snow,peds];
const roadMesh=scene.children.find(o=>o.material&&o.material.customProgramCacheKey&&o.material.customProgramCacheKey()==='road');hide.push(roadMesh);
function reflect(){cam.updateMatrixWorld();mc.copy(cam,false);mc.position.set(cam.position.x,-cam.position.y,cam.position.z);cam.getWorldDirection(v1);v1.y*=-1;mc.up.set(0,1,0);mc.lookAt(mc.position.x+v1.x,mc.position.y+v1.y,mc.position.z+v1.z);mc.updateMatrixWorld();mc.projectionMatrix.copy(cam.projectionMatrix);
 U.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
 const vis=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);R.setRenderTarget(ref);R.clear();R.render(scene,mc);R.setRenderTarget(null);hide.forEach((o,i)=>o.visible=vis[i])}

/* ===== пост: свечение и киноцвет ===== */
const comp=new EffectComposer(R,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}));comp.addPass(new RenderPass(scene,cam));
const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.34,.6,1.0);comp.addPass(bloom);
const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},uT:{value:0},uA:{value:1},uF:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uT,uA,uF;varying vec2 vUv;
 vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
 void main(){vec2 c=vUv-.5;float r2=dot(c,c);vec2 o=c*r2*.011;vec3 h=vec3(texture2D(tDiffuse,vUv-o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+o).b);
  h=clamp(h,0.,60.);h*=1.35;h*=1.-.75*smoothstep(.12,.62,r2*(uA>1.?1.2:1.));vec3 g=pow(aces(h),vec3(1./2.2));
  float l=dot(g,vec3(.2126,.7152,.0722));g=mix(g,g*g*(3.-2.*g),.32);
  g+=vec3(-.012,.010,.034)*(1.-smoothstep(0.,.5,l));g*=mix(vec3(1.),vec3(1.05,1.0,.92),smoothstep(.3,.85,l));g=mix(vec3(l),g,1.08);
  float n=fract(sin(dot(vUv*vec2(913.,677.)+fract(uT)*37.,vec2(12.9898,78.233)))*43758.5453)-.5;g+=n*.028*(1.-l*.6);g=mix(g,vec3(1.),uF);gl_FragColor=vec4(g,1.);}`});comp.addPass(grade);
let vw=1,vh=1;function size(){vw=innerWidth;vh=innerHeight;R.setPixelRatio(PR);R.setSize(vw,vh,false);comp.setPixelRatio(PR);comp.setSize(vw,vh);bloom.resolution.set(vw*PR/2,vh*PR/2);ref.setSize(Math.ceil(vw*PR*.5),Math.ceil(vh*PR*.5));cam.aspect=vw/vh;cam.fov=cam.aspect<1?66:54;cam.updateProjectionMatrix();U.uPx.value=PR;grade.uniforms.uA.value=cam.aspect}
addEventListener('resize',size);size();

/* ===== звук ===== */
const snd=(()=>{let a,m,nb,on=1,step=0,nt=0;const env=(f,t,d,g,ty='sine',f2)=>{if(!a||!on)return;const o=a.createOscillator(),q=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);q.gain.setValueAtTime(0.0001,t);q.gain.exponentialRampToValueAtTime(g,t+.012);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q).connect(m);o.start(t);o.stop(t+d+.05)};
 const nz=(t,d,g,f,ty='bandpass')=>{if(!a||!on)return;const s=a.createBufferSource(),q=a.createGain(),b=a.createBiquadFilter();s.buffer=nb;b.type=ty;b.frequency.value=f;q.gain.setValueAtTime(g,t);q.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(q).connect(m);s.start(t,Math.random());s.stop(t+d)};
 const ch=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];
 return{start(){if(a){a.resume();return}try{a=new(window.AudioContext||webkitAudioContext)();m=a.createGain();m.gain.value=.5;const c=a.createDynamicsCompressor();m.connect(c).connect(a.destination);nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nt=a.currentTime+.1}catch(e){}},
 tick(){if(!a||!on||a.state!=='running')return;if(nt<a.currentTime-1)nt=a.currentTime+.05;while(nt<a.currentTime+.25){const b=step%64,k=ch[(b>>4)&3];if(b%16===0){k.forEach(f=>env(f,nt,2.6,.035,'triangle'));env(k[0]/4,nt,1.5,.12)}if(b%8===0)env(110,nt,.22,.22,'sine',42);if(b%8===4)nz(nt,.14,.07,1900);if(b%2===0)nz(nt,.03,.014,8000,'highpass');if([3,6,11,14].includes(b%16))env(k[(b>>1)%3]*2,nt,.5,.028,'sine');nt+=.176;step++}},
 foot(){a&&nz(a.currentTime,.07,.05,2600)},shot(){a&&(nz(a.currentTime,.04,.25,4200),nz(a.currentTime+.06,.05,.2,2600))},cash(){a&&[988,1319].forEach((f,i)=>env(f,a.currentTime+i*.09,.35,.12,'triangle'))},boom(){a&&(nz(a.currentTime,1.1,.35,180,'lowpass'),nz(a.currentTime+.25,.7,.05,5000,'highpass'))},ui(){a&&env(660,a.currentTime,.09,.07)},skid(){a&&nz(a.currentTime,.25,.035,1300)},
 mute(){on=!on;if(m)m.gain.value=on?.5:0;return on}}})();

/* ===== состояние ===== */
const GOAL=300000;let S={money:0,done:[0,0,0],views:0,lens:0,light:0,own:0,n:0};try{const j=JSON.parse(localStorage.getItem('mob888')||'null');if(j&&j.done&&!TEST)S={...S,...j}}catch(e){}
const save=()=>{try{localStorage.setItem('mob888',JSON.stringify(S))}catch(e){}};const f$=n=>Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₸';
const DR=[1.5*CELL,1.5*CELL];
const J=[
 {t:'Дрифт на перекрёстке',who:'Ерлан, тюнинг-ателье',ask:'Брат, сними моё купе. Чтобы залетело.',pos:[DR[0]-9.3,DR[1]-9.3],pay:80000,dur:15,
  sub:(t,o)=>o.set(DR[0]+Math.cos(t*1.15)*4.6,.8,DR[1]+Math.sin(t*1.15)*4.6),
  msg:'Огонь! Но можно машину сделать красной? И чтобы ночь была днём.',a:['Сделаю один вариант',-8000,'Перекрасил, день не трогал. Ерлан доволен, вечер потерян.'],b:['Правки оговаривали одну',0,'Ерлан подумал и согласился: и так огонь.']},
 {t:'Галоп в парке',who:'Конный клуб',ask:'Снимите нашего коня красиво, гостей мало.',pos:[HC[0]+9,HC[1]-9.5],pay:100000,dur:16,
  sub:(t,o)=>o.set(HC[0]+Math.cos(t*.72)*11.5,1.4,HC[1]+Math.sin(t*.72)*11.5),
  msg:'Очень красиво! Оплатим завтра, хорошо?',a:['Хорошо, завтра',-15000,'Завтра растянулось на неделю. Дошла не вся сумма.'],b:['Сначала оплата, потом файл',0,'Перевод пришёл через минуту.']},
 {t:'Салют над ёлкой',who:'Городской праздник',ask:'Один дубль. Салют второй раз не запустят.',pos:[11,13],pay:170000,dur:18,
  sub:(t,o)=>{const k=Math.floor(t/3),q=(t%3)/3,a=k*2.4+1;return o.set(Math.cos(a)*9,lerp(6,27,Math.min(1,q*1.8)),Math.sin(a)*9-6)},
  msg:'Ролик на всех экранах города. А скиньте исходники бесплатно?',a:['Скину, не жалко',-20000,'Исходники ушли. Через день их смонтировал кто-то другой.'],b:['Исходники оплачиваются отдельно',25000,'Доплатили 25 000 ₸. Спросить было не страшно.']}];
const next=()=>{const i=S.done.findIndex(x=>!x);return i<0?S.n%3:i};
const P={x:5,z:25.5,yaw:0,ry:Math.PI,v:0,ph:0,car:0},CR={x:-2,z:24.6,ry:0,v:0,st:0};let yaw=.0,pitch=.16,dist=5.2,mode='menu',T=0,job=0,film=null,cx=0,cz=0;
const joy={x:0,y:0,id:null,ox:0,oy:0},look={id:null,x:0,y:0,sx:0,sy:0,t:0},keys={};
function hit(x,z,r){for(const c of colliders){if(x>c[0]-r&&x<c[1]+r&&z>c[2]-r&&z<c[3]+r)return c}return null}
const moveTo=(o,nx,nz,r)=>{let h=0;if(!hit(nx,o.z,r))o.x=nx;else h=1;if(!hit(o.x,nz,r))o.z=nz;else h=1;const L=2.5*CELL+5;o.x=clamp(o.x,-L,L);o.z=clamp(o.z,-L,L);return h};

/* ===== ввод ===== */
const cv=$('#c');cv.addEventListener('pointerdown',e=>{snd.start();cv.setPointerCapture?.(e.pointerId);if(mode==='walk'&&e.pointerType==='touch'&&e.clientX<vw*.5&&joy.id===null&&e.clientY>vh*.35){joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;const j=$('#joy');j.style.transform=`translate(${joy.ox-56}px,${joy.oy-56}px)`;j.classList.add('on');$('#hint').classList.add('off')}
 else if(look.id===null){look.id=e.pointerId;look.x=look.sx=e.clientX;look.y=look.sy=e.clientY;look.t=performance.now()}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===joy.id){let x=(e.clientX-joy.ox)/50,y=(e.clientY-joy.oy)/50;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;$('#joy i').style.transform=`translate(${x*34}px,${y*34}px)`}
 else if(e.pointerId===look.id){const k=mode==='film'?.0036:.0056;yaw-=(e.clientX-look.x)*k;pitch=clamp(pitch+(e.clientY-look.y)*k*(mode==='film'?1:.7),mode==='film'?-1.3:-.18,mode==='film'?.6:.95);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;$('#joy').classList.remove('on')}if(e.pointerId===look.id){look.id=null;if(mode==='film'&&Math.hypot(e.clientX-look.sx,e.clientY-look.sy)<12&&performance.now()-look.t<350)snap()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{keys[e.code]=1;if(e.repeat)return;if(e.code==='KeyE'||e.code==='Enter'){if(mode==='walk'&&!e.target.closest?.('button'))$('#act').classList.contains('on')&&$('#act').click()}if(e.code==='KeyF')mode==='walk'&&$('#ride').classList.contains('on')&&$('#ride').click();if(e.code==='Space'&&mode==='film'){e.preventDefault();snap()}});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ===== интерфейс ===== */
const card=(h,btns)=>{const d=$('#card');d.innerHTML=h+'<div class="bt"></div>';btns.forEach(([t,f,c])=>{const b=document.createElement('button');b.className=c||'';b.innerHTML=t;b.onclick=()=>{snd.ui();f()};d.querySelector('.bt').append(b)});d.classList.add('on')};const uncard=()=>$('#card').classList.remove('on');
let shown=0;function hud(){shown=S.money;$('#mon b').textContent=f$(S.money);$('#mon i').style.transform=`scaleX(${clamp((S.own?GOAL:S.money)/GOAL,0,1)})`;$('#mon small').textContent=S.own?'Агентство 888 открыто':'на агентство 888 из '+f$(GOAL)}
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
function setJob(){job=next();$('#job b').textContent=J[job].t;bcn.position.set(J[job].pos[0],0,J[job].pos[1])}
function walk(){if(mode!=='walk')pitch=P.car?.2:.14;mode='walk';uncard();document.body.className='walk';hud();setJob()}
function offer(){mode='card';document.body.className='';const j=J[job];card(`<p class="who">${j.who}</p><h2>${j.ask}</h2><p>Веди телефоном за целью. Когда кольцо сожмётся до рамки, коснись экрана: это и есть момент.</p><p class="pay">до ${f$(j.pay)}</p>`,[['Снимаю',startFilm,'p'],['Позже',walk]])}
function startFilm(){uncard();mode='film';document.body.className='film';if(P.car)exitCar();film={t:-1.6,in:0,tot:0,pk:[3.2,6.6,10,13.2].filter(x=>x<J[job].dur-1),got:0,base:T,used:{}};const s=v2;J[job].sub(0,s);yaw=Math.atan2(-(s.x-P.x),-(s.z-P.z));pitch=job===2?-.35:0;fw.visible=job===2;if(job===2)U.uTree.value=0;$('#rec b').textContent='00:00'}
function snap(){if(!film||film.t<0)return;snd.shot();let ok=0;film.pk.forEach((p,i)=>{if(!film.used[i]&&Math.abs(film.t-p)<(S.light?.5:.36)){film.used[i]=1;if(film.inF){film.got++;ok=1}}});grade.uniforms.uF.value=ok?.55:.18;const g=$('#good');g.textContent=ok?'Момент пойман':'Мимо';g.className=ok?'on ok':'on';clearTimeout(snap.t);snap.t=setTimeout(()=>g.className='',700)}
function endFilm(){const j=J[job],q=clamp(film.in/film.tot,0,1),m=film.got/film.pk.length,sc=q*.6+m*.4,views=Math.round((sc**2.2*2.4e6+900+rnd()*4000)/100)*100,pay=Math.round(j.pay*(.35+.65*sc)/1000)*1000;film=null;fw.visible=false;U.uTree.value=1;mode='card';document.body.className='';
 const r=sc>.82?'Залетело':sc>.5?'Хороший ролик':'Сыровато, но сдал';
 card(`<p class="who">${j.t}</p><h2>${r}</h2><dl><div><dt>просмотров</dt><dd>${views.toLocaleString('ru-RU')}</dd></div><div><dt>цель в кадре</dt><dd>${Math.round(q*100)}%</dd></div><div><dt>моменты</dt><dd>${Math.round(m*j_pk(j))} из ${j_pk(j)}</dd></div></dl><p class="chat">${j.msg}</p>`,[[j.b[0],()=>res(j.b,pay,views),'p'],[j.a[0],()=>res(j.a,pay,views)],['Переснять',startFilm,'t']])}
const j_pk=j=>[3.2,6.6,10,13.2].filter(x=>x<j.dur-1).length;
function res(o,pay,views){const sum=Math.max(0,pay+o[1]);S.money+=sum;S.views+=views;S.done[job]=1;S.n++;save();snd.cash();if(!S.own&&S.money>=GOAL)return fin();card(`<p class="who">Kaspi</p><h2>+ ${f$(sum)}</h2><p>${o[2]}</p>`,[['Дальше',()=>{walk();if(S.n===1)toast('В магазине техники можно усилить съёмку')},'p'],['Техника',shop]])}
function shop(){mode='card';document.body.className='';const it=[['lens','Стабилизатор',40000,'Рамка шире, рука не дрожит'],['light','Быстрый объектив',50000,'Легче поймать момент']];
 card(`<p class="who">Магазин техники</p><h2>${f$(S.money)}</h2><p>${it.map(i=>`${i[1]}: ${i[3].toLowerCase()}.`).join(' ')}</p>`,[...it.map(i=>[S[i[0]]?`${i[1]} <em>есть</em>`:`${i[1]} <em>${f$(i[2])}</em>`,()=>{if(S[i[0]])return;if(S.money<i[2])return toast('Не хватает '+f$(i[2]-S.money));S.money-=i[2];S[i[0]]=1;save();snd.cash();shop()}]),['Назад в город',walk,'p']])}
function fin(){S.own=1;save();card(`<p class="who">Мечта закрыта</p><h2>Агентство 888 открыто</h2><p>Начинал с одного телефона и серебристой Приоры. Просмотров за всё время: ${S.views.toLocaleString('ru-RU')}. Город твой, заказы продолжаются.</p>`,[['Гулять дальше',walk,'p'],['Начать заново',()=>{S={money:0,done:[0,0,0],views:0,lens:0,light:0,own:0,n:0};save();walk()}]])}
$('#act').onclick=()=>{snd.ui();offer()};$('#ride').onclick=()=>{snd.ui();P.car?exitCar():(P.car=1,CR.v=0,dist=8)};$('#shop').onclick=()=>{snd.ui();shop()};
$('#snd').onclick=e=>{const o=snd.mute();$('#snd').setAttribute('aria-pressed',!o);$('#snd').textContent=o?'Звук':'Без звука'};
$('#go').onclick=()=>{snd.start();$('#menu').classList.add('off');walk();setTimeout(()=>$('#hint').classList.add('off'),9000)};
function exitCar(){P.car=0;CR.v=0;dist=5.2;for(const s of[1.5,-1.5,2.6]){const x=CR.x+Math.sin(CR.ry)*s,z=CR.z+Math.cos(CR.ry)*s;if(!hit(x,z,.4)){P.x=x;P.z=z;return}}P.x=CR.x;P.z=CR.z}

/* ===== шаг ===== */
const sub=new THREE.Vector3(),tmp=new THREE.Vector3();let fr=0,lastF=0,stuck=0;
function step(dt){T+=dt;U.uT.value=T;grade.uniforms.uT.value=T;grade.uniforms.uF.value=damp(grade.uniforms.uF.value,0,7,dt);
 let ix=joy.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),iy=joy.y+(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(mode!=='walk')ix=iy=0;const il=Math.min(1,Math.hypot(ix,iy));
 if(P.car){const ty=-iy;let tv=ty>0?ty*17:ty*6;CR.v=damp(CR.v,tv,ty*CR.v<0?3.2:(Math.abs(ty)>.08?1.1:1.0),dt);CR.st=damp(CR.st,-ix*.62,6,dt);CR.ry+=CR.st*CR.v/2.7*dt*(1/(1+Math.abs(CR.v)*.055));
  const fx=Math.cos(CR.ry),fz=-Math.sin(CR.ry);let h=moveTo(CR,CR.x+fx*CR.v*dt,CR.z+fz*CR.v*dt,1.0);if(h){CR.v*=.25}P.x=CR.x;P.z=CR.z;if(look.id===null)yaw+=adiff(yaw,CR.ry-Math.PI/2)*(1-Math.exp(-2.6*dt*Math.min(1,Math.abs(CR.v)/3)))}
 else{const run=(keys.ShiftLeft?1.6:1)*4.4*il;P.v=damp(P.v,run,9,dt);if(il>.08){const a=yaw+Math.atan2(-ix,-iy);P.ry+=adiff(P.ry,a)*(1-Math.exp(-11*dt));}const dx=-Math.sin(P.ry),dz=-Math.cos(P.ry);if(P.v>.05)moveTo(P,P.x+dx*P.v*dt,P.z+dz*P.v*dt,.38);const o=P.ph;P.ph+=P.v*dt*2.05;if(Math.floor(o/Math.PI)!==Math.floor(P.ph/Math.PI)&&P.v>1)snd.foot()}
 // герой
 myL.value=P.car;hero.visible=!P.car&&mode!=='film';hero.setMatrixAt(0,mat4(P.x,onWalk(P.x,P.z),P.z,P.ry));hero.instanceMatrix.needsUpdate=true;hero.userData.ph.setXY(0,P.ph,clamp(P.v/6,0,.75));hero.userData.ph.needsUpdate=true;
 phone.visible=hero.visible;phone.position.set(P.x-Math.sin(P.ry)*.05+Math.cos(P.ry)*.34,onWalk(P.x,P.z)+.86,P.z-Math.cos(P.ry)*.05-Math.sin(P.ry)*.34);phone.rotation.y=P.ry;
 my.setMatrixAt(0,mat4(CR.x,onWalk(CR.x,CR.z)*.9,CR.z,CR.ry,1,1,1,0,-CR.st*CR.v*.006));my.instanceMatrix.needsUpdate=true;
 // прохожие
 pd.forEach((p,i)=>{const near=Math.hypot(p.wx-P.x,p.wz-P.z)<1.1;if(!near)p.s+=p.v*dt;p.p+=near?0:Math.abs(p.v)*dt*2.3;const L=p.r*8,s=((p.s%L)+L)%L,k=Math.floor(s/(p.r*2)),u=s-k*p.r*2-p.r,q=[[u,-p.r,-Math.PI/2],[p.r,u,Math.PI],[-u,p.r,Math.PI/2],[-p.r,-u,0]][k];p.wx=p.bx+q[0];p.wz=p.bz+q[1];peds.setMatrixAt(i,mat4(p.wx,.16,p.wz,q[2]+(p.v<0?Math.PI:0),p.h));peds.userData.ph.setXY(i,p.p,near?0:.5)});peds.instanceMatrix.needsUpdate=true;peds.userData.ph.needsUpdate=true;
 // поток машин
 td.forEach((c,i)=>{let tv=c.vm;const test=(x,z,g)=>{const a=(z-c.z)*c.d;if(Math.abs(x-c.x)<2&&a>0&&a<g)tv=Math.min(tv,Math.max(0,(a-6)*.9))};test(P.x,P.z,15);test(CR.x,CR.z,15);td.forEach(o=>o!==c&&o.x===c.x&&test(o.x,o.z,15));c.v=damp(c.v,tv,tv<c.v?4:1,dt);c.z+=c.v*c.d*dt;if(c.z*c.d>W/2)c.z-=W*c.d;const m=mat4(c.x,0,c.z,c.d>0?-Math.PI/2:Math.PI/2);traf.setMatrixAt(i,m);hb.setMatrixAt(i,m)});traf.instanceMatrix.needsUpdate=true;
 // цели
 const ft=film?Math.max(0,film.t):T;{const a=ft*1.15;const m=mat4(DR[0]+Math.cos(a)*4.6,0,DR[1]+Math.sin(a)*4.6,-a-Math.PI/2-.62,1,1,1,0,.045);dr.setMatrixAt(0,m);hb.setMatrixAt(NT,m);dr.instanceMatrix.needsUpdate=true;if(film&&job===0&&Math.random()<dt*5)snd.skid()}
 hb.setMatrixAt(NT+1,P.car?mat4(CR.x,0,CR.z,CR.ry):mat4(0,-9,0));hb.instanceMatrix.needsUpdate=true;
 if(horse){mix.update(dt);const a=ft*.72;horse.position.set(HC[0]+Math.cos(a)*11.5,.16,HC[1]+Math.sin(a)*11.5);horse.rotation.y=-a}
 if(film){film.t+=dt;const j=J[job];if(job===2){U.uTree.value=clamp((film.t+1)/2.2,0,1);const k=Math.floor(film.t/3),q=(film.t%3)/3;if(film.t>0){j.sub(film.t,sub);if(q*1.8<1)for(let i=0;i<3;i++)spark(sub.x,sub.y,sub.z,(rnd()-.5)*2,-3,(rnd()-.5)*2,new THREE.Color(6,3.5,1.2),.5);if(q*1.8>=1&&film.bk!==k){film.bk=k;burst(sub.x,sub.y,sub.z)}}stepFw(dt)}}
 world.star.rotation.y=T*.6;bcn.visible=mode==='walk';
 // камера
 if(mode==='film'){const j=J[job],sh=S.lens?.15:1;cam.position.set(P.x,1.62+onWalk(P.x,P.z),P.z);cam.rotation.set(-pitch+Math.sin(T*2.1)*.004*sh,yaw+Math.sin(T*1.6)*.006*sh,Math.sin(T*1.1)*.006*sh,'YXZ');cam.fov=cam.aspect<1?58:42;cam.updateProjectionMatrix();cam.updateMatrixWorld();
  j.sub(Math.max(0,film.t),sub);tmp.copy(sub).project(cam);const fwpx=Math.min(vw*.86,vh*.62*9/16)*(S.lens?1.12:1),hx=fwpx/2/vw*2,hy=fwpx*.78/vh*2;const inn=tmp.z<1&&Math.abs(tmp.x)<hx*.86&&Math.abs(tmp.y)<hy*.8;film.inF=inn;if(film.t>0){film.tot+=dt;if(inn)film.in+=dt}
  const fe=$('#frame');fe.style.width=fwpx+'px';fe.classList.toggle('in',inn);const px=(tmp.x*.5+.5)*vw,py=(-tmp.y*.5+.5)*vh,tg=$('#tg');tg.style.transform=`translate(${clamp(px,24,vw-24)}px,${clamp(py,90,vh-90)}px)`;tg.classList.toggle('out',!inn);tg.style.opacity=tmp.z<1?1:0;
  let nx=film.pk.map((p,i)=>film.used[i]?99:p-film.t).filter(x=>x>-.4&&x<1.5).sort((a,b)=>a-b)[0];const rg=$('#ring');rg.style.opacity=nx===undefined||tmp.z>1?0:1;if(nx!==undefined)rg.style.transform=`translate(-50%,-50%) scale(${1+Math.max(0,nx)*2.2})`;$('#tg').classList.toggle('now',nx!==undefined&&Math.abs(nx)<.36);
  $('#rec b').textContent=film.t<0?'Готовься':'00:'+String(Math.floor(film.t)).padStart(2,'0');$('#bar i').style.transform=`scaleX(${clamp(film.t/j.dur,0,1)})`;if(film.t>=j.dur)endFilm()}
 else{const menu=mode==='menu',ty=(P.car?1.35:1.5)+onWalk(P.x,P.z);cx=menu?P.x:damp(cx,P.x,14,dt);cz=menu?P.z:damp(cz,P.z,14,dt);if(Math.hypot(cx-P.x,cz-P.z)>8){cx=P.x;cz=P.z}
  const yy=yaw+(menu?Math.sin(T*.12)*.35:0),pp=menu?.03:pitch,D=menu?7.5:P.car?dist+Math.abs(CR.v)*.1:dist,cp=Math.cos(pp),sx=Math.sin(yy)*cp,sz=Math.cos(yy)*cp,sy=Math.sin(pp);let d=.6;const side=menu?0:P.car?0:.42,ox=cx+Math.cos(yy)*side,oz=cz-Math.sin(yy)*side;for(;d<D;d+=.22){const X=ox+sx*d,Z=oz+sz*d,c=hit(X,Z,.25);if(c&&ty+.25+sy*d<c[4]+.35)break}d=Math.max(.7,d-.15);film0.d=d<film0.d?d:damp(film0.d,d,3,dt);d=film0.d;
  cam.position.set(ox+sx*d,Math.max(.35,ty+.25+sy*d),oz+sz*d);cam.fov=(cam.aspect<1?66:54)+(P.car?Math.abs(CR.v)*.4:0);cam.updateProjectionMatrix();cam.lookAt(ox-sx*4,ty+.35-sy*4+(menu?1.4:0),oz-sz*4)}
 // подсказки
 if(mode==='walk'){const j=J[job],d=Math.hypot(P.x-j.pos[0],P.z-j.pos[1]);$('#act').classList.toggle('on',d<(P.car?7:3.4));$('#ride').classList.toggle('on',P.car||Math.hypot(P.x-CR.x,P.z-CR.z)<3.6);$('#ride').textContent=P.car?'Выйти':'В Приору';if(P.car&&Math.abs(CR.v)>3)$('#ride').classList.remove('on');$('#job span').textContent=Math.round(d)+' м';$('#arr').style.transform=`rotate(${yaw-Math.atan2(-(j.pos[0]-P.x),-(j.pos[1]-P.z))}rad)`}
 snd.tick();
 moon.target.position.set(Math.round(cam.position.x/2)*2,0,Math.round(cam.position.z/2)*2);moon.position.copy(moon.target.position).add(tmp.set(-45,58,-55));}
const film0={d:5};const onWalk=(x,z)=>{const q=v=>Math.abs(((v+28)%56+56)%56-28);const m=Math.max(q(x),q(z));return m<BL+.05?.16:m<BL+.35?.16*(BL+.35-m)/.3:0};
function draw(){fr++;if(fr%2||TEST||mode==='film')R.shadowMap.needsUpdate=true;reflect();comp.render()}
// автонастройка качества
let acc=0,cnt=0,lv=0;function auto(dt){if(document.hidden||dt>.2)return;acc+=dt;if(++cnt<50)return;const f=cnt/acc;acc=cnt=0;if(f<40&&lv<5&&T>2){lv++;PR=Math.max(.8,PR*.84);if(lv===3){snow.geometry.setDrawRange(0,1100);moon.castShadow=false}size()}}
document.body.dataset.n=stats.n;$('#cnt').textContent=stats.n.toLocaleString('ru-RU');
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016),real=(t-last)/1000;last=t;step(dt);draw();if(!$('#load').classList.contains('off')&&fr>2)$('#load').classList.add('off');auto(real)}
window.__g={scene,moon,R,comp,bloom,step,draw,P,CR,S,J,walk,offer,startFilm,set:(y,p)=>{yaw=y;pitch=p},get film(){return film},get mode(){return mode},sub,aim(){J[job].sub(Math.max(0,film.t),sub);yaw=Math.atan2(-(sub.x-P.x),-(sub.z-P.z));pitch=-Math.atan2(sub.y-1.78,Math.hypot(sub.x-P.x,sub.z-P.z))},snap,job:i=>{S.done=[0,1,2].map(k=>k<i?1:0);setJob()},info:()=>R.info.render};
if(TEST){$('#load').classList.add('off')}else requestAnimationFrame(loop);
