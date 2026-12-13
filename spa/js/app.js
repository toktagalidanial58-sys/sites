import { ART } from './art.js';
// ---------- персонализация ----------
const Q = new URLSearchParams(location.search);
const clean = (v, n) => String(v || '').replace(/[<>"'`]/g, '').trim().slice(0, n);
const NAME = clean(Q.get('n'), 40) || 'Ayla SPA';
const WA = (Q.get('wa') || '77000000000').replace(/\D/g, '').slice(0, 15) || '77000000000';
const RATE = parseFloat(Q.get('r')), CNT = parseInt(Q.get('c'), 10);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = v => v.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const plural = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'отзыв' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'отзыва' : 'отзывов'; };
const initial = (NAME.match(/[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/) || ['S'])[0].toUpperCase();
const GIS = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;

function prepArt(root) { root.classList.remove('drawn'); root.querySelectorAll('.dr').forEach(p => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength() + 2)); } catch (e) { } }); }
document.title = NAME + ' · SPA для женщин в Алматы';
$$('[data-name]').forEach(e => e.textContent = NAME);
$$('[data-initial]').forEach(e => e.textContent = initial);
$$('[data-wa]').forEach(a => { a.href = wa(`Здравствуйте! Пишу с сайта ${NAME}. Хочу записаться на процедуру.`); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-gis]').forEach(a => a.href = GIS);
const tel = WA.length === 11 ? `+${WA[0]} ${WA.slice(1, 4)} ${WA.slice(4, 7)} ${WA.slice(7, 9)} ${WA.slice(9)}` : '+' + WA;
$$('[data-tel]').forEach(a => { a.textContent = tel; a.href = 'tel:+' + WA; });
$('#yr').textContent = new Date().getFullYear();
if (RATE > 0 && RATE <= 5) {
  const r = $('#rate'); r.style.display = 'inline-flex'; $('#rv1').textContent = RATE.toFixed(1).replace('.', ',');
  $('#rv2').textContent = CNT > 0 ? `${CNT} ${plural(CNT)} в 2ГИС` : 'рейтинг в 2ГИС';
  const g = $('#gisR'); g.style.display = 'inline-flex'; $('#gr1').textContent = '★ ' + RATE.toFixed(1).replace('.', ',');
  $('#gr2').textContent = CNT > 0 ? `${CNT} ${plural(CNT)} гостей в 2ГИС` : 'рейтинг в 2ГИС';
}
$('#mapF').src = 'https://maps.google.com/maps?q=' + encodeURIComponent(NAME + ' Алматы') + '&z=15&output=embed';

// ---------- данные (пример) ----------
const SV = [
  { id: 'mas', t: 'Расслабляющий массаж', d: 'Медленный массаж всего тела тёплым маслом. Снимает напряжение в шее и спине.', m: 60, p: 18000, img: 'stones', art: 'stones', bg: '#2a201a', st: '#d8bd8f' },
  { id: 'rit', t: 'SPA-ритуал «Тёплый камень»', d: 'Пилинг, массаж горячими базальтовыми камнями и травяной чай после процедуры.', m: 90, p: 32000, art: 'candle', bg: '#e9dccb', st: '#7a5a40' },
  { id: 'face', t: 'Уход за лицом', d: 'Очищение, массаж лица и маска по типу кожи. Лицо отдохнувшее и сияющее.', m: 60, p: 20000, art: 'drop', bg: '#d9c9b3', st: '#5f4a3c' },
  { id: 'body', t: 'Уход за телом', d: 'Скраб, увлажнение и лёгкий массаж. Кожа гладкая и бархатная.', m: 75, p: 24000, art: 'leaf', bg: '#c9cdb8', st: '#4f5a46' },
  { id: 'ham', t: 'Хаммам', d: 'Восточная баня на тёплом мраморе, кесе-пилинг и мыльная пена.', m: 60, p: 22000, art: 'steam', bg: '#3a2c23', st: '#e4d3bb' },
  { id: 'wrap', t: 'Обёртывания', d: 'Водоросли, глина или шоколад. Детокс, тонус и ощущение лёгкости.', m: 60, p: 19000, art: 'lotus', bg: '#efe3d2', st: '#9a7350' },
  { id: 'anti', t: 'Антистресс-программа', d: 'Массаж головы, стоп и спины при свечах. Для тех, кто давно не высыпался.', m: 90, p: 28000, art: 'moon', bg: '#1c1714', st: '#d8bd8f' },
  { id: 'kompl', t: 'SPA-программа «День для себя»', d: 'Хаммам, обёртывание, массаж и уход за лицом. Три часа полной перезагрузки.', m: 180, p: 65000, art: 'sun', bg: '#b89566', st: '#2b201a' },
  { id: 'gift', t: 'Подарочные сертификаты', d: 'На сумму, на процедуру или на целую программу. Красивая упаковка.', m: 0, p: 15000, art: 'gift', bg: '#f3ece2', st: '#8a6a4a' }
];
const dur = m => m ? (m >= 120 ? `${m / 60} ч` : `${m} мин`) : 'любой номинал';
$('#svc').innerHTML = SV.map((s, i) => `<article class="card" data-sv="${s.id}"><div class="ph clip art" style="--bgp:${s.bg};--stp:${s.st};--gx:${20 + (i * 37) % 60}%;--gy:${15 + (i * 23) % 50}%"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="dur">${dur(s.m)}</span>${ART[s.art]}<span class="big">${String(i + 1).padStart(2, '0')}</span></div><h3>${esc(s.t)}<span>от ${money(s.p)}</span></h3><p>${esc(s.d)}</p><button class="go"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M2 8h12M9 3l5 5-5 5"/></svg></i>${s.id === 'gift' ? 'Заказать' : 'Записаться'}</button></article>`).join('');
$('#svc').addEventListener('click', e => { const c = e.target.closest('[data-sv]'); if (!c) return; c.dataset.sv === 'gift' ? orderGift() : openBook(c.dataset.sv); });

const OF = [
  { t: 'SPA Day', d: 'Целый день для себя: хаммам, массаж, уход за лицом и лёгкий обед.', p: 'от 75 000 ₸', img: 'hero', sv: 'kompl' },
  { t: 'Ритуал для двоих', d: 'Для мамы и дочки или двух подруг. Две процедуры в одном кабинете и чай после.', p: 'от 52 000 ₸', img: 'candles', sv: 'rit' },
  { t: 'Welcome для новых гостей', d: 'Первый визит со скидкой 15% на любую процедуру и знакомство с мастером.', p: '−15%', img: 'towels', sv: 'mas' },
  { t: 'Зимний «Тёплый кедр»', d: 'Сезонная программа: прогрев, кедровое масло и массаж горячими камнями.', p: 'от 35 000 ₸', img: 'stones', sv: 'rit' },
  { t: 'Абонемент «Каждую неделю»', d: 'Четыре массажа в месяц по специальной цене. Для постоянной заботы о себе.', p: 'от 60 000 ₸', img: 'oil', sv: 'mas' }
];
$('#offs').innerHTML = OF.map((o, i) => `<div class="off rv" data-sv="${o.sv}"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(o.t)}</h3><p>${esc(o.d)}</p><span class="pr">${esc(o.p)}</span></div>`).join('');
$('#offs').addEventListener('click', e => { const c = e.target.closest('[data-sv]'); if (c) openBook(c.dataset.sv); });

const MS = [{ n: 'Айгерим', r: 'Мастер массажа · 9 лет' }, { n: 'Диана', r: 'SPA-терапевт · 6 лет' }, { n: 'Мадина', r: 'Косметолог-эстетист · 8 лет' }, { n: 'Алия', r: 'Мастер хаммама · 5 лет' }];
const MC = [['#3a2c23', '#7a6151'], ['#b89566', '#7a5a40'], ['#9aa08a', '#5f6652'], ['#cdb89c', '#8a6a4a']];
$('#teamL').innerHTML = MS.map((m, i) => `<div class="tm rv"><div class="av" style="--c1:${MC[i][0]};--c2:${MC[i][1]}"><span>${m.n[0]}</span></div><h4>${m.n}</h4><p>${m.r}</p></div>`).join('') + '<p class="note" style="grid-column:1/-1;margin-top:0">Пример: здесь будут фото и имена ваших мастеров.</p>';

const VIS = [['tea', 'Встреча и чай', 'Вас встречают, предлагают травяной чай и халат. Никакой спешки.'], ['hands', 'Беседа с мастером', 'Мастер спрашивает о самочувствии и подбирает давление и масла.'], ['stones', 'Ритуал', 'Тёплые камни, масла и медленные движения. Вы просто отдыхаете.'], ['lotus', 'Тишина после', 'Комната отдыха, чай и время прийти в себя перед возвращением в город.']];
$('#vis').innerHTML = VIS.map(([k, t, d], i) => `<div class="vs rv art"><div class="ic">${ART[k]}</div><b>${String(i + 1).padStart(2, '0')}</b><h3>${t}</h3><p>${d}</p></div>`).join('');

const RV = [
  ['Пришла с болью в шее после работы, ушла как новая. Очень тихо, чисто и спокойно, мастер всё объяснила.', 'Пример отзыва'],
  ['Дарила маме сертификат на хаммам. Она до сих пор вспоминает чай и тёплый мрамор, теперь ходим вместе.', 'Пример отзыва'],
  ['Лучший массаж горячими камнями в городе. Атмосфера как в хорошем отеле, но по-домашнему.', 'Пример отзыва']
];
let ri = 0;
$('#rd').innerHTML = RV.map(() => '<i></i>').join('');
function showRev(i, anim = true) {
  ri = (i + RV.length) % RV.length;
  const q = $('#rq'), c = $('#rc');
  const set = () => { q.textContent = '«' + RV[ri][0] + '»'; c.textContent = RV[ri][1]; $$('#rd i').forEach((d, k) => d.classList.toggle('on', k === ri)); };
  if (!anim || !window.gsap) return set();
  gsap.to([q, c], { opacity: 0, y: -12, duration: .35, ease: 'power2.in', onComplete: () => { set(); gsap.fromTo([q, c], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out', stagger: .08 }); } });
}
showRev(0, false);
$('#rp').onclick = () => showRev(ri - 1); $('#rn').onclick = () => showRev(ri + 1);
let rTimer = setInterval(() => showRev(ri + 1), 7000);
$$('#rp,#rn').forEach(b => b.addEventListener('click', () => { clearInterval(rTimer); rTimer = setInterval(() => showRev(ri + 1), 9000); }));

const DOCS = ['Диплом массажиста', 'Сертификат SPA-терапевта', 'Курс стоун-терапии', 'Сертификат косметолога', 'Обучение хаммаму', 'Стандарты сервиса'];
const docHTML = t => `<h5>${t}</h5><div class="s" style="margin:0 auto"></div><div class="l"></div><div class="l w"></div><div class="l"></div><div class="l lx"></div><div class="l w"></div><div class="st"></div><em>ДЕМО-МАКЕТ</em>`;
$('#docs').innerHTML = DOCS.map((t, i) => `<div class="doc rv" data-d="${i}">${docHTML(t)}</div>`).join('');
$('#docs').addEventListener('click', e => { const d = e.target.closest('.doc'); if (!d) return; const lb = $('#lb'); lb.innerHTML = `<div class="doc">${docHTML(DOCS[+d.dataset.d])}</div>`; lb.classList.add('on'); });
$('#lb').onclick = () => $('#lb').classList.remove('on');

const FAQ = [
  ['Как записаться на процедуру?', 'Нажмите «Записаться» на сайте, выберите процедуру, мастера, дату и время. Заявка придёт администратору в WhatsApp, и он подтвердит запись. Можно также просто написать нам в WhatsApp.'],
  ['Нужно ли приходить заранее?', 'Лучше прийти за 10–15 минут: спокойно переодеться, выпить чай и обсудить с мастером пожелания.'],
  ['Что взять с собой?', 'Ничего: халат, тапочки, полотенца и одноразовое бельё мы выдаём. Можно взять свою косметику, если вы к ней привыкли.'],
  ['Можно ли отменить или перенести запись?', 'Да. Напишите нам в WhatsApp хотя бы за 3 часа до визита, и мы перенесём время без доплат.'],
  ['Какие процедуры подходят для первого посещения?', 'Для знакомства советуем расслабляющий массаж или SPA-ритуал «Тёплый камень». А для новых гостей действует скидка 15%.'],
  ['Есть ли подарочные сертификаты?', 'Да: на сумму, на процедуру или на целую SPA-программу. Оформим в салоне или пришлём электронный.'],
  ['Как выбрать подходящую SPA-программу?', 'Пройдите короткий подбор на сайте или напишите нам: администратор спросит о ваших пожеланиях и предложит программу.']
];
$('#faq').innerHTML = FAQ.map(([q, a]) => `<div class="fq rv"><button>${q}<i></i></button><div class="a"><p>${a}</p></div></div>`).join('');
$('#faq').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const it = b.parentElement, a = it.querySelector('.a'), open = it.classList.contains('on');
  $$('#faq .fq.on').forEach(o => { if (o !== it) { o.classList.remove('on'); o.querySelector('.a').style.height = 0; } });
  it.classList.toggle('on', !open); a.style.height = open ? 0 : a.scrollHeight + 'px';
});

// ---------- подбор программы ----------
const pickState = { goal: 'relax', time: '1', who: 'me' };
const PROG = {
  relax: { 1: ['mas', 'Расслабляющий массаж', 'Час тёплого масла и медленных движений. Уходит напряжение из шеи и плеч.'], 2: ['rit', 'Ритуал «Тёплый камень»', 'Пилинг, горячие камни и чай. Глубокое расслабление на весь вечер.'], 3: ['kompl', 'День для себя', 'Хаммам, обёртывание, массаж и уход за лицом. Полная перезагрузка.'] },
  energy: { 1: ['anti', 'Антистресс-программа', 'Голова, стопы и спина при свечах. Возвращает сон и силы.'], 2: ['ham', 'Хаммам и массаж', 'Прогрев на мраморе, кесе-пилинг и восстанавливающий массаж.'], 3: ['kompl', 'День для себя', 'Три часа, после которых снова хочется жить в полную силу.'] },
  beauty: { 1: ['face', 'Уход за лицом', 'Очищение, массаж и маска по типу кожи. Сияние сразу после процедуры.'], 2: ['body', 'Уход за телом и лицом', 'Скраб, обёртывание и маска. Кожа гладкая и увлажнённая.'], 3: ['kompl', 'Beauty-день', 'Хаммам, обёртывание, уход за лицом и телом.'] }
};
const PART = { mas: 'stones', rit: 'candle', kompl: 'sun', anti: 'moon', ham: 'steam', face: 'drop', body: 'leaf' };
function renderPick() {
  const [sv, t, d] = PROG[pickState.goal][pickState.time];
  const s = SV.find(x => x.id === sv) || SV[0];
  const two = pickState.who === 'two';
  $('#resT').textContent = (two ? 'Для двоих: ' : '') + t;
  $('#resD').textContent = d + (two ? ' Две процедуры в одном кабинете.' : '');
  $('#resP').textContent = 'от ' + money(s.p * (two ? 2 : 1));
  const ra = $('#resArt'), k = PART[sv] || 'stones';
  if (ra.dataset.k !== k) { ra.style.opacity = 0; setTimeout(() => { ra.innerHTML = ART[k]; ra.dataset.k = k; prepArt(ra); requestAnimationFrame(() => ra.classList.add('drawn')); ra.style.opacity = .5; }, 300); }
  $('#resB').onclick = () => openBook(sv);
}
$$('.chips').forEach(g => g.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; $$('.chip', g).forEach(x => x.classList.toggle('on', x === c)); pickState[g.dataset.q] = c.dataset.v; renderPick(); }));
renderPick();

// ---------- запись ----------
const BK = { step: 0, sv: null, m: null, day: null, time: null, name: '', phone: '' };
const MASTERS = [{ n: 'Любой свободный мастер', r: 'Подберём под процедуру' }, ...MS];
const days = [...Array(12)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });
const DW = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], MN = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const fmtDay = d => `${d.getDate()} ${MN[d.getMonth()]}, ${DW[d.getDay()]}`;
const SLOTS = ['10:00', '11:00', '12:00', '13:30', '15:00', '16:00', '17:30', '19:00', '20:00', '21:00'];
const busy = (d, s) => ((d.getDate() * 7 + s.length * 3 + parseInt(s)) % 5) === 0;
$('#bS').innerHTML = SV.filter(s => s.id !== 'gift').map(s => `<button class="opt" data-v="${s.id}"><span><b>${esc(s.t)}</b><small>${dur(s.m)}</small></span><span class="p">от ${money(s.p)}</span></button>`).join('');
$('#bM').innerHTML = MASTERS.map((m, i) => `<button class="opt" data-v="${i}"><span><b>${m.n}</b><small>${m.r}</small></span></button>`).join('');
$('#bD').innerHTML = days.map((d, i) => `<button class="day" data-v="${i}"><b>${d.getDate()}</b><small>${i === 0 ? 'сегодня' : i === 1 ? 'завтра' : DW[d.getDay()] + ' · ' + MN[d.getMonth()]}</small></button>`).join('');
function renderTimes() {
  const d = days[BK.day ?? 0], now = new Date();
  $('#bT').innerHTML = SLOTS.map(s => { const [h, m] = s.split(':').map(Number); const past = BK.day === 0 && (h < now.getHours() + 1 || (h === now.getHours() + 1 && m < now.getMinutes())); const dis = past || busy(d, s); return `<button class="tm2${BK.time === s ? ' on' : ''}" data-v="${s}"${dis ? ' disabled' : ''}>${s}</button>`; }).join('');
}
function bkSel(id, key, conv = v => v) {
  $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; $$('button', $(id)).forEach(x => x.classList.toggle('on', x === b)); BK[key] = conv(b.dataset.v); if (key === 'day') { BK.time = null; } setTimeout(() => go(BK.step + 1), 260); });
}
bkSel('#bS', 'sv'); bkSel('#bM', 'm', Number); bkSel('#bD', 'day', Number); bkSel('#bT', 'time');
const phoneOk = v => { let d = String(v).replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); if (d.length === 10) d = '7' + d; return d.length === 11 && d[0] === '7' ? d : ''; };
function summary() {
  const s = SV.find(x => x.id === BK.sv);
  return [['Процедура', s.t], ['Мастер', MASTERS[BK.m].n], ['Дата', fmtDay(days[BK.day])], ['Время', BK.time], ['Имя', BK.name], ['Телефон', '+' + BK.phone], ['Стоимость', 'от ' + money(s.p)]];
}
function go(n) {
  if (n === 4 && BK.time == null) return;
  if (n === 5) {
    const nm = clean($('#bN').value, 40), ph = phoneOk($('#bP').value);
    if (!nm) { $('#bE').textContent = 'Напишите, как к вам обращаться'; return; }
    if (!ph) { $('#bE').textContent = 'Проверьте номер: например, 8 777 123 45 67'; return; }
    $('#bE').textContent = ''; BK.name = nm; BK.phone = ph;
    $('#bSum').innerHTML = summary().map(([a, b]) => `<div><span>${a}</span><b>${esc(b)}</b></div>`).join('');
  }
  if (n === 6) {
    const msg = `Здравствуйте! Запись с сайта ${NAME}:\n` + summary().map(([a, b]) => `${a}: ${b}`).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
    $('#okT').textContent = `${BK.name}, ждём вас ${fmtDay(days[BK.day])} в ${BK.time}. Администратор подтвердит запись в WhatsApp.`;
  }
  BK.step = Math.max(0, Math.min(6, n));
  if (BK.step === 3) renderTimes();
  $$('.pn .st').forEach(s => s.classList.toggle('on', +s.dataset.s === BK.step));
  $$('#steps i').forEach((d, i) => d.classList.toggle('on', i <= Math.min(BK.step, 5)));
  $('#bBack').style.visibility = BK.step === 0 || BK.step === 6 ? 'hidden' : 'visible';
  const nx = $('#bNext');
  nx.textContent = BK.step === 5 ? 'Подтвердить запись' : BK.step === 6 ? 'Готово' : 'Далее';
  nx.style.display = BK.step <= 3 && !((BK.step === 0 && BK.sv) || (BK.step === 1 && BK.m != null) || (BK.step === 2 && BK.day != null) || (BK.step === 3 && BK.time)) ? 'none' : '';
  $('.pn .bd').scrollTop = 0;
}
$('#bNext').onclick = () => BK.step === 6 ? closeBook() : go(BK.step + 1);
$('#bBack').onclick = () => go(BK.step - 1);
function openBook(sv) {
  Object.assign(BK, { sv: null, m: null, day: null, time: null });
  $$('.pn .on.opt,.pn .day.on').forEach(x => x.classList.remove('on'));
  const el = $('#bk'); el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => el.classList.add('show'));
  document.body.style.overflow = 'hidden';
  if (sv && sv !== 'gift') { BK.sv = sv; $$('#bS .opt').forEach(x => x.classList.toggle('on', x.dataset.v === sv)); go(1); } else go(0);
}
function closeBook() { const el = $('#bk'); el.classList.remove('show'); el.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; setTimeout(() => el.classList.remove('on'), 700); }
$$('[data-close]').forEach(x => x.onclick = closeBook);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeBook(); $('#lb').classList.remove('on'); document.body.classList.remove('menu-open'); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); document.body.classList.remove('menu-open'); openBook(); } });
function orderGift() { window.open(wa(`Здравствуйте! Хочу заказать подарочный сертификат в ${NAME}. Подскажите варианты?`), '_blank', 'noopener'); }
$('#giftB').onclick = orderGift;

