import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* МАЭСТРО — 3D-витрина услуг.
   Выбираете услугу — на бархатной подставке появляется реалистичная вещь:
   очки, часы, кольцо с бриллиантом, цепочка, ключ, нож, автоключ, лазер.
   Вещь можно крутить пальцем или мышкой. */

const canvas = document.getElementById('sc');
const stage = canvas.parentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { stage.classList.add('no-gl'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.02).texture;
scene.environmentIntensity = 1;
const camera = new THREE.PerspectiveCamera(30, 1, .1, 50);
camera.position.set(0, .9, 7.6);
camera.lookAt(0, .05, 0);

/* ---------- свет студии ---------- */
const key = new THREE.DirectionalLight(0xfff0d8, 2.6); key.position.set(3, 5, 4); scene.add(key);
const rimL = new THREE.PointLight(0xffc888, 22, 12, 2); rimL.position.set(-3.5, 2, -1.5); scene.add(rimL);
const fillL = new THREE.PointLight(0x9fb8ff, 6, 10, 2); fillL.position.set(3, -1, 3); scene.add(fillL);
scene.add(new THREE.AmbientLight(0x2a1c10, .5));

/* ---------- материалы ---------- */
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe8b860, metalness: 1, roughness: .16, clearcoat: .7, clearcoatRoughness: .08 });
const roseGold = new THREE.MeshPhysicalMaterial({ color: 0xe3a07a, metalness: 1, roughness: .18, clearcoat: .6 });
const silver = new THREE.MeshPhysicalMaterial({ color: 0xe6e9ef, metalness: 1, roughness: .1, clearcoat: 1 });
const steel = new THREE.MeshPhysicalMaterial({ color: 0xc4c9d2, metalness: 1, roughness: .2, clearcoat: .8 });
const blackMetal = new THREE.MeshPhysicalMaterial({ color: 0x15161a, metalness: .8, roughness: .3, clearcoat: 1 });
const diamond = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: 1.2, ior: 2.42, dispersion: 5, clearcoat: 1, envMapIntensity: 3, flatShading: true });
const sapph = new THREE.MeshPhysicalMaterial({ color: 0x2140c8, metalness: 0, roughness: 0, transmission: .7, thickness: .8, ior: 1.77, clearcoat: 1, envMapIntensity: 2.5, flatShading: true });
const pearl = new THREE.MeshPhysicalMaterial({ color: 0xf4ece0, roughness: .22, metalness: 0, sheen: 1, sheenColor: 0xffe6f0, iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1, clearcoatRoughness: .1 });
const lens = new THREE.MeshPhysicalMaterial({ color: 0x2a1a0c, metalness: .25, roughness: .02, transparent: true, opacity: .78, iridescence: .7, iridescenceIOR: 1.9, iridescenceThicknessRange: [250, 650], clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 2.2, side: THREE.DoubleSide });
const crystal = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .1, ior: 1.77, clearcoat: 1, envMapIntensity: 2 });
const leather = new THREE.MeshPhysicalMaterial({ color: 0x24100a, roughness: .55, clearcoat: .35, clearcoatRoughness: .4, sheen: .4, sheenColor: 0x8a4a2a });
const walnut = new THREE.MeshPhysicalMaterial({ color: 0x5a3018, roughness: .35, clearcoat: .9, clearcoatRoughness: .15 });
const ruby = new THREE.MeshPhysicalMaterial({ color: 0xa4061c, roughness: .05, transmission: .5, thickness: .3, ior: 1.76, clearcoat: 1 });
const plasticBlack = new THREE.MeshPhysicalMaterial({ color: 0x0d0d10, roughness: .35, clearcoat: .8, clearcoatRoughness: .2 });
const rubber = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1e, roughness: .7 });

