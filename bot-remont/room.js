/* Живая комната: рендер + карта глубины. Ремонт идёт волной от ближней стены к дальней. */
const Room=(()=>{
const box=document.getElementById('scene'),cv=document.getElementById('gl'),cut=document.getElementById('cut'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
if(!g)return fallback();
const vs='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}';
const fs=`precision highp float;varying vec2 v;uniform sampler2D A,Ad,B,Bd;uniform vec2 fit,off;uniform float p,cut,z,time,mv;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 par(sampler2D d,vec2 u){vec2 q=u;for(int i=0;i<3;i++)q=u+off*(texture2D(d,q).r-.72);return q;}
void main(){vec2 u=(v-.5)*fit/z+vec2(.5,.5+mv);u.y=1.-u.y;
vec2 ua=par(Ad,u),ub=par(Bd,u);vec3 a=texture2D(A,ua).rgb,b=texture2D(B,ub).rgb;
if(cut>=0.){gl_FragColor=vec4(v.x<cut?a:b,1);return;}
float t=mix(texture2D(Ad,ua).r,texture2D(Bd,ub).r,.5)*.82+.16*n(u*vec2(9.,13.))+.05*n(u*60.);
float f=p*1.22-.08,m=smoothstep(f+.012,f-.012,t),e=exp(-abs(t-f)*46.)*step(.001,p)*step(p,.999);
vec3 c=mix(a,b,m);c+=vec3(1.,.72,.2)*e*(.75+.25*n(u*90.+time));gl_FragColor=vec4(c,1);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},pr=g.createProgram();
g.attachShader(pr,sh(g.VERTEX_SHADER,vs));g.attachShader(pr,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return fallback();g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.vertexAttribPointer(g.getAttribLocation(pr,'a'),2,g.FLOAT,false,0,0);
const U={};['A','Ad','B','Bd','fit','off','p','cut','z','time','mv'].forEach(k=>U[k]=g.getUniformLocation(pr,k));['A','Ad','B','Bd'].forEach((k,i)=>g.uniform1i(U[k],i));
const T={};
function tex(src){return new Promise(ok=>{const i=new Image;i.onload=()=>{const t=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);ok(t)};i.onerror=()=>ok(null);i.src=src})}
const load=s=>T[s]=T[s]||Promise.all([tex(`img/${s}.webp`),tex(`img/${s}_d.webp`)]);
let a=null,b=null,p=1,anim=0,cutX=-1,tx=0,ty=0,ox=0,oy=0,job=0,W,H,sweep=0,last=0,touched=0;
function size(){const r=Math.min(devicePixelRatio||1,2);W=box.clientWidth;H=box.clientHeight;cv.width=W*r;cv.height=H*r;g.viewport(0,0,cv.width,cv.height)}
addEventListener('resize',size);size();
function draw(n){requestAnimationFrame(draw);if(!a||document.hidden)return;const dt=Math.min(.05,(n-last)/1000);last=n;
 if(p<1)p=Math.min(1,p+dt/(still?.01:1.9));if(p>=1&&anim){anim=0;a=b}
 if(sweep){const k=(n-sweep)/3400;if(k<1&&!touched)cutX=.5+.36*Math.sin(k*Math.PI*2)*(1-k*.35);else sweep=0}
 const dr=still?0:1;ox+=((tx||Math.sin(n/2900)*.55*dr)-ox)*.06;oy+=((ty||Math.cos(n/3700)*.35*dr)-oy)*.06;
 const ar=W/H,ia=1120/940,fit=ar>ia?[1,ia/ar]:[ar/ia,1];
 [a[0],a[1],b[0],b[1]].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});
 g.uniform2f(U.fit,...fit);g.uniform2f(U.off,ox*.045,oy*.028);g.uniform1f(U.p,p*p*(3-2*p));g.uniform1f(U.cut,cutX);g.uniform1f(U.z,1.09);g.uniform1f(U.time,n/90%100);g.uniform1f(U.mv,ar>ia?-.03*(1-fit[1])*3:0);g.drawArrays(g.TRIANGLES,0,3);if(cutX>=0)cut.style.left=cutX*100+'%'}
requestAnimationFrame(draw);
const pos=e=>{const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/W;if(cutX>=0&&(e.buttons||e.pointerType!=='mouse')){touched=1;cutX=Math.max(.02,Math.min(.98,x))}tx=(x-.5)*2.4;ty=((e.clientY-r.top)/H-.5)*1.6};
box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);pos(e)});box.addEventListener('pointermove',pos);['pointerup','pointercancel','pointerleave'].forEach(k=>box.addEventListener(k,()=>{tx=ty=0}));
load('rough').then(()=>['light','white','old','wood','dark'].reduce((q,s)=>q.then(()=>load(s)),Promise.resolve()));
return{async go(s,now){const j=++job,t=await load(s);if(j!==job||!t[0])return;if(!a||now){a=b=t;p=1;anim=0;return}if(anim){a=b}b=t;p=0;anim=1},
 split(x){cutX=x??-1;sweep=0},
 async demo(x,y){const j=++job,[A,B]=await Promise.all([load(x),load(y)]);if(j!==job)return;a=A;b=B;p=0;anim=0;p=1;touched=0;cutX=.5;sweep=still?0:performance.now()+500;if(sweep)last=performance.now()}};
function fallback(){cv.remove();const S=u=>box.style.backgroundImage=`url(img/${u}.webp)`;return{go:async s=>S(s),split(){},demo:async(x,y)=>S(y)}}
})();
