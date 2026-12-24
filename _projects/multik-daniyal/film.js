import {T,cl,lerp,seg,sm,ss,eo,back,pop,V,mix3,rng,rim,M,E_,mesh,G,sph,cyl,box,tor,cap,rbox,rrect,tex,planeUV,phone,guy,walk,car,bld,mountains,sky,pts,snow,bubble} from './lib.js';
await Promise.all([document.fonts.load('700 40px Mr','Яя A'),document.fonts.load('900 40px Ub','Яя A8'),document.fonts.load('700 40px Mr','A'),document.fonts.load('900 40px Ub','8')]);
const W=1080,H=1920,R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);document.body.appendChild(R.domElement);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s}),logo=await img('logo.png');
const SN=['raihotel','talyat','ayala','mabdulkz','tri-a','sapfir','dverium','qalqamjan','botaqan','maestro'];
const ST={};for(const n of SN){const t=new T.Texture(await img(`site_${n}.jpg`));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;ST[n]=t}
/* env */
const pm=new T.PMREMGenerator(R);function env(top,mid,bot,warm){const s=new T.Scene();s.add(sky([[0,top],[.48,mid],[.52,bot],[1,bot]]));const a=mesh(box(30,12,1),E_(warm,5),[-40,40,60]);s.add(a);s.add(mesh(box(12,40,1),E_('#ffffff',4),[60,30,20],[0,1.4,0]));return pm.fromScene(s,.02,.1,300).texture}
const logoW=tex(994,511,c=>{c.drawImage(logo,0,0)});
const HOOD=(o={})=>guy({back:logoW,...o});
function mkScene(o){const s=new T.Scene();s.environment=env(...o.env);s.background=null;if(o.fog)s.fog=new T.Fog(o.fog[0],o.fog[1],o.fog[2]);
 s.add(new T.HemisphereLight(o.hemi[0],o.hemi[1],o.hemi[2]));const k=new T.DirectionalLight(o.key[0],o.key[1]);k.position.set(...o.kp);k.castShadow=true;k.shadow.mapSize.set(2048,2048);const c=k.shadow.camera,z=o.sz||6;c.left=c.bottom=-z;c.right=c.top=z;c.near=.5;c.far=60;k.shadow.bias=-.0006;k.shadow.normalBias=.03;k.shadow.radius=5;s.add(k,k.target);s.key=k;return s}
const pl=(s,c,i,d,p)=>{const l=new T.PointLight(c,i,d,1.6);l.position.set(...p);s.add(l);return l};
const ground=(c,o={})=>mesh(new T.CircleGeometry(o.r||60,64),M(c,{norim:true,roughness:.95,...o}),[0,0,0],[-Math.PI/2,0,0]);
const bl=t=>{const m=t%3.1;return m<.14?Math.sin(m/.14*Math.PI):0};
const scr=(f)=>tex(270,560,f);
const chat=scr((c,w,h)=>{c.fillStyle='#0b141a';c.fillRect(0,0,w,h);c.fillStyle='#1f2c34';c.fillRect(0,0,w,70);[[0,100,150],[1,160,190],[0,240,120],[1,300,170],[1,350,200],[0,430,150]].forEach(b=>{c.fillStyle=b[0]?'#128c5a':'#26343d';c.beginPath();c.roundRect(b[0]?w-b[2]-14:14,b[1],b[2],b[0]?42:60,14);c.fill()})});

/* ===== A улица ===== */
const A=(()=>{const s=mkScene({env:['#0a1430','#33477e','#1a2138','#ffc27a'],fog:['#22315c',10,75],hemi:['#6f8fe0','#2a2f4a',1.5],key:['#9db8ff',1.5],kp:[-6,12,9],sz:8});
 s.add(sky([[0,'#070d26'],[.3,'#15234f'],[.45,'#3a4b86'],[.51,'#7a6f9f'],[1,'#22315c']],260));s.add(ground(0xb9c8ea));
 const road=mesh(new T.PlaneGeometry(5,70),M(0x39415a,{norim:true,roughness:.55}),[0,.01,-20],[-Math.PI/2,0,0]);s.add(road);for(let i=0;i<14;i++)s.add(mesh(new T.PlaneGeometry(.12,1.3),E_(0xaab6d8,.8),[-.0,.02,-i*3.2+4],[-Math.PI/2,0,0]));
 const m=mountains(11,150,34,22,.34);m.position.set(0,-1,-62);s.add(m);
 [[-7.5,5.6,9,-5,'#5a6484'],[-8.2,8,7,-15,'#6d6a86'],[-7,5,8,-27,'#4f6186'],[7.6,7,8,-7,'#6a6480'],[8,5.4,9,-18,'#566a8e'],[7,8.6,7,-30,'#5b5f80'],[-3.6,7,5,-42,'#4d5c84'],[3.8,9.5,5,-44,'#56608a']].forEach((b,i)=>{const q=bld(b[2]*.55,b[1],b[2],31+i*7,b[4],.5);q.position.set(b[0],0,b[3]);s.add(q)});
 [-3.1,3.1].forEach(x=>{for(let i=0;i<5;i++){const z=-1.5-i*7;s.add(mesh(cyl(.05,.07,4,10),M(0x20263a),[x,2,z]));s.add(mesh(cyl(.03,.03,.9,8),M(0x20263a),[x*.88,4,z],[0,0,Math.PI/2]));s.add(mesh(sph(.14),E_(0xffc983,4),[x*.76,3.93,z]))}});
 for(let k=0;k<3;k++){const z=-5-k*7;for(let i=0;i<=22;i++){const u=i/22,x=lerp(-2.4,2.4,u),y=4-1*Math.sin(u*Math.PI)*.8;s.add(mesh(sph(.05,8,6),E_(['#ffcf6b','#ff5a3c','#6bd0ff','#7dffb0'][i%4],2.6),[x,y,z]))}}
 const c=car(0xc3c9d1);c.position.set(1.75,0,-1.5);c.rotation.y=Math.PI/2+.12;c.rotation.y=1.45;s.add(c);
 [[-2.7,-3.2,.7],[2.9,1.2,.5],[-2.8,1.5,.45]].forEach(q=>s.add(mesh(sph(q[2]),M(0xdbe6ff),[q[0],0,q[1]],null,[1.4,.6,1.1])));
 pl(s,0xffb765,26,12,[-2.2,3.4,.6]);pl(s,0xffb765,22,14,[2.2,3.6,-6]);pl(s,0xfff0d0,8,6,[1.7,.7,1.4]);
 const g=HOOD().addPhone(chat);s.add(g);const sn=snow(900,16,9,24);sn.position.z=-6;s.add(sn);
 return{s,up(t){sn.up(t+20);const k=eo(seg(t,0,4.6)),w=t*5.4;const z=lerp(-2.4,1.2,seg(t,0,5));g.position.set(-.35,0,z);const p=walk(w,1);const lo=ss(t,2.9,3.4);
  g.pose({...p,hR:mix3(p.hR,[.2,1.02,.42],1),ph:[.19,1.17,.5],pr:[-.5,Math.PI+.1,0],hx:lerp(.0,.0,k)+.16*(1-ss(t,.2,.7))*1+.02,hy:lerp(0,.0,lo),mouth:t>.9?'smile':'flat'});
  const d=lerp(1.75,5.6,k);return{pos:[lerp(.45,-.5,k),lerp(1.62,1.35,k)+Math.sin(t*2)*.012,z+d],look:[lerp(-.33,-.05,k),lerp(1.66,2.05,k),z],fov:lerp(38,46,k),f:d,dof:1.0,rim:[.35,.45,.9]}}}})();

