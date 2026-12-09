import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { LOGO } from './logo-data.js';

/* Tri A Group — 3D-сцена: знак компании как настоящая световая вывеска на ночном фасаде.
   Детали прилетают и собираются (пружинная физика), лазер «прожигает» каждую деталь,
   вывеска включается с мерцанием и искрами. При скролле камера облетает вывеску
   и раскладывает световой короб на слои. */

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
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const BG = 0x05070f;
const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
scene.fog = new THREE.FogExp2(BG, 0.042);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.2;

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 80);
camera.position.set(0, 0.9, 9);

/* ---------- фирменные цвета ---------- */
const BRAND = ['#63bfe3', '#8f7cc8', '#ad2aa6'];
const brandAt = t => { // 0 = низ (пурпурный), 1 = верх (голубой)
  const c = new THREE.Color();
  const a = new THREE.Color(BRAND[2]), m = new THREE.Color(BRAND[1]), b = new THREE.Color(BRAND[0]);
  return t < .5 ? c.lerpColors(a, m, t * 2) : c.lerpColors(m, b, (t - .5) * 2);
};

/* ---------- процедурные текстуры ---------- */
function facadeTex(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h);
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 18; d[i] += n; d[i + 1] += n; d[i + 2] += n * 1.15; }
  g.putImageData(img, 0, 0);
  // композитные кассеты
  const cw = w / 4, ch = h / 2;
  for (let x = 0; x < 4; x++) for (let y = 0; y < 2; y++) {
    const gr = g.createLinearGradient(x * cw, y * ch, x * cw + cw, y * ch + ch);
    gr.addColorStop(0, 'rgba(255,255,255,.035)'); gr.addColorStop(1, 'rgba(0,0,0,.08)');
    g.fillStyle = gr; g.fillRect(x * cw + 3, y * ch + 3, cw - 6, ch - 6);
  }
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 5;
  for (let x = 0; x <= w; x += cw) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += ch) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function noiseTex(w, h, base, spread) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, h);
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * spread; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function gradTex() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, BRAND[0]); gr.addColorStop(.5, BRAND[1]); gr.addColorStop(1, BRAND[2]);
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function whiteTex() {
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t;
}
function radialTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const GRAD = gradTex(), WHITE = whiteTex(), DOT = radialTex();

/* лицо светового короба: молочный акрил, подсвеченный диодами изнутри —
   ровный цвет логотипа, чуть ярче в центре и мягко темнее к бортам */
function faceTex(poly, fillStyle) {
  const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  const S = 2, W = Math.ceil(w * S), H = Math.ceil(h * S);
  const path = g => { g.beginPath(); poly.forEach(([x, y], k) => k ? g.lineTo((x - x0) * S, (y - y0) * S) : g.moveTo((x - x0) * S, (y - y0) * S)); g.closePath(); };
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  if (fillStyle === 'grad') {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, BRAND[0]); gr.addColorStop(.5, BRAND[1]); gr.addColorStop(1, BRAND[2]);
    g.fillStyle = gr;
  } else g.fillStyle = fillStyle;
  g.fillRect(0, 0, W, H);
  // маска диффузии
  const m = document.createElement('canvas'); m.width = W; m.height = H;
  const mg = m.getContext('2d');
  mg.fillStyle = '#000'; mg.fillRect(0, 0, W, H);
  if ('filter' in mg) mg.filter = `blur(${Math.round(16 * S)}px)`;
  mg.fillStyle = '#fff'; path(mg); mg.fill();
  const img = g.getImageData(0, 0, W, H), d = img.data, md = mg.getImageData(0, 0, W, H).data;
  for (let i = 0; i < d.length; i += 4) {
    const k = .72 + .34 * (md[i] / 255); // борт ~0.8, центр ~1.06
    d[i] = Math.min(255, d[i] * k); d[i + 1] = Math.min(255, d[i + 1] * k); d[i + 2] = Math.min(255, d[i + 2] * k);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const glossMat = new THREE.MeshPhysicalMaterial({
  color: 0x000000, roughness: .16, metalness: 0, clearcoat: 1, clearcoatRoughness: .08,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .45
});
glossMat.envMap = scene.environment;

/* ---------- фасад и асфальт ---------- */
const wallTex = facadeTex(1024, 512); wallTex.repeat.set(4, 2);
const wall = new THREE.Mesh(new THREE.PlaneGeometry(36, 14),
  new THREE.MeshStandardMaterial({ map: wallTex, roughness: .78, metalness: .25, color: 0x9aa6c0 }));
wall.position.set(0, 2.2, -0.02);
scene.add(wall);

const groundTex = noiseTex(512, 512, '#121420', 30); groundTex.repeat.set(10, 6);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 30),
  new THREE.MeshStandardMaterial({ map: groundTex, roughness: .32, metalness: .45, color: 0x8b93a8 }));
