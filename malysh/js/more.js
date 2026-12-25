/* Моушн-блоки: занятие по минутам, сертификат, 3D-отзывы, 3D-карта, появление заголовков */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = t => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
export const M = {
  ru: {
    nWhere: 'Адрес', min: 'мин', firstH: 'Первое занятие по минутам',
    steps: [[0, 'Приходите чуть раньше', 'Спокойно раздеваетесь в тёплой раздевалке. Пеленальный стол уже ждёт.'], [10, 'Тёплый душ', 'Малыш привыкает к воде ещё до бассейна, у вас на руках.'], [15, 'Знакомство', 'Инструктор берёт малыша, вы стоите рядом и всё видите.'], [20, 'Первое движение', 'Лежим на спинке, плещемся, слушаем воду. Столько, сколько малышу нравится.'], [35, 'Полотенце и обнимашки', 'Вытираемся в тепле, кормим, одеваемся без спешки.']],
    giftH: 'Подарите первое плавание', giftP: 'Молодой маме на рождение малыша или на Новый год. Впишите имя, и оно появится на сертификате.', giftL: 'Имя малыша', giftD: 'Амина', giftT: 'Подарочный сертификат', giftS: 'на первое занятие в воде', giftF: 'для', giftB: 'Подарить в WhatsApp',
    giftM: (c, n) => `Здравствуйте! Хочу подарить сертификат на первое занятие.\n\nКлуб: ${c}\nИмя на сертификате: ${n}`,
    revH: 'Говорят мамы', all: 'Читать отзывы в 2ГИС', cnt: c => `оценок в 2ГИС: ${c}`, prev: 'Предыдущий отзыв', next: 'Следующий отзыв', tag: 'Пример отзыва',
    revs: ['Боялась больше, чем сын. На третьем занятии он уже смеялся в воде.', 'Понравилось, что не торопят. Дочка плакала, нас просто подождали.', 'Тренер объясняет каждое движение. Теперь дома в ванной повторяем.', 'Раздевалка тёплая. Зимой это было для меня главным.', 'Папа пришёл посмотреть, а в итоге сам зашёл в воду с сыном.', 'Записалась в WhatsApp за минуту, пока малышка спала.'],
    whereH: 'Как нас найти', addr: 'Адрес', noAddr: 'Здесь будет адрес вашего клуба', hours: 'Часы работы', hoursV: 'Ежедневно, 9:00–20:00', car: 'На машине', carV: 'Парковка у входа', baby: 'С коляской', babyV: 'Есть пандус', go: 'Маршрут в 2ГИС', map: 'Схема для примера, поворачивается пальцем', south: 'горы, юг'
  },
  kz: {
    nWhere: 'Мекенжай', min: 'мин', firstH: 'Алғашқы сабақ минутпен',
    steps: [[0, 'Сәл ертерек келесіз', 'Жылы бөлмеде асықпай шешінесіз. Бала орайтын үстел дайын тұрады.'], [10, 'Жылы душ', 'Сәби бассейнге дейін-ақ, сіздің қолыңызда суға үйренеді.'], [15, 'Танысу', 'Нұсқаушы сәбиді қолына алады, сіз қасында тұрып бәрін көресіз.'], [20, 'Алғашқы қимыл', 'Арқамен жатамыз, су шашамыз, суды тыңдаймыз. Сәбиге қанша ұнаса, сонша.'], [35, 'Сүлгі мен құшақ', 'Жылыда сүртініп, тамақтандырып, асықпай киінеміз.']],
    giftH: 'Алғашқы жүзуді сыйлаңыз', giftP: 'Жас анаға сәбидің туған күніне не Жаңа жылға. Атын жазыңыз, ол сертификатқа шығады.', giftL: 'Сәбидің аты', giftD: 'Амина', giftT: 'Сыйлық сертификаты', giftS: 'судағы алғашқы сабаққа', giftF: 'кімге:', giftB: 'WhatsApp арқылы сыйлау',
    giftM: (c, n) => `Сәлеметсіз бе! Алғашқы сабаққа сертификат сыйлағым келеді.\n\nКлуб: ${c}\nСертификаттағы есім: ${n}`,
    revH: 'Аналар не дейді', all: '2GIS-тегі пікірлерді оқу', cnt: c => `2GIS-тегі баға саны: ${c}`, prev: 'Алдыңғы пікір', next: 'Келесі пікір', tag: 'Пікір үлгісі',
    revs: ['Ұлымнан гөрі өзім қатты қорықтым. Үшінші сабақта ол суда күліп жүрді.', 'Асықтырмайтыны ұнады. Қызым жылағанда бізді жай ғана күтті.', 'Жаттықтырушы әр қимылды түсіндіреді. Енді үйде ваннада қайталаймыз.', 'Киім ауыстыратын бөлме жылы. Қыста мен үшін ең маңыздысы осы болды.', 'Әкесі көруге келіп, ақыры ұлымен бірге өзі суға түсті.', 'Қызым ұйықтап жатқанда WhatsApp-та бір минутта жазылдым.'],
    whereH: 'Бізді қалай табасыз', addr: 'Мекенжай', noAddr: 'Мұнда клубыңыздың мекенжайы болады', hours: 'Жұмыс уақыты', hoursV: 'Күн сайын, 9:00–20:00', car: 'Көлікпен', carV: 'Кіреберісте тұрақ бар', baby: 'Арбамен', babyV: 'Пандус бар', go: '2GIS-тегі бағыт', map: 'Мысал үшін сызба, саусақпен бұрылады', south: 'таулар, оңтүстік'
  }
};

