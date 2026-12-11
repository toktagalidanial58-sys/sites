import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 1080, H = 1920, SW = 521, SH = 1170;
const VO = await (await fetch('vo.json')).json();
const WD = [];
for (const [s, e, txt, li] of VO.words) (WD[li] = WD[li] || []).push({ s, e, txt });
const ws = (l, k) => WD[l][k].s, we = (l, k) => WD[l][k].e;
const LINE = VO.lines;

for (const [u, w] of [['InterDisplay-Black.otf', '900'], ['InterDisplay-Bold.otf', '700'], ['InterDisplay-SemiBold.otf', '600'], ['InterDisplay-Medium.otf', '500']]) {
  const f = new FontFace('ID', `url(fonts/${u})`, { weight: w }); await f.load(); document.fonts.add(f);
}
const SITES = ['aistim', 'raihotel', 'dverium', 'botaqan', 'mabdulkz', 'qalqamjan', 'evrozabor', 'niet7'];
const IMG = {};
await Promise.all(SITES.map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.src = `sites/${n}.jpg`; })));

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, x) => clamp((x - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const eo5 = t => 1 - Math.pow(1 - clamp(t), 5);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, c1 = 1.9) => { t = clamp(t); const c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function roundShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
function planarUV(geo, w, h) { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); uv.needsUpdate = true; }
function T(c, s, x, y, o = {}) {
  const { size = 60, w = 700, col = '#fff', align = 'center', base = 'middle', maxW = 0, shadow = 0, alpha = 1, stroke = 0 } = o;
  c.save(); c.globalAlpha *= alpha; let sz = size; c.font = `${w} ${sz}px ID`;
  if (maxW) while (c.measureText(s).width > maxW && sz > 10) { sz -= 2; c.font = `${w} ${sz}px ID`; }
  c.textAlign = align; c.textBaseline = base;
  if (shadow) { c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = shadow; c.shadowOffsetY = shadow / 4; }
  if (stroke) { c.lineWidth = stroke; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineJoin = 'round'; c.strokeText(s, x, y); }
  c.fillStyle = col; c.fillText(s, x, y); c.restore(); return sz;
}
function star(c, x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } c.closePath(); c.fillStyle = col; c.fill(); }
function check(c, x, y, s, col, p = 1, lw = 0) { c.save(); c.strokeStyle = col; c.lineWidth = lw || s * .22; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const pts = [[-.42, .02], [-.12, .32], [.45, -.3]]; const L1 = 0.42, L2 = 0.83, tot = L1 + L2; const d = p * tot; c.moveTo(x + pts[0][0] * s, y + pts[0][1] * s); if (d <= L1) { const u = d / L1; c.lineTo(x + lerp(pts[0][0], pts[1][0], u) * s, y + lerp(pts[0][1], pts[1][1], u) * s); } else { c.lineTo(x + pts[1][0] * s, y + pts[1][1] * s); const u = (d - L1) / L2; c.lineTo(x + lerp(pts[1][0], pts[2][0], u) * s, y + lerp(pts[1][1], pts[2][1], u) * s); } c.stroke(); c.restore(); }
function cross(c, x, y, s, col, lw) { c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s); c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke(); c.restore(); }
function waIcon(c, x, y, r) { c.save(); c.fillStyle = '#25d366'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .13; c.beginPath(); c.arc(x, y, r * .55, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - r * .5, y + r * .3); c.lineTo(x - r * .62, y + r * .66); c.lineTo(x - r * .22, y + r * .52); c.fill(); c.beginPath(); c.arc(x - r * .12, y - r * .1, r * .1, 0, 7); c.fill(); c.beginPath(); c.arc(x + r * .14, y + r * .14, r * .1, 0, 7); c.fill(); c.restore(); }
function coverImg(c, img, x, y, w, h, oy = 0) { const s = Math.max(w / img.width, h / img.height); const iw = img.width * s, ih = img.height * s; c.drawImage(img, x + (w - iw) / 2, y + oy * (h - ih), iw, ih); }

const R = '#ff3b4a', G = '#2bff88', Y = '#ffc83d', Wh = '#ffffff';
const SC = [0, 2.32, 5.45, 9.45, 13.55, 16.15, 20.4, 25.75, 29.4, 33.85, 37.4, VO.end];
const ACC = ['#ff2a3d', '#ff2a3d', '#3d7bff', '#ff2a3d', '#18e07a', '#18e07a', '#2f5bff', '#7c4dff', '#18e07a', '#ffb52e', '#ffb52e'];
const sceneOf = t => { for (let i = SC.length - 2; i >= 0; i--) if (t >= SC[i]) return i; return 0; };

// ---------- canvases ----------
const fin = document.getElementById('fin'), F = fin.getContext('2d');
const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H; const B = bgc.getContext('2d');
const ovc = document.createElement('canvas'); ovc.width = W; ovc.height = H; const O = ovc.getContext('2d');
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;

// grain
const GR = []; for (let k = 0; k < 4; k++) { const g = document.createElement('canvas'); g.width = 540; g.height = 960; const gc = g.getContext('2d'); const id = gc.createImageData(540, 960); const r = rng(k + 9); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); GR.push(g); }

// ---------- three ----------
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 100);
const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(3, 5, 6); scene.add(key);
const pl1 = new THREE.PointLight(0xff0000, 30, 20, 1.5); scene.add(pl1);
const pl2 = new THREE.PointLight(0xffffff, 18, 20, 1.5); scene.add(pl2);

const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x15171d, metalness: 0.9, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.12 });
const bodyGeo = new THREE.ExtrudeGeometry(roundShape(1, 2.17, 0.16), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelSegments: 5, curveSegments: 18 });
bodyGeo.translate(0, 0, -0.03);
const scrGeo = new THREE.ShapeGeometry(roundShape(0.94, 2.11, 0.125), 18); planarUV(scrGeo, 0.94, 2.11);
function makePhone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(bodyGeo, bodyMat); g.add(body);
  const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(scrGeo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  scr.position.z = 0.058; g.add(scr);
  // dynamic island
  const isl = new THREE.Mesh(new THREE.ShapeGeometry(roundShape(0.26, 0.075, 0.037), 10), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  isl.position.set(0, 0.97, 0.06); g.add(isl);
  g.userData = { cv, c: cv.getContext('2d'), tex, body, scr };
  scene.add(g); return g;
}
const phones = []; for (let i = 0; i < 9; i++) phones.push(makePhone());
const MP = phones[8];
const TUN = []; for (let k = 0; k < 14; k++) { if (k < 8) TUN.push(phones[k]); else { const p = makePhone(); p.userData.scr.material.map = phones[(k * 3) % 8].userData.tex; phones.push(p); TUN.push(p); } }
for (let i = 0; i < 8; i++) { const u = phones[i].userData; coverImg(u.c, IMG[SITES[i]], 0, 0, SW, SH, 0); sheen(u.c); u.tex.needsUpdate = true; }
function sheen(c) { const g = c.createLinearGradient(0, 0, SW, SH * .6); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(.35, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, SW, SH); }

// tiles for build scene
const tileTex = new THREE.CanvasTexture((() => { const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const c = cv.getContext('2d'); coverImg(c, IMG.aistim, 0, 0, SW, SH, 0); return cv; })());
tileTex.colorSpace = THREE.SRGBColorSpace;
const TC = 4, TR = 8, tiles = [];
{ const tw = 0.94 / TC, th = 2.11 / TR, r = rng(77);
  for (let j = 0; j < TR; j++) for (let i = 0; i < TC; i++) {
    const geo = new THREE.PlaneGeometry(tw * 0.985, th * 0.985); const uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (i + uv.getX(k)) / TC, 1 - (j + 1 - uv.getY(k)) / TR);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tileTex, toneMapped: false, transparent: true, side: THREE.DoubleSide }));
    m.userData = { tx: -0.47 + tw * (i + .5), ty: 1.055 - th * (j + .5), sx: (r() - .5) * 7, sy: (r() - .5) * 9, sz: -6 - r() * 6, rx: (r() - .5) * 6, ry: (r() - .5) * 6, rz: (r() - .5) * 4, d: (j * TC + i) * 0.042 + r() * 0.12 };
    scene.add(m); tiles.push(m);
  } }

