import * as THREE from './three.module.min.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* ---------- palette ---------- */
export const C = {
  porcelain: 0xf5f3ef, cherry: 0x7a1328, roast: 0x2b1b17, crema: 0xc8915a,
  espresso: 0x3a2116, milk: 0xf1e6d8, matcha: 0x7d9a4a, amber: 0xb5651d,
  cobalt: 0x2f4e9e, gold: 0xd39a4c
};

/* ---------- shared materials ---------- */
const M = {
  porcelain: () => new THREE.MeshPhysicalMaterial({ color: C.porcelain, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 }),
  glaze: (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .18, clearcoat: 1, clearcoatRoughness: .05 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: .02, thickness: .06, ior: 1.5, side: THREE.DoubleSide, specularIntensity: 1 }),
  ice: () => new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, transmission: .92, roughness: .18, thickness: .4, ior: 1.31, transparent: true }),
  bake: (c, r = .62) => new THREE.MeshStandardMaterial({ color: c, roughness: r })
};

/* ---------- latte art canvas ---------- */
export function latteCanvas(kind = 'rosetta', size = 512) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const draw = (p = 1) => paintLatte(cv.getContext('2d'), size, kind, p);
  draw(1);
  return { cv, tex, draw };
}

function paintLatte(g, s, kind, p) {
  const c = s / 2;
  g.clearRect(0, 0, s, s);
  const base = g.createRadialGradient(c, c, s * .05, c, c, s * .5);
  if (kind === 'crema') {
    base.addColorStop(0, '#c98a4e'); base.addColorStop(.6, '#a8642f'); base.addColorStop(1, '#5e2e14');
  } else if (kind === 'black') {
    base.addColorStop(0, '#4a2a18'); base.addColorStop(1, '#22120a');
  } else if (kind === 'tea') {
    base.addColorStop(0, '#d9b48a'); base.addColorStop(1, '#b98a5c');
  } else {
    base.addColorStop(0, '#b97a45'); base.addColorStop(.75, '#8c5128'); base.addColorStop(1, '#5a2e14');
  }
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  // crema speckle
  for (let i = 0; i < 900; i++) {
    const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * c;
    g.fillStyle = `rgba(${kind === 'tea' ? '255,240,220' : '60,25,10'},${Math.random() * .12})`;
    g.fillRect(c + Math.cos(a) * r, c + Math.sin(a) * r, 2, 2);
  }
  if (kind === 'crema' || kind === 'black' || kind === 'tea') return;
  const milk = '#f6ecdf';
  g.save(); g.translate(c, c);
  const k = Math.min(1, p);
  g.fillStyle = milk; g.strokeStyle = milk;
  if (kind === 'heart') {
    g.scale(k, k);
    heart(g, 0, s * .02, s * .26);
  } else if (kind === 'tulip') {
    const n = 3;
    for (let i = 0; i < n; i++) {
      const t = Math.min(1, Math.max(0, p * n - i));
      if (!t) continue;
      const y = s * (.14 - i * .13), w = s * (.2 - i * .035) * t;
      g.beginPath(); g.ellipse(0, y, w, w * .62, 0, Math.PI, 0); g.ellipse(0, y, w, w * .3, 0, 0, Math.PI); g.fill();
    }
    if (p > .9) { g.lineWidth = s * .012; g.beginPath(); g.moveTo(0, -s * .26); g.lineTo(0, s * .26); g.stroke(); }
  } else { // rosetta
    const leaves = 9;
    for (let i = 0; i < leaves; i++) {
      const t = Math.min(1, Math.max(0, p * leaves - i));
      if (!t) continue;
      const y = s * (.26 - i * .054), w = s * (.27 - i * .02) * t;
      g.beginPath(); g.moveTo(-w, y - s * .02);
      g.quadraticCurveTo(0, y + s * .11, w, y - s * .02);
      g.quadraticCurveTo(0, y + s * .02, -w, y - s * .02); g.fill();
    }
    if (p > .95) { g.lineWidth = s * .016; g.beginPath(); g.moveTo(0, -s * .2); g.lineTo(0, s * .3); g.stroke(); heart(g, 0, -s * .24, s * .075); }
  }
  g.restore();
}
function heart(g, x, y, r) {
  g.beginPath(); g.moveTo(x, y + r * .9);
  g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .7, y - r * 1.2, x, y - r * .45);
  g.bezierCurveTo(x + r * .7, y - r * 1.2, x + r * 1.5, y - r * .1, x, y + r * .9); g.fill();
}

