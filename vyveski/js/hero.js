import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* LINEA — 3D сцена: ночной фасад, объёмные световые буквы.
   Буквы собираются в воздухе (пружинная физика), включаются с мерцанием и искрами,
   при скролле камера облетает вывеску и раскладывает букву на слои. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth < 820;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-gl');
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.6 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07090d);
scene.fog = new THREE.FogExp2(0x07090d, 0.045);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.18;

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 80);
camera.position.set(0, 0.9, 9);

/* ---------- процедурные текстуры ---------- */
function noiseCanvas(w, h, base, spread, seams) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * spread;
    d[i] += n; d[i + 1] += n; d[i + 2] += n * 1.1;
  }
  g.putImageData(img, 0, 0);
  for (let i = 0; i < 60; i++) { // потёки и пятна
    g.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`;
    const x = Math.random() * w, y = Math.random() * h;
    g.fillRect(x, y, 2 + Math.random() * 6, 30 + Math.random() * 160);
  }
  if (seams) {
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3;
    for (let x = 0; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += h / 2) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1;
    for (let x = 2; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

const wallTex = noiseCanvas(1024, 512, '#262a31', 26, true);
wallTex.repeat.set(4, 2);
const wall = new THREE.Mesh(
  new THREE.PlaneGeometry(36, 14),
  new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92, metalness: 0.05, color: 0x9aa3b2 })
);
wall.position.set(0, 2.2, -0.02);
scene.add(wall);

const groundTex = noiseCanvas(512, 512, '#14161a', 34, false);
groundTex.repeat.set(10, 6);
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(60, 30),
  new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.38, metalness: 0.35, color: 0x8b93a1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.set(0, -2.6, 8);
scene.add(ground);

// карниз над вывеской
const ledge = new THREE.Mesh(
  new THREE.BoxGeometry(14, 0.12, 0.5),
  new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.5, metalness: 0.6 })
);
ledge.position.set(0, 2.25, 0.23);
scene.add(ledge);

/* ---------- буквы ---------- */
const LETTERS = [
  { w: .62, o: [[0,0],[.62,0],[.62,.2],[.2,.2],[.2,1],[0,1]] },
  { w: .2,  o: [[0,0],[.2,0],[.2,1],[0,1]] },
  { w: .76, o: [[0,0],[.2,0],[.2,.62],[.56,0],[.76,0],[.76,1],[.56,1],[.56,.38],[.2,1],[0,1]] },
  { w: .62, o: [[0,0],[.62,0],[.62,.19],[.2,.19],[.2,.41],[.55,.41],[.55,.59],[.2,.59],[.2,.81],[.62,.81],[.62,1],[0,1]] },
  { w: .84, o: [[0,0],[.22,0],[.29,.22],[.55,.22],[.62,0],[.84,0],[.53,1],[.31,1]], h: [[[.35,.4],[.49,.4],[.42,.66]]] },
];
const H = 1.4, GAP = 0.2, DEPTH = 0.24;
const totalW = LETTERS.reduce((s, l) => s + l.w, 0) * H + GAP * (LETTERS.length - 1);

function pointIn(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function edgeDist(poly, x, y) {
  let m = 9;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i];
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
    let t = l ? ((x - ax) * dx + (y - ay) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
    m = Math.min(m, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return m;
}

const signColor = new THREE.Color('#ffe7c2');
const targetColor = signColor.clone();
const sideMat = new THREE.MeshStandardMaterial({ color: 0x1c2027, metalness: 0.85, roughness: 0.3 });
const hidden = new THREE.MeshBasicMaterial({ visible: false });
const backMat = new THREE.MeshStandardMaterial({ color: 0x0e1014, roughness: 0.7, metalness: 0.3, side: THREE.DoubleSide });
const ledGeo = new THREE.SphereGeometry(0.022, 8, 6);

const sign = new THREE.Group();
scene.add(sign);
const letters = [];
let cursor = -totalW / 2;

LETTERS.forEach((L, i) => {
  const shape = new THREE.Shape(L.o.map(([x, y]) => new THREE.Vector2((x - L.w / 2) * H, (y - .5) * H)));
  (L.h || []).forEach(hole => shape.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2((x - L.w / 2) * H, (y - .5) * H)))));

  const pivot = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 4 }),
    [hidden, sideMat]
  );
  pivot.add(body);

  const back = new THREE.Mesh(new THREE.ShapeGeometry(shape), backMat);
  pivot.add(back);

  const faceMat = new THREE.MeshStandardMaterial({
    color: 0x2b2f36, emissive: signColor.clone(), emissiveIntensity: 0, roughness: 0.25, metalness: 0,
    transparent: true, opacity: 0.97, side: THREE.DoubleSide
  });
  const face = new THREE.Mesh(new THREE.ShapeGeometry(shape), faceMat);
  face.position.z = DEPTH + 0.014;
  pivot.add(face);

  // LED-модули внутри буквы
  const pts = [];
  const step = 0.085;
  for (let y = step / 2; y < 1; y += step) for (let x = step / 2; x < L.w; x += step) {
    if (!pointIn(L.o, x, y)) continue;
    if ((L.h || []).some(h => pointIn(h, x, y))) continue;
    if (edgeDist(L.o, x, y) < 0.045) continue;
    pts.push([(x - L.w / 2) * H, (y - .5) * H]);
  }
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: signColor.clone(), emissiveIntensity: 0 });
  const leds = new THREE.InstancedMesh(ledGeo, ledMat, Math.max(1, pts.length));
  const m4 = new THREE.Matrix4();
  pts.forEach((p, k) => { m4.makeTranslation(p[0], p[1], 0.05); leds.setMatrixAt(k, m4); });
  leds.count = pts.length;
  pivot.add(leds);

  const cx = cursor + L.w * H / 2;
  cursor += L.w * H + GAP;
  const target = new THREE.Vector3(cx, 0.7, 0);
  const start = reduce ? target.clone() : new THREE.Vector3(cx + (Math.random() - .5) * 10, 0.7 + 3 + Math.random() * 3, 4 + Math.random() * 4);
  pivot.position.copy(start);
  const rot = reduce ? new THREE.Vector3() : new THREE.Vector3((Math.random() - .5) * 3, (Math.random() - .5) * 4, (Math.random() - .5) * 2);
  pivot.rotation.set(rot.x, rot.y, rot.z);
  sign.add(pivot);

  letters.push({
    pivot, face, faceMat, leds, ledMat, back, target, top: target.y + H / 2,
    v: new THREE.Vector3(), rv: new THREE.Vector3(),
    delay: reduce ? 0 : 0.35 + i * 0.16,
    ignite: reduce ? 0 : 2.3 + i * 0.24,
    power: reduce ? 1 : 0, lit: reduce
  });
});

/* ---------- ореол на стене ---------- */
function glowTexture() {
  const pad = 0.9, sc = 220;
  const w = Math.ceil((totalW + pad * 2) * sc), h = Math.ceil((H + pad * 2) * sc);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  let cur = -totalW / 2;
  const toPx = (x, y) => [(x + totalW / 2 + pad) * sc, (H / 2 + pad - y) * sc];
  // рисуем буквы далеко за холстом, а на холст попадает только размытая тень — мягкий ореол
  const OFF = 20000;
  g.fillStyle = '#fff';
  for (const [blur, a] of [[110, 0.55], [55, 0.45], [22, 0.3]]) {
    g.shadowColor = `rgba(255,255,255,${a})`; g.shadowBlur = blur; g.shadowOffsetX = OFF;
    cur = -totalW / 2;
    LETTERS.forEach(L => {
      const cx = cur + L.w * H / 2; cur += L.w * H + GAP;
      g.beginPath();
      L.o.forEach(([x, y], k) => {
        const [px, py] = toPx(cx + (x - L.w / 2) * H, (y - .5) * H);
        k ? g.lineTo(px - OFF, py) : g.moveTo(px - OFF, py);
      });
      g.closePath(); g.fill();
    });
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { t, w: totalW + pad * 2, h: H + pad * 2 };
}
const gt = glowTexture();
const haloMat = new THREE.MeshBasicMaterial({ map: gt.t, color: signColor.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(gt.w, gt.h), haloMat);
halo.position.set(0, 0.7, 0.005);
sign.add(halo);

// мягкое свечение в воздухе перед вывеской
function radialTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const dot = radialTex();
const bloomMat = new THREE.SpriteMaterial({ map: dot, color: signColor.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const bloom = new THREE.Sprite(bloomMat);
bloom.scale.set(totalW * 1.6, H * 2.6, 1);
bloom.position.set(0, 0.7, 0.6);
sign.add(bloom);

/* ---------- свет ---------- */
scene.add(new THREE.HemisphereLight(0x3a4560, 0x07080a, 0.35));
const moon = new THREE.DirectionalLight(0x8fa6d8, 0.35);
moon.position.set(-6, 8, 6);
scene.add(moon);
const signLight = new THREE.PointLight(signColor.clone(), 0, 14, 1.7);
signLight.position.set(0, 0.6, 1.4);
sign.add(signLight);
const fill = new THREE.PointLight(signColor.clone(), 0, 9, 2);
fill.position.set(0, -1.6, 2.4);
sign.add(fill);

/* ---------- частицы: пыль в свете ---------- */
const DUST = isMobile() ? 220 : 520;
const dGeo = new THREE.BufferGeometry();
const dPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) {
  dPos[i * 3] = (Math.random() - .5) * 12;
  dPos[i * 3 + 1] = -2.4 + Math.random() * 6;
  dPos[i * 3 + 2] = Math.random() * 6;
}
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dustMat = new THREE.PointsMaterial({ size: 0.035, map: dot, color: signColor.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const dust = new THREE.Points(dGeo, dustMat);
sign.add(dust);

/* ---------- искры с гравитацией и отскоком ---------- */
const SPARKS = 260;
const sGeo = new THREE.BufferGeometry();
const sPos = new Float32Array(SPARKS * 3), sCol = new Float32Array(SPARKS * 3);
const sVel = new Float32Array(SPARKS * 3), sLife = new Float32Array(SPARKS);
sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
const sparks = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: 0.06, map: dot, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
sign.add(sparks);
let sHead = 0;
function burst(x, y, z, n) {
  if (reduce) return;
  for (let k = 0; k < n; k++) {
    const i = sHead; sHead = (sHead + 1) % SPARKS;
    sPos[i * 3] = x + (Math.random() - .5) * .3; sPos[i * 3 + 1] = y; sPos[i * 3 + 2] = z;
    const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2.6;
    sVel[i * 3] = Math.cos(a) * s * .8; sVel[i * 3 + 1] = 1.2 + Math.random() * 2.4; sVel[i * 3 + 2] = 0.6 + Math.random() * 1.8;
    sLife[i] = 0.9 + Math.random() * 0.9;
  }
}
const FLOOR = -2.6;

/* ---------- состояние из интерфейса ---------- */
const state = { power: 1, explodeExtra: 0 };
addEventListener('linea:power', e => { state.power = e.detail ? 1 : 0; if (e.detail) letters.forEach(l => burst(l.target.x, l.top, DEPTH, 10)); });
addEventListener('linea:color', e => targetColor.set(e.detail));

/* ---------- камера по скроллу ---------- */
const KEYS = {
  hero:    { p: [0, 0.9, 8.3],   l: [0, 0.7, 0],  x: 0 },
  service: { p: [-2.8, 2.1, 5.9], l: [0.4, 0.6, 0], x: 0 },
  anatomy: { p: [4.4, 1.3, 3.8], l: [0.1, 0.7, 0], x: 1 },
  process: { p: [-1.6, -0.5, 5.4], l: [0, 0.95, 0], x: 0.12 },
  test:    { p: [0, 0.75, 6.4],  l: [0, 0.7, 0],  x: 0 },
  faq:     { p: [2.6, 1.9, 8.2], l: [0, 0.6, 0],  x: 0 },
  contact: { p: [0, 1.5, 9.6],   l: [0, 0.5, 0],  x: 0 },
};
const stops = [...document.querySelectorAll('[data-cam]')];
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), curLook = new THREE.Vector3(0, 0.7, 0);
let explode = 0;
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }, { passive: true });

const ss = t => t * t * (3 - 2 * t);
function scrollTarget() {
  const mid = scrollY + innerHeight * 0.5;
  let a = stops[0], b = stops[0], t = 0;
  for (let i = 0; i < stops.length; i++) {
    const c = stops[i].offsetTop + stops[i].offsetHeight * 0.5;
    if (c <= mid) { a = stops[i]; b = stops[i + 1] || stops[i]; const nc = b.offsetTop + b.offsetHeight * 0.5; t = nc > c ? (mid - c) / (nc - c) : 0; }
  }
  t = ss(Math.max(0, Math.min(1, t)));
  const A = KEYS[a.dataset.cam], B = KEYS[b.dataset.cam];
  const mob = isMobile();
  const k = mob ? 1.55 : 1, ox = mob ? 0 : 4.0, oy = mob ? -1.55 : 0;
  camPos.set(...A.p).lerp(new THREE.Vector3(...B.p), t);
  camPos.x = camPos.x * k + ox; camPos.z *= k;
  camLook.set(...A.l).lerp(new THREE.Vector3(...B.l), t);
  camLook.x += ox; camLook.y += oy;
  return A.x + (B.x - A.x) * t;
}

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) clock.getDelta(); });

function flick(t) { // включение с мерцанием: 0..1
  if (t <= 0) return 0;
  if (t > 0.42) return 1;
  const s = Math.sin(t * 95) + Math.sin(t * 57);
  return s > 0.4 ? 0.9 : (s > -0.3 ? 0.25 : 0);
}

function frame() {
  requestAnimationFrame(frame);
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 1 / 30);
  const time = clock.elapsedTime;

  const mob = isMobile();
  sign.position.x = mob ? 0 : 4.0;
  sign.scale.setScalar(mob ? 0.68 : 1);

  const ex = scrollTarget();
  explode += (ex - explode) * Math.min(1, dt * 3);

  signColor.lerp(targetColor, Math.min(1, dt * 4));

  let lit = 0;
  letters.forEach((L, i) => {
    // пружина к месту
    if (time > L.delay) {
      const k = 58, c = 10.5;
      const ax = (L.target.x - L.pivot.position.x) * k - L.v.x * c;
      const ay = (L.target.y - L.pivot.position.y) * k - L.v.y * c;
      const az = (L.target.z - L.pivot.position.z) * k - L.v.z * c;
      L.v.x += ax * dt; L.v.y += ay * dt; L.v.z += az * dt;
      L.pivot.position.addScaledVector(L.v, dt);
      ['x', 'y', 'z'].forEach(a => {
        const acc = -L.pivot.rotation[a] * 46 - L.rv[a] * 9;
        L.rv[a] += acc * dt; L.pivot.rotation[a] += L.rv[a] * dt;
      });
    }
    // включение
    const p = reduce ? 1 : flick(time - L.ignite);
    if (!L.lit && time > L.ignite) { L.lit = true; burst(L.target.x, L.top, DEPTH + .05, 24); }
    L.power += (p * state.power - L.power) * Math.min(1, dt * 18);
    lit += L.power;

    // разнесение слоёв
    const e = explode;
    L.face.position.z = DEPTH + 0.014 + e * 0.95;
    L.leds.position.z = e * 0.42;
    L.back.position.z = -e * 0.02;
    L.faceMat.emissive.copy(signColor);
    L.faceMat.emissiveIntensity = L.power * 1.7 * (1 - e * 0.45);
    L.faceMat.opacity = 0.97 - e * 0.55;
    L.ledMat.emissive.copy(signColor);
    L.ledMat.emissiveIntensity = L.power * (1.2 + e * 2.6);
  });
  lit /= letters.length;

  haloMat.color.copy(signColor); haloMat.opacity = lit * 0.75;
  bloomMat.color.copy(signColor); bloomMat.opacity = lit * 0.16;
  signLight.color.copy(signColor); signLight.intensity = lit * 16;
  fill.color.copy(signColor); fill.intensity = lit * 5;
  dustMat.color.copy(signColor); dustMat.opacity = 0.25 + lit * 0.5;

  // пыль
  if (!reduce) {
    for (let i = 0; i < DUST; i++) {
      dPos[i * 3 + 1] += dt * (0.05 + (i % 7) * 0.01);
      dPos[i * 3] += Math.sin(time * 0.3 + i) * dt * 0.04;
      if (dPos[i * 3 + 1] > 3.6) dPos[i * 3 + 1] = -2.4;
    }
    dGeo.attributes.position.needsUpdate = true;
  }

  // искры
  for (let i = 0; i < SPARKS; i++) {
    if (sLife[i] <= 0) { sCol[i * 3] = sCol[i * 3 + 1] = sCol[i * 3 + 2] = 0; continue; }
    sLife[i] -= dt;
    sVel[i * 3 + 1] -= 9.8 * dt;
    sPos[i * 3] += sVel[i * 3] * dt; sPos[i * 3 + 1] += sVel[i * 3 + 1] * dt; sPos[i * 3 + 2] += sVel[i * 3 + 2] * dt;
    if (sPos[i * 3 + 1] < FLOOR) { sPos[i * 3 + 1] = FLOOR; sVel[i * 3 + 1] *= -0.32; sVel[i * 3] *= 0.6; sVel[i * 3 + 2] *= 0.6; }
    const f = Math.max(0, Math.min(1, sLife[i]));
    sCol[i * 3] = f; sCol[i * 3 + 1] = f * 0.78; sCol[i * 3 + 2] = f * 0.45;
  }
  sGeo.attributes.position.needsUpdate = true;
  sGeo.attributes.color.needsUpdate = true;

  // камера
  mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
  mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);
  const intro = reduce ? 1 : ss(Math.min(1, time / 3.2));
  const target = camPos.clone();
  target.z += (1 - intro) * 4; target.y += (1 - intro) * 1.2;
  target.x += mouse.x * 0.6; target.y -= mouse.y * 0.35;
  camera.position.lerp(target, Math.min(1, dt * 2.4));
  curLook.lerp(camLook, Math.min(1, dt * 2.4));
  camera.lookAt(curLook);

  renderer.render(scene, camera);
}

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.6 : 2));
  renderer.setSize(innerWidth, innerHeight, false);
}
addEventListener('resize', resize);
scrollTarget();
camera.position.copy(camPos).add(new THREE.Vector3(0, 1.2, 4));
frame();
document.documentElement.classList.add('gl-ready');
