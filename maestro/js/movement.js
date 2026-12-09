import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* МАЭСТРО — живой механизм часов в 3D.
   Золотые колёса крутятся в зацеплении, баланс качается, стрелки показывают
   настоящее время Алматы. При прокрутке механизм «разбирается» на слои —
   как его видит мастер. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 860;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { document.documentElement.classList.add('no-gl'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.7 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = .85;

const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, .1, 100);

/* ---------- материалы ---------- */
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe2b45e, metalness: 1, roughness: .2, clearcoat: .6, clearcoatRoughness: .15 });
const rose = new THREE.MeshPhysicalMaterial({ color: 0xd99a6c, metalness: 1, roughness: .26, clearcoat: .4 });
const steel = new THREE.MeshPhysicalMaterial({ color: 0x9aa0aa, metalness: 1, roughness: .3, clearcoat: .5 });
const blued = new THREE.MeshPhysicalMaterial({ color: 0x2c4fb8, metalness: .9, roughness: .25, clearcoat: 1 });
const ruby = new THREE.MeshPhysicalMaterial({ color: 0x8a0a1c, metalness: .2, roughness: .08, clearcoat: 1, clearcoatRoughness: .02, emissive: 0x2a0006, emissiveIntensity: .5 });

// пластина с «женевскими волнами» и перляжем
function plateTex() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#1c150e'; g.fillRect(0, 0, 1024, 1024);
  // женевские волны: широкие мягкие полосы под углом
  g.save(); g.translate(512, 512); g.rotate(-.5); g.translate(-900, -900);
  for (let i = 0; i < 36; i++) {
    const gr = g.createLinearGradient(0, i * 50, 0, i * 50 + 50);
    gr.addColorStop(0, 'rgba(255,225,170,.02)'); gr.addColorStop(.55, 'rgba(255,230,185,.13)'); gr.addColorStop(1, 'rgba(0,0,0,.10)');
    g.fillStyle = gr; g.fillRect(0, i * 50, 1800, 50);
  }
  g.restore();
  for (let y = 0; y < 1024; y += 26) for (let x = (y / 26 % 2) * 13; x < 1024; x += 26) {
    const r = g.createRadialGradient(x, y, 0, x, y, 16);
    r.addColorStop(0, 'rgba(255,240,210,.10)'); r.addColorStop(.7, 'rgba(255,240,210,.03)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const plateMat = new THREE.MeshPhysicalMaterial({ map: plateTex(), color: 0xb08a55, metalness: 1, roughness: .34, clearcoat: .4 });

/* ---------- генератор колёс ---------- */
function gearShape(R, teeth, { tooth = .09, spokes = 5, hub = .22, rim = .16, escape = false } = {}) {
  const s = new THREE.Shape();
  const rr = R - tooth, step = Math.PI * 2 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = escape
      ? [[rr, a], [R + .03, a + step * .18], [R - .02, a + step * .32], [rr, a + step * .5]]
      : [[rr, a], [R, a + step * .22], [R, a + step * .48], [rr, a + step * .7]];
    pts.forEach(([r, t], k) => { const x = Math.cos(t) * r, y = Math.sin(t) * r; (i === 0 && k === 0) ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  const inner = rr - rim;
  if (spokes > 0 && inner > hub + .08) {
    const sw = Math.min(.5, 1.2 / spokes); // ширина спицы (рад)
    for (let k = 0; k < spokes; k++) {
      const a0 = k * Math.PI * 2 / spokes + sw / 2, a1 = (k + 1) * Math.PI * 2 / spokes - sw / 2;
      const h = new THREE.Path();
      h.absarc(0, 0, inner, a0, a1, false);
      h.absarc(0, 0, hub + .06, a1, a0, true);
      h.closePath();
      s.holes.push(h);
    }
  }
  const c = new THREE.Path(); c.absarc(0, 0, .045, 0, Math.PI * 2, true); s.holes.push(c);
  return s;
}
function gear(R, teeth, mat, depth = .09, opt) {
  const geo = new THREE.ExtrudeGeometry(gearShape(R, teeth, opt), { depth, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2, curveSegments: Math.max(24, teeth) });
  geo.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(geo, mat);
  const g = new THREE.Group(); g.add(m);
  // ось и рубиновый камень
  const jewel = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .04, 24), ruby);
  jewel.rotation.x = Math.PI / 2; jewel.position.z = depth / 2 + .03; g.add(jewel);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.08, .016, 10, 32), gold);
  ring.position.z = depth / 2 + .035; g.add(ring);
  return g;
}
function screw(x, y, z) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .04, 28), blued);
  head.rotation.x = Math.PI / 2; g.add(head);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(.13, .016, .02), new THREE.MeshStandardMaterial({ color: 0x0c1430, metalness: .6, roughness: .5 }));
  slot.position.z = .021; slot.rotation.z = Math.random() * 3; g.add(slot);
  g.position.set(x, y, z); return g;
}