/* ---------- текстуры ---------- */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const dialTex = canvasTex(1024, 1024, (g, w) => {
  const c = w / 2; g.translate(c, c);
  const bg = g.createRadialGradient(0, 0, 0, 0, 0, c); bg.addColorStop(0, '#20160d'); bg.addColorStop(1, '#0b0806'); g.fillStyle = bg; g.beginPath(); g.arc(0, 0, c, 0, 7); g.fill();
  // гильоше
  g.strokeStyle = 'rgba(230,180,100,.10)'; g.lineWidth = 1.2;
  for (let r = 40; r < 400; r += 7) { g.beginPath(); for (let a = 0; a <= 360; a++) { const t = a * Math.PI / 180, rr = r + Math.sin(t * 24) * 3; g.lineTo(Math.cos(t) * rr, Math.sin(t) * rr); } g.stroke(); }
  g.fillStyle = '#f0c879'; g.strokeStyle = '#f0c879';
  for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * Math.PI / 30); g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(0, -470); g.lineTo(0, i % 5 ? -448 : -420); g.stroke(); g.restore(); }
  g.font = '500 76px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = i * Math.PI / 6 - Math.PI / 2; g.fillText(t, Math.cos(a) * 355, Math.sin(a) * 355); });
  g.font = '600 46px "Cormorant Garamond", Georgia, serif'; g.fillText('МАЭСТРО', 0, -150);
  g.font = '400 22px Manrope, sans-serif'; g.fillStyle = 'rgba(240,200,121,.7)'; g.fillText('ALMATY · 30 ЛЕТ', 0, 160);
});
const damascus = canvasTex(1024, 256, (g, w, h) => {
  g.fillStyle = '#b9bec8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${40 + Math.random() * 60},${45 + Math.random() * 60},${55 + Math.random() * 60},.45)`; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); const y0 = Math.random() * h; for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin(x * .012 + i) * 22 + Math.sin(x * .05 + i * 2) * 6); g.stroke(); }
});
const bladeMat = new THREE.MeshPhysicalMaterial({ map: damascus, color: 0xffffff, metalness: 1, roughness: .18, clearcoat: 1 });
const velvet = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#3a0712'; g.fillRect(0, 0, w, h); const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (Math.random() - .5) * 26; d.data[i] += n; d.data[i + 1] += n * .3; d.data[i + 2] += n * .4; } g.putImageData(d, 0, 0); });

/* ---------- подставка ---------- */
const pedestal = new THREE.Group(); scene.add(pedestal);
{ // минималистичная подставка: чёрный лак и тонкая золотая линия, как в ювелирном бутике
  const lacquer = new THREE.MeshPhysicalMaterial({ color: 0x050403, metalness: .2, roughness: .08, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.4 });
  const disc = lathe([[0, -.06], [1.3, -.06], [1.34, -.02], [1.34, .02], [1.3, .06], [0, .06]], lacquer, 128); disc.position.y = -.98; pedestal.add(disc);
  const line = new THREE.Mesh(new THREE.TorusGeometry(1.335, .008, 8, 160), gold); line.rotation.x = Math.PI / 2; line.position.y = -.95; pedestal.add(line);
  const step = lathe([[0, -.05], [1.55, -.05], [1.58, 0], [1.55, .05], [0, .05]], lacquer, 128); step.position.y = -1.09; pedestal.add(step);
}
// мягкая тень
const shadowTex = canvasTex(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(0,0,0,.65)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.918; scene.add(shadow);

/* ---------- вспомогательное ---------- */
function lathe(pts, mat, seg = 96) { return new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat); }
const tube = (pts, r, mat, closed = false, seg = 200) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed, 'catmullrom', .5), seg, r, 14, closed), mat);
function brilliant(r, mat) { // огранка «бриллиант»: корона + павильон, 16 граней
  const g = new THREE.Group();
  const crown = lathe([[0, .0], [r, 0], [r * .55, r * .38], [0, r * .4]], mat, 16);
  const pav = lathe([[0, -r * .95], [r, 0], [0, 0]], mat, 16);
  g.add(crown, pav); return g;
}