/* ===== B комната ===== */
const B=(()=>{const s=mkScene({env:['#141a33','#3b3f68','#2a2130','#ffb36a'],hemi:['#6a78c0','#3a2830',.95],key:['#9fb4ff',1.1],kp:[-5,7,5],sz:5});
 s.add(sky([[0,'#0a1230'],[.5,'#1a2550'],[1,'#141a33']]));
 const fl=mesh(new T.PlaneGeometry(9,9),M(0xffffff,{norim:true,roughness:.6,map:tex(512,512,(c,w,h)=>{const r=rng(9);for(let i=0;i<8;i++){c.fillStyle=`hsl(24,32%,${20+r()*7}%)`;c.fillRect(i*64,0,64,h);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(i*64,0,2,h);c.fillRect(i*64,r()*h,64,2)}})}),[0,0,0],[-Math.PI/2,0,0]);s.add(fl);
 s.add(mesh(box(8,5,.1),M(0x3e466e,{norim:true}),[0,2.5,-2]));s.add(mesh(box(.1,5,8),M(0x363d62,{norim:true}),[-2.6,2.5,0]),mesh(box(.1,5,8),M(0x363d62,{norim:true}),[2.6,2.5,0]));
 const wt=tex(512,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1538');g.addColorStop(1,'#5b5a94');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#8fa0d8';c.beginPath();c.moveTo(0,330);[60,250,110,300,190,190,260,290,330,220,400,300,512,230].forEach((v,i,a)=>i%2||c.lineTo(v,a[i+1]));c.lineTo(512,512);c.lineTo(0,512);c.fill();const r=rng(4);for(let i=0;i<7;i++){const x=i*76,y=300+r()*90;c.fillStyle='#151d3c';c.fillRect(x,y,66,300);for(let j=0;j<40;j++)if(r()<.5){c.fillStyle='#ffd07a';c.fillRect(x+6+(j%5)*12,y+10+(j/5|0)*18,7,10)}}});
 s.add(mesh(new T.PlaneGeometry(1.9,1.9),new T.MeshBasicMaterial({map:wt}),[-.95,2.75,-1.94]));[[0,.97,2.06,.1],[0,-.97,2.2,.14]].forEach(q=>s.add(mesh(box(q[2],q[3],.14),M(0xe9ecf6),[-.95,2.75+q[1],-1.9])));[-.98,0,.98].forEach(x=>s.add(mesh(box(.09,1.95,.12),M(0xe9ecf6),[-.95+x,2.75,-1.9])));
 s.add(mesh(rbox(1.15,.8,.05,.03,.01),M(0x08090c,{roughness:.4}),[1.25,2.9,-1.92]));const lp=mesh(new T.PlaneGeometry(1,.51),new T.MeshBasicMaterial({map:logoW,transparent:true}),[1.25,2.9,-1.86]);s.add(lp);
 for(let i=0;i<=26;i++){const u=i/26;s.add(mesh(sph(.032,8,6),E_(['#ffcf6b','#ff6a4a','#ffcf6b','#8fd8ff'][i%4],2.6),[lerp(-2.5,2.5,u),4.05-Math.abs(Math.sin(u*Math.PI*3))*.22,-1.85]))}
 const wood=M(0x8a5a3a,{roughness:.55});s.add(mesh(rbox(2.7,1.1,.08,.05,.02),wood,[0,.86,.65],[Math.PI/2,0,0]));[[-1.2,.2],[1.2,.2],[-1.2,1.05],[1.2,1.05]].forEach(q=>s.add(mesh(cyl(.045,.035,.84,12),M(0x2a2c38),[q[0],.42,q[1]])));
 s.add(mesh(cyl(.17,.2,.05),M(0x22242e),[1.05,.92,.45]),mesh(cyl(.02,.02,.5,8),M(0x22242e),[1.05,1.15,.45]),mesh(new T.ConeGeometry(.22,.24,28,1,true),M(0xffb35c,{side:T.DoubleSide,emissive:0xff8a3c,emissiveIntensity:.45}),[1.05,1.47,.45]));
 s.add(mesh(cyl(.09,.075,.17),M(0xf04e2e,{roughness:.35}),[-1.02,.99,.55]),mesh(tor(.055,.016),M(0xf04e2e,{roughness:.35}),[-1.12,.99,.55]));
 s.add(mesh(rbox(.75,1.1,.16,.12,.05),M(0x20242f),[0,1.0,-.62]),mesh(cyl(.05,.05,.5),M(0x20242f),[0,.3,-.3]),mesh(rbox(.8,.7,.12,.12,.04),M(0x20242f),[0,.52,-.25],[Math.PI/2,0,0]));
 const g=HOOD().addPhone(chat);s.add(g);g.position.set(0,.0,-.2);
 const lamp=pl(s,0xff9c4a,7,6,[1.0,1.5,.7]),ph=pl(s,0x6fc4ff,0,5,[.3,1.35,1.3]);
 const gm=(c,o)=>new T.LineBasicMaterial({color:c,transparent:true,opacity:o});
 const lap=G();[[1.0,.62,.05,[0,.0,0],[Math.PI/2,0,0]],[1.0,.64,.04,[0,.32,-.36],[-.2,0,0]]].forEach(q=>{const g=new T.EdgesGeometry(new T.BoxGeometry(q[0],q[1],q[2]));const l=new T.LineSegments(g,gm(0xffffff,1));for(let i=0;i<4;i++){const l2=l.clone();l2.position.set(q[3][0]+(i%2)*.006,q[3][1]+(i>>1)*.006,q[3][2]);l2.rotation.set(...q[4]);lap.add(l2)}const f=mesh(box(q[0],q[1],q[2]),new T.MeshBasicMaterial({color:0x9fc8ff,transparent:true,opacity:.22,depthWrite:false}),q[3],q[4]);f.castShadow=false;lap.add(f)});lap.position.set(0,.94,.75);s.add(lap);
 const gh=[-1,1].map(x=>{const q=guy({hood:false,glasses:false,hairstyle:x<0?'short':'long'});const m=new T.MeshBasicMaterial({color:new T.Color(.35,.6,1.3),transparent:true,opacity:.3});q.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=o.receiveShadow=false;o.renderOrder=3}});q.position.set(x*1.25,.12,-.75);s.add(q);return q});
 const puff=pts(160,.09,0xbfe0ff);s.add(puff);const pr=rng(8),pd=[...Array(160)].map(()=>[pr()-.5,pr()-.2,pr()-.5]);
 return{s,up(t){t-=5;/* 0-1.25 ноут; 1.25-2.5 команда; 2.5-5 телефон */
  const a=pop(t,.1,.3)*(1-ss(t,1.02,1.12));lap.visible=a>.01;lap.scale.setScalar(Math.max(.001,a));
  const b=pop(t,1.3,.3)*(1-ss(t,2.3,2.42));gh.forEach((q,i)=>{q.visible=b>.01;q.scale.setScalar(Math.max(.001,b));q.pose({hL:i?[-.44,.68,.08]:[-.5,1.55,.1],hR:i?[.5,1.55+.1*Math.sin(t*14),.1]:[.44,.68,.08]})});
  const pp=puff.geometry.attributes.position,q=t<1.6?seg(t,1.04,1.6):seg(t,2.32,2.95),on=q>0&&q<1;puff.visible=on;pd.forEach((d,i)=>{const e=eo(q),sx=t<1.6?0:(i%2?1.25:-1.25);pp.setXYZ(i,sx+d[0]*(1+e*1.6),(t<1.6?1.15:1.1)+d[1]*(.6+e*1.3),(t<1.6?.6:-.75)+d[2]*(1+e))});pp.needsUpdate=true;puff.material.opacity=1-q;
  const k=ss(t,2.45,2.95),c=ss(t,2.5,5);ph.intensity=k*1.6;lamp.intensity=lerp(7,3,k);
  const hy=t<1.1?0:t<2.4?Math.sin(seg(t,1.3,2.35)*Math.PI*2)*.55:0;
  const po=[lerp(.2,.42,k),lerp(.95,1.5,back(k)),lerp(.35,.64,k)];
  g.pose({hip:[0,.62,0],fL:[-.2,.1,.35],fR:[.2,.1,.35],kL:[-.2,.3,1],kR:[.2,.3,1],hx:t<1.1?.28:lerp(.08,.06,k),hy,hz:t>1.1&&t<2.4?.08:0,mouth:t<2.45?(t>.95?'sad':'flat'):t>3.1?'smile':'flat',brow:k,hL:[-.32,1.0,.5],hR:mix3([.32,1.0,.5],[.44,1.3,.44],k),...(k>.01?{ph:po,pr:[lerp(-1.2,-.05,k),lerp(Math.PI,Math.PI*2+Math.sin(t*2)*.12,back(k)),0]}:{})});
  return{pos:[lerp(lerp(-.5,.4,seg(t,0,2.5)),0,k),lerp(1.75,1.62,k),lerp(5.6,lerp(3.5,3.12,c),k)],look:[0,lerp(1.72,1.78,k),0],fov:lerp(44,43,k),f:lerp(5.2,2.9,k),dof:lerp(.7,1.1,k),rim:[.35,.45,1]}}}})();

