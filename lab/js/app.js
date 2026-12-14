import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* ---------- параметры из ссылки: ?n=Название&wa=7701...&r=4.9&c=21&a=Адрес ---------- */
const q = new URLSearchParams(location.search);
const clean = (v, max = 40) => (v || '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const NAME = clean(q.get('n')) || 'Dental Lab';
let WA = (q.get('wa') || '').replace(/\D/g, '');
if (WA.length === 11 && WA[0] === '8') WA = '7' + WA.slice(1);
if (WA.length === 10) WA = '7' + WA;
if (!(WA.length === 11 && WA[0] === '7')) WA = '';
const R = /^\d(\.\d)?$/.test(q.get('r') || '') ? q.get('r') : '';
const C = /^\d{1,5}$/.test(q.get('c') || '') ? q.get('c') : '';
const ADDR = clean(q.get('a'), 70);

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸';
const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const m = n % 10; return n > 10 && n < 20 ? c : m > 1 && m < 5 ? b : m === 1 ? a : c; };

document.title = NAME + ' — зуботехническая лаборатория, Алматы';
$$('.nm').forEach(e => e.textContent = NAME);
$('#yr').textContent = new Date().getFullYear();
if (ADDR) $('#addr').textContent = ADDR;
if (R) { $('#rate').hidden = false; $('#rateT').textContent = '★ ' + R + (C ? ' · ' + C + ' ' + plural(+C, 'оценка', 'оценки', 'оценок') : '') + ' в 2ГИС'; }
const baseMsg = 'Здравствуйте! Пишу с вашего сайта. Хочу отправить скан на работу.';
$$('.wa').forEach(a => a.href = waLink(baseMsg));
$('#courier').href = waLink('Здравствуйте! Нужен курьер: забрать работу из клиники.\nАдрес клиники: ');
$('#gis').href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME + (ADDR ? ' ' + ADDR : ''));

/* ---------- данные ---------- */
const MATS = [
  { id: 'zr', name: 'Цирконий', sub: 'Прочный, для жевательных зубов', price: 25000, days: '5–7 рабочих дней', hud: 'ZrO₂ · Цирконий', rough: .34, cc: .45, ccr: .35, sheen: .5 },
  { id: 'emax', name: 'E.max', sub: 'Прозрачность как у живого зуба', price: 30000, days: '5–7 рабочих дней', hud: 'Li₂Si₂O₅ · E.max', rough: .1, cc: 1, ccr: .04, sheen: .2 },
  { id: 'ven', name: 'Виниры', sub: 'Тонкие, для улыбки', price: 35000, days: '7–10 рабочих дней', hud: 'Керамика · Винир', rough: .14, cc: 1, ccr: .06, sheen: .25 },
  { id: 'imp', name: 'На имплантах', sub: 'Коронка + абатмент', price: 45000, days: '7–10 рабочих дней', hud: 'Ti · Абатмент', rough: .26, cc: .7, ccr: .2, sheen: .3 },
  { id: 'mk', name: 'Металлокерамика', sub: 'Надёжно и доступно', price: 15000, days: '5–7 рабочих дней', hud: 'CoCr + керамика', rough: .24, cc: .8, ccr: .15, sheen: .3 },
  { id: 'pmma', name: 'Временные', sub: 'PMMA на время лечения', price: 6000, days: '1–2 рабочих дня', hud: 'PMMA · Временная', rough: .55, cc: 0, ccr: .5, sheen: .1 },
];
const SHADES = [['A1', '#F2EADA'], ['A2', '#EADFC6'], ['A3', '#E2D2B2'], ['A3.5', '#DAC7A1'], ['A4', '#CDB68C'], ['B1', '#F4EEDF'], ['B2', '#ECE2C9'], ['B3', '#E0CEA8'], ['B4', '#D7C399'], ['C1', '#E6DECB'], ['C2', '#DCD0B6'], ['C3', '#D1C3A6'], ['C4', '#C2B191'], ['D2', '#E5D9C4'], ['D3', '#DACDB3'], ['D4', '#D6C7A8']];
const st = { mat: MATS[0], shade: SHADES[1], qty: 1, urg: 0 };