ground.rotation.x = -Math.PI / 2; ground.position.set(0, -2.6, 8);
scene.add(ground);

const ledge = new THREE.Mesh(new THREE.BoxGeometry(16, .12, .5),
  new THREE.MeshStandardMaterial({ color: 0x151a26, roughness: .45, metalness: .7 }));
ledge.position.set(0, 2.6, .23);
scene.add(ledge);

/* ---------- геометрия знака ---------- */
const PX = 1 / 230;                    // пиксели логотипа -> метры сцены
const CX = 755, CY = 364;              // центр знака в пикселях
const toV = ([x, y]) => new THREE.Vector2((x - CX) * PX, (CY - y) * PX);
const DEPTH = .26, CDEPTH = .2;

function pointIn(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function edgeDist(poly, x, y) {
  let m = 1e9;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i];
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
    let t = l ? ((x - ax) * dx + (y - ay) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
    m = Math.min(m, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return m;
}
const ccw = pts => { // ShapeGeometry ждёт контур против часовой (в осях сцены)
  let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += (b.x - a.x) * (b.y + a.y); }
  return s > 0 ? pts.slice().reverse() : pts;
};

const signColor = new THREE.Color(1, 1, 1);
const targetColor = signColor.clone();
let brandMode = true;

const sideMat = new THREE.MeshStandardMaterial({ color: 0x1b2131, metalness: .88, roughness: .28 });
const hidden = new THREE.MeshBasicMaterial({ visible: false });
const backMat = new THREE.MeshStandardMaterial({ color: 0x0c0f18, roughness: .7, metalness: .3, side: THREE.DoubleSide });
const ledGeo = new THREE.SphereGeometry(.02, 8, 6);

const sign = new THREE.Group();
scene.add(sign);
const parts = [];

function makePart(poly, kind, i) {
  const pts = ccw(poly.map(toV));
  const shape = new THREE.Shape(pts);
  const depth = kind === 'pill' ? DEPTH : CDEPTH;
  const zBase = kind === 'pill' ? 0 : -.05;
  const box = new THREE.Box2().setFromPoints(pts);
  const ctr = box.getCenter(new THREE.Vector2());

  const pivot = new THREE.Group();
  const inner = new THREE.Group(); // контур отцентрирован относительно pivot
  inner.position.set(-ctr.x, -ctr.y, 0);
  pivot.add(inner);

  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, curveSegments: 4 }), [hidden, sideMat]);
  inner.add(body);
  const back = new THREE.Mesh(new THREE.ShapeGeometry(shape), backMat);
  inner.add(back);

  const faceGeo = new THREE.ShapeGeometry(shape);
  const pos = faceGeo.attributes.position, uv = faceGeo.attributes.uv;
  const size = box.getSize(new THREE.Vector2());
  for (let k = 0; k < pos.count; k++) uv.setXY(k, (pos.getX(k) - box.min.x) / size.x, (pos.getY(k) - box.min.y) / size.y);
  uv.needsUpdate = true;

  const isPill = kind === 'pill';
  const texBrand = faceTex(poly, isPill ? 'grad' : '#3350a8'), texMono = faceTex(poly, '#ffffff');
  const faceMat = new THREE.MeshStandardMaterial({
    // лицевая панель светится строго фирменными цветами логотипа: без бликов от цветных ламп и без тонмаппинга
    color: 0x000000, emissive: new THREE.Color(0xffffff),
    emissiveMap: texBrand, emissiveIntensity: 0, roughness: 1, metalness: 0, envMapIntensity: 0,
    transparent: true, opacity: .97, side: THREE.DoubleSide
  });
  faceMat.toneMapped = false;
  const face = new THREE.Mesh(faceGeo, faceMat);
  face.position.z = depth + .014;
  inner.add(face);
  // глянец акрила: только отражения и блики поверх свечения
  const gloss = new THREE.Mesh(faceGeo, glossMat);
  gloss.position.z = depth + .02;
  inner.add(gloss);

  // светодиоды внутри короба
  const ledPts = [];
  const step = 20; // в пикселях логотипа
  const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  for (let y = y0 + step / 2; y < y1; y += step) for (let x = x0 + step / 2; x < x1; x += step) {
    if (!pointIn(poly, x, y) || edgeDist(poly, x, y) < 11) continue;
    ledPts.push([x, y]);
  }
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const leds = new THREE.InstancedMesh(ledGeo, ledMat, Math.max(1, ledPts.length));
  const m4 = new THREE.Matrix4();
  ledPts.forEach((p, k) => {
    const v = toV(p); m4.makeTranslation(v.x, v.y, .05); leds.setMatrixAt(k, m4);
    leds.setColorAt(k, isPill ? brandAt(1 - (p[1] - y0) / (y1 - y0)) : new THREE.Color(0x4a66d0));
  });
  leds.count = ledPts.length;
  if (leds.instanceColor) leds.instanceColor.needsUpdate = true;
  inner.add(leds);

  const target = new THREE.Vector3(ctr.x, ctr.y, zBase);
  const start = reduce ? target.clone() : new THREE.Vector3(ctr.x + (Math.random() - .5) * 9, ctr.y + 3.2 + Math.random() * 3, 4 + Math.random() * 4);
  pivot.position.copy(start);
  if (!reduce) pivot.rotation.set((Math.random() - .5) * 3, (Math.random() - .5) * 4, (Math.random() - .5) * 2);
  sign.add(pivot);

  const order = isPill ? i * 2 : i * 2 + 1; // порядок сборки: деталь, связка, деталь...
  return {
    kind, pivot, face, gloss, texBrand, texMono, faceMat, leds, ledMat, back, depth, target, ledPts, y0, y1,
    top: new THREE.Vector3(ctr.x, box.max.y, depth),
    v: new THREE.Vector3(), rv: new THREE.Vector3(),
    delay: reduce ? 0 : .3 + order * .14,
    ignite: reduce ? 0 : 2.1 + order * .2,
    power: reduce ? 1 : 0, lit: reduce
  };
}
LOGO.pills.forEach((p, i) => parts.push(makePart(p, 'pill', i)));
LOGO.conn.forEach((p, i) => parts.push(makePart(p, 'conn', i)));