/* ===== C съёмки ===== */
const C=(()=>{const s=mkScene({env:['#1a1030','#5a3a78','#20162e','#ffd0a0'],hemi:['#9a86d8','#3a2440',1.1],key:['#fff0dc',2.6],kp:[-4,8,6],sz:6});
 s.add(sky([[0,'#120a26'],[.42,'#3b2160'],[.52,'#7a3f7c'],[1,'#1b1030']]));s.add(ground(0x2c1d42,{roughness:.35}));
 const disc=G(mesh(cyl(4.3,4.4,.22,96),M(0x4b3470,{roughness:.4}),[0,.11,0]),mesh(tor(4.33,.035,8,120),E_(0xff8a5c,2.4),[0,.22,0],[Math.PI/2,0,0]));s.add(disc);
 const sets=[];const put=(f,i)=>{const g=G();f(g);const a=i*Math.PI/2;g.position.set(Math.sin(a)*2.45,.22,Math.cos(a)*2.45);g.rotation.y=a;disc.add(g);sets.push(g)};
 let doc,singer,fig,carr;
 put(g=>{g.add(mesh(rbox(2.5,2.7,.14,.15,.03),M(0xf4f7fb,{roughness:.5}),[0,1.35,-.85]));const e=E_(0x35d0c0,2.2);g.add(mesh(rbox(.62,.2,.08,.04,.02),e,[.72,1.95,-.74]),mesh(rbox(.2,.62,.08,.04,.02),e,[.72,1.95,-.74]));g.add(mesh(rbox(1.5,.42,.16,.12,.05),M(0xdff1f3),[.75,.72,-.35],[Math.PI/2,0,.0]));g.add(mesh(cyl(.06,.2,.6),M(0xaebdc8,{metalness:.6,roughness:.3}),[.75,.32,-.35]));
  doc=guy({hood:false,glasses:false,hairstyle:'bun',top:0xffffff,pants:0x7fc9c4,coat:1});doc.position.set(-.35,0,.1);g.add(doc)},0);
 put(g=>{carr=car(0xd8261c);carr.scale.setScalar(.68);carr.position.y=.02;carr.rotation.y=2.15;g.add(carr);[1.0,1.35].forEach((r,i)=>g.add(mesh(tor(1.75+i*.12,.03,8,80),E_(i?0x3fd0ff:0xffffff,2.6),[0,1.3,-1.0])))},1);
 put(g=>{g.add(mesh(cyl(1.35,1.45,.18,48),M(0x201530),[0,.09,-.1]));singer=guy({hood:false,glasses:false,hairstyle:'long',top:0xf5f2ee,pants:0xf5f2ee,skirt:1,bare:1,shoe:0xdadada});singer.position.set(0,.18,0);g.add(singer);singer.mic=G(mesh(cyl(.03,.04,.26),M(0x15151a,{metalness:.5,roughness:.3})),mesh(sph(.065),M(0x8d949c,{metalness:.9,roughness:.35}),[0,.16,0]));singer.add(singer.mic);[-1.2,1.2].forEach(x=>g.add(mesh(rbox(.55,1.1,.4,.06,.02),M(0x14121c),[x,.75,-.7]),mesh(cyl(.19,.19,.05),M(0x3a3646),[x,.55,-.48],[Math.PI/2,0,0]),mesh(cyl(.13,.13,.05),M(0x3a3646),[x,1.0,-.48],[Math.PI/2,0,0])));for(let i=0;i<5;i++)g.add(mesh(sph(.08),E_(['#ff7ad0','#ffd36b','#7ad8ff'][i%3],3.5),[-1.1+i*.55,2.55+.12*Math.sin(i*1.6),-.8]));g.add(mesh(cyl(.03,.03,2.7),M(0x222),[0,2.65,-.8],[0,0,Math.PI/2]))},2);
 put(g=>{g.add(mesh(rbox(2.5,2.3,.16,.05,.02),M(0xd9dde6),[0,.08,0],[Math.PI/2,0,0]));[[-1.15,-1],[1.15,-1]].forEach(q=>g.add(mesh(cyl(.07,.07,1.9),M(0x1b2a6b),[q[0],.95,q[1]])));[.6,1.05,1.5].forEach((y,i)=>g.add(mesh(cyl(.03,.03,2.3),M(['#e8412c','#ffffff','#2c62e8'][i]),[0,y,-1],[0,0,Math.PI/2])));
  fig=guy({hood:false,glasses:false,hairstyle:'short',top:0xe0a47a,skin:0xe0a47a,pants:0x16337a,bare:1,gloves:0xd8261c,shoe:0x15151a,belt:0xd8261c});fig.position.set(0,.16,.05);g.add(fig)},3);
 const g=HOOD().addPhone(chat);s.add(g);g.position.set(-.62,0,4.7);g.rotation.y=Math.PI-.38;disc.position.x=.35;
 const sp=pl(s,0xffc89a,24,9,[1.8,4,5.2]);pl(s,0x8f6bff,30,12,[-4,3,1]);pl(s,0xff5f9a,18,10,[4,2.4,1]);
 return{s,up(t){t-=10;const n=Math.min(3,Math.floor(t/1.875)),l=t-n*1.875,tr=n>0?eo(seg(l,0,.5)):1,ang=-(n-1+tr)*Math.PI/2;disc.rotation.y=n==0?0:ang;
  sets.forEach((q,i)=>{const d=pop(t,i*1.875-.05,.5);q.visible=i==n||(i==n-1&&l<.5);q.scale.setScalar(i==n?lerp(.75,1,d):.9)});
  const b=t*Math.PI*2/1.25;doc.pose({hR:[.62,1.45+.1*Math.sin(t*12),.2],hL:[-.45,.75,.15],hy:.1,hz:.06*Math.sin(b),mouth:'smile',blink:bl(t)});carr.position.y=.02+Math.abs(Math.sin(b/2))*.03;
  singer.pose({hip:[Math.sin(b/2)*.05,.7,0],hR:[.13,1.32,.42],hL:[-.72,1.35+.12*Math.sin(b/2),.15],hz:Math.sin(b/2)*.12,hx:-.1,mouth:'open',blink:1});singer.mic.position.set(.12,1.4,.47);singer.mic.rotation.set(-.7,0,.15);
  const pu=Math.max(0,Math.sin(b*2)),pu2=Math.max(0,-Math.sin(b*2));fig.pose({hip:[0,.64+.03*Math.sin(b*2),0],twist:pu*.4-pu2*.4,hL:[-.24+pu2*.1,1.22,.4+pu2*.32],hR:[.24-pu*.1,1.22,.4+pu*.32],eL:[-.6,-1,0],eR:[.6,-1,0],fL:[-.26,.1,.2],fR:[.26,.1,-.2],mouth:'flat',brow:-1});
  const sh=Math.sin(b)*.015;g.pose({hip:[0,.3+sh,0],lean:.12,fL:[-.24,.1,.22],fR:[.24,.1,.02],kL:[-.7,.3,1],kR:[.7,.3,1],hL:[-.24,1.28,.42],hR:[.24,1.28,.42],eL:[-1,-.2,0],eR:[1,-.2,0],ph:[0,1.4,.5],pr:[0,0,Math.PI/2],hz:.06,hx:-.1,mouth:'smile'});
  const k=seg(l,0,1.875);return{pos:[lerp(-.15,.3,k)+(n%2?.1:-.1),1.7+.05*Math.sin(t),9.7-k*.45],look:[0,1.82,2.6],fov:39,roll:(1-tr)*.1,f:6.6,dof:.4,rim:[.8,.5,.9]}}}})();