// glass cards
const cards = [];
for (let i = 0; i < 3; i++) {
  const g = new THREE.Group();
  const geo = new THREE.ExtrudeGeometry(roundShape(2.15, 0.64, 0.12), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3, curveSegments: 12 }); geo.translate(0, 0, -0.025);
  const body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0x0d1a14, metalness: 0.3, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.92 }));
  const cv = document.createElement('canvas'); cv.width = 1008; cv.height = 300;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const fg = new THREE.ShapeGeometry(roundShape(2.15, 0.64, 0.12), 12); planarUV(fg, 2.15, 0.64);
  const face = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true }));
  face.position.z = 0.045; g.add(body); g.add(face); g.userData = { c: cv.getContext('2d'), tex }; scene.add(g); cards.push(g);
}

// coins
const coinTopCv = document.createElement('canvas'); coinTopCv.width = 256; coinTopCv.height = 256;
{ const c = coinTopCv.getContext('2d'); const g = c.createRadialGradient(110, 100, 10, 128, 128, 128); g.addColorStop(0, '#fff3b0'); g.addColorStop(.6, '#f5b72a'); g.addColorStop(1, '#b97a0e'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#a86a08'; c.lineWidth = 14; c.beginPath(); c.arc(128, 128, 108, 0, 7); c.stroke(); T(c, '₸', 128, 136, { size: 150, w: 900, col: '#9a5f06' }); }
const coinTop = new THREE.CanvasTexture(coinTopCv); coinTop.colorSpace = THREE.SRGBColorSpace;
const coinSide = new THREE.MeshStandardMaterial({ color: 0xffbe3b, metalness: 1, roughness: 0.25 });
const coinFace = new THREE.MeshStandardMaterial({ map: coinTop, metalness: 0.85, roughness: 0.3 });
const coinGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.045, 44);
const coins = []; { const r = rng(5); for (let i = 0; i < 38; i++) { const m = new THREE.Mesh(coinGeo, [coinSide, coinFace, coinFace]); const a = r() * Math.PI * 2, sp = 2.2 + r() * 3.2; m.userData = { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.9 + 2.2, vz: 1 + r() * 4, wx: (r() - .5) * 14, wy: (r() - .5) * 10, d: r() * 0.18, s: 0.7 + r() * 0.6 }; scene.add(m); coins.push(m); } }

// ---------- phone screen drawers ----------
function statusBar(c, dark) { const col = dark ? '#fff' : '#111'; T(c, '9:41', 58, 42, { size: 25, w: 600, col }); c.fillStyle = col; rr(c, SW - 86, 31, 40, 20, 6); c.globalAlpha = .9; c.fill(); c.globalAlpha = 1; for (let i = 0; i < 4; i++) { c.fillRect(SW - 150 + i * 9, 48 - i * 5, 6, 6 + i * 5); } }

function scr404(c, t) {
  c.fillStyle = '#0a0c11'; c.fillRect(0, 0, SW, SH); statusBar(c, true);
  rr(c, 26, 84, SW - 52, 64, 32); c.fillStyle = '#1a1e26'; c.fill();
  T(c, 'сіздің-компания.kz', SW / 2, 117, { size: 24, w: 500, col: '#8a93a3' });
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  // warning triangle
  c.save(); c.translate(SW / 2, 330); c.fillStyle = `rgba(255,59,74,${0.12 + pulse * .1})`; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.fill();
  c.strokeStyle = R; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, -48); c.lineTo(52, 40); c.lineTo(-52, 40); c.closePath(); c.stroke();
  c.fillStyle = R; c.fillRect(-5, -16, 10, 34); c.beginPath(); c.arc(0, 30, 6, 0, 7); c.fill(); c.restore();
  const gl = (t < 0.35 || (t > 1.2 && t < 1.45)) ? 1 : 0.15;
  const gx = Math.sin(t * 91) * 10 * gl;
  c.save(); c.globalCompositeOperation = 'lighter';
  T(c, '404', SW / 2 - gx, 560, { size: 200, w: 900, col: 'rgba(0,200,255,.55)' });
  T(c, '404', SW / 2 + gx, 560, { size: 200, w: 900, col: 'rgba(255,40,60,.9)' });
  c.restore();
  T(c, 'Сайт табылмады', SW / 2, 720, { size: 42, w: 800, col: '#fff' });
  T(c, 'Бұл компанияның сайты жоқ', SW / 2, 776, { size: 25, w: 500, col: '#7d8594' });
  for (let i = 0; i < 4; i++) { rr(c, 60, 870 + i * 56, SW - 120 - (i % 2) * 90, 26, 13); c.fillStyle = '#171b22'; c.fill(); }
  // glitch slices
  if (gl > 0.5) { const r = rng(Math.floor(t * 30)); for (let k = 0; k < 7; k++) { const y = r() * SH, h = 6 + r() * 40, dx = (r() - .5) * 60; c.drawImage(c.canvas, 0, y, SW, h, dx, y, SW, h); } }
}

const CMP = [['Мастер Плюс', 'masterplus.kz', '#2563eb'], ['ProRemont', 'proremont.kz', '#f97316'], ['Үй Сервис', 'uyservice.kz', '#7c3aed']];
function scrSearch(c, t) {
  c.fillStyle = '#f2f3f6'; c.fillRect(0, 0, SW, SH); statusBar(c, false);
  const sw = eio(inv(ws(2, 3) - 0.05, ws(2, 3) + 0.25, t));
  const px = [32, 190]; const pw = [146, 130];
  rr(c, lerp(px[0], px[1], sw), 82, lerp(pw[0], pw[1], sw), 56, 28); c.fillStyle = '#111'; c.fill();
  T(c, 'Google', px[0] + pw[0] / 2, 111, { size: 25, w: 700, col: sw < .5 ? '#fff' : '#555' });
  T(c, '2ГИС', px[1] + pw[1] / 2, 111, { size: 25, w: 700, col: sw >= .5 ? '#fff' : '#555' });
  c.save(); c.shadowColor = 'rgba(0,0,0,.12)'; c.shadowBlur = 20; c.shadowOffsetY = 6; rr(c, 26, 162, SW - 52, 80, 40); c.fillStyle = '#fff'; c.fill(); c.restore();
  c.strokeStyle = '#888'; c.lineWidth = 4; c.beginPath(); c.arc(70, 199, 13, 0, 7); c.stroke(); c.beginPath(); c.moveTo(80, 209); c.lineTo(90, 219); c.stroke();
  const Q = 'жөндеу жұмыстары Алматы'; const n = Math.floor(Q.length * inv(5.5, 6.25, t));
  const q = Q.slice(0, n); c.font = '500 26px ID'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#111'; c.fillText(q, 104, 203);
  if (t < 6.6 && Math.floor(t * 4) % 2 === 0) c.fillRect(106 + c.measureText(q).width, 186, 3, 34);
  const trust = inv(ws(2, 7) - 0.05, ws(2, 7) + 0.3, t);
  for (let i = 0; i < 3; i++) {
    const a = eo(inv(6.3 + i * 0.13, 6.65 + i * 0.13, t)); if (a <= 0) continue;
    const y = 272 + i * 186, x = 26 + (1 - a) * 300;
    c.save(); c.globalAlpha = a; c.shadowColor = trust > 0 ? `rgba(22,200,100,${.45 * trust})` : 'rgba(0,0,0,.08)'; c.shadowBlur = 18 + 16 * trust;
    rr(c, x, y, SW - 52, 168, 24); c.fillStyle = '#fff'; c.fill(); c.restore();
    c.save(); c.globalAlpha = a;
    if (trust > 0) { c.lineWidth = 4; c.strokeStyle = `rgba(22,190,95,${trust})`; rr(c, x, y, SW - 52, 168, 24); c.stroke(); }
    rr(c, x + 22, y + 24, 64, 64, 16); c.fillStyle = CMP[i][2]; c.fill(); T(c, CMP[i][0][0], x + 54, y + 57, { size: 34, w: 900 });
    T(c, CMP[i][0], x + 104, y + 42, { size: 28, w: 700, col: '#111', align: 'left' });
    T(c, CMP[i][1], x + 104, y + 78, { size: 21, w: 600, col: '#16a34a', align: 'left' });
    for (let s = 0; s < 5; s++) star(c, x + 34 + s * 24, y + 128, 10, '#f5a623'); T(c, (4.9 - i * 0.1).toFixed(1), x + 160, y + 129, { size: 21, w: 600, col: '#444', align: 'left' });
    rr(c, x + SW - 52 - 150, y + 108, 128, 44, 22); c.fillStyle = '#16a34a'; c.fill(); T(c, 'САЙТ ↗', x + SW - 52 - 86, y + 131, { size: 20, w: 800 });
    if (trust > 0) { const s = back(trust); c.save(); c.translate(x + SW - 52 - 52, y + 44); c.scale(s, s); c.fillStyle = '#16a34a'; c.beginPath(); c.arc(0, 0, 24, 0, 7); c.fill(); check(c, 0, 0, 28, '#fff', 1, 5); c.restore(); }
    c.restore();
  }
  // yours
  const a = eo(inv(6.75, 7.1, t)); if (a > 0) {
    const drop = eio(inv(ws(2, 9), ws(2, 9) + 0.7, t)), y = 830 + drop * 160, x = 26 + (1 - a) * 300;
    c.save(); c.globalAlpha = a * (1 - drop * 0.55); c.translate(x + (SW - 52) / 2, y + 84); c.rotate(drop * 0.06); c.translate(-(x + (SW - 52) / 2), -(y + 84));
    rr(c, x, y, SW - 52, 168, 24); c.fillStyle = '#e4e6eb'; c.fill(); c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = drop > 0 ? R : '#b9bdc6'; rr(c, x, y, SW - 52, 168, 24); c.stroke(); c.setLineDash([]);
    rr(c, x + 22, y + 24, 64, 64, 16); c.fillStyle = '#b7bcc6'; c.fill(); T(c, '?', x + 54, y + 57, { size: 34, w: 900 });
    T(c, 'Сіздің компания', x + 104, y + 42, { size: 28, w: 700, col: '#555', align: 'left' });
    T(c, 'сайт жоқ', x + 104, y + 78, { size: 21, w: 700, col: R, align: 'left' });
    T(c, 'нәтижеде көрінбейді', x + 34, y + 128, { size: 21, w: 500, col: '#8a8f99', align: 'left' });
    c.restore();
    if (drop > 0) { c.save(); const s = back(inv(ws(2, 9) + 0.1, ws(2, 9) + 0.4, t)); c.translate(SW - 90, y + 40); c.scale(s, s); c.fillStyle = R; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); cross(c, 0, 0, 12, '#fff', 7); c.restore(); }
  }
}

