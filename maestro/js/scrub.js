/* МАЭСТРО — первый экран «Шкатулка мастера».
   Видео разложено на кадры и привязано к прокрутке: вниз — шкатулка открывается,
   вещи поднимаются, лазер спаивает цепочку; вверх — всё идёт обратно.
   Между соседними кадрами — плавное смешивание, поэтому движение мягкое без рывков.
   Всё лёгкое: один холст, без тяжёлых фильтров. */

// на телефоне — облегчённые кадры: меньше памяти, видео ниже на странице не тормозит
const DIR = innerWidth < 860 ? 'seq-m' : 'seq';
const N = 144, SRC = i => `${DIR}/f${String(i + 1).padStart(3, '0')}.webp`;
const hero = document.getElementById('hero');
const scene = hero.querySelector('.scene');
const cv = document.getElementById('seq'), ctx = cv.getContext('2d', { alpha: false });
const cue = document.getElementById('scrubCue');
const chaps = [...hero.querySelectorAll('.chap-i')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b }));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- кадры: сначала каждый 8-й, потом всё гуще ---------- */
const frames = new Array(N);
const order = [];
[8, 4, 2, 1].forEach(st => { for (let i = 0; i < N; i += st) if (!order.includes(i)) order.push(i); });
if (!order.includes(N - 1)) order.splice(1, 0, N - 1);
function loadNext(k, tries = 0) {
  if (k >= order.length || released) return;
  const i = order[k];
  if (frames[i]) return loadNext(k + 3);
  const im = new Image();
  im.onload = () => { if (!released) frames[i] = im; dirty = true; loadNext(k + 3); };
  // кадр не загрузился (плохая связь) — пробуем ещё раз, потом идём дальше
  im.onerror = () => tries < 3 ? setTimeout(() => loadNext(k, tries + 1), 1500 * (tries + 1)) : loadNext(k + 3);
  im.src = SRC(i) + (tries ? '?r=' + tries : '');
}
let loading = false, released = false;
function startLoad() { if (loading) return; loading = true; for (let s = 0; s < 3; s++) loadNext(s); }
startLoad();
// ушли ниже первого экрана — освобождаем память (оставляем каждый 8-й кадр), вернулись — догружаем
function release() { if (released) return; released = true; for (let i = 0; i < N; i++) if (i % 8 && i !== N - 1) frames[i] = undefined; }
function restore() { if (!released) return; released = false; loading = false; startLoad(); }
const below = i => { for (let j = i; j >= 0; j--) if (frames[j]) return j; return -1; };
const above = i => { for (let j = i; j < N; j++) if (frames[j]) return j; return -1; };

/* ---------- размеры ---------- */
/* на телефоне шкатулка подстраивается под экран: между кнопкой «Открыть шкатулку»
   и заголовком всегда нормальный отступ, кнопка не налезает на текст */
const heroIn = hero.querySelector('.hero-in'), stageEl = hero.querySelector('.stage'), btnEl = document.getElementById('boxPlay');
function fit() {
  if (innerWidth >= 860) { scene.style.left = scene.style.width = scene.style.height = ''; if (btnEl) btnEl.style.top = ''; return; }
  const textTop = heroIn.getBoundingClientRect().top - stageEl.getBoundingClientRect().top;
  const maxW = innerWidth * (matchMedia('(max-height:780px)').matches ? 1.2 : 1.48);
  const h = Math.max(innerWidth * .9 * .5625, Math.min(maxW * .5625, textTop - 10 - 56)), w = h / .5625;
  scene.style.width = w + 'px'; scene.style.height = h + 'px'; scene.style.left = (innerWidth - w) / 2 + 'px';
  if (btnEl) btnEl.style.top = (56 + h - 70) + 'px';
}
function size() {
  fit();
  const dpr = Math.min(devicePixelRatio || 1, innerWidth < 860 ? 1.5 : 2), r = scene.getBoundingClientRect();
  cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
  ctx.imageSmoothingQuality = 'high'; dirty = true;
}
addEventListener('resize', size);
if (document.fonts) document.fonts.ready.then(size);