/* ---------- конструктор ---------- */
$('#mats').innerHTML = MATS.map((m, i) => `<button class="mat${i ? '' : ' on'}" data-i="${i}"><b>${m.name}</b><small>${m.sub}</small><em>от ${fmt(m.price)}</em></button>`).join('');
$('#shades').innerHTML = SHADES.map((s, i) => `<button class="sd${i === 1 ? ' on' : ''}" data-i="${i}" style="--c:${s[1]}" aria-label="Цвет ${s[0]}"><span>${s[0]}</span></button>`).join('');
function updSum() {
  const m = st.mat, k = st.urg ? 1.3 : 1;
  $('#sMat').textContent = m.name + ' × ' + st.qty;
  $('#sSh').textContent = st.shade[0];
  $('#sDays').textContent = st.urg ? (m.id === 'pmma' ? 'за 1 день' : '2–3 рабочих дня') : m.days;
  $('#sTot').textContent = fmt(m.price * st.qty * k);
  $('#vtMat').textContent = m.name; $('#vbPrice').textContent = 'от ' + fmt(m.price); $('#vbSh').textContent = 'VITA ' + st.shade[0];
  $('#hudMat').textContent = m.hud; $('#hudSh').textContent = st.shade[0];
  const cl = clean($('#clinic').value);
  $('#sendOrder').href = waLink('Здравствуйте! Хочу сделать заказ.\n' + (cl ? 'Клиника: ' + cl + '\n' : '') + 'Работа: ' + m.name + ' × ' + st.qty + '\nЦвет: ' + st.shade[0] + '\nСрок: ' + (st.urg ? 'срочно' : 'обычный') + '\nСкан пришлю сюда.');
}
$('#mats').addEventListener('click', e => { const b = e.target.closest('.mat'); if (!b) return; $$('.mat').forEach(x => x.classList.toggle('on', x === b)); st.mat = MATS[+b.dataset.i]; updSum(); crown && crown.setMat(st.mat, true); });
$('#shades').addEventListener('click', e => { const b = e.target.closest('.sd'); if (!b) return; $$('.sd').forEach(x => x.classList.toggle('on', x === b)); st.shade = SHADES[+b.dataset.i]; updSum(); crown && crown.setShade(st.shade[1]); });
$('#qm').onclick = () => { st.qty = Math.max(1, st.qty - 1); $('#qv').textContent = st.qty; updSum(); };
$('#qp').onclick = () => { st.qty = Math.min(28, st.qty + 1); $('#qv').textContent = st.qty; updSum(); };
$('#urg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#urg button').forEach(x => x.classList.toggle('on', x === b)); st.urg = +b.dataset.u; updSum(); });
$('#clinic').addEventListener('input', updSum);
updSum();