const NAMES = ['Айгерім', 'Ерлан', 'Динара', 'Нұрлан', 'Мадина', 'Асхат', 'Сәуле', 'Арман', 'Әлия', 'Данияр', 'Жанар', 'Бауыржан', 'Камила', 'Ruslan', 'Аружан', 'Тимур'];
const MSG = ['Бағасы қанша?', 'Сәлем, бағасы?', 'Цена какая?', 'Сколько стоит?', 'Прайс бар ма?', 'Бағасын айтыңызшы', 'Здравствуйте, цена?', 'Қанша тұрады?'];
const AVC = ['#e11d48', '#2563eb', '#16a34a', '#f59e0b', '#9333ea', '#0ea5e9', '#db2777', '#65a30d'];
const ARR = []; for (let k = 0; k < 26; k++) ARR.push(9.6 + 3.75 * Math.sqrt(k / 25));
function scrChat(c, t) {
  c.fillStyle = '#0b141a'; c.fillRect(0, 0, SW, SH);
  c.fillStyle = '#111b21'; c.fillRect(0, 0, SW, 160); statusBar(c, true);
  T(c, 'Чаттар', 34, 118, { size: 40, w: 800, col: '#e9edef', align: 'left' });
  let N = 0; for (const a of ARR) if (t >= a) N++;
  const cnt = N === 0 ? 0 : Math.min(99, Math.round(4 + N * 3.9));
  if (N > 0) { const s = 1 + 0.25 * Math.max(0, 1 - (t - ARR[N - 1]) * 6); c.save(); c.translate(214, 116); c.scale(s, s); rr(c, -6, -22, cnt >= 99 ? 84 : 60, 44, 22); c.fillStyle = R; c.fill(); T(c, cnt >= 99 ? '99+' : String(cnt), cnt >= 99 ? 36 : 24, 1, { size: 25, w: 800 }); c.restore(); }
  for (let k = N - 1, row = 0; k >= 0 && row < 10; k--, row++) {
    const age = t - ARR[k]; const slide = eo(clamp(age / 0.22));
    const y = 172 + (row - 1 + slide) * 104; if (row === 0) { c.globalAlpha = slide; }
    c.fillStyle = row === 0 ? `rgba(37,211,102,${0.10 * (1 - clamp(age * 2))})` : 'rgba(0,0,0,0)'; c.fillRect(0, y, SW, 104);
    c.fillStyle = AVC[k % 8]; c.beginPath(); c.arc(64, y + 52, 34, 0, 7); c.fill(); T(c, NAMES[k % 16][0], 64, y + 53, { size: 30, w: 800 });
    T(c, NAMES[(k * 7) % 16], 116, y + 34, { size: 27, w: 700, col: '#e9edef', align: 'left' });
    T(c, MSG[(k * 3) % 8], 116, y + 70, { size: 24, w: 500, col: '#aebac1', align: 'left' });
    T(c, '09:4' + (k % 10), SW - 30, y + 34, { size: 19, w: 600, col: '#25d366', align: 'right' });
    c.fillStyle = '#25d366'; c.beginPath(); c.arc(SW - 50, y + 70, 15, 0, 7); c.fill(); T(c, String(1 + (k % 3)), SW - 50, y + 71, { size: 18, w: 800, col: '#0b141a' });
    c.globalAlpha = 1; c.fillStyle = '#1f2a30'; c.fillRect(116, y + 103, SW - 116, 1);
  }
}

