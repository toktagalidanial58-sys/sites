import {T,TOOLS,JOBS,DISC,DLV,QA,DOCS} from './data.js';
import * as P from './tpl.js';
import {dec} from './tr.js';
const {L,t,x,by,money,days,date,plus,esc}=P;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// данные прокатчика из ссылки
const q=new URLSearchParams(location.search),clean=(s,n)=>String(s||'').replace(/[<>{}\\]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
const rd1=(t,n)=>q.get(t)?dec(q.get(t)):q.get(n),NAME=clean(rd1('t','n'),28),WA=/^7\d{10}$/.test(q.get('wa')||'')?q.get('wa'):'',ADDR=clean(rd1('ta','a'),90),RATE=/^[1-5]([.,]\d)?$/.test(q.get('r')||'')?q.get('r').replace('.',','):'',CNT=/^\d{1,5}$/.test(q.get('c')||'')?+q.get('c'):0,GG=q.get('g')==='1',PT=/^\d{2}\.\d+,\d{2}\.\d+$/.test(q.get('p')||'')?q.get('p').split(',').map(Number):null;
const BRAND=()=>NAME||(L.i?'Құрал прокаты':'Прокат инструмента'),phone=WA?`+7 ${WA.slice(1,4)} ${WA.slice(4,7)}-${WA.slice(7,9)}-${WA.slice(9)}`:'+7 700 000-00-00';
const wl=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const S={sel:new Set,days:1,start:0,dlv:0,cat:'all',job:null,mode:'k',pop:'grinder'};
L.i=q.get('l')==='kz'||(!q.get('l')&&(()=>{try{return localStorage.getItem('inst-l')==='1'}catch(e){return 0}})())?1:0;

// ——— тексты ———
function lang(first){D.documentElement.lang=L.i?'kk':'ru';D.title=(NAME?NAME+'. ':'')+t('title');$('meta[name=description]').content=t('desc');
 $$('[data-t]').forEach(e=>{e.innerHTML=t(e.dataset.t)});$$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===L.i));
 $$('[data-br]').forEach(e=>e.textContent=BRAND());$$('[data-ph]').forEach(e=>{e.textContent=phone;if(e.tagName==='A'){if(WA)e.href='tel:+'+WA;else e.removeAttribute('href')}});
 $('#ti').innerHTML=P.tiles(1);$('#cats').innerHTML=P.cats();$('#jobs').innerHTML=P.jobs();$('#vt').innerHTML=P.pops();$('#pk').innerHTML=P.picks();$('#line').innerHTML=P.line();$('#tr').innerHTML=P.steps();$('#fs').innerHTML=P.line().replace(/ (data-open|tabindex|role)="[^"]*"/g,'').replace(/<title>.*?<\/title>/g,'');$('#rvs').innerHTML=P.revs();$('#qas').innerHTML=P.qa();$('#dg').innerHTML=P.docs();$('#fqs').innerHTML=P.faq();
 const h=new Date().getHours();$('#op').textContent=h>=8&&h<20?t('open'):t('shut');
 $('#adr').innerHTML='<span></span>';$('#adr span').textContent=ADDR||t('aD');
 const pub=RATE&&CNT>=5&&parseFloat(RATE.replace(',','.'))>=4.3;$('#rt').innerHTML=pub?`<b>${RATE}</b> ${L.i?'— ':'из 5, '}${CNT} ${L.i?'баға, ':(CNT%10===1&&CNT%100!==11?'оценка':CNT%10>1&&CNT%10<5&&(CNT%100<10||CNT%100>20)?'оценки':'оценок')+' в '}${GG?(L.i?'Google Maps':'Google Картах'):'2ГИС'}`:'';$('#rt').hidden=!pub;
 const dir=PT?`https://2gis.kz/almaty/directions/points/%7C${PT[1]},${PT[0]}`:'https://2gis.kz/almaty/search/'+encodeURIComponent((NAME+' '+ADDR).trim()||'прокат инструмента');$('#gis').href=dir;
 $$('[data-wa]').forEach(a=>{if(WA){a.href=wl(t('hello'));a.target='_blank';a.rel='noopener'}else{a.href='#calc';a.removeAttribute('target')}});
 fw=0;fit();side();starts();qaShow(0);if(!first)filter(0);popInfo();sync();if(docShots)for(const k in docShots)putShot(k,docShots[k]);bind()}
const starts=()=>{$('#ws').innerHTML=[t('today'),t('tom'),date(plus(2))].map((n,i)=>`<button type="button" data-st="${i}" aria-pressed="${S.start===i}">${n}</button>`).join('');$('#gt').innerHTML=[[t('g0'),''],[t('g1'),'+ '+money(DLV)]].map((n,i)=>`<button type="button" data-g="${i}" aria-pressed="${S.dlv===i}"><span>${n[0]}${n[1]?`<small>${n[1]}</small>`:''}</span></button>`).join('')};