// обратный звонок
$('#cbF').addEventListener('submit', e => {
  e.preventDefault();
  const nm = clean($('#cbN').value, 40), ph = phoneOk($('#cbP').value);
  if (!nm || !ph) { $('#cbE').textContent = !nm ? 'Напишите ваше имя' : 'Проверьте номер телефона'; return; }
  $('#cbE').textContent = '';
  window.open(wa(`Здравствуйте! Прошу перезвонить.\nИмя: ${nm}\nТелефон: +${ph}`), '_blank', 'noopener');
  $('#cbF').innerHTML = '<p style="font:500 24px var(--serif);margin:0">Спасибо! Мы перезвоним вам в течение 15 минут.</p>';
});

// меню
$('#burger').onclick = () => document.body.classList.toggle('menu-open');
$$('#mm a.big').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

// ---------- первый экран: живая вода (свет на дне хаммама) ----------
const canvas = $('#gl');
let glStarted = false;
function startGL() {
  if (glStarted) return; glStarted = true;
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false }); if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
  float cst(vec2 p){vec2 i=p;float c=1.;float k=.005;for(int n=0;n<4;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/k),p.y/(cos(i.y+tt)/k)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
  void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.);
  vec2 p=mod(q*2.2+m*.18,6.28318)-250.;float v=cst(p);
  float d=length((uv-vec2(.68,.62))*vec2(r.x/r.y,1.));
  vec3 base=mix(vec3(.055,.04,.032),vec3(.2,.15,.115),smoothstep(1.1,.0,d));
  vec3 col=base+vec3(.95,.76,.5)*v*(.55+.55*smoothstep(1.2,.1,d));
  col*=1.-.35*smoothstep(.4,1.2,length(uv-.5));
  gl_FragColor=vec4(col,1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uM = gl.getUniformLocation(pr, 'm');
  const sc = Math.min(devicePixelRatio, 1.5) * (innerWidth < 760 ? .6 : .75);
  const size = () => { canvas.width = canvas.clientWidth * sc | 0; canvas.height = canvas.clientHeight * sc | 0; gl.viewport(0, 0, canvas.width, canvas.height); };
  size(); addEventListener('resize', size);
  let mx = 0, my = 0, tx = 0, ty = 0, vis = true, t0 = performance.now(), first = true;
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(canvas);
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
  if (!FINE) addEventListener('touchmove', e => { const p = e.touches[0]; tx = p.clientX / innerWidth - .5; ty = p.clientY / innerHeight - .5; }, { passive: true });
  const loop = now => {
    requestAnimationFrame(loop); if (!vis || document.hidden) return;
    mx += (tx - mx) * .04; my += (ty - my) * .04;
    gl.uniform2f(uR, canvas.width, canvas.height); gl.uniform1f(uT, REDUCED ? 20 : (now - t0) / 1000 * .22 + 20); gl.uniform2f(uM, mx, -my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (first) { first = false; canvas.classList.add('on'); }
  };
  requestAnimationFrame(loop);
}

// ---------- анимации ----------
function splitWords(el) {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) frag.append(document.createTextNode(w)); else { const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = w; o.append(i); frag.append(o); } });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
    });
  };
  walk(el); return $$('.w>span', el);
}
function animations() {
  $$('.art').forEach(prepArt);
  if (REDUCED) $$('.art').forEach(e => e.classList.add('drawn'));
  const G = window.gsap; if (!G || REDUCED) { $$('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); $$('.clip').forEach(e => e.style.clipPath = 'none'); $('#map').style.clipPath = 'none'; return; }
  G.registerPlugin(ScrollTrigger);
  // hero
  const hw = splitWords($('#h1'));
  G.set(hw, { yPercent: 110 });
  G.ticker.lagSmoothing(0);
  G.timeline({ delay: .15, onComplete: startGL }).to(hw, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: .07 })
    .to('.hero .rv', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .12 }, '-=1.0')
    .from('.hero .eyebrow', { opacity: 0, x: -20, duration: 1 }, 0.2);
  G.to('.hero .wrap', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // заголовки
  $$('.split').forEach(h => { const w = splitWords(h); G.set(w, { yPercent: 110 }); G.to(w, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: h, start: 'top 85%' } }); });
  // reveal
  const io = new IntersectionObserver(es => { const hit = es.filter(e => e.isIntersecting).map(e => e.target); if (!hit.length) return; hit.forEach(t => io.unobserve(t)); G.to(hit, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .09 }); }, { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').filter(e => !e.closest('.hero')).forEach(e => io.observe(e));
  // фото: раскрытие + параллакс
  $$('.card .ph').forEach(ph => {
    G.to(ph, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: ph, start: 'top 85%', onEnter: () => setTimeout(() => ph.classList.add('drawn'), 500) } });
    G.fromTo(ph.querySelector('svg'), { yPercent: 10 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const vss = $$('.vs'); ScrollTrigger.create({ trigger: '#visit', start: 'top 70%', onEnter: () => vss.forEach((v, i) => setTimeout(() => v.classList.add('drawn'), i * 350)) });
  G.to('#map', { clipPath: 'inset(0% 0 0% 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '#map', start: 'top 80%' } });
  // сертификаты: веер при скролле
  const cards = $$('#stage .gc');
  const pos = [[-14, -22, -10], [12, 16, 8], [0, 0, -2]];
  cards.forEach((c, i) => { G.fromTo(c, { x: 0, y: 160, rotateX: 40, rotateZ: 0, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * .12, scrollTrigger: { trigger: '#stage', start: 'top 75%' } }); });
  G.to(cards[0], { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#gift', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.to(cards[1], { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '#gift', start: 'top bottom', end: 'bottom top', scrub: true } });
  // галерея: горизонтальный скролл (только десктоп)
  if (innerWidth > 760) {
    const vis = $('#vis');
    G.to(vis, { x: () => -(vis.scrollWidth - innerWidth + 40), ease: 'none', scrollTrigger: { trigger: '#visit', start: 'top top', end: () => '+=' + (vis.scrollWidth - innerWidth), scrub: 1, pin: true, invalidateOnRefresh: true } });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
  setTimeout(() => ScrollTrigger.refresh(), 1500);
  // прогресс
  G.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
}
// карточки сертификатов: 3D-наклон
const stage = $('#stage');
if (FINE) stage.addEventListener('pointermove', e => {
  const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  $$('.gc', stage).forEach((c, i) => { const k = (i + 1) * 4; c.style.setProperty('--sx', (50 - x * 120) + '%'); if (window.gsap) gsap.to(c, { rotateY: x * k * 2, rotateX: -y * k * 2, duration: .8, ease: 'power3.out', overwrite: 'auto' }); });
});
// магнитные кнопки
if (FINE) $$('.mg').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; b.style.transform = `translate(${x * .18}px,${y * .28}px)`; });
  b.addEventListener('pointerleave', () => { b.style.transition = 'transform .6s cubic-bezier(.2,.7,.1,1),color .5s'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600); });
});
// навигация, кнопка записи
let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY, nav = $('#nav');
  nav.classList.toggle('solid', y > innerHeight * .85);
  nav.classList.toggle('hide', y > innerHeight && y > lastY + 4 && !document.body.classList.contains('menu-open'));
  if (y < lastY - 4) nav.classList.remove('hide');
  $('#fab').classList.toggle('on', y > innerHeight * .7);
  lastY = y;
}, { passive: true });

// прелоадер
let started = false;
function start() {
  if (started) return; started = true;
  $('#pre').classList.add('out');
  animations();
  if (!window.gsap || REDUCED) startGL();
  setTimeout(startGL, 4000); // страховка
}
addEventListener('load', () => setTimeout(start, 900));
setTimeout(start, 3200);