/* ===== D+E сообщения ===== */
const D=(()=>{const s=mkScene({env:['#081022','#27406e','#101a30','#9fe8c0'],fog:['#152347',9,34],hemi:['#6b8be0','#1d2440',1.25],key:['#a9c2ff',1.6],kp:[5,10,7],sz:7});
 s.add(sky([[0,'#050a1c'],[.42,'#152347'],[.52,'#2f4b86'],[1,'#152347']],300));s.add(ground(0x8fa3cf));
 const r=rng(77),tg=[];for(let i=0;i<54;i++){const a=r()*Math.PI*2,d=2.7+r()*9,x=Math.sin(a)*d,z=Math.cos(a)*d-.5;if(z>1.7&&Math.abs(x)<2.2+z*.3)continue;const h=.7+r()*1.6,b=bld(.8+r()*.7,h*1.0,.7+r()*.5,100+i,['#4d5c84','#6a6480','#5a6a90'][i%3],.42,1.3);b.position.set(x,0,z);b.rotation.y=(r()-.5)*.5;b.scale.setScalar(.95);s.add(b);tg.push([x,h,z])}
 const mt=mountains(23,80,20,10,.34);mt.position.set(0,-.5,-24);s.add(mt);
 const g=HOOD().addPhone(chat);s.add(g);const ph=pl(s,0x7fd8c0,1.8,5,[.1,1.3,.8]),be=pl(s,0xb8ffdc,0,12,[0,3.5,1.2]);
 const sn=snow(500,14,8,14,8,.05);s.add(sn);
 const out=[...Array(26)].map((_,i)=>{const b=bubble(['Здравствуйте!','Делаю сайты','Добрый день!'][i%3],0x14a463,'#fff',.27,.35);s.add(b);const q=tg[(i*7)%tg.length];return{b,t:.25+i*.125,to:q}});
 const RT=['Нет','Не надо','Потом','Дорого','Уже есть','Зимой заказов нет','Не интересно','Нет','Не сейчас','Подумаю','Нет!','Не нужно','Нет','Перезвоню','Дорого','Нет'];
 const land=[[-.95,.2,.75],[.95,.2,.8],[-.75,.52,.55],[.8,.52,.5],[0,.2,1.15],[-.35,.52,.98],[1.25,.2,.35],[-1.3,.2,.3],[.42,.84,.72],[-.8,.86,.4],[.86,.86,.3],[-.15,.84,.95],[-1.15,.52,.25],[1.15,.52,.2],[.2,1.12,.8],[-.55,1.16,.5]];
 const inn=RT.map((x,i)=>{const b=bubble(x,i%4==3?0xc8452f:0x3c4866,'#fff',.33);s.add(b);return{b,t:3.35+i*.2,p:land[i],rz:(r()-.5)*.35,ry:(r()-.5)*.3,sd:r()}});
 const yes=bubble('БЕРУ!',0x10b964,'#ffffff',.78,.22);s.add(yes);
 const beam=mesh(new T.ConeGeometry(1.25,8,40,1,true),new T.MeshBasicMaterial({color:0x4dffa6,transparent:true,opacity:.05,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,fog:false}),[0,4,0]);beam.castShadow=false;s.add(beam);
 const CN=170,conf=new T.InstancedMesh(new T.PlaneGeometry(.1,.06),new T.MeshBasicMaterial({side:T.DoubleSide}),CN),cr=rng(12),cd=[...Array(CN)].map((_,i)=>{conf.setColorAt(i,new T.Color(['#ffcf4a','#ff5a3c','#35d08a','#5ac8ff','#ffffff'][i%5]).multiplyScalar(1.3));const a=cr()*6.28;return[Math.cos(a)*(1+cr()*2),3.5+cr()*4,Math.sin(a)*(1+cr()*2)*.8+.5,cr()*9,cr()*5]});s.add(conf);const O=new T.Object3D();
 return{s,up(t){t-=17.5;sn.up(t+3);const e=t-7.5;/*E*/
  out.forEach((o,i)=>{const k=seg(t,o.t,o.t+1.15),q=sm(k);o.b.visible=k>0&&k<1;const f=[.1,1.25,.8];o.b.position.set(lerp(f[0],o.to[0],q),lerp(f[1],o.to[1],q)+Math.sin(k*Math.PI)*1.5,lerp(f[2],o.to[2],q)+Math.sin(k*Math.PI)*.8);o.b.scale.setScalar(Math.max(.001,Math.min(1,k*6)*(1-seg(k,.85,1)))*.95);o.b.rotation.set(0,0,Math.sin(i)*.15)});
  const ex=eo(seg(e,1.3,2.3));inn.forEach((o,i)=>{const k=seg(t,o.t,o.t+.42),bo=k<1?0:Math.exp(-(t-o.t-.42)*7)*Math.abs(Math.sin((t-o.t-.42)*16))*.16;o.b.visible=k>0&&ex<1;const dx=o.p[0],dz=o.p[2];const L=Math.hypot(dx,dz);o.b.position.set(dx+dx/L*ex*7,lerp(5,o.p[1],k*k)+bo+Math.sin(ex*Math.PI*.9)*2.6,dz+dz/L*ex*3);o.b.rotation.set(ex*5*o.sd,o.ry+ex*4,o.rz*k)});
  const dn=sm(seg(e,-.35,.85)),up2=seg(e,1.25,5);yes.visible=e>-.35;const yb=e<1.25?lerp(6.2,2.65,back(seg(e,-.35,.75))):2.65+Math.sin((e-1.25)*3)*.06+ss(e,1.25,1.7)*.35;yes.position.set(.06,yb,.75);yes.rotation.set(0,Math.sin(e*2)*.16,Math.sin(e*2.6)*.05);yes.scale.setScalar(1+.12*Math.exp(-Math.max(0,e-1.25)*5)*(e>1.25));be.intensity=yes.visible?4:0;beam.visible=e>-.35;beam.material.opacity=.055*dn*(1-.85*ss(e,1.25,1.7));
  const jt=e-1.25,ju=jt>0?Math.abs(Math.sin(jt*Math.PI/.625)):0,jk=jt>0?1:0;
  const ty=Math.sin(t*30)*.02;const bury=ss(t,4,6.6);
  if(!jk)g.pose({hip:[0,.24,0],lean:.08+bury*.08,fL:[-.3,.12,.42],fR:[.3,.12,.42],kL:[-1,.35,.5],kR:[1,.35,.5],hL:[-.12,.92+ty,.48],hR:[.16,.92-ty,.48],ph:[.02,1.0,.56],pr:[-.5,Math.PI,0],hx:e>-.1?-.32*ss(e,-.1,.4):.24,hz:t>3.4&&e<0?Math.sin(t*9)*.05:0,mouth:e>.1?'open':t>4.2?'sad':'smile',brow:e>0?1:0});
  else g.pose({hip:[0,.7+ju*.75,0],fL:[-.24,.1+ju*.85,.05-ju*.2],fR:[.24,.1+ju*.75,.05+ju*.1],hL:[-.52,1.6+ju*.85,.12],hR:[.52,1.65+ju*.85,.12],ph:[.54,1.85+ju*.85,.16],pr:[0,.3,-.2],hx:-.12,hz:Math.sin(jt*5)*.12,mouth:'open',gu:1*ss(jt,0,.25),brow:1,blink:bl(jt+1)});
  conf.visible=jt>0;if(jt>0)cd.forEach((c,i)=>{O.position.set(c[0]*(1-Math.exp(-jt*2.2)),1.1+c[1]*(1-Math.exp(-jt*2.6))-jt*jt*.32-jt*.25,c[2]*(1-Math.exp(-jt*2.2))+.3);O.rotation.set(c[3]+jt*c[4],c[4]+jt*3,c[3]);O.updateMatrix();conf.setMatrixAt(i,O.matrix)}),conf.instanceMatrix.needsUpdate=true;
  const k=ss(t,0,7.2),j=ss(e,-.2,1.2);return{pos:[lerp(lerp(1.7,-1.2,k),0,j),lerp(lerp(3.1,1.75,k),1.35,j),lerp(lerp(7.4,5.4,k),6.2,j)],look:[0,lerp(lerp(1.35,1.25,k),1.85,j),.1],fov:42,f:lerp(6.6,6,k),dof:.75,rim:[.3,.7,.8],shake:jt>0?Math.exp(-jt*6)*.05:0}}}})();