// ——— расчёт ———
const disc=()=>DISC.reduce((a,[n,k])=>S.days>=n?k:a,0);
function calc(){const it=TOOLS.filter(a=>S.sel.has(a.id)),b=it.reduce((s,a)=>s+a.p,0)*S.days,k=disc(),d=Math.round(b*k/100)*100,dl=S.dlv&&it.length?DLV:0;return{it,b,k,d,dl,tot:b-d+dl}}
function sync(){const bz=TOOLS.filter(a=>S.sel.has(a.id)&&a.b).sort((a,b)=>b.b-a.b)[0],mn=bz?bz.b:0;if(S.start<mn)S.start=mn;const c=calc(),a=plus(S.start),e=plus(S.start+S.days);
 $('#dout').textContent=days(S.days);$('#dr').textContent=L.i?`${date(a)} – ${date(e)}${c.k?`, ${t('disc')} ${c.k*100}%`:''}`:`с ${date(a)} по ${date(e)}${c.k?`, ${t('disc')} ${c.k*100}%`:''}`;
 $('#sl').innerHTML=c.it.map(i=>`<li><span>${x(i.n)}</span><span>${money(i.p)} × ${S.days}</span></li>`).join('')+(c.d?`<li><span>${L.i?'Жеңілдік':'Скидка'} ${c.k*100}%</span><span>−${money(c.d)}</span></li>`:'')+(c.dl?`<li><span>${t('dlv')}</span><span>${money(c.dl)}</span></li>`:'')||`<li>${t('no')}</li>`;
 $('#tot').textContent=money(c.tot);$('#tp').setAttribute('aria-valuenow',S.days);$('#tp').setAttribute('aria-valuetext',days(S.days));
 $$('.t').forEach(e=>{const i=e.dataset.id,on=S.sel.has(i),z=by[i];e.classList.toggle('sel',on);e.classList.toggle('gone',on&&!z.b);if(!z.b)$('.stt',e).textContent=t(on?'kept':'free');$('.rb',e).textContent=on?t('inn'):z.b?t('book'):t('rent');if(on)need(e)});
 $$('[data-pick]').forEach(e=>e.setAttribute('aria-pressed',S.sel.has(e.dataset.pick)));$$('[data-st]').forEach(e=>{e.setAttribute('aria-pressed',+e.dataset.st===S.start);e.disabled=+e.dataset.st<mn});$('#bz').textContent=bz?`${x(bz.n)} ${t('wait')} ${date(plus(bz.b))}`:'';$$('[data-g]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.g===S.dlv));
 $('#bth').innerHTML=c.it.slice(-3).map(i=>`<img src="i/${i.id}_c.webp" alt="">`).join('');const n=c.it.length;$('#btx').innerHTML=`<b>${money(c.tot)}</b>${L.i?`${n} құрал, ${days(S.days)}`:`${n} ${n%10===1&&n%100!==11?'инструмент':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'инструмента':'инструментов'}, ${days(S.days)}`}`;
 kit();const pb=$('#pbt');pb.textContent=S.sel.has(S.pop)?t('inn'):by[S.pop].b?t('book'):t('rent');chrome()}
const need=e=>{const i=$('.e',e);if(i&&!i.src&&i.dataset.src)i.src=i.dataset.src;const f=$('.f',e);if(f&&!f.src&&f.dataset.src&&!by[e.dataset.id].b)f.src=f.dataset.src};
// инструмент снимается со своего места и улетает в заявку
function fly(id,box){if(RM||!box)return;const r=box.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=Math.max(r.width/800,r.height/1000),w=800*k,h=1000*k,im=new Image;im.src=`i/${id}_c.webp`;im.className='fly';im.style.cssText=`width:${w}px;height:${h}px`;D.body.append(im);
 const X=r.left+(r.width-w)/2,Y=r.top+(r.height-h)/2,ex=34,ey=innerHeight-62,z=52/h;
 const a=im.animate([{transform:`translate(${X}px,${Y}px) scale(1)`,filter:'drop-shadow(0 0 0 #0000)'},{transform:`translate(${X-w*.03}px,${Y-h*.05}px) scale(1.06)`,filter:'drop-shadow(0 26px 22px #0006)',offset:.32,easing:'cubic-bezier(.5,0,.3,1)'},{transform:`translate(${ex}px,${ey}px) scale(${z})`,filter:'drop-shadow(0 4px 4px #0004)',opacity:1,offset:.97},{transform:`translate(${ex}px,${ey}px) scale(${z})`,opacity:0}],{duration:820,easing:'cubic-bezier(.2,.7,.2,1)'});a.onfinish=()=>im.remove()}
function toggle(id,box,only){const on=S.sel.has(id);if(on&&only)return;if(on)S.sel.delete(id);else{S.sel.add(id);const e=$(`.t[data-id="${id}"]`);need(e);if(!by[id].b)fly(id,box)}sync()}

// ——— каталог ———
function filter(anim=1){const j=S.mode==='j'&&JOBS.find(j=>j.id===S.job),ok=e=>j?j.t.includes(e.dataset.id):S.mode==='j'||S.cat==='all'||e.dataset.c===S.cat,g=$('#ti'),ts=$$('.t',g),bef=new Map(ts.map(e=>[e,e.hidden?null:e.getBoundingClientRect()]));
 ts.forEach(e=>e.hidden=!ok(e));g.classList.toggle('flt',ts.some(e=>e.hidden));$$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===S.cat));$$('[data-job]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.job===S.job));
 $('#cats').hidden=S.mode!=='k';$('#jobs').hidden=S.mode!=='j';$$('[data-md]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.md===S.mode));kit();
 if(anim&&!RM)ts.forEach(e=>{if(e.hidden)return;const a=e.getBoundingClientRect(),b=bef.get(e);if(a.top>innerHeight*1.5)return;if(!b)e.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});else if(b.left!==a.left||b.top!==a.top)e.animate([{transform:`translate(${b.left-a.left}px,${b.top-a.top}px)`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})})}
