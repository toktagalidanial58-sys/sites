import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* KÖZ optics — 3D-очки в светлой студии.
   При загрузке очки «раскрывают» дужки и поворачиваются к зрителю; следят за курсором.
   Можно сменить материал оправы (ацетат, черепаховый, прозрачный, золото),
   в блоке «Линзы» стёкла меняют покрытие: прозрачные, антиблик, хамелеон, прогрессивные. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 820;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  window.__introDone && window.__introDone();
  throw e;
}
const DPR = Math.min(devicePixelRatio, mobile() ? 1.75 : 2);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight, false);
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.1, 60);
camera.position.set(0, 0, 7);

const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(2, 3, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0xdfe9ff, 1.1); rim.position.set(-3, 1, -3); scene.add(rim);

/* ---------- геометрия оправы ---------- */
const RA = 0.6, RB = 0.45, N = 3.1, W = 0.085, CX = 0.8;   // полуоси стекла, «квадратность», ширина ободка, центр
function superPts(a, b, n, cx, steps = 120) {
  const p = [];
  for (let i = 0; i < steps; i++) {
    const t = i / steps * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    let x = a * Math.sign(c) * Math.abs(c) ** (2 / n), y = b * Math.sign(s) * Math.abs(s) ** (2 / n);
    if (y > 0) y *= 1 - 0.06 * (x / a) ** 2;                 // верх чуть прямее — «бровь»
    if (y < 0) x *= 1 - 0.08 * (-y / b);                     // низ слегка сужается
    p.push(new THREE.Vector2(cx + x, y));
  }
  return p;
}
function ring(cx) {
  const sh = new THREE.Shape(superPts(RA + W, RB + W * 1.15, N, cx));
  sh.holes.push(new THREE.Path(superPts(RA, RB, N, cx).reverse()));
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.028, bevelSize: 0.022, bevelSegments: 4, curveSegments: 1 });
  g.translate(0, 0, -0.035);
  return g;
}
function bridge() {
  const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.17, 0.16, 0), new THREE.Vector3(0, 0.34, 0.02), new THREE.Vector3(0.17, 0.16, 0));
  return new THREE.TubeGeometry(c, 32, 0.048, 16, false);
}
function lensGeo(cx) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(superPts(RA + 0.012, RB + 0.012, N, cx, 96)), 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) - cx, y = p.getY(i); p.setZ(i, 0.05 - 0.09 * (x * x + y * y)); }
  g.computeVertexNormals();
  return g;
}
function templeGeo() { // профиль дужки сбоку, выдавленный по толщине
  const s = new THREE.Shape();
  s.moveTo(0, 0.05); s.lineTo(2.05, 0.035); s.quadraticCurveTo(2.45, 0.03, 2.62, -0.28);
  s.quadraticCurveTo(2.66, -0.36, 2.6, -0.38); s.quadraticCurveTo(2.42, -0.06, 2.05, -0.02); s.lineTo(0, -0.05); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, -0.025);
  g.rotateY(Math.PI / 2);        // профиль уходит назад по -z
  return g;
}

/* ---------- материалы ---------- */
const tortoiseTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#3a1d0c'; g.fillRect(0, 0, 512, 512);
  const r = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  for (let i = 0; i < 260; i++) {
    const x = r() * 512, y = r() * 512, rad = 8 + r() * 46;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const hue = r() < .5 ? 'rgba(201,128,58,' : 'rgba(110,52,18,';
    gr.addColorStop(0, hue + (0.55 + r() * .4) + ')'); gr.addColorStop(1, hue + '0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rad * 1.6, rad, r() * 3, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.2, 1.2); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const MATS = {
  black: new THREE.MeshPhysicalMaterial({ color: 0x0d0d0f, roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04 }),
  tortoise: new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: tortoiseTex, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.03 }),
  crystal: new THREE.MeshPhysicalMaterial({ color: 0xe6eef3, roughness: 0.06, transmission: 0.92, thickness: 0.25, ior: 1.46, clearcoat: 1 }),
  gold: new THREE.MeshPhysicalMaterial({ color: 0xd8ad5c, roughness: 0.22, metalness: 1 })
};
const pinMat = new THREE.MeshPhysicalMaterial({ color: 0xcfd3d6, metalness: 1, roughness: 0.18 });
const lensMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.16,
  clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.2, depthWrite: false,
  iridescence: 0, iridescenceIOR: 1.8, iridescenceThicknessRange: [260, 620], side: THREE.DoubleSide
});

/* ---------- сборка ---------- */
const glasses = new THREE.Group();
const frameMeshes = [];
const addFrame = (geo) => { const m = new THREE.Mesh(geo, MATS.black); glasses.add(m); frameMeshes.push(m); return m; };
addFrame(ring(-CX)); addFrame(ring(CX)); addFrame(bridge());
const EX = CX + RA + W + 0.02;                                // край оправы — место шарнира
for (const s of [-1, 1]) {
  const end = addFrame(new THREE.BoxGeometry(0.16, 0.13, 0.1));
  end.position.set(s * (EX + 0.02), 0.18, -0.07);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.15, 12), pinMat);
  pin.position.set(s * (EX + 0.06), 0.18, -0.13); glasses.add(pin);
}
glasses.add(new THREE.Mesh(lensGeo(-CX), lensMat));
glasses.add(new THREE.Mesh(lensGeo(CX), lensMat));
// носоупоры
for (const s of [-1, 1]) {
  const pad = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xf2f4f5, transmission: .8, roughness: .2, thickness: .1 }));
  pad.scale.set(.55, 1, .4); pad.position.set(s * 0.2, -0.12, -0.1); glasses.add(pad);
}
// дужки на шарнирах
const temples = [];
for (const s of [-1, 1]) {
  const hinge = new THREE.Group(); hinge.position.set(s * (EX + 0.06), 0.18, -0.13);
  const t = new THREE.Mesh(templeGeo(), MATS.black); frameMeshes.push(t);
  t.position.set(0, 0, 0); hinge.add(t); glasses.add(hinge); temples.push({ hinge, s });
}
const root = new THREE.Group(); root.add(glasses); scene.add(root);

