import {RU,KZ} from './text.js';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],P=new URLSearchParams(location.search);
const cut=(k,n)=>(P.get(k)||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
const N=cut('n',40),A=cut('a',90),WA=/^7\d{10}$/.test((P.get('wa')||'').replace(/\D/g,''))?P.get('wa').replace(/\D/g,''):'',R=/^[1-5]([.,]\d)?$/.test(cut('r',3))?cut('r',3).replace('.',','):'',C=/^\d{1,5}$/.test(cut('c',5))?cut('c',5):'';
const KG=[7,15,9,6,14,9,1.5,1],IMG=['radiator','battery','wheel','disc','beam','bars','cans','coil'];
let L,lang='ru',DK=null;try{lang=localStorage.getItem('metall-l')||'ru'}catch{}if(P.get('l')==='kz')lang='kz';
const q=[0,0,0,0,0,0,0,0],pick=new Set([0]);let how=0,road=0,rev=0,mag=-1;
const num=v=>v.toFixed(1).replace('.',','),wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gis=`https://2gis.kz/almaty/search/${encodeURIComponent([N||'прием металлолома',A].filter(Boolean).join(' '))}`;
const set=(s,t)=>$$(s).forEach(e=>e.textContent=t);
function est(){const k=q.reduce((a,v,i)=>a+v*KG[i],0);$('#kg').textContent=num(k);$('#kg').parentNode.classList.toggle('on',k>0);$$('#items li').forEach((e,i)=>{$('b',e).textContent=q[i];$('.mn',e).disabled=!q[i];e.classList.toggle('on',q[i]>0)});
 const b=$('#eb');b.setAttribute('aria-disabled',k?'false':'true');b.href=k?wa(L.msgE(N,q.map((v,i)=>v?`• ${L.I[i][0]}: ${v}`:'').filter(Boolean).join('\n'),num(k))):'#calc';if(k)$('#e0').textContent='';DK&&DK.set(q,k)}
function form(){const t=L.msg(N,[...pick].sort().map(i=>L.F[i].toLowerCase()).join(', '),L.G[how],$('#nm').value.trim().slice(0,40));$('#pv').textContent=t;$('#fb').href=wa(t);$$('#f1 button').forEach((b,i)=>b.setAttribute('aria-pressed',pick.has(i)));$$('#f2 button').forEach((b,i)=>b.setAttribute('aria-pressed',how===i))}
function way(){$$('#at button').forEach((b,i)=>b.setAttribute('aria-pressed',road===i));$('#as').innerHTML=L.A[road].map(t=>`<li>${t}</li>`).join('');$$('#map .rt').forEach((p,i)=>{p.classList.toggle('on',i===road)})}
function slip(d=0){rev=(rev+d+L.R.length)%L.R.length;const r=L.R[rev],s=$('#slip');s.innerHTML=`<p class="sx">${esc(N||L.gen)}<i>${L.ex}</i></p><h3>${r[0]}</h3><dl><div><dt>${L.mat}</dt><dd>${r[1]}</dd></div><div class="w"><dt>${L.net}</dt><dd>${r[2]} ${L.kg}</dd></div></dl><blockquote>${r[3]}</blockquote><p class="wh">${r[4]}</p>`;$('#rn').textContent=`${rev+1} / ${L.R.length}`;if(d){s.classList.remove('pr');void s.offsetWidth;s.classList.add('pr')}}
function magR(i){mag=i;const b=$('#mr');$('strong',b).textContent=i<0?'':L.mR[i][0];$('span',b).textContent=i<0?L.mD:L.mR[i][1];b.className='mr '+(i<0?'':i?'no':'yes');$$('#mb button').forEach((e,j)=>e.setAttribute('aria-pressed',j===i))}
function draw(){L=lang==='kz'?KZ:RU;document.documentElement.lang=lang==='kz'?'kk':'ru';const nm=N||L.gen;document.title=L.title(nm);set('[data-n]',nm);
 $$('[data-t]').forEach(e=>{const v=L[e.dataset.t];if(typeof v==='string')e.textContent=v});$$('[data-al]').forEach(e=>e.setAttribute('aria-label',L[e.dataset.al]));
 $$('#lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));const rt=$('#rate');rt.hidden=!(R&&C&&parseFloat(R.replace(',','.'))>=4);if(!rt.hidden)rt.textContent=L.rate(R,C);
 $('#labs').innerHTML=L.L.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('');
 $('#mb').innerHTML=L.mB.map(t=>`<button type="button">${t}</button>`).join('');magR(mag);
 $('#items').innerHTML=L.I.map(([a,b],i)=>`<li><img src="img/${IMG[i]}.webp" width="360" height="300" alt="" loading="lazy" decoding="async"><div><h3>${a}</h3><p>${b}</p></div><div class="st"><button type="button" class="mn" data-i="${i}" data-d="-1" aria-label="${L.less}: ${a}">−</button><b aria-live="polite">0</b><button type="button" data-i="${i}" data-d="1" aria-label="${L.more}: ${a}">+</button></div></li>`).join('');
 $('#steps').innerHTML=L.S.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('');$('#why').innerHTML=L.W.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 $('#docs').innerHTML=L.D.map(([a,b],i)=>`<li><button type="button" data-d="${i}"><b>${a}</b><span>${b}</span><i>${L.dS}</i></button></li>`).join('');
 $('#faq').innerHTML=L.Q.map(([a,b],i)=>`<details${i?'':' open'}><summary>${a}</summary><p>${b}</p></details>`).join('');
 $('#f1').innerHTML=L.F.map(t=>`<button type="button">${t}</button>`).join('');$('#f2').innerHTML=L.G.map(t=>`<button type="button">${t}</button>`).join('');$('#at').innerHTML=L.aT.map(t=>`<button type="button">${t}</button>`).join('');
 $$('#map text').forEach((e,i)=>e.textContent=L.m[i]);$$('.adr').forEach(e=>e.textContent=A||L.addr);$$('.gis').forEach(e=>e.href=gis);
 const ph=$('#tel');ph.hidden=!WA;if(WA){ph.href='tel:+'+WA;ph.textContent=`+7 ${WA.slice(1,4)} ${WA.slice(4,7)}-${WA.slice(7,9)}-${WA.slice(9)}`}
 est();form();way();slip()}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.l){lang=b.dataset.l;try{localStorage.setItem('metall-l',lang)}catch{}draw();lay&&lay()}
 else if(b.dataset.i){const i=+b.dataset.i;q[i]=Math.max(0,Math.min(99,q[i]+ +b.dataset.d));est()}
 else if(b.id==='eb'&&b.getAttribute('aria-disabled')==='true'){e.preventDefault();$('#e0').textContent=L.e0}
 else if(b.closest('#f1')){const i=[...b.parentNode.children].indexOf(b);pick.has(i)?pick.size>1&&pick.delete(i):pick.add(i);form()}
 else if(b.closest('#f2')){how=[...b.parentNode.children].indexOf(b);form()}
 else if(b.closest('#at')){road=[...b.parentNode.children].indexOf(b);way()}
 else if(b.id==='rp')slip(-1);else if(b.id==='rx')slip(1);
 else if(b.closest('#docs')){const d=L.D[+b.dataset.d],g=$('#dlg');$('h2',g).textContent=d[0];$('p',g).textContent=d[1];$('i',g).textContent=L.dS;g.showModal()}
 else if(b.id==='dx')$('#dlg').close()});
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')e.target.close()});$('#nm').addEventListener('input',form);$('#fm').addEventListener('submit',e=>e.preventDefault());
let lay;draw();
/* 3D подключается отдельно: без него сайт работает на картинках */
const st=$('#stage'),pin=$('#pin'),hero=$('#hero'),so=$('#sort'),li=()=>$$('#labs li'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let prog=0,H3=null;
const sc=()=>{const r=st.getBoundingClientRect(),h=st.offsetHeight-pin.offsetHeight,f=h>0?Math.min(1,Math.max(0,-r.top/h)):0;prog=Math.min(1,Math.max(0,(f-.06)/.66));const a=Math.max(0,1-prog*5);hero.style.opacity=a;hero.style.visibility=a?'visible':'hidden';hero.style.transform=`translateY(${-(1-a)*30}px)`;const b=Math.min(1,Math.max(0,(prog-.74)/.18));so.style.opacity=b;so.style.visibility=b?'visible':'hidden';if(H3)H3.progress(prog);else pin.classList.toggle('s2',prog>.5);$('#fl').classList.toggle('on',$('#calc').getBoundingClientRect().bottom<innerHeight*.5&&$('#ask').getBoundingClientRect().top>innerHeight*.98&&!($('#melt').getBoundingClientRect().top<innerHeight*.6&&$('#melt').getBoundingClientRect().bottom>innerHeight*.75))};
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
const ml=$('#melt'),mp=$('#mp'),mz=$$('.ms>div'),ZT=[.045,.36,.63];let F3=null,fp=0,tc=-1;
const sc2=()=>{const r=ml.getBoundingClientRect(),h=ml.offsetHeight-mp.offsetHeight;fp=h>0?Math.min(1,Math.max(0,-r.top/h)):0;const i=ZT.filter(t=>fp>=t).length;mz.forEach((e,j)=>e.classList.toggle('on',i===j));let t=20;if(F3)t=F3.progress(fp);t=Math.round(t);if(t!==tc){tc=t;$('#tc').textContent=t}$('.tmp').classList.toggle('on',fp>.4&&!!F3)};
addEventListener('scroll',sc2,{passive:true});addEventListener('resize',sc2);sc2();
const see=(el,f,m='0px')=>new IntersectionObserver(e=>f(e[e.length-1].isIntersecting),{rootMargin:m}).observe(el);
(async()=>{try{const t=document.createElement('canvas');if(!(t.getContext('webgl2')))return;
 const E=await import('./engine.js');await document.fonts.ready;
 const h=await E.heap($('#c1'),'img/drop.bin',(p,o)=>{const port=pin.clientWidth/pin.clientHeight<.95;li().forEach((e,i)=>{e.style.transform=port?`translate(${p[i][0]}px,${p[i][1]}px) translateY(-50%)`:`translate(${p[i][0]}px,${p[i][1]}px) translateX(-50%)`;e.style.opacity=o})});
 H3=h;pin.classList.add('live');if(calm||prog>.05)h.end();h.progress(prog);see(pin,v=>h.run(v));addEventListener('resize',()=>h.size());lay=()=>h.progress(prog+.001);
 let M=null;const c2=$('#c2');see(c2,v=>{if(v&&!M){M=E.magnet(c2,magR);$('#mw').classList.add('live');M.run(true);setTimeout(()=>M.go(0),500);let d=false;const mvv=e=>{const r=c2.getBoundingClientRect();M.drag((e.clientX-r.left)/r.width)};c2.addEventListener('pointerdown',e=>{d=true;try{c2.setPointerCapture(e.pointerId)}catch{}mvv(e)});c2.addEventListener('pointermove',e=>d&&mvv(e));['pointerup','pointercancel'].forEach(n=>c2.addEventListener(n,()=>d=false));$('#mb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)M.go([...b.parentNode.children].indexOf(b))});addEventListener('resize',()=>M.size())}else M&&M.run(v)},'100px');
 const Q=await import('./foundry.js'),c4=$('#c4'),c3=$('#c3');
 see($('#calc'),v=>{if(v&&!DK){$('#sw').classList.add('live');DK=Q.desk(c4);est();addEventListener('resize',()=>DK.size())}DK&&DK.run(v)},'200px');
 see(mp,v=>{if(v&&!F3){F3=Q.foundry(c3,N);F3.calm(calm);mp.classList.add('live');sc2();F3.still(fp);addEventListener('resize',()=>F3.size())}if(F3){F3.run(v);sc2()}},'500px');
 window.__m={h,get M(){return M},get F(){return F3},get D(){return DK}};
}catch(e){console.error(e)}})();
$('#mb').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!$('#mw').classList.contains('live'))magR([...b.parentNode.children].indexOf(b))});
