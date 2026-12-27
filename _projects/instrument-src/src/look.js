// Свет, материалы и тени: общая часть живой сцены
import * as T from 'three';
export const hex=h=>new T.Color(h);
const PI2='6.28318530718';
// мягкая тень с расширением полутени (чем дальше предмет от стены, тем мягче край)
export function patchShadows(nb,np){
  const c=T.ShaderChunk.shadowmap_pars_fragment,g=c.lastIndexOf('float getShadow( sampler2D shadowMap,'),a=c.lastIndexOf('#else',g),b=c.indexOf('#endif',c.indexOf('mix( 1.0, shadow, shadowIntensity )',g));
  T.ShaderChunk.shadowmap_pars_fragment=c.slice(0,a)+`#else
  float kIgn(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  vec2 kVd(int i,float n,float ph){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996323+ph;return vec2(cos(t),sin(t))*r;}
  float getShadow(sampler2D sm,vec2 sz,float si,float sb,float sr,vec4 sc){
    sc.xyz/=sc.w;sc.z+=sb;if(sc.x<0.||sc.x>1.||sc.y<0.||sc.y>1.||sc.z>1.)return 1.;
    float ph=kIgn(gl_FragCoord.xy)*${PI2},R=clamp(sc.z*sr*.55,2./sz.x,.09),b=0.,n=0.;
    for(int i=0;i<${nb};i++){float d=textureLod(sm,sc.xy+kVd(i,${nb}.,ph)*R,0.).r;if(d<sc.z-.0012){b+=d;n+=1.;}}
    if(n<.5)return 1.;b/=n;float pr=clamp((sc.z-b)*sr,1.1/sz.x,.09),s=0.,bi=.0009+pr*.02;
    for(int i=0;i<${np};i++){s+=step(sc.z-bi,textureLod(sm,sc.xy+kVd(i,${np}.,ph)*pr,0.).r);}
    return mix(1.,s/${np}.,si);}
  `+c.slice(b);
}
export function patchTone(pw=1.26,sat=1.2){const k='tonemapping_pars_fragment',c=T.ShaderChunk[k],m='color = agxDefaultContrastApprox( color );';
  T.ShaderChunk[k]=c.replace(m,m+`{color=pow(max(color,vec3(0.)),vec3(${pw}));float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),l+${sat}*(color-l));}`)}
