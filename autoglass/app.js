(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.remove('nojs');
/* язык */
const ru={};$$('[data-k]').forEach(n=>ru[n.dataset.k]=n.textContent);let L='ru';
const tr=k=>(L=='kz'?KZ:ru)[k];
const LB=[['Старый клей','Ескі желім',330,376],['Грунт','Грунт',376,392],['Новый клей','Жаңа желім',344,360],['Плёнка внутри','Ішкі пленка',400,236]];
function lang(l){L=l;document.documentElement.lang=l=='kz'?'kk':'ru';$$('[data-k]').forEach(n=>n.textContent=tr(n.dataset.k));$$('.lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));$$('.gz').forEach(g=>g.setAttribute('aria-label',tr('g'+g.dataset.g)));
$$('.wa').forEach(a=>a.href=wa(l=='kz'?'Сәлеметсіз бе! Автоәйнек бойынша жазып тұрмын. Суретін жіберемін.':'Здравствуйте! Пишу по автостеклу. Сейчас пришлю фото.'));label();try{localStorage.gl=l}catch(e){}}
const wa=t=>'https://wa.me/77054932343?text='+encodeURIComponent(t);
$$('.lg button').forEach(b=>b.onclick=()=>lang(b.dataset.l));
/* выбор стекла */
const pick=i=>{$$('.gz').forEach(g=>g.setAttribute('aria-checked',g.dataset.g==i));$$('[name=g]')[i].checked=true};
$$('.gz').forEach(g=>{g.onclick=()=>pick(+g.dataset.g);g.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();pick(+g.dataset.g)}}});
$$('[name=g]').forEach((r,i)=>r.onchange=()=>pick(i));
$('#fm').onsubmit=e=>{e.preventDefault();const g=tr('g'+$('[name=g]:checked').value),k=$('[name=k]:checked').value,c=$('#car').value.trim();
const m=L=='kz'?`Сәлеметсіз бе! Автоәйнек ауыстыру керек.\nӘйнек: ${g}${c?'\nКөлік: '+c:''}${k!='0'?'\nТүрі: '+tr('v'+k):'\nТүпнұсқа мен дубликат бағасын айтыңызшы.'}\nБағасы қанша және қашан келуге болады?`:`Здравствуйте! Нужно заменить автостекло.\nСтекло: ${g}${c?'\nМашина: '+c:''}${k!='0'?'\nВариант: '+tr('v'+k):'\nПодскажите цену оригинала и дубликата.'}\nСколько стоит и когда можно приехать?`;
open(wa(m),'_blank','noopener')};
/* шов в разрезе */
let S=0,s0=0;const D=5200,cut=$('#cut'),li=$$('#st button');
const pose=[{old:[0,0,1],bead:[0,0,0],pr:0,gls:[0,0,1],kn:[0,1],ck:1},{old:[0,30,0],bead:[0,0,0],pr:1,gls:[0,-420,0],kn:[-460,0],ck:1},{old:[0,30,0],bead:[0,0,1],pr:1,gls:[0,-420,0],kn:[-460,0],ck:0},{old:[0,30,0],bead:[0,0,1,1],pr:1,gls:[0,0,1],kn:[-460,0],ck:0}];
function label(){const [a,b,x,y]=LB[S];$('#lb').innerHTML=`<path d="M${x} ${y}L${x+70} ${S==3?y-50:y+80}H${x+90}" stroke="#ffd22e" stroke-width="2" fill="none"/><text x="${x+100}" y="${S==3?y-44:y+86}">${L=='kz'?b:a}</text>`;const n=$('#lb path'),t=$('#lb text');if(!R){n.animate([{strokeDasharray:300,strokeDashoffset:300},{strokeDasharray:300,strokeDashoffset:0}],{duration:900,delay:500,fill:'backwards'});t.animate([{opacity:0},{opacity:1}],{duration:400,delay:1100,fill:'backwards'})}
if(S==3)$('#lb path').setAttribute('d',`M${x} 298V${y-50}H${x+90}`)}
function step(i){const was=S;S=i;s0=performance.now();li.forEach((b,j)=>{b.classList.toggle('on',j==i);b.firstChild.style.transform='scaleX('+(j==i&&R?1:0)+')'});const p=pose[i],q=s=>$(s).style;
q('#old').transform=`translateY(${p.old[1]}px)`;q('#old').opacity=p.old[2];q('#pr').opacity=p.pr;q('#pr').transform=`scaleX(${p.pr})`;q('#pr').transformOrigin='150px 0';q('#ck').opacity=p.ck;
q('#bead').transformOrigin='256px 404px';q('#bead').opacity=p.bead[2];q('#bead').transform=p.bead[3]?'scale(1.3,.62)':p.bead[2]?'none':'scale(1,0)';
q('#sq').opacity=p.bead[3]?1:0;q('#sq').transitionDelay=p.bead[3]?'.75s':'0s';q('#bead').transitionDelay=p.bead[3]?'.35s':'0s';q('#gls').transform=`translateY(${p.gls[1]}px)`;q('#kn').opacity=p.kn[1];q('#kn').transform=`translateX(${p.kn[0]}px)`;
if(!R&&i==0)$('#kn').animate([{transform:'translateX(-420px)'},{transform:'translateX(-60px)',offset:.7},{transform:'translateX(0)'}],{duration:2600,easing:'cubic-bezier(.4,0,.2,1)'});label()}
li.forEach((b,i)=>b.onclick=()=>step(i));
/* часы Алматы */
let ot='';function clk(){const p=new Intl.DateTimeFormat('ru',{timeZone:'Asia/Almaty',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());if(p==ot)return;const c=$('#clk');c.innerHTML=[...p].map((d,i)=>d==':'?'<em>:</em>':`<span class="${d!=ot[i]?'n':''}"><b>${d}</b></span>`).join('');c.setAttribute('aria-label',p);ot=p;const[h,m]=p.split(':');$('#dn').style.left=(+h+m/60)/24*100+'%'}clk();setInterval(clk,1000);
/* появление */
const seen={};const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target.classList.contains('rv')){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}else{seen[e.target.id]=e.isIntersecting;if(e.target.id=='cut'&&e.isIntersecting)s0=performance.now();if(e.target.id=='hero')$('#fab').classList.toggle('on',!e.isIntersecting)}}),{threshold:.12});
$$('.rv,#hero,#cut').forEach(n=>io.observe(n));
const hs=()=>$('header').classList.toggle('s',scrollY>innerHeight*.8);addEventListener('scroll',hs,{passive:true});hs();
let l0;try{l0=localStorage.gl}catch(e){}const ql=new URLSearchParams(location.search).get('l');step(0);lang(ql=='kz'||(!ql&&l0=='kz')?'kz':'ru');

