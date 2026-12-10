import { createFur } from './fur.js';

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
try { ba = createFur($('#ba-canvas'), { mode: 1, ghost: false }); } catch (e) { console.warn(e); }
if (!hero) document.documentElement.classList.add('no3d');
const watch = (el, f) => f && new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? f.start() : f.stop()), { rootMargin: '100px' }).observe(el);
if (hero) { hero.setFur('brown', true); watch($('#hero .stage'), hero); }
if (ba) { ba.setFur('brown', true); watch($('.bawrap'), ba); }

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
const rng = $('#ba-range'), line = $('#baline');
const setBA = v => { line.style.left = v + '%'; ba && ba.setSplit(v / 100); };
rng.addEventListener('input', () => { autoBA = false; setBA(+rng.value); });
let autoBA = true, baT = 0;
(function sweep() {
  if (!autoBA) return;
  baT += 0.012; const v = 50 + Math.sin(baT) * 28; rng.value = v; setBA(v);
  requestAnimationFrame(sweep);
})();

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
if (Q.has('still')) window.__f = { hero, ba };
