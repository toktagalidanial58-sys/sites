// Процедурная SPA-студия: камни, вода, свечи, полотенца, масла, мрамор, эвкалипт.
// Используется и для живого первого экрана, и для «фотографий» карточек.
import * as THREE from './three.module.js';
import { RoomEnvironment } from './RoomEnvironment.js';

// ---------- шум ----------
function makeNoise(seed = 1) {
  const p = new Uint8Array(512);
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const perm = [...Array(256).keys()].sort(() => rnd() - 0.5);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + t * (b - a);
  const grad = (h, x, y, z) => {
    const u = (h & 15) < 8 ? x : y, v = (h & 15) < 4 ? y : (h === 12 || h === 14) ? x : z;
    return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
  };
  const n3 = (x, y, z) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(lerp(lerp(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), lerp(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), lerp(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
  const fbm = (x, y, z, o = 4) => { let a = 0, f = 1, m = 0.5; for (let i = 0; i < o; i++) { a += m * n3(x * f, y * f, z * f); f *= 2; m *= 0.5; } return a; };
  return { n3, fbm };
}
const N = makeNoise(7);

// ---------- процедурные текстуры ----------
function canvasTex(w, h, draw, srgb = true, repeat = null) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 4;
  return t;
}
function heightToNormal(fn, size, strength) {
  // fn(x,y)->height 0..1 (tileable), возвращает normal map
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) h[y * size + x] = fn(x / size, y / size);
  return canvasTex(size, size, (g) => {
    const img = g.createImageData(size, size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const l = h[y * size + ((x - 1 + size) % size)], r = h[y * size + ((x + 1) % size)];
      const u = h[((y - 1 + size) % size) * size + x], d = h[((y + 1) % size) * size + x];
      let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      img.data[i] = (nx * 0.5 + 0.5) * 255; img.data[i + 1] = (ny * 0.5 + 0.5) * 255; img.data[i + 2] = (nz * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, false, [1, 1]);
}
// тайлящийся шум через круговую параметризацию
const tile = (u, v, sc, o = 4) => {
  const a = u * Math.PI * 2, b = v * Math.PI * 2;
  return N.fbm(Math.cos(a) * sc, Math.sin(a) * sc, Math.cos(b) * sc + Math.sin(b) * sc * 0.7, o);
};

let _cache = null;
function textures() {
  if (_cache) return _cache;
  const waterN = heightToNormal((u, v) => tile(u, v, 1.6, 3) * 0.5 + 0.5, 256, 6);
  const waterN2 = heightToNormal((u, v) => tile(u + 0.3, v + 0.7, 3.2, 3) * 0.5 + 0.5, 256, 4);
  const terry = heightToNormal((u, v) => {
    const loops = Math.sin(u * 256 * Math.PI) * Math.sin(v * 256 * Math.PI);
    return 0.5 + loops * 0.25 + tile(u, v, 8, 2) * 0.35;
  }, 256, 5);
  const linen = heightToNormal((u, v) => 0.5 + Math.sin(u * 180 * Math.PI) * 0.15 + Math.sin(v * 140 * Math.PI) * 0.15 + tile(u, v, 6, 2) * 0.3, 256, 3);
  const stoneN = heightToNormal((u, v) => tile(u, v, 6, 5) * 0.5 + 0.5, 256, 3);
  const marble = canvasTex(1024, 1024, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h;
      const n = N.fbm(u * 3, v * 3, 0.5, 5);
      const vein = Math.abs(Math.sin((u * 2.2 + v * 1.4 + n * 2.4) * Math.PI * 2));
      const fine = Math.pow(1 - vein, 18) * 0.55 + Math.pow(1 - Math.abs(Math.sin((u * 6 + n * 4) * Math.PI)), 40) * 0.25;
      const base = 236 + N.fbm(u * 8, v * 8, 2, 3) * 10;
      const i = (y * w + x) * 4;
      img.data[i] = base - fine * 70; img.data[i + 1] = base - 4 - fine * 74; img.data[i + 2] = base - 12 - fine * 80; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, true, [1, 1]);
  const flame = canvasTex(128, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h * 0.62, 2, w / 2, h * 0.62, w * 0.5);
    gr.addColorStop(0, 'rgba(255,250,235,1)'); gr.addColorStop(0.25, 'rgba(255,214,140,.95)'); gr.addColorStop(0.6, 'rgba(255,150,60,.35)'); gr.addColorStop(1, 'rgba(255,120,40,0)');
    g.save(); g.translate(w / 2, h * 0.62); g.scale(1, 2.2); g.translate(-w / 2, -h * 0.62);
    g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore();
  });
  const glow = canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,200,130,.55)'); gr.addColorStop(0.4, 'rgba(255,170,90,.18)'); gr.addColorStop(1, 'rgba(255,150,80,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const steam = canvasTex(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = x / w - 0.5, dy = y / h - 0.5, r = Math.sqrt(dx * dx + dy * dy) * 2;
      const n = N.fbm(x / 60, y / 60, 3.3, 4) * 0.5 + 0.5;
      const a = Math.max(0, 1 - r) ** 2 * n;
      const i = (y * w + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = a * 255;
    }
    g.putImageData(img, 0, 0);
  });
  _cache = { waterN, waterN2, terry, linen, stoneN, marble, flame, glow, steam };
  return _cache;
}

// ---------- объекты ----------
function stone(seed, sx, sy, sz, color = 0x2b2724) {
  const g = new THREE.IcosahedronGeometry(1, 28);
  const pos = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const d = 1 + N.fbm(v.x * 0.7 + seed, v.y * 0.7, v.z * 0.7, 2) * 0.09;
    v.multiplyScalar(d); v.set(v.x * sx, v.y * sy, v.z * sz);
    // плоские верх и низ, как у морской гальки
    if (v.y > sy * 0.78) v.y = sy * 0.78 + (v.y - sy * 0.78) * 0.35;
    if (v.y < -sy * 0.78) v.y = -sy * 0.78 + (v.y + sy * 0.78) * 0.35;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const T = textures();
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.45, normalMap: T.stoneN, normalScale: new THREE.Vector2(0.12, 0.12), envMapIntensity: 0.6 });
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function stack(seeds) {
  const grp = new THREE.Group(); let y = 0;
  const sizes = [[1.25, 0.42, 1.0], [0.95, 0.36, 0.8], [0.7, 0.3, 0.6], [0.48, 0.24, 0.42]];
  seeds.forEach((s, i) => {
    const [a, b, c] = sizes[i];
    const st = stone(s, a, b, c, i % 2 ? 0x34302c : 0x262320);
    y += (i === 0 ? b * 0.8 : b * 0.82 + sizes[i - 1][1] * 0.8);
    st.position.set((i % 2 ? 0.05 : -0.04) * i, y, 0); st.rotation.y = s * 1.7; st.rotation.z = (i % 2 ? 0.04 : -0.05);
    grp.add(st);
  });
  return grp;
}
function candle(h = 0.9, r = 0.32) {
  const grp = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1),
    new THREE.MeshPhysicalMaterial({ color: 0xe9dcc8, roughness: 0.6, sheen: 0.6, sheenColor: new THREE.Color(0xfff1dc), emissive: 0xffa04a, emissiveIntensity: 0.1, envMapIntensity: 0.4 }));
  body.position.y = h / 2; body.castShadow = true; body.receiveShadow = true; grp.add(body);
  // вогнутый верх
  const top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.96, 48), new THREE.MeshStandardMaterial({ color: 0xffe2b8, emissive: 0xffa24d, emissiveIntensity: 0.55, roughness: 0.6 }));
  top.rotation.x = -Math.PI / 2; top.position.y = h - 0.02; grp.add(top);
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6), new THREE.MeshBasicMaterial({ color: 0x1a120c }));
  wick.position.y = h + 0.02; grp.add(wick);
  const T = textures();
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flame, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  fl.scale.set(0.11, 0.22, 1); fl.position.y = h + 0.13; grp.add(fl);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 }));
  gl.scale.set(1.3, 1.3, 1); gl.position.y = h + 0.12; grp.add(gl);
  const light = new THREE.PointLight(0xffa858, 2.2, 4.5, 1.6); light.position.y = h + 0.25; grp.add(light);
  grp.userData = { fl, gl, light, base: 2.2, seed: Math.random() * 10 };
  return grp;
}
function towelRoll(len = 1.5, r = 0.34, color = 0xf1e9de) {
  const T = textures();
  const tex = T.terry.clone(); tex.needsUpdate = true; tex.repeat.set(1.5, 1);
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.95, sheen: 1, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xffffff), normalMap: tex, normalScale: new THREE.Vector2(0.28, 0.28) });
  const grp = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 72, 1, false), m);
  body.rotation.z = Math.PI / 2; body.castShadow = body.receiveShadow = true; grp.add(body);
  // спираль на торце
  [-1, 1].forEach(sd => {
    const pts = []; for (let a = 0; a < Math.PI * 2 * 3.2; a += 0.08) { const rr = r * (0.12 + a / (Math.PI * 2 * 3.4)); pts.push(new THREE.Vector3(0, Math.sin(a) * rr, Math.cos(a) * rr)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.012, 6), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.82), roughness: 1 }));
    tube.position.x = sd * (len / 2 + 0.003); grp.add(tube);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.93), roughness: 1 }));
    cap.position.x = sd * len / 2; cap.rotation.y = sd * Math.PI / 2; grp.add(cap);
  });
  return grp;
}
function sprig(len = 1.6, color = 0x8c9a84) {
  const grp = new THREE.Group();
  const stemCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(len * 0.35, 0.05, 0.08), new THREE.Vector3(len * 0.7, 0.02, 0.02), new THREE.Vector3(len, -0.02, -0.05)]);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 40, 0.012, 6), new THREE.MeshStandardMaterial({ color: 0x6e6252, roughness: 0.8 })));
  const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.quadraticCurveTo(0.09, 0.07, 0.0, 0.2); shape.quadraticCurveTo(-0.09, 0.07, 0, 0);
  const lg = new THREE.ShapeGeometry(shape, 16);
  const lp = lg.attributes.position; for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i); lp.setZ(i, -x * x * 3 + y * 0.08); } lg.computeVertexNormals();
  const lm = new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, sheen: 0.5, sheenColor: new THREE.Color(0xdfe7d6), side: THREE.DoubleSide });
  for (let i = 0; i < 16; i++) {
    const t = 0.06 + i / 17 * 0.92, p = stemCurve.getPoint(t);
    const leaf = new THREE.Mesh(lg, lm); leaf.castShadow = true;
    const s = 1.25 - t * 0.55; leaf.scale.setScalar(s * (0.85 + (i % 3) * 0.12));
    leaf.position.copy(p); leaf.rotation.set(0.3 + (i % 2) * 0.4, 0, (i % 2 ? 1 : -1) * (1.1 + (i % 3) * 0.15) - 1.57);
    grp.add(leaf);
  }
  return grp;
}
function bottle() {
  const pts = [];
  const prof = [[0, 0], [0.3, 0], [0.33, 0.03], [0.33, 0.7], [0.3, 0.82], [0.14, 0.92], [0.1, 1.0], [0.1, 1.1], [0, 1.1]];
  prof.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(60), 64),
    new THREE.MeshPhysicalMaterial({ color: 0xb06a2a, roughness: 0.05, transmission: 0.92, thickness: 0.5, ior: 1.5, attenuationColor: new THREE.Color(0x8a4512), attenuationDistance: 0.35, clearcoat: 1 }));
  glass.castShadow = true;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.22, 40), new THREE.MeshStandardMaterial({ color: 0x1e1a17, roughness: 0.35, metalness: 0.2 }));
  cap.position.y = 1.18;
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.332, 0.332, 0.3, 64, 1, true, -0.9, 1.8), new THREE.MeshStandardMaterial({ color: 0xf2ebe0, roughness: 0.9 }));
  label.position.y = 0.38;
  const g = new THREE.Group(); g.add(glass, cap, label); return g;
}
function bowl(r = 0.6, color = 0xe9e1d4, fill = null) {
  const pts = [[0, 0], [r * 0.55, 0], [r * 0.62, 0.02], [r * 0.95, r * 0.35], [r, r * 0.42], [r * 0.95, r * 0.43], [r * 0.9, r * 0.36], [r * 0.55, r * 0.06], [0, r * 0.06]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 72), new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.3, side: THREE.DoubleSide }));
  b.castShadow = b.receiveShadow = true; g.add(b);
  if (fill) {
    const f = new THREE.Mesh(new THREE.CircleGeometry(r * 0.86, 64), fill);
    f.rotation.x = -Math.PI / 2; f.position.y = r * 0.3; g.add(f);
  }
  return g;
}
function salt(count, r, y0) {
  const g = new THREE.Group();
  const geo = new THREE.IcosahedronGeometry(0.03, 0);
  const m = new THREE.MeshPhysicalMaterial({ color: 0xf6e4e0, roughness: 0.3, transmission: 0.4, thickness: 0.05 });
  const inst = new THREE.InstancedMesh(geo, m, count); const d = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * r;
    d.position.set(Math.cos(a) * rr, y0 + (1 - rr / r) * 0.08 + Math.random() * 0.03, Math.sin(a) * rr);
    d.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3); d.scale.setScalar(0.6 + Math.random() * 0.9); d.updateMatrix(); inst.setMatrixAt(i, d.matrix);
  }
  g.add(inst); return g;
}
function water(size = 40, color = 0x2a211b) {
  const T = textures();
  const n1 = T.waterN.clone(); n1.needsUpdate = true; n1.repeat.set(6, 6);
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05, normalMap: n1, normalScale: new THREE.Vector2(0.08, 0.08), envMapIntensity: 0.7, transparent: true, opacity: 0.8 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 1, 1), m);
  mesh.rotation.x = -Math.PI / 2; mesh.receiveShadow = true; mesh.userData.n = n1;
  return mesh;
}
function surface(kind, size = 30) {
  const T = textures();
  let m;
  if (kind === 'marble') { const t = T.marble.clone(); t.needsUpdate = true; t.repeat.set(2, 2); m = new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.12 }); }
  else if (kind === 'linen') { const t = T.linen.clone(); t.needsUpdate = true; t.repeat.set(10, 10); m = new THREE.MeshPhysicalMaterial({ color: 0xc9b59c, roughness: 0.92, normalMap: t, normalScale: new THREE.Vector2(0.5, 0.5), sheen: 0.6, sheenColor: new THREE.Color(0xfff3e2) }); }
  else { m = new THREE.MeshStandardMaterial({ color: 0x8a6f5a, roughness: 0.75 }); }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m);
  mesh.rotation.x = -Math.PI / 2; mesh.receiveShadow = true; return mesh;
}
function steamCloud(n, area, h) {
  const T = textures(); const grp = new THREE.Group(); const list = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.steam, transparent: true, depthWrite: false, opacity: 0, color: 0xfff6ea }));
    s.userData = { x: (Math.random() - 0.5) * area, z: (Math.random() - 0.5) * area * 0.5, ph: Math.random(), sp: 0.05 + Math.random() * 0.05, sz: 1.6 + Math.random() * 1.8, h };
    grp.add(s); list.push(s);
  }
  grp.userData.list = list; return grp;
}
function backdrop(top, bottom) {
  const tex = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  return tex;
}

