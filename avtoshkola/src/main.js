import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initScene } from './scene.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '77000000000';
const waUrl = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);

/* ---------- плавный скролл ---------- */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: t => 1 - Math.pow(1 - t, 3.2) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToEl = (el) => lenis ? lenis.scrollTo(el, { offset: 0, duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const el = $(id); if (!el) return; e.preventDefault();
  document.body.classList.remove('menu-open');
  scrollToEl(el);
}));

/* ---------- прелоадер + 3D ---------- */
const sections = $$('[data-scene]');
const bar = $('.pre-bar i'), pct = $('.pre-pct');
let shown = 0;
const setP = p => { shown = Math.max(shown, p); bar.style.transform = `scaleX(${shown})`; pct.textContent = String(Math.round(shown * 100)).padStart(2, '0'); };
let api = null;
function finish(failed) {
  setP(1);
  document.documentElement.classList.toggle('no-gl', !!failed);
  gsap.to('.pre', { autoAlpha: 0, duration: 0.9, delay: 0.25, ease: 'power2.inOut' });
  api && api.start();
  heroIn(failed ? 0.4 : 2.0);
}
try {
  api = initScene({ canvas: $('#gl'), sections, reduce, onProgress: p => setP(p * 0.96), onReady: finish });
} catch (e) {
  console.warn(e); finish(true);
}
setTimeout(() => { if (!api || !api.isReady()) finish(true); }, 20000);

/* ---------- интро-текст героя ---------- */
function heroIn(delay) {
  if (reduce) { gsap.set('.hero [data-in]', { autoAlpha: 1 }); return; }
  gsap.fromTo('.hero .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.09, delay });
  gsap.fromTo('.hero [data-in]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, delay: delay + 0.5 });
  gsap.fromTo('.nav', { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', delay: delay + 0.2 });
}

/* ---------- появления по скроллу ---------- */
if (!reduce) {
  $$('section:not(.hero) .line > span').forEach(el => {
    gsap.fromTo(el, { yPercent: 110 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el.closest('.line'), start: 'top 88%' } });
  });
  $$('[data-reveal]').forEach(el => {
    gsap.fromTo(el, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('[data-stagger]').forEach(g => {
    gsap.fromTo(g.children, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, scrollTrigger: { trigger: g, start: 'top 85%' } });
  });
}
// счётчики
$$('[data-count]').forEach(el => {
  const to = +el.dataset.count, o = { v: 0 };
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: reduce ? 0 : 2.2, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('ru-RU') }) });
});

/* ---------- навигация: рельс прогресса, активная секция ---------- */
const rail = $('.rail'), railFill = $('.rail-fill'), railLabel = $('.rail-label');
const navLinks = $$('.nav-links a');
sections.forEach((s, i) => {
  ScrollTrigger.create({
    trigger: s, start: 'top 50%', end: 'bottom 50%',
    onToggle: self => {
      if (!self.isActive) return;
      railLabel.textContent = String(i + 1).padStart(2, '0') + ' — ' + s.dataset.title;
      $$('.rail-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + s.id));
    },
  });
});
const dots = $('.rail-dots'); sections.forEach(() => dots.appendChild(document.createElement('i')));
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { railFill.style.transform = `scaleY(${s.progress})`; $('.nav').classList.toggle('solid', scrollY > 40); } });
$('.burger').addEventListener('click', () => document.body.classList.toggle('menu-open'));

/* ---------- приборная панель: скорость из 3D-сцены ---------- */
const hudSpeed = $('.hud-speed b'), hudGear = $('.hud-gear');
let lastS = -1;
api && api.onHud((s, road) => {
  const kmh = Math.round(s * 54);
  if (kmh !== lastS) { hudSpeed.textContent = kmh; lastS = kmh; }
  hudGear.textContent = kmh > 0 ? 'D' : 'P';
  $('.hud').classList.toggle('drive', road > 0.5);
});

/* ---------- курсор и магнитные кнопки ---------- */
if (fine && !reduce) {
  document.body.classList.add('has-cursor');
  const dot = $('.c-dot'), ring = $('.c-ring');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; }, { passive: true });
  gsap.ticker.add(() => { rx += (x - rx) * 0.16; ry += (y - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; });
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a,button,[data-hover],input,select,label');
    ring.classList.toggle('hover', !!t);
    ring.classList.toggle('drag', !!e.target.closest('[data-drag]'));
  });
  document.addEventListener('pointerdown', () => ring.classList.add('down'));
  document.addEventListener('pointerup', () => ring.classList.remove('down'));
  $$('[data-magnetic]').forEach(b => {
    const inner = b.querySelector('span') || b;
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      gsap.to(b, { x: dx * 0.28, y: dy * 0.35, duration: 0.6, ease: 'power3.out' });
      gsap.to(inner, { x: dx * 0.12, y: dy * 0.15, duration: 0.6, ease: 'power3.out' });
    });
    b.addEventListener('pointerleave', () => { gsap.to([b, inner], { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.45)' }); });
  });
  // 3D-наклон карточек
  $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(c, { rotateY: px * 7, rotateX: -py * 7, duration: 0.6, ease: 'power3.out', transformPerspective: 900 });
      c.style.setProperty('--mx', (px + 0.5) * 100 + '%'); c.style.setProperty('--my', (py + 0.5) * 100 + '%');
    });
    c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 1, ease: 'power3.out' }));
  });
}

