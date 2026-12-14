// ---------- персонализация ----------
const Q = new URLSearchParams(location.search);
const clean = (v, n) => String(v || '').replace(/[<>"'`]/g, '').trim().slice(0, n);
const NAME = clean(Q.get('n'), 40) || 'Maison Ambre';
const WA = (Q.get('wa') || '77000000000').replace(/\D/g, '').slice(0, 15) || '77000000000';
const ADDR = clean(Q.get('a'), 90) || 'Алматы, адрес бутика';
const RATE = parseFloat(String(Q.get('r') || '').replace(',', '.')), CNT = parseInt(Q.get('c'), 10);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = v => Math.round(v).toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const initial = (NAME.match(/[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/) || ['A'])[0].toUpperCase();
const plural = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'отзыв' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'отзыва' : 'отзывов'; };

document.title = NAME + ' · Нишевая парфюмерия в Алматы';
$$('[data-name]').forEach(e => e.textContent = NAME);
$$('[data-initial]').forEach(e => e.textContent = initial);
$$('[data-wa]').forEach(a => { a.href = wa(`Здравствуйте! Пишу с сайта ${NAME}. Помогите подобрать аромат.`); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-gis]').forEach(a => a.href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME));
const tel = WA.length === 11 ? `+${WA[0]} ${WA.slice(1, 4)} ${WA.slice(4, 7)} ${WA.slice(7, 9)} ${WA.slice(9)}` : '+' + WA;
$$('[data-tel]').forEach(a => { a.textContent = tel; a.href = 'tel:+' + WA; });
$('#adr').textContent = ADDR;
$('#yr').textContent = new Date().getFullYear();
if (RATE > 0 && RATE <= 5) {
  const rs = RATE.toFixed(1).replace('.', ',');
  $('#rate').style.display = 'flex'; $('#rv1').textContent = '★ ' + rs;
  $('#rv2').textContent = CNT > 0 ? `${CNT} ${plural(CNT)} в 2ГИС` : 'рейтинг в 2ГИС';
  $('#gisR').style.display = 'flex'; $('#gr1').textContent = '★ ' + rs;
  $('#gr2').textContent = CNT > 0 ? `${CNT} ${plural(CNT)} в 2ГИС` : 'рейтинг в 2ГИС';
}

// ---------- лоадер ----------
const ldN = $('#ldN');
ldN.innerHTML = [...NAME].map((c, i) => `<span style="animation-delay:${(i * .05).toFixed(2)}s">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
let ready3d = false, ldDone = false;
const t0 = performance.now();
const ldBar = $('#ldB');
function hideLoader() { if (ldDone) return; ldDone = true; ldBar.style.width = '100%'; setTimeout(() => { $('#ld').classList.add('out'); document.body.classList.add('go'); window.__hero && window.__hero.intro(); setTimeout(() => { if (stg === 0) { $('#feat').classList.remove('off'); $('#dragH').classList.remove('off'); } }, 1600); }, 250); }
(function ldTick() {
  if (ldDone) return;
  const el = performance.now() - t0;
  ldBar.style.width = Math.min(92, el / 18) + '%';
  if ((ready3d && el > 1300) || el > 4200) hideLoader(); else requestAnimationFrame(ldTick);
})();

// ---------- шапка ----------
const top = $('#top');
const onSc = () => top.classList.toggle('sc', scrollY > 40);
addEventListener('scroll', onSc, { passive: true }); onSc();

// ---------- бренды ----------
const BR = ['Creed', 'Xerjoff', 'Kilian Paris', 'Initio', 'Parfums de Marly', 'Louis Vuitton', 'Amouage', 'Roja Parfums', 'Orto Parisi', 'Maison Crivelli', 'Clive Christian', 'Penhaligon’s'];
$('#mqT').innerHTML = [...BR, ...BR].map(b => `<span>${b}</span>`).join('');

// ---------- каталог ----------
const P = [
  { id: 'aventus', b: 'Creed', n: 'Aventus', img: 'creed_aventus', g: 'm', f: 'fresh', v: 100, p: 215000, tag: 'Хит', t: 'Ананас, бергамот, чёрная смородина', h: 'Берёза, жасмин, пачули', s: 'Мускус, дубовый мох, амбра', d: 'Легенда мужской парфюмерии: дымная берёза и сочный ананас. Аромат уверенности.' },
  { id: 'naxos', b: 'Xerjoff', n: '1861 Naxos', img: 'xerjoff_naxos', g: 'u', f: 'orient', v: 100, p: 135000, tag: 'Хит', t: 'Лаванда, бергамот, лимон', h: 'Мёд, корица, жасмин', s: 'Табак, ваниль, бобы тонка', d: 'Медовый табак и сицилийская лаванда. Тёплый, дорогой, узнаваемый шлейф.' },
  { id: 'ril', b: 'Kilian Paris', n: 'Rolling in Love', img: 'kilian_rolling_in_love', g: 'w', f: 'flower', v: 50, p: 165000, t: 'Миндаль, амбретта', h: 'Ирис, тубероза, флёрдоранж', s: 'Мускус, ваниль, бобы тонка', d: 'Нежный пудровый миндаль и ирис. Аромат, в который хочется влюбиться.' },
  { id: 'side', b: 'Initio', n: 'Side Effect', img: 'initio_side_effect', g: 'u', f: 'orient', v: 90, p: 175000, t: 'Ром, корица', h: 'Табак, гедион', s: 'Ваниль', d: 'Ром, табак и ваниль. Тёмный, обволакивающий, для вечера и холодного сезона.' },
  { id: 'delina', b: 'Parfums de Marly', n: 'Delina Exclusif', img: 'pdm_delina_exclusif', g: 'w', f: 'flower', v: 75, p: 205000, tag: 'Новинка', t: 'Личи, грейпфрут, бергамот', h: 'Турецкая роза', s: 'Уд, амбра, ваниль', d: 'Сочная роза с личи на тёплой базе из уда. Женственно и очень стойко.' },
  { id: 'megamare', b: 'Orto Parisi', n: 'Megamare', img: 'orto_parisi_megamare', g: 'u', f: 'fresh', v: 50, p: 125000, t: 'Морские ноты, бергамот', h: 'Водоросли, амбретта', s: 'Амбра, мускус', d: 'Сила океана во флаконе. Один из самых мощных и стойких свежих ароматов.' },
  { id: 'imagination', b: 'Louis Vuitton', n: 'Imagination', img: 'lv_imagination', g: 'm', f: 'fresh', v: 100, p: 245000, t: 'Цитрон, бергамот, апельсин', h: 'Имбирь, корица, нероли', s: 'Чёрный чай, амброксан, гваяк', d: 'Чистый, сияющий цитрус на чёрном чае. Элегантность на каждый день.' },
  { id: 'heaven', b: 'Kilian Paris', n: 'Straight to Heaven', img: 'kilian_straight_to_heaven', g: 'm', f: 'orient', v: 50, p: 160000, t: 'Ром, мускатный орех', h: 'Кедр, пачули', s: 'Ваниль, амбра, мускус', d: 'Выдержанный ром и кедр. Аромат мужчины, который знает, чего хочет.' },
  { id: 'erba', b: 'Xerjoff', n: 'Erba Pura', img: 'xerjoff_erba_pura', g: 'u', f: 'fresh', v: 100, p: 120000, t: 'Апельсин, лимон, бергамот', h: 'Средиземноморские фрукты', s: 'Белый мускус, амбра, ваниль', d: 'Солнечная фруктовая корзина на облаке мускуса. Комплименты гарантированы.' },
  { id: 'smw', b: 'Creed', n: 'Silver Mountain Water', img: 'creed_silver_mountain_water', g: 'u', f: 'fresh', v: 100, p: 190000, t: 'Бергамот, мандарин', h: 'Зелёный чай, чёрная смородина', s: 'Мускус, сандал', d: 'Горный ручей и зелёный чай. Свежесть, которая звучит дорого.' },
  { id: 'ofg', b: 'Initio', n: 'Oud for Greatness', img: 'initio_oud_for_greatness', g: 'u', f: 'orient', v: 90, p: 195000, tag: 'Хит', t: 'Шафран, мускатный орех, лаванда', h: 'Уд', s: 'Пачули, мускус', d: 'Благородный уд с шафраном. Аромат статуса, который чувствуют на расстоянии.' },
  { id: 'attrape', b: 'Louis Vuitton', n: 'Attrape-Rêves', img: 'lv_attrape_reves', g: 'w', f: 'flower', v: 100, p: 245000, t: 'Личи', h: 'Пион, какао', s: 'Пачули, бензоин', d: 'Пион и какао в розовом стекле. Мечтательный и очень тёплый аромат.' },
];
const DEC = p => Math.round(p.p / p.v * 10 * 1.35 / 500) * 500; // цена отливанта 10 мл
const volOpts = p => [{ k: '10', l: '10 мл', pr: DEC(p) }, { k: 'f', l: p.v + ' мл', pr: p.p }];
const sel = {}; P.forEach(p => sel[p.id] = 'f');
const plus = '<svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="1.6"><path d="M9 2v14M2 9h14"/></svg>';
const grid = $('#grid');
grid.innerHTML = P.map(p => `<article class="card rv" data-id="${p.id}" data-g="${p.g}" data-f="${p.f}">
  ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<span class="stock">В наличии</span>
  <div class="ph" data-open><img src="img/${p.img}.webp" alt="${esc(p.b + ' ' + p.n)}" loading="lazy" width="300" height="600"></div>
  <span class="br">${esc(p.b)}</span><h3 data-open>${esc(p.n)}</h3>
  <p class="nts">${esc(p.t)} · ${esc(p.h)} · ${esc(p.s)}</p>
  <div class="vols">${volOpts(p).map(o => `<button type="button" data-v="${o.k}" aria-pressed="${o.k === 'f'}">${o.l}</button>`).join('')}</div>
  <div class="buy"><span class="pr">${money(p.p)}</span><button class="add" type="button" aria-label="Добавить ${esc(p.n)} в корзину">${plus}</button></div>
</article>`).join('');
const byId = id => P.find(p => p.id === id);
grid.addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c) return; const p = byId(c.dataset.id);
  const vb = e.target.closest('[data-v]');
  if (vb) { sel[p.id] = vb.dataset.v; $$('[data-v]', c).forEach(b => b.setAttribute('aria-pressed', b === vb)); $('.pr', c).textContent = money(volOpts(p).find(o => o.k === sel[p.id]).pr); return; }
  if (e.target.closest('.add')) { addP(p, sel[p.id], $('.ph img', c)); return; }
  if (e.target.closest('[data-open]')) openPM(p);
});
if (FINE) grid.addEventListener('pointermove', e => { const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
$$('.chips .chip').forEach(ch => ch.addEventListener('click', () => {
  $$('.chips .chip').forEach(x => x.setAttribute('aria-pressed', x === ch));
  const f = ch.dataset.f; let i = 0;
  $$('.card', grid).forEach(c => {
    const ok = f === 'all' || c.dataset.g === f || c.dataset.f === f;
    c.classList.toggle('hide', !ok);
    if (ok && !REDUCED) { c.animate([{ opacity: 0, transform: 'translateY(30px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: i++ * 60, easing: 'cubic-bezier(.16,.84,.24,1)', fill: 'backwards' }); }
  });
}));

// ---------- карточка товара ----------
const pm = $('#pm'), ov = $('#ov');
let cur = null, curV = 'f', lastFocus = null;
function openPM(p) {
  cur = p; curV = sel[p.id]; lastFocus = document.activeElement;
  $('#pmI').src = `img/${p.img}.webp`; $('#pmI').alt = p.b + ' ' + p.n;
  $('#pmB').textContent = p.b; $('#pmN').textContent = p.n; $('#pmD').textContent = p.d;
  $('#pmY').innerHTML = [['Верхние', p.t], ['Сердце', p.h], ['База', p.s]].map(([a, b]) => `<div><small>${a}</small><span>${esc(b)}</span></div>`).join('');
  const rV = () => { $('#pmV').innerHTML = volOpts(p).map(o => `<button type="button" data-v="${o.k}" aria-pressed="${o.k === curV}">${o.l}${o.k === '10' ? ' · отливант' : ''}</button>`).join(''); $('#pmP').textContent = money(volOpts(p).find(o => o.k === curV).pr); };
  rV(); $('#pmV').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { curV = b.dataset.v; rV(); } };
  pm.classList.add('on'); pm.setAttribute('aria-hidden', 'false'); ov.classList.add('on'); lock(true);
  setTimeout(() => $('#pmX').focus(), 50);
}
function closePM() { if (!pm.classList.contains('on')) return; pm.classList.remove('on'); pm.setAttribute('aria-hidden', 'true'); if (!cart.classList.contains('on')) { ov.classList.remove('on'); lock(false); } lastFocus && lastFocus.focus && lastFocus.focus(); }
$('#pmX').onclick = closePM;
$('#pmA').onclick = () => { addP(cur, curV, $('#pmI')); closePM(); };
function lock(on) { document.documentElement.style.overflow = on ? 'hidden' : ''; }

// ---------- корзина ----------
const KEY = 'pf-cart-' + NAME;
let C = [];
try { C = JSON.parse(localStorage.getItem(KEY)) || []; if (!Array.isArray(C)) C = []; } catch (e) { C = []; }
C = C.filter(i => i && (i.cert ? i.am > 0 : byId(i.id)));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(C)); } catch (e) { } };
const cart = $('#cart'), badge = $('#cartBadge');
const line = i => { if (i.cert) return { t: 'Подарочный сертификат', s: i.to ? i.to : 'Номинал ' + money(i.am), pr: i.am }; const p = byId(i.id), o = volOpts(p).find(x => x.k === i.v); return { t: p.b + ' ' + p.n, s: o.l + (i.v === '10' ? ' · отливант' : ''), pr: o.pr, img: p.img }; };
const total = () => C.reduce((s, i) => s + line(i).pr * i.q, 0);
function renderCart() {
  const n = C.reduce((s, i) => s + i.q, 0);
  badge.textContent = n; badge.classList.toggle('on', n > 0);
  $('#oT').textContent = money(total());
  $('#cartF').style.display = C.length ? '' : 'none';
  $('#cartL').innerHTML = C.length ? C.map((i, k) => { const l = line(i); return `<div class="ci" data-k="${k}"><div class="im${i.cert ? ' cr' : ''}">${i.cert ? esc(initial) : `<img src="img/${l.img}.webp" alt="">`}</div><div class="tt"><b>${esc(l.t)}</b><small>${esc(l.s)}</small><div class="qt"><button type="button" data-q="-1" aria-label="Меньше">−</button><span>${i.q}</span><button type="button" data-q="1" aria-label="Больше">+</button></div></div><div><div class="rp">${money(l.pr * i.q)}</div><button type="button" class="rm" data-rm>Удалить</button></div></div>`; }).join('')
    : `<div class="emp"><b>Корзина пока пуста</b>Выберите аромат в каталоге или возьмите отливант 10 мл, чтобы познакомиться с ним.<br><br><a href="#catalog" class="btn line" id="toCat">В каталог</a></div>`;
  const tc = $('#toCat'); if (tc) tc.onclick = closeCart;
}
$('#cartL').addEventListener('click', e => {
  const r = e.target.closest('.ci'); if (!r) return; const k = +r.dataset.k;
  const q = e.target.closest('[data-q]');
  if (q) { C[k].q = Math.max(1, Math.min(20, C[k].q + +q.dataset.q)); }
  else if (e.target.closest('[data-rm]')) C.splice(k, 1); else return;
  save(); renderCart();
});
function openCart() { lastFocus = document.activeElement; cart.classList.add('on'); cart.setAttribute('aria-hidden', 'false'); ov.classList.add('on'); lock(true); setTimeout(() => $('#cartX').focus(), 50); }
function closeCart() { cart.classList.remove('on'); cart.setAttribute('aria-hidden', 'true'); if (!pm.classList.contains('on')) { ov.classList.remove('on'); lock(false); } lastFocus && lastFocus.focus && lastFocus.focus(); }
$('#cartBtn').onclick = openCart; $('#cartX').onclick = closeCart; $('#toastB').onclick = () => { toastOff(); openCart(); };
ov.onclick = () => { closePM(); closeCart(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { closePM(); closeCart(); } });
let tTo;
const toastOff = () => $('#toast').classList.remove('on');
function toast(t) { $('#toastT').textContent = t; $('#toast').classList.add('on'); clearTimeout(tTo); tTo = setTimeout(toastOff, 3200); }
function fly(img) {
  const btn = $('#cartBtn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
  if (!img || REDUCED) return;
  const a = img.getBoundingClientRect(), b = btn.getBoundingClientRect(); if (!a.width) return;
  const f = img.cloneNode(); f.className = 'fly'; f.removeAttribute('id'); document.body.appendChild(f);
  const w = 70, h = w * (a.height / a.width || 2);
  f.style.left = (a.left + a.width / 2 - w / 2) + 'px'; f.style.top = (a.top + a.height / 2 - h / 2) + 'px';
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  f.animate([{ transform: 'translate(0,0) scale(1.6) rotate(0)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 120}px) scale(1) rotate(-20deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(-40deg)`, opacity: .3 }], { duration: 900, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => f.remove();
}
function addP(p, v, img) {
  const ex = C.find(i => i.id === p.id && i.v === v);
  ex ? ex.q = Math.min(20, ex.q + 1) : C.push({ id: p.id, v, q: 1 });
  save(); renderCart(); fly(img); toast(`${p.n} · в корзине`);
}
$$('.dlv button').forEach(b => b.onclick = () => $$('.dlv button').forEach(x => x.setAttribute('aria-pressed', x === b)));
$('#cartF').addEventListener('submit', e => {
  e.preventDefault();
  const n = clean($('#oN').value, 40), ph = $('#oP').value.replace(/[^\d+]/g, '');
  const er = $('#oE');
  if (!C.length) { er.textContent = 'Корзина пуста'; return; }
  if (n.length < 2) { er.textContent = 'Укажите имя'; $('#oN').focus(); return; }
  if (ph.replace(/\D/g, '').length < 10) { er.textContent = 'Укажите номер телефона'; $('#oP').focus(); return; }
  er.textContent = '';
  const d = $('.dlv [aria-pressed=true]').dataset.d;
  const items = C.map((i, k) => { const l = line(i); return `${k + 1}. ${l.t} (${l.s}) × ${i.q} = ${money(l.pr * i.q)}`; }).join('\n');
  const msg = `Здравствуйте! Хочу оформить заказ на сайте ${NAME}:\n\n${items}\n\nИтого: ${money(total())}\nПолучение: ${d}\nИмя: ${n}\nТелефон: ${ph}`;
  window.open(wa(msg), '_blank', 'noopener');
});
renderCart();

// ---------- сертификат ----------
const cert = $('#cert'); let gAm = 50000, amShown = 50000;
$('#cNo').textContent = '№ ' + String(Math.floor(Math.random() * 9000) + 1000);
$$('[data-am]').forEach(b => b.onclick = () => {
  $$('[data-am]').forEach(x => x.setAttribute('aria-pressed', x === b));
  const from = amShown, to = +b.dataset.am, t1 = performance.now(); gAm = to;
  const st = now => { const k = Math.min(1, (now - t1) / 700), e = 1 - Math.pow(1 - k, 3); amShown = from + (to - from) * e; $('#cAm').textContent = money(Math.round(amShown / 1000) * 1000); if (k < 1) requestAnimationFrame(st); };
  REDUCED ? $('#cAm').textContent = money(to) : requestAnimationFrame(st);
  if (!REDUCED) cert.animate([{ filter: 'brightness(1.6)' }, { filter: 'brightness(1)' }], { duration: 700 });
});
$('#gTo').addEventListener('input', e => { const v = clean(e.target.value, 28); $('#cTo').textContent = v || 'Для самого близкого человека'; });
$('#gAdd').onclick = () => {
  const to = clean($('#gTo').value, 28);
  const ex = C.find(i => i.cert && i.am === gAm && i.to === to);
  ex ? ex.q++ : C.push({ cert: 1, am: gAm, to, q: 1 }); save(); renderCart();
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  toast('Сертификат · в корзине');
};
if (FINE && !REDUCED) {
  const cw = $('.cw');
  cw.addEventListener('pointermove', e => {
    const r = cert.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    cert.classList.remove('idle'); cert.style.setProperty('--ry', ((x - .5) * 28).toFixed(2) + 'deg'); cert.style.setProperty('--rx', ((.5 - y) * 20).toFixed(2) + 'deg');
    cert.style.setProperty('--sx', (x * 100).toFixed(1) + '%'); cert.style.setProperty('--sy', (y * 100).toFixed(1) + '%');
  });
  cw.addEventListener('pointerleave', () => { cert.style.removeProperty('--rx'); cert.style.removeProperty('--ry'); setTimeout(() => cert.classList.add('idle'), 900); });
}

// ---------- отзывы ----------
const RV = [
  ['Айгерим', 'Купила Delina Exclusif', 'Сначала взяла отливант 10 мл, носила неделю и влюбилась. Потом вернулась за флаконом. Консультант очень точно попала в мой вкус.'],
  ['Тимур', 'Creed Aventus', 'Привезли в тот же вечер, упаковка как в Европе. Проверил код партии, всё оригинал. Теперь беру ароматы только здесь.'],
  ['Дана', 'Подарочный сертификат', 'Дарила сертификат маме на юбилей. Коробка шикарная, мама выбрала аромат сама и осталась в восторге.'],
  ['Арман', 'Xerjoff Naxos', 'Искал тёплый аромат на зиму. Дали понюхать на блоттерах штук десять, подобрали Naxos. Комплименты каждый день.'],
  ['Мадина', 'Kilian, LV', 'Самый красивый бутик в Алматы, хочется приходить просто за атмосферой. Цены честные, есть отливанты почти всех ароматов.'],
  ['Ерлан', 'Initio Oud for Greatness', 'Заказывал через WhatsApp, ответили за пару минут, всё объяснили по нотам. Шлейф держится до утра.'],
];
$('#rail').innerHTML = RV.map(([n, w, t]) => `<figure class="rc rv" style="margin:0"><span class="st" aria-label="5 из 5">★★★★★</span><q>${esc(t)}</q><figcaption class="wh"><span class="av">${esc(n[0])}</span><span>${esc(n)}<small>${esc(w)}</small></span></figcaption></figure>`).join('');
const rail = $('#rail');
const step = d => { const c = $('.rc', rail); rail.scrollBy({ left: d * (c.offsetWidth + 18), behavior: REDUCED ? 'auto' : 'smooth' }); };
$('#rPrev').onclick = () => step(-1); $('#rNext').onclick = () => step(1);
rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
rail.tabIndex = 0;

// ---------- FAQ ----------
const FAQ = [
  ['Это точно оригинал?', 'Да. Мы работаем только с официальными дистрибьюторами, на каждом флаконе можно проверить код партии. Подделки и «тестеры без коробки» не продаём.'],
  ['Что такое отливант?', 'Это 10 мл оригинального аромата, перелитые из флакона в фирменный атомайзер. Удобно, чтобы поносить аромат несколько дней, взять в дорогу или собрать коллекцию.'],
  ['Можно понюхать перед покупкой?', 'Конечно. Приходите в бутик: подберём аромат на блоттерах и на коже. Если не можете приехать, возьмите отливант.'],
  ['Как доставка и оплата?', 'Доставляем по Алматы в день заказа, в регионы Казахстана отправляем службой доставки. Оплата Kaspi, переводом или наличными при получении.'],
  ['Как работает подарочный сертификат?', 'Выбираете номинал, мы оформляем сертификат в подарочной коробке и доставляем. Его можно потратить на любые ароматы в течение 12 месяцев.'],
  ['Можно вернуть аромат?', 'Запечатанный флакон надлежащего качества не подлежит обмену и возврату. Поэтому до покупки предлагаем протестировать аромат в бутике или взять отливант.'],
];
$('#qa').innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="an"><p>${esc(a)}</p></div></details>`).join('');
$$('#qa details').forEach(d => {
  const s = $('summary', d), an = $('.an', d);
  s.addEventListener('click', e => {
    if (REDUCED) return; e.preventDefault();
    if (d.open) { an.style.height = an.scrollHeight + 'px'; requestAnimationFrame(() => an.style.height = '0px'); setTimeout(() => { d.open = false; an.style.height = ''; }, 600); }
    else { d.open = true; const h = an.scrollHeight; an.style.height = '0px'; requestAnimationFrame(() => an.style.height = h + 'px'); setTimeout(() => an.style.height = '', 650); }
  });
});

// ---------- появление при скролле ----------
$$('.why .dr, .map .dr').forEach(p => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength() + 2)); } catch (e) { } });
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
$$('.rv, .map').forEach((el, i) => { if (el.classList.contains('card') || el.classList.contains('rc')) el.style.transitionDelay = ((i % 4) * .08) + 's'; io.observe(el); });

// ---------- герой: сцены при скролле ----------
const hero = $('#hero'), pans = [$('#p0'), $('#p1'), $('#p2'), $('#p3')];
let stg = 0, prog = 0;
function heroScroll() {
  const r = hero.getBoundingClientRect(), span = r.height - innerHeight;
  prog = Math.min(1, Math.max(0, -r.top / span));
  const s = prog < .19 ? 0 : prog < .44 ? 1 : prog < .69 ? 2 : 3;
  if (s !== stg) { stg = s; pans.forEach((p, i) => p.classList.toggle('on', i === s)); $('#progN').textContent = '0' + (s + 1); }
  if (ldDone) { $('#feat').classList.toggle('off', s !== 0); $('#dragH').classList.toggle('off', s !== 0); }
  $('#progT').style.transform = `scaleX(${prog.toFixed(3)})`;
  $('#fab').classList.toggle('hid', prog < .995);
  window.__hero && window.__hero.scroll(prog);
}
addEventListener('scroll', heroScroll, { passive: true }); addEventListener('resize', heroScroll);
heroScroll();

// ---------- 3D ----------
const HERO = ['naxos', 'aventus', 'delina', 'side', 'megamare', 'attrape', 'ofg', 'ril'].map(byId);
const feat = $('#feat'), featS = $('#featS'); let featI = -1, featTo;
function setFeat(i) {
  featI = i; const p = HERO[i]; if (!p) return;
  featS.classList.remove('in'); clearTimeout(featTo);
  featTo = setTimeout(() => { $('#fB').textContent = p.b; $('#fN').textContent = p.n; $('#fP').textContent = money(p.p) + ' · ' + p.v + ' мл'; featS.classList.add('in'); }, 260);
}
$('#fO').onclick = () => featI >= 0 && openPM(HERO[featI]);
import('./hero.js').then(m => {
  window.__hero = m.init($('#gl'), { items: HERO.map(p => ({ src: `img/${p.img}.webp` })), reduced: REDUCED, onReady: () => { ready3d = true; }, onFront: setFeat });
  if (!window.__hero) { $('#stage').classList.add('nogl'); ready3d = true; }
  else { heroScroll(); if (ldDone) window.__hero.intro(); }
}).catch(() => { $('#stage').classList.add('nogl'); ready3d = true; });
