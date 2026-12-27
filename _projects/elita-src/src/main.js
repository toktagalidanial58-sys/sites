import {T,H,R} from './i18n.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LG=['ru','kk','en'],WA='77716242494';let L=0,store={get:()=>{try{return localStorage.getItem('elita-l')}catch{return null}},set:v=>{try{localStorage.setItem('elita-l',v)}catch{}}};
for(const k in T)if(!/^(m_|ce_c|li$)/.test(k))T[k]=T[k].map((s,i)=>i<2?s.replace(/(^|[\s«])([А-Яа-яЁё]{1,2}) /g,'$1$2\u00a0').replace(/(^|[\s«])([А-Яа-яЁё]{1,2}) /g,'$1$2\u00a0').replace(/(\d) (?=[\d₸а-яқғ])/g,'$1\u00a0'):s);
const t=k=>T[k][L];const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S={horse:0,route:0,gift:0,type:0,ppl:2,pick:-1};let G=null;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,L==2?',':'\u00a0');
const wa=m=>'https://wa.me/'+WA+'?text='+encodeURIComponent(m),go=m=>{const w=window.open(wa(m),'_blank','noopener');};
/* headings split into real lines */
function lines(el){const s=t(el.dataset.ln);el.textContent='';el.setAttribute('aria-label',s);const ws=s.split(' ').map(w=>{const e=document.createElement('span');e.textContent=w;e.style.display='inline-block';el.append(e,' ');return e});
  const rows=[];let y=null;ws.forEach(w=>{const o=w.offsetTop;if(y===null||Math.abs(o-y)>8){rows.push([]);y=o}rows.at(-1).push(w.textContent)});
  el.textContent='';rows.forEach(r=>{const a=document.createElement('span'),b=document.createElement('span');a.className='ln';a.setAttribute('aria-hidden','true');b.textContent=r.join(' ');a.append(b);el.append(a)})}
function horse(i,dir=1){const n=(i+H.length)%H.length,h=H[n];S.horse=n;const nm=$('#nm');$('#horses').classList.toggle('dk',n==7);
  nm.classList.add('out');clearTimeout(horse.t);horse.t=setTimeout(()=>{nm.textContent='';nm.setAttribute('aria-label',h[L]);[...h[L]].forEach((c,j)=>{const s=document.createElement('span');s.textContent=c;s.style.setProperty('--i',j);nm.append(s)});
    nm.style.fontSize='';const w=$('#stage').clientWidth*.94,sw=[...nm.children].reduce((a,c)=>a+c.offsetWidth,0);if(sw>w)nm.style.fontSize=parseFloat(getComputedStyle(nm).fontSize)*w/sw+'px';nm.offsetWidth;nm.classList.remove('out')},calm?0:230);
  $('#coat').textContent=h[3][L];$('#note').textContent=h[4][L];$('#fb').src=`img/horse${n+1}.webp?4`;$('#fb').alt=h[L];
  $$('#pick button').forEach((b,j)=>{b.setAttribute('aria-pressed',j==n);if(j==n&&horse.seen){const p=$('#pick');p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}});horse.seen=1;G?.horse?.(n,dir)}
function route(r){S.route=r;$$('#seg button').forEach((b,j)=>b.setAttribute('aria-pressed',j==r));$('#rtt').textContent=t('rt_'+(r+1)+'t');$('#rtd').textContent=t('rt_'+(r+1)+'d');$('#rtl').textContent=t('rt_km'+(r+1));$('#rtp').textContent=t(r?'rt_ask':'rt_wk');G?.route?.(r)}
const CP=[8000,10000,30000];function gift(){$$('#ops button').forEach((b,j)=>b.setAttribute('aria-pressed',j==S.gift));G?.card?.(cardText())}
const cardText=()=>({k:t('ce_c0'),f:t('ce_c1'),n:$('#cn').value.trim(),w:t(S.gift==2?'ce_c3':'ce_c2'),d:t('ce_o'+(S.gift+1)),b:[t('ce_b1'),t('ce_b2'),t('ce_b3')]});
const wkend=()=>{const v=$('#dt').value;if(!v)return null;const d=new Date(v+'T12:00').getDay();return d==0||d==6};
function total(){$$('#ty button').forEach((b,j)=>b.setAttribute('aria-pressed',j==S.type));if(S.type==2)S.ppl=1;$('#pp').textContent=S.ppl;$('#mn').disabled=S.ppl<=1;$('#pl').disabled=S.ppl>=8||S.type==2;
  const e=$('#sm'),w=wkend();e.classList.toggle('ask',S.type==1);$('#sm2').textContent='';if(S.type==1)e.textContent=t('bk_ask');else if(S.type==2)e.textContent=fmt(30000)+' ₸';else{e.textContent=fmt((w?10000:8000)*S.ppl)+' ₸';$('#sm2').textContent=t(w?'bk_we':'bk_wd')}}