/* ---------- отзывы: 3D-кольцо ---------- */
const REV = [
  ['А', 'Айгерим С.', 'стоматолог-ортопед', 'Цирконий садится без коррекции, контакты как надо. Перестала тратить время пациента на подгонку.'],
  ['Д', 'Дамир К.', 'имплантолог', 'Абатменты и коронки на имплантах делают точно по скану. Пишу в WhatsApp — отвечают сразу.'],
  ['М', 'Марина Л.', 'главврач клиники', 'Перешли к ним всей клиникой. Сроки держат, фото работы присылают до отправки.'],
  ['Е', 'Ерлан Т.', 'стоматолог', 'Срочную временную сделали за день, пациент улетал. Выручили.'],
  ['С', 'Сабина А.', 'эстетист', 'Виниры E.max по цвету попали с первого раза, пациентка в восторге.'],
  ['Н', 'Нурлан Б.', 'ортопед', 'Курьер забирает слепки прямо из клиники. Удобно, не нужно никуда ездить.'],
];
const tooth = '<svg viewBox="0 0 64 64"><path d="M20 8c-7 0-12 6-11 15 1 8 4 12 5 20 1 7 3 14 7 14 4 0 4-9 6-14 1-3 2-4 5-4s4 1 5 4c2 5 2 14 6 14 4 0 6-7 7-14 1-8 4-12 5-20 1-9-4-15-11-15-5 0-8 3-12 3S25 8 20 8z"/></svg>';
const ring = $('#ring');
ring.innerHTML = REV.map(r => `<div class="rc"><div class="film">${tooth}</div><div class="st">★★★★★</div><p>«${r[3]}»</p><div class="who"><div class="av">${r[0]}</div><div><b>${r[1]}</b><small>${r[2]}</small></div></div></div>`).join('');
const cards = $$('.rc'); const N = cards.length; let rot = 0, rv = 0, drag = false, lx = 0, auto = true, autoT;
const radius = () => innerWidth < 1000 ? 250 : 420;
function layRing() {
  const Rr = radius();
  cards.forEach((c, i) => {
    const a = (i / N) * 360 + rot; const rad = a * Math.PI / 180; const z = Math.cos(rad);
    c.style.transform = `rotateY(${a}deg) translateZ(${Rr}px)`;
    c.style.opacity = (0.25 + 0.75 * Math.max(0, z)).toFixed(3);
    c.style.zIndex = Math.round(z * 100) + 100;
  });
}
const ringW = $('#ringW');
ringW.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; auto = false; clearTimeout(autoT); });
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; rv = dx * 0.25; rot += rv; });
addEventListener('pointerup', () => { if (!drag) return; drag = false; autoT = setTimeout(() => auto = true, 3500); });
const snapTo = d => { auto = false; clearTimeout(autoT); const step = 360 / N; const target = Math.round((rot + d * step) / step) * step; const s = rot; const t0 = performance.now(); (function an(t) { const k = Math.min(1, (t - t0) / 700); const e = 1 - Math.pow(1 - k, 3); rot = s + (target - s) * e; if (k < 1) requestAnimationFrame(an); else autoT = setTimeout(() => auto = true, 4000); })(t0); };
$('#rPrev').onclick = () => snapTo(1); $('#rNext').onclick = () => snapTo(-1);
let ringVis = false; new IntersectionObserver(es => ringVis = es[0].isIntersecting).observe(ringW);
(function ringLoop() { if (ringVis) { if (auto) rot -= 0.12; else if (!drag) { rot += rv; rv *= 0.92; } layRing(); } requestAnimationFrame(ringLoop); })();
layRing();

/* ---------- FAQ ---------- */
const FAQ = [
  ['Какие сканы вы принимаете?', 'STL и PLY из любых интраоральных сканеров: 3Shape, Medit, iTero и других. Можно прислать проект Exocad. Если скана нет — курьер заберёт обычный слепок.'],
  ['Сколько делается коронка?', 'Обычно 5–7 рабочих дней на одиночную коронку, сложные конструкции — до 10 дней. Срочные работы — от 48 часов, временные — за 1 день.'],
  ['Что, если работа не подошла?', 'Перед отправкой проверяем посадку на модели и присылаем фото. Если в клинике понадобится коррекция по нашей вине — переделаем бесплатно.'],
  ['Как начать работать с вами?', 'Напишите в WhatsApp: пришлите скан первой работы или позовите курьера. Цену и срок назовём до начала работы.'],
  ['Есть ли доставка в клинику?', 'Да, курьер по Алматы забирает слепки и привозит готовые работы. Время согласуем в WhatsApp.'],
  ['Как оплатить?', 'Наличными, переводом или по счёту для клиники. Постоянным клиникам — расчёт раз в месяц по договорённости.'],
];
$('#faqEl').innerHTML = FAQ.map(f => `<div class="qa rv"><button aria-expanded="false"><span>${f[0]}</span><i class="pl"></i></button><div class="ans"><div><p>${f[1]}</p></div></div></div>`).join('');
$('#faqEl').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const qa = b.parentElement, on = !qa.classList.contains('on'); $$('.qa').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', 'false'); }); if (on) { qa.classList.add('on'); b.setAttribute('aria-expanded', 'true'); } });

/* ---------- карта: метки точно на маршруте ---------- */
(() => { const map = $('#mapEl'), svg = map.querySelector('svg'), pin = map.querySelector('.pin'), cl = map.querySelector('.clin');
  const place = () => { const m = svg.getScreenCTM(), r = map.getBoundingClientRect(); if (!m) return; const P = (x, y) => { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; const s = pt.matrixTransform(m); return [s.x - r.left, s.y - r.top]; };
    const a = P(496, 208), b = P(144, 364); pin.style.left = a[0] + 'px'; pin.style.top = a[1] + 'px'; pin.style.transform = 'translate(-50%,calc(-100% + 8px))'; cl.style.left = b[0] + 'px'; cl.style.top = b[1] + 'px'; };
  place(); addEventListener('resize', place); new ResizeObserver(place).observe(map); })();