/* ---------- автопарк: цвет кузова и вращение ---------- */
$$('.swatch').forEach(s => s.addEventListener('click', () => {
  $$('.swatch').forEach(o => o.setAttribute('aria-pressed', o === s));
  $('.swatch-name').textContent = s.dataset.name;
  api && api.setPaint(parseInt(s.dataset.color, 16));
}));
const dz = $('[data-drag]');
if (dz) {
  let down = false, lx = 0;
  dz.addEventListener('pointerdown', e => { down = true; lx = e.clientX; dz.setPointerCapture(e.pointerId); });
  dz.addEventListener('pointermove', e => { if (!down) return; api && api.drag(e.clientX - lx); lx = e.clientX; });
  const up = () => { down = false; };
  dz.addEventListener('pointerup', up); dz.addEventListener('pointercancel', up);
}

/* ---------- тарифы: АКПП / МКПП ---------- */
$$('.gearbox button').forEach(b => b.addEventListener('click', () => {
  $$('.gearbox button').forEach(o => o.setAttribute('aria-pressed', o === b));
  const k = b.dataset.box;
  $('.gearbox').dataset.box = k;
  $$('[data-price]').forEach(p => {
    const v = +p.dataset[k === 'at' ? 'at' : 'mt'];
    const o = { v: +p.textContent.replace(/\D/g, '') };
    gsap.to(o, { v, duration: reduce ? 0 : 0.8, ease: 'power3.out', onUpdate: () => p.textContent = Math.round(o.v).toLocaleString('ru-RU') });
  });
}));
$$('[data-plan]').forEach(b => b.addEventListener('click', () => {
  const sel = $('#f-course'); sel.value = b.dataset.plan;
  scrollToEl($('#contact'));
}));

/* ---------- отзывы: лента ---------- */
const track = $('.rev-track');
if (track) {
  let idx = 0; const cards = $$('.rev', track);
  const go = (d) => {
    idx = (idx + d + cards.length) % cards.length;
    gsap.to(track, { x: -cards[idx].offsetLeft, duration: reduce ? 0 : 1.1, ease: 'expo.out' });
    $('.rev-count').textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
  };
  $('.rev-prev').addEventListener('click', () => go(-1));
  $('.rev-next').addEventListener('click', () => go(1));
  addEventListener('resize', () => go(0));
}

/* ---------- форма записи → WhatsApp ---------- */
const phone = $('#f-phone');
phone.addEventListener('input', () => {
  let d = phone.value.replace(/\D/g, ''); if (d.startsWith('8')) d = '7' + d.slice(1); if (!d.startsWith('7')) d = '7' + d; d = d.slice(0, 11);
  const p = d.slice(1);
  let s = '+7';
  if (p.length) s += ' (' + p.slice(0, 3);
  if (p.length >= 3) s += ') ' + p.slice(3, 6);
  if (p.length >= 6) s += '-' + p.slice(6, 8);
  if (p.length >= 8) s += '-' + p.slice(8, 10);
  phone.value = s;
});
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#f-name').value.trim(), ph = phone.value.replace(/\D/g, ''), course = $('#f-course').value, time = $('#f-time').value;
  let ok = true;
  $('#f-name').closest('.field').classList.toggle('err', name.length < 2); if (name.length < 2) ok = false;
  phone.closest('.field').classList.toggle('err', ph.length !== 11); if (ph.length !== 11) ok = false;
  if (!ok) return;
  const t = `Здравствуйте! Хочу записаться в автошколу VECTOR.\nИмя: ${name}\nТелефон: ${phone.value}\nКурс: ${course}\nУдобное время: ${time}`;
  window.open(waUrl(t), '_blank', 'noopener');
  $('#form').classList.add('sent');
});
$$('[data-wa]').forEach(a => a.href = waUrl(a.dataset.wa));

/* шкала этапов заполняется по скроллу */
const sf = $('.steps-fill');
if (sf && !reduce) gsap.to(sf, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.process .steps', start: 'top 90%', end: 'top 35%', scrub: 0.6 } });
