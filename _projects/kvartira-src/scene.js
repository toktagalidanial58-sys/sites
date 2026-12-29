import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

const BAY=3.4,FL=3.1,Y0=4.6,NF=16,W=BAY*8,D=BAY*5,ZF=D/2;
const rnd=(s=>()=>((s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0),((s^s>>>13)>>>0)/4294967296))(77);
const V=(x,y,z)=>new T.Vector3(x,y,z);

const NOISE=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;
const SKY=`
uniform float uT;uniform vec3 uSun;
vec3 skyCol(vec3 d){
 float y=max(d.y,0.),a=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.);
 vec3 top=mix(vec3(.030,.075,.205),vec3(.004,.008,.024),uT);
 vec3 mid=mix(mix(vec3(.25,.30,.50),vec3(.62,.44,.38),a*.6),vec3(.012,.022,.060),uT);
 vec3 hor=mix(mix(vec3(.78,.47,.40),vec3(1.7,.82,.32),pow(a,1.6)),vec3(.050,.055,.100),smoothstep(0.,1.,uT));
 vec3 c=mix(hor,mid,smoothstep(0.,.23,y));c=mix(c,top,smoothstep(.16,.72,y));
 c+=vec3(1.,.36,.12)*pow(max(dot(d,uSun),0.),9.)*.55*(1.-uT);
 return c;}`;
const TIME={uT:{value:0},uSun:{value:V(.90,.235,.36).normalize()},uClock:{value:0}};
const APT={uF:{value:8},uB:{value:3},uN:{value:3},uGlow:{value:0},uOpen:{value:1}};

/* фасад: за каждым окном настоящая комната (interior mapping) */
function facade(mat,inst){
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,TIME,APT);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   varying vec3 vL;varying vec3 vN;varying vec3 vE;varying vec4 vI;uniform vec3 uCam;`)
  .replace('#include <begin_vertex>',`#include <begin_vertex>
   vN=normal;
   ${inst?`vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vL=position*sc;vI=vec4(sc,instanceMatrix[3].x*.37+instanceMatrix[3].z*.73);
   mat3 R=mat3(instanceMatrix[0].xyz/sc.x,instanceMatrix[1].xyz/sc.y,instanceMatrix[2].xyz/sc.z);
   vE=transpose(R)*(cameraPosition-instanceMatrix[3].xyz);`
   :`vL=position;vI=vec4(${W.toFixed(1)},1.,${D.toFixed(1)},3.);vE=cameraPosition-modelMatrix[3].xyz;`}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vL;varying vec3 vN;varying vec3 vE;varying vec4 vI;
   uniform float uF,uB,uN,uGlow,uOpen,uClock;${NOISE}${SKY}
   vec3 room(vec2 q,vec3 rd,vec2 cs,float id,float lit){
    float dp=4.6;vec3 p=vec3(q,0.);
    vec3 inv=1./(abs(rd)+1e-4);
    float tx=(rd.x>0.?cs.x-p.x:p.x)*inv.x,ty=(rd.y>0.?cs.y-p.y:p.y)*inv.y,tz=dp*inv.z,t=min(tx,min(ty,tz));
    vec3 h=p+rd*t;
    vec3 wall=mix(vec3(.80,.70,.56),mix(vec3(.50,.56,.60),vec3(.72,.46,.34),h11(id*3.1)),h11(id*7.7)*.7);
    vec3 c;
    if(t==ty)c=rd.y>0.?vec3(.95,.9,.82)*(1.+2.8*exp(-9.*dot(h.xz-vec2(cs.x*.5,2.),h.xz-vec2(cs.x*.5,2.)))):vec3(.34,.21,.12);
    else if(t==tz){c=wall;vec2 b=h.xy-vec2(cs.x*(.3+.4*h11(id*5.3)),1.75);c=mix(c,vec3(.15,.2,.24)+.4*h11(id*9.),step(max(abs(b.x)-.55,abs(b.y)-.36),0.));}
    else c=wall*.78;
    c*=.45+.75*exp(-.5*length(h-vec3(cs.x*.5,cs.y*.82,2.)));
    float t2=2.3*inv.z;if(t2<t){vec3 g=p+rd*t2;float x=g.x-cs.x*(.25+.5*h11(id*2.7));
     float so=max(abs(x)-.95,g.y-.62-.12*smoothstep(.7,.95,abs(x)));
     float la=min(max(abs(x-1.25)-.02,g.y-1.4),max(abs(x-1.25)-.17,abs(g.y-1.5)-.14));
     if(so<0.)c=mix(vec3(.10,.12,.15),vec3(.30,.24,.20),h11(id*4.4))*.55;if(la<0.)c=g.y>1.36?vec3(2.6,1.7,.85):vec3(.05);}
    float t3=.25*inv.z;vec3 g=p+rd*t3;float cw=cs.x*(.08+.30*h11(id*6.1)*step(.35,h11(id*8.3)));
    float e=min(g.x,cs.x-g.x);if(e<cw&&t3<t)c=mix(vec3(.72,.62,.50),wall,.3)*(.52+.13*sin(g.x*31.+sin(g.y)*.6)+.05*sin(g.x*77.));
    vec3 tint=mix(vec3(1.,.66,.34),vec3(.95,.86,.74),step(.72,h11(id*1.9)));
    return c*tint*lit;}`)
  .replace('#include <map_fragment>',`#include <map_fragment>
   vec3 an=abs(vN);vec3 roomE=vec3(0.);float isW=0.;
   if(an.y<.5){
    float side=an.z>.5?0.:1.;float wd=side<.5?vI.x:vI.z;
    float u=(side<.5?vL.x*sign(vN.z):-vL.z*sign(vN.x))+wd*.5;float y=vL.y;
    ${inst?`float y0=0.;float nb=max(1.,floor(wd/3.3+.5));vec2 cs=vec2(wd/nb,3.);`:`float y0=${Y0.toFixed(1)};vec2 cs=vec2(${BAY.toFixed(1)},${FL.toFixed(1)});`}
    vec2 g=vec2(u,y-y0)/cs,c=floor(g),f=fract(g);
    float seed=vI.w+c.x*13.1+c.y*71.7+side*31.3+sign(vN.x+vN.z)*7.;
    ${inst?`float k=h11(vI.w);vec4 r=k<.45?vec4(.2,.8,.28,.80):(k<.8?vec4(.1,.9,.22,.84):vec4(.03,.97,.10,.92));`:`vec4 r=vec4(.08,.92,.07,.90);`}
    float dist=length(vE-vL);float px=fwidth(g.x)*1.2,py=fwidth(g.y)*1.2;
    float win=smoothstep(r.x-px,r.x+px,f.x)*smoothstep(r.y+px,r.y-px,f.x)*smoothstep(r.z-py,r.z+py,f.y)*smoothstep(r.w+py,r.w-py,f.y);
    float mul=smoothstep(.012+px,.006,abs(f.x-.5))+smoothstep(.012+px,.006,abs(f.x-r.x))+smoothstep(.012+px,.006,abs(f.x-r.y));
    ${inst?'float apt=0.;':`float apt=(side<.5&&vN.z>0.&&abs(c.y-uF)<.5&&c.x>uB-.5&&c.x<uB+uN-.5)?1.:0.;
    if(y<y0){g=vec2(u/${(BAY).toFixed(1)},y/${Y0.toFixed(1)});c=floor(g);f=fract(g);win=step(.05,f.x)*step(f.x,.95)*step(.04,f.y)*step(f.y,.80);mul=step(abs(f.x-.5),.012);seed=c.x*3.3+side*9.;cs=vec2(${BAY.toFixed(1)},${Y0.toFixed(1)});apt=0.;}
    if(apt>.5&&uOpen>.5&&c.x>2.5&&c.x<4.5&&win>.5)discard;`}
    vec3 brick=diffuseColor.rgb;
    float sp=vn(vec2(u,y)*vec2(1.3,.35))*.10+vn(vec2(u,y)*7.)*.05;brick*=.93+sp;
    ${inst?'brick*=1.-.35*step(.93,f.y);':`brick*=1.-.32*smoothstep(.10,.0,abs(f.y-.97));brick*=.97+.03*step(.02,fract(y/1.03));`}
    win*=1.-min(mul,1.)*step(dist,190.);isW=win;
    float pr=mix(.34,.60,uT);${inst?'':'pr=mix(.36,.55,uT);if(y<y0)pr=2.;'}
    float on=step(h11(seed),pr)*(1.-.12*step(.985,h11(seed+floor(uClock*.4))));
    float lum=on*mix(.55,1.5,h11(seed*1.7));
    lum=mix(lum,2.1,apt*uGlow);if(apt>.5)lum=max(lum,mix(.5,1.2,uGlow));
    vec3 rd=normalize(vL-vE);vec3 rl=side<.5?vec3(rd.x*sign(vN.z),rd.y,-rd.z*sign(vN.z)):vec3(-rd.z*sign(vN.x),rd.y,-rd.x*sign(vN.x));
    float fade=smoothstep(420.,160.,dist);
    vec3 flatc=mix(vec3(1.,.64,.34),vec3(.95,.84,.70),step(.72,h11(seed*1.9)))*.36*lum;
    roomE=fade>.01?mix(flatc,room(f*cs,rl,cs,seed,lum),fade):flatc;
    roomE*=win*1.15;vec3 rr=reflect(rd,vN);rr.y=abs(rr.y)+.02;float fr=.07+.93*pow(1.-max(dot(-rd,vN),0.),4.);roomE+=win*skyCol(rr)*fr*(1.-.6*min(lum,1.));
    diffuseColor.rgb=mix(brick,vec3(.012,.016,.022),win);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.026,.020),clamp(mul,0.,1.)*step(r.z,f.y)*step(f.y,r.w)*step(r.x,f.x)*step(f.x,r.y)*step(dist,190.));
    ${inst?'':`float ed=apt*uGlow*(1.-win);roomE+=vec3(1.,.55,.22)*ed*.35;`}
   }else{diffuseColor.rgb=mix(diffuseColor.rgb*.5,vec3(.62,.70,.82),.75);}`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.07,isW);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(an.y<.5&&isW<.5){vec2 q=vec2(an.z>.5?vL.x:vL.z,vL.y);float ds=length(vE-vL);if(ds<230.){
    vec2 tl=${inst?'vec2(.25,.075)':'vec2(1.133,.517)'};vec2 b=q/tl;b.x+=.5*mod(floor(b.y),2.);vec2 e=abs(fract(b)-.5);
    float h=(1.-smoothstep(.46,.5,max(e.x,e.y)))*${inst?'.006*smoothstep(60.,20.,ds)':'.02'}+vn(q*9.)*.012+vn(q*31.)*.005*smoothstep(70.,20.,ds);
    vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float dt=dot(dpx,r1);
    normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(h)*r1+dFdy(h)*r2)*smoothstep(230.,120.,ds));}}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   totalEmissiveRadiance+=roomE;`);
 };
 mat.customProgramCacheKey=()=>inst?'fi':'fm';return mat;}