/* ---------- pieces ---------- */
function lathe(pts, mat, seg = 72) {
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat);
  m.castShadow = true; return m;
}
function saucer(color = C.cherry, r = 1) {
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .35, clearcoatRoughness: .2, envMapIntensity: .55 });
  return lathe([[0, 0], [.5 * r, 0], [.92 * r, .05], [1 * r, .1], [.97 * r, .115], [.55 * r, .06], [0, .06]], mat);
}
function contactShadow(r = 1.1, o = .38) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(20,10,6,${o})`); gr.addColorStop(1, 'rgba(20,10,6,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = .002; m.renderOrder = -1; m.userData.noBox = true; return m;
}

/* ceramic cup with latte art */
export function cup({ art = 'rosetta', scale = 1, saucerColor = C.cherry, cupColor = C.porcelain } = {}) {
  const g = new THREE.Group();
  const s = saucer(saucerColor, 1);
  const c = new THREE.Group();
  const prof = [[0, 0], [.36, 0], [.41, .025], [.47, .2], [.56, .52], [.62, .78], [.615, .8], [.595, .8], [.57, .77], [.5, .5], [.4, .16], [.36, .1], [0, .1]];
  c.add(lathe(prof, M.glaze(cupColor)));
  const h = new THREE.Mesh(new THREE.TorusGeometry(.19, .045, 18, 40, Math.PI * 1.25), M.glaze(cupColor));
  h.position.set(.66, .45, 0); h.rotation.z = -Math.PI * .62; h.castShadow = true; c.add(h);
  const L = latteCanvas(art);
  const top = new THREE.Mesh(new THREE.CircleGeometry(.548, 64), new THREE.MeshPhysicalMaterial({ map: L.tex, roughness: .55, clearcoat: .35 }));
  top.rotation.x = -Math.PI / 2; top.position.y = .685; c.add(top);
  c.position.y = .06; g.add(s, c, contactShadow(1.15));
  g.scale.setScalar(scale);
  g.userData.latte = L; g.userData.top = top;
  return g;
}

/* iced drink in glass */
export function icedGlass({ bottom = C.milk, top = C.espresso, split = .55, fill = .82, ice = 4, straw = C.cherry, garnish = null } = {}) {
  const g = new THREE.Group();
  const H = 1.55, R1 = .5, R0 = .41;
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(R1, R0, H, 64, 1, true), M.glass());
  glass.position.y = H / 2 + .05;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, .07, 64), M.glass()); base.position.y = .035;
  // liquid with vertex gradient
  const lh = H * fill;
  const lg = new THREE.CylinderGeometry(R0 + (R1 - R0) * fill - .025, R0 - .025, lh, 48, 24);
  const col = [], ca = new THREE.Color(bottom), cb = new THREE.Color(top), tmp = new THREE.Color();
  const pos = lg.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) + lh / 2) / lh;
    const k = THREE.MathUtils.smoothstep(t, split - .12, split + .12);
    tmp.copy(ca).lerp(cb, k); col.push(tmp.r, tmp.g, tmp.b);
  }
  lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const liquid = new THREE.Mesh(lg, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .28, clearcoat: .4 }));
  liquid.position.y = lh / 2 + .07;
  g.add(liquid, glass, base);
  const im = M.ice();
  for (let i = 0; i < ice; i++) {
    const cube = new THREE.Mesh(new RoundedBoxGeometry(.27, .27, .27, 3, .06), im);
    const a = i / ice * 6.283 + .4;
    cube.position.set(Math.cos(a) * .2, lh - .05 + (i % 2) * .12, Math.sin(a) * .2);
    cube.rotation.set(i * .7, i * 1.3, i * .4); g.add(cube);
  }
  if (straw) {
    const st = new THREE.Mesh(new THREE.CylinderGeometry(.034, .034, 2, 16), M.glaze(straw));
    st.position.set(.14, 1.25, -.05); st.rotation.z = -.22; g.add(st);
  }
  if (garnish) garnish(g, lh);
  g.add(contactShadow(.85, .3));
  return g;
}

/* Kazakh piala */
export function piala({ liquid = 'tea' } = {}) {
  const g = new THREE.Group();
  const prof = [[0, 0], [.27, 0], [.3, .03], [.32, .07], [.58, .42], [.64, .5], [.635, .52], [.61, .52], [.55, .44], [.3, .1], [0, .1]];
  g.add(lathe(prof, M.porcelain()));
  const blue = M.glaze(C.cobalt);
  const ring = (r, y, t) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 10, 80), blue); m.rotation.x = Math.PI / 2; m.position.y = y; g.add(m); };
  ring(.632, .512, .016); ring(.565, .42, .009); ring(.31, .05, .012);
  // ornament dots
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * 6.283, d = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), blue);
    d.position.set(Math.cos(a) * .525, .37, Math.sin(a) * .525); d.scale.set(1, 1, .5); d.lookAt(0, .37, 0); g.add(d);
  }
  const L = latteCanvas(liquid);
  const top = new THREE.Mesh(new THREE.CircleGeometry(.545, 64), new THREE.MeshPhysicalMaterial({ map: L.tex, roughness: .35, clearcoat: .6 }));
  top.rotation.x = -Math.PI / 2; top.position.y = .43; g.add(top);
  g.add(contactShadow(.9, .3));
  return g;
}

/* plate */
function plate(r = 1.05) {
  return lathe([[0, 0], [.6 * r, 0], [.95 * r, .05], [r, .09], [.97 * r, .1], [.62 * r, .045], [0, .045]], M.porcelain());
}

/* cheesecake wedge */
export function cheesecake() {
  const g = new THREE.Group();
  g.add(plate());
  const sh = new THREE.Shape();
  const R = .95, A = .42;
  sh.moveTo(0, 0); sh.lineTo(Math.cos(-A) * R, Math.sin(-A) * R); sh.absarc(0, 0, R, -A, A, false); sh.lineTo(0, 0);
  const mk = (d, mat, y) => {
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 4, curveSegments: 40 }), mat);
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.castShadow = true; return m;
  };
  const piece = new THREE.Group();
  piece.add(mk(.1, M.bake(0x9a6a3c, .9), .07));
  piece.add(mk(.42, M.bake(0xf3e3c3, .55), .2));
  piece.add(mk(.035, new THREE.MeshPhysicalMaterial({ color: 0x7e0d22, roughness: .15, clearcoat: 1 }), .645));
  const berry = new THREE.MeshPhysicalMaterial({ color: 0x8e1028, roughness: .2, clearcoat: 1 });
  [[.55, .05], [.72, -.12], [.7, .16]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(.075, 20, 14), berry); b.position.set(x, .74, z); b.castShadow = true; piece.add(b); });
  piece.position.x = -.35; piece.rotation.y = .5; g.add(piece);
  g.add(contactShadow(1.2, .25));
  return g;
}

/* croissant */
export function croissant() {
  const g = new THREE.Group(); g.add(plate());
  const n = 9, mat = M.bake(0xc98636, .55), dark = M.bake(0xa5621f, .6);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - .5, a = t * 2.5;
    const w = .34 * (1 - Math.abs(t) * 1.35) + .07;
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), i % 2 ? mat : dark);
    m.scale.set(.16 + w * .35, w * .9, w);
    m.position.set(Math.sin(a) * .55, .12 + w * .62, -Math.cos(a) * .55 + .45);
    m.rotation.y = -a; m.castShadow = true; g.add(m);
  }
  g.add(contactShadow(1.2, .25));
  return g;
}

/* baursak */
export function baursak() {
  const g = new THREE.Group();
  const bowl = lathe([[0, 0], [.4, 0], [.85, .22], [.95, .32], [.92, .33], [.8, .24], [.4, .06], [0, .06]], M.porcelain());
  g.add(bowl);
  const tones = [0xd19447, 0xc7853a, 0xdba25a];
  const spots = [[0, .14, 0], [.32, .14, .1], [-.3, .14, .14], [.08, .14, -.32], [-.12, .14, .32], [.1, .38, .05], [-.16, .36, -.12], [.2, .35, -.18]];
  spots.forEach((p, i) => {
    const b = new THREE.Mesh(new RoundedBoxGeometry(.36, .28, .36, 4, .12), M.bake(tones[i % 3], .58));
    b.position.set(...p); b.rotation.set(i * .4, i * .9, i * .3); b.scale.setScalar(.9 + (i % 3) * .07); b.castShadow = true; g.add(b);
  });
  // powdered sugar sparkle
  const sm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.012, 6, 4), sm); const a = Math.random() * 6.28, r = Math.random() * .4; d.position.set(Math.cos(a) * r, .45 + Math.random() * .12, Math.sin(a) * r); g.add(d); }
  g.add(contactShadow(1.15, .25));
  return g;
}

/* cookie stack */
export function cookies() {
  const g = new THREE.Group(); g.add(plate(.95));
  const dough = M.bake(0xc99358, .8), chip = M.bake(0x3b2214, .45);
  for (let k = 0; k < 2; k++) {
    const c = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.5, .52, .13, 48), dough); body.castShadow = true; c.add(body);
    for (let i = 0; i < 11; i++) {
      const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * .4;
      const ch = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), chip); ch.position.set(Math.cos(a) * r, .065, Math.sin(a) * r); ch.scale.y = .6; c.add(ch);
    }
    c.position.set(k * .18 - .05, .12 + k * .15, k * -.08); c.rotation.set(k * .12, k, k * -.08); g.add(c);
  }
  g.add(contactShadow(1.1, .25));
  return g;
}

/* ---------- registry ---------- */
const BERRIES = (g, lh) => {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xf08a1c, roughness: .2, clearcoat: 1 });
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.055, 14, 10), m); b.position.set(Math.cos(i) * .22, lh * .2 + i * .1, Math.sin(i * 2) * .2); g.add(b); }
};
export const MODELS = {
  espresso: () => cup({ art: 'crema', scale: .78 }),
  americano: () => cup({ art: 'black' }),
  cappuccino: () => cup({ art: 'heart' }),
  latte: () => cup({ art: 'rosetta' }),
  flatwhite: () => cup({ art: 'tulip', scale: .88 }),
  raf: () => cup({ art: 'heart', cupColor: C.roast, saucerColor: C.porcelain }),
  icelatte: () => icedGlass({}),
  coldbrew: () => icedGlass({ bottom: 0x3a1c0d, top: 0x5a2c12, ice: 5 }),
  icematcha: () => icedGlass({ bottom: C.milk, top: C.matcha, split: .58, straw: C.roast }),
  kazakhtea: () => piala({ liquid: 'tea' }),
  matcha: () => icedGlass({ bottom: 0x8fab55, top: 0xe8efd8, split: .75, ice: 0, straw: null }),
  oblepiha: () => icedGlass({ bottom: 0xd9731a, top: 0xf0a24a, split: .5, ice: 0, straw: null, garnish: BERRIES }),
  cheesecake: () => cheesecake(),
  croissant: () => croissant(),
  baursak: () => baursak(),
  cookie: () => cookies()
};

/* ---------- stage: renderer + env + lights ---------- */
export function makeStage(canvas, { alpha = true, dpr = Math.min(devicePixelRatio, 2) } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, preserveDrawingBuffer: !!canvas.dataset.snap });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .75;
  const key = new THREE.DirectionalLight(0xfff1e0, 1.6); key.position.set(3, 5, 2); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd4c2, .8); rim.position.set(-3, 2, -3); scene.add(rim);
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 50);
  return { renderer, scene, camera };
}

export function frame(camera, obj, { elev = .55, pad = 1.18 } = {}) {
  const box = new THREE.Box3(); obj.updateMatrixWorld(true); obj.traverse(m => { if (m.isMesh && !m.userData.noBox) box.expandByObject(m); });
  const size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
  const r = size.length() / 2 * pad;
  const d = r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.set(ctr.x, ctr.y + d * Math.sin(elev), ctr.z + d * Math.cos(elev));
  camera.lookAt(ctr.x, ctr.y - size.y * .04, ctr.z);
  camera.updateProjectionMatrix();
}

/* render every model once to an image (one WebGL context for all thumbnails) */
export async function renderThumbs(ids, px = 320, bg = 0xe9e3dc) {
  const cv = document.createElement('canvas'); cv.dataset.snap = '1'; cv.width = cv.height = px;
  const st = makeStage(cv, { dpr: 1 });
  st.renderer.setSize(px, px, false); st.camera.aspect = 1; st.scene.background = new THREE.Color(bg);
  const out = {};
  for (const id of ids) {
    const o = MODELS[id](); o.rotation.y = -.5; st.scene.add(o);
    frame(st.camera, o, { elev: .5, pad: .8 });
    st.renderer.render(st.scene, st.camera);
    out[id] = await new Promise(r => cv.toBlob(b => r(URL.createObjectURL(b)), 'image/webp', .9));
    st.scene.remove(o); dispose(o);
    await new Promise(r => requestAnimationFrame(r));
  }
  st.renderer.dispose(); st.renderer.forceContextLoss?.();
  return out;
}

export function dispose(o) {
  o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { [].concat(m.material).forEach(x => { x.map?.dispose(); x.dispose(); }); } });
}

/* soft steam sprites */
export function steam(n = 14) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const g = cv.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv);
  const grp = new THREE.Group(), parts = [];
  for (let i = 0; i < n; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData = { t: i / n, x: (Math.random() - .5) * .3, w: Math.random() * 6.28 };
    grp.add(sp); parts.push(sp);
  }
  grp.userData.tick = (dt, k = 1) => parts.forEach(p => {
    const u = p.userData; u.t = (u.t + dt * .22) % 1;
    const t = u.t;
    p.position.set(u.x + Math.sin(t * 5 + u.w) * .12, t * 1.4, Math.cos(t * 4 + u.w) * .08);
    const s = .25 + t * .7; p.scale.set(s, s, s);
    p.material.opacity = Math.sin(t * Math.PI) * .32 * k;
  });
  return grp;
}