/* ---------- модели ---------- */
const MODELS = {
  glasses() {
    const g = new THREE.Group();
    const lensShape = (sx) => { // форма «авиатор»
      const pts = []; for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; const x = Math.cos(t) * .62, y = Math.sin(t) * (Math.sin(t) < 0 ? .52 : .42) - (Math.cos(t) * sx > .3 ? .08 * Math.max(0, -Math.sin(t)) : 0); pts.push([x, y]); } return pts; };
    [-1, 1].forEach(side => {
      const pts = lensShape(side);
      const rim = tube(pts.map(([x, y]) => [x + side * .72, y, 0]), .028, gold, true, 160); g.add(rim);
      const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
      const l = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelThickness: .01, bevelSize: .005, bevelSegments: 2, curveSegments: 48 }), lens);
      l.position.set(side * .72, 0, -.01); g.add(l);
      // заушник с изгибом
      const temple = tube([[side * 1.33, .2, -.02], [side * 1.42, .22, -.3], [side * 1.44, .2, -1.2], [side * 1.42, .08, -1.55], [side * 1.36, -.12, -1.7]], .022, gold, false, 80); g.add(temple);
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .14, 20), gold); hinge.position.set(side * 1.34, .2, -.03); g.add(hinge);
      const tip = tube([[side * 1.44, .19, -1.0], [side * 1.43, .1, -1.5], [side * 1.36, -.12, -1.7]], .034, plasticBlack, false, 40); g.add(tip);
      // носоупор
      const pad = new THREE.Mesh(new THREE.SphereGeometry(.07, 24, 16), crystal); pad.scale.set(.6, 1, .4); pad.position.set(side * .2, -.18, .06); g.add(pad);
      const arm = tube([[side * .14, .05, 0], [side * .16, -.08, .05], [side * .2, -.16, .06]], .012, gold, false, 20); g.add(arm);
    });
    g.add(tube([[-.12, .34, 0], [0, .38, .02], [.12, .34, 0]], .025, gold, false, 30)); // двойной мост
    g.add(tube([[-.66, .44, 0], [0, .5, .02], [.66, .44, 0]], .02, gold, false, 60));
    g.scale.setScalar(.95); g.rotation.x = .12; g.position.y = .15;
    return g;
  },
  watch() {
    const g = new THREE.Group();
    const caseM = lathe([[0, -.16], [.95, -.16], [1.02, -.1], [1.04, .02], [1.0, .1], [.94, .14], [.9, .14]], gold, 128);
    caseM.rotation.x = Math.PI / 2; g.add(caseM);
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(.92, .05, 24, 128), gold); bezel.position.z = .14; g.add(bezel);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(.88, 96), new THREE.MeshPhysicalMaterial({ map: dialTex, roughness: .35, metalness: .3, clearcoat: .5 }));
    dial.position.z = .1; g.add(dial);
    // стрелки
    const hand = (len, w, mat) => { const s = new THREE.Shape(); s.moveTo(-w, -.1); s.lineTo(w, -.1); s.lineTo(w * .4, len * .85); s.lineTo(0, len); s.lineTo(-w * .4, len * .85); s.closePath(); return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: false }), mat); };
    const hH = hand(.45, .035, gold), hM = hand(.7, .025, gold), hS = hand(.78, .008, new THREE.MeshPhysicalMaterial({ color: 0x2c4fb8, metalness: .9, roughness: .2 }));
    hH.position.z = .11; hM.position.z = .125; hS.position.z = .14; g.add(hH, hM, hS);
    const capM = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .04, 24), gold); capM.rotation.x = Math.PI / 2; capM.position.z = .15; g.add(capM);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(1.6, 64, 16, 0, Math.PI * 2, 0, .58), crystal); gl.rotation.x = Math.PI / 2; gl.position.z = -1.34; g.add(gl);
    // заводная головка
    const crown = lathe([[0, 0], [.09, 0], [.1, .03], [.1, .12], [.08, .14], [0, .14]], gold, 24); crown.rotation.z = -Math.PI / 2; crown.position.x = 1.02; g.add(crown);
    // ремешок
    [1, -1].forEach(d => {
      const lugs = [-.32, .32].map(x => { const l = new THREE.Mesh(new THREE.BoxGeometry(.1, .3, .14), gold); l.position.set(x, d * 1.05, -.02); return l; }); g.add(...lugs);
      const strapShape = new THREE.Shape(); strapShape.moveTo(-.3, 0); strapShape.lineTo(.3, 0); strapShape.lineTo(.27, .85); strapShape.lineTo(-.27, .85); strapShape.closePath();
      const st = new THREE.Mesh(new THREE.ExtrudeGeometry(strapShape, { depth: .07, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 3 }), leather);
      st.rotation.x = d > 0 ? -.95 : Math.PI + .95; st.position.set(0, d * 1.12, -.08); g.add(st);
    });
    g.userData.tick = () => { const n = new Date(Date.now() + new Date().getTimezoneOffset() * 6e4 + 5 * 36e5); const s = n.getSeconds() + n.getMilliseconds() / 1e3, m = n.getMinutes() + s / 60, h = n.getHours() % 12 + m / 60; hS.rotation.z = -s / 60 * Math.PI * 2; hM.rotation.z = -m / 60 * Math.PI * 2; hH.rotation.z = -h / 12 * Math.PI * 2; };
    g.rotation.x = -.15; g.scale.setScalar(.95); g.position.y = .2;
    return g;
  },
  ring() {
    const g = new THREE.Group();
    const band = lathe([[.62, -.12], [.7, -.14], [.76, -.1], [.79, 0], [.76, .1], [.7, .14], [.62, .12], [.6, 0], [.62, -.12]], gold, 128);
    band.rotation.x = Math.PI / 2; g.add(band);
    const setting = new THREE.Group(); setting.position.y = .78; g.add(setting);
    const basket = lathe([[0, -.1], [.12, -.1], [.2, .08], [.22, .12], [0, .12]], gold, 32); setting.add(basket);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const p = tube([[Math.cos(a) * .14, -.05, Math.sin(a) * .14], [Math.cos(a) * .25, .18, Math.sin(a) * .25], [Math.cos(a) * .27, .27, Math.sin(a) * .27], [Math.cos(a) * .22, .32, Math.sin(a) * .22]], .022, gold, false, 20); setting.add(p); }
    const d = brilliant(.32, diamond); d.position.y = .27; setting.add(d);
    // дорожка камней
    for (let k = -3; k <= 3; k++) { if (!k) continue; const a = Math.PI / 2 + k * .17; const s = brilliant(.05, diamond); s.position.set(Math.cos(a) * .79, Math.sin(a) * .79 - .03, 0); s.rotation.z = a - Math.PI / 2; s.rotation.x = 0; g.add(s); }
    g.rotation.x = .25; g.position.y = .05; g.scale.setScalar(1.25);
    return g;
  },
  laser() {
    const g = new THREE.Group();
    const r = MODELS.ring(); r.scale.setScalar(.95); r.position.y = -.12; g.add(r);
    const head = new THREE.Group();
    const body = lathe([[0, 0], [.16, 0], [.16, .9], [.22, 1.0], [.22, 1.5], [0, 1.5]], blackMetal, 48); head.add(body);
    const nozzle = lathe([[0, -.25], [.03, -.25], [.13, 0], [0, 0]], gold, 32); head.add(nozzle);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(.2, .015, 10, 48), gold); stripe.rotation.x = Math.PI / 2; stripe.position.y = 1.05; head.add(stripe);
    head.position.set(.15, 1.55, .2); head.rotation.z = .15; g.add(head);
    const beamM = new THREE.MeshBasicMaterial({ color: 0xff3a22, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 1, 8, 1, true), beamM); g.add(beam);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); g.add(glow);
    const pl = new THREE.PointLight(0xff7a30, 0, 4, 2); g.add(pl);
    const from = new THREE.Vector3(.08, 1.32, .2), to = new THREE.Vector3(0, .82, 0);
    beam.position.copy(from).lerp(to, .5); beam.scale.y = from.distanceTo(to); beam.lookAt(to); beam.rotateX(Math.PI / 2); glow.position.copy(to); pl.position.copy(to);
    g.userData.tick = (t, burstAt) => { const on = (t % 1.6) < .5; const f = on ? .6 + Math.random() * .4 : 0; beamM.opacity = f; glow.scale.setScalar(on ? .6 + Math.random() * .8 : .01); pl.intensity = f * 20; if (on && Math.random() < .5) burstAt(g.localToWorld(to.clone()), 4); };
    return g;
  },
  chain() {
    const g = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([[-1.4, .6, 0], [-.9, -.2, .2], [0, -.55, .3], [.9, -.2, .2], [1.4, .6, 0]].map(p => new THREE.Vector3(...p)));
    const N = 34, link = new THREE.TorusGeometry(.09, .028, 12, 28);
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1), p = curve.getPointAt(t), tg = curve.getTangentAt(t);
      const m = new THREE.Mesh(link, gold); m.scale.x = 1.55; m.position.copy(p);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tg); m.rotateX(i % 2 ? Math.PI / 2 : 0); g.add(m);
    }
    // кулон
    const bail = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 12, 24), gold); bail.position.set(0, -.68, .3); g.add(bail);
    const pend = new THREE.Group(); pend.position.set(0, -1.05, .3); g.add(pend);
    const frame = new THREE.Mesh(new THREE.TorusGeometry(.26, .045, 16, 64), gold); frame.scale.y = 1.25; pend.add(frame);
    const st = brilliant(.2, sapph); st.rotation.x = Math.PI / 2; st.scale.y = 1.2; pend.add(st);
    g.position.y = .55; return g;
  },
  key() {
    const g = new THREE.Group();
    // фигурное кольцо-бородка
    const bow = new THREE.Mesh(new THREE.TorusKnotGeometry(.32, .045, 220, 16, 3, 5), gold); bow.position.x = -1.0; g.add(bow);
    const bowRing = new THREE.Mesh(new THREE.TorusGeometry(.46, .05, 16, 64), gold); bowRing.position.x = -1.0; g.add(bowRing);
    const collar = lathe([[0, -.1], [.1, -.1], [.12, 0], [.1, .1], [0, .1]], gold, 32); collar.rotation.z = Math.PI / 2; collar.position.x = -.45; g.add(collar);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, 1.6, 32), gold); shaft.rotation.z = Math.PI / 2; shaft.position.x = .4; g.add(shaft);
    const s = new THREE.Shape(); s.moveTo(0, 0); [[.08, 0], [.08, -.18], [.18, -.18], [.18, -.08], [.28, -.08], [.28, -.26], [.4, -.26], [.4, -.12], [.48, -.12], [.48, 0]].forEach(p => s.lineTo(...p)); s.lineTo(.48, .08); s.lineTo(0, .08); s.closePath();
    const bit = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .08, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 3 }), gold); bit.position.set(.62, -.08, -.04); g.add(bit);
    const gem = brilliant(.1, ruby); gem.rotation.z = Math.PI / 2; gem.position.set(-1.0, 0, 0); g.add(gem);
    g.rotation.z = .25; g.scale.setScalar(1.05); g.position.y = .15;
    return g;
  },
  knife() {
    const g = new THREE.Group();
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.9, 0); s.quadraticCurveTo(2.35, .1, 2.45, .42); s.quadraticCurveTo(1.6, .58, 0, .52); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, curveSegments: 40 });
    { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2.45, p.getY(i) / .6); }
    const blade = new THREE.Mesh(geo, bladeMat); blade.position.set(-.55, -.26, -.01); g.add(blade);
    const bolster = lathe([[0, -.03], [.16, -.03], [.18, 0], [.16, .03], [0, .03]], gold, 32); bolster.scale.set(1, 1, .55); bolster.rotation.z = Math.PI / 2; bolster.position.set(-.58, 0, 0); g.add(bolster);
    const hs = new THREE.Shape(); hs.moveTo(0, -.15); hs.quadraticCurveTo(.6, -.2, 1.15, -.16); hs.quadraticCurveTo(1.25, 0, 1.15, .16); hs.quadraticCurveTo(.6, .2, 0, .15); hs.closePath();
    const handle = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: .14, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 6, curveSegments: 30 }), walnut);
    handle.position.set(-1.78, 0, -.07); g.add(handle);
    [-1.6, -1.1, -.8].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .26, 16), gold); r.rotation.x = Math.PI / 2; r.position.set(x, 0, 0); g.add(r); });
    g.rotation.set(.35, -.25, .12); g.position.y = .15; g.scale.setScalar(.78);
    return g;
  },
  fob() {
    const g = new THREE.Group();
    const bs = new THREE.Shape(); const w = .55, h = .95, r = .3;
    bs.moveTo(-w + r, -h); bs.lineTo(w - r, -h); bs.quadraticCurveTo(w, -h, w, -h + r); bs.lineTo(w, h - r); bs.quadraticCurveTo(w, h, w - r, h); bs.lineTo(-w + r, h); bs.quadraticCurveTo(-w, h, -w, h - r); bs.lineTo(-w, -h + r); bs.quadraticCurveTo(-w, -h, -w + r, -h);
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: .22, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 8, curveSegments: 24 }), plasticBlack); body.position.z = -.11; g.add(body);
    const trim = tube([[-.62, -.6, .05], [-.62, .6, .05]], .03, gold, false, 4); g.add(trim); const trim2 = trim.clone(); trim2.position.x = 1.24; g.add(trim2);
    [.45, .05, -.35].forEach((y, i) => { const b = lathe([[0, 0], [.17, 0], [.19, .02], [.17, .05], [0, .06]], rubber, 32); b.rotation.x = Math.PI / 2; b.position.set(0, y, .2); g.add(b); const ic = new THREE.Mesh(new THREE.TorusGeometry(.07, .012, 8, 24, i === 2 ? Math.PI * 1.5 : Math.PI * 2), gold); ic.position.set(0, y, .27); g.add(ic); });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .04, 12, 32), gold); ring.position.set(0, 1.12, 0); g.add(ring);
    // батарейка выезжает
    const bat = new THREE.Group();
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .07, 64), silver); cell.rotation.x = Math.PI / 2; bat.add(cell);
    const plus = new THREE.Mesh(new THREE.BoxGeometry(.14, .03, .01), gold), plus2 = plus.clone(); plus2.rotation.z = Math.PI / 2; plus.position.z = plus2.position.z = .04; bat.add(plus, plus2);
    bat.position.set(.95, -.6, .3); bat.rotation.y = -.4; g.add(bat);
    g.userData.tick = t => { bat.position.y = -.6 + Math.sin(t * 1.4) * .08; bat.rotation.z = t * .8; };
    g.rotation.set(.1, .35, .05); g.position.set(-.2, .2, 0);
    return g;
  },
  bijou() {
    const g = new THREE.Group();
    [-.55, .55].forEach((x, k) => {
      const e = new THREE.Group(); e.position.set(x, .2, 0);
      const hook = tube([[0, 1.0, 0], [.12, 1.1, 0], [.18, .95, 0], [.05, .7, 0], [0, .62, 0]], .018, gold, false, 40); e.add(hook);
      const top = brilliant(.12, k ? sapph : diamond); top.rotation.x = Math.PI / 2; top.position.y = .52; e.add(top);
      const ringT = new THREE.Mesh(new THREE.TorusGeometry(.13, .025, 12, 32), gold); ringT.position.y = .52; e.add(ringT);
      const chain = tube([[0, .4, 0], [0, .1, 0]], .012, gold, false, 4); e.add(chain);
      const p = new THREE.Mesh(new THREE.SphereGeometry(.26, 48, 32), pearl); p.position.y = -.15; e.add(p);
      const cap = lathe([[0, .1], [.08, .1], [.12, .02], [0, .02]], gold, 24); cap.position.y = .05; e.add(cap);
      g.add(e);
    });
    g.userData.tick = t => { g.children.forEach((e, i) => { e.rotation.z = Math.sin(t * 1.6 + i) * .08; }); };
    return g;
  },
};

