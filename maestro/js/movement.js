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
renderer.toneMappingExposure = 1.4;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 1.25;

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
  g.fillStyle = '#2e1d0e'; g.fillRect(0, 0, 1024, 1024);
  // женевские волны: широкие мягкие полосы под углом
  g.save(); g.translate(512, 512); g.rotate(-.5); g.translate(-900, -900);
  for (let i = 0; i < 36; i++) {
    const gr = g.createLinearGradient(0, i * 50, 0, i * 50 + 50);
    gr.addColorStop(0, 'rgba(255,225,170,.02)'); gr.addColorStop(.55, 'rgba(255,230,185,.22)'); gr.addColorStop(1, 'rgba(0,0,0,.10)');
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
const plateMat = new THREE.MeshPhysicalMaterial({ map: plateTex(), color: 0xb98a52, metalness: 1, roughness: .34, clearcoat: .4 });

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


/* ---------- предметы всех услуг: летают вокруг механизма ---------- */
const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .6, ior: 2.4, clearcoat: 1, envMapIntensity: 2.2 });
const lensMat = new THREE.MeshPhysicalMaterial({ color: 0xbfd8ff, metalness: 0, roughness: .02, transparent: true, opacity: .22, clearcoat: 1, envMapIntensity: 2.5 });
const wood = new THREE.MeshPhysicalMaterial({ color: 0x3a2112, roughness: .45, clearcoat: .8 });
const blade = new THREE.MeshPhysicalMaterial({ color: 0xdfe3ea, metalness: 1, roughness: .12, clearcoat: 1, anisotropy: .6 });
const ext = (shape, depth, mat, bevel = .015) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 32 }); g.center(); return new THREE.Mesh(g, mat); };

function makeKey() {
  const g = new THREE.Group();
  const bow = new THREE.Mesh(new THREE.TorusGeometry(.3, .09, 20, 48), gold); bow.position.x = -.62; g.add(bow);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, 1.05, 20), gold); shaft.rotation.z = Math.PI / 2; shaft.position.x = .16; g.add(shaft);
  const s = new THREE.Shape(); s.moveTo(0, 0); [[.1, 0], [.1, -.14], [.2, -.14], [.2, -.06], [.3, -.06], [.3, -.2], [.42, -.2], [.42, 0]].forEach(p => s.lineTo(...p)); s.lineTo(.42, .07); s.lineTo(0, .07); s.closePath();
  const bit = ext(s, .05, gold, .008); bit.position.set(.5, -.08, 0); g.add(bit);
  return g;
}
function makeGlasses() {
  const g = new THREE.Group();
  [-.4, .4].forEach(x => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.32, .03, 14, 64), gold); rim.scale.y = .82; rim.position.x = x; g.add(rim);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.31, 48), lensMat); lens.scale.y = .82; lens.position.x = x; g.add(lens);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1, 10), gold); tm.rotation.x = Math.PI / 2; tm.position.set(x * 1.8, .1, -.5); g.add(tm);
  });
  const br = new THREE.Mesh(new THREE.TorusGeometry(.1, .022, 10, 24, Math.PI), gold); br.position.y = .06; g.add(br);
  return g;
}
function makeRing() {
  const g = new THREE.Group();
  const band = new THREE.Mesh(new THREE.TorusGeometry(.42, .075, 24, 80), gold); g.add(band);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.12, .07, .12, 6), gold); crown.position.y = .5; g.add(crown);
  // бриллиант: корона + павильон
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.11, .2, .1, 16), glass); top.position.y = .64; g.add(top);
  const pav = new THREE.Mesh(new THREE.ConeGeometry(.2, .22, 16), glass); pav.rotation.x = Math.PI; pav.position.y = .48; g.add(pav);
  g.userData.gem = top; return g;
}
function makeChain() {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.13, .035, 12, 32), gold); l.scale.x = 1.5; l.position.x = (i - 2.5) * .27; l.rotation.x = i % 2 ? Math.PI / 2 : 0; g.add(l); }
  return g;
}
function makeKnife() {
  const g = new THREE.Group();
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.05, 0); s.quadraticCurveTo(1.3, .05, 1.35, .18); s.quadraticCurveTo(.9, .3, 0, .26); s.closePath();
  const b = ext(s, .025, blade, .006); b.position.x = .45; g.add(b);
  const h = new THREE.Mesh(new THREE.BoxGeometry(.62, .2, .1), wood); h.position.set(-.48, -.02, 0); g.add(h);
  [-.65, -.32].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, .12, 12), gold); r.rotation.x = Math.PI / 2; r.position.set(x, -.02, 0); g.add(r); });
  const bol = new THREE.Mesh(new THREE.BoxGeometry(.06, .26, .12), gold); bol.position.x = -.15; g.add(bol);
  return g;
}
function makeBattery() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .1, 48), steel); c.rotation.x = Math.PI / 2; g.add(c);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .02, 48), blade); t.rotation.x = Math.PI / 2; t.position.z = .055; g.add(t);
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(.16, .035, .01), gold), p2 = p1.clone(); p2.rotation.z = Math.PI / 2;
  [p1, p2].forEach(p => { p.position.z = .068; g.add(p); });
  return g;
}
const ORBIT = [makeRing(), makeKey(), makeGlasses(), makeChain(), makeKnife(), makeBattery()].map((o, i, arr) => {
  scene.add(o);
  return { o, a0: i / arr.length * Math.PI * 2, spin: new THREE.Vector3(.3 + Math.random() * .4, .5 + Math.random() * .5, .1), ph: Math.random() * 6 };
});
const RING = ORBIT[0].o;

