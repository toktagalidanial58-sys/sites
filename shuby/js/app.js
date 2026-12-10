import { createFur, setTilt } from './fur.js';

const Q = new URLSearchParams(location.search);
const clean = (v, n) => String(v || '').replace(/[<>"'`]/g, '').trim().slice(0, n);
const NAME = clean(Q.get('n'), 40) || 'Ателье меха';
const WA = (Q.get('wa') || '77000000000').replace(/\D/g, '').slice(0, 15) || '77000000000';
const RATE = parseFloat(Q.get('r')), CNT = parseInt(Q.get('c'), 10);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = v => v.toLocaleString('ru-RU').replace(/,/g, ' ').replace(/ /g, ' ') + ' ₸';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const plural = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'отзыв' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'отзыва' : 'отзывов'; };

// имя и контакты
document.title = NAME + ' · ателье меха в Алматы';
$$('[data-name]').forEach(e => e.textContent = NAME);
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || `Здравствуйте! Пишу с сайта ${NAME}. Хочу узнать про работу с шубой.`); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-phone]').forEach(a => { const d = WA; a.textContent = d.length === 11 ? `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}` : '+' + d; });
$$('[data-gis]').forEach(a => a.href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME));
if (RATE > 0 && CNT >= 5) { const r = $('[data-rating]'); r.hidden = false; $('b', r).textContent = RATE.toFixed(1).replace('.', ','); $('i', r).textContent = CNT + ' ' + plural(CNT); }
$$('[data-p]').forEach(b => b.textContent = money(+b.dataset.p));
$$('[data-ask]').forEach(a => { a.href = wa(`Здравствуйте! Интересует: ${a.dataset.ask}. Сколько будет стоить?`); a.target = '_blank'; a.rel = 'noopener'; });

// загрузчик
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('out'), 900));
setTimeout(() => $('#loader').classList.add('out'), 4500);

// шапка и появление
const onScroll = () => document.documentElement.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));

// 3D-мех
let hero = null, ba = null;
try { hero = createFur($('#hero-canvas')); } catch (e) { console.warn(e); }
let restDone = false;
const restUpd = () => {
  if (!ba) return; const v = Math.min(1, ba.restored() * 1.35), pc = Math.round(v * 100);
  $('#rpct').textContent = pc; $('#rarc').style.strokeDashoffset = 176 * (1 - v);
  $('#rhint').style.opacity = 0;
  if (pc >= 70 && !restDone) { restDone = true; $('#rdone').classList.add('on'); }
};
let restT = 0;
try { ba = createFur($('#rest-canvas'), { mode: 1, fur: 'brown', len: 0.13, onPaint() { clearTimeout(restT); restT = setTimeout(restUpd, 120); } }); } catch (e) { console.warn(e); }
if (!hero) document.documentElement.classList.add('no3d');
const watch = (el, f) => f && new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? f.start() : f.stop()), { rootMargin: '100px' }).observe(el);
if (hero) { hero.setFur('brown', true); watch($('#hero .stage'), hero); }
if (ba) watch($('#rest'), ba);
$('#rreset').addEventListener('click', () => { ba && ba.reset(); restDone = false; $('#rdone').classList.remove('on'); $('#rpct').textContent = 0; $('#rarc').style.strokeDashoffset = 176; $('#rhint').style.opacity = 1; });

$$('#furs button').forEach(b => b.addEventListener('click', () => {
  $$('#furs button').forEach(x => x.classList.toggle('on', x === b));
  hero && hero.setFur(b.dataset.f);
}));

// сцены героя по прокрутке
const heroEl = $('#hero'), c1 = $('.c1'), c3 = $('.c3'), label = $('#label'), furs = $('#furs'), hint = $('#shint');
let touchedFur = false;
$('#hero-canvas').addEventListener('pointermove', () => { if (!touchedFur) { touchedFur = true; hint.style.opacity = 0; } });
function heroScroll() {
  const r = heroEl.getBoundingClientRect(), span = heroEl.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / span));
  c1.classList.toggle('on', p < .42);
  const late = p >= .5;
  label.classList.toggle('on', late); c3.classList.toggle('on', late);
  furs.style.opacity = late ? 0 : 1; furs.style.pointerEvents = late ? 'none' : '';
  if (!touchedFur) hint.style.opacity = p < .42 ? 1 : 0;
  hero && hero.setDolly(p);
}
addEventListener('scroll', heroScroll, { passive: true }); addEventListener('resize', heroScroll); heroScroll();
setTimeout(() => c1.classList.add('on'), 1300);

// до/после

// калькулятор
const pick = id => $(`#${id} .on`);
$$('.chips').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', g).forEach(x => x.classList.toggle('on', x === b)); calc();
}));
function calc() {
  const s = pick('k-svc'), f = pick('k-fur'), it = pick('k-item');
  const v = Math.round(+s.dataset.v * +f.dataset.v * +it.dataset.v / 5000) * 5000;
  $('#price').textContent = 'от ' + money(Math.max(5000, v));
  $('#sum').textContent = `${s.textContent} · ${f.textContent.toLowerCase()} · ${it.textContent.toLowerCase()}`;
  $('#send').href = wa(`Здравствуйте! Посчитал(а) на сайте ${NAME}:\n• ${s.textContent}\n• Мех: ${f.textContent}\n• Изделие: ${it.textContent}\nОриентировочно ${$('#price').textContent}.\nКогда можно приехать на осмотр?`);
  $('#send').target = '_blank'; $('#send').rel = 'noopener';
}
calc();