function scrSite(c, t, img, notifT) {
  coverImg(c, img, 0, 0, SW, SH, 0);
  if (notifT !== undefined) {
    const bx = SW * 0.873, by = SH * 0.935;
    for (let k = 0; k < 3; k++) { const p = ((t * 1.1) + k / 3) % 1; c.strokeStyle = `rgba(37,211,102,${(1 - p) * .9})`; c.lineWidth = 5; c.beginPath(); c.arc(bx, by, 36 + p * 60, 0, 7); c.stroke(); }
    const tap = inv(notifT - 0.25, notifT + 0.15, t); if (tap > 0 && tap < 1) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - tap)})`; c.beginPath(); c.arc(bx, by, 20 + tap * 70, 0, 7); c.fill(); }
    const a = eo(inv(notifT, notifT + 0.35, t)); if (a > 0) {
      const y = lerp(-180, 64, a);
      c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 30; rr(c, 18, y, SW - 36, 150, 34); c.fillStyle = 'rgba(28,30,34,.96)'; c.fill(); c.restore();
      waIcon(c, 66, y + 52, 26); T(c, 'WHATSAPP · қазір', 106, y + 40, { size: 19, w: 600, col: '#9aa0a8', align: 'left' });
      T(c, 'Жаңа өтінім', 106, y + 74, { size: 27, w: 800, col: '#fff', align: 'left' });
      T(c, 'Сәлеметсіз бе! Сайттан жазып тұрмын', 40, y + 116, { size: 22, w: 500, col: '#d5d8dd', align: 'left', maxW: SW - 80 });
    }
  }
  sheen(c);
}

function bubble(c, x, y, w, txt, out, a, sub) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; const s = lerp(0.8, 1, back(a)); const h = sub ? 214 : 74;
  c.translate(out ? x + w : x, y); c.scale(s, s); c.translate(out ? -(x + w) : -x, -y);
  rr(c, x, y, w, h, 20); c.fillStyle = out ? '#005c4b' : '#202c33'; c.fill();
  if (sub) { c.save(); rr(c, x + 10, y + 10, w - 20, 120, 14); c.clip(); coverImg(c, IMG.raihotel, x + 10, y + 10, w - 20, 120, 0.2); c.restore(); T(c, txt, x + 20, y + 158, { size: 25, w: 700, col: '#e9edef', align: 'left' }); T(c, sub, x + 20, y + 192, { size: 20, w: 600, col: '#53bdeb', align: 'left' }); }
  else T(c, txt, x + 20, y + 38, { size: 29, w: 600, col: '#e9edef', align: 'left', maxW: w - 40 });
  c.restore();
}
function chip(c, txt, y, a, col) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = '800 20px ID'; const w = c.measureText(txt).width + 40; rr(c, SW / 2 - w / 2, y, w, 40, 20); c.fillStyle = col || '#182229'; c.fill(); T(c, txt, SW / 2, y + 21, { size: 20, w: 800, col: col ? '#0b141a' : '#8696a0' }); c.restore(); }
function scrDM(c, t) {
  c.fillStyle = '#0b141a'; c.fillRect(0, 0, SW, SH);
  c.fillStyle = '#202c33'; c.fillRect(0, 0, SW, 168); statusBar(c, true);
  c.fillStyle = '#25d366'; c.beginPath(); c.arc(78, 118, 32, 0, 7); c.fill(); T(c, 'Д', 78, 119, { size: 30, w: 900, col: '#0b141a' });
  T(c, 'Даниял · сайттар', 126, 104, { size: 27, w: 700, col: '#e9edef', align: 'left' }); T(c, 'онлайн', 126, 136, { size: 20, w: 500, col: '#8696a0', align: 'left' });
  const t1 = ws(10, 2) - 0.1, t2 = ws(10, 3) + 0.15, t3 = ws(10, 4) - 0.05, t4 = ws(10, 5) - 0.05;
  chip(c, 'БҮГІН', 214, eo(inv(t1 - 0.3, t1, t)));
  bubble(c, SW - 24 - 460, 280, 460, 'Сәлеметсіз бе! Маған сайт керек', true, eo(inv(t1, t1 + 0.3, t)));
  bubble(c, 24, 376, 380, 'Жасаймыз! Ертеңге дайын', false, eo(inv(t2, t2 + 0.3, t)));
  chip(c, 'ЕРТЕҢ', 486, eo(inv(t3, t3 + 0.25, t)), '#25d366');
  bubble(c, 30, 552, 410, 'Сайтыңыз дайын!', false, eo(inv(t4, t4 + 0.3, t)), 'сіздің-сайт.com');
  if (t > t4 + 0.3) check(c, 410, 740, 30, '#53bdeb', eo(inv(t4 + 0.3, t4 + 0.6, t)), 5);
  c.fillStyle = '#202c33'; c.fillRect(0, SH - 110, SW, 110); rr(c, 20, SH - 92, SW - 120, 70, 35); c.fillStyle = '#2a3942'; c.fill(); T(c, 'Хабарлама', 50, SH - 56, { size: 24, w: 500, col: '#8696a0', align: 'left' });
  c.fillStyle = '#25d366'; c.beginPath(); c.arc(SW - 54, SH - 57, 36, 0, 7); c.fill();
}


const NOTI = [[7, 'Жаңа өтінім', 'Жөндеу: ванна бөлмесі, бағасы?'], [8, 'Жаңа жазылу', 'Қабылдауға: ертең 10:00'], [9, 'Жаңа өтінім', 'Сәлеметсіз бе, тапсырыс берейін'], [11, 'Жаңа жазылу', 'Сенбі, 12:30 бос па?']];
function scrLock(c, t) {
  const g = c.createLinearGradient(0, 0, 0, SH); g.addColorStop(0, '#0a1230'); g.addColorStop(.6, '#05081a'); g.addColorStop(1, '#020309'); c.fillStyle = g; c.fillRect(0, 0, SW, SH);
  const rg = c.createRadialGradient(SW * .7, 260, 10, SW * .7, 260, 360); rg.addColorStop(0, 'rgba(80,120,255,.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = rg; c.fillRect(0, 0, SW, SH);
  statusBar(c, true);
  const p = eio(inv(SC[6] + 0.15, ws(6, 6), t)); const mins = Math.round(lerp(23 * 60 + 2, 27 * 60 + 14, p)) % (24 * 60);
  const hh = String(Math.floor(mins / 60)).padStart(2, '0'), mm = String(mins % 60).padStart(2, '0');
  T(c, 'түн', SW / 2, 150, { size: 26, w: 600, col: '#a9b8ff' });
  T(c, hh + ':' + mm, SW / 2, 250, { size: 150, w: 700, col: '#eef1ff' });
  let row = 0;
  for (let k = NOTI.length - 1; k >= 0; k--) {
    const t0 = ws(6, NOTI[k][0]) - 0.1; const a = eo(inv(t0, t0 + 0.3, t)); if (a <= 0) continue;
    const y = 400 + row * 150 + (1 - a) * -60; row++;
    c.save(); c.globalAlpha = a; rr(c, 22, y, SW - 44, 136, 30); c.fillStyle = 'rgba(255,255,255,.14)'; c.fill();
    if (t - t0 < 0.5) { c.strokeStyle = `rgba(43,255,136,${1 - (t - t0) * 2})`; c.lineWidth = 4; c.stroke(); }
    waIcon(c, 70, y + 48, 24); T(c, 'WHATSAPP', 106, y + 36, { size: 18, w: 700, col: '#c6cbe0', align: 'left' }); T(c, 'қазір', SW - 44, y + 36, { size: 18, w: 600, col: '#c6cbe0', align: 'right' });
    T(c, NOTI[k][1], 106, y + 72, { size: 27, w: 800, col: '#fff', align: 'left' }); T(c, NOTI[k][2], 40, y + 110, { size: 22, w: 500, col: '#dfe3f3', align: 'left', maxW: SW - 80 });
    c.restore();
  }
  rr(c, SW / 2 - 70, SH - 30, 140, 8, 4); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill();
}
function drawNight(c, t) {
  const a = eo(inv(SC[6], SC[6] + 0.5, t));
  // moon + stars
  c.save(); c.globalAlpha = a; c.shadowColor = '#cfe0ff'; c.shadowBlur = 40; c.fillStyle = '#e9efff'; c.beginPath(); c.arc(170, 300, 62, 0, 7); c.fill(); c.shadowBlur = 0; c.fillStyle = '#04060a'; c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(198, 282, 54, 0, 7); c.fill(); c.restore();
  for (let i = 0; i < 26; i++) { const x = hash(i + 40) * W, y = 140 + hash(i + 70) * 600; const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + hash(i)) * 3 + i)); c.fillStyle = `rgba(255,255,255,${0.6 * tw * a})`; c.beginPath(); c.arc(x, y, 1.5 + hash(i + 2) * 2.5, 0, 7); c.fill(); }
  // zzz
  for (let k = 0; k < 3; k++) { const u = ((t - SC[6]) * 0.6 + k / 3) % 1; if (t > ws(6, 4)) break; T(c, 'z', 880 + u * 60, 420 - u * 160, { size: 40 + u * 30, w: 800, col: '#a9b8ff', alpha: Math.sin(u * Math.PI) * a }); }
  // 24/7 badge
  const b = inv(ws(6, 9) - 0.1, ws(6, 9) + 0.25, t); if (b > 0) { c.save(); c.translate(860, 330); const s = back(b); c.scale(s, s); c.shadowColor = G; c.shadowBlur = 40; rr(c, -120, -62, 240, 124, 62); c.fillStyle = G; c.fill(); c.shadowBlur = 0; T(c, '24/7', 0, 3, { size: 72, w: 900, col: '#04110a' }); c.restore(); }
}

// ---------- background ----------
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
const GHOST = ['404', '−1', 'GOOGLE', '?', '24', 'САЙТ', '03:14', '8+', '✓', '₸', '↓'];
function drawBG(t, si) {
  B.fillStyle = '#04060a'; B.fillRect(0, 0, W, H);
  const k = inv(SC[si], SC[si] + 0.35, t), prev = ACC[Math.max(0, si - 1)], col = ACC[si];
  for (const [c2, a] of [[prev, 1 - k], [col, k]]) { if (a <= 0) continue; const g = B.createRadialGradient(540, 760, 40, 540, 760, 900); g.addColorStop(0, hexA(c2, .34 * a)); g.addColorStop(.55, hexA(c2, .09 * a)); g.addColorStop(1, 'rgba(0,0,0,0)'); B.fillStyle = g; B.fillRect(0, 0, W, H); }
  // ghost text
  B.save(); B.globalAlpha = 0.07 * eo(inv(SC[si], SC[si] + 0.5, t)); B.font = '900 520px ID'; B.textAlign = 'center'; B.textBaseline = 'middle'; B.lineWidth = 3; B.strokeStyle = '#fff';
  const gtx = GHOST[si]; let sz = 520; while (B.measureText(gtx).width > 1500) { sz -= 20; B.font = `900 ${sz}px ID`; }
  B.strokeText(gtx, 540 + (t - SC[si]) * -30, 760); B.restore();
  // perspective floor grid
  B.save(); B.strokeStyle = hexA(col, 0.16); B.lineWidth = 2; const hy = 1180;
  for (let i = -12; i <= 12; i++) { B.beginPath(); B.moveTo(540 + i * 30, hy); B.lineTo(540 + i * 260, H); B.stroke(); }
  const off = (t * 0.8) % 1; for (let i = 0; i < 14; i++) { const z = (i + off) / 14, y = hy + Math.pow(z, 2.2) * (H - hy); B.globalAlpha = z; B.beginPath(); B.moveTo(0, y); B.lineTo(W, y); B.stroke(); }
  B.restore();
  const fg = B.createLinearGradient(0, hy - 80, 0, hy + 140); fg.addColorStop(0, 'rgba(4,6,10,1)'); fg.addColorStop(1, 'rgba(4,6,10,0)'); B.fillStyle = fg; B.fillRect(0, hy - 80, W, 220);
  // dust
  for (let i = 0; i < 60; i++) { const x = hash(i) * W, y = (hash(i + 99) * H - t * (20 + hash(i + 7) * 50)) % H, yy = y < 0 ? y + H : y; B.fillStyle = `rgba(255,255,255,${0.05 + hash(i + 3) * 0.18})`; B.beginPath(); B.arc(x, yy, 1 + hash(i + 5) * 2.5, 0, 7); B.fill(); }
}

// ---------- 3D layout per scene ----------
function hideAll() { MP.userData.scr.visible = true; for (const p of phones) p.visible = false; for (const m of tiles) m.visible = false; for (const c of cards) c.visible = false; for (const c of coins) c.visible = false; }
function std(p, x, y, z, rx, ry, rz) { p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, ry, rz); }
function setCam(x, y, z, lx, ly, lz, fov = 35) { camera.position.set(x, y, z); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(lx, ly, lz); }
function lights(col, i1 = 30) { pl1.color.set(col); pl1.intensity = i1; pl1.position.set(-2.5, 1.5, 2); pl2.color.set(col); pl2.intensity = i1 * .6; pl2.position.set(2.5, -1, 1.5); }

function layout3D(t, si) {
  hideAll(); const lt = t - SC[si]; const u = MP.userData; let upd = false;
  lights(ACC[si]);
  setCam(0, 0.5, 7, 0, 0.5, 0);
  if (si === 0) {
    const a = eo5(inv(0, 0.75, t));
    std(MP, lerp(0.8, 0, a), 0.5 + lerp(-0.6, 0, a), lerp(-7, 0, a), lerp(0.5, 0.06, a), lerp(2.8, -0.18, a) + Math.sin(t * 1.3) * 0.05, lerp(0.5, 0.04, a));
    const sh = (t > 1.2 && t < 1.45) ? 0.035 : 0; MP.position.x += Math.sin(t * 80) * sh;
    pl1.intensity = 40 + 25 * Math.sin(t * 9); scr404(u.c, t); upd = true;
    setCam(0, 0.13, lerp(6.3, 5.85, t / 2.3), 0, 0.13, 0);
  } else if (si === 2) {
    const a = eo5(inv(SC[2], SC[2] + 0.55, t));
    std(MP, 0, 0.5 + (1 - a) * -3.5, 0, (1 - a) * 0.6 + 0.04, Math.sin(lt * 0.9) * 0.16, (1 - a) * -0.2);
    scrSearch(u.c, t); upd = true; setCam(0, 0.13, lerp(6.1, 5.75, lt / 4), 0, 0.13, 0);
  } else if (si === 3) {
    const a = eo5(inv(SC[3], SC[3] + 0.5, t)); const vib = t > ARR[3] ? 0.03 * Math.max(0, Math.sin(t * 9)) : 0;
    std(MP, Math.sin(t * 95) * vib * 0.5, 0.5, lerp(-4, 0, a), 0.05, lerp(-1.2, 0.12, a), Math.sin(t * 70) * vib);
    scrChat(u.c, t); upd = true; setCam(0, 0.13, lerp(6.0, 5.5, inv(SC[3], SC[4], t)), 0, 0.13, 0);
  } else if (si === 4) {
    setCam(0, 0.13, 5.85, 0, 0.13, 0);
    for (const m of tiles) {
      const d = m.userData; const p = eo5(inv(SC[4] + 0.1 + d.d, SC[4] + 0.85 + d.d, t)); m.visible = true;
      m.position.set(lerp(d.sx, d.tx, p), lerp(d.sy, d.ty + 0.5, p), lerp(d.sz, 0.058, p)); m.rotation.set(d.rx * (1 - p), d.ry * (1 - p), d.rz * (1 - p));
      const fl = clamp(1 - Math.abs(p - 0.97) * 12); m.material.color.setScalar(1 + fl * 1.6); m.material.opacity = clamp(p * 3);
    }
    const b = eo(inv(15.2, 15.75, t)); if (b > 0) { std(MP, 0, 0.5, lerp(-2.5, 0, b), 0, 0, 0); MP.userData.scr.visible = false; }
  } else if (si === 5) {
    MP.userData.scr.visible = true;
    std(MP, 0, 0.5, 0, 0.03, Math.sin(lt * 0.8) * 0.2, 0);
    scrSite(u.c, t, IMG.aistim, ws(5, 6) + 0.25); upd = true;
    setCam(0, 0.13, lerp(5.85, 5.55, lt / 4.2), 0, 0.13, 0);
  } else if (si === 6) {
    const a = eo5(inv(SC[6], SC[6] + 0.5, t)); const lt6 = t - SC[6];
    std(MP, 0, 0.5 + (1 - a) * 2.5, 0, 0.08 + (1 - a) * -0.5, Math.sin(lt6 * 0.6) * 0.14, 0);
    scrLock(u.c, t); upd = true; setCam(0, 0.13, lerp(6.0, 5.6, lt6 / 5.3), 0, 0.13, 0);
    lights('#3d6bff', 26);
  } else if (si === 7) {
    const p = eio(inv(SC[7], SC[8] + 0.1, t)); const cz = lerp(5.2, -23.5, p);
    setCam(Math.sin(p * 5) * 0.25, 0.45, cz, Math.sin(p * 5 + .4) * 0.2, 0.45, cz - 6, 40);
    camera.rotation.z += Math.sin(p * 4) * 0.05;
    for (let k = 0; k < TUN.length; k++) { const side = k % 2 ? 1 : -1; std(TUN[k], side * 1.0, 0.45 + Math.sin(k * 1.7) * 0.2, -k * 2.25, 0.02, -side * 0.5, side * 0.04); }
    pl1.position.set(0, 1, cz - 2); pl1.intensity = 40; pl2.position.set(0, -1, cz - 6); pl2.intensity = 30;
  } else if (si === 8) {
    const tt = [SC[8] - 0.05, ws(8, 3) - 0.1, ws(8, 5) - 0.1];
    for (let i = 0; i < 3; i++) {
      const a = inv(tt[i], tt[i] + 0.55, t); if (a <= 0) continue; const c = cards[i]; c.visible = true;
      c.position.set(0, 1.42 - i * 0.82, lerp(1.5, 0, eo(a))); c.rotation.set(lerp(-Math.PI / 2, 0, back(a, 1.4)) + Math.sin(t * 1.4 + i) * 0.03, Math.sin(t * 1.1 + i * 2) * 0.08, 0);
      drawCard(c.userData.c, i, t - tt[i]); c.userData.tex.needsUpdate = true;
    }
    pl1.position.set(-2, 2, 3);
  } else if (si === 9) {
    const tp = ws(9, 6) - 0.05;
    for (const m of coins) {
      const d = m.userData, dt = t - tp - 0.08 - d.d; if (dt <= 0) continue; m.visible = true;
      m.position.set(d.vx * dt * 1.4, 0.4 + d.vy * dt * 1.2 - 3.6 * dt * dt, -3 + d.vz * dt);
      m.rotation.set(Math.PI / 2 + d.wx * dt, d.wy * dt, 0.3); m.scale.setScalar(d.s * clamp(dt * 8));
    }
    pl1.color.set('#ffd27a'); pl1.position.set(0, 1.5, 2.5); pl1.intensity = 50;
  } else if (si === 10) {
    const a = eo5(inv(SC[10] + 0.2, SC[10] + 0.8, t));
    std(MP, 0, 0.1 + (1 - a) * -3, 0, 0.06, Math.sin(t * 0.9) * 0.1 + (1 - a) * 0.8, 0);
    scrDM(u.c, t); upd = true; setCam(0, 0.13, 6.7, 0, 0.13, 0);
  }
  if (upd) { sheenIf(u.c, si); u.tex.needsUpdate = true; }
}
function sheenIf(c, si) { if (si !== 5) sheen(c); }

function drawCard(c, i, lt) {
  c.clearRect(0, 0, 1008, 300);
  const g = c.createLinearGradient(0, 0, 1008, 300); g.addColorStop(0, 'rgba(43,255,136,.16)'); g.addColorStop(1, 'rgba(43,255,136,.02)'); c.fillStyle = g; rr(c, 0, 0, 1008, 300, 56); c.fill();
  c.lineWidth = 4; c.strokeStyle = 'rgba(43,255,136,.55)'; rr(c, 3, 3, 1002, 294, 54); c.stroke();
  c.fillStyle = 'rgba(43,255,136,.14)'; c.beginPath(); c.arc(150, 150, 92, 0, 7); c.fill();
  const p = inv(0.35, 0.8, lt); c.fillStyle = '#2bff88'; c.beginPath(); c.arc(150, 150, 64 * back(inv(0.2, 0.5, lt)), 0, 7); c.fill(); check(c, 150, 150, 84, '#04110a', p, 13);
  const L = [['Google-ға қосамын', 'іздегенде сізді табады'], ['Сайт қорғалған', 'бұзудан қорғаныс'], ['Ай сайын төлем — 0 ₸', 'бір рет төлейсіз, сайт сіздікі']][i];
  T(c, L[0], 286, 118, { size: 62, w: 900, col: '#fff', align: 'left', maxW: 690 });
  T(c, L[1], 288, 196, { size: 40, w: 600, col: '#9fe8bd', align: 'left', maxW: 690 });
  // sweep shine
  const s = inv(0.3, 1.1, lt); if (s > 0 && s < 1) { const x = lerp(-300, 1300, s); const sg = c.createLinearGradient(x - 120, 0, x + 120, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.22)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sg; c.fillRect(0, 0, 1008, 300); }
}

// ---------- overlays ----------
function brackets(c, t, col, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 6; const m = 46, L = 90; for (const [x, y, sx, sy] of [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H - m - 260, 1, -1], [W - m, H - m - 260, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * L); c.lineTo(x, y); c.lineTo(x + sx * L, y); c.stroke(); } c.restore(); }

function person(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y - 18 * s, 13 * s, 0, 7); c.fill(); rr(c, x - 17 * s, y - 2 * s, 34 * s, 30 * s, 14 * s); c.fill(); }
function store(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; rr(c, -70, -10, 140, 90, 10); c.fill(); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? col : hexA('#ffffff', .0); c.beginPath(); c.moveTo(-80 + i * 32, -50); c.lineTo(-48 + i * 32, -50); c.lineTo(-48 + i * 32, -18); c.arc(-64 + i * 32, -18, 16, 0, Math.PI); c.closePath(); c.fillStyle = col; c.globalAlpha = i % 2 ? 1 : .55; c.fill(); c.globalAlpha = 1; } c.fillStyle = '#04060a'; rr(c, -22, 22, 44, 58, 6); c.fill(); c.restore(); }
const CL = []; { const r = rng(21); for (let i = 0; i < 13; i++) CL.push({ t0: 2.55 + i * 0.2 + r() * 0.08, x0: 380 + r() * 320, sp: 0.85 + r() * 0.2 }); }
function drawS2(c, t) {
  const a = eo(inv(SC[1], SC[1] + 0.35, t));
  const lx = 70, rx = 590, y = 380, w = 420, h = 520;
  // left card
  c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 60);
  rr(c, lx, y, w, h, 40); c.fillStyle = '#10131a'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#2a2f3a'; c.stroke();
  T(c, 'СІЗ', lx + w / 2, y + 70, { size: 52, w: 900, col: '#cfd4dd' });
  store(c, lx + w / 2, y + 205, 1.15, '#4a505c');
  rr(c, lx + 110, y + 320, 200, 52, 26); c.fillStyle = 'rgba(255,59,74,.15)'; c.fill(); T(c, 'сайт жоқ', lx + 210, y + 347, { size: 28, w: 800, col: R });
  T(c, '0', lx + w / 2, y + 440, { size: 86, w: 900, col: '#5b6270' }); T(c, 'клиент', lx + w / 2, y + 494, { size: 26, w: 600, col: '#5b6270' });
  // right card
  let n = 0; for (const p of CL) if (t >= p.t0 + p.sp) n++;
  const bump = CL.reduce((m, p) => { const d = t - (p.t0 + p.sp); return d >= 0 && d < 0.25 ? Math.max(m, 1 - d / 0.25) : m; }, 0);
  c.save(); c.shadowColor = hexA(G, .55); c.shadowBlur = 50 + bump * 30; rr(c, rx, y, w, h, 40); const gg = c.createLinearGradient(0, y, 0, y + h); gg.addColorStop(0, '#0d2a1b'); gg.addColorStop(1, '#07140d'); c.fillStyle = gg; c.fill(); c.restore();
  c.lineWidth = 4; c.strokeStyle = hexA(G, .8); rr(c, rx, y, w, h, 40); c.stroke();
  T(c, 'БӘСЕКЕЛЕС', rx + w / 2, y + 70, { size: 46, w: 900, col: '#fff' });
  store(c, rx + w / 2, y + 205, 1.15, G);
  rr(c, rx + 100, y + 320, 220, 52, 26); c.fillStyle = 'rgba(43,255,136,.18)'; c.fill(); T(c, 'сайт бар', rx + 190, y + 347, { size: 28, w: 800, col: G }); check(c, rx + 290, y + 346, 26, G, 1, 5);
  c.save(); const sc = 1 + bump * 0.18; c.translate(rx + w / 2, y + 440); c.scale(sc, sc); T(c, '+' + n, 0, 0, { size: 86, w: 900, col: G }); c.restore();
  T(c, 'клиент', rx + w / 2, y + 494, { size: 26, w: 600, col: '#9fe8bd' });
  c.restore();
  // clients flow
  for (const p of CL) {
    const u = (t - p.t0) / p.sp; if (u < 0 || u > 1) continue; const e = eio(u);
    const P0 = [p.x0, 1250], P1 = [250, 700], P2 = [rx + w / 2, y + 200];
    const x = (1 - e) * (1 - e) * P0[0] + 2 * (1 - e) * e * P1[0] + e * e * P2[0], yy = (1 - e) * (1 - e) * P0[1] + 2 * (1 - e) * e * P1[1] + e * e * P2[1];
    const col = e < 0.5 ? '#ffffff' : G; c.save(); c.globalAlpha = clamp(u * 6) * clamp((1 - u) * 5); c.shadowColor = col; c.shadowBlur = 20; person(c, x, yy, 1.7, col); c.restore();
    if (u > 0.35 && u < 0.85) { const k = inv(0.35, 0.85, u); T(c, '−1', lx + w / 2 + 110, y + 380 - k * 110, { size: 54, w: 900, col: R, alpha: 1 - k }); }
  }
}

function drawS5(c, t) {
  const p = eio(inv(SC[4] + 0.05, 15.9, t));
  c.save(); c.translate(540, 765);
  c.strokeStyle = 'rgba(43,255,136,.15)'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 500, 0, 7); c.stroke();
  for (let i = 0; i < 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI * 2; const on = i / 24 <= p; c.strokeStyle = on ? G : 'rgba(255,255,255,.15)'; c.lineWidth = i % 6 ? 4 : 8; c.beginPath(); c.moveTo(Math.cos(a) * 470, Math.sin(a) * 470); c.lineTo(Math.cos(a) * (i % 6 ? 448 : 432), Math.sin(a) * (i % 6 ? 448 : 432)); c.stroke(); }
  c.shadowColor = G; c.shadowBlur = 30; c.strokeStyle = G; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 500, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); c.stroke();
  const hx = Math.cos(-Math.PI / 2 + p * Math.PI * 2) * 500, hy = Math.sin(-Math.PI / 2 + p * Math.PI * 2) * 500; c.fillStyle = '#fff'; c.beginPath(); c.arc(hx, hy, 14, 0, 7); c.fill();
  c.restore();
}
function drawS5top(c, t) {
  const p = eio(inv(SC[4] + 0.05, 15.9, t)); const done = inv(15.9, 16.1, t);
  const hrs = Math.floor(p * 24); const a = eo(inv(SC[4], SC[4] + 0.3, t));
  c.save(); c.globalAlpha = a;
  if (done <= 0) { T(c, String(hrs).padStart(2, '0') + ':00', 540, 205, { size: 96, w: 900, col: '#fff', shadow: 20 }); }
  else { const s = back(done); c.translate(540, 205); c.scale(s, s); rr(c, -230, -62, 460, 124, 62); c.fillStyle = G; c.fill(); T(c, 'ДАЙЫН', -24, 2, { size: 74, w: 900, col: '#04110a' }); check(c, 160, 0, 60, '#04110a', 1, 11); }
  c.restore();
}
function callout(c, t, t0, x, y, txt, side, px, py) {
  const a = inv(t0, t0 + 0.3, t); if (a <= 0) return; const e = back(a);
  c.save(); c.globalAlpha = clamp(a * 2);
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(px, py); c.lineTo(lerp(px, x + (side < 0 ? 250 : -10), eo(a)), y); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 9, 0, 7); c.fill();
  c.translate(x + (side < 0 ? 0 : 0), y); c.scale(e, e); c.font = '800 38px ID'; const w = c.measureText(txt).width + 50;
  const bx = side < 0 ? 250 - w : -10; rr(c, bx, -36, w, 72, 36); c.fillStyle = 'rgba(10,14,20,.9)'; c.fill(); c.strokeStyle = hexA(G, .9); c.lineWidth = 3; c.stroke();
  T(c, txt, bx + w / 2, 1, { size: 38, w: 800, col: '#fff' }); c.restore();
}
function drawS6(c, t) {
  callout(c, t, ws(5, 0) - 0.05, 50, 420, 'Қызметтер', -1, 380, 470);
  callout(c, t, ws(5, 1) - 0.05, 790, 640, 'Бағалар', 1, 700, 690);
  callout(c, t, ws(5, 2) - 0.05, 50, 880, 'Фотолар', -1, 380, 930);
  const nt = ws(5, 6) + 0.25; const a = inv(nt + 0.1, nt + 0.9, t);
  if (a > 0 && a < 1) T(c, '+1 өтінім', 800, 1000 - a * 120, { size: 58, w: 900, col: G, alpha: a < .7 ? 1 : (1 - a) / .3, shadow: 20 });
}
function drawS7(c, t) {
  const a = eo(inv(SC[7], SC[7] + 0.4, t));
  c.save(); c.globalAlpha = a;
  T(c, 'МЕН ЖАСАҒАН', 540, 230, { size: 60, w: 800, col: '#cfc6ff', shadow: 20 });
  T(c, 'САЙТТАР', 540, 318, { size: 118, w: 900, col: '#fff', shadow: 24 });
  c.restore();
  // speed streaks
  const p = eio(inv(SC[7], SC[8] + 0.1, t)); const sp = Math.sin(p * Math.PI);
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const ang = hash(i) * Math.PI * 2, d0 = (hash(i + 4) + t * 1.6) % 1; const r0 = 120 + d0 * 900, r1 = r0 + 60 + sp * 220; c.strokeStyle = `rgba(160,140,255,${0.25 * sp * d0})`; c.lineWidth = 2; c.beginPath(); c.moveTo(540 + Math.cos(ang) * r0, 860 + Math.sin(ang) * r0); c.lineTo(540 + Math.cos(ang) * r1, 860 + Math.sin(ang) * r1); c.stroke(); } c.restore();
  const n = Math.min(10, Math.floor(1 + p * 11));
  rr(c, 380, 1430, 320, 86, 43); c.fillStyle = 'rgba(124,77,255,.25)'; c.fill(); c.strokeStyle = '#7c4dff'; c.lineWidth = 3; c.stroke();
  T(c, `${n}${n >= 10 ? '+' : ''} САЙТ`, 540, 1474, { size: 46, w: 900 });
}
function drawS8(c, t) { const a = eo(inv(SC[8], SC[8] + 0.4, t)); T(c, 'БОНУС', 540, 215, { size: 70, w: 900, col: G, alpha: a, shadow: 20 }); T(c, 'бәрі бағаның ішінде', 540, 290, { size: 40, w: 600, col: '#cfe', alpha: a }); }

const shard = document.createElement('canvas'); shard.width = 900; shard.height = 220; { const c = shard.getContext('2d'); T(c, '200 000 ₸', 450, 115, { size: 170, w: 900, col: '#fff' }); }
function drawS9(c, t) {
  const t0 = ws(9, 0) - 0.05, t1 = ws(9, 1) - 0.05, ts = ws(9, 4), tn = ws(9, 5) - 0.05, tp = ws(9, 6) - 0.05;
  T(c, 'БАҒАСЫ', 540, 330, { size: 64, w: 800, col: '#e8dcc0', alpha: eo(inv(t0, t0 + 0.3, t)) * (1 - inv(tp, tp + 0.2, t)) });
  const a = inv(t1, t1 + 0.3, t);
  if (a > 0 && t < ts + 0.12) { c.save(); c.translate(540, 700); c.scale(back(a), back(a)); c.drawImage(shard, -450, -110); c.restore(); }
  if (t >= ts - 0.05 && t < ts + 0.12) { const p = inv(ts - 0.05, ts + 0.08, t); c.save(); c.strokeStyle = R; c.lineWidth = 16; c.lineCap = 'round'; c.shadowColor = R; c.shadowBlur = 30; c.beginPath(); c.moveTo(120, 760); c.lineTo(lerp(120, 960, p), lerp(760, 640, p)); c.stroke(); c.restore(); }
  if (t >= ts + 0.12) { const dt = t - ts - 0.12; const r = rng(3); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const vx = (r() - .5) * 900, vy = -200 - r() * 500, w = (r() - .5) * 9; const x = 540 - 450 + i * 100 + 50 + vx * dt, y = 700 - 110 + j * 73 + 36 + vy * dt + 1600 * dt * dt; c.save(); c.globalAlpha = clamp(1 - dt * 1.3); c.translate(x, y); c.rotate(w * dt); c.drawImage(shard, i * 100, j * 73, 100, 74, -50, -37, 100, 74); c.restore(); } }
  T(c, 'небәрі', 540, 560, { size: 58, w: 700, col: '#fff', alpha: eo(inv(tn, tn + 0.25, t)) });
  const b = inv(tp, tp + 0.35, t);
  if (b > 0) {
    { const rg = c.createRadialGradient(540, 760, 50, 540, 760, 520); rg.addColorStop(0, `rgba(0,0,0,${.55 * clamp(b * 3)})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = rg; c.fillRect(0, 300, W, 900); }
    const s = lerp(2.6, 1, back(b, 1.3)); c.save(); c.translate(540, 760); c.scale(s, s); c.lineWidth = 14; c.strokeStyle = 'rgba(40,20,0,.85)'; c.lineJoin = 'round'; c.font = '900 200px ID'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText('50 000', 0, 0);
    c.shadowColor = 'rgba(255,190,50,.8)'; c.shadowBlur = 60; c.font = '900 200px ID'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const g = c.createLinearGradient(0, -100, 0, 100); g.addColorStop(0, '#fff6cf'); g.addColorStop(.45, '#ffc83d'); g.addColorStop(1, '#d98a0c'); c.fillStyle = g; c.fillText('50 000', 0, 0); c.restore();
    T(c, 'теңге', 540, 905, { size: 64, w: 800, col: Y, alpha: clamp(b * 2) });
    const sw = inv(tp, tp + 0.6, t); if (sw < 1) { c.save(); c.strokeStyle = `rgba(255,210,100,${1 - sw})`; c.lineWidth = 20 * (1 - sw); c.beginPath(); c.arc(540, 760, 120 + sw * 700, 0, 7); c.stroke(); c.restore(); }
    const pa = eo(inv(tp + 0.5, tp + 0.9, t)); if (pa > 0) { c.save(); c.globalAlpha = pa; c.translate(0, (1 - pa) * 30); rr(c, 200, 1010, 680, 84, 42); c.fillStyle = 'rgba(255,200,61,.12)'; c.fill(); c.strokeStyle = 'rgba(255,200,61,.6)'; c.lineWidth = 3; c.stroke(); T(c, 'Сайт · 1 күнде · кілтпен', 540, 1053, { size: 38, w: 700, col: '#ffe7a8' }); c.restore(); }
  }
}
function drawS10(c, t) {
  const a1 = inv(ws(10, 0) - 0.08, ws(10, 0) + 0.2, t), a2 = inv(ws(10, 1) - 0.08, ws(10, 1) + 0.2, t);
  if (a1 > 0) { c.save(); c.translate(540, 220); const s = back(a1); c.scale(s, s); T(c, 'ТОЛЫҒЫРАҚ', 0, 0, { size: 100, w: 900, col: '#fff', shadow: 24 }); c.restore(); }
  if (a2 > 0) { c.save(); c.translate(540, 340); const s = back(a2); c.scale(s, s); const g = c.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#ffb52e'); c.font = '900 118px ID'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(255,180,40,.7)'; c.shadowBlur = 40; c.fillStyle = g; c.fillText('ТӨМЕНДЕ', 0, 0); c.restore(); }
  // chevrons
  const ca = inv(ws(10, 1), ws(10, 1) + 0.3, t);
  if (ca > 0) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6) - i * 0.18) % 1; const al = Math.max(0, Math.sin(ph * Math.PI)) * ca; c.save(); c.globalAlpha = al; c.strokeStyle = Y; c.lineWidth = 14; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = Y; c.shadowBlur = 20; const y = 1612 + i * 46 + ph * 18; c.beginPath(); c.moveTo(480, y); c.lineTo(540, y + 40); c.lineTo(600, y); c.stroke(); c.restore(); }
  const pa = eo(inv(ws(10, 1) + 0.3, ws(10, 1) + 0.7, t)); if (pa > 0) { c.save(); c.globalAlpha = pa; rr(c, 290, 1500, 500, 80, 40); c.fillStyle = '#2bff88'; c.fill(); T(c, 'Сайт · 50 000 ₸ · 1 күн', 540, 1541, { size: 34, w: 800, col: '#04110a' }); c.restore(); }
}