/* reviews ring */
let ra=0,rv=0,rt=0;function ring(){const el=$('#ring');el.textContent='';R.forEach(r=>{const d=document.createElement('div'),p=document.createElement('p'),b=document.createElement('b');p.textContent=r[1][L];b.textContent=r[0];d.append(p,b);el.append(d)});place()}
function place(){const c=$('#ring').children,n=c.length;if(!n)return;const w=c[0].offsetWidth,rad=(w+26)/2/Math.tan(Math.PI/n);for(let i=0;i<n;i++){const a=((i/n+ra)%1+1.5)%1-.5,d=a*360,k=Math.cos(a*2*Math.PI);c[i].style.transform=`translateZ(${-rad}px) rotateY(${d}deg) translateZ(${rad}px)`;c[i].style.opacity=clamp((k-.12)*2.6);c[i].style.visibility=k<.12?'hidden':'visible'}}
function lang(l,save){L=l;document.documentElement.lang=LG[l];if(save)store.set(LG[l]);document.title=t('title');$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==LG[l]));
  $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('[data-ln]').forEach(lines);$$('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));$$('.cm').forEach(e=>e.textContent=l==2?'4.9':'4,9');$$('[data-n]').forEach(e=>e.textContent=fmt(+e.dataset.n).replace(',','\u00a0'));
  const pk=$('#pick');pk.textContent='';H.forEach((h,i)=>{const b=document.createElement('button');b.textContent=h[l];b.onclick=()=>horse(i,i>S.horse?1:-1);pk.append(b)});
  const ho=$('#ho'),v=ho.value;ho.textContent='';ho.append(new Option(t('bk_any'),''));H.forEach((h,i)=>ho.append(new Option(h[l],i)));ho.value=v||'';
  const ul=$('#lil');ul.textContent='';t('li').split('|').forEach((x,i)=>{const e=document.createElement('li');e.textContent=x;e.style.setProperty('--i',i);ul.append(e)});
  $('#lb').href=wa(t('m_hi')+' '+t('m_li'));$('#er').textContent='';horse(S.horse);route(S.route);gift();total();ring();G?.lang?.(t)}
/* events */
$$('.lang button').forEach(b=>b.onclick=()=>lang(LG.indexOf(b.dataset.l),1));
$$('#seg button').forEach(b=>b.onclick=()=>route(+b.dataset.r));$$('#ops button').forEach(b=>b.onclick=()=>{S.gift=+b.dataset.o;gift()});$('#cn').oninput=gift;$('#flip').onclick=()=>G?.flip?.();
$$('#ty button').forEach(b=>b.onclick=()=>{S.type=+b.dataset.t;total()});$('#mn').onclick=()=>{S.ppl=Math.max(1,S.ppl-1);total()};$('#pl').onclick=()=>{S.ppl=Math.min(8,S.ppl+1);total()};
const toBook=()=>{total();$('#book').scrollIntoView({behavior:calm?'auto':'smooth'})};$('#ride').onclick=()=>{$('#ho').value=S.horse;toBook()};$('#rtb').onclick=()=>{S.type=S.route;toBook()};$('#lesson').onclick=()=>{S.type=2;toBook()};
$('#cb').onclick=()=>{const c=cardText();go(`${t('m_hi')} ${t('m_ce')}: ${c.d}, ${fmt(CP[S.gift])} ₸.${c.n?`\n${t('ce_c1')}: ${c.n}`:''}`)};
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),dt=$('#dt'),tm=$('#tm');{const d=new Date();if(d.getHours()>=18)d.setDate(d.getDate()+1);dt.min=iso(new Date());dt.value=iso(d)}
for(let h=9;h<20;h++)tm.append(new Option(h+':00',h));tm.value=12;if(dt.value==dt.min)tm.value=Math.min(19,Math.max(9,new Date().getHours()+2));dt.onchange=total;
$('#fm').onsubmit=e=>{e.preventDefault();const er=$('#er');er.textContent='';if(!dt.value||dt.value<iso(new Date())){er.textContent=t('bk_e');return dt.focus()}if(dt.value==iso(new Date())&&+tm.value<=new Date().getHours()){er.textContent=t('bk_e2');return tm.focus()}
  const [y,m,d]=dt.value.split('-'),ho=$('#ho').value,na=$('#na').value.trim(),ty=[t('rt_1'),t('rt_2'),t('ce_o3')][S.type];
  go([t('m_hi'),`${t('m_bk')}: ${ty}`,`${t('bk_d')}: ${d}.${m}.${y}, ${tm.value}:00`,`${t('bk_n')}: ${S.ppl}`,ho!==''?`${t('bk_h2')}: ${H[ho][L]}`:'',na?`${t('bk_nm')}: ${na}`:'',S.type==1?'':`${t('bk_s')}: ${$('#sm').textContent}`].filter(Boolean).join('\n'))};
