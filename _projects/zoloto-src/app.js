import { initHero, initBuilder, METALS, STONES } from './main.js';

const qs = new URLSearchParams(location.search);
const clean = (s, max) => String(s || '').replace(/[<>"'`]/g, '').trim().slice(0, max);
const NAME = clean(qs.get('n'), 40) || 'Altyn Atelier';
const WA = (qs.get('wa') || '77000000000').replace(/\D/g, '').slice(0, 15) || '77000000000';
const R = parseFloat(qs.get('r')), C = parseInt(qs.get('c'), 10);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => n.toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₸';
const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

document.title = `${NAME} — ювелирная мастерская в Алматы. Кольца, серьги, гравировка`;
$$('[data-name]').forEach((e) => (e.textContent = NAME));
$$('[data-wa]').forEach((a) => { a.href = wa(a.dataset.wa || `Здравствуйте! Пишу с сайта ${NAME}.`); a.target = '_blank'; a.rel = 'noopener'; });
const pretty = '+' + WA.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
$$('[data-phone]').forEach((e) => (e.textContent = pretty));
$$('[data-tel]').forEach((a) => (a.href = 'tel:+' + WA));
$$('[data-gis]').forEach((a) => (a.href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME)));
if (R > 0 && C > 0) {
  $$('[data-rating]').forEach((e) => { e.hidden = false; $('b', e).textContent = R.toFixed(1).replace('.', ','); $('i', e).textContent = C; });
}

/* ---------- загрузчик ---------- */
const loader = $('#loader');
let heroReady = false;
const done = () => { if (!loader.classList.contains('out')) { loader.classList.add('out'); document.body.classList.add('in'); setTimeout(() => loader.remove(), 1600); } };
setTimeout(() => heroReady && done(), 2300);
setTimeout(done, 6000);

/* ---------- 3D-герой ---------- */
let hero;
const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
document.fonts.ready.then(() => {
  if (!webgl) { document.body.classList.add('no3d'); done(); return; }
  hero = initHero({ canvas: $('#hero-canvas'), name: NAME, onReady: () => { heroReady = true; setTimeout(done, 1400); } });
  initConstructor();
});

const heroEl = $('#hero');
const caps = $$('.cap');
function onScroll() {
  const r = heroEl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  if (hero) hero.progress = p;
  const show = [p < 0.22, p > 0.36 && p < 0.64, p > 0.78];
  caps.forEach((c, i) => c.classList.toggle('on', show[i]));
  $('.stage').classList.toggle('low', p > 0.3);
  $('#hint').style.opacity = p > 0.04 ? 0 : 1;
  document.body.classList.toggle('scrolled', scrollY > 40);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- конструктор ---------- */
const BASE = { yellow: 180000, white: 195000, rose: 185000, plat: 390000 };
const DIA = { 0.3: 260000, 0.5: 540000, 0.7: 880000, 1: 1450000 };
const COL = { 0.3: 90000, 0.5: 160000, 0.7: 260000, 1: 390000 };
const CT = [0.3, 0.5, 0.7, 1];
const state = { metal: 'yellow', stone: 'diamond', ct: 0.5, size: '17', text: NAME };

function price() { return BASE[state.metal] + (state.stone === 'diamond' ? DIA : COL)[state.ct]; }
let shown = 0;
function renderPrice() {
  const to = price(), from = shown, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3);
    shown = Math.round((from + (to - from) * e) / 1000) * 1000;
    $('#price').textContent = 'от ' + fmt(shown);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  $('#sum').textContent = `${METALS[state.metal].label} · ${STONES[state.stone].label} ${String(state.ct).replace('.', ',')} ct · размер ${state.size}`;
}

function initConstructor() {
  const b = initBuilder({ canvas: $('#builder-canvas'), name: NAME });
  const group = (sel, key, fn) => $$(sel + ' button').forEach((btn) => btn.addEventListener('click', () => {
    $$(sel + ' button').forEach((x) => x.classList.remove('on')); btn.classList.add('on');
    state[key] = btn.dataset.v; fn(btn.dataset.v); renderPrice();
  }));
  group('#c-metal', 'metal', (v) => b.metal(v));
  group('#c-stone', 'stone', (v) => b.stone(v));
  const ct = $('#c-ct');
  ct.addEventListener('input', () => {
    state.ct = CT[+ct.value]; $('#ct-v').textContent = String(state.ct).replace('.', ',') + ' ct';
    b.size(0.24 + state.ct * 0.16); renderPrice();
  });
  $('#c-size').addEventListener('change', (e) => { state.size = e.target.value; renderPrice(); });
  const eng = $('#c-eng'); eng.value = NAME;
  eng.addEventListener('input', () => { state.text = clean(eng.value, 28); b.text(state.text); });
  $('#show-eng').addEventListener('click', () => {
    if (innerWidth < 980) $('.view').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => b.showEngraving(), innerWidth < 980 ? 450 : 0);
  });
  b.size(0.24 + state.ct * 0.16);
  renderPrice();
}

$('#send').addEventListener('click', (e) => {
  e.preventDefault();
  const t = `Здравствуйте! Собрал кольцо на сайте ${NAME}:\n` +
    `— ${METALS[state.metal].label}\n— ${STONES[state.stone].label}, ${String(state.ct).replace('.', ',')} ct\n` +
    `— размер ${state.size}\n— гравировка: «${clean($('#c-eng').value, 28) || 'без гравировки'}»\n` +
    `Ориентир с сайта: от ${fmt(price())}. Подскажите точную цену?`;
  open(wa(t), '_blank', 'noopener');
});

/* ---------- витрина ---------- */
$$('.card').forEach((card) => {
  const btn = $('a', card);
  btn.href = wa(`Здравствуйте! Хочу как на сайте ${NAME}: «${$('h3', card).textContent}». Подскажите цену и сроки?`);
  btn.target = '_blank'; btn.rel = 'noopener';
  if (matchMedia('(hover:hover)').matches) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
      card.style.setProperty('--mx', (x + 0.5) * 100 + '%'); card.style.setProperty('--my', (y + 0.5) * 100 + '%');
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  }
});

/* ---------- форма ---------- */
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const n = clean(f.name.value, 40), p = clean(f.phone.value, 20), m = clean(f.msg.value, 400);
  if (!n || p.replace(/\D/g, '').length < 10) { f.classList.add('err'); return; }
  open(wa(`Здравствуйте! Заявка с сайта ${NAME}.\nИмя: ${n}\nТелефон: ${p}\n${m ? 'Что хочу: ' + m : ''}`), '_blank', 'noopener');
});

/* ---------- появление при прокрутке ---------- */
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); rv.unobserve(e.target); } }), { threshold: 0.15 });
$$('.rv').forEach((el) => rv.observe(el));

// линия процесса рисуется по скроллу
const proc = $('#process');
addEventListener('scroll', () => {
  const r = proc.getBoundingClientRect();
  const k = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
  proc.style.setProperty('--k', k);
}, { passive: true });

/* ---------- курсор ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const cur = $('#cursor'); let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  $$('a,button,input,select,textarea,canvas').forEach((el) => {
    el.addEventListener('pointerenter', () => cur.classList.add('big'));
    el.addEventListener('pointerleave', () => cur.classList.remove('big'));
  });
}