// мягкая тень под очками
const shTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(20,24,28,.38)'); gr.addColorStop(1, 'rgba(20,24,28,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, -1.05, -0.6); root.add(shadow);

/* ---------- материал оправы и линзы ---------- */
function setFrame(name) { const m = MATS[name] || MATS.black; frameMeshes.forEach(x => x.material = m); }
addEventListener('framemat', () => setFrame(window.__mat));
const lensTgt = { iri: 0, dark: 0, tint: 0 };
function setLens(i) {
  lensTgt.iri = i === 1 ? 1 : i === 3 ? 0.45 : 0;
  lensTgt.dark = i === 2 ? 1 : 0;
}
addEventListener('lensmode', () => setLens(window.__lens || 0));

/* ---------- сцены ---------- */
const STAGES = {
  hero:    { x: 1.2, y: 0.05, ry: -0.5, rx: 0.14, s: .78 },
  test:    { x: 1.6, y: 0, ry: -0.9, rx: 0.1, s: .8 },
  frames:  { x: 0, y: 0, ry: 0, rx: 0, s: .7 },
  lenses:  { x: -1.2, y: 0.05, ry: 0.42, rx: 0.1, s: .85, lens: true },
  steps:   { x: 1.4, y: 0.6, ry: -0.6, rx: 0.2, s: .7 },
  reviews: { x: 0, y: 0, ry: 0, rx: 0, s: .7 },
  book:    { x: 0, y: 0, ry: 0, rx: 0, s: .7 }
};
const tgt = { x: 1.2, y: .05, ry: -.5, rx: .14, s: .78, o: 1 }, now = { ...tgt, s: .6, ry: -1.6 };
let cur = '';
const secs = [...document.querySelectorAll('[data-stage]')];
function apply(name) {
  const st = STAGES[name]; if (!st) return; cur = name;
  Object.assign(tgt, { x: st.x, y: st.y, ry: st.ry, rx: st.rx, s: st.s });
  if (mobile()) { tgt.x = 0; tgt.y = 1.15; tgt.s = st.s * .66; tgt.ry = st.ry * .35; }
  const sec = document.querySelector(`[data-stage="${name}"]`);
  const fade = sec && sec.dataset.fade !== undefined ? +sec.dataset.fade : 0;
  tgt.o = 1 - fade;
  if (st.lens) setLens(window.__lens || 0); else { lensTgt.iri = 0; lensTgt.dark = 0; }
}
function pick() {
  const mid = innerHeight * .5; let best = secs[0], bd = 1e9;
  for (const s of secs) { const b = s.getBoundingClientRect(); const d = b.top <= mid && b.bottom >= mid ? 0 : Math.min(Math.abs(b.top - mid), Math.abs(b.bottom - mid)); if (d < bd) { bd = d; best = s; } }
  if (best.dataset.stage !== cur) apply(best.dataset.stage);
}
addEventListener('scroll', pick, { passive: true });

const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.position.z = camera.aspect < .8 ? 7 / Math.max(camera.aspect * 1.2, .6) : 7;
  camera.updateProjectionMatrix();
  apply(cur || 'hero');
}
addEventListener('resize', resize);

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
let open = reduce ? 1 : 0, started = false, visible = true;
document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) clock.getDelta(); });
function loop() {
  requestAnimationFrame(loop);
  if (!visible) return;
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  if (started && open < 1) open = Math.min(1, open + dt / 1.6);
  const e = 1 - (1 - open) ** 3;
  for (const { hinge, s } of temples) hinge.rotation.y = s * (1 - e) * 1.45;   // дужки раскрываются
  const k = 1 - Math.exp(-dt * 2.6);
  for (const key of ['x', 'y', 'ry', 'rx', 's', 'o']) now[key] += (tgt[key] - now[key]) * k;
  mouse.sx += (mouse.x - mouse.sx) * k; mouse.sy += (mouse.y - mouse.sy) * k;
  const float = reduce ? 0 : Math.sin(t * .8) * .04;
  root.position.set(now.x, now.y + float, 0);
  root.scale.setScalar(now.s);
  glasses.rotation.y = now.ry + mouse.sx * .45 + (reduce ? 0 : Math.sin(t * .3) * .08);
  glasses.rotation.x = now.rx + mouse.sy * .18;
  glasses.rotation.z = reduce ? 0 : Math.sin(t * .5) * .015;
  canvas.style.opacity = now.o.toFixed(3);
  // покрытие линз
  lensMat.iridescence += (lensTgt.iri - lensMat.iridescence) * k;
  const dk = lensMat.userData.dk = (lensMat.userData.dk || 0) + (lensTgt.dark - (lensMat.userData.dk || 0)) * k * .7;
  const ir = lensMat.iridescence;
  lensMat.opacity = 0.16 + dk * 0.68 + ir * 0.1;
  lensMat.color.setRGB(1 - dk * .8, 1 - dk * .83 - ir * .05, 1 - dk * .86 - ir * .12);
  renderer.render(scene, camera);
}
resize();
requestAnimationFrame(() => { started = true; window.__introDone && window.__introDone(); loop(); });