/* ---------- механизм ---------- */
const mech = new THREE.Group(); scene.add(mech);
const layers = []; // {obj, z0, spread}
const L = (obj, z, spread) => { obj.position.z = z; layers.push({ obj, z0: z, spread }); mech.add(obj); return obj; };

// основная пластина (круглая, с вырезами)
const plateShape = new THREE.Shape(); plateShape.absarc(0, 0, 3.25, 0, Math.PI * 2);
[[1.35, .55, .95], [-1.2, -1.05, .7], [-.2, 1.7, .55]].forEach(([x, y, r]) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); plateShape.holes.push(h); });
const plateGeo = new THREE.ExtrudeGeometry(plateShape, { depth: .14, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 3, curveSegments: 96 });
plateGeo.translate(0, 0, -.14);
// UV под текстуру
{ const p = plateGeo.attributes.position, uv = plateGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 6.6 + .5, p.getY(i) / 6.6 + .5); }
const plate = L(new THREE.Mesh(plateGeo, plateMat), -.35, 0);
const caseRing = L(new THREE.Mesh(new THREE.TorusGeometry(3.32, .09, 24, 160), gold), -.28, -.1);

// колёса: [R, зубья, x, y, z, материал, спицы]
const W = [];
function addWheel(R, teeth, x, y, z, mat, opt, ratio, spread) {
  const g = gear(R, teeth, mat, .08, opt); g.position.set(x, y, 0);
  const holder = new THREE.Group(); holder.add(g); L(holder, z, spread);
  W.push({ g, ratio }); return g;
}
// центральное (минутное) колесо, ведущее
addWheel(1.45, 72, 0, 0, 0, gold, { spokes: 5 }, 1, .9);
// третье колесо в зацеплении справа
addWheel(.92, 46, 2.3, .55, .05, rose, { spokes: 4 }, -72 / 46, 1.6);
// триб
addWheel(.34, 12, 2.3, .55, .17, steel, { spokes: 0, tooth: .07 }, -72 / 46, 1.9);
// секундное колесо
addWheel(.7, 36, 1.42, -1.55, .1, gold, { spokes: 5 }, 72 / 36, 2.3);
// анкерное колесо
addWheel(.55, 15, -.55, -2.25, .14, steel, { spokes: 5, escape: true, tooth: .14 }, -72 / 15, 2.8);
// барабан (заводной)
const barrel = addWheel(1.15, 84, -1.95, .9, -.05, gold, { spokes: 0 }, 72 / 84 * .25, 1.2);
{ // крышка барабана с гравировкой-волнами
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.92, .92, .05, 64), plateMat); cap.rotation.x = Math.PI / 2; cap.position.z = .07; barrel.add(cap);
}

// баланс
const balance = new THREE.Group();
{
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.62, .05, 16, 96), gold); balance.add(rim);
  for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(1.2, .05, .04), gold); sp.rotation.z = k * Math.PI / 3; balance.add(sp); }
  for (let k = 0; k < 8; k++) { const sc = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 8), gold); const a = k * Math.PI / 4; sc.position.set(Math.cos(a) * .66, Math.sin(a) * .66, 0); balance.add(sc); }
  // волосок (спираль)
  const pts = []; for (let i = 0; i <= 360; i++) { const a = i / 360 * Math.PI * 2 * 7, r = .06 + i / 360 * .44; pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, .05)); }
  const hair = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 600, .006, 5), blued); balance.add(hair);
  const j = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .05, 24), ruby); j.rotation.x = Math.PI / 2; j.position.z = .06; balance.add(j);
}
balance.position.set(-1.75, -1.45, 0);
const balHolder = new THREE.Group(); balHolder.add(balance); L(balHolder, .2, 3.2);

