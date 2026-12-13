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
  { id: 'mas', t: 'Расслабляющий массаж', d: 'Медленный массаж всего тела тёплым маслом. Снимает напряжение в шее и спине.', m: 60, p: 18000, img: 'stones' },
  { id: 'rit', t: 'SPA-ритуал «Тёплый камень»', d: 'Пилинг, массаж горячими базальтовыми камнями и травяной чай после процедуры.', m: 90, p: 32000, img: 'candles' },
  { id: 'face', t: 'Уход за лицом', d: 'Очищение, массаж лица и маска по типу кожи. Лицо отдохнувшее и сияющее.', m: 60, p: 20000, img: 'oil', pos: '50% 40%' },
  { id: 'body', t: 'Уход за телом', d: 'Скраб, увлажнение и лёгкий массаж. Кожа гладкая и бархатная.', m: 75, p: 24000, img: 'towels' },
  { id: 'ham', t: 'Хаммам', d: 'Восточная баня на тёплом мраморе, кесе-пилинг и мыльная пена.', m: 60, p: 22000, img: 'hammam' },
  { id: 'wrap', t: 'Обёртывания', d: 'Водоросли, глина или шоколад. Детокс, тонус и ощущение лёгкости.', m: 60, p: 19000, img: 'salt' },
  { id: 'anti', t: 'Антистресс-программа', d: 'Массаж головы, стоп и спины при свечах. Для тех, кто давно не высыпался.', m: 90, p: 28000, img: 'candles', pos: '30% 50%' },
  { id: 'kompl', t: 'SPA-программа «День для себя»', d: 'Хаммам, обёртывание, массаж и уход за лицом. Три часа полной перезагрузки.', m: 180, p: 65000, img: 'hero', pos: '60% 50%' },
  { id: 'gift', t: 'Подарочные сертификаты', d: 'На сумму, на процедуру или на целую программу. Красивая упаковка.', m: 0, p: 15000, img: 'oil', pos: '30% 60%' }
];
const dur = m => m ? (m >= 120 ? `${m / 60} ч` : `${m} мин`) : 'любой номинал';
$('#svc').innerHTML = SV.map((s, i) => `<article class="card" data-sv="${s.id}"><div class="ph clip"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="dur">${dur(s.m)}</span><img src="img/${s.img}.webp" alt="${esc(s.t)}" loading="lazy" style="object-position:${s.pos || '50% 50%'}"></div><h3>${esc(s.t)}<span>от ${money(s.p)}</span></h3><p>${esc(s.d)}</p><button class="go"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M2 8h12M9 3l5 5-5 5"/></svg></i>${s.id === 'gift' ? 'Заказать' : 'Записаться'}</button></article>`).join('');
$('#svc').addEventListener('click', e => { const c = e.target.closest('[data-sv]'); if (!c) return; c.dataset.sv === 'gift' ? orderGift() : openBook(c.dataset.sv); });

const OF = [
  { t: 'SPA Day', d: 'Целый день для себя: хаммам, массаж, уход за лицом и лёгкий обед.', p: 'от 75 000 ₸', img: 'hero', sv: 'kompl' },
  { t: 'Ритуал для двоих', d: 'Для мамы и дочки или двух подруг. Две процедуры в одном кабинете и чай после.', p: 'от 52 000 ₸', img: 'candles', sv: 'rit' },
  { t: 'Welcome для новых гостей', d: 'Первый визит со скидкой 15% на любую процедуру и знакомство с мастером.', p: '−15%', img: 'towels', sv: 'mas' },
  { t: 'Зимний «Тёплый кедр»', d: 'Сезонная программа: прогрев, кедровое масло и массаж горячими камнями.', p: 'от 35 000 ₸', img: 'stones', sv: 'rit' },
  { t: 'Абонемент «Каждую неделю»', d: 'Четыре массажа в месяц по специальной цене. Для постоянной заботы о себе.', p: 'от 60 000 ₸', img: 'oil', sv: 'mas' }
];
$('#offs').innerHTML = OF.map((o, i) => `<div class="off rv" data-sv="${o.sv}"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(o.t)}</h3><p>${esc(o.d)}</p><span class="pr">${esc(o.p)}</span><div class="peek"><img src="img/${o.img}.webp" alt="" loading="lazy"></div></div>`).join('');
$('#offs').addEventListener('click', e => { const c = e.target.closest('[data-sv]'); if (c) openBook(c.dataset.sv); });

const MS = [{ n: 'Айгерим', r: 'Мастер массажа · 9 лет' }, { n: 'Диана', r: 'SPA-терапевт · 6 лет' }, { n: 'Мадина', r: 'Косметолог-эстетист · 8 лет' }, { n: 'Алия', r: 'Мастер хаммама · 5 лет' }];
const MIMG = ['towels', 'oil', 'salt', 'hammam'];
$('#teamL').innerHTML = MS.map((m, i) => `<div class="tm rv"><div class="av"><img src="img/${MIMG[i]}.webp" alt="" loading="lazy"><span>${m.n[0]}</span></div><h4>${m.n}</h4><p>${m.r}</p></div>`).join('') + '<p class="note" style="grid-column:1/-1;margin-top:0">Пример: здесь будут фото и имена ваших мастеров.</p>';