/* ---------- искры лазера ---------- */
const SP = 220, spGeo = new THREE.BufferGeometry(), spPos = new Float32Array(SP * 3), spVel = new Float32Array(SP * 3), spLife = new Float32Array(SP), spCol = new Float32Array(SP * 3);
spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3)); spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 3));
const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ size: .09, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: null, sizeAttenuation: true }));
scene.add(sparks);
let spHead = 0;
function burst(p, n) {
  for (let k = 0; k < n; k++) {
    const i = spHead; spHead = (spHead + 1) % SP;
    spPos[i * 3] = p.x; spPos[i * 3 + 1] = p.y; spPos[i * 3 + 2] = p.z;
    const a = Math.random() * Math.PI * 2, e = Math.random() * 1.2 - .2, v = 2 + Math.random() * 4;
    spVel[i * 3] = Math.cos(a) * Math.cos(e) * v; spVel[i * 3 + 1] = Math.sin(e) * v + 1.5; spVel[i * 3 + 2] = Math.sin(a) * Math.cos(e) * v;
    spLife[i] = .5 + Math.random() * .7;
  }
}
const beamMat = new THREE.MeshBasicMaterial({ color: 0xff3a22, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
const beamCore = new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
const beam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 10, 1, true), beamMat);
const core = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 6, 1, true), beamCore);
scene.add(beam, core);
const flashL = new THREE.PointLight(0xff6a2a, 0, 6, 2); scene.add(flashL);
let zapT = -1, nextZap = 3.2;
const tmpV = new THREE.Vector3(), beamFrom = new THREE.Vector3();

/* ---------- свет ---------- */
const key = new THREE.DirectionalLight(0xfff1d6, 3.2); key.position.set(4, 6, 8); scene.add(key);
const rim = new THREE.PointLight(0xffb35a, 30, 20, 2); rim.position.set(-5, 3, 3); scene.add(rim);
const low = new THREE.PointLight(0xff7a2a, 14, 14, 2); low.position.set(3, -4, 2.5); scene.add(low);
scene.add(new THREE.AmbientLight(0x3a2814, .9));
const front = new THREE.PointLight(0xfff4e0, 8, 18, 2); front.position.set(0, 1, 9); scene.add(front);

/* ---------- сияние за механизмом: мягкий ореол и лучи ---------- */
function haloTex() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d'); g.translate(512, 512);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 28; i++) {
    g.save(); g.rotate(i / 28 * Math.PI * 2 + (i % 2) * .05);
    const len = i % 2 ? 380 : 500, w = i % 2 ? .035 : .055;
    const gr = g.createLinearGradient(0, 0, 0, -len);
    gr.addColorStop(0, 'rgba(255,214,140,.55)'); gr.addColorStop(.5, 'rgba(255,190,100,.16)'); gr.addColorStop(1, 'rgba(255,190,100,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.tan(w) * len, -len); g.lineTo(-Math.tan(w) * len, -len); g.closePath(); g.fill();
    g.restore();
  }
  const r = g.createRadialGradient(0, 0, 0, 0, 0, 512);
  r.addColorStop(0, 'rgba(255,226,160,.95)'); r.addColorStop(.28, 'rgba(255,190,95,.55)'); r.addColorStop(.6, 'rgba(220,140,50,.16)'); r.addColorStop(1, 'rgba(200,120,40,0)');
  g.fillStyle = r; g.fillRect(-512, -512, 1024, 1024);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const haloMat = new THREE.MeshBasicMaterial({ map: haloTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), haloMat); halo.renderOrder = -1; scene.add(halo);

