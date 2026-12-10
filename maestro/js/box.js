/* МАЭСТРО — первый экран «Шкатулка мастера».
   Обычное видео (аппаратное, без нагрузки на телефон): после заставки шкатулка
   сама медленно открывается, по ходу появляются услуги. Кнопка — «Смотреть ещё раз».
   Страница листается как обычно, ничего не держит прокрутку. */

const hero = document.getElementById('hero');
const v = document.getElementById('boxV');
const btn = document.getElementById('boxPlay');
const chaps = [...hero.querySelectorAll('.chap-i')].map(el => ({ el, a: +el.dataset.a / 12, b: +el.dataset.b / 12 }));

v.src = innerWidth < 860 ? 'video/box-m.mp4' : 'video/box.mp4';
v.muted = true; v.playsInline = true;

function setState(s) {
  hero.classList.toggle('playing', s === 'playing');
  hero.classList.toggle('ended', s === 'ended');
  hero.classList.toggle('done', s === 'ended');
}
function play(fromStart) {
  if (fromStart || v.ended || v.currentTime > v.duration - .2) v.currentTime = 0;
  const p = v.play();
  if (p && p.catch) p.catch(() => setState('idle')); // телефон запретил автозапуск — ждём нажатия
}
v.addEventListener('playing', () => setState('playing'));
v.addEventListener('ended', () => setState('ended'));
v.addEventListener('pause', () => { if (!v.ended) setState('idle'); });

let raf = 0;
function tick() {
  const t = v.currentTime;
  chaps.forEach(c => c.el.classList.toggle('on', t >= c.a && t < c.b));
  raf = v.paused && !v.seeking ? 0 : requestAnimationFrame(tick);
}
v.addEventListener('play', () => { if (!raf) raf = requestAnimationFrame(tick); });
v.addEventListener('timeupdate', () => { if (!raf) tick(); });

btn.addEventListener('click', e => { e.stopPropagation(); play(true); });
hero.querySelector('.scene').addEventListener('click', () => play(v.ended));

// старт — когда исчезнет заставка
function startWhenReady() {
  if (document.body.classList.contains('ready')) return setTimeout(() => play(true), 350);
  new MutationObserver((m, o) => { if (document.body.classList.contains('ready')) { o.disconnect(); setTimeout(() => play(true), 350); } })
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
if (matchMedia('(prefers-reduced-motion: reduce)').matches) setState('idle'); else startWhenReady();