const GL = [['stones', 'Зал массажа'], ['hammam', 'Хаммам'], ['candles', 'Комната отдыха'], ['towels', 'Ритуальная'], ['salt', 'Кабинет ухода'], ['oil', 'Чайная зона']];
$('#gal').innerHTML = GL.map(([f, c], i) => `<figure><div class="im"><img src="img/${f}.webp" alt="${c}" loading="lazy"></div><figcaption><span>${c}</span><span>${String(i + 1).padStart(2, '0')}</span></figcaption></figure>`).join('');
$('#ig').innerHTML = ['stones', 'towels', 'candles', 'oil', 'salt', 'hammam'].map(f => `<a href="https://www.instagram.com/" target="_blank" rel="noopener"><img src="img/${f}.webp" alt="" loading="lazy"></a>`).join('');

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
const PIMG = { mas: 'stones', rit: 'candles', kompl: 'hero', anti: 'candles', ham: 'hammam', face: 'oil', body: 'towels' };
function renderPick() {
  const [sv, t, d] = PROG[pickState.goal][pickState.time];
  const s = SV.find(x => x.id === sv) || SV[0];
  const two = pickState.who === 'two';
  $('#resT').textContent = (two ? 'Для двоих: ' : '') + t;
  $('#resD').textContent = d + (two ? ' Две процедуры в одном кабинете.' : '');
  $('#resP').textContent = 'от ' + money(s.p * (two ? 2 : 1));
  const img = $('#resImg'); const src = `img/${PIMG[sv] || 'stones'}.webp`;
  if (!img.src.endsWith(src)) { img.style.opacity = 0; setTimeout(() => { img.src = src; img.style.opacity = .45; }, 300); }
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

// ---------- 3D первый экран ----------
const canvas = $('#gl');
let studio = null, alive = true;
const lowPower = (navigator.hardwareConcurrency || 4) <= 4 && innerWidth < 760;
let glStarted = false;
async function startGL() {
  if (glStarted) return; glStarted = true;
  try {
    const test = document.createElement('canvas').getContext('webgl2'); if (!test) return;
    const { createStudio } = await import('./studio.js');
    const W = canvas.clientWidth, H = canvas.clientHeight;
    studio = createStudio(canvas, { preset: 'hero', width: W, height: H, shiftX: W / H > 1.25 ? Math.min(2.2, (W / H - 1) * 2.4) : 0, dpr: Math.min(devicePixelRatio, lowPower ? 1 : 1.6), live: true, shadows: !lowPower });
    let t0 = performance.now(), first = true, vis = true;
    new IntersectionObserver(([en]) => vis = en.isIntersecting).observe(canvas);
    document.addEventListener('visibilitychange', () => alive = !document.hidden);
    const loop = now => { requestAnimationFrame(loop); if (!vis || !alive) return; studio.update(REDUCED ? 6 : (now - t0) / 1000 + 6); if (first) { first = false; canvas.classList.add('on'); } };
    requestAnimationFrame(loop);
    addEventListener('resize', () => studio.resize(canvas.clientWidth, canvas.clientHeight));
    if (FINE) addEventListener('pointermove', e => studio.pointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
    else if (window.DeviceOrientationEvent) addEventListener('deviceorientation', e => { if (e.gamma != null) studio.pointer(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 40))); });
    addEventListener('scroll', () => studio.scroll(Math.min(1, scrollY / innerHeight)), { passive: true });
  } catch (err) { /* остаётся фото */ }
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
    G.to(ph, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: ph, start: 'top 85%' } });
    G.fromTo(ph.querySelector('img'), { yPercent: -8 }, { yPercent: 2, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  G.to('#map', { clipPath: 'inset(0% 0 0% 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '#map', start: 'top 80%' } });
  // сертификаты: веер при скролле
  const cards = $$('#stage .gc');
  const pos = [[-14, -22, -10], [12, 16, 8], [0, 0, -2]];
  cards.forEach((c, i) => { G.fromTo(c, { x: 0, y: 160, rotateX: 40, rotateZ: 0, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * .12, scrollTrigger: { trigger: '#stage', start: 'top 75%' } }); });
  G.to(cards[0], { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#gift', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.to(cards[1], { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '#gift', start: 'top bottom', end: 'bottom top', scrub: true } });
  // галерея: горизонтальный скролл (только десктоп)
  if (innerWidth > 760) {
    const gal = $('#gal');
    G.to(gal, { x: () => -(gal.scrollWidth - innerWidth + 80), ease: 'none', scrollTrigger: { trigger: '#galw', start: 'center center', end: () => '+=' + (gal.scrollWidth - innerWidth), scrub: 1, pin: true, invalidateOnRefresh: true } });
    $$('#gal img').forEach(im => G.to(im, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#galw', start: 'center center', end: () => '+=' + gal.scrollWidth, scrub: true } }));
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
