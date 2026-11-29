import * as THREE from './three.module.min.js';
import { MODELS, makeStage, frame, renderThumbs, cup, steam, dispose } from './models.js';

/* ================= settings for the cafe ================= */
const CAFE = {
  wa: '77000000000',            // WhatsApp кофейни (только цифры)
  wifi: 'qara2026',             // пароль Wi-Fi
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';

/* ================= texts ================= */
const T = {
  ru: {
    heroTitle: 'Кофе, который варят при вас', heroSub: t => `Выбирайте с телефона — заказ увидит официант стола ${t}.`,
    call: 'Позвать официанта', drag: 'Покрутите чашку пальцем', spin: 'Покрутите пальцем',
    search: 'Найти напиток или десерт', myOrder: 'Мой заказ', total: 'Итого',
    showWaiter: 'Показать официанту', toGo: 'Заказать с собой в WhatsApp', back: 'Вернуться в меню',
    empty: 'Пока пусто. Добавьте напиток или десерт из меню.', none: 'Ничего не нашлось. Попробуйте «латте» или «чай».',
    add: p => `Добавить за ${p}`, added: 'Добавлено в заказ', table: t => `Стол ${t}`, wTable: t => `Стол ${t}`,
    wifiCopy: 'Нажмите, чтобы скопировать пароль', copied: 'Пароль Wi-Fi скопирован',
    hours: 'Каждый день с 8:00 до 23:00', addr: 'Алматы, ул. Кабанбай батыра, 85',
    hit: 'Хит', new: 'Новинка', featLbl: 'Выбор бариста', from: 'от',
    callMsg: t => `Здравствуйте! Стол ${t}, подойдите, пожалуйста.`, called: 'Официант получит сообщение',
    toGoMsg: 'Здравствуйте! Хочу заказать с собой:',
    size: 'Объём', milk: 'Молоко', syrup: 'Сироп', serve: 'Подача', warm: 'Подогреть',
    cats: { coffee: 'Кофе', cold: 'Холодное', tea: 'Чай и матча', dessert: 'Десерты' }
  },
  kz: {
    heroTitle: 'Көз алдыңызда дайындалатын кофе', heroSub: t => `Телефоннан таңдаңыз — тапсырысты ${t}-үстелдің даяшысы көреді.`,
    call: 'Даяшыны шақыру', drag: 'Кесені саусақпен айналдырыңыз', spin: 'Саусақпен айналдырыңыз',
    search: 'Сусын не десерт іздеу', myOrder: 'Менің тапсырысым', total: 'Барлығы',
    showWaiter: 'Даяшыға көрсету', toGo: 'WhatsApp арқылы алып кетуге тапсырыс', back: 'Мәзірге оралу',
    empty: 'Әзірге бос. Мәзірден сусын не десерт қосыңыз.', none: 'Ештеңе табылмады. «латте» не «шай» деп көріңіз.',
    add: p => `${p} — қосу`, added: 'Тапсырысқа қосылды', table: t => `${t}-үстел`, wTable: t => `${t}-үстел`,
    wifiCopy: 'Құпиясөзді көшіру үшін басыңыз', copied: 'Wi-Fi құпиясөзі көшірілді',
    hours: 'Күн сайын 8:00-ден 23:00-ге дейін', addr: 'Алматы, Қабанбай батыр к-сі, 85',
    hit: 'Хит', new: 'Жаңа', featLbl: 'Бариста таңдауы', from: 'бастап',
    callMsg: t => `Сәлеметсіз бе! ${t}-үстел, келіп кетіңізші.`, called: 'Даяшыға хабарлама барады',
    toGoMsg: 'Сәлеметсіз бе! Алып кетуге тапсырыс берейін:',
    size: 'Көлемі', milk: 'Сүт', syrup: 'Шәрбат', serve: 'Беру түрі', warm: 'Жылытып беру',
    cats: { coffee: 'Кофе', cold: 'Салқын', tea: 'Шай және матча', dessert: 'Десерттер' }
  }
};

/* ================= menu data ================= */
const MILK = { key: 'milk', opts: [
  { id: 'cow', ru: 'Обычное', kz: 'Кәдімгі', p: 0 }, { id: 'oat', ru: 'Овсяное', kz: 'Сұлы сүті', p: 400 },
  { id: 'coco', ru: 'Кокосовое', kz: 'Кокос сүті', p: 400 }, { id: 'lf', ru: 'Без лактозы', kz: 'Лактозасыз', p: 300 }] };
const SYRUP = { key: 'syrup', opts: [
  { id: 'no', ru: 'Без сиропа', kz: 'Шәрбатсыз', p: 0 }, { id: 'car', ru: 'Карамель', kz: 'Карамель', p: 300 },
  { id: 'van', ru: 'Ваниль', kz: 'Ваниль', p: 300 }, { id: 'sc', ru: 'Солёная карамель', kz: 'Тұзды карамель', p: 300 }] };
const WARM = { key: 'warm', opts: [{ id: 'no', ru: 'Как есть', kz: 'Сол күйі', p: 0 }, { id: 'yes', ru: 'Подогреть', kz: 'Жылытып беру', p: 0 }] };
const ml = (...v) => ({ key: 'size', opts: v.map(([m, p]) => ({ id: m, ru: `${m} мл`, kz: `${m} мл`, p })) });

const MENU = [
  { id: 'latte', cat: 'coffee', feat: true, tag: 'hit', ru: ['Латте', 'Больше молока, мягкий сливочный вкус'], kz: ['Латте', 'Сүті көбірек, жұмсақ кілегей дәмі'], size: ml([250, 1600], [350, 1900], [450, 2200]), mods: [MILK, SYRUP] },
  { id: 'cappuccino', cat: 'coffee', ru: ['Капучино', 'Эспрессо и плотная молочная пена'], kz: ['Капучино', 'Эспрессо және қою сүт көбігі'], size: ml([250, 1500], [350, 1800], [450, 2100]), mods: [MILK, SYRUP] },
  { id: 'raf', cat: 'coffee', tag: 'new', ru: ['Раф «Бал»', 'Сливки, мёд и щепоть корицы'], kz: ['«Бал» рафы', 'Кілегей, бал және аздап даршын'], size: ml([250, 1900], [350, 2200]), mods: [MILK] },
  { id: 'flatwhite', cat: 'coffee', ru: ['Флэт уайт', 'Двойной эспрессо и тонкий слой молока'], kz: ['Флэт уайт', 'Қос эспрессо және жұқа сүт қабаты'], size: ml([200, 1700]), mods: [MILK] },
  { id: 'americano', cat: 'coffee', ru: ['Американо', 'Эспрессо и горячая вода'], kz: ['Американо', 'Эспрессо және ыстық су'], size: ml([250, 1100], [350, 1300], [450, 1500]), mods: [SYRUP] },
  { id: 'espresso', cat: 'coffee', ru: ['Эспрессо', 'Двойной шот с густой кремой'], kz: ['Эспрессо', 'Қою кремасы бар қос шот'], size: ml([40, 900]), mods: [] },

  { id: 'icelatte', cat: 'cold', tag: 'hit', ru: ['Айс-латте', 'Эспрессо, холодное молоко и лёд'], kz: ['Айс-латте', 'Эспрессо, салқын сүт және мұз'], size: ml([350, 1900], [450, 2200]), mods: [MILK, SYRUP] },
  { id: 'coldbrew', cat: 'cold', ru: ['Колд брю', 'Кофе холодной экстракции, 16 часов'], kz: ['Колд брю', '16 сағат салқын тәсілмен дайындалған кофе'], size: ml([350, 1700], [450, 2000]), mods: [SYRUP] },
  { id: 'icematcha', cat: 'cold', tag: 'new', ru: ['Айс-матча', 'Японская матча на молоке со льдом'], kz: ['Айс-матча', 'Мұз қосылған сүттегі жапон матчасы'], size: ml([350, 2200], [450, 2500]), mods: [MILK, SYRUP] },

  { id: 'kazakhtea', cat: 'tea', tag: 'hit', ru: ['Қазақ шай', 'Крепкий чёрный чай со сливками'], kz: ['Қазақ шай', 'Кілегей қосылған қою қара шай'], size: { key: 'size', opts: [{ id: 'piala', ru: 'Пиала', kz: 'Кесе', p: 900 }, { id: 'pot', ru: 'Чайник на двоих', kz: 'Екі адамға шәйнек', p: 2500 }] }, mods: [] },
  { id: 'matcha', cat: 'tea', ru: ['Матча-латте', 'Матча, взбитая с горячим молоком'], kz: ['Матча-латте', 'Ыстық сүтпен көпірітілген матча'], size: ml([250, 2200], [350, 2500]), mods: [MILK, SYRUP] },
  { id: 'oblepiha', cat: 'tea', ru: ['Облепиховый чай', 'Облепиха, мёд и апельсин'], kz: ['Шырғанақ шайы', 'Шырғанақ, бал және апельсин'], size: { key: 'size', opts: [{ id: 'cup', ru: 'Стакан', kz: 'Стақан', p: 1600 }, { id: 'pot', ru: 'Чайник', kz: 'Шәйнек', p: 3200 }] }, mods: [] },

  { id: 'cheesecake', cat: 'dessert', tag: 'hit', ru: ['Чизкейк с вишней', 'Нью-Йорк, нежный сливочный сыр'], kz: ['Шиелі чизкейк', 'Нью-Йорк, нәзік кілегей ірімшігі'], size: { key: 'size', opts: [{ id: 'one', ru: 'Кусочек', kz: 'Бір кесім', p: 2100 }] }, mods: [] },
  { id: 'croissant', cat: 'dessert', ru: ['Круассан', 'Хрустящий, на сливочном масле'], kz: ['Круассан', 'Сары майдағы қытырлақ круассан'], size: { key: 'size', opts: [{ id: 'one', ru: '1 шт', kz: '1 дана', p: 1200 }] }, mods: [WARM] },
  { id: 'baursak', cat: 'dessert', tag: 'new', ru: ['Бауырсақ с мёдом', 'Тёплые, к чаю — 6 штук'], kz: ['Балмен бауырсақ', 'Жылы, шайға — 6 дана'], size: { key: 'size', opts: [{ id: 'six', ru: '6 шт', kz: '6 дана', p: 1000 }] }, mods: [] },
  { id: 'cookie', cat: 'dessert', ru: ['Печенье с шоколадом', 'Две штуки, мягкие внутри'], kz: ['Шоколадты печенье', 'Екі дана, іші жұмсақ'], size: { key: 'size', opts: [{ id: 'two', ru: '2 шт', kz: '2 дана', p: 900 }] }, mods: [WARM] },
];
const CATS = ['coffee', 'cold', 'tea', 'dessert'];

/* ================= state ================= */
const store = {
  get(k, d) { try { const v = localStorage.getItem('qara.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('qara.' + k, JSON.stringify(v)); } catch { } }
};
const qs = new URLSearchParams(location.search);
const TABLE = Math.min(999, Math.max(1, parseInt(qs.get('t') || qs.get('table') || '5', 10) || 5));
let lang = qs.get('lang') === 'kz' ? 'kz' : store.get('lang', 'ru') === 'kz' ? 'kz' : 'ru';
let bag = store.get('bag', []).filter(l => MENU.some(m => m.id === l.id));
let thumbs = {};
const L = () => T[lang];

/* ================= render menu ================= */
function priceFrom(it) { return Math.min(...it.size.opts.map(o => o.p)); }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function txt(tag, cls, t) { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; }

function renderMenu() {
  const list = $('#list'); list.textContent = '';
  const q = $('#q').value.trim().toLowerCase();
  let shown = 0;
  CATS.forEach(c => {
    const items = MENU.filter(m => m.cat === c && (!q || (m.ru.join(' ') + ' ' + m.kz.join(' ')).toLowerCase().includes(q)));
    if (!items.length) return;
    const sec = el('section', 'cat'); sec.id = 'c-' + c; sec.dataset.cat = c;
    sec.append(txt('h2', '', L().cats[c]));
    items.forEach(it => {
      shown++;
      const [name, desc] = it[lang];
      if (it.feat && !q) {
        const b = el('button', 'feat'); b.type = 'button'; b.dataset.id = it.id;
        const d = el('div'); d.append(txt('span', 'lbl', L().featLbl), txt('h3', '', name), txt('p', '', desc), txt('span', 'pr', `${L().from} ${money(priceFrom(it))}`));
        const img = document.createElement('img'); img.alt = ''; img.dataset.thumb = it.id; if (thumbs[it.id]) img.src = thumbs[it.id];
        b.append(d, img); sec.append(b); return;
      }
      const b = el('button', 'item'); b.type = 'button'; b.dataset.id = it.id;
      const th = el('span', 'thumb'); const img = document.createElement('img'); img.alt = ''; img.dataset.thumb = it.id;
      if (thumbs[it.id]) { img.src = thumbs[it.id]; img.className = 'ok'; }
      th.append(img);
      const mid = el('span');
      const h = txt('h3', '', name); if (it.tag) h.append(txt('span', 'tag' + (it.tag === 'new' ? ' new' : ''), L()[it.tag]));
      const pr = el('p', 'pr'); pr.textContent = it.size.opts.length > 1 ? `${L().from} ${money(priceFrom(it))}` : money(priceFrom(it));
      mid.append(h, txt('p', '', desc), pr);
      b.append(th, mid, txt('span', 'plus', '+'));
      b.setAttribute('aria-label', `${name}, ${pr.textContent}`);
      sec.append(b);
    });
    list.append(sec);
  });
  $('#noResults').hidden = shown > 0; $('#noResults').textContent = L().none;
  observeCats();
}

/* tabs */
function renderTabs() {
  const nav = $('#tabs'); nav.querySelectorAll('button').forEach(b => b.remove());
  CATS.forEach((c, i) => {
    const b = txt('button', '', L().cats[c]); b.type = 'button'; b.dataset.cat = c; if (i === 0) b.setAttribute('aria-current', 'true');
    b.onclick = () => { $('#q').value = ''; renderMenu(); const s = $('#c-' + c); if (s) { lockSpy = Date.now(); setTab(c); s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); } };
    nav.append(b);
  });
  requestAnimationFrame(() => setTab(currentCat));
}
let currentCat = 'coffee', lockSpy = 0;
function setTab(c) {
  currentCat = c;
  const b = $(`#tabs button[data-cat="${c}"]`); if (!b) return;
  $$('#tabs button').forEach(x => x === b ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
  const ind = $('#ind'); ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`;
  b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' });
}
let spy;
function observeCats() {
  spy?.disconnect();
  spy = new IntersectionObserver(es => {
    if (Date.now() - lockSpy < 900) return;
    es.forEach(e => { if (e.isIntersecting) setTab(e.target.dataset.cat); });
  }, { rootMargin: '-140px 0px -60% 0px' });
  $$('.cat').forEach(s => spy.observe(s));
}

/* static texts */
function applyLang() {
  document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
  $$('[data-t]').forEach(e => { const v = L()[e.dataset.t]; e.textContent = typeof v === 'function' ? v(TABLE) : v; });
  $('#tablePill').textContent = L().table(TABLE);
  $('#q').placeholder = L().search;
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  renderTabs(); renderMenu(); renderBag();
}
$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.lang; store.set('lang', lang); applyLang(); });

/* ================= hero 3D ================= */
function hero() {
  const cv = $('#heroCanvas');
  let st;
  try { st = makeStage(cv); } catch { cv.remove(); return; }
  const { renderer, scene, camera } = st;
  const g = cup({ art: 'rosetta' });
  const sm = steam(16); sm.position.y = .9; g.add(sm);
  scene.add(g);
  const pour = g.userData.latte;
  const size = () => {
    const w = cv.clientWidth, h = cv.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = 30;
    const d = w < h ? 6.2 * Math.max(1, .62 / (w / h)) * 1.18 : 5.6;
    camera.position.set(0, d * .62, d * .78); camera.lookAt(0, .35, 0);
    camera.setViewOffset(w, h, 0, h * (w < h ? .2 : .06), w, h); camera.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);
  // drag
  let rot = -.4, vel = RM ? 0 : .25, dragging = false, lx = 0;
  cv.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; rot += dx * .012; vel = dx * .6; });
  const up = () => { dragging = false; cv.style.cursor = ''; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(cv);
  const clock = new THREE.Clock(); let t0 = 0;
  const loop = () => {
    requestAnimationFrame(loop); if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05); t0 += dt;
    // intro: rise + pour
    const k = RM ? 1 : THREE.MathUtils.smoothstep(t0, 0, 1.3);
    g.position.y = (1 - k) * -1.2; g.rotation.x = (1 - k) * .5;
    const p = RM ? 1 : THREE.MathUtils.clamp((t0 - .9) / 2.2, 0, 1);
    if (p < 1 || !pour.done) { pour.draw(p); pour.tex.needsUpdate = true; if (p >= 1) pour.done = true; }
    if (!dragging) { vel *= .95; rot += (vel * .02 + (RM ? 0 : .12)) * dt; }
    g.rotation.y = rot;
    g.position.y += RM ? 0 : Math.sin(t0 * 1.2) * .012;
    sm.userData.tick(dt, THREE.MathUtils.clamp((t0 - 2.2) / 1.5, 0, 1));
    renderer.render(scene, camera);
  };
  loop();
}

/* ================= viewer in item sheet ================= */
let viewer;
function getViewer() {
  if (viewer) return viewer;
  const cv = $('#viewer');
  const st = makeStage(cv); st.scene.background = new THREE.Color(0x2b1b17);
  const v = { ...st, obj: null, rot: 0, vel: 0, on: false, drag: false };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; st.renderer.setSize(w, h, false); st.camera.aspect = w / h; st.camera.updateProjectionMatrix(); if (v.obj) frame(st.camera, v.obj, { elev: .42, pad: .98 }); };
  v.size = size; addEventListener('resize', size);
  let lx = 0;
  cv.addEventListener('pointerdown', e => { v.drag = true; lx = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!v.drag) return; const dx = e.clientX - lx; lx = e.clientX; v.rot += dx * .012; v.vel = dx * .6; });
  const up = () => v.drag = false; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const clock = new THREE.Clock(); let t = 0;
  const loop = () => {
    requestAnimationFrame(loop); const dt = Math.min(clock.getDelta(), .05); if (!v.on || !v.obj) return; t += dt;
    if (!v.drag) { v.vel *= .95; v.rot += (v.vel * .02 + (RM ? 0 : .35)) * dt; }
    v.obj.rotation.y = v.rot; v.obj.position.y = RM ? 0 : Math.sin(t * 1.4) * .03;
    v.intro = Math.min(1, (v.intro ?? 0) + dt * 2.2); const s = .85 + .15 * (1 - Math.pow(1 - v.intro, 3)); v.obj.scale.setScalar(s * (v.base || 1));
    st.renderer.render(st.scene, st.camera);
  };
  loop(); viewer = v; return v;
}
function showModel(id) {
  let v; try { v = getViewer(); } catch { return; }
  if (v.obj) { v.scene.remove(v.obj); dispose(v.obj); }
  v.obj = MODELS[id](); v.base = v.obj.scale.x; v.scene.add(v.obj); v.rot = -.6; v.vel = 0; v.intro = RM ? 1 : 0; v.on = true;
  requestAnimationFrame(v.size);
}

/* ================= item sheet ================= */
let cur = null;
function openItem(id) {
  const it = MENU.find(m => m.id === id); if (!it) return;
  cur = { it, sel: { size: it.size.opts[0].id }, qty: 1 };
  it.mods.forEach(m => cur.sel[m.key] = m.opts[0].id);
  const [name, desc] = it[lang];
  $('#sName').textContent = name; $('#sDesc').textContent = desc;
  const bd = $('#sBadge'); bd.hidden = !it.tag; if (it.tag) bd.textContent = L()[it.tag];
  const box = $('#sOpts'); box.textContent = '';
  const groups = (it.size.opts.length > 1 ? [it.size] : []).concat(it.mods);
  groups.forEach(gr => {
    const o = el('div', 'opt'); o.append(txt('h4', '', L()[gr.key] || L().serve));
    const ch = el('div', 'chips'); ch.setAttribute('role', 'group');
    gr.opts.forEach(op => {
      const b = el('button'); b.type = 'button'; b.textContent = op[lang];
      if (gr.key !== 'size' && op.p) b.append(txt('small', '', '+' + money(op.p)));
      if (gr.key === 'size' && it.size.opts.length > 1) b.append(txt('small', '', money(op.p)));
      b.setAttribute('aria-pressed', cur.sel[gr.key] === op.id);
      b.onclick = () => { cur.sel[gr.key] = op.id; ch.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); updAdd(); };
      ch.append(b);
    });
    o.append(ch); box.append(o);
  });
  $('#qVal').value = 1; updAdd();
  openSheet('#sheet'); showModel(id);
}
function linePrice(it, sel) {
  let p = it.size.opts.find(o => o.id === sel.size).p;
  it.mods.forEach(m => p += m.opts.find(o => o.id === sel[m.key])?.p || 0);
  return p;
}
function updAdd() { $('#qVal').value = cur.qty; $('#sAdd').textContent = L().add(money(linePrice(cur.it, cur.sel) * cur.qty)); }
$('#qMinus').onclick = () => { cur.qty = Math.max(1, cur.qty - 1); updAdd(); };
$('#qPlus').onclick = () => { cur.qty = Math.min(20, cur.qty + 1); updAdd(); };
$('#sAdd').onclick = () => {
  const key = cur.it.id + '|' + JSON.stringify(cur.sel);
  const ex = bag.find(l => l.key === key);
  if (ex) ex.qty += cur.qty; else bag.push({ key, id: cur.it.id, sel: { ...cur.sel }, qty: cur.qty });
  store.set('bag', bag);
  flyToBag(); closeSheets(); renderBag(true); toast(L().added);
};

function flyToBag() {
  const src = thumbs[cur.it.id]; const bar = $('#bagBar'); if (!src || RM) return;
  const st = $('.stage').getBoundingClientRect();
  const img = Object.assign(document.createElement('img'), { src, className: 'fly' });
  const s = 120; Object.assign(img.style, { width: s + 'px', height: s + 'px', left: st.left + st.width / 2 - s / 2 + 'px', top: st.top + st.height / 2 - s / 2 + 'px' });
  document.body.append(img);
  requestAnimationFrame(() => {
    const b = bar.getBoundingClientRect();
    const dx = b.left + 29 - (st.left + st.width / 2), dy = (innerHeight - 50) - (st.top + st.height / 2);
    img.style.transform = `translate(${dx}px,${dy}px) scale(.25)`; img.style.opacity = '.4';
  });
  setTimeout(() => img.remove(), 750);
}

/* ================= basket ================= */
function describe(l) {
  const it = MENU.find(m => m.id === l.id);
  const parts = [];
  if (it.size.opts.length > 1 || /мл/.test(it.size.opts[0].ru)) parts.push(it.size.opts.find(o => o.id === l.sel.size)[lang]);
  it.mods.forEach(m => { const o = m.opts.find(x => x.id === l.sel[m.key]); if (o && o !== m.opts[0]) parts.push(o[lang].toLowerCase()); });
  return { it, name: it[lang][0], note: parts.join(', '), price: linePrice(it, l.sel) * l.qty };
}
function renderBag(bump) {
  const n = bag.reduce((a, l) => a + l.qty, 0), sum = bag.reduce((a, l) => a + describe(l).price, 0);
  const bar = $('#bagBar'); bar.hidden = n === 0; $('#bagN').textContent = n; $('#bagSum').textContent = money(sum);
  if (bump) { bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump'); }
  const ul = $('#bList'); ul.textContent = '';
  bag.forEach((l, i) => {
    const d = describe(l), li = el('li');
    const img = document.createElement('img'); img.alt = ''; if (thumbs[l.id]) img.src = thumbs[l.id];
    const mid = el('div'); mid.append(txt('b', '', d.name)); mid.append(txt('small', '', [d.note, money(d.price)].filter(Boolean).join(', ')));
    const q = el('div', 'qty');
    const mi = txt('button', '', '−'), pl = txt('button', '', '+'); mi.type = pl.type = 'button';
    mi.setAttribute('aria-label', 'Меньше'); pl.setAttribute('aria-label', 'Больше');
    mi.onclick = () => { l.qty--; if (l.qty < 1) bag.splice(i, 1); store.set('bag', bag); renderBag(); };
    pl.onclick = () => { l.qty = Math.min(20, l.qty + 1); store.set('bag', bag); renderBag(); };
    q.append(mi, txt('output', '', l.qty), pl);
    li.append(img, mid, q); ul.append(li);
  });
  $('#bEmpty').hidden = n > 0; $('#bTotalRow').hidden = $('#bAct').hidden = n === 0;
  $('#bTotal').textContent = money(sum);
  if (n === 0 && !$('#basket').hidden && $('#basket').classList.contains('on')) {/* keep open to show empty state */ }
}
$('#bagBar').onclick = () => openSheet('#basket');

$('#showWaiter').onclick = () => {
  $('#wTitle').textContent = L().wTable(TABLE);
  const ul = $('#wList'); ul.textContent = '';
  let sum = 0;
  bag.forEach(l => { const d = describe(l); sum += d.price; const li = txt('li', '', `${l.qty} × ${d.name}`); if (d.note) li.append(txt('small', '', d.note)); ul.append(li); });
  $('#wTotal').textContent = `${L().total}: ${money(sum)}`;
  closeSheets(); $('#waiter').hidden = false; document.body.classList.add('lock'); $('#wBack').focus();
};
$('#wBack').onclick = () => { $('#waiter').hidden = true; document.body.classList.remove('lock'); };
$('#toGo').onclick = () => {
  const lines = bag.map(l => { const d = describe(l); return `• ${l.qty} × ${d.name}${d.note ? ' (' + d.note + ')' : ''}`; });
  const sum = bag.reduce((a, l) => a + describe(l).price, 0);
  const msg = [L().toGoMsg, ...lines, `${L().total}: ${money(sum)}`].join('\n');
  window.open(`https://wa.me/${CAFE.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
};
$('#callWaiter').onclick = () => { window.open(`https://wa.me/${CAFE.wa}?text=${encodeURIComponent(L().callMsg(TABLE))}`, '_blank', 'noopener'); };
$('#wifi').onclick = async () => {
  try { await navigator.clipboard.writeText(CAFE.wifi); toast(L().copied); }
  catch { toast('Wi-Fi: ' + CAFE.wifi); }
};

/* ================= sheets ================= */
let lastFocus;
function openSheet(sel) {
  lastFocus = document.activeElement;
  const s = $(sel); s.hidden = false; $('#scrim').hidden = false; document.body.classList.add('lock');
  requestAnimationFrame(() => { s.classList.add('on'); $('#scrim').classList.add('on'); });
  s.scrollTop = 0; setTimeout(() => s.querySelector('.x')?.focus({ preventScroll: true }), 50);
}
function closeSheets() {
  $$('.sheet.on').forEach(s => { s.classList.remove('on'); setTimeout(() => { if (!s.classList.contains('on')) s.hidden = true; }, 500); });
  $('#scrim').classList.remove('on'); setTimeout(() => { if (!$('.sheet.on')) $('#scrim').hidden = true; }, 350);
  document.body.classList.remove('lock'); if (viewer) viewer.on = false; lastFocus?.focus?.({ preventScroll: true });
}
$('#scrim').onclick = closeSheets; $('#sClose').onclick = closeSheets; $('#bClose').onclick = closeSheets;
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#waiter').hidden) $('#wBack').click(); else closeSheets(); } });
// swipe down to close
$$('.sheet').forEach(s => {
  let y0 = null, dy = 0;
  s.addEventListener('touchstart', e => { if (s.scrollTop > 0 || e.target.closest('canvas')) return; y0 = e.touches[0].clientY; dy = 0; s.style.transition = 'none'; }, { passive: true });
  s.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); s.style.transform = `translateY(${dy}px)`; }, { passive: true });
  s.addEventListener('touchend', () => { if (y0 == null) return; s.style.transition = ''; s.style.transform = ''; if (dy > 110) closeSheets(); y0 = null; });
});

/* list clicks */
$('#list').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) openItem(b.dataset.id); });
$('#q').addEventListener('input', () => renderMenu());

/* sticky shadow */
new IntersectionObserver(([e]) => $('.sticky').classList.toggle('stuck', !e.isIntersecting), { rootMargin: '-1px 0px 0px 0px', threshold: 1 }).observe($('#hero'));

/* toast */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

/* ================= boot ================= */
applyLang();
hero();
(async () => {
  try {
    await new Promise(r => setTimeout(r, 400));
    thumbs = await renderThumbs(MENU.map(m => m.id), 320);
    $$('img[data-thumb]').forEach(i => { i.src = thumbs[i.dataset.thumb]; i.onload = () => i.classList.add('ok'); });
    renderBag();
  } catch (e) { console.warn('thumbs', e); }
})();