/* ---------- открыто / закрыто по времени Алматы ---------- */
(() => { const d = new Date(Date.now() + 5 * 3600e3); const wd = d.getUTCDay(), h = d.getUTCHours() + d.getUTCMinutes() / 60;
  const open = (wd >= 1 && wd <= 5 && h >= 9 && h < 19) || (wd === 6 && h >= 10 && h < 16);
  const l = $('#live'); if (!open) { l.classList.add('off'); l.querySelector('span').textContent = 'Сейчас закрыто — напишите, ответим утром'; } })();

/* ---------- скролл, появление, счётчики, процесс ---------- */
const top = $('#top'), fab = $('#fab');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); if (e.target.classList.contains('nums')) countUp(); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => io.observe(el));
function countUp() { $$('.num b').forEach(b => { const n = +b.dataset.n, d = +(b.dataset.d || 0), sm = b.querySelector('small').outerHTML; const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - k, 4); b.innerHTML = (n * e).toFixed(d) + sm; if (k < 1) requestAnimationFrame(f); })(t0); }); }
const procEl = $('#procEl'), procLine = $('#procLine'), pcs = $$('.pc');
function onScroll() {
  const y = scrollY; top.classList.toggle('sc', y > 20); fab.classList.toggle('on', y > 500);
  const r = procEl.getBoundingClientRect(), vh = innerHeight; let p = (vh * 0.75 - r.top) / (r.height); p = Math.max(0, Math.min(1, p));
  if (innerWidth < 1000) { procLine.style.height = (p * 100) + '%'; procLine.style.width = '100%'; } else { procLine.style.width = (p * 100) + '%'; procLine.style.height = '100%'; }
  pcs.forEach((c, i) => c.classList.toggle('on', p >= i / (pcs.length) + 0.02));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* меню */
$('#bg').onclick = () => { document.body.classList.toggle('mo'); $('#mm').classList.toggle('on'); };
$$('#mm a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('mo'); $('#mm').classList.remove('on'); }));

/* курсор */
if (matchMedia('(pointer:fine)').matches) { const cu = $('#cur'); let cx = 0, cy = 0, tx = 0, ty = 0; addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cu.style.opacity = 1; }); (function f() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cu.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(f); })(); document.addEventListener('pointerover', e => cu.classList.toggle('big', !!e.target.closest('a,button,.mat,.sd'))); }

/* ---------- 3D: коронка, которая фрезеруется сканом ---------- */
let crown = null;
const ldb = $('#ldb'); ldb.style.width = '40%';
const finishLoad = () => { ldb.style.width = '100%'; setTimeout(() => { $('#ld').classList.add('out'); document.body.classList.add('in'); }, 250); };
setTimeout(finishLoad, 3500);

try { crown = initCrown(); } catch (e) { console.warn(e); finishLoad(); }