// мост баланса
{
  const bs = new THREE.Shape(); bs.moveTo(-.25, -.12); bs.quadraticCurveTo(.3, .5, 1.1, .32); bs.lineTo(1.12, .08); bs.quadraticCurveTo(.3, .18, -.05, -.32); bs.closePath();
  const br = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: .07, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 2 }), gold);
  br.position.set(-1.8, -1.4, 0); const h = new THREE.Group(); h.add(br); h.add(screw(-.75, -1.18, .09)); L(h, .32, 3.7);
}
// винты по пластине
const screws = new THREE.Group();
[[2.75, -1.1], [-2.6, -1.6], [.6, 2.7], [-2.7, 1.9], [2.6, 1.8], [.95, -2.75]].forEach(([x, y]) => screws.add(screw(x, y, 0)));
L(screws, -.18, .5);

// камни-рубины россыпью по пластине
const rubies = new THREE.Group();
[[1.05, 1.35], [-.95, -.35], [2.05, -.8], [-2.35, -.25]].forEach(([x, y]) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .04, 20), ruby); r.rotation.x = Math.PI / 2; r.position.set(x, y, 0); rubies.add(r); });
L(rubies, -.18, .4);

/* ---------- циферблат-кольцо и стрелки ---------- */
function dialTex() {
  const c = document.createElement('canvas'); c.width = c.height = 2048;
  const g = c.getContext('2d'); g.translate(1024, 1024);
  g.strokeStyle = 'rgba(255,224,160,.9)'; g.fillStyle = 'rgba(255,224,160,.95)';
  for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * Math.PI / 30); g.lineWidth = i % 5 ? 4 : 10; g.beginPath(); g.moveTo(0, -1000); g.lineTo(0, i % 5 ? -965 : -930); g.stroke(); g.restore(); }
  const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  g.font = '500 120px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  R.forEach((t, i) => { const a = i * Math.PI / 6 - Math.PI / 2; g.fillText(t, Math.cos(a) * 830, Math.sin(a) * 830); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const dialMat = new THREE.MeshBasicMaterial({ map: dialTex(), transparent: true, depthWrite: false, toneMapped: false, opacity: .95 });
const dial = new THREE.Mesh(new THREE.RingGeometry(2.55, 3.25, 128, 1), dialMat);
{ const p = dial.geometry.attributes.position, uv = dial.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 6.5 + .5, p.getY(i) / 6.5 + .5); }
L(dial, .55, 4.2);
let dialReady = false;
if (document.fonts) document.fonts.load('500 120px "Cormorant Garamond"').then(() => { dialMat.map = dialTex(); dialMat.needsUpdate = true; dialReady = true; }).catch(() => {});

function hand(len, w, mat, tail = .3) {
  const s = new THREE.Shape(); s.moveTo(-w * .5, -tail); s.lineTo(w * .5, -tail); s.lineTo(w * .28, len * .82); s.lineTo(0, len); s.lineTo(-w * .28, len * .82); s.closePath();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelThickness: .01, bevelSize: .008, bevelSegments: 1 }), mat);
  const g = new THREE.Group(); g.add(m); return g;
}
const hands = new THREE.Group();
const hH = hand(1.55, .16, gold), hM = hand(2.3, .11, gold), hS = hand(2.5, .035, blued, .55);
hM.position.z = .05; hS.position.z = .1;
const cap = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .06, 32), gold); cap.rotation.x = Math.PI / 2; cap.position.z = .15;
hands.add(hH, hM, hS, cap);
L(hands, .75, 5);

/* ---------- свет ---------- */
const key = new THREE.DirectionalLight(0xfff1d6, 2.2); key.position.set(4, 6, 8); scene.add(key);
const rim = new THREE.PointLight(0xffb35a, 30, 20, 2); rim.position.set(-5, 3, 3); scene.add(rim);
const low = new THREE.PointLight(0xff7a2a, 14, 14, 2); low.position.set(3, -4, 2.5); scene.add(low);
scene.add(new THREE.AmbientLight(0x2a1c10, .6));