export function initMore(o) {
  let t = M.ru, W = 0, giftName = '';
  const vis = new Map(), io = new IntersectionObserver(es => es.forEach(e => vis.set(e.target, e.isIntersecting)), { rootMargin: '80px' });
  const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; };

  /* круг, вид сбоку-сверху */
  function buoy(x, cx, cy, R, sq, rot) {
    x.save(); x.translate(cx, cy); x.scale(1, sq); const w = R * .56; x.lineWidth = w; x.lineCap = 'butt';
    for (let i = 0; i < 8; i++) { x.beginPath(); x.strokeStyle = i % 2 ? '#fff' : '#f2452b'; const a = rot + i * Math.PI / 4; x.arc(0, 0, R - w / 2, a - (i % 2 ? .19 : .6), a + (i % 2 ? .19 : .6)); x.stroke(); }
    for (let i = 1; i < 8; i += 2) { x.beginPath(); x.strokeStyle = '#fff'; const a = rot + i * Math.PI / 4; x.arc(0, 0, R - w / 2, a - .2, a + .2); x.stroke(); }
    x.lineWidth = w * .22; x.strokeStyle = 'rgba(255,255,255,.38)'; x.beginPath(); x.arc(0, 0, R - w * .42, 3.5, 5.6); x.stroke();
    x.strokeStyle = 'rgba(5,50,59,.2)'; x.lineWidth = w * .3; x.beginPath(); x.arc(0, 0, R - w * .2, .3, 2.7); x.stroke(); x.restore();
  }

  /* ---- занятие по минутам ---- */
  const first = $('#first'), fc = $('#fwave'); io.observe(first); let fp = 0, fs = -1, lv = .2;
  function firstDraw(T, dt) {
    const r = first.getBoundingClientRect(), n = t.steps.length; const p = calm ? 0 : cl(-r.top / Math.max(1, r.height - innerHeight)); fp += (p - fp) * (1 - Math.exp(-dt * 9));
    const q = fp * (n - 1), i = Math.min(n - 2, Math.floor(q)), f = sm(q - i), m = lerp(t.steps[i][0], t.steps[i + 1][0], f), k = Math.round(q);
    $('#fmin').textContent = Math.round(m); if (k !== fs) { fs = k; $$('#fsteps>li').forEach((e, j) => { e.classList.toggle('on', j === k); e.classList.toggle('past', j < k); }); }
    const L = [.10, .22, .34, .40, .14], tl = lerp(L[i], L[i + 1], f); lv += (tl - lv) * (1 - Math.exp(-dt * 5));
    const [x, w, h] = fit(fc); const Y = (a, s = 0) => h * (1 - lv) + Math.sin(a * .011 + T * 1.3 + s) * (7 + lv * 20) + Math.sin(a * .027 - T * 1.9 + s) * (3 + lv * 8);
    [[2.1, 'rgba(127,214,216,.55)', -14], [1, 'rgba(43,168,180,.8)', -5], [0, null, 6]].forEach(([s, c, d]) => {
      x.beginPath(); x.moveTo(0, h); for (let a = 0; a <= w + 12; a += 12) x.lineTo(a, Y(a, s) + d); x.lineTo(w, h); x.closePath();
      if (c) x.fillStyle = c; else { const g = x.createLinearGradient(0, h * .5, 0, h); g.addColorStop(0, '#13899a'); g.addColorStop(1, '#064a57'); x.fillStyle = g; }
      x.fill(); if (s === 1) { const R = Math.min(74, w * .115), cx = lerp(R + 24, w - R - 24, fp), y = Y(cx) - R * .12, a = Math.atan2(Y(cx + 40) - Y(cx - 40), 80); x.save(); x.translate(cx, y); x.rotate(a); buoy(x, 0, 0, R, .46, fp * 9 + T * .15); x.restore(); }
    });
  }

  /* ---- сертификат ---- */
  const card = $('#gcard'), gw = $('#gwrap'); io.observe(gw); let gx = 0, gy = 0, tx = 0, ty = 0, held = 0;
  gw.addEventListener('pointermove', e => { const r = gw.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; held = 1.6; }, { passive: true });
  function giftDraw(T, dt) {
    held -= dt; if (held < 0 && !calm) { const r = gw.getBoundingClientRect(); tx = Math.sin(T * .7) * .55; ty = cl((r.top + r.height / 2) / innerHeight - .5, -.6, .6) * 1.3; }
    const k = 1 - Math.exp(-dt * 6); gx += (tx - gx) * k; gy += (ty - gy) * k;
    card.style.transform = `rotateY(${gx * 17}deg) rotateX(${-gy * 13}deg)`; card.style.setProperty('--sx', 50 + gx * 60 + '%'); card.style.setProperty('--sy', 50 + gy * 60 + '%');
  }
  const gname = () => giftName || t.giftD;
  $('#gin').addEventListener('input', e => { giftName = o.clean(e.target.value, 18); $('#gname').textContent = gname(); });
  $('#gbtn').addEventListener('click', () => { const w = o.link(t.giftM(o.name, gname())); if (w) window.open(w, '_blank', 'noopener'); else { const b = $('#gbtn'); b.textContent = o.noWa(); setTimeout(() => b.textContent = t.giftB, 2600); } });

  /* ---- отзывы: карусель ---- */
  const car = $('#car'), cs = $('#cstage'); io.observe(cs); let ang = 0, va = 0, goal = null, drag = null, cards = [];
  const stepA = () => 360 / cards.length;
  function revDraw(T, dt) {
    if (drag) { } else if (goal != null) { ang += (goal - ang) * (1 - Math.exp(-dt * 6)); if (Math.abs(goal - ang) < .05) { ang = goal; if (calm) return paintCar(); goal = null; hold = 4; } }
    else if (Math.abs(va) > 4) { ang += va * dt; va *= Math.exp(-dt * 2.4); if (Math.abs(va) <= 4) snap(); }
    else if (!calm) { hold -= dt; if (hold < 0) goal = Math.round(ang / stepA()) * stepA() - stepA(); }
    paintCar();
  }
  let hold = 3; const snap = () => { goal = Math.round(ang / stepA()) * stepA(); };
  function paintCar() {
    const w = cs.clientWidth, cw = Math.min(360, w * .78), R = Math.max(cw * 1.16, Math.min(560, w * .46));
    cards.forEach((c, i) => { const a = (i * stepA() + ang) * Math.PI / 180, z = Math.cos(a), x = Math.sin(a); c.style.width = cw + 'px'; c.style.transform = `translate(-50%,-50%) translate3d(${x * R}px,${(1 - z) * -16}px,${(z - 1) * R}px) rotateY(${x * 38}deg)`; c.style.opacity = cl(.12 + (z + .55) * .75); c.style.zIndex = Math.round(z * 100) + 100; c.style.visibility = z < -.5 ? 'hidden' : ''; c.toggleAttribute('data-front', z > .9); });
  }
  cs.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { x: e.clientX, a: ang, l: e.clientX, t: performance.now() }; goal = null; va = 0; });
  addEventListener('pointermove', e => { if (!drag) return; const k = 90 / Math.max(300, cs.clientWidth * .8), n = performance.now(); va = lerp(va, (e.clientX - drag.l) * k / Math.max(.008, (n - drag.t) / 1000), .4); drag.l = e.clientX; drag.t = n; ang = drag.a + (e.clientX - drag.x) * k; }, { passive: true });
  const up = () => { if (!drag) return; drag = null; hold = 4; va = cl(va, -160, 160); if (Math.abs(va) <= 4) snap(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  $('#cprev').onclick = () => { goal = Math.round((goal ?? ang) / stepA()) * stepA() + stepA(); }; $('#cnext').onclick = () => { goal = Math.round((goal ?? ang) / stepA()) * stepA() - stepA(); };

  /* ---- 3D-карта ---- */
  const mc = $('#map3'); io.observe(mc); let yaw = -.5, vy = 0, md = null, rise = 0, seen = false;
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const B = [], TR = []; const st = [-3.2, 0, 3.2];                                  // улицы
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
    const x = i * 1.07 + (rnd() - .5) * .1, z = j * 1.07 + (rnd() - .5) * .1; if (st.some(s => Math.abs(x - s) < .52 || Math.abs(z - s) < .52)) continue;
    if (x > .4 && x < 2.8 && z > -2.9 && z < -.4) { if (!(Math.abs(x - 1.6) < .8 && Math.abs(z + 1.6) < .8)) for (let k = 0; k < 2; k++) TR.push([x + (rnd() - .5) * .7, z + (rnd() - .5) * .7, .16 + rnd() * .12]); continue; }
    if (rnd() < .13) { for (let k = 0; k < 3; k++) TR.push([x + (rnd() - .5) * .8, z + (rnd() - .5) * .8, .15 + rnd() * .14]); continue; }
    B.push({ x, z, w: .30 + rnd() * .13, d: .30 + rnd() * .13, h: .22 + rnd() * rnd() * 1.5, k: rnd() });
  }
  const CLUB = { x: 1.6, z: -1.6, w: .62, d: .46, h: .42, club: true }; B.push(CLUB);
  const RT = [[-5.6, 3.2], [-3.2, 3.2], [-3.2, 0], [1.6, 0], [1.6, -1.05]]; const RL = RT.slice(1).map((p, i) => Math.hypot(p[0] - RT[i][0], p[1] - RT[i][1])), RS = RL.reduce((a, b) => a + b);
  const onR = s => { let d = cl(s) * RS; for (let i = 0; i < RL.length; i++) { if (d <= RL[i]) return [lerp(RT[i][0], RT[i + 1][0], d / RL[i]), lerp(RT[i][1], RT[i + 1][1], d / RL[i]), i]; d -= RL[i]; } return [...RT.at(-1), 3]; };
  mc.addEventListener('pointerdown', e => { md = { x: e.clientX, y: yaw }; }); addEventListener('pointermove', e => { if (md) yaw = cl(md.y + (e.clientX - md.x) * .006, -1.25, .75); }, { passive: true }); addEventListener('pointerup', () => md = null); addEventListener('pointercancel', () => md = null);
  function mapDraw(T, dt) {
    const r = mc.getBoundingClientRect(); if (r.top < innerHeight * .75) seen = true; if (seen) rise = calm ? 9 : Math.min(9, rise + dt);
    const [x, w, h] = fit(mc); const ya = yaw + (md || calm ? 0 : Math.sin(T * .22) * .10), c = Math.cos(ya), s = Math.sin(ya), pi = .80, cp = Math.cos(pi), sp = Math.sin(pi), D = 13, F = Math.max(w * 1.28, h * 1.45), cy0 = h * .69;
    const P = (px, py, pz) => { const X = px * c - pz * s, Z = px * s + pz * c, y = py * cp - Z * sp, z = D - (Z * cp + py * sp); return [w / 2 + X / z * F, cy0 - y / z * F, z]; };
    /* небо и горы на юге */
    let g = x.createLinearGradient(0, 0, 0, h * .5); g.addColorStop(0, '#bfe6e8'); g.addColorStop(1, '#eef8f7'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const hz = Math.max(h * .20, P(0, 0, -8.6)[1] + h * .03); [[.165, '#a9d3d8', 1.0, 0], [.095, '#7fb9c1', 1.7, 40]].forEach(([H, col, fr, of], k) => {
      const mh = h * H, o2 = -ya * w * (.35 + k * .2) + of, Yf = a => { const u = (a + o2) / w * 6 * fr; return hz - mh * (.52 + .24 * Math.abs(Math.sin(u * 1.3 + k)) + .18 * Math.abs(Math.sin(u * 2.9 + 1.3)) + .06 * Math.abs(Math.sin(u * 7.1))); };
      x.beginPath(); x.moveTo(0, hz + 40); for (let a = 0; a <= w + 4; a += 4) x.lineTo(a, Yf(a)); x.lineTo(w, hz + 40); x.closePath(); x.fillStyle = col; x.fill();
      if (!k) { x.save(); x.clip(); x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.moveTo(0, 0); for (let a = 0; a <= w + 4; a += 4) x.lineTo(a, hz - mh * .74 + Math.sin(a * .16) * 5 + Math.sin(a * .051) * 7); x.lineTo(w, 0); x.closePath(); x.fill(); x.restore(); }
    });
    x.fillStyle = '#2d5a63'; x.font = '500 14px Geologica,sans-serif'; x.textAlign = 'center'; x.fillText(t.south, w / 2, h * .035 + 12);
    const poly = (a, f, k) => { x.beginPath(); a.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); if (f) { x.fillStyle = f; x.fill(); } if (k) { x.strokeStyle = k; x.stroke(); } };
    const G = 6.6; poly([P(-G, 0, -G), P(G, 0, -G), P(G, 0, G), P(-G, 0, G)], '#d3ebea'); poly([P(-G, 0, G), P(G, 0, G), P(G, -.35, G), P(-G, -.35, G)], '#9fcdd0'); if (c > 0) { const sx = s > 0 ? -G : G; poly([P(sx, 0, -G), P(sx, 0, G), P(sx, -.35, G), P(sx, -.35, -G)], '#8cc0c5'); }
    st.forEach(a => { poly([P(a - .27, 0, -G), P(a + .27, 0, -G), P(a + .27, 0, G), P(a - .27, 0, G)], '#fff'); poly([P(-G, 0, a - .27), P(G, 0, a - .27), P(G, 0, a + .27), P(-G, 0, a + .27)], '#fff'); });
    poly([P(.42, 0, -2.85), P(2.8, 0, -2.85), P(2.8, 0, -.42), P(.42, 0, -.42)], '#b5dfcf');
    /* маршрут */
    const e = sm(cl((rise - .9) / 2.2)); if (e > 0) { x.lineJoin = x.lineCap = 'round'; const [ex, ez, ei] = onR(e); const pts = RT.slice(0, ei + 1).concat([[ex, ez]]).map(p => P(p[0], .01, p[1])); for (const [lw, col] of [[10, 'rgba(255,255,255,.95)'], [5.5, '#f2452b']]) { x.lineWidth = lw * cl(w / 700, .75, 1.2); x.strokeStyle = col; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); }
      if (e >= 1 && !calm) { const [a, b] = onR((T * .16) % 1), p = P(a, .05, b); x.fillStyle = '#fff'; x.strokeStyle = '#f2452b'; x.lineWidth = 3; x.beginPath(); x.arc(p[0], p[1], 6, 0, 7); x.fill(); x.stroke(); } }
    /* деревья и дома по глубине */
    const L = [...B.map(b => ({ b, z: P(b.x, 0, b.z)[2] })), ...TR.map(b => ({ r: b, z: P(b[0], 0, b[1])[2] }))].sort((a, b) => b.z - a.z); x.lineWidth = 1;
    for (const { b, r: q } of L) {
      if (q) { const gr = sm(cl(rise * 1.4 - .3)); if (!gr) continue; const p = P(q[0], q[2] * gr, q[1]), p0 = P(q[0], 0, q[1]), R = q[2] / p[2] * F * .62 * gr; x.strokeStyle = '#4c8f86'; x.lineWidth = 2; x.beginPath(); x.moveTo(...p0); x.lineTo(p[0], p[1]); x.stroke(); x.fillStyle = '#4fae93'; x.beginPath(); x.arc(p[0], p[1], R, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.arc(p[0] - R * .25, p[1] - R * .3, R * .5, 0, 7); x.fill(); continue; }
      const dl = b.club ? .5 : (Math.hypot(b.x - 1.6, b.z + 1.6) * .11), gr = calm ? 1 : (u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 5))(cl((rise - dl) / .9)); if (gr <= .01) continue;
      const H = b.h * gr, v = (sx, sz, y) => P(b.x + sx * b.w, y, b.z + sz * b.d), C = b.club ? ['#ffffff', '#0b7285', '#085764'] : ['#f7fcfb', b.k > .5 ? '#b4d9dc' : '#c2e1e2', b.k > .5 ? '#94c4c9' : '#a3ced2'];
      const sx = s > 0 ? -1 : 1; poly([v(sx, -1, 0), v(sx, 1, 0), v(sx, 1, H), v(sx, -1, H)], C[2]); poly([v(-1, 1, 0), v(1, 1, 0), v(1, 1, H), v(-1, 1, H)], C[1]); poly([v(-1, -1, H), v(1, -1, H), v(1, 1, H), v(-1, 1, H)], C[0]);
      if (!b.club && H > .3) { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; for (let y = .16; y < H - .06; y += .16) { const a = v(-1, 1, y), d = v(1, 1, y); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(d[0], d[1]); x.stroke(); } }
      if (b.club) { const q2 = [[-.72, -.6], [.72, -.6], [.72, .6], [-.72, .6]].map(a => v(a[0], a[1], H + .001)); poly(q2, '#2fb4c0'); x.save(); x.beginPath(); q2.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.clip(); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.5; for (let k = 0; k < 4; k++) { x.beginPath(); for (let u = -1; u <= 1.01; u += .1) { const p = v(u, -.5 + k * .33 + Math.sin(u * 7 + T * 2 + k) * .07, H); x.lineTo(p[0], p[1]); } x.stroke(); } x.restore(); }
    }
    /* круг-метка над клубом */
    const dr = calm ? 1 : cl((rise - 2.7) / .8); if (dr > 0) { const bo = dr < 1 ? (1 - Math.pow(1 - dr, 2)) : 1, y = CLUB.h + .95 + (1 - bo) * 3 + (calm ? 0 : Math.sin(T * 1.8) * .06), p = P(CLUB.x, y, CLUB.z), p0 = P(CLUB.x, CLUB.h, CLUB.z), R = .46 / p[2] * F;
      if (!calm) for (let k = 0; k < 2; k++) { const u = (T * .5 + k * .5) % 1; x.strokeStyle = `rgba(242,69,43,${(1 - u) * .7})`; x.lineWidth = 2.5; x.beginPath(); x.ellipse(p0[0], p0[1], R * (.3 + u * 1.7), R * (.3 + u * 1.7) * .62, 0, 0, 7); x.stroke(); }
      x.strokeStyle = 'rgba(217,58,32,.9)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(p0[0], p0[1]); x.lineTo(p[0], p[1] + R * .9); x.stroke(); buoy(x, p[0], p[1], R, 1, T * .4);
      const nm = o.name; x.globalAlpha = dr; x.font = '600 16px Geologica,sans-serif'; const nw = x.measureText(nm).width + 26, nx = cl(p[0], nw / 2 + 8, w - nw / 2 - 8), ny = p[1] - R - 24; x.fillStyle = '#05323b'; x.beginPath(); x.roundRect(nx - nw / 2, ny - 16, nw, 32, 16); x.fill(); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(nm, nx, ny + 1); x.textBaseline = 'alphabetic'; x.globalAlpha = 1; }
  }

  /* ---- появление ---- */
  const ro = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ro.unobserve(e.target); e.target.classList.add('in'); if (e.target.matches('.row b')) count(e.target); }), { threshold: .25 });
  function count(b) { const f = b.dataset.f || b.textContent, n = +f.replace(/\D/g, ''); if (calm || !n) return; b.dataset.f = f; const s = performance.now(); const go = N => { const u = cl((N - s) / 1100), v = Math.round(n * (1 - Math.pow(1 - u, 4)) / 500) * 500; b.textContent = u < 1 ? v.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸' : f; if (u < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
  function reveal() {
    if (calm) return;
    $$('h2.big').forEach(h => { const a = h.textContent, was = h.classList.contains('in'); h.replaceChildren(...a.split(' ').flatMap((w, i) => { const s = el('span', null, 'w'), k = el('i', w); k.style.transitionDelay = i * 70 + 'ms'; s.append(k); return [s, ' ']; })); h.classList.add('rv'); if (!was) ro.observe(h); });
    $$('.row,.port,.qa details,.where li').forEach((e, i) => { e.classList.add('up'); e.style.transitionDelay = (i % 3) * 90 + 'ms'; ro.observe(e); }); $$('.row b').forEach(b => ro.observe(b));
  }

  function paint(lang) {
    t = M[lang]; $$('[data-m]').forEach(e => e.textContent = t[e.dataset.m]);
    $('#fsteps').replaceChildren(...t.steps.map(([m, a, b]) => { const l = el('li'); l.append(el('h3', a), el('p', b)); if (calm) l.prepend(el('small', `${m} ${t.min}`)); return l; })); fs = -1; if (calm) $$('#fsteps>li').forEach(e => e.classList.add('on'));
    $('#gname').textContent = gname(); $('#gin').placeholder = t.giftD;
    cards = t.revs.map(r => { const c = el('blockquote', null, 'rc'); c.append(el('p', r), el('footer', t.tag)); return c; }); car.replaceChildren(...cards); $('#cprev').setAttribute('aria-label', t.prev); $('#cnext').setAttribute('aria-label', t.next); paintCar();
    const rb = $('#rbig'); rb.hidden = !o.rate; if (o.rate) { $('#rnum').textContent = o.rate; $('#rcnt').textContent = t.cnt(o.cnt); }
    $('#rall').href = $('#wgo').href = o.gis;
    $('#wlist').replaceChildren(...[[t.addr, o.addr || t.noAddr], [t.hours, t.hoursV], [t.car, t.carV], [t.baby, t.babyV]].map(([a, b]) => { const l = el('li'); l.append(el('span', a), el('strong', b)); return l; }));
    reveal();
  }
  let pt = 0; function tick(N) { requestAnimationFrame(tick); const dt = Math.min(.05, (N - pt) / 1000 || .016), T = N / 1000; pt = N; if (document.hidden) return; if (vis.get(first)) firstDraw(calm ? 0 : T, dt); if (vis.get(gw)) giftDraw(T, dt); if (vis.get(cs)) revDraw(T, dt); if (vis.get(mc)) mapDraw(calm ? 0 : T, dt); }
  requestAnimationFrame(tick); addEventListener('resize', paintCar);
  return { paint, setWater: u => { card.style.setProperty('--water', `url(${u})`); } };
}