/* ---------- надпись TRI A GROUP (лицевая подсветка) ---------- */
const textCanvas = document.createElement('canvas'); textCanvas.width = 2048; textCanvas.height = 256;
const textTex = new THREE.CanvasTexture(textCanvas); textTex.colorSpace = THREE.SRGBColorSpace;
function drawText() {
  const g = textCanvas.getContext('2d');
  g.clearRect(0, 0, 2048, 256);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '600 168px Montserrat, Arial, sans-serif';
  if ('letterSpacing' in g) g.letterSpacing = '18px';
  g.fillText('TRI A GROUP', 1024, 132);
  textTex.needsUpdate = true;
}
drawText();
if (document.fonts) document.fonts.load('600 168px Montserrat').then(drawText).catch(() => {});
const TEXT_W = 2.9, TEXT_Y = -1.38;
const textMat = new THREE.MeshStandardMaterial({ color: 0x1c2232, emissive: new THREE.Color(0xc9d4ff), emissiveMap: textTex, alphaMap: textTex, transparent: true, emissiveIntensity: 0, roughness: .3 });
const textMesh = new THREE.Mesh(new THREE.PlaneGeometry(TEXT_W, TEXT_W / 8), textMat);
textMesh.position.set(0, TEXT_Y, .12);
sign.add(textMesh);
const textIgnite = reduce ? 0 : 3.4;
let textPower = reduce ? 1 : 0;