/* ---------- искры-пылинки золота ---------- */
const N = mobile() ? 160 : 360;
const pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3), ps = new Float32Array(N);
for (let i = 0; i < N; i++) { pp[i * 3] = (Math.random() - .5) * 14; pp[i * 3 + 1] = (Math.random() - .5) * 10; pp[i * 3 + 2] = (Math.random() - .5) * 6; ps[i] = Math.random(); }
pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,230,170,1)'); r.addColorStop(.3, 'rgba(255,200,110,.5)'); r.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: .07, map: dot, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(dust);

/* ---------- компоновка и прокрутка ---------- */
function layout() {
  const m = mobile();
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = m ? 42 : 32;
  camera.updateProjectionMatrix();
}
layout(); addEventListener('resize', layout);

const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { pointer.tx = e.clientX / innerWidth - .5; pointer.ty = e.clientY / innerHeight - .5; }, { passive: true });
let gyro = false;
addEventListener('deviceorientation', e => { if (e.gamma == null) return; gyro = true; pointer.tx = Math.max(-.5, Math.min(.5, e.gamma / 60)); pointer.ty = Math.max(-.5, Math.min(.5, (e.beta - 45) / 60)); }, { passive: true });

let prog = 0, intro = reduce ? 1 : 0;
const hero = document.getElementById('hero');
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; clock.getDelta(); });

const ease = t => 1 - Math.pow(1 - t, 3);
function almatyTime() {
  const d = new Date();
  // часы показывают алматинское время (UTC+5) у любого посетителя
  return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 5 * 3600000);
}

function frame() {
  requestAnimationFrame(frame);
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 1 / 30), t = clock.elapsedTime;
  const h = hero.offsetHeight;
  const target = Math.max(0, Math.min(1, scrollY / (h * .9)));
  if (scrollY > h * 1.6) return; // герой ушёл — не тратим батарею
  prog += (target - prog) * Math.min(1, dt * 5);
  if (!reduce) intro = Math.min(1, Math.max(0, (t - .4) / 2.6)); // по реальному времени, а не по кадрам
  const ie = ease(intro);

  pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);

  // колёса
  const spin = reduce ? 0 : t * .18;
  W.forEach(w => { w.g.rotation.z = spin * w.ratio; });
  balance.rotation.z = reduce ? 0 : Math.sin(t * Math.PI * 2 * 1.25) * 2.2;
  // стрелки — время Алматы
  const now = almatyTime();
  const s = now.getSeconds() + now.getMilliseconds() / 1000, mi = now.getMinutes() + s / 60, hr = (now.getHours() % 12) + mi / 60;
  hS.rotation.z = -s / 60 * Math.PI * 2;
  hM.rotation.z = -mi / 60 * Math.PI * 2;
  hH.rotation.z = -hr / 12 * Math.PI * 2;

  // разбор на слои: интро собирает, скролл разбирает
  const ex = (1 - ie) * 2.2 + prog * 1.0;
  layers.forEach(l => { l.obj.position.z = l.z0 + l.spread * ex; });
  dialMat.opacity = .95 * ie;

  const m = mobile();
  const baseX = m ? 0 : 2.55, baseY = m ? 2.05 : -.05;
  mech.position.set(baseX + prog * (m ? 0 : .6), baseY + prog * (m ? .6 : .3), 0);
  mech.rotation.set(
    -.38 - prog * .5 + pointer.y * .25,
    (m ? 0 : -.42) - prog * .35 + pointer.x * .35 + (1 - ie) * .8,
    (1 - ie) * -.6 + (reduce ? 0 : Math.sin(t * .2) * .03)
  );
  const sc = m ? .5 : .74; mech.scale.setScalar(sc * (.85 + ie * .15));
  camera.position.set(0, 0, 13 + prog * 1.5);
  camera.lookAt(0, 0, 0);

  rim.intensity = 30 + Math.sin(t * .7) * 6;
  dust.rotation.y = t * .02; dust.position.y = Math.sin(t * .3) * .2;

  renderer.render(scene, camera);
}
frame();
document.documentElement.classList.add('gl-on');