/* ---------- лобовое стекло ---------- */
const cv=$('#gl'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs=`precision highp float;uniform vec2 r;uniform float t,cr,lift,has,hit,gla,sky;uniform vec2 imp;uniform sampler2D k;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec3 h3(vec2 p){vec3 q=vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)));return fract(sin(q)*43758.5453);}
float bk(vec2 u,vec2 c,float s){float d=length(u-c)/s;return smoothstep(1.06,.80,d)*(.74+.26*smoothstep(.3,.9,d));}
float ridge(float x){return .055*sin(x*2.3+.6)+.04*sin(x*5.1+2.)+.018*sin(x*11.7)+.008*sin(x*27.);}
vec3 bg(vec2 u){ // u: центр, y вверх
 float hz=sky;vec2 q=u-vec2(.0,hz);
 vec3 c=mix(vec3(.50,.36,.30),vec3(.085,.15,.22),smoothstep(-.02,.34,q.y));c=mix(c,vec3(.03,.06,.10),smoothstep(.3,.9,q.y));
 float m=ridge(u.x*.9)+.115;c=mix(c,mix(vec3(.13,.17,.22),vec3(.42,.42,.46),smoothstep(m-.05,m,q.y)*.55),smoothstep(m+.008,m-.008,q.y));
 c=mix(c,vec3(.040,.050,.060),smoothstep(.075,.005,q.y+.012*sin(u.x*17.)+.006*sin(u.x*41.)));c+=vec3(.34,.19,.09)*exp(-abs(q.y-.01)*16.);
 {float w=abs(q.x)/(max(-q.y,0.)+.02);vec3 c0=c;q.y=min(q.y,0.);c=mix(vec3(.03,.036,.042),vec3(.05,.052,.055),smoothstep(3.6,2.6,w));c+=vec3(.34,.19,.09)*exp(q.y*13.);
  float dz=fract(.12/(-q.y+.01)+t*2.2);c+=vec3(.16)*smoothstep(.09,.05,abs(w-.0-.02*0.))*smoothstep(.5,.42,dz)*smoothstep(0.,-.12,q.y);q=u-vec2(0.,hz);c=mix(c,c0,smoothstep(-.02,.012,q.y));}
 for(int i=0;i<18;i++){float f=float(i),a=h1(f+3.),b=h1(f+17.);vec2 p=vec2((f/17.-.5)*2.6+(a-.5)*.1,.012+b*.055);vec3 w=mix(vec3(1.,.55,.2),vec3(.65,.85,1.),step(.72,a));if(b>.9)w=vec3(1.,.12,.08);c+=w*bk(q,p,.016+.018*b)*(.42+.12*sin(t*(1.+a)+f));}
 for(int i=0;i<5;i++){float f=float(i),z=1.-fract(t*.11+f/5.);float s=1./(z*3.2+.12);float a=smoothstep(1.,.8,z)*smoothstep(.02,.1,z);
  c+=vec3(1.,.62,.26)*a*.95*(bk(q,vec2(-.34,.16)*s,.013*s+.017)+bk(q,vec2(.36,.16)*s,.013*s+.017));}
 for(int i=0;i<4;i++){float f=float(i),z=1.-fract(t*.17+f*.25+.07*h1(f));float s=1./(z*3.4+.14);float a=smoothstep(1.,.8,z)*smoothstep(.0,.08,z);
  vec2 p=vec2(-.115,-.05)*s,d=vec2(.021,0.)*s;float e=.011*s+.013;vec3 w=vec3(1.,.95,.82)*a*1.25;c+=w*(bk(q,p-d,e)+bk(q,p+d,e));c+=w*.10*exp(-abs(q.x-p.x)*9./s)*smoothstep(p.y-.5*s,p.y,q.y)*step(q.y,p.y)*.9*exp(-pow((q.x-p.x)*6./s,2.));}
 for(int i=0;i<4;i++){float f=float(i),z=.22+.75*fract(h1(f+40.)+t*.018*(h1(f+5.)-.35));float s=1./(z*3.4+.14);vec2 p=vec2(.05+.13*step(.5,h1(f+9.)),-.048)*s,d=vec2(.022,0.)*s;float e=.010*s+.012,br=.8+.5*step(.75,fract(t*.13+h1(f)));
  vec3 w=vec3(1.,.06,.03)*br;c+=w*(bk(q,p-d,e)+bk(q,p+d,e));c+=w*.10*exp(-abs(q.x-p.x)*12./s)*smoothstep(p.y-.45*s,p.y,q.y)*step(q.y,p.y)*1.2*exp(-pow((q.x-p.x)*7./s,2.));}
 return c;}
const float P=5.2,T=1.05;
float sweep(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
float inv(float y){return .5-sin(asin(clamp(1.-2.*y,-1.,1.))/3.);}
vec4 drops(vec2 g,float n,float since,float sd){ // xy — наклон, z — маска
 vec2 id=floor(g*n);vec3 h=h3(id+sd);vec2 o=fract(g*n)-.5-(h.xy-.5)*.55;o.y*=.85+.2*h.z;float s=.09+.22*h.z*h.z;float d=length(o);
 float on=smoothstep(0.,.35,since-h.x*P*.8-.15)*step(.42,h.y+.25*h.z);s*=on;float m=smoothstep(s,s*.72,d)*step(.01,s);return vec4(o/max(s,.01)*m,m,d/max(s,.01));}
vec3 slide(vec2 g,float n){float cx=floor(g.x*n);float a=h1(cx+7.),sp=.10+.16*a,y=g.y+t*sp+.05*sin(t*(.6+a)+cx*9.);float per=1.4+a;float yy=fract(y/per+a)*per;
 vec2 o=vec2((fract(g.x*n)-.5-(a-.5)*.5-.09*sin(g.y*26.+cx))/n,yy-.06);float s=.0085+.006*a;vec2 q=o/vec2(s,s*1.45);float m=smoothstep(1.,.75,length(q));
 float tr=smoothstep(s*.65,s*.3,abs(o.x))*smoothstep(0.,.02,o.y)*smoothstep(.34,.0,o.y);return vec3(q*m+vec2(o.x/s*.5,0.)*tr*(1.-m),max(m,tr*.35));}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;float as=r.x/r.y;u+=hit*.006*vec2(sin(t*91.),cos(t*73.));
 float ey=-.62+lift*1.75+.035*u.x*u.x;float on=has*smoothstep(ey,ey+.003,u.y);vec2 g=u-vec2(0.,lift*1.75);
 vec2 pv=vec2(-.10*as,-.80);vec2 w=g-pv;float an=atan(w.y,w.x)/3.14159;float A0=.06,A1=.94;float a=clamp((an-A0)/(A1-A0),0.,1.);
 float ph=mod(t,P);float wa=ph<T?sweep(ph/T):(ph<2.*T?1.-sweep((ph-T)/T):0.);float ia=inv(a);float p1=ia*T,p2=T+(1.-ia)*T;
 float si=ph>p2?ph-p2:(ph>p1?ph-p1:ph+P-p2);if(length(w)>1.62)si=P;
 vec2 n=vec2(0.);float m=0.;
 vec4 d1=drops(g,17.,si,1.),d2=drops(g+3.3,34.,si,9.),d3=drops(g+7.1,70.,si,21.);n=d1.xy+d2.xy*(1.-d1.z)+d3.xy*.5*(1.-max(d1.z,d2.z));m=max(max(d1.z,d2.z),d3.z*.8);
 vec3 sl=slide(g,7.)*smoothstep(.2,1.,si);n=mix(n,sl.xy,step(.05,sl.z));m=max(m,sl.z);
 vec2 off=-n*.17*on*m;
 // трещина
 vec2 cu=(g-imp)/1.5+.5;vec4 K=vec4(0.);float cd=length(g-imp);float rev=0.;if(cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.){K=texture2D(k,cu);rev=smoothstep(cr,cr-.05,cd)*on;}
 float fall=smoothstep(.62,.05,cd);off+=(K.gb-.5)*.035*rev*fall*step(.02,K.g);
 vec3 c=bg(u+off);float fog=on*smoothstep(.3,3.8,si)*.10;c=mix(c,vec3(.20,.24,.27),fog*(1.-m));
 c*=1.-.35*on*m*smoothstep(.45,1.,length(n));c+=on*m*vec3(.55,.62,.66)*pow(max(0.,dot(normalize(vec3(n,.8)),normalize(vec3(-.45,.75,.45)))),18.)*.8;
 float gl=dot(c,vec3(.33));vec2 e=vec2(.0022,-.0022);float K2=texture2D(k,cu+e).r*rev;
 c*=1.-.6*K2;c+=K.r*rev*(vec3(.30,.36,.38)+c*1.6+.30*K.b);
 // воздух без стекла чище, стекло чуть зеленит
 c=mix(c*1.12,c*vec3(.93,1.,.97),on);
 float ed=u.y-ey;c+=has*vec3(.45,1.,.82)*(exp(-abs(ed)*620.)*.75+smoothstep(.016,.0,ed)*step(0.,ed)*.16)*step(.001,lift);
 float rf=smoothstep(.16,0.,abs(g.x*.8+g.y*.6-(gla*4.-2.)))*.5+smoothstep(.03,0.,abs(g.x*.8+g.y*.6-(gla*4.-1.74)))*.5;c+=on*rf*vec3(.35,.45,.45);
 // щётка
 float ang=(A0+wa*(A1-A0))*3.14159;vec2 dr=vec2(cos(ang),sin(ang));float al=dot(w,dr),ac=abs(dot(w,vec2(-dr.y,dr.x)));float bl=smoothstep(.012,.006,ac)*smoothstep(1.62,1.60,al)*step(.35,al);bl=max(bl,smoothstep(.022,.014,ac+al*.004)*smoothstep(.9,.88,al));
 c=mix(c,vec3(.012,.015,.017)+vec3(.05)*smoothstep(.004,.0,abs(ac-.006)),bl*on*step(lift,.001));
 // стойки и тёмная полоса
 float pil=abs(u.x)-(as*.5+.05-u.y*.10);c*=1.-.9*smoothstep(-.10,.02,pil);c*=1.-on*.45*smoothstep(.30,.52,g.y);
 c+=(h1(dot(gl_FragCoord.xy,vec2(.013,.071))+fract(t))-.5)*.012;c=c/(1.+c*.22);gl_FragColor=vec4(pow(max(c,0.),vec3(.88)),1.);}`;
if(!gl)return;
const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pg=gl.createProgram();
gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){cv.style.display='none';return}gl.useProgram(pg);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const ap=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const U={};['r','t','cr','lift','has','hit','gla','sky','imp','k'].forEach(n=>U[n]=gl.getUniformLocation(pg,n));
/* рисунок трещины: осколки в G/B, линии в R */
function crack(seed){const N=1024,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
x.fillStyle='rgb(0,128,128)';x.fillRect(0,0,N,N);const n=13,rays=[];for(let i=0;i<n;i++){let a=(i+rnd()*.7)/n*6.283,pt=[[512,512]],l=0,mx=i%3==0?470:150+rnd()*230;while(l<mx){const d=14+rnd()*30;l+=d;a+=(rnd()-.5)*.34;const q=pt[pt.length-1];pt.push([q[0]+Math.cos(a)*d,q[1]+Math.sin(a)*d])}rays.push(pt)}
const v=()=>Math.round(40+rnd()*175);for(let i=0;i<n;i++){const A=rays[i],B=rays[(i+1)%n],m=Math.min(A.length,B.length);x.fillStyle=`rgb(0,${v()},${v()})`;x.beginPath();A.slice(0,m).forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));B.slice(0,m).reverse().forEach(p=>x.lineTo(...p));x.fill()}
x.globalCompositeOperation='lighter';x.lineJoin='round';const ln=(p,w,a)=>{x.lineWidth=w;x.strokeStyle=`rgb(${a},0,0)`;x.beginPath();p.forEach((q,j)=>j?x.lineTo(...q):x.moveTo(...q));x.stroke()};
rays.forEach(p=>{for(let j=1;j<p.length;j++)ln([p[j-1],p[j]],Math.max(1.1,3.2-j*.14),150-40*rnd());if(p.length>7&&rnd()>.4){const b=p[5+(rnd()*2|0)];let a=Math.atan2(b[1]-512,b[0]-512)+(rnd()>.5?.6:-.6),q=[b];for(let j=0;j<4;j++){a+=(rnd()-.5)*.4;const z=q[q.length-1];q.push([z[0]+Math.cos(a)*24,z[1]+Math.sin(a)*24])}ln(q,1.3,120)}});
[1,2,3].forEach(j=>{for(let i=0;i<n;i++)if(rnd()>.12*j+.05){const a=rays[i][j],b=rays[(i+1)%n][j];if(a&&b){const mid=[(a[0]+b[0])/2+(rnd()-.5)*5,(a[1]+b[1])/2+(rnd()-.5)*5];ln([a,mid,b],2.2-j*.4,140)}}});
for(let i=0;i<150;i++){const a=rnd()*6.283,d=rnd()*rnd()*17;x.fillStyle=`rgb(${60+rnd()*160|0},0,0)`;x.fillRect(512+Math.cos(a)*d,512+Math.sin(a)*d,1+rnd()*4,1+rnd()*4)}
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)}
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);crack(4242);
let q=1;const size=()=>{const d=Math.min(devicePixelRatio||1,1.5)*q,w=cv.clientWidth*d|0,h=cv.clientHeight*d|0;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
/* живая сцена, 17 секунд по кругу */
const C=17,B=[0,2.4,7.6,12.2,17],cl=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a))),es=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;const ph=$$('#ph li');let lp=-1,T0=0,last=0,slow=0,fr=0;
function draw(T){size();const n=Math.floor(T/C),x=T-n*C,pt=cv.height>cv.width;if(n!=lp){lp=n;crack(4242+n%5*977)}
let cr=0;if(x>1.5){cr=.13;cr+=.12*es(cl(x,2.4,2.9))+.16*es(cl(x,3.8,4.4))+.22*es(cl(x,5.3,6.1))+.2*es(cl(x,6.6,7.3))}
let lift=0,has=1;if(x>7.6&&x<9.4){lift=es(cl(x,7.6,9.2))*.75}else if(x>=9.4&&x<12){lift=(1-es(cl(x,9.9,11.8)))*.75;}if(x>=9.4)cr=0;
const hit=x>1.5&&x<1.9?Math.pow(1-(x-1.5)/.4,2):0;
gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.t,T);gl.uniform1f(U.cr,cr);gl.uniform1f(U.lift,lift);gl.uniform1f(U.has,has);gl.uniform1f(U.hit,hit);gl.uniform1f(U.gla,cl(x,12,14));gl.uniform1f(U.sky,pt?.14:.06);
const as=cv.width/cv.height;gl.uniform2f(U.imp,pt?as*[.08,-.12,.14][n%3]:as*[.2,.27,.13][n%3],pt?.2:.17);gl.drawArrays(gl.TRIANGLES,0,3);
const b=[1.5,2.4,7.6,12,17],i=x<1.5?3:x<2.4?0:x<7.6?1:x<12?2:3;ph.forEach((l,j)=>{l.classList.toggle('on',j==i);const z=x<1.5?(j==3?1:0):j<i?1:j>i?0:(x-b[i])/(b[i+1]-b[i]);l.firstChild.style.transform=`scaleX(${z})`})}
window.__draw=draw;
if(R){draw(6.9);addEventListener('resize',()=>draw(6.9))}
let clock=0;function loop(now){const dt=Math.min(50,now-last);const raw=now-last;last=now;if(!document.hidden){if(seen.hero!==false&&!R&&!window.__hold){clock+=dt/1000;draw(clock);if(raw<200&&++fr>30){slow=slow*.95+raw*.05;if(slow>24&&q>.5){q-=.15;slow=16;fr=0}}}
if(seen.cut&&!R){const z=(now-s0)/D;if(z>=1)step((S+1)%4);else li[S].firstChild.style.transform=`scaleX(${Math.max(0,z)})`}}requestAnimationFrame(loop)}
requestAnimationFrame(loop)})();