// ---------- subtitles ----------
const SUB = [
  [0, [['БИЗНЕСІҢІЗ БАР,', 0, 1, 1, Wh], ['бірақ', 2, 2, 0, Wh], ['САЙТЫҢЫЗ ЖОҚ ПА?', 3, 5, 1, R]]],
  [1, [['Онда', 0, 0, 0, Wh], ['КЛИЕНТТЕРІҢІЗ', 1, 1, 1, Wh], ['дәл қазір', 2, 3, 0, Wh], ['БӘСЕКЕЛЕСІҢІЗГЕ', 4, 4, 1, Wh], ['КЕТІП ЖАТЫР', 5, 6, 1, R]]],
  [2, [['Адамдар', 0, 0, 0, Wh], ['GOOGLE мен 2ГИС-тен', 1, 4, 1, Wh], ['іздейді де,', 5, 6, 0, Wh], ['САЙТЫ БАР', 7, 8, 1, G], ['компанияға', 9, 9, 0, Wh], ['СЕНЕДІ', 10, 10, 1, G]]],
  [3, [['Ал сіз күні бойы', 0, 3, 0, Wh], ['«БАҒАСЫ ҚАНША?»', 4, 5, 1, R], ['деген сұраққа', 6, 7, 0, Wh], ['ЖАУАП БЕРІП ОТЫРСЫЗ', 8, 10, 1, Wh]]],
  [4, [['Мен', 0, 0, 0, Wh], ['БІР КҮНДЕ', 1, 2, 1, G], ['сіздің бизнесіңізге', 3, 4, 0, Wh], ['САЙТ ЖАСАЙМЫН', 5, 6, 1, Wh]]],
  [5, [['ҚЫЗМЕТТЕР,', 0, 0, 1, Wh], ['БАҒАЛАР,', 1, 1, 1, Wh], ['ФОТОЛАР', 2, 2, 1, Wh], ['және бір батырмамен', 3, 5, 0, Wh], ['WHATSAPP-ҚА ӨТІНІМ', 6, 7, 1, G]]],
  [6, [['Түнде ұйықтап жатсаңыз да,', 0, 3, 0, Wh], ['САЙТ ЖҰМЫС ІСТЕЙДІ', 4, 6, 1, G], ['ӨТІНІМДЕР,', 7, 7, 1, Wh], ['ЖАЗЫЛУЛАР', 8, 8, 1, Wh], ['ТӘУЛІК БОЙЫ', 9, 10, 1, G], ['келе береді', 11, 12, 0, Wh]]],
];
const CH = [];
for (const [l, arr] of SUB) arr.forEach((ch, i) => { CH.push({ txt: ch[0], l, big: ch[3], col: ch[4], t0: (l === 0 && i === 0) ? 0 : ws(l, ch[1]) - 0.06 }); });
for (let i = 0; i < CH.length; i++) { const n = CH[i + 1]; const end = LINE[CH[i].l][1] + 0.2; CH[i].t1 = n && n.l === CH[i].l ? n.t0 : Math.min(end, n ? n.t0 : 99); }
function drawSubs(c, t) {
  const i = CH.findIndex(ch => t >= ch.t0 && t < ch.t1); if (i < 0) return;
  const ch = CH[i]; const a = inv(ch.t0, ch.t0 + 0.15, t);
  const prev = CH[i - 1]; const stack = ch.big && prev && !prev.big && prev.l === ch.l;
  const y = 1440;
  if (stack) T(c, prev.txt, 540, y - 96, { size: 56, w: 700, col: 'rgba(255,255,255,.88)', shadow: 16, stroke: 8, maxW: 900 });
  c.save(); const s = ch.big ? lerp(0.72, 1, back(a, 2.2)) : lerp(0.85, 1, eo(a)); c.translate(540, y); c.scale(s, s);
  if (a < 1) c.filter = `blur(${(1 - a) * 12}px)`;
  if (ch.big) T(c, ch.txt, 0, 0, { size: 104, w: 900, col: ch.col, shadow: 26, stroke: 12, maxW: 940 });
  else T(c, ch.txt, 0, 0, { size: 66, w: 700, col: '#fff', shadow: 18, stroke: 9, maxW: 920 });
  c.restore();
}