/* ---------- отрисовка с плавным смешиванием кадров ---------- */
let cur = 0, dirty = true, lastKey = '';
function blit(im, a) {
  const s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
  ctx.globalAlpha = a; ctx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
}
function draw() {
  const f = Math.max(0, Math.min(N - 1, cur)), i0 = Math.floor(f);
  const a = below(i0), b = above(Math.min(N - 1, i0 + 1));
  if (a < 0 && b < 0) return;
  const A = a >= 0 ? a : b, B = b >= 0 ? b : a;
  const k = B === A ? 0 : Math.max(0, Math.min(1, (f - A) / (B - A)));
  const key = A + ':' + B + ':' + k.toFixed(2);
  if (!dirty && key === lastKey) return;
  lastKey = key; dirty = false;
  blit(frames[A], 1);
  if (k > .02) blit(frames[B], k);
  ctx.globalAlpha = 1;
}

/* ---------- прокрутка ---------- */
function progress() {
  const r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight;
  return span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0;
}
const t0 = performance.now();
let running = true, parked = false;
/* нажатие на шкатулку: проигрывается целиком в естественной скорости видео (12 с);
   нажали в конце — заново с начала. Любая прокрутка возвращает управление прокрутке. */
const PLAY_S = 12;
let mode = 'scroll', autoT0 = 0, autoFrom = 0, lastScrollY = scrollY;
const btn = document.getElementById('boxPlay');
function playBox() {
  autoFrom = cur >= N - 2 ? 0 : cur;
  if (autoFrom === 0) cur = 0;
  autoT0 = performance.now(); mode = 'auto'; lastScrollY = scrollY;
  hero.classList.add('playing'); hero.classList.remove('ended');
  wake();
}
scene.addEventListener('click', playBox);
/* показ отменяется только настоящей прокруткой пальцем/колёсиком — не сдвигом страницы от панели Safari */
function stopPlay() { if (mode !== 'scroll') { mode = 'scroll'; hero.classList.remove('playing', 'ended'); } }
let ty0 = 0;
addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, { passive: true });
addEventListener('touchmove', e => { if (Math.abs(e.touches[0].clientY - ty0) > 14) stopPlay(); }, { passive: true });
addEventListener('wheel', e => { if (Math.abs(e.deltaY) > 4) stopPlay(); }, { passive: true });
addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) stopPlay(); });
if (btn) btn.addEventListener('click', e => { e.stopPropagation(); playBox(); });
function loop(now) {
  const t = (now - t0) / 1000, p = progress();
  let target, ease = .07;
  if (mode === 'auto') {
    const k = Math.min(1, (now - autoT0) / 1000 / (PLAY_S * (1 - autoFrom / (N - 1))));
    target = autoFrom + (N - 1 - autoFrom) * k; ease = .35;
    if (k >= 1) { mode = 'hold'; hero.classList.remove('playing'); hero.classList.add('ended'); }
  } else if (mode === 'hold') target = N - 1;
  else {
    // через пару секунд крышка сама чуть приоткрывается — видно, что сцена живая
    const intro = reduce ? 0 : Math.min(1, Math.max(0, (t - 2.8) / 2.6));
    target = Math.max(p * (N - 1), (1 - Math.pow(1 - intro, 3)) * 18);
  }
  cur += (target - cur) * (reduce ? 1 : ease);
  if (Math.abs(target - cur) < .01) cur = target;
  draw();
  if (cue) cue.classList.toggle('off', p > .03);
  chaps.forEach(c => c.el.classList.toggle('on', cur >= c.a && cur < c.b));
  hero.classList.toggle('done', cur > N - 12);
  if (running && hero.getBoundingClientRect().bottom > 0) requestAnimationFrame(loop); else parked = true;
}
const wake = () => {
  const b = hero.getBoundingClientRect().bottom;
  if (b < -innerHeight * 1.5) release(); else if (b > -innerHeight * .5) restore();
  if (parked && running && b > 0) { parked = false; requestAnimationFrame(loop); }
};
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', () => { running = !document.hidden; wake(); });

size();
requestAnimationFrame(loop);