/* drag helper */
function drag(el,mv,up){let x=0,y=0,on=0,id;el.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;on=1;x=e.clientX;y=e.clientY;id=e.pointerId;el.drag=0});addEventListener('pointermove',e=>{if(!on||e.pointerId!=id)return;const dx=e.clientX-x;el.drag=(el.drag||0)+dx;x=e.clientX;mv(dx,e.clientY-y);y=e.clientY});const end=e=>{if(on&&e.pointerId==id){on=0;up?.(el.drag)}};addEventListener('pointerup',end);addEventListener('pointercancel',end)}
drag($('#stage'),dx=>G?.spin?.(dx),d=>{if(Math.abs(d)>46)horse(S.horse+(d<0?1:-1),d<0?1:-1);G?.spin?.(0,1)});
drag($('#top'),dx=>G?.look?.(-dx),()=>G?.look?.(0,1));
drag($('#ring'),dx=>{rv=dx/2600;ra+=rv;place()});drag($('#cv'),(dx,dy)=>G?.turn?.(dx,dy),d=>{if(Math.abs(d)<4)G?.flip?.()});
addEventListener('keydown',e=>{if(document.activeElement?.closest('#pick')){if(e.key=='ArrowRight')horse(S.horse+1);if(e.key=='ArrowLeft')horse(S.horse-1,-1)}});
/* scroll */
const top=$('#top'),v0=$('#v0'),wide=innerWidth>innerHeight;v0.poster=`video/steppe${wide?'':'-m'}.jpg`;v0.src=`video/steppe${wide?'':'-m'}.mp4`;
const hd=$('#hd'),dk=$('#dock'),seen=new Set;let dkOk=false;const dkS=()=>dk.classList.toggle('on',dkOk&&!seen.size);
let ly=0,vis=new Set,P=0;
function sc(){const y=scrollY,h=top.offsetHeight;P=clamp(y/h);G?.hero?.(P);
  hd.classList.toggle('sc',y>h*.9);hd.classList.toggle('hid',y>h*.5&&y>ly+2);if(Math.abs(y-ly)>2)ly=y;const bk=$('#book').getBoundingClientRect();dkOk=y>innerHeight*.8&&!(bk.top<innerHeight*.75);dkS()}
addEventListener('scroll',sc,{passive:true});
const cio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));dkS()},{rootMargin:'0px 0px 30px 0px'});$$('main .btn').forEach(b=>{if(!b.closest('#top')&&b.id!='flip')cio.observe(b)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on')}}),{threshold:.25,rootMargin:'0px 0px -6% 0px'});$$('.ob').forEach(e=>io.observe(e));
const dio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$('#lil').classList.add('op');dio.disconnect()}}),{threshold:.3});dio.observe($('#lil'));
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});$$('video').forEach(v=>vio.observe(v));
let rin=0;new IntersectionObserver(e=>rin=e[0].isIntersecting).observe($('#ring'));
{let k=0;const tp=e=>{const r=top.getBoundingClientRect();G?.tap?.(e.clientX-r.left,e.clientY-r.top,e.type=='pointerdown'?.06:.016)};top.addEventListener('pointerdown',tp);top.addEventListener('pointermove',e=>{const n=performance.now();if(n-k>45){k=n;tp(e)}},{passive:true})}
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;G?.mouse?.(mx,my);if(e.pointerType=='mouse')$$('.tilt').forEach(x=>{x.style.setProperty('--ry',mx*9+'deg');x.style.setProperty('--rx',-my*5+'deg')})},{passive:true});
(function loop(n){requestAnimationFrame(loop);if(rin&&!calm){rv*=.94;ra+=rv*.5-.00022;place()}})();
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;$$('[data-ln]').forEach(lines);horse(S.horse);place()}sc()});
const q=new URLSearchParams(location.search).get('lang'),sv=q||store.get(),nv=(navigator.language||'').slice(0,2);
lang(Math.max(0,LG.indexOf(sv||(nv=='kk'?'kk':nv=='en'?'en':'ru'))));document.fonts?.ready.then(()=>{$$('[data-ln]').forEach(lines);horse(S.horse)});sc();
const gl=(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}})();
if(!gl)$$('#top picture source,#top .post').forEach(x=>{const k=x.srcset?'srcset':'src';x[k]=x[k].replace('-0','')});
if(gl)import('./gl.js').then(m=>{G=m.init({calm,t,card:cardText(),horse:S.horse,route:S.route,P});G.hero(P);window.__G=G}).catch(e=>console.warn(e));