/* ===== F сайты ===== */
const F=(()=>{const s=mkScene({env:['#1b1c4a','#c06a7a','#2a1d3c','#ffd9a8'],fog:['#a45f86',12,58],hemi:['#b79cf0','#4a2b48',1.25],key:['#ffc999',2.6],kp:[-7,7,-4],sz:9});
 s.add(sky([[0,'#1a1d54'],[.3,'#5a3a86'],[.44,'#d8667c'],[.505,'#ffc27e'],[1,'#a45f86']],80));s.add(ground(0x5a4068,{roughness:.32,metalness:.1}));const mt=mountains(41,140,30,17,.36,0x59406f,0xffe0d0);mt.position.set(0,-1,-56);s.add(mt);
 s.add(mesh(new T.CircleGeometry(5,48),new T.MeshBasicMaterial({color:new T.Color(3,2,1.1),fog:false}),[5,13,-90]));
 const ps=SN.map((n,i)=>{const p=phone(1.95,4.22,ST[n],[0x20242e,0x1d4f78,0xb9bec6][i%3]);const sd=i%2?1:-1,z=-1.0-i*2.55;p.position.set(sd*1.72,0,z);p.rotation.y=-sd*.5;p.z=z;p.sd=sd;s.add(p);const gl=mesh(new T.PlaneGeometry(2.6,1.6),new T.MeshBasicMaterial({color:0xffb98a,transparent:true,opacity:.0}),[sd*1.6,.02,z+.6],[-Math.PI/2,0,0]);return p});
 for(let i=0;i<34;i++){[-1,1].forEach(q=>s.add(mesh(sph(.045,8,6),E_(0xffd9a0,3),[q*.95,.05,2-i*1.0])))}
 const g=HOOD().addPhone(chat);s.add(g);const lt=pl(s,0xffe6d0,14,9,[0,2.6,2]);const du=pts(240,.05,0xffd0a0,true,.8),dr=rng(2),dd=[...Array(240)].map(()=>[dr()*7-3.5,dr()*5,dr()*34-28,dr()*6]);s.add(du);
 return{s,TT:SN.map((_,i)=>.3+i*.78),up(t){t-=30;const z=lerp(2.2,-19.5,seg(t,0,9.4)*.9+.1*sm(seg(t,0,9.4)));g.position.set(0,0,z);const w=walk(t*7.6,1.05);
  ps.forEach((p,i)=>{/* встают, когда он подходит */const at=this.TT[i],k=back(seg(t,at-.32,at+.25));p.position.y=lerp(-2.6,2.25,k);p.visible=k>0;p.rotation.z=(1-seg(t,at-.32,at+.5))*.12*p.sd});
  const a=du.geometry.attributes.position;dd.forEach((q,i)=>a.setXYZ(i,q[0]+Math.sin(t+q[3])*.3,(q[1]+t*.25)%5,q[2]));a.needsUpdate=true;
  const fin=ss(t,8.6,9.6);g.pose({...w,hx:-.03,hy:Math.sin(t*2.0)*.38,mouth:'smile',gu:0,hR:[.42,1.45,.3],eR:[1,-.6,-.2],ph:[.44,1.62,.36],pr:[0,.2,-.1]});
  lt.position.set(0,2.8,z+2.4);s.key.position.set(-7,7,z-5);s.key.target.position.set(0,0,z);
  const o=Math.sin(t*.6)*.35;return{pos:[o,1.0+.35*Math.sin(t*.5),z+lerp(5.6,6.4,ss(t,0,2))],look:[o*.2,1.95,z],fov:50,f:6.2,dof:.35,rim:[1.1,.55,.45]}}}})();

/* ===== G мечта ===== */
const Gs=(()=>{const s=mkScene({env:['#6fb4f0','#ffe2bd','#8a9a70','#fff2d8'],fog:['#ffe3c4',22,80],hemi:['#bcdcff','#9a8a60',.95],key:['#ffdca6',2.5],kp:[-6,9,8],sz:9});
 s.add(sky([[0,'#3f8fe0'],[.36,'#9fd2f5'],[.5,'#ffe6c4'],[1,'#ffe3c4']]));s.add(ground(0x86b659));const mt=mountains(63,130,30,20,.36,0x7690b8,0xffffff);mt.position.set(-4,-1,-52);s.add(mt);
 s.add(mesh(new T.PlaneGeometry(3.4,14),M(0xc9b79c,{norim:true}),[-2.2,.012,2],[-Math.PI/2,0,0]));
 const cv=car(0xf2f4f7,true);cv.position.set(-2.15,0,-.7);cv.rotation.y=.72;s.add(cv);const bow=G();const red=M(0xe0301e,{roughness:.35});bow.add(mesh(sph(.13),red));[-1,1].forEach(q=>{bow.add(mesh(tor(.2,.075,10,28),red,[q*.25,.09,0],[0,.3*q,q*.35],[1.2,.8,1]));bow.add(mesh(cap(.05,.35),red,[q*.17,-.2,.1],[.2,0,q*.5]))});bow.position.set(.4,1.82,0);cv.add(bow);
 /* дом */const h=G(),wl=M(0xfff3e2,{roughness:.8}),rf=M(0x3f6ea6,{roughness:.7}),wd=E_(0xffd68c,1.5);h.add(mesh(rbox(4.2,2.7,3.2,.06,.03),wl,[0,1.35,0]));const rs=new T.Shape();rs.moveTo(-2.5,0);rs.lineTo(0,1.7);rs.lineTo(2.5,0);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:3.6,bevelEnabled:true,bevelSize:.06,bevelThickness:.06});rg.translate(0,2.68,-1.8);h.add(mesh(rg,rf));h.add(mesh(rbox(.95,1.75,.12,.08,.03),M(0x7a4a2c),[0,.88,1.63]),mesh(sph(.05),M(0xe8c15a,{metalness:.9,roughness:.2}),[.32,.9,1.74]));[-1.35,1.35].forEach(x=>{h.add(mesh(rbox(.98,1.0,.08,.05,.02),M(0xffffff),[x,1.5,1.62]),mesh(new T.PlaneGeometry(.82,.84),wd,[x,1.5,1.68]),mesh(box(.05,.86,.03),M(0xffffff),[x,1.5,1.7]),mesh(box(.84,.05,.03),M(0xffffff),[x,1.5,1.7]),mesh(rbox(1.05,.2,.26,.05,.02),M(0x8a5a3a),[x,.9,1.76]));for(let i=0;i<6;i++)h.add(mesh(sph(.09),M(['#ff6a8a','#ffd04a','#ffffff'][i%3]),[x-.42+i*.17,1.05+.03*(i%2),1.8]))});h.add(mesh(cyl(.42,.42,.06,28),wd,[0,3.45,1.86],[Math.PI/2,0,0]),mesh(box(.5,1.1,.5),M(0xb9664c),[1.3,4.0,-.4]),mesh(rbox(1.7,.8,.16,.05,.03),M(0xd8c8ae),[0,.08,2.05],[Math.PI/2,0,0]));h.position.set(3.4,0,-2.2);h.rotation.y=-.12;s.add(h);
 [[-6.2,-5,1.5],[-4.6,-8,1.9],[7,-4,1.5],[.2,-7.5,1.7],[6.4,1.6,1.0]].forEach(q=>{s.add(mesh(cyl(.13*q[2],.17*q[2],1.3*q[2]),M(0x7a5236),[q[0],.6*q[2],q[1]]));[[0,1.75,0,.85],[.45,1.45,.2,.6],[-.45,1.5,-.1,.62]].forEach(b=>s.add(mesh(sph(b[3]*q[2]),M(0x5fa04a,{roughness:.9}),[q[0]+b[0]*q[2],b[1]*q[2],q[1]+b[2]*q[2]])))});
 const cl2=[[-6,13,-34,1.7],[5,15,-38,2.1],[1,10.5,-42,1.4]].map(q=>{const c=G();[[0,0,1],[1,-.15,.75],[-1,-.15,.7],[.4,.45,.7]].forEach(b=>{const m=mesh(sph(b[2]),new T.MeshBasicMaterial({color:new T.Color(1.15,1.12,1.1),fog:false}),[b[0],b[1],0]);m.castShadow=false;c.add(m)});c.scale.setScalar(q[3]);c.position.set(q[0],q[1],q[2]);s.add(c);return c});
 const g=HOOD({glasses:true}),dad=guy({hood:false,glasses:false,hairstyle:'short',hair:0x4b4a4c,top:0x5a4633,pants:0x2d3340,shoe:0x3a2a20,mus:1}),mom=guy({hood:false,glasses:false,hairstyle:'bun',hair:0x2a1c18,top:0xd0576e,pants:0xd0576e,skirt:1,shoe:0xb23a52});s.add(g,dad,mom);
 const key=G(mesh(tor(.075,.02),M(0xffd25a,{metalness:.9,roughness:.2})),mesh(cap(.018,.17),M(0xffd25a,{metalness:.9,roughness:.2}),[0,-.17,0]),mesh(box(.06,.025,.03),M(0xffd25a,{metalness:.9,roughness:.2}),[.035,-.22,0]));key.scale.setScalar(1.5);s.add(key);const gw=pts(1,.9,0xffe08a);s.add(gw);
 const hrt=new T.Shape();hrt.moveTo(0,-.5);hrt.bezierCurveTo(-1.0,.15,-.5,.75,0,.32);hrt.bezierCurveTo(.5,.75,1.0,.15,0,-.5);const hg=new T.ExtrudeGeometry(hrt,{depth:.16,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:4});const hs=[...Array(9)].map((_,i)=>{const m=mesh(hg,M(0xff4f63,{roughness:.3,emissive:0xff2f4a,emissiveIntensity:.35}));m.castShadow=false;s.add(m);return m});
 return{s,up(t){t-=40;const b=t*Math.PI*2/1.25,k=t<5?0:1;cl2.forEach((c,i)=>c.position.x+=0);
  /* 0-5 папа, 5-10 мама */
  if(t<5){const gv=ss(t,1.0,1.55),tk=t>1.75;g.position.set(-1.25,0,1.9);g.rotation.y=-.6;dad.position.set(-3.0,0,1.9);dad.rotation.y=.6;mom.position.set(2.3,0,2.2);mom.rotation.y=-.6;
   const cheer=ss(t,2.1,2.5),j=t>2.3&&t<4.2?Math.abs(Math.sin((t-2.3)*Math.PI/.625))*.22:0;
   g.pose({hL:mix3([-.44,.7,.1],[-.42,1.15,.5],gv*(1-ss(t,1.9,2.3))),hR:[.44,.7,.1],hy:-.1,hx:-.02,gu:1,mouth:'smile',blink:bl(t+.4),hz:.04*Math.sin(b/2)});
   dad.pose({hip:[0,.7+j,0],fL:[-.18,.1+j,0],fR:[.18,.1+j,0],hR:mix3(mix3([.44,.7,.1],[.42,1.12,.45],ss(t,1.3,1.8)),[.5,1.72+j,.12],cheer),hL:mix3([-.44,.7,.1],[-.5,1.68+j,.12],cheer),mouth:cheer>.4?'open':t>1.2?'smile':'flat',brow:gv,blink:bl(t+1.2),hy:.05-(cheer*.0)});mom.pose({hL:[-.12,1.0,.42],hR:[.12,1.0,.42],mouth:'smile'});
   const a=V(-.42,1.24,.58).applyEuler(g.rotation).add(g.position),d=V(.5,1.9+j,.14).applyEuler(dad.rotation).add(dad.position);const q=ss(t,1.7,2.35);key.visible=t>.9&&t<4.9;key.position.copy(a).lerp(d,q);key.position.y+=Math.sin(q*Math.PI)*.3;key.rotation.y=t*3;
  }else{const u=t-5;const wk=ss(u,.2,1.0);g.position.set(1.35,0,1.55);g.rotation.y=.35;mom.position.set(2.35,0,1.55);mom.rotation.y=-.35;dad.position.set(3.3,0,1.35);dad.rotation.y=-.45;
   const hu=ss(u,1.0,1.7);g.pose({hR:mix3([.44,.7,.1],[.62,1.22,-.02],hu),hL:[-.44,.7,.1],eR:[.6,.2,-1],hy:.25*hu,hz:-.12*hu,gu:1,mouth:'smile',blink:bl(u+.2)});
   mom.pose({hip:[-.06*hu,.7,0],hL:mix3([-.1,1.18,.4],[-.3,1.05,.33],hu),hR:mix3([.1,1.18,.4],[.14,1.12,.4],hu),hz:.16*hu,hx:-.05,mouth:hu>.3?'smile':'open',brow:1,blink:hu>.6?1:0});
   dad.pose({hL:mix3([-.44,.7,.1],[-.62,1.2,-.02],hu),eL:[-.6,.2,-1],hR:[.5,1.6+.1*Math.sin(u*11),.15],mouth:'open',hz:.1*hu,blink:bl(u)});key.visible=false}
  gw.visible=key.visible;gw.position.copy(key.position);gw.scale.setScalar(1);bow.scale.setScalar(1+.05*Math.sin(b));
  hs.forEach((m,i)=>{const q=((t-5.9-i*.42)%2.6)/2.6,on=t>5.9+i*.42;m.visible=on;if(on){m.position.set(1.4+(i*.71%1.9)+Math.sin(q*6+i)*.12,1.95+q*2.3,1.7);m.rotation.set(0,Math.sin(q*5+i)*.6,0);m.scale.setScalar(.17*Math.sin(Math.min(1,q*4)*Math.PI/2)*(1-ss(q,.75,1))+.0001)}});
  const e=ss(t,0,5),e2=ss(t,5,10);return{pos:mix3([lerp(-3.4,-2.1,e),1.75,lerp(11.2,9.9,e)],[lerp(1.5,2.36,e2),lerp(1.5,1.7,e2),lerp(8.0,9.2,e2)],k),look:mix3([-2.12,1.95,1.2],[2.36,lerp(1.8,2.1,e2),.6],k),fov:42,f:lerp(8.4,6.9,k),dof:.45,rim:[.9,.75,.45],soft:1}}}})();