// у ключевого света есть пятно: к краям стены он гаснет
export function patchLight(){const k='lights_fragment_begin',c=T.ShaderChunk[k],m='getDirectionalLightInfo( directionalLight, directLight );';
  T.ShaderChunk[k]=c.replace(m,m+`
#ifdef KFALL
#if UNROLLED_LOOP_INDEX == 0
{vec2 q=(vWP.xy-kF.xy)/kF.zw;directLight.color*=mix(kF2.x,1.,exp(-dot(q,q)));}
#endif
#endif
#ifdef WSH
#if UNROLLED_LOOP_INDEX == 0
directLight.color*=psS(WSH);
#elif defined(WSF)
directLight.color*=mix(.12,.75,psS(WSH));
#endif
#endif
`)}
// тень на стене и на полу: считается в отдельную небольшую карту и сглаживается 4×4, поэтому мягкая и без ряби
export const PSG='uniform sampler2D psT;uniform vec4 psR;uniform vec2 psE;float psS(vec2 p){vec2 u=(p-psR.xy)/psR.zw,e=psE*2.;return .25*texture2D(psT,u).r+.125*(texture2D(psT,u+vec2(e.x,0.)).r+texture2D(psT,u-vec2(e.x,0.)).r+texture2D(psT,u+vec2(0.,e.y)).r+texture2D(psT,u-vec2(0.,e.y)).r)+.0625*(texture2D(psT,u+e).r+texture2D(psT,u-e).r+texture2D(psT,u+vec2(e.x,-e.y)).r+texture2D(psT,u+vec2(-e.x,e.y)).r);}';
export function planeShadow(r,key,pos,nb,np){
  const t=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),U={psT:{value:t.texture},psR:{value:new T.Vector4(0,0,1,1)},psE:{value:new T.Vector2()}},u={sm:{value:null},mx:{value:new T.Matrix4()},psR:U.psR,sr:{value:1},px:{value:.001},lv:{value:0}};
  const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D sm;uniform mat4 mx;uniform vec4 psR;uniform float sr,px,lv;
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  vec2 vd(int i,float n,float ph){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996323+ph;return vec2(cos(t),sin(t))*r;}
  void main(){vec2 w=psR.xy+u*psR.zw;vec4 c=mx*vec4(${pos},1.);c.xyz/=c.w;gl_FragColor=vec4(1.);if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return;
    float ph=ign(gl_FragCoord.xy)*${PI2},R=clamp(c.z*sr*.55,2.*px,.09),b=0.,n=0.;
    for(int i=0;i<${nb};i++){float d=textureLod(sm,c.xy+vd(i,${nb}.,ph)*R,0.).r;if(d<c.z-.0006){b+=d;n+=1.;}}
    if(n<.5)return;b/=n;float pr=clamp((c.z-b)*sr,1.2*px,.09),s=0.;
    for(int i=0;i<${np};i++)s+=step(c.z-.0006,textureLod(sm,c.xy+vd(i,${np}.,ph)*pr,0.).r);
    gl_FragColor=vec4(vec3(s/${np}.),1.);}`});
  const s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1);s.add(new T.Mesh(new T.PlaneGeometry(2,2),m));
  return{U,size(w,h){t.setSize(w,h);U.psE.value.set(1/w,1/h)},level(v){u.lv.value=v},
    draw(){const h=key.shadow;if(!h.map)return;u.sm.value=h.map.depthTexture||h.map.texture;u.mx.value.copy(h.matrix);u.sr.value=h.radius;u.px.value=1/h.mapSize.x;const o=r.getRenderTarget(),a=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setRenderTarget(t);r.render(s,c);r.setRenderTarget(o);r.shadowMap.autoUpdate=a}}}
// студийное окружение для отражений: тёмный цех, софтбоксы, светлый пол
export function studio(r,o={}){
  const s=new T.Scene(),add=(c,i,w,h,p,l)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:hex(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(...(l||[0,0,0]));s.add(m)};
  const g=new T.Mesh(new T.SphereGeometry(20,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float h=v.y*.5+.5;vec3 c=mix(vec3(.16,.165,.17),vec3(.10,.115,.13),smoothstep(.2,.6,h));c=mix(c,vec3(.30,.32,.35),smoothstep(.62,1.,h));gl_FragColor=vec4(c,1.);}'}));s.add(g);
  add('#fff3e2',7.5,5.2,3.4,[-6,6,7]);add('#e8f0ff',3.2,1.3,8,[8,1,2.5]);add('#ffffff',2.6,1.2,7,[-8.5,-.5,-1]);add('#dfe9ff',1.3,8,1.6,[1,-7,5]);add('#ffffff',1.5,7,.7,[2,8.5,-1]);
  const p=new T.PMREMGenerator(r),t=p.fromScene(s,.012,.1,60).texture;p.dispose();return t}
// шумы для шероховатости пластика и литья, считаются на видеокарте один раз
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,n),b=mod(i+1.,n);return mix(mix(h2(a),h2(vec2(b.x,a.y)),f.x),mix(h2(vec2(a.x,b.y)),h2(b),f.x),f.y);}
float fb(vec2 u,float n,int o){float s=0.,a=.5;for(int i=0;i<o;i++){s+=a*vn(u*n+float(i)*17.,n);n*=2.;a*=.55;}return s;}`;
function bake(r,size,frag,type){const t=new T.WebGLRenderTarget(size,size,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,type:type||T.UnsignedByteType,depthBuffer:false,anisotropy:Math.min(8,r.capabilities.getMaxAnisotropy())});
  const s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+NOISE+frag}));s.add(m);const o=r.getRenderTarget();r.setRenderTarget(t);r.render(s,c);r.setRenderTarget(o);m.geometry.dispose();m.material.dispose();return t.texture}
export function concrete(r,size=1024){return bake(r,size,`
  float por(vec2 u,float n,float k){vec2 p=u*n,i=floor(p);float d=1.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y),m=mod(c,n);float r=h2(m+7.);if(r>k)continue;vec2 o=vec2(h2(m+1.),h2(m+3.));float q=.03+.13*pow(h2(m+5.),4.);d=min(d,length((p-c-o)*vec2(1.,1.+.6*h2(m+9.)))/q);}return 1.-smoothstep(.45,1.1,d);}
  float P(vec2 u){return max(max(por(u,11.,.20),por(u+.37,29.,.13)*.85),por(u+.71,72.,.10)*.6);}
  float H(vec2 u){return fb(u,5.,5)*.55+fb(u+.31,42.,4)*.17+fb(u+.13,190.,2)*.035-P(u)*.30;}
  void main(){float e=1./${size}.;float h=H(u);vec2 n=vec2(h-H(u+vec2(e,0.)),h-H(u+vec2(0.,e)))*${(size/1024*13).toFixed(1)};float al=.5+(fb(u+.5,4.,6)-.5)*.62+(fb(u+.2,70.,3)-.5)*.20;gl_FragColor=vec4(n*.5+.5,clamp(al,0.,1.),1.-P(u));}`)}