function kit(){const j=S.mode==='j'&&JOBS.find(j=>j.id===S.job),k=$('#kit');k.classList.toggle('on',!!j);if(!j)return;const s=j.t.reduce((a,i)=>a+by[i].p,0),all=j.t.every(i=>S.sel.has(i));$('#kp').innerHTML=`${t('need')}: ${j.t.map(i=>x(by[i].n).toLowerCase().replace('sds-max','SDS-max').replace(/ квт/,' кВт')).join(', ')}. <b>${money(s)} ${t('per')}</b>`;$('#kb').textContent=all?t('kitIn'):t('kit')}

// ——— окно инструмента ———
const sh=$('#sh');let view=null,V=null;
async function viewer(){if(!V)V=import('./viewer.js').then(m=>m.createViewer());return V}
function open3(id){const a=by[id];sh.dataset.id=id;$('#shi').innerHTML=`<div class="vh" id="svh"><img src="i/${id}${a.b?'_e':''}.webp" alt=""><button type="button" class="sb" id="spin">${t('spin')}</button></div><div class="bo"><h3>${x(a.n)}</h3><p class="fw">${x(a.f)}</p>${P.status(a,1)}<dl>${a.s.map(s=>`<dt>${x(s[0])}</dt><dd>${x(s[1])}</dd>`).join('')}<dt>${L.i?'Тасымал':'Перевозка'}</dt><dd>${a.car?t('car'):t('van')}</dd></dl><div class="fo"><p class="pr"><b>${money(a.p)}</b> ${t('per')}</p><button type="button" class="btn" id="sha">${S.sel.has(id)?t('inn'):a.b?t('book'):t('rent')}</button></div></div>`;
 sh.showModal();D.documentElement.style.overflow='hidden';if(!RM)$('.in2',sh).animate([{transform:innerWidth<720?'translateY(100%)':'translateX(100%)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
 if(!GL)$('#spin').remove();else $('#spin').onclick=async()=>{const b=$('#spin');b.textContent='…';try{const v=await viewer();v.mount($('#svh'));await v.show(id);$('#svh').classList.add('d3');b.remove()}catch(e){b.remove()}};
 $('#sha').onclick=()=>{toggle(id,null);$('#sha').textContent=S.sel.has(id)?t('inn'):by[id].b?t('book'):t('rent');if(S.sel.has(id))setTimeout(()=>sh.close(),260)}}
sh.addEventListener('close',()=>{D.documentElement.style.overflow='';if(popOn)popMount()});sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.x'))sh.close()});

// ——— 3D-показ ———
const GL=(()=>{try{const c=D.createElement('canvas');return !!c.getContext('webgl2')}catch(e){return false}})(),WD=$('.ws path').getAttribute('d');if(!GL)D.documentElement.classList.add('no3');let popOn=0;
function popInfo(){const a=by[S.pop];$('#vi').innerHTML=`<h3>${x(a.n)}</h3><p>${x(a.f)}</p>`;$('#vpr').innerHTML=`<b>${money(a.p)}</b> ${t('per')}`;$$('[data-pop]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pop===S.pop));$('#vps').src=`i/${S.pop}_c.webp`}
async function popMount(){if(!GL)return;try{const v=await viewer();v.mount($('#vw'));await v.show(S.pop);if(!sh.open)$('#vw').classList.add('on')}catch(e){}}

// ——— рулетка ———
const tp=$('#tp'),tc=$('#tpc'),tx=tc.getContext('2d');let tv=1,tt=1,drag=null,traf=0;
function tape(){const w=tp.clientWidth,h=tp.clientHeight,r=Math.min(2.5,devicePixelRatio||1);if(tc.width!==Math.round(w*r)){tc.width=Math.round(w*r);tc.height=Math.round(h*r)}tx.setTransform(r,0,0,r,0,0);tx.clearRect(0,0,w,h);
 const im=$('img',tp),mm=h/90,mx=im.offsetLeft+8.4*mm,cy=h/2+24.1*mm,hh=8.5*mm,P0=w<700?50:64,x0=mx-tv*P0,y0=cy-hh,y1=cy+hh;
 tx.save();tx.shadowColor='#0007';tx.shadowBlur=9;tx.shadowOffsetY=5;tx.fillStyle='#eceee9';tx.fillRect(Math.max(-20,x0),y0,mx-Math.max(-20,x0),2*hh);tx.restore();
 const g=tx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#c9ccc6');g.addColorStop(.2,'#f0f2ed');g.addColorStop(.55,'#fdfefb');g.addColorStop(1,'#d4d7d1');tx.fillStyle=g;const L0=Math.max(-20,x0);tx.fillRect(L0,y0,mx-L0,2*hh);
 tx.textBaseline='middle';const n0=Math.max(0,Math.floor((L0-x0)/P0)-1),n1=Math.min(40,Math.ceil(tv)+1);
 for(let n=n0;n<=n1;n++){const X=x0+n*P0;for(let k=0;k<10;k++){const a=X+k*P0/10;if(a>mx||a<L0||n+k/10>n1)continue;tx.fillStyle='#14181b';tx.fillRect(a-.6,y0,k?1.1:1.8,hh*(k===5?.72:k?.44:1.0));}
  if(n>0&&X<mx+20){const dsc=DISC.find(d=>d[0]===n);if(dsc){tx.fillStyle='#0f45b4';tx.fillRect(X-P0*.5,y1-hh*.62,P0,hh*.62);tx.fillStyle='#fff';tx.font=`700 ${hh*.62}px RF,Arial`;tx.textAlign='center';tx.fillText('−'+dsc[1]*100+'%',X,y1-hh*.28)}
   tx.fillStyle='#14181b';tx.textAlign='left';tx.save();tx.translate(X+4,cy-hh*(dsc?.16:-.18));tx.scale(1,.78);tx.font=`760 ${hh*(dsc?1.02:1.3)}px RF,Arial`;tx.fillText(n,0,0);tx.restore()}}
 if(x0>-20){const q=tx.createLinearGradient(x0-7,0,x0+16,0);q.addColorStop(0,'#6f777a');q.addColorStop(.25,'#e4e8ea');q.addColorStop(1,'#9aa2a5');tx.fillStyle=q;tx.fillRect(x0-1,y0+1.5,16,2*hh-3);tx.fillStyle='#8b9396';tx.fillRect(x0-6,y0-2,6,2*hh+hh*.9);tx.fillStyle='#59605f';for(const v of [-.4,.4]){tx.beginPath();tx.arc(x0+8,cy+v*hh,1.8,0,7);tx.fill()}}
 const sg=tx.createLinearGradient(mx-26,0,mx,0);sg.addColorStop(0,'#0000');sg.addColorStop(1,'#0008');tx.fillStyle=sg;tx.fillRect(mx-26,y0,26,2*hh)}
function tstep(){traf=0;if(!drag){const d=tt-tv;tv+=d*.2;if(Math.abs(d)<.004)tv=tt;else traf=requestAnimationFrame(tstep)}tape()}
const tgo=()=>{if(!traf)traf=requestAnimationFrame(tstep)};
function setDays(n,go=1){n=cl(n,1,30);if(n!==S.days){S.days=n;if(navigator.vibrate&&drag)try{navigator.vibrate(5)}catch(e){}sync()}if(go){tt=n;tgo()}}
tp.addEventListener('pointerdown',e=>{drag={x:e.clientX,v:tv,id:e.pointerId,m:0};tp.setPointerCapture(e.pointerId)});
tp.addEventListener('pointermove',e=>{if(!drag)return;const P0=tp.clientWidth<700?50:64;let v=drag.v-(e.clientX-drag.x)/P0;v=v<1?1-(1-v)*.3:v>30?30+(v-30)*.3:v;tv=v;setDays(Math.round(v),0);tgo()});
for(const n of ['pointerup','pointercancel'])tp.addEventListener(n,()=>{if(drag){drag=null;tt=S.days;tgo()}});
tp.addEventListener('keydown',e=>{const k={ArrowLeft:1,ArrowUp:1,ArrowRight:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();setDays(S.days+k)}});

// ——— заявка ———
$('#fm').addEventListener('submit',e=>{e.preventDefault();const c=calc(),er=$('#er');if(!c.it.length){er.textContent=t('no');$('#pk').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});return}
 const a=plus(S.start),n=clean($('#nm').value,40),m=L.i?`Сәлеметсіз бе! Жалға алғым келеді:\n${c.it.map(i=>'• '+x(i.n)).join('\n')}\n\n${date(a)} бастап ${days(S.days)}\n${S.dlv?'Жеткізіп беріңіз':'Өзім аламын'}\nСайт бойынша барлығы: ${money(c.tot)}${n?`\nАтым: ${n}`:''}`:`Здравствуйте! Хочу взять в аренду:\n${c.it.map(i=>'• '+x(i.n)).join('\n')}\n\nС ${date(a)} на ${days(S.days)}\n${S.dlv?'Нужна доставка':'Заберу сам'}\nИтого по сайту: ${money(c.tot)}${n?`\nМеня зовут ${n}`:''}`;
 if(!WA){er.textContent=t('noWa');return}er.textContent='';open(wl(m.replace(/\u00a0/g,' ')),'_blank','noopener')});

// ——— подсказки ———
function qaShow(i){$$('[data-qa]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.qa===i));const a=QA[i],r=$('#qr');r.innerHTML=`<img src="i/${a[2]}_c.webp" width="320" height="400" alt="" loading="lazy"><p>${x(a[1])}</p>`;if(!RM&&r.animate)r.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})}
let sqn=2;function sq(){const g=$('#sq');if(!g.children.length)g.innerHTML=Array.from({length:25},(_,i)=>`<button type="button" data-sq="${i+1}" aria-label="${i+1}"></button>`).join('');[...g.children].forEach((b,i)=>b.classList.toggle('on',i<sqn));$('#sqt').innerHTML=L.i?`<b>${days(sqn)}: ${money(sqn*4000)}</b><br>${sqn<25?`Жаңасынан ${money(100000-sqn*4000)} үнемдейсіз`:'Осы жерден бастап сатып алған тиімді'}`:`<b>${days(sqn)}: ${money(sqn*4000)}</b><br>${sqn<25?`Экономия ${money(100000-sqn*4000)} против покупки`:'С этого дня выгоднее купить'}`}

// ——— документы ———
let docShots={};const putShot=(k,u)=>{const d=$(`[data-doc="${k}"] .dp`);if(d)d.innerHTML=`<img src="${u}" alt="">`};
const zm=$('#zm');function zoom(b){const r=b.getBoundingClientRect(),c=D.createElement('div');c.className='dp';c.innerHTML=b.innerHTML;$('#zi').replaceChildren(c);zm.showModal();const z=c.getBoundingClientRect();if(!RM){c.animate([{transformOrigin:'0 0',transform:`translate(${r.left-z.left}px,${r.top-z.top}px) scale(${r.width/z.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.85,.2,1)'});zm.animate([{backgroundColor:'#0c0f1100'},{backgroundColor:'#0c0f11e6'}],{duration:320})}zm._r=b}
function unzoom(){const b=zm._r,c=$('.dp',zm);if(RM||!b||!c){zm.close();return}const r=b.getBoundingClientRect(),z=c.getBoundingClientRect();zm.animate([{backgroundColor:'#0c0f11e6'},{backgroundColor:'#0c0f1100'}],{duration:300,fill:'forwards'});c.animate([{transformOrigin:'0 0',transform:'none'},{transformOrigin:'0 0',transform:`translate(${r.left-z.left}px,${r.top-z.top}px) scale(${r.width/z.width})`}],{duration:320,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=()=>{zm.close();zm.getAnimations().forEach(a=>a.cancel())}}
zm.addEventListener('click',unzoom);zm.addEventListener('cancel',e=>{e.preventDefault();unzoom()});

// ——— нажатия ———
D.addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;
 if(b=c('[data-l]')){L.i=+b.dataset.l;try{localStorage.setItem('inst-l',L.i)}catch(e){}lang()}
 else if(b=c('[data-add]')){const a=b.closest('.t');toggle(b.dataset.add,$('.ph',a))}
 else if(b=c('[data-open]'))open3(b.dataset.open);
 else if(b=c('[data-cat]')){S.cat=b.dataset.cat;filter();b.scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'})}
 else if(b=c('[data-md]')){S.mode=b.dataset.md;if(S.mode==='j'&&!S.job)S.job='j1';filter()}
 else if(b=c('[data-job]')){S.job=b.dataset.job;filter();b.scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'})}
 else if(c('#kb')){const j=JOBS.find(j=>j.id===S.job);j.t.filter(i=>!S.sel.has(i)).forEach((i,n)=>setTimeout(()=>toggle(i,$(`.t[data-id="${i}"] .ph`),1),n*170))}
 else if(b=c('[data-pop]')){S.pop=b.dataset.pop;$('#vw').classList.remove('on');popInfo();sync();popMount();b.scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'})}
 else if(c('#pbt'))toggle(S.pop,null);
 else if(b=c('[data-pick]'))toggle(b.dataset.pick,null);
 else if(b=c('[data-st]')){S.start=+b.dataset.st;sync()}else if(b=c('[data-g]')){S.dlv=+b.dataset.g;sync()}
 else if(c('#mn'))setDays(S.days-1);else if(c('#ps'))setDays(S.days+1);
 else if(b=c('[data-qa]'))qaShow(+b.dataset.qa);else if(b=c('[data-sq]')){sqn=+b.dataset.sq;sq()}
 else if((b=c('.dp'))&&!c('#zm'))zoom(b);
 else if(b=c('a[href^="#"]')){const h=b.getAttribute('href'),el=h==='#top'?D.body:$(h);if(el){e.preventDefault();const y=h==='#top'?0:el.getBoundingClientRect().top+scrollY-(innerWidth<1040?40:50);scrollTo({top:y,behavior:RM||Math.abs(y-scrollY)>6000?'auto':'smooth'})}}
 else if(b=c('summary')){const d=b.parentElement,w=$('div',d);if(RM||!w.animate)return;e.preventDefault();if(d.open){const a=w.animate([{height:w.offsetHeight+'px'},{height:0}],{duration:240,easing:'ease'});a.onfinish=()=>d.open=false}else{d.open=true;w.animate([{height:0},{height:w.offsetHeight+'px'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})}}});
D.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.s[role]')){e.preventDefault();open3(e.target.dataset.open)}});
D.addEventListener('change',e=>{const i=e.target;if(i.type==='file'&&i.files[0]){const k=i.closest('[data-doc]').dataset.doc;docShots[k]=URL.createObjectURL(i.files[0]);putShot(k,docShots[k])}});

// ——— прокрутка: фильм, дорога, шапка ———
const film=$('#top'),st=$('.st'),he=$('.he'),cps=$$('.cp'),vg=$('.vg'),ln=$('.ln'),rd=$('#rd'),tr=$('#tr'),vn=$('#vn'),wls=$$('.wl'),dash=$('.fl i'),hd=$('.hd'),wa=$('.wa'),ba=$('.ba');
let stage=null,fp=0,lastY=0,dirty=1,px=0,py=0,qx=0,qy=0,ent=0,loopOn=0,tilt0=null;const rng=(a,b)=>{const r=a.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight),0,1)};
const secs=$$('[data-h]');
function chrome(){const y=scrollY,m=28;let h='l';for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=m&&r.bottom>m){h=s.dataset.h;break}}if(h==='f')h=fp<.075?'a':'d';hd.classList.toggle('inv',h==='d');hd.classList.toggle('sol',h==='l');
 const vis=id=>{const r=$(id).getBoundingClientRect();return r.top<innerHeight*.72&&r.bottom>innerHeight*.2},past=film.getBoundingClientRect().bottom<innerHeight*.9,c=vis('#calc'),f=$('.ft').getBoundingClientRect().top<innerHeight*.86;const bar=S.sel.size>0&&!c&&!f&&past;ba.classList.toggle('on',bar);D.documentElement.style.setProperty('--bar',bar?'72px':'0px');wa.classList.toggle('on',past&&!c&&!f&&!!WA&&$('.pl').getBoundingClientRect().top>innerHeight*.92)}
function road(){const r=rd.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=rng(rd),vw=innerWidth/100,wide=innerWidth>=1040,pad=wide?62:100,step=wide?34:innerWidth>=720?52:86,X=(pad+step*3-(wide?20:4))*vw*p,w=vn.offsetWidth;
 tr.style.transform=`translate3d(${-X}px,0,0)`;const inn=1-Math.pow(1-cl(p/.16,0,1),3),vx=-w*1.05+(w*1.05+(wide?6:3)*vw)*inn+cl((p-.93)/.07,0,1)*0;const b=Math.sin(X*.045)*.7;vn.style.transform=`translate3d(${vx}px,0,0)`;$('.bd').style.transform=`translateY(${b}px)`;const a=(X+vx)/(w*.1167*Math.PI)*360;wls.forEach(i=>i.firstChild.style.transform=`rotate(${a}deg)`);dash.style.backgroundPosition=`${-X}px 0`}
function filmUI(){if(film.classList.contains('flat'))return;const s=fp;he.style.opacity=cl(1-(s-.012)/.045,0,1);he.style.transform=`translate3d(0,${-s*innerHeight*5}px,0)`;he.style.visibility=s>.06?'hidden':'';
 let on=-1;if(s>.085&&s<.2)on=0;else if(s>=.955)on=6;else if(s>.275&&s<.875){const k=cl((s-.33)/.5,0,1)*4,j=Math.round(k);if(Math.abs(k-j)<.34)on=j+1}
 cps.forEach((c,i)=>c.classList.toggle('on',i===on));vg.style.opacity=cl((s-.07)/.05,0,1);
 if(stage&&on>0&&on<6){const [ax,ay]=stage.anchor(on-1),c=cps[on],r=c.getBoundingClientRect(),sr=st.getBoundingClientRect(),x1=r.left+4,y1=r.top-sr.top-14,x2=cl(ax,20,innerWidth-20);ln.innerHTML=`<path d="M${x1} ${y1}L${x1} ${Math.min(y1-16,ay)}L${x2} ${ay}"/><circle cx="${x2}" cy="${ay}" r="4.5"/>`;ln.style.opacity=1}else ln.style.opacity=0}
function onScroll(){fp=rng(film);dirty=1;const y=scrollY;hd.classList.toggle('hid',y>lastY+4&&y>innerHeight*.5&&!sh.open?true:y<lastY-4?false:hd.classList.contains('hid'));lastY=y;chrome();road();if(!stage)filmUI();kick()}
addEventListener('scroll',onScroll,{passive:true});
let ro=0;addEventListener('resize',()=>{cancelAnimationFrame(ro);ro=requestAnimationFrame(()=>{fit();onScroll();tape();side()})});
// место инструмента на первом экране считаем от настоящей высоты текста: пикселей на мм и где ось
let HP=null;function plan(){const w=st.clientWidth,h=st.clientHeight,land=w/h>1.05;if(land){const hv=Math.max(700,900*h/w);const sc=h/hv,rg=D.createRange();rg.selectNodeContents($('.he h1').firstElementChild);HP={sc,x:Math.max(w*.66,Math.min(w*.76,rg.getBoundingClientRect().right+24+245*sc)),y:h/2-52*sc}}else{const b=$('.he h1').offsetTop+$('.he h1').offsetHeight+10,sc=Math.min((h-b-14)/566,w/372);HP={sc,x:w*.672,y:b+222*sc+Math.max(0,(h-b-14-566*sc)*.45)}}
 $('.ws')?.classList.toggle('one',!land);const D0=h/HP.sc/2/Math.tan(Math.PI/18),k=D0/(D0+62),v=$('.ws');if(v){const s=HP.sc*k,X=w/2+(HP.x-w/2)*k,Y=h/2+(HP.y-h/2)*k;v.style.transform=`translate(${X-1000*s}px,${Y-620*s}px) scale(${s})`;v.classList.add('on')}return HP}
let fw=0,fh=0;function fit(){const w=st.clientWidth,h=st.clientHeight;if(!stage){plan();return}if(w===fw&&Math.abs(h-fh)<4)return;fw=w;fh=h;stage.st.hp=plan();stage.size(w,h,dpr());dirty=1;kick()}
let kD=1;const dpr=()=>{const d=devicePixelRatio||1,wide=innerWidth>=900;return cl(d,wide?1.4:1,wide?2:2.2)*kD};
let lt=0,fc=0,ft=0;
function loop(now){loopOn=0;if(!stage)return;const r=film.getBoundingClientRect();if(r.bottom<-50||D.hidden){lt=0;return}const dt=lt?Math.min(.05,(now-lt)/1000):.016;lt=now;
 px+=(qx-px)*Math.min(1,dt*7);py+=(qy-py)*Math.min(1,dt*7);const mv=Math.abs(qx-px)+Math.abs(qy-py)>.0015;if(ent<1){ent=Math.min(1,ent+dt/1.15);dirty=1}
 stage.st.s=fp;stage.st.px=px;stage.st.py=py;stage.st.enter=ent;
 if(dirty||mv||stage.st.run>.01){const t0=performance.now();stage.render(RM?0:dt);filmUI();dirty=0;if(ent>=1&&fc<40){fc++;ft+=now-(loop.p||now);if(fc===40&&ft/40>30&&kD>.6){kD*=.78;stage.size(fw,fh,dpr());fc=0;ft=0;dirty=1}}}loop.p=now;
 if(dirty||mv||ent<1||(!RM&&stage.st.run>.01))kick();else lt=0}
function kick(){if(!loopOn&&stage){loopOn=1;requestAnimationFrame(loop)}}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){qx=e.clientX/innerWidth*2-1;qy=e.clientY/innerHeight*2-1;kick();lvl(qx*.9)}},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;if(!tilt0)tilt0=[e.gamma,e.beta];tilt0[0]+=(e.gamma-tilt0[0])*.01;tilt0[1]+=(e.beta-tilt0[1])*.01;const nx=cl((e.gamma-tilt0[0])/22,-1,1),ny=cl((e.beta-tilt0[1])/22,-1,1);if(Math.abs(nx-qx)+Math.abs(ny-qy)>.012){qx=nx;qy=ny;if(fp<.2)kick()}lvl(cl(e.gamma/20,-1,1))},{passive:true});

// название на борту: самый крупный кегль, при котором оно помещается
function side(){const b=$('.bn'),n=BRAND(),w=b.clientWidth,h=b.clientHeight;if(!w)return;const c=(side.c||(side.c=D.createElement('canvas').getContext('2d')));c.font='800 100px RF,Arial';const ms=s=>c.measureText(s).width*.93,v=[[n]],ws=n.split(' ');for(let i=1;i<ws.length;i++)v.push([ws.slice(0,i).join(' '),ws.slice(i).join(' ')]);let bs=0,bv=v[0];for(const q of v){const z=Math.min(w/Math.max(...q.map(ms))*100,h/(q.length*.96),w*.24);if(z>bs*1.02){bs=z;bv=q}}b.textContent=bv.join('\n');b.style.fontSize=bs+'px'}
// ——— уровень ———
const touch=matchMedia('(pointer:coarse)').matches,DO=window.DeviceOrientationEvent,ios=touch&&DO&&typeof DO.requestPermission==='function';$('#wp').dataset.t=ios?'wPi':touch?'wPt':'wP';if(ios)$('#lv').addEventListener('click',()=>DO.requestPermission().catch(()=>{}));
let bx=0,bv=0,bt=0,lr=0,lon=0,lm=0;const bub=$('.vl i'),bxw=$('.lv .bx');function lvl(v){if(!lon)return;bt=v;if(!lm){lm=1;requestAnimationFrame(lst)}}
function lst(){const f=-(bt)*1.0-bx;bv+=f*.05;bv*=.90;bx+=bv;bt*=.965;lr+=(bt*1.6-lr)*.12;const k=cl(bx,-1.25,1.25);bub.style.transform=`translateX(${k*118}%) scaleX(${1+Math.min(.18,Math.abs(bv)*1.2)})`;bxw.style.transform=`rotate(${lr}deg)`;if(Math.abs(bv)+Math.abs(bx)+Math.abs(bt)>.004)requestAnimationFrame(lst);else lm=0}
let ly=0;addEventListener('scroll',()=>{const d=scrollY-ly;ly=scrollY;if(lon&&!lm&&Math.abs(d)>2)lvl(cl(d/60,-1,1)*.8);else if(lon)bt=cl(bt+d/900,-1,1)},{passive:true});

// ——— бирки качаются ———
const rvs=$('#rvs');let rl=0,ra=0,rm=0,rw=0;function sway(){const d=rvs.scrollLeft-rl;rl=rvs.scrollLeft;rw+=(cl(-d*.22,-9,9)-ra)*.11;rw*=.9;ra+=rw;$$('.tg',rvs).forEach((e,i)=>e.style.setProperty('--r',(ra*(1+(i%3-1)*.22)).toFixed(2)+'deg'));if(Math.abs(ra)+Math.abs(rw)>.03||Math.abs(d)>.2)requestAnimationFrame(sway);else rm=0}
const swing=()=>{if(!rm&&!RM){rm=1;requestAnimationFrame(sway)}};rvs.addEventListener('scroll',swing,{passive:true});
{let g=null;rvs.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){g={x:e.clientX,l:rvs.scrollLeft};rvs.style.scrollSnapType='none'}});addEventListener('pointermove',e=>{if(g)rvs.scrollLeft=g.l-(e.clientX-g.x)});addEventListener('pointerup',()=>{if(g){g=null;rvs.style.scrollSnapType=''}})}

// ——— появление ———
const io=new IntersectionObserver(es=>es.forEach(e=>{const n=e.target;if(n.id==='lv'){lon=e.isIntersecting;if(lon)lvl(.9);return}if(!e.isIntersecting)return;if(n.id==='vw'){popOn=1;popMount();io.unobserve(n);return}if(n.id==='map'){io.unobserve(n);import('./map.js').then(m=>m.show(n,{pt:PT,addr:ADDR})).catch(()=>{});return}if(n.id==='rv0'&&!RM){rw=1.6;swing()}n.classList.add('on');io.unobserve(n)}),{rootMargin:'0px 0px -12% 0px',threshold:.12});
function bind(){const m={map:'400px'};$$('.sc,.bk,.ck,.cht,.ad').forEach(e=>{e.classList.contains('on')||io.observe(e)});if(!bind.d){bind.d=1;io.observe($('#lv'));io.observe($('#rv0'));const f=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){f.unobserve(e.target);if(e.target.id==='vw'){popOn=1;popMount()}else import('./map.js').then(m=>m.show(e.target,{pt:PT,addr:ADDR,kz:L.i})).catch(()=>{e.target.innerHTML=`<div class="mapoff"><svg viewBox="-250 -240 330 600"><path fill-rule="evenodd" d="${WD}"/></svg></div>`})}}),{rootMargin:'500px'});f.observe($('#vw'));f.observe($('#map'))}const sc=$('.sc');if(sc&&!sc._d){sc._d=1;$$('.s path',sc).forEach((p,i)=>p.style.transitionDelay=i*90+'ms')}else $$('.s path').forEach((p,i)=>p.style.transitionDelay=i*90+'ms')}

lang(1);sq();tape();plan();onScroll();document.fonts&&document.fonts.ready.then(()=>{tape();side();fw=0;fit()});$('#tp img').addEventListener('load',tape);
// живая сцена грузится после текста; если 3D нет, стоит готовый снимок
const still=()=>{const i=new Image;i.className='still';i.src=innerWidth/innerHeight>1.05?'i/still-w.webp':'i/still.webp';i.alt='';$('#cv').replaceWith(i);$('.ws').remove();film.classList.add('flat');chrome()};
if(GL){const go=async()=>{try{const [m,w]=await Promise.all([import('./stage.js'),fetch('m/wall.json').then(r=>r.json()),document.fonts.load('800 60px RF',BRAND())]);stage=await m.createStage({canvas:$('#cv'),base:'m/',wall:w,name:BRAND(),lite:innerWidth<900});fit();ent=RM?1:0;stage.st.enter=ent;stage.st.s=fp;stage.render(.016);st.classList.add('live');if(fp>.05)ent=1;kick();if(innerWidth/innerHeight>1.05&&innerWidth>=1000)stage.neighbour().then(()=>{dirty=1;kick()});window.__stage=stage}catch(e){console.warn(e);still()}};requestAnimationFrame(()=>setTimeout(go,30))}else still();