/* ===== H вершина ===== */
const Hs=(()=>{const s=mkScene({env:['#0c1440','#e0785a','#241a38','#ffb070'],fog:['#3a2a5e',18,120],hemi:['#7f8ae0','#3a2040',1.0],key:['#ffb27a',2.4],kp:[5,4,-9],sz:6});
 const sk=sky([[0,'#060a24'],[.28,'#131a4c'],[.42,'#4c3277'],[.485,'#d8604e'],[.51,'#ffb765'],[.53,'#4a2c56'],[1,'#1a1638']],420);s.add(sk);
 const pk=mountains(8,15,12,2.6,.0,0xaab6e0,0xe6ecff);pk.position.set(0,-2.72,.2);s.add(pk);{const q=new T.CylinderGeometry(.95,6,7,11,7).toNonIndexed(),p=q.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<3.4){const a=p.getX(i),b=p.getZ(i),n=1+.16*Math.sin(a*3.1+y*2.3)*Math.cos(b*2.7+y);p.setX(i,a*n);p.setZ(i,b*n)}}q.computeVertexNormals();s.add(mesh(q,M(0xe6ecff,{flatShading:true,norim:true}),[0,-3.5,0]))}pk.visible=false;
 const m1=mountains(52,150,26,13,.3,0x2a2654,0xb58fb8);m1.position.set(0,-13,-52);s.add(m1);
 const ct=pts(2600,.42,0xffc680,true,.95),r=rng(6),cp=ct.geometry.attributes.position,cc=ct.geometry.attributes.color;for(let i=0;i<2600;i++){const q=Math.floor(r()*13)-6,al=r()<.5;cp.setXYZ(i,al?q*4+(r()-.5)*.6:(r()-.5)*56,-11,al?-12-r()*34:-12-Math.floor(r()*9)*4+(r()-.5)*.5);const w=r();cc.setXYZ(i,1,.72+w*.25,.4+w*.5)}s.add(ct);
 const g=HOOD();s.add(g);g.rotation.y=Math.PI;const lt=pl(s,0xff8a3c,0,14,[0,3.6,-1.4]);const back_=pl(s,0x8fa8ff,9,8,[-2,3,4]);
 const N=4200,fx=pts(N,.075,0xffffff,true,1),fp=fx.geometry.attributes.position,fc=fx.geometry.attributes.color;s.add(fx);
 const cvs=document.createElement('canvas');cvs.width=497;cvs.height=256;const c2=cvs.getContext('2d');c2.drawImage(logo,0,0,497,256);const da=c2.getImageData(0,0,497,256).data,lp=[];for(let i=0;i<497*256;i++)if(da[i*4+3]>120)lp.push([(i%497)/497-.5,.5-((i/497)|0)/256]);
 const LW=2.75,LH=LW*511/994,q=[...Array(N)].map((_,i)=>{const a=r(),k=a<.68?0:a<.82?1:2;const l=lp[(r()*lp.length)|0];return{k,s:r()<.5?-1:1,u:Math.pow(r(),.75),v:r(),w:r()-.5,d:r(),l:[l[0]*LW,l[1]*LH],an:r()*6.28,sp:r()}});
 const lm=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:logoW},a:{value:0},w:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D m;uniform float a,w;varying vec2 u;void main(){vec4 c=texture2D(m,u);float s=smoothstep(.12,0.,abs(u.x+u.y*.35-w));gl_FragColor=vec4(c.rgb*(1.05+s*2.6)+vec3(1.,.5,.2)*s*.6,c.a*a);}'}),lo=new T.Mesh(new T.PlaneGeometry(LW,LH),lm);s.add(lo);
 return{s,up(t){t-=50;/* 0-2.5 стоит; 2.5-5.6 феникс; 6.25 удар -> лого */
  const rise=ss(t,1.2,3.0),bu=eo(seg(t,5.75,6.25)),wd=Math.sin(t*3)*.01;
  const up_=ss(t,2.1,3.0)*(1-ss(t,5.4,6.2)*.0);
  g.pose({hL:mix3([-.44,.7,.1],[-.72,1.4,.15],up_),hR:mix3([.44,.7,.1],[.72,1.4,.15],up_),fL:[-.24,.1,0],fR:[.24,.1,0],hip:[0,.68+wd,0],hx:-.32*rise,lean:-.05*rise});
  const cy=lerp(1.2,3.95,rise),fl=Math.sin(t*6.6),ox=Math.sin(t*1.7)*.22*(1-bu);
  for(let i=0;i<N;i++){const p=q[i];let x,y,z=p.w*.2;
   if(p.k==0){const u=p.u,sw=1-.35*u;x=p.s*(.1+u*1.62)*(1-.16*Math.abs(fl));y=(Math.sin(u*2.3)*.62)+fl*(u*u*.75)-(p.v*(.18+.62*Math.sin(Math.min(1,u*1.25)*Math.PI*.8)+.1))*(1+.25*Math.sin(u*34));z+=-u*.3}
   else if(p.k==1){const u=p.v;const R_=.16*Math.sin(Math.PI*Math.min(1,u*1.05+.08));x=Math.cos(p.an)*R_*p.sp;y=lerp(-.45,.62,u);x=Math.cos(p.an)*p.sp*(.045+.15*Math.pow(Math.sin(Math.PI*cl(u*.8+.1)),2)*(1-u*.7))+Math.sin(u*3)*.05;if(u>.84){const q=(u-.84)/.16;if(q<.6){x=.05+Math.cos(p.an)*.1*Math.sqrt(p.sp);y=.66+Math.sin(p.an)*.085*Math.sqrt(p.sp)}else if(q<.75){const e=p.sp;x=.13+e*.13;y=.66-e*.05+p.w*.05*(1-e)}else{const e=p.sp,b=Math.floor((q-.75)/.25*3)-1;x=.0-e*(.1+.05*b);y=.73+e*(.2-.05*b*b)+b*.02}}}
   else{const u=p.u,b=(Math.floor(p.v*5)-2);x=b*.2*u*1.6+Math.sin(u*5+t*4+b)*.09*u+p.w*.09;y=-.4-u*1.35+Math.abs(b)*.14*u}
   const st=ss(t,1.1+p.d*1.1,2.2+p.d*1.1);const a0=p.an+t*2.2,rr=.25+p.sp*.7;const X0=Math.cos(a0)*rr,Y0=lerp(.2,2.6,((t*.55+p.d)%1)),Z0=Math.sin(a0)*rr;
   x=lerp(X0,x*.92+ox,st);y=lerp(Y0,y*.92+cy,st);z=lerp(Z0,z-1.0,st);
   if(bu>0){const e=Math.sin(bu*Math.PI)*1.1;x=lerp(x,p.l[0],bu)+Math.cos(p.an)*e*p.sp;y=lerp(y,4.12+p.l[1],bu)+Math.sin(p.an)*e*p.sp;z=lerp(z,-1.0,bu)}
   const vis=ss(t,.7+p.d*.9,1.3+p.d*.9)*(1-.93*ss(t,6.25,6.9));fp.setXYZ(i,x,y,z);const h=cl(p.k==0?p.u:p.k==2?p.u:.0),tw=.75+.5*Math.sin(t*9+p.an*5);const cR=1.0,cG=lerp(.72,.2,h),cB=lerp(.3,.03,h);const w=bu;fc.setXYZ(i,cR*vis*tw,lerp(cG,.9,w)*vis*tw,lerp(cB,.85,w)*vis*tw)}
  fp.needsUpdate=fc.needsUpdate=true;fx.material.size=lerp(.085,.05,bu);
  const la=ss(t,6.1,6.6);lo.visible=la>0;lm.uniforms.a.value=la;lm.uniforms.w.value=lerp(-.3,1.7,((t-6.4)/2.2)%1.4);const pl_=1+.16*Math.exp(-Math.max(0,t-6.25)*5)*(t>6.25);lo.scale.setScalar(pl_);lt.intensity=rise*30*(1-.45*bu)+4*fl*rise;
  const e=ss(t,0,5.5);const c={pos:[lerp(-2.6,0,e),lerp(1.15,1.5,e),lerp(4.6,7.6,e)-.3*ss(t,6.2,10)],look:[0,lerp(1.5,2.72,e),-.5],fov:44,f:lerp(4.8,7.8,e),dof:.25,rim:[1.2,.6,.4],shake:t>6.25?Math.exp(-(t-6.25)*5)*.05:0};lo.position.set(0,4.12,-1);return c}}})();