export function grain(r,size=512){return bake(r,size,`void main(){float e=1./${size}.;
  float a=fb(u,64.,3),ax=fb(u+vec2(e,0.),64.,3),ay=fb(u+vec2(0.,e),64.,3);float b=fb(u,12.,4);gl_FragColor=vec4((a-ax)*4.+.5,(a-ay)*4.+.5,b,fb(u+.4,5.,4));}`)}
// свойства материалов: цвет, металл, блеск, рельеф (сила, мм на повтор), потёртость
export const MAT={shell:['#c6c9c5',0,.44,.35,26],accent:['#0d3aa2',0,.40,.28,26],plast2:['#22252a',0,.50,.5,24],rubber:['#15171a',0,.78,.7,18],alu:['#b3b6b7',1,.42,1.1,30],alu2:['#a2a5a7',1,.46,1.3,34],steel:['#b0b3b6',1,.27,.12,40],chrome:['#cfd2d5',1,.13,0,40],dark:['#30343a',1,.40,.3,30],copper:['#c4683a',1,.32,.2,20],brass:['#c39a4c',1,.32,.15,20],lam:['#74777a',1,.42,.1,20],carbon:['#1d1d1f',.2,.6,.4,14],nylon:['#d9d6cb',0,.46,.3,20],cable:['#141518',0,.62,.3,16],
  zinc:['#9da3a6',1,.40,.7,70],paint:['#0d3aa2',0,.36,.3,30],white:['#dfe1de',0,.42,.2,30],glass:['#0b0f13',0,.06,0,30],red:['#b0241d',0,.42,.2,30],green:['#1f7a45',0,.42,.2,30],stone2:['#3a3b3d',0,.86,1.6,16],label:['#0d3aa2',0,.5,.2,30],iron:['#4a4d50',.9,.58,1.6,34],hose:['#26292d',0,.56,.2,20],ply:['#a9835a',0,.55,.5,60],tyre:['#191b1d',0,.88,.9,26],led:['#ff3b2f',0,.4,0,30,2.4],hot:['#ff5a14',0,.5,0,30,3.2],laser:['#3bff7a',0,.3,0,30,4]};
export function mats(env,gr,U){const o={};
  return n=>{if(o[n])return o[n];const a=MAT[n]||MAT.shell,m=new T.MeshStandardMaterial({color:hex(a[0]),metalness:a[1],roughness:a[2],envMap:env,envMapIntensity:1});m.name=n;if(a[5]){m.emissive=hex(a[0]);m.emissiveIntensity=a[5]}
    m.defines={...m.defines,KFALL:1};m.onBeforeCompile=s=>{Object.assign(s.uniforms,{gr:{value:gr},uX:U.ex,kF:U.kF,kF2:U.kF2});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 color;varying vec2 vA;varying vec3 vP,vN0,vWP;uniform float uS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=color.rg;vP=position*uS;vN0=normal;vWP=(modelMatrix*vec4(position,1.)).xyz;');s.uniforms.uS=U.sc;
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vA;varying vec3 vP,vN0,vWP;uniform sampler2D gr;uniform float uX;uniform vec4 kF,kF2;float kAO(){return mix(vA.y,vA.x,uX);}\nvec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;return texture2D(gr,p.yz)*w.x+texture2D(gr,p.xz)*w.y+texture2D(gr,p.xy)*w.z;}')
       .replace('#include <roughnessmap_fragment>',`float roughnessFactor=roughness;vec4 kG=tri(vP/${a[4].toFixed(1)},normalize(vN0));vec4 kM=tri(vP/170.,normalize(vN0));roughnessFactor=clamp(roughnessFactor+(kM.b-.5)*${(a[1]?.34:.22).toFixed(2)},.05,1.);`)
       .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{vec3 t=normalize(cross(normal,vec3(.31,.87,.37))),b=cross(normal,t);normal=normalize(normal+(t*(kG.r-.5)+b*(kG.g-.5))*${(a[3]*.55).toFixed(3)});}`)
       .replace('#include <aomap_fragment>',`{float ao=kAO();ao=pow(ao,1.25);reflectedLight.indirectDiffuse*=ao;float nv=saturate(dot(normal,normalize(vViewPosition)));float so=saturate(pow(nv+ao,exp2(-16.*roughnessFactor-1.))-1.+ao);reflectedLight.indirectSpecular*=so;reflectedLight.directDiffuse*=mix(1.,ao,.35);reflectedLight.directSpecular*=mix(1.,ao,.5);}`)};
    return o[n]=m}}
