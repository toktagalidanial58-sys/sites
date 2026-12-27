// Разметка блоков: одна и та же для сборки (русский) и для переключения языка в браузере
import {T,CATS,TOOLS,JOBS,POP,STEPS,REV,QA,DOCS,FAQ,MON} from './data.js';
import SIL from './sil.json';
export const L={i:0};
export const t=k=>T[k][L.i],x=a=>a[L.i];
export const by=Object.fromEntries(TOOLS.map(a=>[a.id,a]));
export const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'),money=n=>num(n)+'\u00a0₸';
export const date=d=>L.i?`${d.getDate()}\u00a0${MON[1][d.getMonth()]}`:`${d.getDate()}\u00a0${MON[0][d.getMonth()]}`;
export const days=n=>L.i?`${n}\u00a0күн`:`${n}\u00a0${n%10===1&&n%100!==11?'день':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'дня':'дней'}`;
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const plus=(n,h)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d};
const spec=a=>a.s.filter((_,i)=>i!==2).map(q=>x(q[1]).replace(/(\d) (?=[а-яёa-z×])/gi,'$1\u00a0')).join(', ');
export const status=(a,live)=>a.b?`<p class="stt no">${live?`${t('back')} ${date(plus(a.b))}`:(L.i?'Жалда':'В аренде')}</p>`:`<p class="stt">${t('free')}</p>`;
export const tile=(a,live,first)=>`<article class="t${a.id==='perf'?' big':''}${a.b?' out':''}" data-id="${a.id}" data-c="${a.c}">
<button class="ph" type="button" data-open="${a.id}" aria-label="${esc(x(a.n))}: ${esc(t('more').toLowerCase())}"><img class="e" ${a.b?`src="i/${a.id}_e.webp"`:`data-src="i/${a.id}_e.webp"`} width="800" height="1000" alt="" loading="lazy" decoding="async">${`<img class="f" ${a.b?`data-src="i/${a.id}.webp"`:`src="i/${a.id}.webp"`} width="800" height="1000" alt="${esc(x(a.n))}" loading="lazy" decoding="async">`}</button>
<div class="in"><h3>${x(a.n)}</h3><p class="sp">${spec(a)}</p><p class="pr"><b>${money(a.p)}</b> ${t('per')}</p>${status(a,live)}<button class="btn rb" type="button" data-add="${a.id}">${a.b?t('book'):t('rent')}</button></div></article>`;
export const tiles=live=>TOOLS.map(a=>tile(a,live)).join('');
export const cats=()=>CATS.map(([k,n],i)=>`<button type="button" data-cat="${k}" aria-pressed="${!i}">${x(n)}</button>`).join('');
export const jobs=()=>JOBS.map(j=>`<button type="button" data-job="${j.id}" aria-pressed="false">${x(j.n)}</button>`).join('');
export const pops=()=>POP.map((k,i)=>`<button type="button" data-pop="${k}" aria-pressed="${!i}"><img src="i/${k}_c.webp" width="320" height="400" alt="" loading="lazy" decoding="async"><span>${x(by[k].n)}</span></button>`).join('');
// длинные слова в узких плитках переносятся по слогам
const hy=s=>s.replace('Бетономешалка','Бетоно\u00adмешалка').replace('Строительный','Строи\u00adтельный').replace('араластырғыш','аралас\u00adтырғыш').replace('Дәнекерлеу','Дәне\u00adкерлеу').replace('шаңсорғышы','шаң\u00adсорғышы').replace('Вибротақта','Вибро\u00adтақта');
export const picks=()=>TOOLS.map(a=>`<button type="button" data-pick="${a.id}" aria-pressed="false"><img src="i/${a.id}_c.webp" width="320" height="400" alt="" loading="lazy" decoding="async"><span>${hy(x(a.n))}</span><b>${money(a.p)}</b></button>`).join('');
// все предметы в одном масштабе
const ORD=['scaf','man','ladder','mixer','plate','comp','gen','vac','breaker','welder','heater','grinder','perf','laser'];
export function line(){let X=60,o='';const G=150,H=3010;for(const k of ORD){const s=SIL.line[k];const n=k==='man'?'175 см':x(by[k].n);o+=`<g class="s${k==='man'?' man':''}" ${k==='man'?'':`data-open="${k}" tabindex="0" role="button"`} transform="translate(${X} ${H-s.h})"><title>${esc(n)}</title><rect x="-60" y="-60" width="${s.w+120}" height="${s.h+60}" fill="none" pointer-events="all"/><path d="${s.d}"/></g>`;X+=s.w+G}
  return `<svg viewBox="0 0 ${X} ${H+20}" style="--w:${X/ (H+20)}" aria-hidden="false">${o}<path class="gr" d="M0 ${H+4}H${X}"/></svg>`}
export const steps=()=>STEPS.map((s,i)=>`<li><b>${i+1}</b><h3>${x(s[0])}</h3><p>${x(s[1])}</p></li>`).join('');
const star=n=>`<span class="st5" role="img" aria-label="${n} / 5">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
export const revs=()=>REV.map(r=>`<li class="tg"><div class="tb"><i class="ho"></i>${star(r[0])}<p>${x(r[1])}</p><div class="who"><img src="i/${r[3]}_c.webp" width="320" height="400" alt="" loading="lazy" decoding="async"><span>${x(r[2])}<small>${t('ex')}</small></span></div></div></li>`).join('');
export const qa=()=>QA.map((q,i)=>`<button type="button" data-qa="${i}" aria-pressed="${!i}">${x(q[0])}</button>`).join('');
export const paper=d=>d.e?`<div class="pp em"><span>${x(d.n)}</span><small>${t('dEm')}</small></div>`:`<div class="pp"><h4>${x(d.n)}</h4><small class="sm">${t('dSm')}</small><dl>${d.r.map(r=>`<dt>${x(r)}</dt><dd></dd>`).join('')}</dl></div>`;
export const docs=()=>DOCS.map(d=>`<figure class="dc" data-doc="${d.k}"><button type="button" class="dp" aria-label="${esc(x(d.n))}">${paper(d)}</button><figcaption><label class="lk">${t('dAdd')}<input type="file" accept="image/*" hidden></label></figcaption></figure>`).join('');
export const faq=()=>FAQ.map(q=>`<details><summary>${x(q[0])}<i></i></summary><div><p>${x(q[1])}</p></div></details>`).join('');
export const wall=()=>`<svg class="ws" viewBox="-1000 -620 1900 1240" aria-hidden="true"><path fill-rule="evenodd" d="${SIL.wall.perf}"/><path class="w2" d="${SIL.wall.grinder}"/><path class="w2" d="${SIL.wall.breaker}"/></svg>`;