/* ---------- ореол на стене ---------- */
function haloTexture(colored) {
  const pad = 140, W = 600 + pad * 2, Hh = 470 + pad * 2, ox = 470 - pad, oy = 130 - pad;
  const src = document.createElement('canvas'); src.width = W; src.height = Hh;
  const s = src.getContext('2d');
  const fill = (poly, style) => { s.fillStyle = style; s.beginPath(); poly.forEach(([x, y], k) => k ? s.lineTo(x - ox, y - oy) : s.moveTo(x - ox, y - oy)); s.closePath(); s.fill(); };
  LOGO.conn.forEach(p => fill(p, colored ? '#3350a8' : '#fff'));
  LOGO.pills.forEach(p => {
    const ys = p.map(q => q[1]); const gr = s.createLinearGradient(0, Math.min(...ys) - oy, 0, Math.max(...ys) - oy);
    BRAND.forEach((c, k) => gr.addColorStop(k / 2, colored ? c : '#fff'));
    fill(p, gr);
  });
  const c = document.createElement('canvas'); c.width = W; c.height = Hh;
  const g = c.getContext('2d');
  if ('filter' in g) {
    for (const [b, a] of [[70, .9], [32, .7], [12, .45]]) { g.filter = `blur(${b}px)`; g.globalAlpha = a; g.drawImage(src, 0, 0); }
  } else { // старый Safari: размытая тень
    for (const [b, a] of [[70, .9], [32, .7]]) { g.shadowColor = colored ? `rgba(143,124,200,${a})` : `rgba(255,255,255,${a})`; g.shadowBlur = b; g.shadowOffsetX = 9000; g.drawImage(src, -9000, 0); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { t, w: W * PX, h: Hh * PX, cx: (ox + W / 2 - CX) * PX, cy: (CY - (oy + Hh / 2)) * PX };
}
const haloBrand = haloTexture(true), haloWhite = haloTexture(false);
const haloMat = new THREE.MeshBasicMaterial({ map: haloBrand.t, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(haloBrand.w, haloBrand.h), haloMat);
halo.position.set(haloBrand.cx, haloBrand.cy, .005);
sign.add(halo);

const bloomMat = new THREE.SpriteMaterial({ map: DOT, color: new THREE.Color(BRAND[1]), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const bloom = new THREE.Sprite(bloomMat);
bloom.scale.set(5.2, 4.2, 1); bloom.position.set(0, .1, .6);
sign.add(bloom);

/* свечение поверх граней — как свет диодов «размывается» в камере/глазу */
function glowTexture(colored) {
  const pad = 60, W = 600 + pad * 2, Hh = 470 + pad * 2, ox = 470 - pad, oy = 130 - pad;
  const src = document.createElement('canvas'); src.width = W; src.height = Hh;
  const s = src.getContext('2d');
  const fill = (poly, style) => { s.fillStyle = style; s.beginPath(); poly.forEach(([x, y], k) => k ? s.lineTo(x - ox, y - oy) : s.moveTo(x - ox, y - oy)); s.closePath(); s.fill(); };
  LOGO.conn.forEach(p => fill(p, colored ? '#3350a8' : '#fff'));
  LOGO.pills.forEach(p => {
    const ys = p.map(q => q[1]); const gr = s.createLinearGradient(0, Math.min(...ys) - oy, 0, Math.max(...ys) - oy);
    BRAND.forEach((c, k) => gr.addColorStop(k / 2, colored ? c : '#fff'));
    fill(p, gr);
  });
  const c = document.createElement('canvas'); c.width = W; c.height = Hh;
  const g = c.getContext('2d');
  if ('filter' in g) { for (const [b, a] of [[22, .8], [8, .6]]) { g.filter = `blur(${b}px)`; g.globalAlpha = a; g.drawImage(src, 0, 0); } }
  else { g.globalAlpha = .25; g.drawImage(src, 0, 0); }
  // свечение только вокруг граней — сам цвет акрила не «выбеливаем»
  g.filter = 'none'; g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out';
  if ('filter' in g) g.filter = 'blur(2px)';
  g.drawImage(src, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { t, w: W * PX, h: Hh * PX, cx: (ox + W / 2 - CX) * PX, cy: (CY - (oy + Hh / 2)) * PX };
}
const glowBrand = glowTexture(true), glowWhite = glowTexture(false);
const glowMat = new THREE.MeshBasicMaterial({ map: glowBrand.t, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false });
const glow = new THREE.Mesh(new THREE.PlaneGeometry(glowBrand.w, glowBrand.h), glowMat);
glow.position.set(glowBrand.cx, glowBrand.cy, DEPTH + .06);
glow.renderOrder = 5;
sign.add(glow);

/* ---------- свет ---------- */
scene.add(new THREE.HemisphereLight(0x3a4670, 0x06070c, .35));
const moon = new THREE.DirectionalLight(0x8fa6e8, .35); moon.position.set(-6, 8, 6); scene.add(moon);
const lightTop = new THREE.PointLight(new THREE.Color(BRAND[0]), 0, 12, 1.7); lightTop.position.set(.6, 1.1, 1.4); sign.add(lightTop);
const lightLow = new THREE.PointLight(new THREE.Color(BRAND[2]), 0, 12, 1.7); lightLow.position.set(-.6, -.9, 1.6); sign.add(lightLow);
const fill = new THREE.PointLight(new THREE.Color(BRAND[1]), 0, 9, 2); fill.position.set(0, -2, 2.4); sign.add(fill);

/* ---------- пыль в свете ---------- */
const DUST = isMobile() ? 200 : 480;
const dGeo = new THREE.BufferGeometry(), dPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) { dPos[i * 3] = (Math.random() - .5) * 12; dPos[i * 3 + 1] = -2.4 + Math.random() * 6; dPos[i * 3 + 2] = Math.random() * 6; }
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dustMat = new THREE.PointsMaterial({ size: .035, map: DOT, color: new THREE.Color(BRAND[0]), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
sign.add(new THREE.Points(dGeo, dustMat));

/* ---------- искры с гравитацией и отскоком ---------- */
const SPARKS = 320;
const sGeo = new THREE.BufferGeometry();
const sPos = new Float32Array(SPARKS * 3), sCol = new Float32Array(SPARKS * 3), sBase = new Float32Array(SPARKS * 3);
const sVel = new Float32Array(SPARKS * 3), sLife = new Float32Array(SPARKS);
sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
sign.add(new THREE.Points(sGeo, new THREE.PointsMaterial({ size: .06, map: DOT, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
let sHead = 0;
function burst(p, n) {
  if (reduce) return;
  for (let k = 0; k < n; k++) {
    const i = sHead; sHead = (sHead + 1) % SPARKS;
    sPos[i * 3] = p.x + (Math.random() - .5) * .25; sPos[i * 3 + 1] = p.y; sPos[i * 3 + 2] = p.z;
    const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2.6;
    sVel[i * 3] = Math.cos(a) * s * .8; sVel[i * 3 + 1] = 1.2 + Math.random() * 2.4; sVel[i * 3 + 2] = .6 + Math.random() * 1.8;
    sLife[i] = .9 + Math.random() * .9;
    const c = brandMode ? (Math.random() < .5 ? new THREE.Color('#ffffff') : brandAt(Math.random())) : signColor.clone().lerp(new THREE.Color(1, 1, 1), .5);
    sBase[i * 3] = c.r; sBase[i * 3 + 1] = c.g; sBase[i * 3 + 2] = c.b;
  }
}
const FLOOR = -2.6;

/* ---------- лазер: прожигает деталь при включении ---------- */
const beamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const beam = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 6, 1, true), beamMat);
const beamGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(BRAND[0]), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const beamGlow = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 8, 1, true), beamGlowMat);
sign.add(beam, beamGlow);
const beamState = { t: -1, p: new THREE.Vector3() };

/* ---------- состояние из интерфейса ---------- */
const state = { power: 1 };
const COLORS_CHANGED = () => {
  parts.forEach(P => {
    P.faceMat.emissiveMap = brandMode ? P.texBrand : P.texMono; P.faceMat.needsUpdate = true;
    P.ledPts.forEach((p, k) => P.leds.setColorAt(k, brandMode
      ? (P.kind === 'pill' ? brandAt(1 - (p[1] - P.y0) / (P.y1 - P.y0)) : new THREE.Color(0x4a66d0))
      : signColor.clone()));
    if (P.leds.instanceColor) P.leds.instanceColor.needsUpdate = true;
  });
  haloMat.map = brandMode ? haloBrand.t : haloWhite.t; haloMat.needsUpdate = true;
  glowMat.map = brandMode ? glowBrand.t : glowWhite.t; glowMat.needsUpdate = true;
};
addEventListener('tria:power', e => { state.power = e.detail ? 1 : 0; if (e.detail) parts.forEach(P => burst(P.top, 8)); });
addEventListener('tria:color', e => {
  const c = e.detail;
  brandMode = c === 'brand';
  targetColor.set(brandMode ? '#ffffff' : c);
  if (brandMode) signColor.set('#ffffff');
  COLORS_CHANGED();
});

/* ---------- камера по скроллу ---------- */
const KEYS = {
  hero:     { p: [-.6, .4, 8.4], l: [-1.4, .2, 0], x: 0 },
  services: { p: [-2.4, 1.8, 6.4], l: [-.9, 0, 0], x: 0 },
  anatomy:  { p: [4.6, 1, 3.9],  l: [.1, .1, 0], x: 1 },
  process:  { p: [2.4, -.8, 6],  l: [-1.1, .2, 0], x: .15 },
  test:     { p: [.6, .3, 6.8],  l: [-1, .05, 0], x: 0 },
  contact:  { p: [.4, 1.3, 9.8], l: [-1.2, -.1, 0], x: 0 },
};
const stops = [...document.querySelectorAll('[data-cam]')];
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), curLook = new THREE.Vector3(0, .1, 0);
let explode = 0;
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }, { passive: true });

const ss = t => t * t * (3 - 2 * t);
const deskX = () => Math.max(4.3, Math.min(5.4, 4.3 + (innerWidth / innerHeight - 1.3) * 2.2)); // вывеска правее текста на любом экране
const tmpB = new THREE.Vector3();
function scrollTarget() {
  const mid = scrollY + innerHeight * .5;
  let a = stops[0], b = stops[0], t = 0;
  for (let i = 0; i < stops.length; i++) {
    const c = stops[i].offsetTop + stops[i].offsetHeight * .5;
    if (c <= mid) { a = stops[i]; b = stops[i + 1] || stops[i]; const nc = b.offsetTop + b.offsetHeight * .5; t = nc > c ? (mid - c) / (nc - c) : 0; }
  }
  t = ss(Math.max(0, Math.min(1, t)));
  const A = KEYS[a.dataset.cam] || KEYS.hero, B = KEYS[b.dataset.cam] || KEYS.hero;
  const mob = isMobile();
  const k = mob ? 1.6 : 1, ox = mob ? 0 : deskX(), oy = mob ? -2.05 : 0;
  camPos.set(...A.p).lerp(tmpB.set(...B.p), t);
  camPos.x = camPos.x * k + ox; camPos.z *= k;
  camLook.set(...A.l).lerp(tmpB.set(...B.l), t);
  camLook.x += ox; camLook.y += oy;
  if (mob) { camLook.x = 0; camPos.x *= .5; } // на телефоне вывеска по центру над текстом
  return A.x + (B.x - A.x) * t;
}

/* ---------- экономия: не рисуем, пока сцену закрывает непрозрачный блок ---------- */
const covers = [...document.querySelectorAll('.opaque')];
const covered = () => covers.some(el => { const r = el.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; });

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) clock.getDelta(); });

function flick(t) {
  if (t <= 0) return 0;
  if (t > .42) return 1;
  const s = Math.sin(t * 95) + Math.sin(t * 57);
  return s > .4 ? .9 : (s > -.3 ? .25 : 0);
}

function frame() {
  requestAnimationFrame(frame);
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 1 / 30);
  const time = clock.elapsedTime;
  if (time > 5 && covered()) return;

  const mob = isMobile();
  sign.position.x = mob ? 0 : deskX();
  sign.scale.setScalar(mob ? .8 : 1);
  sign.position.y = reduce ? 0 : Math.sin(time * .6) * .03;

  const ex = scrollTarget();
  explode += (ex - explode) * Math.min(1, dt * 3);
  signColor.lerp(targetColor, Math.min(1, dt * 4));

  let lit = 0;
  parts.forEach(P => {
    if (time > P.delay) {
      const k = 58, c = 10.5;
      P.v.x += ((P.target.x - P.pivot.position.x) * k - P.v.x * c) * dt;
      P.v.y += ((P.target.y - P.pivot.position.y) * k - P.v.y * c) * dt;
      P.v.z += ((P.target.z - P.pivot.position.z) * k - P.v.z * c) * dt;
      P.pivot.position.addScaledVector(P.v, dt);
      for (const a of ['x', 'y', 'z']) {
        P.rv[a] += (-P.pivot.rotation[a] * 46 - P.rv[a] * 9) * dt;
        P.pivot.rotation[a] += P.rv[a] * dt;
      }
    }
    const p = reduce ? 1 : flick(time - P.ignite);
    if (!P.lit && time > P.ignite) {
      P.lit = true; burst(P.top, P.kind === 'pill' ? 26 : 14);
      beamState.t = 0; beamState.p.copy(P.top);
    }
    P.power += (p * state.power - P.power) * Math.min(1, dt * 18);
    lit += P.power;

    const e = explode;
    P.face.position.z = P.depth + .014 + e * (P.kind === 'pill' ? .95 : .6);
    P.gloss.position.z = P.face.position.z + .006;
    P.leds.position.z = e * .42;
    P.back.position.z = -e * .02;
    if (P.kind === 'pill') {
      P.faceMat.emissive.copy(signColor);
      P.faceMat.emissiveIntensity = P.power * (1 - e * .45);
    } else {
      P.faceMat.emissive.copy(signColor);
      P.faceMat.emissiveIntensity = P.power * (brandMode ? 1 : .75) * (1 - e * .45);
    }
    P.faceMat.opacity = .97 - e * .55;
    P.ledMat.color.setScalar(P.power * (1.1 + e * 2.4));
  });
  lit /= parts.length;

  // надпись
  const tp = reduce ? 1 : flick(time - textIgnite);
  textPower += (tp * state.power - textPower) * Math.min(1, dt * 18);
  textMat.emissive.copy(brandMode ? new THREE.Color(0xc9d4ff) : signColor);
  textMat.emissiveIntensity = textPower * 1.9;
  textMesh.position.z = .12 + explode * .3;

  // лазер
  if (beamState.t >= 0) {
    beamState.t += dt;
    const f = Math.max(0, 1 - beamState.t / .35);
    const topY = 6, len = topY - beamState.p.y;
    [beam, beamGlow].forEach(b => { b.scale.set(1, len, 1); b.position.set(beamState.p.x, beamState.p.y + len / 2, beamState.p.z); });
    beamMat.opacity = f; beamGlowMat.opacity = f * .35;
    if (f <= 0) beamState.t = -1;
  }

  haloMat.color.copy(brandMode ? new THREE.Color(1, 1, 1) : signColor); haloMat.opacity = lit * .7;
  glowMat.color.copy(brandMode ? new THREE.Color(1, 1, 1) : signColor); glowMat.opacity = lit * .55 * (1 - explode);
  bloomMat.color.copy(brandMode ? new THREE.Color(BRAND[1]) : signColor); bloomMat.opacity = lit * .14;
  lightTop.color.copy(brandMode ? new THREE.Color(BRAND[0]) : signColor); lightTop.intensity = lit * 10;
  lightLow.color.copy(brandMode ? new THREE.Color(BRAND[2]) : signColor); lightLow.intensity = lit * 9;
  fill.color.copy(brandMode ? new THREE.Color(BRAND[1]) : signColor); fill.intensity = lit * 5;
  dustMat.color.copy(brandMode ? new THREE.Color(BRAND[0]) : signColor); dustMat.opacity = .2 + lit * .5;

  if (!reduce) {
    for (let i = 0; i < DUST; i++) {
      dPos[i * 3 + 1] += dt * (.05 + (i % 7) * .01);
      dPos[i * 3] += Math.sin(time * .3 + i) * dt * .04;
      if (dPos[i * 3 + 1] > 3.6) dPos[i * 3 + 1] = -2.4;
    }
    dGeo.attributes.position.needsUpdate = true;
  }

  for (let i = 0; i < SPARKS; i++) {
    if (sLife[i] <= 0) { sCol[i * 3] = sCol[i * 3 + 1] = sCol[i * 3 + 2] = 0; continue; }
    sLife[i] -= dt;
    sVel[i * 3 + 1] -= 9.8 * dt;
    sPos[i * 3] += sVel[i * 3] * dt; sPos[i * 3 + 1] += sVel[i * 3 + 1] * dt; sPos[i * 3 + 2] += sVel[i * 3 + 2] * dt;
    if (sPos[i * 3 + 1] < FLOOR) { sPos[i * 3 + 1] = FLOOR; sVel[i * 3 + 1] *= -.32; sVel[i * 3] *= .6; sVel[i * 3 + 2] *= .6; }
    const f = Math.max(0, Math.min(1, sLife[i]));
    sCol[i * 3] = sBase[i * 3] * f; sCol[i * 3 + 1] = sBase[i * 3 + 1] * f; sCol[i * 3 + 2] = sBase[i * 3 + 2] * f;
  }
  sGeo.attributes.position.needsUpdate = true;
  sGeo.attributes.color.needsUpdate = true;

  mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
  mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);
  const intro = reduce ? 1 : ss(Math.min(1, time / 3.2));
  const target = camPos.clone();
  target.z += (1 - intro) * 4; target.y += (1 - intro) * 1.2;
  target.x += mouse.x * .6; target.y -= mouse.y * .35;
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
