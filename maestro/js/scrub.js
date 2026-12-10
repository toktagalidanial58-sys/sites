/* МАЭСТРО — первый экран «Шкатулка мастера».
   Видео разложено на кадры и привязано к прокрутке: вниз — шкатулка открывается,
   вещи поднимаются, лазер спаивает цепочку; вверх — всё идёт обратно.
   Поверх — объёмная золотая пыль на трёх глубинах и наклон сцены за пальцем/телефоном. */

const N = 144, SRC = i => `seq/f${String(i + 1).padStart(3, '0')}.webp`;
const hero = document.getElementById('hero');
const scene = hero.querySelector('.scene');
const cv = document.getElementById('seq'), ctx = cv.getContext('2d');
const mc = document.getElementById('motes'), mx2 = mc.getContext('2d');
const cue = document.getElementById('scrubCue');
const chaps = [...hero.querySelectorAll('.chap-i')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b }));
const railB = document.getElementById('railB'), dots = [...hero.querySelectorAll('.rail i')];
const flash = document.getElementById('flash');
/* точка сварки в кадре видео (доли кадра), по номеру кадра */
const WELD = [[66, .5, .58], [80, .47, .57], [92, .4, .6], [104, .35, .6]];
function weldAt(f) { if (f < WELD[0][0] || f > WELD[WELD.length - 1][0]) return null; for (let i = 0; i < WELD.length - 1; i++) { const [f0, x0, y0] = WELD[i], [f1, x1, y1] = WELD[i + 1]; if (f <= f1) { const k = (f - f0) / (f1 - f0); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]; } } return null; }
const sparks = [];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- загрузка кадров: сначала каждый 8-й, потом гуще ---------- */
const frames = new Array(N);
const order = [];
[8, 4, 2, 1].forEach(st => { for (let i = 0; i < N; i += st) if (!order.includes(i)) order.push(i); });
if (!order.includes(N - 1)) order.splice(1, 0, N - 1);
let loadedCount = 0;
function loadNext(k) {
  if (k >= order.length) return;
  const i = order[k], im = new Image(); im.decoding = 'async';
  im.onload = () => { frames[i] = im; loadedCount++; if (i === 0) draw(true); loadNext(k + 4); };
  im.onerror = () => loadNext(k + 4);
  im.src = SRC(i);
}
for (let s = 0; s < 4; s++) loadNext(s); // 4 параллельных потока

function nearest(i) {
  if (frames[i]) return frames[i];
  for (let d = 1; d < N; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d]; }
  return null;
}

/* ---------- размеры ---------- */
let W = 0, H = 0, dpr = 1;
function size() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  const r = scene.getBoundingClientRect();
  W = r.width; H = r.height;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  mc.width = Math.round(innerWidth * Math.min(dpr, 1.5)); mc.height = Math.round(innerHeight * Math.min(dpr, 1.5));
  draw(true);
}
addEventListener('resize', size);

/* ---------- прокрутка → кадр ---------- */
let target = 0, cur = 0, intro = 0, lastDrawn = -1;
function progress() {
  const r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight;
  return span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0;
}
function draw(force) {
  const i = Math.max(0, Math.min(N - 1, Math.round(cur)));
  if (!force && i === lastDrawn) return;
  const im = nearest(i); if (!im) return;
  lastDrawn = frames[i] ? i : -1;
  const iw = im.naturalWidth, ih = im.naturalHeight, s = Math.max(cv.width / iw, cv.height / ih);
  const w = iw * s, h = ih * s;
  ctx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
}

function vidToScreen(fx, fy) {
  const r = scene.getBoundingClientRect(), iw = 1024, ih = 576, sc = Math.max(r.width / iw, r.height / ih);
  return [r.left + (r.width - iw * sc) / 2 + fx * iw * sc, r.top + (r.height - ih * sc) / 2 + fy * ih * sc];
}

/* ---------- золотая пыль ---------- */
const motes = [];
for (let i = 0; i < 90; i++) motes.push({ x: Math.random(), y: Math.random(), z: [.35, .7, 1.15][i % 3], r: .6 + Math.random() * 1.8, s: .2 + Math.random() * .6, ph: Math.random() * 6.28 });
let px = 0, py = 0, tx = 0, ty = 0;
addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-.5, Math.min(.5, e.gamma / 40)); ty = Math.max(-.5, Math.min(.5, (e.beta - 45) / 50)); }, { passive: true });