/* ---------- пост ---------- */
const HF=T.HalfFloatType,rt=new T.WebGLRenderTarget(W,H,{type:HF,samples:4});rt.depthTexture=new T.DepthTexture(W,H);
const q4=()=>new T.WebGLRenderTarget(W/4,H/4,{type:HF}),a1=q4(),a2=q4(),b1=q4(),b2=q4(),b3=new T.WebGLRenderTarget(W/12,H/12,{type:HF}),b4=b3.clone();
const oc=new T.OrthographicCamera(-1,1,1,-1,0,1),qd=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene();qs.add(qd);
const sh=(f,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;\n'+f});
const dn=sh('uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=(texture2D(t,v+p*vec2(1,1)).rgb+texture2D(t,v+p*vec2(-1,1)).rgb+texture2D(t,v+p*vec2(1,-1)).rgb+texture2D(t,v-p).rgb)*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(min(c,vec3(6.))*(th>0.?smoothstep(th,th+.7,l):1.),1.);}',{t:{value:null},p:{value:new T.Vector2()},th:{value:0}});
const bm=sh('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/14.);c+=texture2D(t,v+d*float(i)).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
const ov=document.createElement('canvas');ov.width=W;ov.height=H;const X=ov.getContext('2d'),ot=new T.CanvasTexture(ov);ot.minFilter=T.LinearFilter;ot.generateMipmaps=false;ot.premultiplyAlpha=true;
const fi=sh(`uniform sampler2D t,b,g,g2,z,o;uniform float n,f,foc,dof,tm,soft,fl,mb;uniform vec3 flc;
float ld(float d){return n*f/(f-d*(f-n));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2))+tm)*43758.5);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=v-.5;float d=ld(texture2D(z,v).r);float c=clamp(abs(d-foc)/d*dof*1.7-.1,0.,1.);vec3 s=texture2D(t,v).rgb;if(mb>.001){s=vec3(0.);float jt=h(gl_FragCoord.xy);for(int i=0;i<18;i++)s+=texture2D(t,.5+q*(1.-mb*(float(i)+jt)/18.)).rgb/18.;}
vec3 x=mix(s,texture2D(b,v).rgb,c);vec3 bl=texture2D(g,v).rgb*.5+texture2D(g2,v).rgb*.75;x+=bl;
x=aces(x*.92);x=pow(x,vec3(1./2.2));float L=dot(x,vec3(.3,.6,.1));x=mix(vec3(L),x,1.1);x=mix(x,x*x*(3.-2.*x),.22);
float r=length(q*vec2(.8,1.));x*=1.-smoothstep(.35,.85,r)*.55;if(soft>0.)x=mix(x,vec3(1.,.97,.9),smoothstep(.46,.72,length(q*vec2(1.12,1.)))*soft*.7);
x+=(h(gl_FragCoord.xy)-.5)*.028;x=1.-(1.-x)*(1.-flc*fl);vec4 k=texture2D(o,v);x=x*(1.-k.a)+k.rgb;gl_FragColor=vec4(x,1.);}`,{t:{value:rt.texture},b:{value:a1.texture},g:{value:b1.texture},g2:{value:b3.texture},z:{value:rt.depthTexture},o:{value:ot},n:{value:.2},f:{value:260},foc:{value:5},dof:{value:.5},tm:{value:0},soft:{value:0},fl:{value:0},mb:{value:0},flc:{value:new T.Color(1,1,1)}});
const pass=(m,to)=>{qd.material=m;R.setRenderTarget(to);R.render(qs,oc)};
function blur(a,b,k){bm.uniforms.t.value=a.texture;bm.uniforms.d.value.set(k/a.width,0);pass(bm,b);bm.uniforms.t.value=b.texture;bm.uniforms.d.value.set(0,k/a.height);pass(bm,a)}

/* ---------- титры ---------- */
const EM='#ff7a3d';
const CP=[/* t0,t1,y,[ [слово,стиль,задержка] строки ] */
 [.15,2.45,360,[['ЭТО','s'],['ДАНИЯЛ','b']]],[2.6,4.9,360,[['19 лет','b'],['Алматы, Аксай','s']]],
 [5.1,6.15,330,[['нет','s'],['НОУТБУКА','b']]],[6.35,7.4,330,[['нет','s'],['КОМАНДЫ','b']]],[7.6,9.9,330,[['есть','s'],['ТЕЛЕФОН','a']]],
 [10.05,11.8,330,[['снимает','s'],['КЛИНИКИ','b']]],[11.95,13.68,330,[['снимает','s'],['АВТО','b']]],[13.82,15.55,330,[['снимает','s'],['АРТИСТОВ','b']]],[15.7,17.4,330,[['снимает','s'],['БОЙЦОВ','b']]],
 [17.7,20.7,330,[['предлагает сайты','s'],['#','n']]],[21.0,22.9,330,[['в ответ','s'],['«НЕТ»','b']]],[23.1,24.8,330,[['а он','s'],['ПИШЕТ ДАЛЬШЕ','a']]],
 [30.15,33.9,300,[['и делает','s'],['САЙТЫ','b']]],[34.1,37.3,300,[['для реального','s'],['БИЗНЕСА','b']]],[37.5,39.85,300,[['уже','s'],['10+ САЙТОВ','a']]],
 [40.3,42.3,320,[['мечта первая','s'],['ПАПЕ','b']]],[42.35,44.6,320,[['мечта первая','s0'],['МАШИНУ','a']]],[45.4,47.3,320,[['мечта вторая','s'],['МАМЕ','b']]],[47.35,49.8,320,[['мечта вторая','s0'],['ДОМ','a']]],
 [50.3,52.4,330,[['и это','s'],['ТОЛЬКО НАЧАЛО','b']]]];
const fit={};function fs(tx,mx){const k=tx+mx;if(!fit[k]){X.font='900 100px Ub';fit[k]=Math.min(mx,100*930/X.measureText(tx).width)}return fit[k]}
function word(tx,x,y,font,col,k,out,dark){if(DR&&col=='#fff')col='#1f2b58';if(k<=0)return;const e=eo(cl(k)),a=e*(1-out);if(a<=.01)return;X.save();X.globalAlpha=a;X.translate(x,y);const s=lerp(1.22,1,e);X.scale(s,s);const b=(1-e)*14+out*10;if(b>.4)X.filter=`blur(${b.toFixed(1)}px)`;X.font=font;X.textAlign='center';X.textBaseline='alphabetic';X.shadowColor=DR?'rgba(255,255,255,.75)':'rgba(0,0,12,.6)';X.shadowBlur=34;X.shadowOffsetY=6;X.fillStyle=col;X.fillText(tx,0,0);X.restore()}
let DR=false;function over(t){DR=t>=40&&t<50;X.clearRect(0,0,W,H);
 for(const[c0,c1,y,L]of CP)if(t>=c0&&t<c1){const o=seg(t,c1-.12,c1);let yy=y;L.forEach(([tx,st],i)=>{const k=st=='s0'?1:seg(t,c0+i*.14,c0+i*.14+.24);if(st[0]=='s'){word(tx,W/2,yy+46,'700 62px Mr','#fff',k,st=='s0'?0:(L[1][0]=='ПАПЕ'||L[1][0]=='МАМЕ')?0:o);yy+=/Й/.test((L[i+1]||[''])[0])?98:76}else{let s=tx;if(tx=='#')s=String(Math.round(400*eo(seg(t,17.8,20.2))));const z=fs(tx=='#'?'8888':s,tx.length>9?120:172);word(s,W/2,yy+z*.86,`900 ${z}px Ub`,st=='a'?EM:'#fff',k,o);yy+=z+16;if(st=='n')word('компаниям',W/2,yy+44,'700 56px Mr','#fff',k,o)}})}
 /* видоискатель */if(t>10&&t<17.5){const l=(t-10)%1.875,a=.9;X.save();X.globalAlpha=a;X.strokeStyle='#fff';X.lineWidth=6;const m=60,y0=292,y1=1560,q=70;[[m,y0,1,1],[W-m,y0,-1,1],[m,y1,1,-1],[W-m,y1,-1,-1]].forEach(p=>{X.beginPath();X.moveTo(p[0]+p[2]*q,p[1]);X.lineTo(p[0],p[1]);X.lineTo(p[0],p[1]+p[3]*q);X.stroke()});if(((t*2)|0)%2==0){X.fillStyle='#ff3324';X.beginPath();X.arc(m+34,y1-36,13,0,7);X.fill()}X.fillStyle='#fff';X.font='700 34px Mr';X.fillText('REC',m+58,y1-24);X.textAlign='right';X.fillText('00:'+String(Math.floor(t-10)).padStart(2,'0')+':'+String(Math.floor((t%1)*30)).padStart(2,'0'),W-m-24,y1-24);X.restore()}
 /* финал */if(t>56.25){const k=seg(t,56.75,57.05);const z=fs('ДАНИЯЛ',118);word('ДАНИЯЛ',W/2,960,`900 ${z}px Ub`,'#fff',k,0);word('@tdm888_',W/2,1040,'700 60px Mr','#ffd9bd',seg(t,57.1,57.4),0)}
 if(t>59.3){X.fillStyle=`rgba(0,0,0,${ss(t,59.35,59.95)})`;X.fillRect(0,0,W,H)}ot.needsUpdate=true}
/* вспышки/рывки на склейках */
const CUT=[[5,.0,.12],[10,.55,.16],[17.5,.3,.12],[26.25,.8,.14],[30,.65,.16],[40,1,0],[45,.8,.12],[50,1,.0],[56.25,.95,.1]];
const cam=new T.PerspectiveCamera(40,W/H,.2,260);
const SC=[[0,A],[5,B],[10,C],[17.5,D],[30,F],[40,Gs],[50,Hs]];
window.draw=t=>{let S=A;for(const[a,s]of SC)if(t>=a-1e-6)S=s;const c=S.up(t);
 cam.fov=c.fov;cam.updateProjectionMatrix();const j=c.shake||0;cam.position.set(c.pos[0]+Math.sin(t*91)*j,c.pos[1]+Math.cos(t*77)*j,c.pos[2]);cam.up.set(Math.sin(c.roll||0),Math.cos(c.roll||0),0);cam.lookAt(...c.look);rim.value.setRGB(...c.rim.map(v=>v*.55));
 R.setRenderTarget(rt);R.clear();R.render(S.s,cam);
 dn.uniforms.t.value=rt.texture;dn.uniforms.p.value.set(1/W,1/H);dn.uniforms.th.value=0;pass(dn,a1);dn.uniforms.t.value=a1.texture;dn.uniforms.th.value=1.0;pass(dn,b1);dn.uniforms.th.value=0;dn.uniforms.t.value=b1.texture;dn.uniforms.p.value.set(2/W*4,2/H*4);pass(dn,b3);blur(a1,a2,.9);blur(b1,b2,1);blur(b3,b4,1.1);
 let fl=0,mb=0;for(const[a,f,m]of CUT){if(t>=a&&t<a+.5)fl=Math.max(fl,f*Math.pow(1-(t-a)/.5,2.2));if(t>=a&&t<a+.35)mb=Math.max(mb,m*(1-(t-a)/.35))}
 if(t>39.55&&t<40)fl=ss(t,39.55,40);if(t>49.55&&t<50)fl=ss(t,49.55,50);
 over(t);const u=fi.uniforms;u.foc.value=c.f;u.dof.value=c.dof;u.tm.value=(t*7.13)%50;u.soft.value=c.soft?1:0;u.fl.value=fl;u.mb.value=mb;u.flc.value.set(t>25&&t<28?0xd8ffe8:t>49?0xffe9d0:0xffffff);u.flc.value.convertLinearToSRGB();pass(fi,null);R.getContext().finish()};
window.shot=t=>{draw(t);return R.domElement.toDataURL('image/jpeg',.93)};
window.ready=true;
