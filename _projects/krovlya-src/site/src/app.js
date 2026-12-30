import{X}from'./text.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const cut=(k,n)=>(Q.get(k)||'').replace(/[<>]/g,'').trim().slice(0,n);
const P={n:cut('n',38),wa:cut('wa',20).replace(/\D/g,''),r:parseFloat(cut('r',5).replace(',','.')),c:parseInt(cut('c',7).replace(/\D/g,'')),a:cut('a',90),ig:cut('ig',40).replace(/[^\w.]/g,'')};
if(!/^7\d{10}$/.test(P.wa))P.wa='';if(!(P.r>=1&&P.r<=5))P.r=0;if(!(P.c>0))P.c=0;
const CK=['graphite','brown','wine','green','clay'],KN=33,HR={},hs={k:16,v:0,c:0,o:0,p:1,on:false,s:''};
let L=cut('l',2)==='kz'?'kz':'ru',t=X[L],len=12,cs=0,sc=null;
const el=(g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;return e;},fill=(s,a)=>$(s).replaceChildren(...a);
const wl=m=>P.wa?`https://wa.me/${P.wa}?text=${encodeURIComponent(m)}`:'';
const send=m=>{if(P.wa)window.open(wl(m),'_blank','noopener');else{$('#dg .bub').textContent=m;$('#dg').showModal();}};
const link=(a,m)=>{a.dataset.m=m;a.href=wl(m)||'#price';};
for(const s of['#wa','.sheet .b'])$(s).addEventListener('click',e=>{if(!P.wa){e.preventDefault();send(e.currentTarget.dataset.m);}});
$('#dg button').onclick=()=>$('#dg').close();
const seal=i=>[`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#23282d" stroke-width="4" stroke-linecap="round"><path d="M10 70c14-44 24-46 24-22S22 82 34 66s14-30 20-22-6 28 8 18 12-20 28-16"/><path stroke="#c3c9cd" stroke-width="2" d="M8 86h84"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#b5431a" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M8 58 50 20l42 38M22 50v34h56V50"/><path d="M36 66l10 10 20-22"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#b5431a" stroke-width="3"><circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="35"/><path stroke-width="4" stroke-linejoin="round" d="M24 56 50 33l26 23"/><path stroke-width="2.5" d="M38 60v10M50 56v14M62 60v10"/></g></svg>`][i];
function sheet(flip){const[h,li]=t.cs[cs];$('.sheet h3').textContent=h;fill('.sheet ul',li.map(x=>el('li',x)));link($('.sheet .b'),t.dm(h));$$('#cs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cs));if(flip){const s=$('.sheet');s.classList.remove('fl2');void s.offsetWidth;s.classList.add('fl2');}}
function text(){t=X[L];document.documentElement.lang=L==='kz'?'kk':'ru';document.title=(P.n?P.n+'. ':'')+t.ti;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$$('[data-n]').forEach(e=>e.textContent=P.n||t.n);$('.nm').classList.toggle('lg',(P.n||t.n).length>22);
 $$('#lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 if(P.r){$('#rate').hidden=false;$('#rate').textContent=t.rate(String(P.r).replace('.',','),P.c);const b=$('#big');b.hidden=false;b.replaceChildren(String(P.r).replace('.',','),el('small',t.big(P.c)));}
 const d=$('#ds'),v=d.selectedIndex;d.replaceChildren(...[t.pick,...t.ds].map((x,i)=>{const o=el('option',x);o.value=i?x:'';return o;}));d.selectedIndex=Math.max(0,v);
 fill('#cl',t.cl.map((x,i)=>{const b=el('button');b.type='button';b.className='c'+i;b.setAttribute('aria-label',x);b.title=x;b.onclick=()=>paint(i);return b;}));cols();
 const m=$('#mt'),mv=m.selectedIndex;m.replaceChildren(...t.mt.map(x=>{const o=el('option',x);o.value=x;return o;}));m.selectedIndex=Math.max(0,mv);
 fl();fill('#steps',t.st.map(([a,b,c])=>{const l=el('li');l.append(el('b',a),el('h2',b),el('p',c));return l;}));stp=-2;
 $$('.tb .tr:not(.th)').forEach(e=>e.remove());$('.tb').append(...t.cmp.map(r=>{const w=el('div',null,'tr');w.setAttribute('role','row');r.forEach((x,i)=>{const s=el('span',x);s.setAttribute('role',i?'cell':'rowheader');if(i)s.dataset.h=[t.c1,t.c2,t.c3][i-1];w.append(s);});return w;}));
 fill('#cs',t.cs.map(([h],i)=>{const b=el('button',h);b.type='button';b.onclick=()=>{cs=i;sheet(1);if(innerWidth<761)$('.sheet').scrollIntoView({behavior:'smooth',block:'center'});};return b;}));sheet();
 fill('#ms',[t.c1,t.c2,t.c3].map((x,i)=>{const b=el('button',x);b.type='button';b.setAttribute('aria-pressed',$('#tb').dataset.m==i+1);b.onclick=()=>{$('#tb').dataset.m=i+1;$$('#ms button').forEach((q,j)=>q.setAttribute('aria-pressed',i===j));};return b;}));
 fill('#wk',t.wk.map(([a,b],i)=>{const l=el('li'),g=el('img');g.src=`i/${'abc'[i]}.webp`;g.alt='';g.loading='lazy';g.width=720;g.height=540;const w=el('div');w.append(el('h3',a),el('p',b));l.append(g,w);return l;}));
 fill('#rv',t.rv.map(([a,b])=>{const l=el('li');l.append(el('p',a),el('span',b));return l;}));
 fill('#ct',t.ct.map(([a,b],i)=>{const l=el('li');l.innerHTML=seal(i);l.append(el('h3',a),el('p',b));return l;}));
 fill('#faq',t.qa.map(([a,b])=>{const e=el('details');e.append(el('summary',a),el('p',b));return e;}));
 $('#adr').textContent=P.a||t.adr;link($('#wa'),t.em);sc&&sc.name(P.n||t.n);}
const nl=x=>String(x).replace('.',',');
function cols(){$$('#cl button').forEach((b,i)=>b.setAttribute('aria-pressed',i===hs.c));$('#cn').textContent=t.cl[hs.c];}
function fl(){$('#fo').textContent=nl(len)+t.m;const f=$('#fr');f.value=len;f.style.setProperty('--v',(len-8)/8*100+'%');f.setAttribute('aria-valuetext',nl(len)+t.m);}
$('#fr').oninput=e=>{hs.t=1;len=+e.target.value;fl();lgo();};
$$('#lg button').forEach(b=>b.onclick=()=>{L=b.dataset.l;text();});
$('#fm').onsubmit=e=>{e.preventDefault();send(t.msg({l:nl(len),s:area(len),c:t.cl[hs.c],m:$('#mt').value,d:$('#ds').value,n:$('#wn').value.trim()}));};
const g='https://2gis.kz/almaty/search/'+encodeURIComponent([P.n||(P.a?'':'кровельные работы'),P.a].filter(Boolean).join(' '));$('#gis').href=$('#way').href=g;if(P.ig)$('#ig').href='https://www.instagram.com/'+P.ig+'/';
let stp=-2;const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
text();

/* фильм: кадры ведёт прокрутка, вступление идёт само */
const N=304,TG=__TAG__,cv=$('#cv'),g2=cv.getContext('2d',{alpha:false}),tg=$('#nt'),raw=new Map(),im=new Map(),FPS=30,IN=100,STOP=[144,188,236,279],LP=280;
/* 304 кадра. В конце каждой сцены камера сама останавливается, плеер только листает. raw: сжатые, im: раскодированные */
let cur=0,aim=IN,path=[],last=0,acc=0,playing=false,busy=0,shown=-1;
const url=f=>`r/${String(f).padStart(3,'0')}.webp`;
function route(){path=[];if(cur>STOP[3]){if(aim===STOP[3])return;cur=STOP[3];}const d=aim-cur;if(!d)return;const D=Math.abs(d),k=d>0?(D>150?3:D>110?2:1):(D>60?5:3);for(let f=aim;d>0?f>cur:f<cur;f-=Math.sign(d)*k)path.unshift(f);}
function size(){const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,innerWidth<761?1.7:1.25),w=Math.round(r.width*k),h=Math.round(r.height*k);if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;g2.imageSmoothingQuality='medium';shown=-1;}}
function box(){const w=cv.width,h=cv.height,k=Math.max(w/540,h/960);return[(w-540*k)/2,(h-960*k)*.42,k];}
const dec=b=>self.createImageBitmap?createImageBitmap(b):new Promise((r,x)=>{const i=new Image(),u=URL.createObjectURL(b);i.onload=()=>{URL.revokeObjectURL(u);r(i);};i.onerror=x;i.src=u;});
/* раскодируем заранее то, что сейчас покажем */
function warm(){if(aim===STOP[3]&&path.length<20&&!red&&(cur>=STOP[3]||path[path.length-1]>=STOP[3])&&raw.size===N)for(let f=LP;f<N;f++)path.push(f);
 const w=[cur,...path.slice(0,18)];if(path.length<18)for(let f=aim+1;f<Math.min(N,aim+9);f++)w.push(f);
 const keep=new Set(w);for(const[i,m]of im)if(m&&!keep.has(i)&&im.size>44){m.close&&m.close();im.delete(i);}
 for(const i of w){if(busy>=4)break;if(im.has(i)||!raw.has(i))continue;im.set(i,null);busy++;dec(raw.get(i)).then(m=>im.set(i,m),()=>im.delete(i)).finally(()=>{busy--;});}}
const got=i=>im.get(i)||null;
/* название агентства ложится на кожу брелка в перспективе */
function quad(q,w,h){const[a,b,c,d]=q,dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,i=(dx1*dy3-dx3*dy1)/D;
 return`matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+i*d[0])/h,(d[1]-a[1]+i*d[1])/h,0,i/h,0,0,1,0,a[0],a[1],0,1].map(x=>+x.toFixed(9)).join()})`;}
function draw(){const m=got(cur);if(!m||shown===cur)return;shown=cur;const[x,y,k]=box();g2.drawImage(m,x,y,540*k,960*k);
 const q=TG[cur],o=q?1:0;tg.style.opacity=o;if(o){const u=cv.width/cv.clientWidth;tg.style.transform=quad(q.map(([a,b])=>[(x+a*540*k)/u,(y+b*960*k)/u]),460,200);}}
/* ровный шаг 30 кадров в секунду: на экране 60 Гц каждый кадр живёт ровно два обновления */
function loop(t){if(!playing)return;const dt=t-last;last=t;acc=Math.min(acc+dt,1000/FPS*2);warm();
 if(acc>=1000/FPS-3){if(path.length&&got(path[0])){cur=path.shift();acc=Math.max(0,acc-1000/FPS);draw();}else acc=1000/FPS;}
 if(shown!==cur)draw();window.__p=[cur,im.size];requestAnimationFrame(loop);}
const go=on=>{if(on&&!playing&&raw.size){playing=true;last=performance.now();requestAnimationFrame(loop);}else if(!on)playing=false;};
function name(n){const b=tg.firstElementChild;b.textContent=n;let z=96;do{z-=3;b.style.fontSize=z+'px';}while(z>22&&(b.scrollWidth>436||b.offsetHeight>176));}
sc={name};name(P.n||t.n);
const one=async i=>{for(let n=0;n<3;n++)try{const r=await fetch(url(i));if(!r.ok)throw 0;raw.set(i,await r.blob());return;}catch{await new Promise(r=>setTimeout(r,500*(n+1)));}};
async function pull(list){const q=list.filter(i=>!raw.has(i));await Promise.all(Array.from({length:8},async()=>{while(q.length)await one(q.shift());}));}
const how=$('#how'),price=$('#price'),day=$('#day'),hd=$('#hd'),fab=$('#fab');let vis=true,ready=false;
function scroll(){const y=scrollY,h=innerHeight,p0=price.offsetTop,p1=how.offsetTop,len=how.offsetHeight-h;
 const s=Math.min(.999,Math.max(0,(y-p1)/len)),c=Math.floor(s*4),st=y<p1-h*.35?-1:c,k=y>p1+len+h*.2?-1:st;
 const to=st<0?IN:STOP[st];if(to!==aim){aim=to;route();}if(red){cur=aim;path=[];}document.documentElement.classList.toggle('film',st>=0);
 if(k!==stp){stp=k;$$('#steps li').forEach((e,j)=>e.classList.toggle('on',j===k));}
 const on=y<day.offsetTop+10;if(on!==vis){vis=on;}if(ready)go(vis&&!document.hidden);
 hd.classList.toggle('on',y>day.offsetTop+h*.98);
 hd.style.visibility=innerWidth<761&&y<p1-h*.3&&y>p0+h*.35?'hidden':'visible';
 fab.classList.toggle('on',y>day.offsetTop+h*.7&&y<document.documentElement.scrollHeight-h*1.6);}
addEventListener('scroll',scroll,{passive:true});document.addEventListener('visibilitychange',scroll);
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target);}}),{threshold:.14});
$$('#cmp,#papers,#work,.rh,#certs,.qa,.end').forEach(e=>{e.classList.add('rv');io.observe(e);});
$('#ct').addEventListener('pointermove',e=>{const l=e.target.closest('li');if(!l||e.pointerType!=='mouse'||red)return;const r=l.getBoundingClientRect();l.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*22}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*16}deg)`;});
$('#ct').addEventListener('pointerout',e=>{const l=e.target.closest('li');if(l)l.style.transform='';});
(async()=>{size();const all=Array.from({length:N},(_,i)=>i),a=all.slice(0,IN+1);
 if(red){cur=IN;await pull([IN,...STOP]);setInterval(()=>{if(vis){warm();draw();}},120);document.documentElement.classList.add('rd');ready=false;scroll();window.__ok=1;return;}
 const first=pull(a);await new Promise(r=>{const t=setInterval(()=>{if(raw.size>=26||raw.size>=a.length){clearInterval(t);r();}},40);});
 route();warm();while(!got(0))await new Promise(r=>setTimeout(r,20));
 ready=true;draw();document.documentElement.classList.add('rd');scroll();
 await first;await pull(all);window.__ok=1;})();
/* дом в форме: длина едет плавно, цвет накрывает крышу волной */
const vw=$('#vw'),v2=vw.getContext('2d',{alpha:false});
const near=(c,k)=>{const a=HR[CK[c]];if(!a)return null;for(let d=0;d<KN;d++){if(a[k-d])return a[k-d];if(a[k+d])return a[k+d];}return null;};
const vk=()=>(len-8)*4,area=l=>Math.round(2*4.8/Math.cos(35*Math.PI/180)*(l+1));
function vdraw(){const k=Math.round(hs.k),m=near(hs.c,k),key=k+'|'+hs.c+'|'+hs.p.toFixed(3);if(!m||key===hs.s)return;hs.s=key;
 const r=Math.min(devicePixelRatio||1,2),w=Math.round(vw.clientWidth*r),h=Math.round(vw.clientHeight*r);if(vw.width!==w||vw.height!==h){vw.width=w;vw.height=h;}
 const z=Math.max(w/640,h/400),x=(w-640*z)/2,y=(h-400*z)*.4,put=q=>v2.drawImage(q,x,y,640*z,400*z);
 const o=hs.p<1&&near(hs.o,k);put(o||m);if(o){const e=hs.p*hs.p*(3-2*hs.p),a=e*(w+h*.6);v2.save();v2.beginPath();v2.moveTo(0,0);v2.lineTo(a,0);v2.lineTo(a-h*.6,h);v2.lineTo(0,h);v2.closePath();v2.clip();put(m);v2.restore();}
 $('#sq').textContent=area(8+k/4);}
let vl=0;function ride(t){const dt=Math.min(.034,(t-vl)/1e3);vl=t;const d=vk()-hs.k;
 if(d){const want=Math.sign(d)*Math.min(30,Math.sqrt(Math.abs(d)*90));hs.v+=Math.max(-190*dt,Math.min(190*dt,want-hs.v));let n=hs.k+hs.v*dt;if((vk()-n)*d<=0||(Math.abs(d)<.25&&Math.abs(hs.v)<6)){n=vk();hs.v=0;}hs.k=n;}
 if(hs.p<1)hs.p=Math.min(1,hs.p+dt/.62);vdraw();if(hs.k!==vk()||hs.p<1)requestAnimationFrame(ride);else hs.on=false;}
function lgo(){if(!HR.graphite)return;if(red){hs.k=vk();hs.p=1;vdraw();return;}if(!hs.on){hs.on=true;vl=performance.now();requestAnimationFrame(ride);}}
function paint(c){if(c===hs.c)return;hs.o=hs.c;hs.c=c;hs.p=0;cols();const go=()=>{if(hs.c===c)lgo();};HR[CK[c]]?go():loadH(c).then(go);}
const hp={};function loadH(c){return hp[c]||(hp[c]=Promise.all(Array.from({length:KN},(_,k)=>new Promise(r=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>r(i));i.onerror=()=>r(null);i.src=`h/${CK[c]}${String(k).padStart(2,'0')}.webp`;}))).then(l=>{HR[CK[c]]=l;}));}
new IntersectionObserver((a,o)=>{if(!a.some(e=>e.isIntersecting))return;o.disconnect();
 loadH(0).then(async()=>{vdraw();new IntersectionObserver((a,q)=>{if(a.some(e=>e.intersectionRatio>.6)){q.disconnect();if(!hs.t){len=14;fl();lgo();}}},{threshold:.61}).observe(vw);for(let c=1;c<5;c++)await loadH(c);window.__h=1;});
},{rootMargin:'900px'}).observe(vw);
let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ow||!matchMedia('(pointer:coarse)').matches){ow=innerWidth;size();draw();hs.s='';vdraw();}scroll();});scroll();