// форма
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, name = clean(f.name.value, 40), phone = f.phone.value.replace(/[^\d+]/g, '').slice(0, 16), msg = clean(f.msg.value, 400);
  f.name.classList.toggle('err', !name); f.phone.classList.toggle('err', phone.replace(/\D/g, '').length < 10);
  if (!name || phone.replace(/\D/g, '').length < 10) return;
  open(wa(`Здравствуйте! Заявка с сайта ${NAME}.\nИмя: ${name}\nТелефон: ${phone}${msg ? '\n' + msg : ''}`), '_blank', 'noopener');
  f.reset();
});
// шов прошивается по мере прокрутки
const seamL = document.getElementById('seamline'), needle = document.getElementById('needle');
function seam() {
  const p = Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
  const y = p * 1000; seamL.setAttribute('y2', y.toFixed(1)); needle.setAttribute('cy', y.toFixed(1));
}
addEventListener('scroll', seam, { passive: true }); seam();

// наклон телефона двигает блик на меху
let gyroAsked = false;
function onOri(e) { if (e.gamma == null) return; setTilt(Math.max(-1, Math.min(1, e.gamma / 35)) * 0.9, Math.max(-1, Math.min(1, (e.beta - 50) / 35)) * 0.6); }
function askGyro() {
  if (gyroAsked) return; gyroAsked = true;
  const D = window.DeviceOrientationEvent;
  if (D && typeof D.requestPermission === 'function') D.requestPermission().then(r => { if (r === 'granted') addEventListener('deviceorientation', onOri); }).catch(() => {});
  else if (D) addEventListener('deviceorientation', onOri);
}
addEventListener('pointerdown', askGyro, { once: true, passive: true });
addEventListener('mousemove', e => { if (!gyroAsked) setTilt((e.clientX / innerWidth - .5) * 1.2, -(e.clientY / innerHeight - .5) * 0.8); }, { passive: true });

// бегущие цифры
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = parseFloat(el.dataset.to) || 0, dec = +el.dataset.dec || 0, t0 = performance.now();
  (function tick(now) { const k = Math.min(1, (now - t0) / 1800), v = to * (1 - Math.pow(1 - k, 3));
    el.textContent = v.toFixed(dec).replace('.', ','); if (k < 1) requestAnimationFrame(tick); })(t0);
}), { threshold: .5 });
const rb = document.querySelector('[data-rbig]');
if (RATE > 0 && CNT >= 5) { const b = rb.querySelector('b'); b.dataset.to = RATE; rb.querySelector('[data-rtext]').textContent = CNT + ' ' + plural(CNT) + ' в 2ГИС'; }
else rb.hidden = true;
document.querySelectorAll('.cnt').forEach(e => countIO.observe(e));

// лента отзывов бесконечная
(function ring3d() {
  const wrap = $('#r3d'), ring = $('#ring'), cards = $$('.rc', ring), n = cards.length, dots = $('#rdots');
  dots.innerHTML = cards.map(() => '<i></i>').join('');
  const di = $$('i', dots);
  let rot = 0, vel = 0, drag = null, auto = true, last = performance.now(), R = 0, visible = false;
  new IntersectionObserver(es => visible = es[0].isIntersecting).observe(wrap);
  function lay() { const w = cards[0].offsetWidth; R = Math.round(w / 2 / Math.tan(Math.PI / n)) + 30; }
  lay(); addEventListener('resize', lay);
  wrap.addEventListener('pointerdown', e => { drag = { x: e.clientX, r: rot, t: performance.now() }; auto = false; vel = 0; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove', e => { if (!drag) return; const nr = drag.r - (e.clientX - drag.x) * 0.35; vel = (nr - rot) * 0.6; rot = nr; });
  const end = () => { if (!drag) return; drag = null; setTimeout(() => auto = true, 4000); };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
  (function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!visible) return;
    const step = 360 / n;
    if (!drag) { if (auto) rot += dt * 9; else { rot += vel; vel *= 0.9; const snap = Math.round(rot / step) * step; if (Math.abs(vel) < 0.3) rot += (snap - rot) * Math.min(1, dt * 6); } }
    ring.style.transform = `translateZ(${-R}px) rotateY(${-rot}deg)`;
    const front = ((Math.round(rot / step) % n) + n) % n;
    cards.forEach((c, i) => {
      const ang = i * step; c.style.transform = `rotateY(${ang}deg) translateZ(${R}px)`;
      let d = ((ang - rot) % 360 + 540) % 360 - 180; const k = Math.cos(d * Math.PI / 180);
      c.style.opacity = (0.15 + 0.85 * Math.max(0, k)).toFixed(3); c.classList.toggle('front', i === front);
    });
    di.forEach((d, i) => d.classList.toggle('on', i === front));
  })(last);
})();

// 3D-наклон карточек услуг за пальцем или мышью
document.querySelectorAll('.svc article').forEach(c => {
  c.addEventListener('pointermove', e => { if (!c.classList.contains('vis')) return; const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transition = 'transform .15s'; c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; });
  c.addEventListener('pointerleave', () => { c.style.transition = 'transform .8s cubic-bezier(.2,.8,.2,1)'; c.style.transform = ''; });
});

if (Q.has('still')) window.__f = { hero, ba };
