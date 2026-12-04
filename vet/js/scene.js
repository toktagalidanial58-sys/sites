import * as THREE from './three.module.min.js';

/* LUMA vet — 3D-сцена.
   Скульптура собаки из ~16 000 светящихся частиц в тёмной студии. Частицы собираются из пыли,
   дышат, следят за курсором. При скролле фигура перестраивается: собака → УЗИ-скан → рентген →
   линия ЭКГ → сердце → след лапы → снова собака у формы записи. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 820;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-gl');
  window.__introDone && window.__introDone();
  throw e;
}
const DPR = Math.min(devicePixelRatio, mobile() ? 1.6 : 2);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight, false);
renderer.setClearColor(0x070909, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 50);
camera.position.set(0, 0, 7.2);

/* ---------- силуэты: рисуем на 2D-канвасе, превращаем в объём ---------- */
const R = 260;
function raster(draw) {
  const c = document.createElement('canvas'); c.width = c.height = R;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.scale(R / 100, R / 100); draw(g);
  const d = g.getImageData(0, 0, R, R).data;
  const m = new Uint8Array(R * R);
  for (let i = 0; i < R * R; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0;
  // расстояние до края (два прохода) — из него толщина «скульптуры»
  const D = new Float32Array(R * R);
  for (let i = 0; i < R * R; i++) D[i] = m[i] ? 1e9 : 0;
  for (let y = 0; y < R; y++) for (let x = 0; x < R; x++) {
    const i = y * R + x; if (!m[i]) continue;
    if (x > 0) D[i] = Math.min(D[i], D[i - 1] + 1);
    if (y > 0) D[i] = Math.min(D[i], D[i - R] + 1);
    if (x > 0 && y > 0) D[i] = Math.min(D[i], D[i - R - 1] + 1.414);
    if (x < R - 1 && y > 0) D[i] = Math.min(D[i], D[i - R + 1] + 1.414);
  }
  for (let y = R - 1; y >= 0; y--) for (let x = R - 1; x >= 0; x--) {
    const i = y * R + x; if (!m[i]) continue;
    if (x < R - 1) D[i] = Math.min(D[i], D[i + 1] + 1);
    if (y < R - 1) D[i] = Math.min(D[i], D[i + R] + 1);
    if (x < R - 1 && y < R - 1) D[i] = Math.min(D[i], D[i + R + 1] + 1.414);
    if (x > 0 && y < R - 1) D[i] = Math.min(D[i], D[i + R - 1] + 1.414);
  }
  const cells = [], edge = []; let mx = 0;
  for (let i = 0; i < R * R; i++) if (m[i]) { cells.push(i); mx = Math.max(mx, D[i]); if (D[i] < 1.6) edge.push(i); }
  return { cells, edge, D, mx };
}
function sample(sh, n, out, scale, depth, rnd) {
  const { cells, edge, D, mx } = sh;
  for (let k = 0; k < n; k++) {
    const onEdge = rnd() < 0.22 && edge.length;
    const i = onEdge ? edge[(rnd() * edge.length) | 0] : cells[(rnd() * cells.length) | 0];
    const px = (i % R) + rnd(), py = ((i / R) | 0) + rnd();
    const th = Math.sqrt(D[i] / mx) * depth;                 // скруглённый объём
    const shell = rnd() < 0.7 ? (0.82 + rnd() * 0.18) : rnd(); // больше точек на поверхности
    const z = (rnd() < 0.5 ? -1 : 1) * th * shell;
    out[k * 3] = (px / R - 0.5) * scale;
    out[k * 3 + 1] = -(py / R - 0.5) * scale;
    out[k * 3 + 2] = z;
  }
}
// детерминированный генератор, чтобы форма всегда одинаковая
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const P = (g, pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); g.fill(); };
// гладкий контур через сплайн Катмулла-Рома
const S = (g, pts) => {
  const L = pts.length; g.beginPath();
  for (let i = 0; i < L; i++) {
    const p0 = pts[(i - 1 + L) % L], p1 = pts[i], p2 = pts[(i + 1) % L], p3 = pts[(i + 2) % L];
    if (i === 0) g.moveTo(p1[0], p1[1]);
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  g.closePath(); g.fill();
};
const E = (g, x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); };