// ---------- сцены ----------
export function createStudio(canvas, { preset = 'hero', width, height, dpr = 1, live = true, shadows = true, shiftX = 0 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !live, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr); renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);

  const key = new THREE.DirectionalLight(0xffe3c2, 2.4); key.castShadow = shadows;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.5, far: 30 });
  scene.add(key);
  const fillL = new THREE.HemisphereLight(0xfff4e6, 0x3a2a20, 0.35); scene.add(fillL);

  const candles = [], steams = [], waters = []; let rig = new THREE.Group(); scene.add(rig);
  const add = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); rig.add(o); return o; };

  const P = preset;
  if (P === 'hero' || P === 'stones') {
    scene.background = backdrop('#2a201a', '#1a1410');
    scene.fog = new THREE.Fog(0x1a1410, 6, 15);
    const w = add(water(160), 0, 0, 0); waters.push(w);
    add(stack([1.3, 4.1, 7.7, 2.2]), 0.3, -0.18, 0, 0.2);
    add(stone(3.3, 0.8, 0.3, 0.62), -1.9, 0.08, 1.1, 0.6);
    add(stone(5.1, 0.5, 0.22, 0.42), 1.7, 0.02, 1.35, 1.2);
    const c1 = add(candle(1.1, 0.3), -2.6, -0.05, -1.4); const c2 = add(candle(0.7, 0.26), -1.85, -0.05, -2.2); candles.push(c1, c2);
    const c3 = add(candle(0.55, 0.22), 2.7, -0.05, -2.0); candles.push(c3);
    add(sprig(1.8), 1.0, 0.05, 0.9, -0.5);
    const st = steamCloud(P === 'hero' ? 14 : 8, 7, 3.2); rig.add(st); steams.push(st);
    key.position.set(-4, 7, 3); key.intensity = 1.3; scene.environmentIntensity = 0.35;
    camera.position.set(0, 2.3, 7.6); camera.lookAt(0, 1.0, 0);
    if (P === 'stones') { camera.position.set(0.6, 1.6, 4.4); camera.lookAt(0.2, 0.9, 0); }
  } else if (P === 'towels') {
    scene.background = backdrop('#efe6da', '#cdbca7');
    add(surface('linen'), 0, 0, 0);
    add(towelRoll(1.8, 0.36, 0xe8dccb), -0.3, 0.36, 0.2, 0.15);
    add(towelRoll(1.8, 0.36, 0xcdb79c), 0.05, 0.36, -0.55, 0.1);
    add(towelRoll(1.6, 0.33, 0xe8dccb), -0.15, 0.98, -0.18, 0.12);
    add(sprig(1.9), 0.2, 1.33, -0.1, 0.5);
    add(stone(9.2, 0.42, 0.18, 0.36, 0x3a3530), 1.55, 0.16, 0.9, 0.4);
    add(stone(2.7, 0.3, 0.14, 0.27, 0x2a2623), 1.95, 0.12, 0.45, 1.4);
    key.position.set(-5, 5, 2); key.intensity = 1.7; scene.environmentIntensity = 0.45; fillL.intensity = 0.35; renderer.toneMappingExposure = 0.85;
    camera.position.set(1.6, 1.7, 4.6); camera.lookAt(0.1, 0.6, -0.1);
  } else if (P === 'candles') {
    scene.background = backdrop('#1f1612', '#080605');
    scene.fog = new THREE.Fog(0x0c0907, 5, 14);
    add(surface('marble'), 0, 0, 0);
    [[0, 0, 0, 1.2, 0.33], [-0.85, 0, 0.5, 0.75, 0.28], [0.8, 0, 0.55, 0.55, 0.24], [-0.4, 0, -1.3, 0.95, 0.3], [1.5, 0, -1.6, 1.3, 0.34], [-1.9, 0, -2.4, 1.0, 0.3]].forEach(([x, y, z, h, r]) => candles.push(add(candle(h, r), x, y, z)));
    add(sprig(1.4), -1.4, 0.03, 1.1, 0.3);
    key.position.set(-3, 6, -4); key.intensity = 0.25; scene.environmentIntensity = 0.12; fillL.intensity = 0.05;
    camera.position.set(0.2, 1.7, 4.8); camera.lookAt(0, 0.8, -0.4);
  } else if (P === 'oil') {
    scene.background = backdrop('#e9ddcc', '#b9a084');
    add(surface('marble'), 0, 0, 0);
    add(bottle(), -0.2, 0, -0.1, 0.4, 1.2);
    add(bowl(0.55, 0xd9cdbb, new THREE.MeshPhysicalMaterial({ color: 0xc9893d, roughness: 0.05, clearcoat: 1, transmission: 0.3 })), 0.95, 0, 0.55);
    add(stone(4.4, 0.55, 0.2, 0.45), -0.9, 0.18, 0.85, 0.9);
    add(stone(8.8, 0.38, 0.16, 0.32, 0x3b3631), -1.35, 0.14, 0.2, 2.1);
    add(sprig(1.5), 0.3, 0.03, 1.2, -0.9);
    key.position.set(4, 6, 3); key.intensity = 2.8; scene.environmentIntensity = 0.75; fillL.intensity = 0.5;
    camera.position.set(0.2, 1.9, 4.3); camera.lookAt(0, 0.55, 0.2);
  } else if (P === 'hammam') {
    scene.background = backdrop('#d8cdbf', '#9b8d7e');
    scene.fog = new THREE.Fog(0xcfc3b4, 4, 12);
    add(surface('marble'), 0, 0, 0);
    add(bowl(0.75, 0xc0a383, new THREE.MeshPhysicalMaterial({ color: 0xbfd0cf, roughness: 0.02, transmission: 0.6, clearcoat: 1 })), 0, 0, 0);
    add(towelRoll(1.4, 0.3, 0xf3ece2), -1.4, 0.3, -0.6, 0.6);
    add(stone(6.6, 0.5, 0.2, 0.4), 1.3, 0.18, 0.5, 0.3);
    const st = steamCloud(16, 4, 2.6); rig.add(st); steams.push(st);
    key.position.set(-3, 7, 2); key.intensity = 2.0; scene.environmentIntensity = 0.8; fillL.intensity = 0.7;
    camera.position.set(0, 2.2, 4.6); camera.lookAt(0, 0.6, 0);
  } else if (P === 'salt') {
    scene.background = backdrop('#efe5d8', '#c8b49b');
    add(surface('linen'), 0, 0, 0);
    const b = add(bowl(0.8, 0xe8dfd2), 0, 0, 0); b.add(salt(900, 0.62, 0.22));
    add(bowl(0.45, 0x6f5c4c, new THREE.MeshPhysicalMaterial({ color: 0xe9d6b8, roughness: 0.4 })), 1.25, 0, -0.6);
    add(sprig(1.6), -0.6, 0.03, 0.95, 0.4);
    add(stone(1.9, 0.45, 0.18, 0.38), 1.1, 0.16, 0.8, 0.2);
    key.position.set(-4, 7, 3); key.intensity = 2.6; scene.environmentIntensity = 0.8; fillL.intensity = 0.6;
    camera.position.set(0, 3.1, 3.6); camera.lookAt(0.2, 0.2, 0);
  }

  // отражение в воде: зеркальная копия сцены под полупрозрачной водой
  if (waters.length) {
    const mirror = new THREE.Group(); mirror.scale.y = -1;
    rig.children.forEach(o => { if (!waters.includes(o) && !steams.includes(o)) mirror.add(o.clone(true)); });
    mirror.traverse(o => { if (o.isLight) o.intensity = 0; if (o.isMesh) o.castShadow = false; });
    scene.add(mirror); rig.userData.mirror = mirror;
  }
  // мягкие огни в глубине (боке)
  if (P === 'hero' || P === 'stones' || P === 'candles') {
    const T = textures();
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35 + Math.random() * 0.3 }));
      const sz = 1.5 + Math.random() * 2.5; b.scale.set(sz, sz, 1);
      b.position.set(-7 + i * 1.8 + Math.random(), 1 + Math.random() * 3, -9 - Math.random() * 4); scene.add(b);
    }
  }
  const base = camera.position.clone(), look = new THREE.Vector3(); camera.getWorldDirection(look);
  const target = base.clone().add(look.multiplyScalar(6));
  base.x -= shiftX; target.x -= shiftX;
  let mx = 0, my = 0, sc = 0;
  function update(t) {
    waters.forEach(w => { w.userData.n.offset.set(t * 0.012, t * 0.008); });
    candles.forEach(c => { const u = c.userData, f = 0.9 + 0.1 * Math.sin(t * 9 + u.seed) * Math.sin(t * 3.7 + u.seed * 2); u.fl.scale.set(0.11 * (0.95 + 0.05 * f), 0.22 * f, 1); u.light.intensity = u.base * f; u.gl.material.opacity = 0.75 + 0.2 * f; });
    steams.forEach(st => st.userData.list.forEach(s => { const d = s.userData; const k = (t * d.sp + d.ph) % 1; s.position.set(d.x + Math.sin(t * 0.3 + d.ph * 6) * 0.3, 0.2 + k * d.h, d.z); s.scale.setScalar(d.sz * (0.6 + k)); s.material.opacity = Math.sin(k * Math.PI) * 0.13; }));
    camera.position.set(base.x + mx * 0.35, base.y + my * 0.18 - sc * 0.5, base.z - sc * 0.8);
    camera.lookAt(target.x, target.y - sc * 0.3, target.z);
    renderer.render(scene, camera);
  }
  return {
    renderer, scene, camera, update,
    pointer(x, y) { mx = x; my = y; },
    scroll(v) { sc = v; },
    resize(w, h) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); },
    // подогреть: прогнать время, чтобы пар и свечи «ожили»
    warm(t) { update(t); }
  };
}