function drawMotes(t, p) {
  const w = mc.width, h = mc.height, k = w / innerWidth;
  mx2.clearRect(0, 0, w, h);
  mx2.globalCompositeOperation = 'lighter';
  const boost = .55 + p * .9; // ближе к финалу пыли больше и она ярче
  for (const m of motes) {
    const y = ((m.y - t * .012 * m.s * m.z - p * .35 * m.z) % 1 + 1) % 1;
    const x = m.x + Math.sin(t * .4 + m.ph) * .01 - px * .04 * m.z;
    const X = x * w, Y = (y - py * .03 * m.z) * h, R = m.r * m.z * k * 2.2;
    const a = (.35 + .65 * Math.abs(Math.sin(t * 1.3 + m.ph))) * boost * (m.z > 1 ? .55 : 1);
    const g = mx2.createRadialGradient(X, Y, 0, X, Y, R * 3);
    g.addColorStop(0, `rgba(255,236,190,${a})`); g.addColorStop(.35, `rgba(255,190,90,${a * .45})`); g.addColorStop(1, 'rgba(255,160,60,0)');
    mx2.fillStyle = g; mx2.beginPath(); mx2.arc(X, Y, R * 3, 0, 7); mx2.fill();
  }
  // искры от сварки вылетают из видео на сайт
  for (let i = sparks.length - 1; i >= 0; i--) {
    const q = sparks[i]; q.life += 1 / 60;
    if (q.life > q.max) { sparks.splice(i, 1); continue; }
    q.vy += 900 / 3600; q.x += q.vx / 60; q.y += q.vy / 60;
    const a = 1 - q.life / q.max, X = q.x * k, Y = q.y * k;
    mx2.strokeStyle = `rgba(255,${190 + 50 * a | 0},${110 * a | 0},${a})`; mx2.lineWidth = 1.6 * k;
    mx2.beginPath(); mx2.moveTo(X, Y); mx2.lineTo(X - q.vx * .03 * k, Y - q.vy * .03 * k); mx2.stroke();
  }
  mx2.globalCompositeOperation = 'source-over';
}

/* ---------- цикл ---------- */
let t0 = performance.now(), running = true;
function loop(now) {
  const t = (now - t0) / 1000;
  const p = progress();
  // само по себе крышка чуть приоткрывается — видно, что это живое
  intro = reduce ? 0 : Math.min(1, Math.max(0, (t - 2.6) / 2.4));
  const introF = (1 - Math.pow(1 - intro, 3)) * 20;
  target = Math.max(p * (N - 1), introF);
  cur += (target - cur) * (reduce ? 1 : .16);
  draw(false);
  px += (tx - px) * .06; py += (ty - py) * .06;
  if (!reduce) {
    scene.style.transform = `perspective(1400px) rotateY(${px * 5}deg) rotateX(${-py * 3.5}deg) scale(${1.02 + p * .04})`;
    drawMotes(t, p);
  }
  if (cue) cue.style.opacity = p > .03 ? 0 : 1;
  const f = cur;
  chaps.forEach(c => c.el.classList.toggle('on', f >= c.a && f < c.b));
  if (railB) railB.style.transform = `scaleY(${p})`;
  dots.forEach((d, i) => d.classList.toggle('on', p >= [.11, .32, .47, .74][i]));
  hero.classList.toggle('done', p > .9);
  const w = !reduce && weldAt(f);
  if (w) {
    const [sx, sy] = vidToScreen(w[0], w[1]);
    const n = 3 + (Math.abs(target - cur) > .3 ? 5 : 0);
    for (let i = 0; i < n && sparks.length < 220; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, sp = 160 + Math.random() * 520; sparks.push({ x: sx, y: sy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: .5 + Math.random() * .9 }); }
    const fl = .45 + .55 * Math.random();
    flash.style.setProperty('--fx', sx + 'px'); flash.style.setProperty('--fy', sy + 'px'); flash.style.opacity = fl * .8;
  } else flash.style.opacity = 0;
  const r = hero.getBoundingClientRect();
  if (running && r.bottom > -50) requestAnimationFrame(loop); else parked = true;
}
let parked = false;
const wake = () => { if (parked && running && hero.getBoundingClientRect().bottom > -50) { parked = false; requestAnimationFrame(loop); } };
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', () => { running = !document.hidden; wake(); });

size();
requestAnimationFrame(loop);