function dog(g) { // сидящая овчарка в профиль, морда влево
  g.filter = 'blur(0.6px)';
  E(g, 43, 22, 8.5, 7.5);
  P(g, [[39.5, 18.5], [44.5, 2.5], [50, 16.5]]);
  P(g, [[46, 18], [52, 4.5], [55, 20.5]]);
  S(g, [[37, 15.5], [30, 17.2], [23, 18.8], [19.5, 20.5], [18.8, 23.5], [21, 25.3], [26, 26.5], [29, 28.8], [35, 30], [41, 28]]);
  P(g, [[37, 27], [50, 21], [60, 41], [51, 47], [34, 46]]);
  S(g, [[33, 46], [39, 38], [55, 35], [64, 44], [72, 57], [78, 72], [74, 84], [50, 84], [38, 70]]);
  E(g, 67, 76, 13.5, 13.5);
  E(g, 73, 93, 11, 3.4);
  E(g, 38, 49, 6.5, 10);
  P(g, [[35, 58], [43, 58], [43, 91], [36, 91]]);
  P(g, [[40, 60], [47, 60], [46.5, 91], [40.5, 91]]);
  E(g, 35.5, 92.5, 5.2, 3); E(g, 43.5, 93, 5.2, 2.8);
  S(g, [[74, 83], [86, 87.5], [93, 90.5], [96.5, 93], [93, 95.5], [84, 94], [72, 92]]);
}
function heart(g) {
  g.beginPath();
  for (let i = 0; i <= 200; i++) {
    const t = i / 200 * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const X = 50 + x * 2.3, Y = 46 - y * 2.3;
    i ? g.lineTo(X, Y) : g.moveTo(X, Y);
  }
  g.fill();
}
function paw(g) {
  E(g, 50, 63, 17, 14);
  E(g, 31, 41, 6.2, 8.2, -0.35); E(g, 43, 31, 6.4, 8.8, -0.1);
  E(g, 57, 31, 6.4, 8.8, 0.1); E(g, 69, 41, 6.2, 8.2, 0.35);
}

const N = mobile() ? 9000 : 16000;
const r = rng(7);
const aDog = new Float32Array(N * 3), aHeart = new Float32Array(N * 3), aPaw = new Float32Array(N * 3), aEcg = new Float32Array(N * 3);
sample(raster(dog), N, aDog, 3.6, 0.55, r);
sample(raster(heart), N, aHeart, 3.3, 0.7, r);
sample(raster(paw), N, aPaw, 3.0, 0.32, r);
// линия ЭКГ: изолиния с комплексами QRS, вокруг неё лёгкое свечение
function ecgY(x) {
  const u = ((x + 10) % 1.15) / 1.15;               // период сердцебиения
  const g = (c, w, a) => a * Math.exp(-(((u - c) / w) ** 2));
  return g(0.18, 0.035, 0.16) - g(0.36, 0.012, 0.18) + g(0.4, 0.014, 1.15) - g(0.44, 0.014, 0.35) + g(0.66, 0.05, 0.26);
}
for (let k = 0; k < N; k++) {
  const x = (r() - 0.5) * 4.6;
  const halo = r() < 0.18 ? (r() - 0.5) * 0.5 : (r() - 0.5) * 0.025;
  aEcg[k * 3] = x * .8; aEcg[k * 3 + 1] = ecgY(x) * 0.9 - 0.05 + halo; aEcg[k * 3 + 2] = (r() - 0.5) * (Math.abs(halo) > 0.03 ? 0.6 : 0.06);
}
// пыль для intro — широкая сфера
const dust = new Float32Array(N * 3), aR = new Float32Array(N * 4);
for (let k = 0; k < N; k++) {
  const u = r() * 2 - 1, t = r() * Math.PI * 2, rad = 3 + r() * 4;
  const s = Math.sqrt(1 - u * u);
  dust[k * 3] = s * Math.cos(t) * rad; dust[k * 3 + 1] = u * rad; dust[k * 3 + 2] = s * Math.sin(t) * rad - 2;
  aR[k * 4] = r(); aR[k * 4 + 1] = r(); aR[k * 4 + 2] = r(); aR[k * 4 + 3] = r();
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
geo.setAttribute('aDog', new THREE.BufferAttribute(aDog, 3));
geo.setAttribute('aEcg', new THREE.BufferAttribute(aEcg, 3));
geo.setAttribute('aHeart', new THREE.BufferAttribute(aHeart, 3));
geo.setAttribute('aPaw', new THREE.BufferAttribute(aPaw, 3));
geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4));
geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