function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
function soft(){return canvasTex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.42)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);});}

export function createScene(canvas,opt){
 const low=opt.low;
 const R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!opt.keep});
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(36,1,.3,7000);
 S.fog=new T.FogExp2(0x6f6a92,.00085);

 /* небо */
 const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:TIME,
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform float uClock;${NOISE}${SKY}
  void main(){vec3 n=normalize(d);vec3 c=skyCol(n);
   if(n.y>0.){vec2 q=n.xz/(n.y+.12);float cl=smoothstep(.50,.86,fbm(q*vec2(.9,2.1)+vec2(uClock*.004,3.)))*smoothstep(.02,.2,n.y)*smoothstep(.9,.35,n.y);
    float a=max(dot(n,uSun),0.);c=mix(c,mix(mix(vec3(.95,.55,.42),vec3(1.7,.85,.42),a),vec3(.016,.022,.045),uT),cl*.62);
    vec2 st=floor(n.xz/(n.y+.35)*260.);float s=step(.9965,h21(st));c+=s*smoothstep(.12,.5,n.y)*uT*(.3+.7*h21(st+9.))*(1.-cl)*.9;}
   gl_FragColor=vec4(c,1.);}`});
 const sky=new T.Mesh(new T.SphereGeometry(6000,32,20),skyM);S.add(sky);

 /* окружение для отражений */
 const pm=new T.PMREMGenerator(R);const envS=new T.Scene();const sk2=new T.Mesh(new T.SphereGeometry(50,32,16),skyM);envS.add(sk2);
 const gnd=new T.Mesh(new T.CircleGeometry(60,24).rotateX(-Math.PI/2).translate(0,-3,0),new T.MeshBasicMaterial({color:0x1b1c26}));envS.add(gnd);
 const env=[0,1].map(t=>{TIME.uT.value=t;return pm.fromScene(envS,.02,.1,100).texture;});TIME.uT.value=0;
 const envIn=pm.fromScene(new RoomEnvironment(),.03).texture;

 const hemi=new T.HemisphereLight(0x7d8fd0,0x4a3a44,1.1),sun=new T.DirectionalLight(0xffa251,4.6);sun.position.copy(TIME.uSun.value).multiplyScalar(420);sun.castShadow=true;{const c=sun.shadow.camera;c.left=-190;c.right=190;c.top=150;c.bottom=-150;c.near=60;c.far=900;sun.shadow.mapSize.set(low?2048:4096,low?2048:4096);sun.shadow.bias=-.0007;sun.shadow.normalBias=.16;sun.shadow.radius=2.4;}
 const front=new T.DirectionalLight(0x8fa4e6,.55);front.position.set(-40,60,90);S.add(hemi,sun,sun.target,front);

 /* горы */
 {const nx=low?240:360,nz=low?70:110,g=new T.PlaneGeometry(7600,2300,nx,nz).rotateX(-Math.PI/2);const p=g.attributes.position;
  const hh=(x,y)=>{let s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
  const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return (hh(i,j)*(1-a)+hh(i+1,j)*a)*(1-b)+(hh(i,j+1)*(1-a)+hh(i+1,j+1)*a)*b;};
  const ridge=(x,y)=>{let a=1,s=0,w=1,n=0;for(let o=0;o<6;o++){let r=1-Math.abs(vn(x,y)*2-1);r*=r;s+=r*a*w;w=Math.min(1,r*1.7);n+=a;a*=.5;x=x*2.07+5.3;y=y*2.07+1.7;}return s/n;};
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),f=(1150-z)/2300;
   const big=.92+.14*Math.sin(x*.0016+2.2)+.10*Math.sin(x*.0041+.4);
   p.setY(i,-30+Math.pow(Math.min(1,f*1.3),1.15)*1180*big*(.34+.92*ridge(x*.00135+3,z*.00135+8)));}
  g.computeVertexNormals();
  const m=new T.ShaderMaterial({uniforms:TIME,fog:false,vertexShader:'varying vec3 n,w;void main(){n=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
   fragmentShader:`varying vec3 n,w;${NOISE}${SKY}
   void main(){vec3 N=normalize(n);float det=fbm(w.xz*.02)*.5+fbm(w.xy*.05)*.5;N=normalize(N+(det-.5)*.55);
    float sn=smoothstep(170.,480.,w.y+(det-.5)*420.)*smoothstep(.22,.55,N.y+det*.25);
    vec3 al=mix(mix(vec3(.035,.050,.060),vec3(.13,.12,.14),smoothstep(100.,600.,w.y)),vec3(.80,.86,.97),sn);
    vec3 L=normalize(vec3(uSun.x,.30,.42));float df=max(dot(N,L),0.);
    vec3 su=mix(vec3(2.5,1.18,.58),vec3(.045,.06,.11),uT),am=mix(vec3(.17,.21,.40),vec3(.016,.024,.055),uT);
    vec3 c=al*(su*pow(df,1.3)*smoothstep(-50.,500.,w.y)+am*(.6+.5*N.y));
    float dz=length(w-cameraPosition);vec3 hz=skyCol(normalize(vec3(w.x-cameraPosition.x,90.,w.z-cameraPosition.z)));
    float k=1.-exp(-dz*.00024);k=mix(k,.92,exp(-max(w.y,0.)*.0085));c=mix(c,hz,clamp(k,0.,1.));gl_FragColor=vec4(c,1.);}`});
  const M=new T.Mesh(g,m);M.position.z=-2550;S.add(M);
  /* Кок-Тобе и телебашня */
  const hg=new T.PlaneGeometry(900,520,90,50).rotateX(-Math.PI/2),q=hg.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i)/300,z=q.getZ(i)/190;q.setY(i,-12+Math.exp(-(x*x+z*z)*1.3)*150*(.86+.28*vn(x*4+9,z*4+3)));}hg.computeVertexNormals();
  const H=new T.Mesh(hg,m);H.position.set(-640,0,-1080);S.add(H);
  const tm=new T.MeshStandardMaterial({color:0xb9bcc6,roughness:.6,envMap:env[0]}),parts=[];
  const cy=(a,b,h,y)=>{const c=new T.CylinderGeometry(a,b,h,16);c.translate(0,y+h/2,0);parts.push(c);};cy(3.2,8.5,150,0);cy(7.5,6,7,96);cy(6.5,7.5,5,103);cy(1.6,3,62,150);cy(.5,1.2,50,212);
  const tw=new T.Mesh(mergeGeometries(parts),tm);tw.position.set(-640,128,-1080);S.add(tw);}

 /* земля: кварталы, улицы, свет фонарей */
 const PX=64,PZ=78;
 {const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.9});m.onBeforeCompile=s=>{Object.assign(s.uniforms,TIME);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vW;uniform float uT;${NOISE}`)
   .replace('#include <map_fragment>',`vec2 P=vec2(${PX}.,${PZ}.),q=vW.xz+P*.5;vec2 a=abs(fract(q/P)-.5)*P,e=P*.5-a;
    float rd=max(smoothstep(8.4,7.8,e.x),smoothstep(8.4,7.8,e.y)),wk=max(smoothstep(12.2,11.6,e.x),smoothstep(12.2,11.6,e.y));
    float n=fbm(vW.xz*.09),n2=vn(vW.xz*1.7);
    vec3 snow=vec3(.60,.67,.80)*(.82+.25*n),as=vec3(.040,.042,.052)*(.8+.5*n2);
    vec3 c=mix(snow,vec3(.20,.20,.23)*(.85+.3*n2),wk*.85);c=mix(c,as,rd);
    float mk=(step(e.x,.13)*step(.5,fract(vW.z/7.))+step(e.y,.13)*step(.5,fract(vW.x/7.)))*rd;c=mix(c,vec3(.55),clamp(mk,0.,1.)*.6);
    vec2 pl=vW.xz-vec2(0.,19.);float pz=step(max(abs(pl.x)-24.,abs(pl.y)-10.5),0.);vec2 tl=abs(fract(pl/1.5)-.5);c=mix(c,vec3(.30,.27,.26)*(.8+.35*h21(floor(pl/1.5)))*(1.-.4*step(.475,max(tl.x,tl.y))),pz);
    diffuseColor.rgb=c;
    float lx=(abs(fract(vW.z/26.)-.5))*26.,lz=(abs(fract(vW.x/26.)-.5))*26.;
    float pool=exp(-.030*(pow(e.x-9.5,2.)+lx*lx))+exp(-.030*(pow(e.y-9.5,2.)+lz*lz));
    float shop=pz*exp(-.15*max(vW.z-9.,0.))*1.5*(.7+.5*vn(vec2(vW.x*.5,3.)));
    vec3 roomE=c*vec3(1.,.60,.30)*(pool*1.5+shop)*mix(.7,1.,uT);float wet=rd*.75+pz*.4;`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.92,.28,wet*(.5+.5*n2));').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=roomE;');};
  const g=new T.Mesh(new T.PlaneGeometry(3600,3200).rotateX(-Math.PI/2),m);g.position.y=0;g.receiveShadow=true;S.add(g);}

 /* город */
 const B=[];
 for(let i=-15;i<=15;i++)for(let j=-15;j<=7;j++){if(i===0&&j===0)continue;const cx=i*PX,cz=j*PZ;if(Math.hypot(cx+640,cz+1080)<210)continue;
  if(j>0&&j<3&&Math.abs(i)<3)continue;
  const near=Math.abs(i)<=1&&j>=-1,t=rnd(),n=t<.5?2:1;
  for(let k=0;k<n;k++){let w,d,h;const s=rnd();
   if(s<.45||near){w=15+rnd()*20;d=12+rnd()*3;h=(4+Math.floor(rnd()*3))*3+.8;}else if(s<.85){w=16+rnd()*10;d=14+rnd()*8;h=(8+Math.floor(rnd()*5))*3+.8;}else{w=18+rnd()*5;d=17+rnd()*4;h=(15+Math.floor(rnd()*8))*3+.8;}
   if(j===-1&&Math.abs(i)<2)h=Math.min(h,16);
   B.push([cx+(rnd()-.5)*6,cz+(n===2?(k?17:-17):(rnd()-.5)*14),Math.min(w,38),h,Math.min(d,n===2?22:30)]);}}
 const cols=[0xb3a492,0x9b938e,0xbfb4a5,0x8c8e98,0x9e8478,0x838a96,0xc8c1b7,0x77746f];
 const cm=facade(new T.MeshStandardMaterial({color:0xffffff,roughness:.85,envMap:env[0],envMapIntensity:.7}),true);
 const bg=new T.BoxGeometry(1,1,1).translate(0,.5,0),city=new T.InstancedMesh(bg,cm,B.length);const o=new T.Object3D(),col=new T.Color();
 B.forEach((b,i)=>{o.position.set(b[0],0,b[1]);o.scale.set(b[2],b[3],b[4]);o.rotation.set(0,0,0);o.updateMatrix();city.setMatrixAt(i,o.matrix);city.setColorAt(i,col.set(cols[Math.floor(rnd()*cols.length)]));});city.frustumCulled=false;S.add(city);


 city.castShadow=city.receiveShadow=true;
 /* displacement: сугробы в кварталах, рельеф считает видеокарта */
 {const g=new T.PlaneGeometry(PX-24.6,PZ-24.6,low?26:44,low?32:54).rotateX(-Math.PI/2),m=new T.MeshStandardMaterial({color:0xdfe7f5,roughness:.78});
  const HF=`float hs(vec2 w,vec2 l){vec2 e=vec2(${((PX-24.6)/2).toFixed(2)},${((PZ-24.6)/2).toFixed(2)})-abs(l);float k=smoothstep(0.,2.2,min(e.x,e.y));return k*(.22+.95*pow(fbm(w*.085),1.6)+.16*vn(w*.9)+.05*vn(w*3.1))-.06;}`;
  m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wS;varying vec2 lS;'+NOISE+HF).replace('#include <beginnormal_vertex>',`vec2 w0=position.xz+instanceMatrix[3].xz;float h0=hs(w0,position.xz);vec3 objectNormal=normalize(vec3(h0-hs(w0+vec2(.45,0.),position.xz+vec2(.45,0.)),.45,h0-hs(w0+vec2(0.,.45),position.xz+vec2(0.,.45))));`).replace('#include <begin_vertex>','vec3 transformed=position;transformed.y+=h0;wS=w0;lS=position.xz;');
   q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 wS;varying vec2 lS;'+NOISE).replace('#include <map_fragment>','diffuseColor.rgb*=.86+.2*fbm(wS*.5);').replace('#include <normal_fragment_maps>','normal=normalize(normal+(vec3(vn(wS*7.),vn(wS*7.+9.),vn(wS*7.+21.))-.5)*.16);').replace('#include <emissivemap_fragment>',`vec2 ed=vec2(${(PX/2-9.5).toFixed(1)},${(PZ/2-9.5).toFixed(1)})-abs(lS);vec2 lp=(abs(fract(vec2(wS.y,wS.x)/26.)-.5))*26.;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.60,.30)*(exp(-.030*(ed.x*ed.x+lp.x*lp.x))+exp(-.030*(ed.y*ed.y+lp.y*lp.y)))*1.1;`);};
  const c=[];for(let i=-6;i<=6;i++)for(let j=-7;j<=3;j++)if(i||j)c.push([i*PX,j*PZ]);const I=new T.InstancedMesh(g,m,c.length);c.forEach((a,i)=>{o.position.set(a[0],.05,a[1]);o.scale.set(1,1,1);o.rotation.set(0,0,0);o.updateMatrix();I.setMatrixAt(i,o.matrix);});I.receiveShadow=true;I.frustumCulled=false;S.add(I);}
 /* инстансинг: балконы, кондиционеры, крыши, фонари, машины */
 {const bal=[],ac=[],rf=[];const lim=low?330:520;
  for(const b of B){const[x,z,w,h,d]=b;if(Math.hypot(x,z)>lim||z>230)continue;const nb=Math.max(1,Math.round(w/3.3)),cw=w/nb,fl=Math.floor(h/3);
   if(h<40)for(let c=1;c<nb-1;c+=3)for(let f=1;f<fl;f++)bal.push([x-w/2+(c+.5)*cw,f*3+.45,z+d/2+.55,cw*.92]);
   for(let k=0;k<fl*nb*.16;k++)ac.push([x-w/2+Math.floor(rnd()*nb)*cw+.1,Math.floor(rnd()*fl)*3+2.5,z+d/2+.2]);
   rf.push([x,h,z,w+.5,.55,d+.5,1]);rf.push([x+(rnd()-.5)*w*.4,h+.5,z,5,2.5,3.6,0]);for(let k=0;k<5;k++)rf.push([x+(rnd()-.5)*w*.85,h+.5,z+(rnd()-.5)*d*.7,.9,1.1+rnd(),.9,0]);}
  const mk=(g,m,a,f,cs=true)=>{const I=new T.InstancedMesh(g,m,a.length);a.forEach((v,i)=>{o.rotation.set(0,0,0);f(v);o.updateMatrix();I.setMatrixAt(i,o.matrix);});I.castShadow=cs;I.receiveShadow=true;I.frustumCulled=false;S.add(I);return I;};
  const bm=new T.MeshStandardMaterial({color:0xa79c92,roughness:.85}),gm=new T.MeshStandardMaterial({color:0xd8dade,roughness:.5}),rm=new T.MeshStandardMaterial({color:0x8d8a8c,roughness:.95});
  mk(mergeGeometries([new T.BoxGeometry(1,1.05,.09).translate(0,0,.5),new T.BoxGeometry(1,.14,1.05).translate(0,-.5,0),new T.BoxGeometry(.03,1.05,1).translate(-.485,0,0),new T.BoxGeometry(.03,1.05,1).translate(.485,0,0)]),bm,bal,v=>{o.position.set(v[0],v[1],v[2]);o.scale.set(v[3],1,1);});
  mk(new T.BoxGeometry(.85,.6,.32),gm,ac,v=>{o.position.set(...v);o.scale.set(1,1,1);},false);
  mk(new T.BoxGeometry(1,1,1).translate(0,.5,0),rm,rf.filter(a=>!a[6]),v=>{o.position.set(v[0],v[1],v[2]);o.scale.set(v[3],v[4],v[5]);});
  const rs=new T.MeshStandardMaterial({color:0xe3e9f4,roughness:.9});mk(new T.BoxGeometry(1,1,1).translate(0,.5,0),rs,rf.filter(a=>a[6]),v=>{o.position.set(v[0],v[1]-.05,v[2]);o.scale.set(v[3],v[4],v[5]);});
  const ls=[];for(let i=-7;i<7;i++)for(let k=-22;k<10;k++)ls.push([(i+.5)*PX+(k%2?10.6:-10.6),k*26,k%2?-1:1]);
  mk(mergeGeometries([new T.CylinderGeometry(.06,.11,7.6,7).translate(0,3.8,0),new T.BoxGeometry(1.5,.07,.09).translate(.7,7.6,0),new T.BoxGeometry(.5,.08,.2).translate(1.35,7.56,0)]),new T.MeshStandardMaterial({color:0x2c2f36,roughness:.5,metalness:.6}),ls,v=>{o.position.set(v[0],0,v[1]);o.scale.set(v[2],1,1);});
  /* голые деревья */
  const tp=[],seg=(a,b,r0,r1)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r1,r0,d.length(),4,1,true);g.translate(0,d.length()/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(a.x,a.y,a.z);tp.push(g);};
  const grow=(a,d,L,rr,n)=>{const b=a.clone().addScaledVector(d,L);seg(a,b,rr,rr*.62);if(!n)return;const c=n>2?4:3;for(let i=0;i<c;i++){const q=d.clone().add(V((rnd()-.5)*1.7,.28+rnd()*.35,(rnd()-.5)*1.7)).normalize();grow(a.clone().lerp(b,.55+.45*rnd()),q,L*(.62+rnd()*.16),rr*.58,n-1);}};grow(V(0,0,0),V(.02,1,.01).normalize(),2.7,.15,low?3:4);
  const tr=[];for(let i=0;i<(low?170:420);i++){const st=(Math.floor(rnd()*13)-6)*PX+(rnd()<.5?-1:1)*(PX/2-12.3),z=(rnd()-.7)*760;const m=((z+PZ/2)%PZ+PZ)%PZ;if(m<14||m>PZ-14||(Math.abs(st)<40&&z>-12&&z<130))continue;tr.push([st,z,rnd()*6,.85+rnd()*.6]);}for(const x of[-92,-81,-70,-59,-48,44,55,66,77,88])for(const z of[28.3,50.4])tr.push([x+rnd()*2,z,rnd()*6,.9+rnd()*.5]);
  mk(mergeGeometries(tp),new T.MeshStandardMaterial({color:0x4a3b34,roughness:1}),tr,v=>{o.position.set(v[0],0,v[1]);o.rotation.set(0,v[2],0);o.scale.setScalar(v[3]);});
  /* машины */
  const cg=()=>{const s=new T.Shape();s.moveTo(-2.2,.35);s.lineTo(-2.2,.82);s.quadraticCurveTo(-2.15,.98,-1.7,1.0);s.lineTo(-1.25,1.05);s.quadraticCurveTo(-.7,1.48,-.2,1.5);s.lineTo(.55,1.48);s.quadraticCurveTo(1.0,1.4,1.45,1.03);s.lineTo(2.05,.95);s.quadraticCurveTo(2.25,.9,2.25,.7);s.lineTo(2.22,.35);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:1.5,bevelEnabled:true,bevelSize:.12,bevelThickness:.14,bevelSegments:2,curveSegments:5});g.translate(0,0,-.75);const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=Math.abs(p.getZ(i));const k=y<.42?.12:1;c.fill(k,i*3,i*3+3);}g.setAttribute('color',new T.BufferAttribute(c,3));
   const add=(q,k)=>{q=q.toNonIndexed();const n=q.attributes.position.count;q.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(k),3));return q;};const L=[g];for(const e of[-1,1]){L.push(add(new T.BoxGeometry(1.75,.30,.03).translate(.1,1.22,e*.885),.02));for(const x of[-1.35,1.4])L.push(add(new T.CylinderGeometry(.34,.34,.22,14).rotateX(Math.PI/2).translate(x,.34,e*.80),.03));}
   L.push(add(new T.BoxGeometry(.03,.36,1.35).rotateZ(.62).translate(1.18,1.27,0),.02),add(new T.BoxGeometry(.03,.36,1.35).rotateZ(-.78).translate(-1.02,1.27,0),.02));return mergeGeometries(L);};
  const G=cg(),cmat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.28,metalness:.35,envMap:env[0],envMapIntensity:1.2}),cc=[0xf2f2f0,0x16181c,0x8d9298,0x5d1a1a,0x1f3352,0xc9c5bb,0x3a3d42];
  const pk=[];for(let i=0;i<(low?170:420);i++){const st=(Math.floor(rnd()*11)-5+.5)*PX,z=(rnd()-.72)*640,m=((z+PZ/2)%PZ+PZ)%PZ;if(m<16||m>PZ-16)continue;pk.push([st+(rnd()<.5?-1:1)*6.9,z]);}
  for(let x=-88;x<92;x+=6.2+rnd()*5)if(rnd()<.72&&Math.abs(Math.abs(x)-32)>11)pk.push([x,rnd()<.5?45.6:32.2,1]);for(let x=-150;x<150;x+=7+rnd()*9)if(Math.abs(((x+32)%64+64)%64-0)>12)pk.push([x,-32.2,1]);
  const pm2=mk(G,cmat,pk,v=>{o.position.set(v[0],0,v[1]);o.rotation.set(0,(v[2]?0:Math.PI/2)+(rnd()<.5?Math.PI:0),0);o.scale.setScalar(1);});pk.forEach((_,i)=>pm2.setColorAt(i,col.set(cc[Math.floor(rnd()*cc.length)])));
  S.userData.car=(n)=>{const I=new T.InstancedMesh(G,cmat,n);for(let i=0;i<n;i++)I.setColorAt(i,col.set(cc[Math.floor(rnd()*cc.length)]));I.frustumCulled=false;S.add(I);return I;};}

 /* главный дом */
 const H=Y0+NF*FL;
 const mm=facade(new T.MeshStandardMaterial({color:0xcbb8a2,roughness:.75,envMap:env[0],envMapIntensity:.9}),false);
 const tower=new T.Mesh(new T.BoxGeometry(W,H,D).translate(0,H/2,0),mm);tower.castShadow=tower.receiveShadow=true;S.add(tower);const sm=(g,m,c=true)=>{const q=new T.Mesh(g,m);q.castShadow=c;q.receiveShadow=true;S.add(q);return q;};
 {const st=[],br=[],gl=[],bx=(a,w,h,d,x,y,z)=>a.push(new T.BoxGeometry(w,h,d).translate(x,y,z));
  for(let i=0;i<=NF;i++){const y=Y0+i*FL-.02;for(const e of[-1,1]){bx(st,W+.7,.30,.5,0,y,e*(ZF+.10));bx(st,.5,.30,D,e*(W/2+.10),y,0);}}
  for(let i=0;i<=8;i++)for(const z of[ZF,-ZF])bx(st,.34,H-Y0,.62,-W/2+i*BAY,Y0+(H-Y0)/2,z);
  for(let i=0;i<=5;i++)for(const x of[W/2,-W/2])bx(st,.62,H-Y0,.34,x,Y0+(H-Y0)/2,-ZF+i*BAY);
  bx(st,W+1.2,1.1,D+1.2,0,H+.5,0);bx(st,9,3.6,7,3,H+2.4,-1);
  bx(br,W+3,.34,4.6,0,Y0-.55,ZF+1.7);for(const x of[-11,-4,4,11])bx(br,.28,Y0-.7,.28,x,(Y0-.7)/2,ZF+3.6);
  for(let i=1;i<NF;i++)for(const b of[0,1,6,7]){const x=-W/2+(b+.5)*BAY,y=Y0+i*FL;bx(st,BAY-.36,.16,1.5,x,y+.02,ZF+.95);bx(gl,BAY-.5,1.0,.05,x,y+.62,ZF+1.64);bx(br,BAY-.4,.07,.09,x,y+1.14,ZF+1.64);
   for(const e of[-1,1])bx(br,.06,1.05,.06,x+e*(BAY/2-.24),y+.6,ZF+1.64);}
  const g=mergeGeometries(st);sm(g,new T.MeshStandardMaterial({color:0xd9c9b4,roughness:.7,envMap:env[0],envMapIntensity:.6}));
  sm(mergeGeometries(br),new T.MeshStandardMaterial({color:0x4a3527,roughness:.35,metalness:.75,envMap:env[0],envMapIntensity:1.3}));
  S.add(new T.Mesh(mergeGeometries(gl),new T.MeshStandardMaterial({color:0x9fb4c8,roughness:.05,metalness:.2,transparent:true,opacity:.26,envMap:env[0],envMapIntensity:1.6,depthWrite:false})));
 }

 /* тянь-шаньские ели в снегу */
 {const parts=[];for(let k=0;k<7;k++){const r=1.75*(1-k/7.6),c=new T.ConeGeometry(r,1.7,11,2,true);const p=c.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),dn=p.getY(i)<-.4;p.setX(i,p.getX(i)*(1+(dn?.24*Math.sin(a*5+k*2):0)));p.setZ(i,p.getZ(i)*(1+(dn?.24*Math.cos(a*4+k):0)));if(dn)p.setY(i,p.getY(i)-.28*Math.abs(Math.sin(a*3+k)));}c.translate(0,1.5+k*.95,0);parts.push(c);}
  const g=mergeGeometries(parts);g.computeVertexNormals();const m=new T.MeshStandardMaterial({color:0x16241f,roughness:1,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying float vUp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vUp=normal.y;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vO;varying float vUp;${NOISE}`).replace('#include <map_fragment>',`float nn=vn(vec2(atan(vO.z,vO.x)*7.,vO.y*6.));float yy=fract((vO.y-1.)/.95);diffuseColor.rgb*=.6+nn*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.74,.88),smoothstep(.52,.75,nn*.7+(1.-yy)*.38)*.85);`);};
  const pos=[];for(const x of[-30,-26.5,-22.6,22.8,27,30.5])for(const z of[12,19,27])pos.push([x+rnd()*2,z+rnd()*3]);
  for(let i=0;i<(low?170:320);i++){const a=(Math.floor(rnd()*15)-7)*PX+(rnd()<.5?-1:1)*(PX/2-13.5-rnd()*2),b=(rnd()-.75)*900;if(Math.abs((b+PZ/2)%PZ+(b+PZ/2<0?PZ:0)-0)<13||(Math.abs(a)<20&&b>-20&&b<140))continue;pos.push([a,b]);}
  const I=new T.InstancedMesh(g,m,pos.length);pos.forEach((p,i)=>{const s=.75+rnd()*.7;o.position.set(p[0],0,p[1]);o.scale.set(s,s*(1+rnd()*.35),s);o.rotation.set(0,rnd()*6,0);o.updateMatrix();I.setMatrixAt(i,o.matrix);});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;S.add(I);}

 /* огни: фонари, машины, маяки */
 const spr=soft();
 const pts=(n,size,add=true)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));const p=new T.Points(g,new T.PointsMaterial({size,map:spr,vertexColors:true,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,sizeAttenuation:true}));p.frustumCulled=false;S.add(p);return p;};
 {const L=[];for(let i=-9;i<9;i++)for(let k=-26;k<14;k++)L.push([(i+.5)*PX+(k%2?9.5:-9.5),7.5,k*26]);
  const p=pts(L.length,2.6);L.forEach((l,i)=>{p.geometry.attributes.position.setXYZ(i,...l);p.geometry.attributes.color.setXYZ(i,3.4,2.0,.95);});}
 const cars=[];for(let i=0;i<(low?130:240);i++){const v=rnd()<.62,ln=Math.floor(rnd()*(v?16:14))-(v?8:10),dir=rnd()<.5?1:-1;cars.push({v,c:(ln+.5)*(v?PX:PZ)+dir*(2+Math.floor(rnd()*2)*3.1),dir,s:9+rnd()*8,o:rnd()*1400});}
 const cp=pts(cars.length*2,1.5),CM=S.userData.car(cars.length);
 cars.forEach((c,i)=>{const w=c.v?c.dir>0:rnd()<.5;c.w=(c.dir>0)===w?c.dir:c.dir;if(!c.v)c.w=w?c.dir:-c.dir;for(let k=0;k<2;k++)cp.geometry.attributes.color.setXYZ(i*2+k,...(w?[2.6,2.3,1.9]:[2.4,.16,.07]));});
 const bk=pts(3,16);bk.geometry.attributes.position.setXYZ(0,-640,390,-1080);bk.geometry.attributes.position.setXYZ(1,-640,280,-1080);bk.geometry.attributes.position.setXYZ(2,-640,229,-1080);[0,1,2].forEach(i=>bk.geometry.attributes.color.setXYZ(i,2.2,.12,.08));bk.material.size=22;
 const NS=low?260:520,sn=pts(NS,.11,false);sn.material.opacity=.6;const sp=[];for(let i=0;i<NS;i++){sp.push([(rnd()-.5)*70,rnd()*50,(rnd()-.5)*70,rnd()*6,.5+rnd()*.7]);sn.geometry.attributes.color.setXYZ(i,.9,.93,1);}

 /* квартира */
 const A=new T.Group();S.add(A);const RM=[];
 const bump=(f,rp)=>{const t=canvasTex(512,512,f,false);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rp,rp);return t;};
 const cloth=bump((g,w)=>{g.fillStyle='#808080';g.fillRect(0,0,w,w);for(let y=0;y<w;y+=4)for(let x=0;x<w;x+=4){const u=((x+y)/4)%2;const k=(u?150:92)+rnd()*46|0;g.fillStyle=`rgb(${k},${k},${k})`;g.fillRect(x,y,3.4,3.4);}},5);
 const plast=bump((g,w)=>{g.fillStyle='#808080';g.fillRect(0,0,w,w);for(let i=0;i<5200;i++){const k=rnd()<.5?60:200;g.fillStyle=`rgba(${k},${k},${k},.055)`;g.beginPath();g.ellipse(rnd()*w,rnd()*w,2+rnd()*15,1+rnd()*5,rnd()*3,0,7);g.fill();}},2.2);
 const M=(c,r=.8,x={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:r,envMap:envIn,envMapIntensity:.20,fog:false,...x});RM.push(m);return m;};
 const add=(g,m,x=0,y=0,z=0,cs=1,rs=1)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=!!cs;q.receiveShadow=!!rs;A.add(q);return q;};
 const box=(w,h,d,m,x,y,z,cs=1)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,cs),rb=(w,h,d,r,m,x,y,z)=>add(new RoundedBoxGeometry(w,h,d,4,r),m,x,y,z);
 const Z1=ZF-6.6,RH=2.86,RW=BAY-.07;
 {const wood=canvasTex(1024,1024,(g,w)=>{g.fillStyle='#8a5b38';g.fillRect(0,0,w,w);const L=256,Wd=64;for(let y=-4;y<20;y++)for(let x=-4;x<12;x++)for(const d of[0,1]){g.save();const X=x*Wd*2+(y%2)*0,Y=y*Wd*2;g.translate(X+(d?Wd:0),Y+(d?0:0));g.rotate(d?Math.PI/4:-Math.PI/4);const t=.78+rnd()*.42;g.fillStyle=`rgb(${150*t|0},${99*t|0},${60*t|0})`;g.fillRect(0,0,L*.708,Wd*1.0);for(let k=0;k<9;k++){g.fillStyle=`rgba(50,25,10,${rnd()*.16})`;g.fillRect(0,rnd()*Wd,L,1+rnd()*1.6);}g.strokeStyle='rgba(30,14,6,.6)';g.lineWidth=1.6;g.strokeRect(0,0,L*.708,Wd);g.restore();}});
  wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(2.6,2.6);const grain=canvasTex(1024,1024,(g,w)=>{g.fillStyle='#4a2c1a';g.fillRect(0,0,w,w);for(let i=0;i<900;i++){const y=rnd()*w,a=rnd()*.16;g.strokeStyle=rnd()<.5?`rgba(20,8,3,${a})`:`rgba(150,90,50,${a})`;g.lineWidth=.6+rnd()*2.6;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=64)g.lineTo(x,y+Math.sin(x*.006+i*.03)*9+Math.sin(x*.017+y*.02)*5);g.stroke();}});
  const wall=M(0xe9dccb,.95,{bumpMap:plast,bumpScale:1.1}),acc=M(0x2f4650,.88,{bumpMap:plast,bumpScale:1.6}),white=M(0xf5eee4,.8),bz=M(0x6b4a30,.42,{metalness:.7,envMapIntensity:.35}),dark=M(0x2a211c,.5);
  const fl=add(new T.PlaneGeometry(RW*2,6.6).rotateX(-Math.PI/2),M(0xffffff,.5,{map:wood,bumpMap:wood,bumpScale:1.4,envMapIntensity:.10}),0,.02,Z1+3.3,0);
  add(new T.PlaneGeometry(RW*2,6.6).rotateX(Math.PI/2),white,0,RH,Z1+3.3,0);
  add(new T.PlaneGeometry(RW*2,RH),acc,0,RH/2,Z1,0);
  add(new T.PlaneGeometry(6.6,RH).rotateY(Math.PI/2),wall,-RW,RH/2,Z1+3.3,0);add(new T.PlaneGeometry(6.6,RH).rotateY(-Math.PI/2),wall,RW,RH/2,Z1+3.3,0);
  /* наружная стена изнутри и рамы */
  const zi=ZF-.17,o1=.08*BAY,wy0=.07*FL,wy1=.90*FL;
  for(const b of[-1,0]){const x0=b*BAY;box(o1,RH,.30,wall,x0+o1/2,RH/2,zi,0);box(o1,RH,.30,wall,x0+BAY-o1/2,RH/2,zi,0);
   box(BAY,wy0,.30,white,x0+BAY/2,wy0/2,zi,0);box(BAY,.12,.30,white,x0+BAY/2,RH-.03,zi,0);
   for(const x of[x0+o1+.03,x0+BAY-o1-.03])box(.06,wy1-wy0,.10,bz,x,(wy0+wy1)/2,zi,0);box(BAY-2*o1,.06,.10,bz,x0+BAY/2,wy0+.03,zi,0);box(BAY-2*o1,.06,.10,bz,x0+BAY/2,wy1-.03,zi,0);}
  box(.05,wy1-wy0,.08,bz,-BAY/2,(wy0+wy1)/2,zi,0);
  add(new T.PlaneGeometry(BAY-2*o1,wy1-wy0),new T.MeshStandardMaterial({color:0x223040,roughness:.04,transparent:true,opacity:.14,envMap:env[1],depthWrite:false,side:T.DoubleSide,fog:false}),-BAY/2,(wy0+wy1)/2,zi,0,0);
  /* шторы */
  const cur=(x,w)=>{const g=new T.PlaneGeometry(w,RH-.06,60,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getX(i);p.setZ(i,.07*Math.sin(t*36)+.03*Math.sin(t*61+1));}g.computeVertexNormals();add(g,M(0xcdb697,.95,{side:T.DoubleSide,bumpMap:cloth,bumpScale:1.4}),x,RH/2,zi-.30);};cur(-RW+.34,.62);cur(-.02,.42);cur(RW-.24,.44);
  for(const[w,x,z,ry]of[[RW*2,0,Z1+.02,0],[6.6,-RW+.02,Z1+3.3,1],[6.6,RW-.02,Z1+3.3,1]])box(ry?.03:w,.11,ry?w:.03,white,x,.075,z,0);
  const rug=canvasTex(512,512,(g,w)=>{g.fillStyle='#d8cab6';g.fillRect(0,0,w,w);for(let i=0;i<26000;i++){g.fillStyle=`rgba(${rnd()<.5?'90,70,50':'255,250,240'},.10)`;g.fillRect(rnd()*w,rnd()*w,2,3);}g.strokeStyle='#8f5b45';g.lineWidth=7;g.strokeRect(30,30,w-60,w-60);g.lineWidth=3;g.strokeRect(46,46,w-92,w-92);});
  rb(2.9,.03,3.0,.012,M(0xffffff,1,{map:rug}),.35,.035,5.15);
  const so=M(0x4d5f63,.95,{bumpMap:cloth,bumpScale:2.2}),so2=M(0xc98352,.95,{bumpMap:cloth,bumpScale:2.2}),so3=M(0xe4d6c2,.97,{bumpMap:cloth,bumpScale:2.2});
  rb(.98,.30,2.5,.07,so,-2.72,.30,4.55);rb(.28,.62,2.5,.1,so,-3.1,.62,4.55);rb(.98,.46,.24,.09,so,-2.72,.42,3.24);rb(.98,.46,.24,.09,so,-2.72,.42,5.86);
  rb(.80,.18,1.13,.07,so,-2.60,.52,3.97);rb(.80,.18,1.13,.07,so,-2.60,.52,5.13);
  const pl=(m,z,r)=>{const q=rb(.15,.46,.48,.07,m,-2.83,.80,z);q.rotation.z=.28;q.rotation.x=r;};pl(so2,3.65,.1);pl(so3,5.45,-.08);pl(so3,4.02,-.15);
  const tb=M(0xffffff,.42,{map:grain,envMapIntensity:.09});const TX=.95,TZ=5.12;
  add(new T.CylinderGeometry(.56,.54,.05,64),tb,TX,.445,TZ);add(new T.CylinderGeometry(.07,.19,.40,40),tb,TX,.22,TZ);add(new T.CylinderGeometry(.30,.32,.03,48),bz,TX,.065,TZ);
  /* торшер, люстра */
  const lamp=new T.MeshStandardMaterial({color:0xffe2ba,emissive:0xffb469,emissiveIntensity:1.5,roughness:1,side:T.DoubleSide,fog:false});
  add(new T.CylinderGeometry(.17,.25,.32,40,1,true),lamp,-2.75,1.62,2.72,0,0);add(new T.CylinderGeometry(.012,.012,1.5,10),bz,-2.75,.8,2.72,0);add(new T.CylinderGeometry(.16,.17,.03,32),bz,-2.75,.05,2.72,0);
  for(const[a,y,r]of[[0,2.02,.15],[2.1,2.2,.11],[4.2,1.9,.09]]){const x=TX+Math.cos(a)*.24,z=TZ+Math.sin(a)*.24;add(new T.SphereGeometry(r,32,20),lamp,x,y,z,0,0);add(new T.CylinderGeometry(.005,.005,RH-y,6),dark,x,(RH+y)/2,z,0,0);}
  /* картина, консоль, дверь в светлый коридор */
  const art=canvasTex(512,640,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#22345e');s.addColorStop(.5,'#c98a78');s.addColorStop(.62,'#f0c08a');g.fillStyle=s;g.fillRect(0,0,w,h);[['#8e9cc4',.50,90],['#5c6c9a',.60,70],['#33456b',.71,55],['#172440',.82,40]].forEach(([c,y,a],k)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4)g.lineTo(x,h*y-Math.abs(Math.sin(x*.012*(k+1)+k*2))*a-Math.abs(Math.sin(x*.041+k))*a*.3);g.lineTo(w,h);g.fill();});});
  box(1.12,1.40,.04,bz,-.95,1.62,Z1+.03,0);add(new T.PlaneGeometry(1.04,1.32),M(0xffffff,.8,{map:art}),-.95,1.62,Z1+.055,0);
  rb(1.9,.46,.40,.02,dark,-.95,.42,Z1+.24);box(1.94,.03,.44,bz,-.95,.665,Z1+.24);
  add(new T.CylinderGeometry(.07,.10,.30,32),so2,-1.6,.83,Z1+.24);
  box(1.06,2.2,.03,new T.MeshStandardMaterial({color:0xffe0b0,emissive:0xffb870,emissiveIntensity:.42,fog:false}),1.75,1.1,Z1+.01,0);for(const x of[1.18,2.32])box(.08,2.26,.09,white,x,1.13,Z1+.04,0);box(1.22,.08,.09,white,1.75,2.26,Z1+.04,0);
  /* кресло */
  const ar=M(0xb87449,.93,{bumpMap:cloth,bumpScale:2.2});const g=new T.Group();const am=(w,h,d,r,x,y,z)=>{const q=new T.Mesh(new RoundedBoxGeometry(w,h,d,4,r),ar);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;g.add(q);};am(.78,.22,.74,.08,0,.38,0);am(.78,.62,.2,.09,0,.66,-.32);am(.16,.34,.7,.07,-.38,.52,0);am(.16,.34,.7,.07,.38,.52,0);g.position.set(2.65,0,3.6);g.rotation.y=-.75;A.add(g);
  /* растение */
  add(new T.CylinderGeometry(.19,.14,.36,32),white,-2.75,.2,6.95);const lf=M(0x31523f,.7,{side:T.DoubleSide});for(let i=0;i<22;i++){const L=new T.PlaneGeometry(.13,.85,2,8),p=L.attributes.position;for(let k=0;k<p.count;k++){const y=(p.getY(k)+.425)/.85;p.setX(k,p.getX(k)*Math.sin(Math.min(1,y*1.05+.06)*Math.PI));p.setZ(k,-y*y*.42);p.setY(k,y*.85);}L.computeVertexNormals();const q=add(L,lf,-2.75,.36,6.95);q.rotation.set(-.1-rnd()*.35,i*2.4,0,'YXZ');q.scale.setScalar(.75+rnd()*.6);}
  /* договор, ручка */
  const doc=canvasTex(512,724,(g,w,h)=>{g.fillStyle='#fbf8f2';g.fillRect(0,0,w,h);g.fillStyle='#232a3a';g.font='700 34px C,Commissioner,sans-serif';g.textAlign='center';g.fillText(opt.doc||'ДОГОВОР',w/2,86);g.fillStyle='#9aa0ad';for(let i=0;i<21;i++)g.fillRect(58,136+i*20,(w-116)*(i%5===4?.55:.92+.08*rnd()),4);g.strokeStyle='#232a3a';g.lineWidth=2;g.beginPath();g.moveTo(58,640);g.lineTo(220,640);g.moveTo(300,640);g.lineTo(454,640);g.stroke();g.strokeStyle='#27408f';g.lineWidth=4;g.beginPath();g.moveTo(74,628);g.bezierCurveTo(100,560,120,660,140,606);g.bezierCurveTo(156,580,160,650,206,612);g.stroke();});
  const pa=add(new T.PlaneGeometry(.297*.95,.42*.95).rotateX(-Math.PI/2),M(0xcfcac2,.9,{map:doc}),TX-.17,.4725,TZ+.03);pa.rotation.y=2.62;
  const pen=add(new T.CylinderGeometry(.0055,.0055,.14,16).rotateZ(Math.PI/2),dark,TX-.23,.480,TZ-.13);pen.rotation.y=.5;
  /* ключи */
  const K=new T.Group();K.position.set(TX+.10,.474,TZ-.17);A.add(K);
  const me=M(0x9aa1aa,.36,{metalness:1,envMapIntensity:.55}),go=M(0xb98545,.34,{metalness:1,envMapIntensity:.6});
  const key=(m,a,tilt,len)=>{const s=new T.Shape();const c=.016;s.absarc(0,0,c,0,Math.PI*2);const hole=new T.Path();hole.absarc(0,.005,.0062,0,Math.PI*2);s.holes.push(hole);const ex={depth:.0026,bevelEnabled:true,bevelSize:.0006,bevelThickness:.0006,bevelSegments:3,curveSegments:40};
   const b=new T.Shape();b.moveTo(-.0044,-.013);b.lineTo(.0044,-.013);b.lineTo(.0044,-len);b.lineTo(.001,-len-.004);const tn=[.0,.0026,.0008,.0034,.001,.0024,.0004];tn.forEach((d,i)=>{const y=-len+i*(len-.026)/7;b.lineTo(-.0046+d,y);b.lineTo(-.0046+d*.4,y+(len-.026)/14);});b.closePath();
   const q=new T.Mesh(mergeGeometries([new T.ExtrudeGeometry(s,ex),new T.ExtrudeGeometry(b,ex)]),m);const h=new T.Group();q.rotation.x=-Math.PI/2;q.position.z=.012;h.add(q);h.rotation.set(tilt,a,0,'YXZ');q.castShadow=true;return h;};
  const k1=key(me,.55,-.03,.062);k1.position.set(.026,.004,.008);const k2=key(go,1.25,.05,.056);k2.position.set(.026,.008,.002);K.add(k1,k2);
  const ring=new T.Mesh(new T.TorusGeometry(.021,.0013,12,64),me);ring.rotation.x=-Math.PI/2+.12;ring.position.set(.005,.0045,-.002);ring.castShadow=true;K.add(ring);
  const tag=canvasTex(1024,400,(g,w,h)=>{g.fillStyle='#8a4a2c';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()<.5?'40,15,5':'230,150,100'},.08)`;g.fillRect(rnd()*w,rnd()*h,3,3);}g.strokeStyle='rgba(255,215,170,.75)';g.lineWidth=4;g.setLineDash([16,11]);g.strokeRect(26,26,w-52,h-52);g.fillStyle='#ffe6c6';g.textAlign='center';g.textBaseline='middle';let f=150;const n=opt.name||'';let ln=[n];if(n.length>13&&n.includes(' ')){const q=n.split(' ');let b=1,m=99;for(let i=1;i<q.length;i++){const d=Math.abs(q.slice(0,i).join(' ').length-q.slice(i).join(' ').length);if(d<m){m=d;b=i;}}ln=[q.slice(0,b).join(' '),q.slice(b).join(' ')];}do{f-=4;g.font=`700 ${f}px C,Commissioner,sans-serif`;}while((Math.max(...ln.map(x=>g.measureText(x).width))>w-240||f*ln.length*1.08>h-110)&&f>34);ln.forEach((x,i)=>g.fillText(x,w/2+36,h/2+4+(i-(ln.length-1)/2)*f*1.06));g.fillStyle='#e8bb7a';g.beginPath();g.arc(74,h/2,30,0,7);g.fill();g.fillStyle='#231009';g.beginPath();g.arc(74,h/2,17,0,7);g.fill();});
  const le=M(0x7b4026,.6),tg=new T.Mesh(new RoundedBoxGeometry(.125,.0045,.049,3,.002),le);const tp=new T.Mesh(new T.PlaneGeometry(.122,.0465).rotateX(-Math.PI/2),M(0xffffff,.55,{map:tag}));tp.position.y=.00235;tp.receiveShadow=true;tg.add(tp);tg.castShadow=true;tg.position.set(-.069,.0035,.030);tg.rotation.set(0,Math.PI+.42,0);K.add(tg);
  K.rotation.y=-.12;S.userData.K=K;
  const spot=new T.SpotLight(0xffc88e,9,9,1.12,.8,1.5);spot.position.set(TX-.35,RH-.12,TZ+.35);spot.target.position.set(TX-.3,0,TZ-.45);spot.castShadow=true;spot.shadow.mapSize.set(low?1024:2048,low?1024:2048);spot.shadow.radius=5;spot.shadow.bias=-.0004;spot.shadow.camera.near=.3;spot.shadow.camera.far=5;A.add(spot,spot.target);
  const p1=new T.PointLight(0xffa055,2.6,8,1.7);p1.position.set(-2.6,1.7,2.9);const p2=new T.PointLight(0xffc890,1.5,7.5,1.6);p2.position.set(1.2,2.2,4);const p3=new T.PointLight(0xffb56e,1.0,3.2,1.6);p3.position.set(1.75,1.4,Z1+.6);A.add(p1,p2,p3);S.userData.L=[spot,p1,p2,p3];
 }

 /* постобработка */
 let comp,bloom;const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:low?2:4});
 comp=new EffectComposer(R,rt);comp.addPass(new RenderPass(S,C));bloom=new UnrealBloomPass(new T.Vector2(4,4),.42,.62,.95);comp.addPass(bloom);
 const dof=new ShaderPass({uniforms:{tDiffuse:{value:null},uA:{value:0},uY:{value:.6},uR:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uA,uY,uR;
  void main(){float k=smoothstep(uY,uY+.16,u.y)+.22*smoothstep(.16,.0,u.y);float r=k*uA*.030;vec3 c=texture2D(tDiffuse,u).rgb;float w=1.,j=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(r>.0006){for(int i=0;i<40;i++){float f=float(i)+.5,a=f*2.39996+j,q=sqrt(f/40.)*r;vec3 s=texture2D(tDiffuse,clamp(u+vec2(cos(a)/uR,sin(a))*q,0.,1.)).rgb;float g=1.+5.*smoothstep(.35,1.4,max(s.r,s.g));c+=s*g;w+=g;}}
   gl_FragColor=vec4(c/w,1.);}`});dof.enabled=false;comp.addPass(dof);comp.addPass(new OutputPass());
 const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},uK:{value:0},uS:{value:0}},vertexShader:dof.material.vertexShader,fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uK,uS;
  void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);
   c+=mix(vec3(-.010,.004,.022),vec3(.026,.008,-.020),smoothstep(.12,.72,l))*(1.-.4*uK);c=mix(c,c*c*(3.-2.*c),.30);
   vec2 v=u-.5;c*=1.-dot(v,v)*.42;c+=(fract(sin(dot(gl_FragCoord.xy+uS,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;gl_FragColor=vec4(c,1.);}`});comp.addPass(grade);

 let floor=9,yF=0,wantF=9,wh=[1,1],dpr=1,pt=false;
 const setY=f=>{yF=Y0+(f-1)*FL;A.position.y=yF+.02;};setY(9);
 /* путь камеры: улица, дом, окно, комната, ключи */
 const pose=()=>{const y=yF,P=pt;return[
  {p:P?V(42,13,134):V(50,13,98),l:P?V(0,34,0):V(2,31,0),s:P?[0,-.125]:[-.20,-.01],f:P?44:38,t:0},
  {p:P?V(26,30,104):V(33,32,82),l:V(0,27.5,0),s:P?[0,.235]:[-.21,0],f:P?44:38,t:.42},
  {p:V(9,y+3.2,P?44:36),l:V(.9,y+1.5,8),s:P?[0,.05]:[-.14,0],f:P?42:38,t:.72},
  {p:V(1.95,y+1.62,P?12.4:11.2),l:V(.2,y+1.25,3.5),s:P?[0,.08]:[-.10,0],f:P?56:46,t:.95},
  {p:V(2.35,y+1.60,6.7),l:V(-1.7,y+.95,3.3),s:P?[0,.10]:[-.12,0],f:P?64:50,t:1},
  {p:V(.1,y+1.35,3.25),l:V(1.1,y+.95,8.2),s:P?[0,.10]:[-.12,0],f:P?62:50,t:1},
  {p:P?V(1.03,y+.72,4.42):V(1.0,y+.60,4.64),l:P?V(1.035,y+.51,4.97):V(1.0,y+.525,4.97),s:P?[0,.13]:[-.225,.03],f:P?46:41,t:1}];};
 let KP=pose(),cur=0,tgt=0,visible=true,run=true,last=0,slow=0,frames=0;
 const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
 const v=V(),l=V(),tmp=V();
 function cam(s){const i=Math.max(0,Math.min(KP.length-2,Math.floor(s))),t=Math.min(1,s-i),k=j=>KP[Math.max(0,Math.min(KP.length-1,j))];
  const e=t,m=e*e*(3-2*e);for(const a of['x','y','z']){v[a]=cr(k(i-1).p[a],k(i).p[a],k(i+1).p[a],k(i+2).p[a],m);l[a]=cr(k(i-1).l[a],k(i).l[a],k(i+1).l[a],k(i+2).l[a],m);}
  if(i===3){/* ровно через проём */const q=1-m;v.x=T.MathUtils.lerp(1.72,KP[4].p.x,T.MathUtils.smoothstep(m,.42,1));if(m<.42)v.x=T.MathUtils.lerp(KP[3].p.x,1.72,m/.42);}
  const L=(a,b)=>a+(b-a)*m;return{f:L(k(i).f,k(i+1).f),t:L(k(i).t,k(i+1).t),sx:L(k(i).s[0],k(i+1).s[0]),sy:L(k(i).s[1],k(i+1).s[1])};}
 const mouse=[0,0,0,0];
 function step(dt,now){
  TIME.uClock.value=now;cur+=(tgt-cur)*(1-Math.exp(-dt*5.5));if(Math.abs(tgt-cur)<.0004)cur=tgt;
  if(Math.abs(wantF-floor)>.002){floor+=(wantF-floor)*(1-Math.exp(-dt*7));if(Math.abs(wantF-floor)<=.002)floor=wantF;}
  const near=cur>1.4;setY(near?wantF:Math.round(floor));APT.uF.value=(near?wantF:Math.round(floor))-1;if(near||!KP.y||KP.y!==yF){KP=pose();KP.y=yF;}
  const q=cam(cur);mouse[2]+=(mouse[0]-mouse[2])*.05;mouse[3]+=(mouse[1]-mouse[3])*.05;
  const dd=v.distanceTo(l),br=opt.still?0:1;C.position.copy(v);C.position.x+=(mouse[2]*.05+Math.sin(now*.23)*.012*br)*dd*.35;C.position.y+=(-mouse[3]*.025+Math.sin(now*.31)*.006*br)*dd*.3;if(C.position.y<1.2&&cur<1.5)C.position.y=1.2;
  C.fov=q.f;C.near=cur>2.6?.03:.5;C.far=cur>2.6?6500:7000;C.setViewOffset(wh[0],wh[1],q.sx*wh[0],q.sy*wh[1],wh[0],wh[1]);C.lookAt(l);C.updateProjectionMatrix();
  sky.position.copy(C.position);TIME.uT.value=q.t;
  const n=q.t;hemi.intensity=T.MathUtils.lerp(.95,.20,n);sun.intensity=5.2*Math.pow(Math.max(0,1-n*1.38),1.4);sun.castShadow=sun.intensity>.02;front.intensity=T.MathUtils.lerp(.25,.10,n);
  S.fog.color.setRGB(T.MathUtils.lerp(.52,.030,n),T.MathUtils.lerp(.33,.034,n),T.MathUtils.lerp(.31,.062,n));S.fog.density=T.MathUtils.lerp(.00125,.0013,n);
  const ei=T.MathUtils.lerp(.8,.25,n);cm.envMapIntensity=ei;mm.envMapIntensity=ei*1.2;
  APT.uGlow.value+=((cur>.35?1:.55+.45*Math.sin(now*1.6))-APT.uGlow.value)*Math.min(1,dt*4);
  bloom.strength=T.MathUtils.lerp(.46,.15,T.MathUtils.smoothstep(cur,2.5,3.6));R.toneMappingExposure=T.MathUtils.lerp(1.12,T.MathUtils.lerp(1.3,1.02,T.MathUtils.smoothstep(cur,2.6,3.6)),n);
  grade.uniforms.uK.value=n;grade.uniforms.uS.value=(now*61)%97;const da=T.MathUtils.smoothstep(cur,5.05,5.9);dof.enabled=da>.01;dof.uniforms.uA.value=da;dof.uniforms.uY.value=pt?.73:.60;dof.uniforms.uR.value=wh[0]/wh[1];
  if(cur<3.6||cur>4.2){const p=cp.geometry.attributes.position;cars.forEach((c,i)=>{const a=((c.o+now*c.s)%1400)*c.dir-700*c.dir-250;for(let k=0;k<2;k++){const w=(k?.62:-.62);c.v?p.setXYZ(i*2+k,c.c+w,.74,a+(c.dir>0?2.5:2.5)):p.setXYZ(i*2+k,a+250+2.5*c.w,.74,c.c+w);}if(c.v){o.position.set(c.c,0,a);o.rotation.set(0,c.dir>0?-Math.PI/2:Math.PI/2,0);}else{o.position.set(a+250,0,c.c);o.rotation.set(0,c.dir>0?0:Math.PI,0);}o.scale.setScalar(1);o.updateMatrix();CM.setMatrixAt(i,o.matrix);});p.needsUpdate=true;CM.instanceMatrix.needsUpdate=true;}
  sn.visible=cur<3.3;if(sn.visible){const p=sn.geometry.attributes.position;for(let i=0;i<NS;i++){const f=sp[i];p.setXYZ(i,C.position.x+((f[0]+Math.sin(now*.5+f[3])*1.5+7000-C.position.x)%70)-35,C.position.y+((f[1]-now*f[4]*1.6-C.position.y)%50+50)%50-25,C.position.z+((f[2]+7000-C.position.z)%70)-35);}p.needsUpdate=true;}
  CM.visible=cur<3.6||cur>4.2;bk.material.opacity=.5+.5*Math.sin(now*2.2);A.visible=C.position.distanceTo(tmp.set(0,yF,6))<170;
 }
 let sh=0,sq=9;
 function render(){const q=Math.round(sun.intensity*4);if(sh!==yF||(sq!==q&&(q===0||sq===9))){sh=yF;sq=q;R.shadowMap.needsUpdate=true;}comp.render();}
 R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
 function size(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;wh=[w,h];pt=w/h<.9;C.aspect=w/h;R.setPixelRatio(dpr);R.setSize(w,h,false);comp.setPixelRatio(dpr);comp.setSize(w,h);bloom.setSize(w*dpr*.5,h*dpr*.5);KP=pose();KP.y=yF;}
 dpr=opt.dpr||Math.min(devicePixelRatio||1,low?1.6:1.75);size();
 function loop(ms){if(!run)return;requestAnimationFrame(loop);if(!visible){last=ms;return;}const raw=(ms-last)/1000;last=ms;const dt=Math.min(.05,raw);
  if(opt.still&&Math.abs(tgt-cur)<.001&&Math.abs(wantF-floor)<.01&&frames>3)return;
  step(dt,ms/1000);render();frames++;if(frames===2)opt.ready&&opt.ready();
  if(frames>20&&raw<.4){slow=slow*.94+raw*.06;if(slow>.030&&dpr>.8&&frames%25===0){dpr=Math.max(.8,dpr*.84);size();slow=.016;}}
  opt.tick&&opt.tick(cur);}
 const pr=V();
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;opt.lost&&opt.lost();});
 return{info:()=>({...R.info.render,prog:R.info.programs.length}),start(){requestAnimationFrame(loop);},to(s){tgt=Math.max(0,Math.min(6,s));},jump(s){tgt=cur=s;},floor(f){wantF=f;},rooms(n){const m={1:[3,2],2:[3,3],3:[2,4],4:[1,5]}[n];APT.uB.value=m[0];APT.uN.value=m[1];},
  show(b){visible=b;},size,mouse(x,y){mouse[0]=x;mouse[1]=y;},
  proj(x,y,z){const q=V(x,y,z).project(C);return[(q.x*.5+.5)*1000,(-q.y*.5+.5)*1000];},label(){pr.set(-W/2+(APT.uB.value+APT.uN.value/2)*BAY,yF+FL*.5,ZF+.5).project(C);return[(pr.x*.5+.5)*wh[0],(-pr.y*.5+.5)*wh[1],pr.z<1];},
  view(p,q,f,t){cur=tgt=1.7;step(.016,3);S.fog.density=.0004;TIME.uT.value=t;C.clearViewOffset();C.position.set(...p);C.lookAt(...q);C.fov=f;C.updateProjectionMatrix();sky.position.copy(C.position);sn.visible=false;comp.render();},
  shot(s,t=3){tgt=cur=s;floor=wantF;frames=9;step(.016,t);APT.uGlow.value=1;for(let i=0;i<2;i++){step(.016,t);render();}}};
}