// ---------- compose ----------
const CUTS = SC.slice(1, 11);
window.renderAt = (t) => {
  const si = sceneOf(t);
  drawBG(t, si);
  if (si === 4) drawS5(B, t);
  layout3D(t, si); renderer.render(scene, camera);
  O.clearRect(0, 0, W, H);
  if (si === 0) brackets(O, t, R, 0.5 + 0.5 * Math.sin(t * 9));
  if (si === 1) drawS2(O, t);
  if (si === 3) { // flying question bubbles
    for (let k = 0; k < 8; k++) { const t0 = 10.0 + k * 0.42; const u = inv(t0, t0 + 1.4, t); if (u <= 0 || u >= 1) continue; const side = k % 2 ? 1 : -1; const x = 540 + side * (230 + eo(u) * 120), y = 380 + (k * 137) % 700 - u * 80; O.save(); O.globalAlpha = Math.sin(u * Math.PI); O.translate(x, y); O.rotate(side * 0.08); O.font = '800 36px ID'; const w = O.measureText('Бағасы қанша?').width + 44; rr(O, -w / 2, -34, w, 68, 22); O.fillStyle = k % 3 ? '#1f2c33' : R; O.fill(); T(O, MSG[k % 8], 0, 1, { size: 36, w: 800, maxW: w - 30 }); O.restore(); }
  }
  if (si === 4) drawS5top(O, t);
  if (si === 5) drawS6(O, t);
  if (si === 6) drawNight(O, t);
  if (si === 7) drawS7(O, t);
  if (si === 8) drawS8(O, t);
  if (si === 9) drawS9(O, t);
  if (si === 10) drawS10(O, t);
  drawSubs(O, t);
  // composite with punch zoom + shake
  let z = 1, sx = 0, sy = 0;
  for (const tc of [0, ...CUTS]) { const d = t - tc; if (d >= 0 && d < 0.3) z = Math.max(z, 1 + 0.07 * (1 - eo(d / 0.3))); }
  const imp = [ws(9, 6) - 0.05, 1.2, ws(9, 4)]; for (const ti of imp) { const d = t - ti; if (d >= 0 && d < 0.3) { const k = 1 - d / 0.3; sx += Math.sin(t * 97) * 14 * k; sy += Math.cos(t * 83) * 14 * k; } }
  F.save(); F.fillStyle = '#000'; F.fillRect(0, 0, W, H); F.translate(540 + sx, 960 + sy); F.scale(z, z); F.translate(-540, -960);
  F.drawImage(bgc, 0, 0); F.drawImage(glc, 0, 0); F.drawImage(ovc, 0, 0); F.restore();
  // glitch slices at hook and big cuts
  const gl = (t < 0.28) || (t > 1.18 && t < 1.36) || (t > SC[4] && t < SC[4] + 0.12) || (t > SC[1] && t < SC[1] + 0.1);
  if (gl) { const r = rng(Math.floor(t * 30) + 5); for (let k = 0; k < 9; k++) { const y = r() * H, h = 10 + r() * 90, dx = (r() - .5) * 90; F.drawImage(fin, 0, y, W, h, dx, y, W, h); } F.save(); F.globalCompositeOperation = 'lighter'; F.globalAlpha = 0.35; F.drawImage(fin, 8, 0); F.restore(); }
  // flash at cuts
  for (const tc of CUTS) { const d = t - tc; if (d >= 0 && d < 0.16) { F.fillStyle = `rgba(255,255,255,${0.35 * (1 - d / 0.16)})`; F.fillRect(0, 0, W, H); } }
  // vignette
  const vg = F.createRadialGradient(540, 900, 500, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); F.fillStyle = vg; F.fillRect(0, 0, W, H);
  // grain
  F.save(); F.globalAlpha = 0.05; F.globalCompositeOperation = 'overlay'; F.drawImage(GR[Math.floor(t * 30) % 4], 0, 0, W, H); F.restore();
  return fin.toDataURL('image/jpeg', 0.93);
};
window.ready = true;