const U = {
  uTime: { value: 0 }, uIntro: { value: reduce ? 1 : 0 },
  uFrom: { value: 0 }, uTo: { value: 0 }, uT: { value: 1 },
  uScan: { value: 0 }, uScanY: { value: 0 }, uXray: { value: 0 },
  uSize: { value: mobile() ? 40 : 36 }, uPix: { value: DPR }, uBeat: { value: 0 }
};
const mat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
    attribute vec3 aDog, aEcg, aHeart, aPaw; attribute vec4 aR;
    uniform float uTime, uIntro, uFrom, uTo, uT, uScan, uScanY, uXray, uSize, uPix, uBeat;
    varying vec3 vCol; varying float vA;
    vec3 pick(float i){ return i < .5 ? aDog : i < 1.5 ? aEcg : i < 2.5 ? aHeart : aPaw; }
    void main(){
      float r = aR.x;
      float t = smoothstep(r * .35, r * .35 + .65, uT);
      vec3 a = pick(uFrom), b = pick(uTo);
      vec3 p = mix(a, b, t);
      float mid = sin(t * 3.14159);
      p += normalize(vec3(aR.y - .5, aR.z - .5, aR.w - .5) + 1e-3) * mid * (.25 + r * .35);
      // дыхание и мерцание
      p += vec3(sin(uTime * .7 + r * 40.), cos(uTime * .55 + aR.z * 40.), sin(uTime * .45 + aR.y * 30.)) * .006;
      // пульс сердца
      float heartW = (uTo > 1.5 && uTo < 2.5) ? t : ((uFrom > 1.5 && uFrom < 2.5) ? 1. - t : 0.);
      p *= 1. + uBeat * .05 * heartW;
      // сборка из пыли
      float k = smoothstep(r * .55, r * .55 + .45, uIntro);
      p = mix(position, p, k);
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * mv;
      float sz = uSize * (.45 + aR.y * .9) * (.6 + .4 * k);
      gl_PointSize = sz * uPix / -mv.z;
      // цвет: тёплый жемчуг + шалфей, глубина темнее
      vec3 pearl = vec3(.95, .9, .83), sage = vec3(.62, .84, .76);
      vec3 c = mix(pearl, sage, smoothstep(.55, 1., aR.z) * .8);
      float depthK = smoothstep(-1.2, .8, p.z);
      c *= .45 + .75 * depthK;
      // УЗИ: светящаяся полоса скана
      float band = exp(-pow((p.y - uScanY) * 9., 2.)) * uScan;
      float below = step(p.y, uScanY) * uScan;
      c = mix(c, c * vec3(.55, .9, .85), below * .5);
      c += vec3(.55, 1., .85) * band * 1.6;
      // рентген: холодный, точки внутри объёма ярче (как кости)
      float inner = 1. - smoothstep(.0, .35, abs(p.z));
      c = mix(c, vec3(.55, .75, 1.) * (.35 + inner * 1.1), uXray);
      vCol = c;
      vA = (.55 + aR.w * .7) * (.25 + .75 * k);
    }`,
  fragmentShader: `
    varying vec3 vCol; varying float vA;
    void main(){
      float d = length(gl_PointCoord - .5);
      float a = smoothstep(.5, .0, d);
      a *= a;
      gl_FragColor = vec4(vCol * a * vA, a * vA);
    }`
});
const pts = new THREE.Points(geo, mat);
const group = new THREE.Group(); group.add(pts); scene.add(group);

/* тонкая светящаяся плоскость сканера */
const scanTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, 'rgba(170,255,225,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 8, 64); return new THREE.CanvasTexture(c); })();
const scanMat = new THREE.MeshBasicMaterial({ map: scanTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const scanPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.07), scanMat);
group.add(scanPlane);

/* мягкое пятно света на полу */
const floorTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(240,228,212,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const floor = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.2), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -1.78; group.add(floor);

/* ---------- состояния по секциям ---------- */
// shape: 0 собака, 1 ЭКГ, 2 сердце, 3 лапа
const STAGES = {
  hero:     { shape: 0, x: 1.05, y: -.05, ry: -.42, s: .88 },
  urgent:   { shape: 0, x: -1.05, y: 0, ry: .5, s: .95 },
  services: { shape: 0, x: 1.3, y: .1, ry: -.9, s: .8 },
  diag:     { shape: 0, x: 1.0, y: 0, ry: -.2, s: 1 },
  tech:     { shape: 2, x: -1.05, y: .05, ry: .3, s: .95 },
  clinic:   { shape: 2, x: 1.4, y: .2, ry: -.4, s: .7 },
  team:     { shape: 3, x: 1.35, y: .15, ry: -.35, s: .75 },
  reviews:  { shape: 3, x: -1.4, y: .1, ry: .4, s: .7 },
  book:     { shape: 0, x: -1.25, y: 0, ry: .55, s: .85 }
};
const MOBILE_Y = 1.7; // на телефоне фигура сверху, текст снизу
let cur = 'hero', diagMode = 'scan';
let targetShape = 0;
const tgt = { x: STAGES.hero.x, y: 0, ry: STAGES.hero.ry, s: 1, scan: 0, xray: 0 };
const now = { ...tgt };

function setShape(s) {
  if (s === targetShape && U.uT.value >= 1) return;
  // если морф ещё идёт — стартуем от текущей цели
  U.uFrom.value = U.uT.value < .5 ? U.uFrom.value : U.uTo.value;
  U.uTo.value = s; U.uT.value = 0; targetShape = s;
}
function apply(name) {
  const st = STAGES[name]; if (!st) return;
  cur = name;
  let shape = st.shape;
  tgt.scan = 0; tgt.xray = 0;
  if (name === 'diag') {
    if (diagMode === 'scan') tgt.scan = 1;
    if (diagMode === 'xray') tgt.xray = 1;
    if (diagMode === 'ecg') shape = 1;
    if (diagMode === 'heart') shape = 2;
  }
  setShape(shape);
  tgt.ry = st.ry; tgt.s = st.s;
  tgt.x = mobile() ? 0 : st.x; tgt.y = mobile() ? MOBILE_Y : st.y;
  if (shape === 1) { tgt.ry = 0; }
  const dim = document.getElementById('dim');
  const sec = document.querySelector(`[data-stage="${name}"]`);
  const d0 = sec && sec.dataset.dim ? +sec.dataset.dim : 0;
  dim.style.opacity = mobile() ? (name === 'hero' ? 0 : Math.max(d0, .55)) : d0;
}
addEventListener('diagmode', () => { diagMode = window.__diag || 'scan'; if (cur === 'diag') apply('diag'); });

const secs = [...document.querySelectorAll('[data-stage]')];
function pickStage() {
  const mid = innerHeight * .5; let best = secs[0], bd = 1e9;
  for (const s of secs) { const b = s.getBoundingClientRect(); const d = b.top <= mid && b.bottom >= mid ? 0 : Math.min(Math.abs(b.top - mid), Math.abs(b.bottom - mid)); if (d < bd) { bd = d; best = s; } }
  if (best.dataset.stage !== cur) apply(best.dataset.stage);
}
addEventListener('scroll', pickStage, { passive: true });

/* курсор */
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  // на узком экране отодвигаем камеру, чтобы фигура помещалась
  camera.position.z = camera.aspect < .8 ? 7.2 / Math.max(camera.aspect * 1.15, .58) : 7.2;
  camera.updateProjectionMatrix();
  apply(cur);
}
addEventListener('resize', resize);

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
let introStarted = false, visible = true;
document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) clock.getDelta(); });
function loop() {
  requestAnimationFrame(loop);
  if (!visible) return;
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  U.uTime.value = t;
  if (introStarted && U.uIntro.value < 1) U.uIntro.value = Math.min(1, U.uIntro.value + dt / 2.6);
  if (U.uT.value < 1) U.uT.value = Math.min(1, U.uT.value + dt / (reduce ? .01 : 1.7));
  const k = 1 - Math.exp(-dt * 2.4);
  for (const key of ['x', 'y', 'ry', 's', 'scan', 'xray']) now[key] += (tgt[key] - now[key]) * k;
  mouse.sx += (mouse.x - mouse.sx) * k; mouse.sy += (mouse.y - mouse.sy) * k;
  group.position.set(now.x, now.y, 0);
  group.scale.setScalar(now.s * (mobile() ? .78 : 1));
  const sway = reduce ? 0 : Math.sin(t * .25) * .12;
  group.rotation.y = now.ry + sway + mouse.sx * .35;
  group.rotation.x = mouse.sy * .12;
  U.uScan.value = now.scan; U.uXray.value = now.xray;
  const sy = Math.sin(t * 1.1) * 1.55;               // сканер ходит вверх-вниз по фигуре
  U.uScanY.value = sy; scanPlane.position.y = sy; scanMat.opacity = now.scan * .55;
  // сердцебиение ~72 уд/мин
  const ph = (t * 1.2) % 1; U.uBeat.value = Math.exp(-(((ph - .1) / .05) ** 2)) + .6 * Math.exp(-(((ph - .3) / .06) ** 2));
  floor.material.opacity = .32 * (1 - Math.abs(U.uTo.value - 0) / 3);
  renderer.render(scene, camera);
}
resize();
requestAnimationFrame(() => {
  introStarted = true;
  window.__introDone && window.__introDone();
  loop();
});