/* ---------- искры-пылинки золота ---------- */
const N = mobile() ? 160 : 360;
const pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3), ps = new Float32Array(N);
for (let i = 0; i < N; i++) { pp[i * 3] = (Math.random() - .5) * 14; pp[i * 3 + 1] = (Math.random() - .5) * 10; pp[i * 3 + 2] = (Math.random() - .5) * 6; ps[i] = Math.random(); }
pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,230,170,1)'); r.addColorStop(.3, 'rgba(255,200,110,.5)'); r.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: .1, map: dot, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending }));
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
  const baseX = m ? 0 : 3.25, baseY = m ? 2.0 : .05;
  mech.position.set(baseX + prog * (m ? 0 : .6), baseY + prog * (m ? .6 : .3), 0);
  mech.rotation.set(
    -.38 - prog * .5 + pointer.y * .25,
    (m ? 0 : -.42) - prog * .35 + pointer.x * .35 + (1 - ie) * .8,
    (1 - ie) * -.6 + (reduce ? 0 : Math.sin(t * .2) * .03)
  );
  const sc = m ? .47 : .6; mech.scale.setScalar(sc * (.85 + ie * .15));
  halo.position.set(mech.position.x, mech.position.y, -3);
  halo.scale.setScalar((m ? 7.2 : 9.5) * (.7 + ie * .3) * (1 + (reduce ? 0 : Math.sin(t * .9) * .04)));
  halo.rotation.z = reduce ? 0 : t * .05;
  haloMat.opacity = ie * (.85 + (reduce ? 0 : Math.sin(t * 1.3) * .1)) * (1 - prog * .6);
  camera.position.set(0, 0, 13 + prog * 1.5);
  camera.lookAt(0, 0, 0);

  rim.intensity = 30 + Math.sin(t * .7) * 6;
  dust.rotation.y = t * .02; dust.position.y = Math.sin(t * .3) * .2;

  // предметы на орбите
  const R = (m ? 2.15 : 3.0) * (1 + prog * 1.4) * (.6 + ie * .4);
  const cx = mech.position.x, cy = mech.position.y;
  ORBIT.forEach((O, i) => {
    const a = O.a0 + (reduce ? 0 : t * .16) + prog * 1.2;
    const x = cx + Math.cos(a) * R, z = Math.sin(a) * R * .55, y = cy + Math.sin(a * 1 + .6) * (m ? .55 : .9) + Math.sin(t * 1.1 + O.ph) * .12;
    O.o.position.set(x, y, z + 2.2);
    if (!reduce) { O.o.rotation.x = Math.sin(t * .4 + O.ph) * .5 + O.spin.x * t * .25; O.o.rotation.y += O.spin.y * dt; O.o.rotation.z = Math.sin(t * .3 + O.ph) * .3; }
    O.o.scale.setScalar((m ? .78 : 1.05) * ie * (1 - prog * .35));
  });
  // лазер бьёт в бриллиант
  if (!reduce && t > nextZap) { zapT = 0; nextZap = t + 3.6 + Math.random() * 1.5; }
  if (zapT >= 0) {
    zapT += dt;
    RING.userData.gem.getWorldPosition(tmpV);
    beamFrom.set(tmpV.x + 1.2, tmpV.y + 6, tmpV.z + 1);
    const len = beamFrom.distanceTo(tmpV);
    [beam, core].forEach(b => { b.position.copy(beamFrom).lerp(tmpV, .5); b.scale.set(1, len, 1); b.lookAt(tmpV); b.rotateX(Math.PI / 2); });
    const f = zapT < .6 ? 1 : Math.max(0, 1 - (zapT - .6) / .3);
    const flick = .75 + Math.random() * .25;
    beamMat.opacity = f * .55 * flick; beamCore.opacity = f * flick;
    flashL.position.copy(tmpV); flashL.intensity = f * 40 * flick;
    if (zapT < .6) burst(tmpV, 6);
    if (zapT > .9) { zapT = -1; beamMat.opacity = beamCore.opacity = 0; flashL.intensity = 0; }
  }
  for (let i = 0; i < SP; i++) {
    if (spLife[i] <= 0) { spCol[i * 3] = spCol[i * 3 + 1] = spCol[i * 3 + 2] = 0; continue; }
    spLife[i] -= dt;
    spVel[i * 3 + 1] -= 9 * dt;
    spPos[i * 3] += spVel[i * 3] * dt; spPos[i * 3 + 1] += spVel[i * 3 + 1] * dt; spPos[i * 3 + 2] += spVel[i * 3 + 2] * dt;
    const l = Math.max(0, spLife[i]);
    spCol[i * 3] = 1.6 * l; spCol[i * 3 + 1] = (.8 + .4 * Math.random()) * l; spCol[i * 3 + 2] = .35 * l;
  }
  spGeo.attributes.position.needsUpdate = true; spGeo.attributes.color.needsUpdate = true;

  renderer.render(scene, camera);
}
frame();
document.documentElement.classList.add('gl-on');
