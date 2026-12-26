const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = t => (t = cl(t), t * t * (3 - 2 * t));
const q = new URLSearchParams(location.search), clean = (v, n) => String(v || '').replace(/[<>"'`*_~\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const NAME = clean(q.get('n'), 26) || 'Арена', WA = /^7\d{10}$/.test(q.get('wa') || '') ? q.get('wa') : '', RATE = /^[1-5]([.,]\d)?$/.test(q.get('r') || '') ? q.get('r').replace('.', ',') : '', CNT = /^\d{1,5}$/.test(q.get('c') || '') ? +q.get('c') : 0, ADDR = clean(q.get('a'), 70);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PR = { day: 12000, eve: 20000, wk: 18000 };
const T = {
  ru: {
    title: 'аренда футбольного поля в Алматы', n1: 'Бронь', n2: 'Поле', n3: 'Цены', n4: 'Адрес', cta: 'Забронировать', h1: ['Соберите своих.', 'Поле готово.'], sub: 'Крытое футбольное поле в Алматы. Выберите время, а бронь подтвердим в\u00a0WhatsApp.', rate: (r, c) => `${r} из 5 в 2ГИС, оценок: ${c}`,
    b2h: 'Мяч катится ровно', b2p: 'Газон без ям и луж. Играете в пас, а не боретесь с полем.', b3h: 'За окном снег. Здесь играют.', b3p: 'Тёплый зал и ровный свет, чтобы матч не отменился из-за погоды.',
    bkH: 'Время, цена, готово', bkP: 'Соберите бронь за минуту: сразу видно, сколько стоит игра и сколько скинуться каждому.', l1: 'Формат', l2: 'День', l3: 'Начало', l4: 'Сколько играем', l5: 'Игроков', f: [['Всё поле', '7 × 7'], ['Половина', '5 × 5']], size: ['Всё поле, 42 × 22 м', 'Половина поля, 22 × 21 м'], dur: ['1 час', '1,5 часа', '2 часа'],
    tier: { day: 'дневная цена', eve: 'вечерняя цена', wk: 'цена выходного дня' }, tot: 'За всю игру', per: 'С каждого', nmL: 'Как к вам обращаться', go: (d, h) => `Забронировать на ${h}`, cons: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.', noWa: 'Это черновик: номер WhatsApp ещё не подключён.',
    dn: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], today: 'Сегодня', mo: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    msg: o => `Здравствуйте! Хочу забронировать поле.\n\nДень: ${o.d}\nВремя: ${o.a}–${o.b}\nФормат: ${o.f}\nИгроков: ${o.n}\nНа сайте вышло: ${o.t}${o.nm ? `\nИмя: ${o.nm}` : ''}\n\nВремя свободно?`,
    p1h: 'Гол слышно по сетке', p1p: 'Крепкие ворота, целая сетка и мячи на месте. Приходите с командой, остальное уже на поле.', p2h: 'Пришли с работы, вышли на поле', p2p: 'Раздевалка с душем, чистые манишки двух цветов, вода. С собой нужны только бутсы.',
    prH: 'Сколько стоит час', rows: [['Будни до 18:00', 'Спокойное время для тренировок', 'day'], ['Будни после 18:00', 'Самые нужные часы, бронируйте заранее', 'eve'], ['Суббота и воскресенье', 'Весь день одна цена', 'wk']], rgH: 'Играете каждую неделю?', rgP: 'Закрепим за вами постоянный день и час.', rgA: 'Написать в\u00a0WhatsApp', rgM: 'Здравствуйте! Хотим играть каждую неделю в одно и то же время. Какие дни и часы свободны?',
    whH: 'Как доехать', whC: 'Макет района для примера', rvH: 'Говорят капитаны', rv: [['Раньше полдня искал поле и собирал деньги. Теперь скидываю ребятам ссылку, и все видят, сколько с человека.'], ['Газон ровный, свет не бьёт в глаза. После работы самое то.'], ['Взяли постоянный четверг. Никому больше не звоню и не спрашиваю, свободно ли.']], rvC: 'Пример отзыва',
    noA: 'Здесь будет ваш адрес', dl: [['Работаем', 'каждый день, 8:00–00:00'], ['Парковка', 'своя, у входа'], ['Вход', 'за 15 минут до игры']], route: 'Маршрут в 2ГИС',
    fqH: 'Перед игрой', fq: [['Нужна предоплата?', 'Администратор подтвердит время в WhatsApp и подскажет, как внести предоплату.'], ['Можно отменить бронь?', 'Да. Предупредите заранее, и мы перенесём игру на другой день.'], ['В какой обуви играть?', 'Подойдут сороконожки или бутсы для искусственного газона. Железные шипы нельзя.'], ['Мяч и манишки дадите?', 'Да, мячи и манишки двух цветов есть на месте.']],
    demo: 'Это черновик сайта. Кадры, цены, условия, часы работы и отзывы стоят для примера. На готовом сайте будут ваши фото, ваши поля и ваши цены.'
  },
  kz: {
    title: 'Алматыда футбол алаңын жалға алу', n1: 'Брондау', n2: 'Алаң', n3: 'Бағасы', n4: 'Мекенжай', cta: 'Брондау', h1: ['Командаңызды жинаңыз.', 'Алаң дайын.'], sub: 'Алматыдағы жабық футбол алаңы. Уақытты таңдаңыз, броньды WhatsApp-та растаймыз.', rate: (r, c) => `2GIS-те 5-тен ${r}, баға саны: ${c}`,
    b2h: 'Доп тегіс домалайды', b2p: 'Шұңқыр да, шалшық та жоқ. Алаңмен алыспай, пас беріп ойнайсыз.', b3h: 'Далада қар. Мұнда ойын.', b3p: 'Жылы зал мен біркелкі жарық: ауа райына бола матч тоқтамайды.',
    bkH: 'Уақыты, бағасы, дайын', bkP: 'Броньды бір минутта жинаңыз: ойын қанша тұратыны және әркім қанша қосатыны бірден көрінеді.', l1: 'Формат', l2: 'Күні', l3: 'Басталуы', l4: 'Қанша ойнаймыз', l5: 'Ойыншылар', f: [['Бүкіл алаң', '7 × 7'], ['Жартысы', '5 × 5']], size: ['Бүкіл алаң, 42 × 22 м', 'Алаңның жартысы, 22 × 21 м'], dur: ['1 сағат', '1,5 сағат', '2 сағат'],
    tier: { day: 'күндізгі баға', eve: 'кешкі баға', wk: 'демалыс күнгі баға' }, tot: 'Бүкіл ойынға', per: 'Әр адамнан', nmL: 'Атыңыз кім', go: (d, h) => `Сағат ${h} брондау`, cons: 'Батырманы басу арқылы жеке деректерді өңдеуге келісесіз.', noWa: 'Бұл үлгі: WhatsApp нөмірі әлі қосылмаған.',
    dn: ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'], today: 'Бүгін', mo: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
    msg: o => `Сәлеметсіз бе! Алаң брондағым келеді.\n\nКүні: ${o.d}\nУақыты: ${o.a}–${o.b}\nФормат: ${o.f}\nОйыншы саны: ${o.n}\nСайтта шыққан баға: ${o.t}${o.nm ? `\nАтым: ${o.nm}` : ''}\n\nБұл уақыт бос па?`,
    p1h: 'Гол тордан естіледі', p1p: 'Берік қақпа, бүтін тор, доптар орнында. Командаңызбен келіңіз, қалғаны алаңда дайын.', p2h: 'Жұмыстан келіп, алаңға шықтыңыз', p2p: 'Душы бар киім ауыстыратын бөлме, екі түсті таза манишкалар, су. Өзіңізбен тек бутсы алыңыз.',
    prH: 'Бір сағат қанша тұрады', rows: [['Жұмыс күндері 18:00-ге дейін', 'Жаттығуға тыныш уақыт', 'day'], ['Жұмыс күндері 18:00-ден кейін', 'Ең сұранысты сағаттар, ертерек брондаңыз', 'eve'], ['Сенбі мен жексенбі', 'Күні бойы бір баға', 'wk']], rgH: 'Апта сайын ойнайсыз ба?', rgP: 'Тұрақты күн мен сағатты сізге бекітеміз.', rgA: 'WhatsApp-қа жазу', rgM: 'Сәлеметсіз бе! Апта сайын бір уақытта ойнағымыз келеді. Қай күндер мен сағаттар бос?',
    whH: 'Қалай жетуге болады', whC: 'Аудан макеті мысал үшін', rvH: 'Капитандар айтады', rv: [['Бұрын жарты күн алаң іздеп, ақша жинайтынмын. Енді жігіттерге сілтеме жіберемін, әркім қанша қосатынын көреді.'], ['Көгал тегіс, жарық көзге шағылыспайды. Жұмыстан кейін дәл керегі.'], ['Тұрақты бейсенбі алдық. Енді ешкімге қоңырау шалып, бос па деп сұрамаймын.']], rvC: 'Пікір үлгісі',
    noA: 'Мұнда сіздің мекенжайыңыз болады', dl: [['Ашық', 'күн сайын, 8:00–00:00'], ['Тұрақ', 'өзіміздікі, кіреберісте'], ['Кіру', 'ойыннан 15 минут бұрын']], route: '2GIS-тегі бағыт',
    fqH: 'Ойын алдында', fq: [['Алдын ала төлем керек пе?', 'Әкімші уақытты WhatsApp-та растап, алдын ала төлемді қалай жасауды айтады.'], ['Броньнан бас тартуға бола ма?', 'Иә. Ертерек ескертіңіз, ойынды басқа күнге ауыстырамыз.'], ['Қандай аяқ киім керек?', 'Жасанды көгалға арналған бутсы немесе сороконожка жарайды. Темір шипке болмайды.'], ['Доп пен манишка бересіздер ме?', 'Иә, доптар мен екі түсті манишкалар бар.']],
    demo: 'Бұл сайттың үлгісі. Кадрлар, бағалар, шарттар, жұмыс уақыты мен пікірлер мысал үшін берілген. Дайын сайтта сіздің фотоларыңыз, алаңдарыңыз және бағаларыңыз болады.'
  }
};
let L = q.get('l') === 'kz' ? 'kz' : 'ru'; try { if (!q.get('l')) L = localStorage.getItem('pole-l') === 'kz' ? 'kz' : 'ru'; } catch (e) { }
const t = () => T[L], money = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₸', hh = h => { const m = Math.round(h * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const wl = m => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const S = { f: 0, d: 0, h: 20, u: 1.5, n: 14, touched: false };
const base = new Date(), now = base.getHours() + base.getMinutes() / 60; if (now > 21.4) S.d = 1; else if (now > 19.6) S.h = Math.ceil(now + .3);
const day = i => new Date(base.getFullYear(), base.getMonth(), base.getDate() + i), wkd = i => [0, 6].includes(day(i).getDay()), tier = h => wkd(S.d) ? 'wk' : h >= 18 ? 'eve' : 'day';
const cost = () => { let s = 0; for (let x = 0; x < S.u; x += .5) s += PR[tier(S.h + x)] * .5; return Math.round(s * (S.f ? .6 : 1) / 500) * 500; };
const pick = (box, i) => [...box.children].forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
function btn(x, fn) { const b = el('button'); b.type = 'button'; b.append(...x); b.onclick = fn; return b; }
function hours() {
  const H = $('#hrs'), sl = H.scrollLeft; H.textContent = ''; let on = null;
  for (let h = 8; h < 24; h++) { if (S.d === 0 && h < now + .2) continue; const b = btn([hh(h)], () => { S.h = h; calc(); marks(); }); b.dataset.h = h; H.append(b); if (h === S.h) on = b; }
  if (!on && H.firstChild) { S.h = +H.firstChild.dataset.h; } marks(); on = H.querySelector('.on'); H.scrollLeft = sl; if (on && !S.touched) H.scrollLeft = on.offsetLeft - H.offsetLeft - H.clientWidth / 2 + 36;
}
function marks() { $$('#hrs button').forEach(b => { const h = +b.dataset.h; b.classList.toggle('on', h === S.h); b.classList.toggle('in', h > S.h && h < S.h + S.u); b.setAttribute('aria-pressed', h === S.h); }); }
let shown = 0, raf = 0;
function calc() {
  if (S.h + S.u > 24) S.u = 24 - S.h; pick($('#dur'), [1, 1.5, 2].indexOf(S.u)); pick($('#fmt'), S.f); pick($('#days'), S.d);
  const c = cost(); $('#tier').textContent = t().tier[tier(S.h)]; $('#pl').textContent = S.n; $('#pp').textContent = money(Math.ceil(c / S.n / 10) * 10); $('#plan').classList.toggle('half', !!S.f); $('#plS').textContent = t().size[S.f]; $('#go').textContent = t().go('', hh(S.h)); marks();
  cancelAnimationFrame(raf); const a = shown || c, t0 = performance.now(); shown = c; if (calm || a === c) { $('#tt').textContent = money(c); return; }
  (function st(n) { const k = sm((n - t0) / 420); $('#tt').textContent = money(Math.round((a + (c - a) * k) / 100) * 100); if (k < 1) raf = requestAnimationFrame(st); })(t0);
}
const dlab = i => { const d = day(i); return `${t().dn[d.getDay()]}, ${d.getDate()} ${t().mo[d.getMonth()]}`; };
function text() {
  const x = t(); document.documentElement.lang = L === 'kz' ? 'kk' : 'ru'; document.title = `${NAME}: ${x.title}`; $$('[data-t]').forEach(e => e.textContent = x[e.dataset.t]); $$('[data-l]').forEach(b => { b.classList.toggle('on', b.dataset.l === L); b.setAttribute('aria-pressed', b.dataset.l === L); });
  $('#wm').textContent = $('#fw').textContent = NAME; $('#h1').replaceChildren(...x.h1.map(s => { const a = el('span'); a.append(el('i', s)); return a; })); $('#rt').textContent = RATE && CNT >= 5 && parseFloat(RATE.replace(',', '.')) >= 4.4 ? (q.get('g') === '1' ? x.rate(RATE, CNT).replace('2ГИС', 'Google Картах').replace('2GIS-те', 'Google Maps-та') : x.rate(RATE, CNT)) : '';
  $('#fmt').replaceChildren(...x.f.map((a, i) => btn([el('b', a[0]), document.createTextNode(' '), el('span', a[1])], () => { S.f = i; if (!S.pl) S.n = i ? 10 : 14; calc(); })));
  $('#days').replaceChildren(...Array.from({ length: 7 }, (_, i) => btn([el('span', i ? x.dn[day(i).getDay()] : x.today), el('b', day(i).getDate())], () => { S.d = i; S.touched = false; hours(); calc(); })));
  $('#dur').replaceChildren(...x.dur.map((a, i) => btn([a], () => { S.u = [1, 1.5, 2][i]; if (S.h + S.u > 24) S.h = 24 - Math.ceil(S.u); calc(); })));
  $('#tb').replaceChildren(...x.rows.map(r => { const d = el('div', null, 'rw'); d.append(el('span', r[0]), el('small', r[1]), el('b', money(PR[r[2]]))); return d; }));
  $('#rb').replaceChildren(...x.rv.map(r => { const b = el('blockquote'), p = el('p'); r[0].split(' ').forEach((w, i) => { if (i) p.append(' '); p.append(el('span', w)); }); b.append(p, el('cite', x.rvC)); return b; })); $('#tag b').textContent = NAME; $('#adr').textContent = ADDR || x.noA;
  $('#dl').replaceChildren(...x.dl.map(r => { const d = el('div'); d.append(el('dt', r[0]), el('dd', r[1])); return d; })); $('#fq').replaceChildren(...x.fq.map(r => { const d = el('details'); d.append(el('summary', r[0]), el('p', r[1])); return d; }));
  $('#gis').href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME + (ADDR ? ' ' + ADDR : '')); const a = $('#rgA'); a.href = WA ? wl(x.rgM) : '#book'; if (!WA) a.removeAttribute('target');
  $('#nt').textContent = ''; hours(); calc(); if (window.__re) __re();
}
$$('[data-l]').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('pole-l', L); } catch (e) { } text(); });
$('#mn').onclick = () => { S.n = Math.max(4, S.n - 1); S.pl = 1; calc(); }; $('#ps').onclick = () => { S.n = Math.min(24, S.n + 1); S.pl = 1; calc(); };
$('#fm').onsubmit = e => {
  e.preventDefault(); if (!WA) { $('#nt').textContent = t().noWa; return; }
  const m = t().msg({ d: dlab(S.d), a: hh(S.h), b: hh(S.h + S.u), f: t().f[S.f].join(' '), n: S.n, t: money(cost()).replace(/\u00a0/g, ' '), nm: clean($('#nm').value, 40) }), u = wl(m); window.__last = u; const w = window.open(u, '_blank', 'noopener'); if (w === undefined) location.href = u;
};
// кадры своих рендеров: в памяти держим только соседние, поэтому прокрутка не тормозит
class Seq {
  constructor(cv, n, src, o = {}) { Object.assign(this, { cv, n, src, cx: cv.getContext('2d'), bl: Array(n).fill(null), bm: new Map(), busy: new Set(), on: false, last: -1, want: 0, dir: 1, R: 9, ax: .5, ay: .5 }, o); this.key = i => i % this.st === 0 || i === n - 1; this.st = o.st || 9; }
  start() {
    if (this.on) return; this.on = true; const all = [...Array(this.n).keys()], q = calm && this.one != null ? [this.one] : [...new Set([this.want | 0, 0, ...all.filter(this.key), ...all.filter(i => i % 3 === 0), ...all])];
    const run = async () => { while (q.length) { const i = q.shift(); try { const r = await fetch(this.src(i)); if (!r.ok) continue; this.bl[i] = await r.blob(); this.pump(); } catch (e) { } } }; for (let k = 0; k < 5; k++) run();
  }
  pump() {
    const w = Math.round(this.want), near = i => Math.abs(i - w); if (this.busy.size >= 3) return;
    const c = []; for (let i = 0; i < this.n; i++) if (this.bl[i] && !this.bm.has(i) && !this.busy.has(i) && (near(i) <= this.R || this.key(i))) c.push(i);
    c.sort((a, b) => (near(a) + ((a - w) * this.dir < 0 ? 2 : 0)) - (near(b) + ((b - w) * this.dir < 0 ? 2 : 0)));
    for (const i of c.slice(0, 3 - this.busy.size)) { this.busy.add(i); this.dec(this.bl[i]).then(b => { this.busy.delete(i); if (this.bm.has(i)) return; this.bm.set(i, b); this.trim(); this.show(); this.pump(); }).catch(() => { this.busy.delete(i); this.bl[i] = null; }); }
  }
  dec(b) { if (window.createImageBitmap) return createImageBitmap(b); return new Promise((r, x) => { const m = new Image(), u = URL.createObjectURL(b); m.onload = () => { r(m); URL.revokeObjectURL(u); }; m.onerror = x; m.src = u; }); }
  trim() { const w = Math.round(this.want); for (const [i, b] of this.bm) if (Math.abs(i - w) > this.R + 4 && !this.key(i) && i !== this.last) { if (b.close) b.close(); this.bm.delete(i); } }
  to(x) { x = cl(x, 0, this.n - 1); if (x !== this.want) this.dir = x > this.want ? 1 : -1; this.want = x; this.show(); this.pump(); }
  show(f) {
    let b = -1, d = 1e9; const w = Math.round(this.want); for (const i of this.bm.keys()) { const e = Math.abs(i - w); if (e < d) { d = e; b = i; } } if (b < 0 || (b === this.last && !f)) return;
    const m = this.bm.get(b), c = this.cv, W = c.clientWidth, H = c.clientHeight; if (!W) return; this.last = b;
    const s = Math.max(W / m.width, H / m.height), k = Math.min(1 / s, Math.min(devicePixelRatio || 1, 2)), cw = Math.round(W * k), ch = Math.round(H * k); if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; } else if (this.alpha) this.cx.clearRect(0, 0, cw, ch);
    const z = s * k, w2 = m.width * z, h2 = m.height * z, ox = (cw - w2) * this.ax, oy = (ch - h2) * this.ay; this.cx.drawImage(m, ox, oy, w2, h2); this.box = [ox / k, oy / k, w2 / k, h2 / k]; if (this.after) this.after(b);
  }
}
const pad = (i, n) => String(i).padStart(n, '0'), port = innerWidth / innerHeight < .95, B = $$('.bt'), film = $('#film'), hd = $('#hd'), rev = $('#rev'), wh = $('#where');
const F = new Seq($('#cv'), port ? 109 : 55, i => port ? `img/f${pad(i, 3)}.webp` : `img/l${pad(i, 2)}.webp?v=1`, { one: 0 });
const G = new Seq($('#bc'), 36, i => `img/r${pad(i, 2)}.webp`, { R: 36, st: 1, alpha: true, one: 0 });
const M = new Seq($('#mc'), 72, i => `img/c${pad(i, 2)}.webp`, { ay: .74, one: 71, after: i => tagAt(i) });
window.__q = { F, G, M };
function beats(p) {
  const R = [[-1, -.5, .10, .22], [.32, .42, .56, .66], [.76, .86, 2, 3]];
  B.forEach((e, i) => { const r = R[i], o = sm((p - r[0]) / (r[1] - r[0])) * (1 - sm((p - r[2]) / (r[3] - r[2]))); e.style.opacity = o; e.style.visibility = o < .01 ? 'hidden' : 'visible'; e.style.transform = `translateY(${(p < r[1] ? 1 : -1) * (1 - o) * 26}px)`; });
  $('#pr').style.transform = `scaleX(${p})`;
}
// отзывы: мяч катится, слова встают и ложатся
let WD = [], geo = null; const SG = [[.02, .24], [.38, .60], [.73, .95]];
function reviews(p) {
  if (!geo) return; const { W, D, g } = geo, xr = W - g - D, xl = g, s = SG.map(([a, b]) => sm((p - a) / (b - a)));
  const x = p < .3 ? -D * 1.3 + (xr + D * 1.3) * s[0] : p < .66 ? xr + (xl - xr) * s[1] : xl + (xr - xl) * s[2];
  $('#bl').style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; G.to((((x / (D / 2)) / (2 * Math.PI) * 36) % 36 + 36) % 36);
  WD.forEach((w, k) => {
    const lr = k !== 1; w.el.forEach((e, i) => {
      const ui = lr ? w.u[i] : 1 - w.u[i], q0 = k ? .16 : 0, a = sm((s[k] - q0 - ui * .6) / .24), n = k < 2 ? sm((s[k + 1] - (lr ? 1 - w.u[i] : w.u[i]) * .6) / .15) : 0, v = a * (1 - n); if (w.v[i] === v) return; w.v[i] = v;
      e.style.opacity = cl(v * 1.6); e.style.transform = v > .999 ? 'none' : `perspective(620px) rotateX(${(a < 1 ? -(1 - a) : n) * 92}deg)`;
    }); w.c.style.opacity = sm((s[k] - .85) / .15) * (k < 2 ? 1 - sm(s[k + 1] / .2) : 1);
  });
}
// карта: подпись с названием держится за арену
let CP = []; fetch('img/city.json').then(r => r.json()).then(j => { CP = j; tagAt(M.last); }).catch(() => { });
function tagAt(i) { const c = CP[i], b = M.box, t = $('#tag'); if (!c || !b) { t.style.opacity = 0; return; } const W = $('#mp').clientWidth, hw = $('#tag b').offsetWidth / 2 + 10, x = b[0] + c[0] * b[2], y = b[1] + c[1] * b[3], o = y > 66 && i > 40 ? 1 : 0; t.style.opacity = o; t.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; $('#tag b').style.left = (cl(x, hw, Math.max(hw, W - hw)) - x) + 'px'; }
function map(p) { M.to(cl((p - .03) / .9) * 71); const d = $('#dl').children; [0, .80, .92].forEach((k, i) => d[i] && d[i].classList.toggle('on', p >= k)); }
// один цикл на всю страницу
const SC = [{ e: film, f: p => { F.to(p * (F.n - 1)); beats(p); } }, { e: rev, f: reviews }, { e: wh, f: map }].map(o => ({ ...o, a: 0, h: 1, p: 0, t: 0 }));
let going = false, lt = 0, ly = 0;
function measure() {
  SC.forEach(o => { const r = o.e.getBoundingClientRect(); o.a = r.top + scrollY; o.h = Math.max(1, r.height - o.e.firstElementChild.offsetHeight); });
  const W = innerWidth < document.documentElement.clientWidth ? innerWidth : document.documentElement.clientWidth; geo = { W, D: $('#bl').offsetWidth, g: parseFloat(getComputedStyle($('#rev h2')).paddingLeft) + Math.max(0, (W - 1320) / 2) };
  WD = $$('#rb blockquote').map(b => { const el = [...b.querySelectorAll('p span')]; return { el, c: b.querySelector('cite'), v: [], u: el.map(e => { let x = e.offsetWidth / 2, n = e; while (n && n !== document.body) { x += n.offsetLeft; n = n.offsetParent; } return cl(x / W); }) }; });
}
window.__re = () => { measure(); if (calm) return; SC.forEach(o => o.f(o.p)); };
function loop(n) {
  const k = 1 - Math.exp(-Math.min(64, n - lt) / 85); lt = n; let more = false;
  for (const o of SC) { if (o.p === o.t) continue; o.p += (o.t - o.p) * k; if (Math.abs(o.t - o.p) < .0003) o.p = o.t; else more = true; o.f(o.p); }
  if (more) requestAnimationFrame(loop); else going = false;
}
function onS() {
  const y = scrollY, fe = film.offsetHeight, past = y > fe - 70; hd.classList.toggle('s', past); document.body.classList.toggle('dk', !past); hd.classList.toggle('h', past && y > ly + 2 && y > fe + 140); ly = y;
  if (calm) return; for (const o of SC) o.t = cl((y - o.a) / o.h); if (!going) { going = true; lt = performance.now() - 16; requestAnimationFrame(loop); }
}
addEventListener('scroll', onS, { passive: true }); let rw = 0; new ResizeObserver(() => { cancelAnimationFrame(rw); rw = requestAnimationFrame(() => { __re(); [F, G, M].forEach(s => s.show(true)); onS(); }); }).observe(document.body); $('#hrs').addEventListener('pointerdown', () => S.touched = true);
const near = new IntersectionObserver(a => a.forEach(e => { if (e.isIntersecting) { (e.target === rev ? G : M).start(); near.unobserve(e.target); } }), { rootMargin: '250% 0px' }); near.observe(rev); near.observe(wh);
F.start(); if (calm) { rev.classList.add('calm'); M.want = 71; $('#where').style.height = 'auto'; }
const io = new IntersectionObserver(a => a.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); } }), { threshold: .12 }); $$('.rv').forEach(e => io.observe(e));
text(); measure(); if (calm) map(1); else SC.forEach(o => o.f(0)); onS();