function initCrown() {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 1000 ? 1.6 : 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, .55, 6.4); cam.lookAt(0, -.05, 0);
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd3ff, 1.1); rim.position.set(-4, 2, -3); scene.add(rim);

  const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function shape(geo) {
    const p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const { x, y, z } = v;
      let px = Math.sign(x) * Math.pow(Math.abs(x), .7), pz = Math.sign(z) * Math.pow(Math.abs(z), .7) * .88, py;
      if (y < 0) { const t = -y; const k = 1 - .4 * Math.pow(t, 1.6); px *= k; pz *= k; py = y * 1.02; if (y < -.82) py = -.82 * 1.02 + (y + .82) * .3; }
      else {
        py = y * .74; const t = ss(.15, .92, y); let h = 0;
        for (const [cx, cz, s] of [[.4, .34, .24], [-.4, .34, .22], [.4, -.34, .23], [-.4, -.34, .2], [0, .5, .08], [0, -.5, .06]]) { const d = (px - cx) ** 2 + (pz - cz) ** 2; h += Math.exp(-d / .1) * s; }
        const r2 = px * px + pz * pz; h -= Math.exp(-r2 / .04) * .2;
        h -= Math.exp(-(px * px) / .004) * .09 * Math.exp(-pz * pz / .4);
        h -= Math.exp(-(pz * pz) / .004) * .08 * Math.exp(-px * px / .4);
        py += h * t;
      }
      const bul = 1 + .1 * Math.exp(-((y - .1) ** 2) / .06); px *= bul; pz *= bul;
      p.setXYZ(i, px * .9, py * 1.05, pz * .9);
    }
    geo.computeVertexNormals(); return geo;
  }
  const geoHi = shape(new THREE.SphereGeometry(1, 180, 140));
  const geoLo = shape(new THREE.SphereGeometry(1, 56, 40));

  const planeA = new THREE.Plane(new THREE.Vector3(0, -1, 0), 2), planeB = new THREE.Plane(new THREE.Vector3(0, 1, 0), -2);
  const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(SHADES[1][1]), roughness: .34, metalness: 0, clearcoat: .45, clearcoatRoughness: .35, sheen: .5, sheenRoughness: .6, sheenColor: new THREE.Color('#ffffff'), side: THREE.DoubleSide, clippingPlanes: [planeA] });
  const wireM = new THREE.MeshBasicMaterial({ color: 0x2F5BFF, wireframe: true, transparent: true, opacity: .5, clippingPlanes: [planeB] });
  const grp = new THREE.Group(); scene.add(grp);
  const solid = new THREE.Mesh(geoHi, mat); const wire = new THREE.Mesh(geoLo, wireM); wire.scale.setScalar(1.004);
  grp.add(solid, wire);

  // абатмент (для «На имплантах»)
  const ti = new THREE.MeshPhysicalMaterial({ color: 0xC3C8CF, metalness: 1, roughness: .28, clearcoat: .3 });
  const abut = new THREE.Group();
  const a1 = new THREE.Mesh(new THREE.CylinderGeometry(.34, .42, .5, 48), ti); a1.position.y = -.95;
  const a2 = new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, 1.1, 48), ti); a2.position.y = -1.7;
  abut.add(a1, a2);
  for (let i = 0; i < 9; i++) { const tr = new THREE.Mesh(new THREE.TorusGeometry(.235 - i * .004, .03, 10, 48), ti); tr.rotation.x = Math.PI / 2; tr.position.y = -1.25 - i * .1; abut.add(tr); }
  abut.visible = false; grp.add(abut);

  // лазерное кольцо скана
  const ringG = new THREE.Group(); scene.add(ringG);
  const lr = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.07, 128), new THREE.MeshBasicMaterial({ color: 0x2F5BFF, transparent: true, opacity: .95, side: THREE.DoubleSide, depthWrite: false })); lr.rotation.x = -Math.PI / 2;
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gx = gc.getContext('2d'); const gr = gx.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(127,227,255,0)'); gr.addColorStop(.6, 'rgba(47,91,255,.18)'); gr.addColorStop(.8, 'rgba(47,91,255,.5)'); gr.addColorStop(.9, 'rgba(127,227,255,.7)'); gr.addColorStop(1, 'rgba(127,227,255,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, side: THREE.DoubleSide })); glow.rotation.x = -Math.PI / 2;
  ringG.add(glow, lr);

  // подиум и мягкая тень
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d'); const sg = sx.createRadialGradient(64, 64, 4, 64, 64, 64); sg.addColorStop(0, 'rgba(13,16,21,.32)'); sg.addColorStop(1, 'rgba(13,16,21,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.25; scene.add(shadow);

  // частицы циркониевой пыли
  const PN = 160, pp = new Float32Array(PN * 3); for (let i = 0; i < PN; i++) { const r = 1.6 + Math.random() * 1.4, a = Math.random() * Math.PI * 2; pp[i * 3] = Math.cos(a) * r; pp[i * 3 + 1] = (Math.random() - .5) * 2.6; pp[i * 3 + 2] = Math.sin(a) * r; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const dots = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x2F5BFF, size: .028, transparent: true, opacity: .55, depthWrite: false })); scene.add(dots);

  // анимация скана
  const Y0 = -1.15, Y1 = 1.05; let scanY = Y0, scanFrom = Y0, scanT0 = 0, scanDur = 2600, scanning = false, started = false;
  function rescan(dur) { started = true; scanFrom = Y0; scanY = Y0; scanT0 = performance.now(); scanDur = dur; scanning = true; }
  const bar = $('#scanbar');

  // цвета и материалы с плавным переходом
  const tCol = new THREE.Color(SHADES[1][1]); let tRough = .34, tCC = .45, tCCR = .35, tSheen = .5;
  function setMat(m, anim) { tRough = m.rough; tCC = m.cc; tCCR = m.ccr; tSheen = m.sheen; abut.visible = m.id === 'imp'; grp.position.y = m.id === 'imp' ? .38 : 0; if (anim && !reduce) rescan(1300); }
  function setShade(hex) { tCol.set(hex); }

  // взаимодействие
  let ry = .6, vy = 0, tiltX = 0, tiltY = 0, mx = 0, my = 0, dragging = false, lastX = 0;
  const onDown = e => { dragging = true; lastX = e.clientX; };
  const onMove = e => { if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; vy = dx * .006; ry += vy; } const r = renderer.domElement.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5); my = ((e.clientY - r.top) / r.height - .5); };
  renderer.domElement.addEventListener('pointerdown', onDown);
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerup', () => dragging = false);

  // одна сцена — два места: первый экран и конструктор
  const slots = { hero: $('#slotHero'), cfg: $('#slotCfg') }; const vis = { hero: 1, cfg: 0 }; let cur = '';
  const sio = new IntersectionObserver(es => { es.forEach(e => vis[e.target === slots.hero ? 'hero' : 'cfg'] = e.isIntersecting ? e.intersectionRatio : 0); pick(); }, { threshold: [0, .1, .25, .5, .75, 1] });
  sio.observe(slots.hero); sio.observe(slots.cfg);
  function pick() { const w = vis.cfg > vis.hero ? 'cfg' : 'hero'; if (w !== cur) { cur = w; slots[w].appendChild(renderer.domElement); resize(); } }
  function resize() { const el = slots[cur || 'hero']; const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h; const half = 1.75, tf = Math.tan(cam.fov * Math.PI / 360); const zv = half / tf, zh = half / (tf * cam.aspect); cam.position.z = Math.max(zv, zh) * (cur === 'cfg' ? 1.0 : .86) + .35; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize); pick();

  let first = true, last = performance.now();
  function loop(t) {
    requestAnimationFrame(loop);
    if (vis.hero <= 0 && vis.cfg <= 0) { last = t; return; }
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (scanning) { const k = Math.min(1, (t - scanT0) / scanDur); const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scanY = scanFrom + (Y1 - scanFrom) * e; bar.style.width = (k * 100) + '%'; if (k >= 1) scanning = false; }
    planeA.constant = scanY + grp.position.y; planeB.constant = -(scanY + grp.position.y);
    if (!scanning && started) { planeA.constant = 99; planeB.constant = -99; }
    ringG.position.y = scanY + grp.position.y; const ro = !started ? 0 : scanning ? 1 : Math.max(0, lr.material.opacity - dt * 2); lr.material.opacity = ro * .95; glow.material.opacity = ro; ringG.visible = ro > .01;
    const pulse = 1 + Math.sin(t * .006) * .015; ringG.scale.set(pulse, 1, pulse);
    if (!dragging) { vy *= .94; ry += vy + (reduce ? 0 : dt * .32); }
    tiltX += ((my * .35) - tiltX) * .06; tiltY += ((mx * .5) - tiltY) * .06;
    grp.rotation.set(.32 + tiltX, ry + tiltY, 0);
    grp.position.y += Math.sin(t * .0012) * .0006;
    dots.rotation.y += dt * .05; dots.position.y = Math.sin(t * .0007) * .05;
    mat.color.lerp(tCol, .08); mat.roughness += (tRough - mat.roughness) * .08; mat.clearcoat += (tCC - mat.clearcoat) * .08; mat.clearcoatRoughness += (tCCR - mat.clearcoatRoughness) * .08; mat.sheen += (tSheen - mat.sheen) * .08;
    renderer.render(scene, cam);
    if (first) { first = false; finishLoad(); setTimeout(() => rescan(reduce ? 10 : 2600), 400); }
  }
  requestAnimationFrame(loop);
  return { setMat, setShade };
}