/* ---------- искры ---------- */
const SP = 160, spGeo = new THREE.BufferGeometry(), spPos = new Float32Array(SP * 3), spVel = new Float32Array(SP * 3), spLife = new Float32Array(SP), spCol = new Float32Array(SP * 3);
spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3)); spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 3));
scene.add(new THREE.Points(spGeo, new THREE.PointsMaterial({ size: .05, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
let spHead = 0;
function burst(p, n, gold = false) { for (let k = 0; k < n; k++) { const i = spHead; spHead = (spHead + 1) % SP; spPos.set([p.x, p.y, p.z], i * 3); const a = Math.random() * 6.28, v = gold ? 1 + Math.random() * 2.5 : 1.5 + Math.random() * 3; spVel.set([Math.cos(a) * v, Math.random() * v + (gold ? .5 : 1), Math.sin(a) * v], i * 3); spLife[i] = .4 + Math.random() * .6; } }

/* ---------- управление ---------- */
const holder = new THREE.Group(); scene.add(holder);
const cache = {};
let cur = null, curName = '', prev = null, trans = 1, prevT = 1;
const rot = { y: 0, x: 0, vy: .35, dragging: false, lx: 0, ly: 0, tx: 0 };
function show(name) {
  if (name === curName) return;
  curName = name;
  if (prev) { holder.remove(prev); prev.position.y = prev.userData.y0; prev.scale.setScalar(prev.userData.base); prev = null; } // быстрый повторный клик
  if (cur) { prev = cur; prevT = 0; }
  if (!cache[name]) { const m = MODELS[name](); m.userData.base = m.scale.x; m.userData.y0 = m.position.y; cache[name] = m; }
  cur = cache[name]; cur.position.y = cur.userData.y0; holder.add(cur);
  trans = 0; rot.y = -1.6; rot.vy = 3.2;
  burst(new THREE.Vector3(world.position.x, .2, 0), 60, true);
}
canvas.addEventListener('pointerdown', e => { rot.dragging = true; rot.lx = e.clientX; rot.ly = e.clientY; canvas.setPointerCapture(e.pointerId); stage.classList.add('touched'); });
canvas.addEventListener('pointermove', e => { if (!rot.dragging) return; const dx = e.clientX - rot.lx, dy = e.clientY - rot.ly; rot.lx = e.clientX; rot.ly = e.clientY; rot.vy = dx * .01 / (1 / 60) * .016; rot.y += dx * .012; rot.x = Math.max(-.5, Math.min(.6, rot.x + dy * .006)); });
const up = () => { rot.dragging = false; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

const world = new THREE.Group(); scene.add(world); world.add(pedestal, shadow, holder);
function resize() { const r = canvas.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.fov = r.width / r.height < .9 ? 36 : 30; camera.updateProjectionMatrix(); world.position.x = camera.aspect > 1.2 ? 1.3 : 0; const nar = camera.aspect < 1.2; camera.position.set(0, nar ? 1 : .95, nar ? 8.4 : 8.6); camera.lookAt(world.position.x * .3, nar ? .05 : .1, 0); }
resize(); addEventListener('resize', resize);

let visible = false;
new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { rootMargin: '100px' }).observe(stage);

const clock = new THREE.Clock();
const ease = t => 1 - Math.pow(1 - t, 4);
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 30), t = clock.elapsedTime;
  if (!visible) return;
  // смена предмета: старый уходит вверх и тает, новый опускается на подставку
  if (prev) { prevT = Math.min(1, prevT + dt * 3); const s = prev.userData.base * (1 - ease(prevT)); prev.scale.setScalar(Math.max(.001, s)); prev.position.y += dt * 2; if (prevT >= 1) { holder.remove(prev); prev.position.y = prev.userData.y0; prev.scale.setScalar(prev.userData.base); prev = null; } }
  if (cur) {
    trans = Math.min(1, trans + dt * 1.6); const e = ease(trans);
    cur.scale.setScalar(cur.userData.base * (.4 + .6 * e));
    cur.position.y = cur.userData.y0 + (1 - e) * 1.2 + (reduce ? 0 : Math.sin(t * 1.2) * .04);
    if (cur.userData.tick) cur.userData.tick(t, burst);
  }
  if (!rot.dragging) { rot.vy += ((reduce ? 0 : .35) - rot.vy) * Math.min(1, dt * 1.5); rot.y += rot.vy * dt; rot.x += (0 - rot.x) * dt * 1.2; }
  holder.rotation.y = rot.y; holder.rotation.x = rot.x;
  pedestal.rotation.y = rot.y * .3;
  rimL.position.x = Math.sin(t * .4) * 3.5;
  for (let i = 0; i < SP; i++) {
    if (spLife[i] <= 0) { spCol[i * 3] = spCol[i * 3 + 1] = spCol[i * 3 + 2] = 0; continue; }
    spLife[i] -= dt; spVel[i * 3 + 1] -= 6 * dt;
    spPos[i * 3] += spVel[i * 3] * dt; spPos[i * 3 + 1] += spVel[i * 3 + 1] * dt; spPos[i * 3 + 2] += spVel[i * 3 + 2] * dt;
    const l = Math.max(0, spLife[i]); spCol[i * 3] = 1.5 * l; spCol[i * 3 + 1] = 1.05 * l; spCol[i * 3 + 2] = .45 * l;
  }
  spGeo.attributes.position.needsUpdate = true; spGeo.attributes.color.needsUpdate = true;
  renderer.render(scene, camera);
}
frame();

/* ---------- связь с кнопками услуг ---------- */
addEventListener('maestro:show', e => show(e.detail));
show(document.querySelector('.svc-btn.on')?.dataset.model || 'glasses');
if (document.fonts) document.fonts.ready.then(() => { dialTex.needsUpdate = true; });
