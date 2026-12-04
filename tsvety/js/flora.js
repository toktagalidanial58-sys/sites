import * as THREE from './three.module.min.js';

/* ROSÉE — процедурная флора.
   Роза собирается из лепестков по филлотаксису (137.5°), каждый лепесток —
   изогнутая поверхность: чашечка поперёк, отгиб края наверху, лёгкая волна.
   Раскрытие (bloom 0..1) идёт от внешних лепестков к внутренним. */

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export const PALETTES = {
  rouge:  { base: '#1e0003', mid: '#5c040d', edge: '#8a0d1d', burn: '#2c0206', sheen: '#ff5a70' },
  blanc:  { base: '#c9c2a4', mid: '#efe9dc', edge: '#fbf8f2', burn: '#d9cdb5', sheen: '#ffffff' },
  poudre: { base: '#c4707a', mid: '#e9b5b6', edge: '#f6d9d6', burn: '#d29a9b', sheen: '#fff0ee' },
  corail: { base: '#b1402c', mid: '#ee8a63', edge: '#f8c29b', burn: '#cf6a4b', sheen: '#ffd9c2' },
};

/* ---------- материалы ---------- */
const matCache = new Map();
export function velvet(palKey) {
  if (matCache.has(palKey)) return matCache.get(palKey);
  const p = PALETTES[palKey];
  const m = new THREE.MeshPhysicalMaterial({
    vertexColors: true, roughness: 0.72, metalness: 0, specularIntensity: 0.35,
    sheen: 1, sheenRoughness: 0.38, sheenColor: new THREE.Color(p.sheen).multiplyScalar(0.6),
    side: THREE.DoubleSide, envMapIntensity: 0.55,
  });
  matCache.set(palKey, m);
  return m;
}
export const greenMat = () => new THREE.MeshPhysicalMaterial({
  vertexColors: true, roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color('#7da36b'), sheenRoughness: 0.6,
  side: THREE.DoubleSide, envMapIntensity: 0.4, clearcoat: 0.25, clearcoatRoughness: 0.4,
});

/* ---------- лепесток ---------- */
class Petal {
  constructor(p, segU, segV, pal) {
    this.p = p; this.segU = segU; this.segV = segV;
    const geo = new THREE.PlaneGeometry(1, 1, segU, segV);
    const n = geo.attributes.position.count;
    // u,v держим отдельно
    this.uv = new Float32Array(n * 2);
    const uvA = geo.attributes.uv.array;
    for (let i = 0; i < n; i++) { this.uv[i * 2] = uvA[i * 2] * 2 - 1; this.uv[i * 2 + 1] = uvA[i * 2 + 1]; }
    const col = new Float32Array(n * 3);
    const cb = new THREE.Color(pal.base), cm = new THREE.Color(pal.mid), ce = new THREE.Color(pal.edge), cr = new THREE.Color(pal.burn);
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const u = this.uv[i * 2], v = this.uv[i * 2 + 1];
      c.copy(cb).lerp(cm, sstep(0.0, 0.55, v));
      c.lerp(ce, sstep(0.55, 1.0, v) * 0.85 + Math.abs(u) * 0.08);
      // подсохший край у самой кромки — живой цветок, не пластик
      c.lerp(cr, sstep(0.955, 1.0, v) * 0.35);
      // внутренние лепестки затенены
      c.multiplyScalar(0.5 + 0.5 * p.t + 0.08 * v);
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.geo = geo;
  }
  shape(local) {
    const p = this.p, pos = this.geo.attributes.position.array, uv = this.uv;
    const L = p.L, W = p.W;
    const Rc = mix(p.rcClosed, p.rcOpen, local);           // радиус чашечки поперёк
    const curl = p.curl * local;                            // отгиб верха наружу
    const lean = p.lean * local;
    for (let i = 0, n = uv.length / 2; i < n; i++) {
      const u = uv[i * 2], v = uv[i * 2 + 1];
      // силуэт: узкое основание, широкая скруглённая верхушка
      // скруглённая верхушка: эллиптическая «шапка» выше 0.58
      const body = 0.16 + 0.84 * Math.sin(Math.PI * 0.5 * Math.min(1, v * 1.4));
      const hw = W * body * (1 - 0.3 * Math.pow(v, 7));
      const xs = u * hw;
      // широкая округлая кромка (бока ниже центра) и едва заметная выемка по центру
      let y = v * L * (1 - 0.26 * u * u * v * v * v) - L * 0.025 * Math.exp(-u * u * 40) * Math.pow(v, 10);
      // чашечка: поперечный изгиб вокруг вертикали
      const a = xs / Rc;
      let x = Rc * Math.sin(a);
      let z = -Rc * (1 - Math.cos(a));
      // продольный наклон наружу
      z += lean * L * v * v * 0.35;
      // отгиб верхней кромки
      const s = sstep(0.58, 1, v);
      z += curl * L * 0.24 * s * s;
      y -= curl * L * 0.08 * s * s;
      // края у верхушки закручиваются наружу сильнее центра
      z += curl * W * 0.35 * Math.pow(Math.abs(u), 2) * s;
      // мягкая волна по кромке
      z += p.ruffle * W * 0.06 * Math.sin(u * 6.3 + p.phase) * v * v * v;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
  }
}

/* ---------- роза ---------- */
export class Rose extends THREE.Group {
  constructor({ palette = 'rouge', petals = 34, seed = 7, size = 1, segU = 12, segV = 16, style = 'rose', castShadow = true } = {}) {
    super();
    const r = rng(seed);
    const pal = PALETTES[palette];
    const mat = velvet(palette);
    this.petals = [];
    this.bloom = -1;
    const peony = style === 'peony';
    for (let i = 0; i < petals; i++) {
      const t = i / (petals - 1);                 // 0 — сердцевина, 1 — внешний ряд
      const tt = 1 - t;
      const p = {
        t,
        ang: i * 2.39996 + (r() - 0.5) * 0.25,
        L: size * (0.17 + 0.3 * Math.pow(t, 0.65)) * (0.94 + r() * 0.12) * (peony ? 0.9 : 1),
        W: 0,
        r0: size * (0.004 + 0.03 * t),
        y0: -size * 0.05 * t * t,
        tilt0: 0.04 + 0.28 * t * t,
        tilt1: 0.1 + (peony ? 0.85 : 0.82) * Math.pow(t, 1.3),
        rcClosed: size * (0.022 + 0.07 * t),
        rcOpen: size * (0.05 + (peony ? 0.16 : 0.32) * t),
        curl: (peony ? 0.3 : 1.05) * Math.pow(t, 1.1) * (0.75 + r() * 0.5),
        lean: 0.1 + 0.15 * t,
        ruffle: (peony ? 2.6 : 0.9) * (0.5 + r()),
        phase: r() * 6.28,
        delay: tt,
      };
      p.W = p.L * (peony ? 0.72 : 0.58) * (0.85 + 0.35 * t);
      const pt = new Petal(p, segU, segV, pal);
      const mesh = new THREE.Mesh(pt.geo, mat);
      mesh.castShadow = castShadow; mesh.receiveShadow = true;
      const holder = new THREE.Group();
      holder.rotation.y = p.ang;
      mesh.position.set(0, p.y0, p.r0);
      mesh.rotation.order = 'YXZ';
      holder.add(mesh);
      this.add(holder);
      this.petals.push({ pt, mesh, p });
    }
    // чашелистики
    this.sepals = new THREE.Group();
    const sg = new THREE.Group();
    const gm = greenMat();
    for (let i = 0; i < 5; i++) {
      const geo = leafGeometry({ len: size * 0.22, wid: size * 0.035, fold: 0.6, droop: 1.2, serr: 0, seed: seed + i, dark: 0.45 });
      const m = new THREE.Mesh(geo, gm);
      m.castShadow = castShadow;
      const h = new THREE.Group(); h.rotation.y = i * 1.2566 + 0.3;
      m.rotation.x = -2.35; m.position.set(0, -size * 0.06, size * 0.025);
      h.add(m); sg.add(h);
    }
    // цветоложе
    const recept = new THREE.Mesh(new THREE.SphereGeometry(size * 0.055, 16, 12), new THREE.MeshPhysicalMaterial({ color: '#2b4a22', roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color('#6b8f55') }));
    recept.scale.y = 0.8; recept.position.y = -size * 0.07;
    sg.add(recept);
    this.add(sg);
    this.setBloom(0.6);
  }
  setBloom(b) {
    if (Math.abs(b - this.bloom) < 0.0015) return;
    this.bloom = b;
    for (const { pt, mesh, p } of this.petals) {
      // внешние раскрываются первыми
      const local = sstep(0, 1, clamp(b * 1.6 - p.delay * 0.95));
      pt.shape(local);
      mesh.rotation.x = mix(p.tilt0, p.tilt1, local);
    }
  }
}

/* ---------- лист (с зубчиками и прожилкой-сгибом) ---------- */
export function leafGeometry({ len = 0.3, wid = 0.12, fold = 0.35, droop = 0.4, serr = 1, seed = 1, segL = 16, segW = 6, dark = 1 } = {}) {
  const r = rng(seed);
  const geo = new THREE.PlaneGeometry(1, 1, segW, segL);
  const pos = geo.attributes.position.array, uv = geo.attributes.uv.array, n = pos.length / 3;
  const col = new Float32Array(n * 3);
  const c0 = new THREE.Color('#14260f'), c1 = new THREE.Color('#3f6a2f'), cv = new THREE.Color('#5f8a46');
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const u = uv[i * 2] * 2 - 1, v = uv[i * 2 + 1];
    let prof = Math.sin(Math.PI * Math.pow(v, 0.8));
    if (serr) prof *= 1 + 0.07 * Math.sin(v * 46 + r() * 0.3) * sstep(0.1, 0.4, v);
    const x = u * wid * prof;
    let y = v * len;
    let z = fold * wid * Math.abs(u) * prof;              // сгиб по центральной жилке
    z -= droop * len * v * v * 0.45;                       // свисание к кончику
    y -= droop * len * v * v * v * 0.12;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    c.copy(c0).lerp(c1, 0.45 + 0.4 * v - 0.25 * Math.abs(u));
    if (Math.abs(u) < 0.08) c.lerp(cv, 0.6);
    c.multiplyScalar(dark);
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

/* ---------- роза на стебле ---------- */
export function stemRose({ palette = 'rouge', height = 1.5, seed = 7, size = 0.6, segU = 14, segV = 18, castShadow = true } = {}) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.015, height * 0.35, 0.01),
    new THREE.Vector3(-0.01, height * 0.7, 0.02), new THREE.Vector3(0.008, height, 0),
  ]);
  const stemGeo = new THREE.TubeGeometry(curve, 64, 0.016, 10, false);
  const n = stemGeo.attributes.position.count, col = new Float32Array(n * 3);
  const a = new THREE.Color('#1c3315'), b = new THREE.Color('#3b5e2a'), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const y = stemGeo.attributes.position.getY(i) / height; c.copy(a).lerp(b, y); col.set([c.r, c.g, c.b], i * 3); }
  stemGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const gm = greenMat();
  const stem = new THREE.Mesh(stemGeo, gm); stem.castShadow = castShadow; g.add(stem);
  // шипы
  const thornMat = new THREE.MeshPhysicalMaterial({ color: '#4a3a22', roughness: 0.45, clearcoat: 0.5 });
  const r = rng(seed * 3);
  for (let i = 0; i < 7; i++) {
    const t = 0.25 + i * 0.075 + r() * 0.03;
    const p = curve.getPointAt(t);
    const th = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.04, 6), thornMat);
    const ang = r() * Math.PI * 2;
    th.position.set(p.x + Math.cos(ang) * 0.016, p.y, p.z + Math.sin(ang) * 0.016);
    th.rotation.set(Math.sin(ang) * 1.3, 0, -Math.cos(ang) * 1.3 + 0.3);
    th.castShadow = castShadow;
    g.add(th);
  }
  // листья: сложный лист розы — черешок и 5 листочков
  const leaves = [[0.76, 0.4, 1], [0.86, 2.7, 0.85]];
  for (const [t, ang, k] of leaves) {
    const p = curve.getPointAt(t);
    const h = new THREE.Group(); h.position.copy(p); h.rotation.y = ang;
    const arm = new THREE.Group(); arm.rotation.x = 1.0; h.add(arm);
    const rach = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.005, 0.17 * k, 6), gm);
    rach.position.y = 0.085 * k; arm.add(rach);
    const lets = [[0.17, 0, 0.085], [0.11, 0.75, 0.07], [0.11, -0.75, 0.07], [0.05, 0.85, 0.06], [0.05, -0.85, 0.06]];
    lets.forEach(([y, side, len], j) => {
      const lf = new THREE.Mesh(leafGeometry({ len: len * k, wid: len * k * 0.42, fold: 0.45, droop: 0.35, seed: j + Math.floor(ang * 10), dark: 0.8 }), gm);
      lf.castShadow = castShadow;
      lf.position.y = y * k; lf.rotation.z = -side * 1.1; lf.rotation.x = 0.25;
      arm.add(lf);
    });
    g.add(h);
  }
  const rose = new Rose({ palette, size, seed, segU, segV, castShadow });
  const top = curve.getPointAt(1);
  rose.position.copy(top).add(new THREE.Vector3(0, size * 0.07, 0));
  g.add(rose);
  g.userData = { rose, curve, headY: top.y + size * 0.15 };
  return g;
}

/* ---------- стекло, металл, камень ---------- */
export function smokedGlass(cheap) {
  if (cheap) return new THREE.MeshPhysicalMaterial({ color: '#5d6266', roughness: 0.06, metalness: 0, transparent: true, opacity: 0.32, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false });
  return new THREE.MeshPhysicalMaterial({
    color: '#ffffff', transmission: 1, thickness: 0.18, roughness: 0.05, ior: 1.5,
    attenuationColor: new THREE.Color('#5f666b'), attenuationDistance: 0.55, specularIntensity: 1, envMapIntensity: 1.4,
    clearcoat: 1, clearcoatRoughness: 0.03,
  });
}
export function vase({ cheap = false } = {}) {
  const g = new THREE.Group();
  const prof = [[0, 0], [0.13, 0], [0.15, 0.012], [0.165, 0.08], [0.17, 0.2], [0.155, 0.36], [0.11, 0.5], [0.075, 0.6], [0.07, 0.66], [0.082, 0.7], [0.086, 0.715]];
  const pts = prof.map(([x, y]) => new THREE.Vector2(x, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), smokedGlass(cheap));
  glass.castShadow = false; glass.receiveShadow = false;
  g.add(glass);
  // толстое дно — блик в стекле
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.13, 0.03, 64), smokedGlass(cheap));
  base.position.y = 0.016; g.add(base);
  // вода
  const wprof = prof.filter(([, y]) => y <= 0.42).map(([x, y]) => new THREE.Vector2(Math.max(0, x - 0.012), Math.max(0.032, y)));
  wprof.push(new THREE.Vector2(0.14, 0.42), new THREE.Vector2(0, 0.42));
  const water = new THREE.Mesh(new THREE.LatheGeometry(wprof, 64), cheap
    ? new THREE.MeshPhysicalMaterial({ color: '#2b3438', transparent: true, opacity: 0.35, roughness: 0.02, depthWrite: false })
    : new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: 0.3, roughness: 0.0, ior: 1.33, attenuationColor: new THREE.Color('#7f8f88'), attenuationDistance: 0.6 }));
  g.add(water);
  return g;
}
export function brushedMetal() {
  // анизотропная «шлифовка» — текстура штрихов
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 1400; i++) {
    const v = 110 + Math.random() * 40;
    x.fillStyle = `rgba(${v},${v},${v},${0.15 + Math.random() * 0.3})`;
    x.fillRect(Math.random() * 512, Math.random() * 64, 30 + Math.random() * 200, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 1);
  return new THREE.MeshPhysicalMaterial({ color: '#5e5b57', metalness: 1, roughness: 0.42, roughnessMap: tex, anisotropy: 0.8, envMapIntensity: 1.1, clearcoat: 0.2 });
}
export function plinth() {
  const g = new THREE.Group();
  const m = brushedMetal();
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.09, 128), m);
  top.position.y = -0.045; top.receiveShadow = true; top.castShadow = true;
  const chrome = new THREE.MeshPhysicalMaterial({ color: '#d8d6d2', metalness: 1, roughness: 0.06, envMapIntensity: 1.6 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.006, 12, 160), chrome);
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.0;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.43, 0.5, 96), new THREE.MeshPhysicalMaterial({ color: '#0d0c0b', roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
  foot.position.y = -0.34; foot.receiveShadow = true;
  g.add(top, ring, foot);
  return g;
}

/* ---------- лепесток для падающих частиц ---------- */
export function looseGeometry() {
  const geo = new THREE.PlaneGeometry(1, 1, 6, 8);
  const pos = geo.attributes.position.array, uv = geo.attributes.uv.array;
  for (let i = 0; i < pos.length / 3; i++) {
    const u = uv[i * 2] * 2 - 1, v = uv[i * 2 + 1];
    const prof = (0.25 + 0.75 * Math.sin(Math.PI * 0.5 * Math.min(1, v * 1.3))) * (1 - 0.3 * Math.pow(v, 5));
    const x = u * 0.05 * prof, y = (v - 0.5) * 0.085;
    const z = -0.018 * (1 - Math.cos(u * 1.3)) + 0.012 * sstep(0.6, 1, v);
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
  }
  geo.computeVertexNormals();
  return geo;
}

/* ---------- букет ---------- */
export function bouquet({ palettes = ['rouge'], count = 25, seed = 3, paper = 'noir', style = 'rose', greens = 10 } = {}) {
  const r = rng(seed);
  const g = new THREE.Group();
  const R = 0.36 + count * 0.004;
  const heads = new THREE.Group();
  // распределение по куполу (сфера Фибоначчи, верхняя шапка)
  for (let i = 0; i < count; i++) {
    const k = (i + 0.5) / count;
    const cosT = 1 - k * (1 - Math.cos(1.2));
    const th = Math.acos(cosT), ph = i * 2.39996;
    const dir = new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph));
    const pal = palettes[i % palettes.length];
    const size = (style === 'peony' ? 0.3 : 0.24) * (0.92 + r() * 0.16);
    const rose = new Rose({ palette: pal, size, seed: seed * 31 + i, petals: style === 'peony' ? 52 : 30, segU: 10, segV: 12, style });
    rose.setBloom(0.5 + r() * 0.3);
    rose.position.copy(dir).multiplyScalar(R);
    rose.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    rose.rotateY(r() * 6.28);
    heads.add(rose);
  }
  heads.position.y = 0.3;
  // тёмная зелень внутри купола — без «пустот» между бутонами
  const filler = new THREE.Mesh(new THREE.SphereGeometry(R * 0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#0b1408', roughness: 0.95 }));
  filler.position.y = 0.4; g.add(filler);
  g.add(heads);
  // зелень между бутонами
  const gm = greenMat();
  for (let i = 0; i < greens; i++) {
    const ph = r() * 6.28, th = 0.9 + r() * 0.4;
    const dir = new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph));
    const lf = new THREE.Mesh(leafGeometry({ len: 0.12 + r() * 0.05, wid: 0.045, fold: 0.5, droop: 0.4, seed: i + seed, dark: 0.75 }), gm);
    lf.position.copy(dir).multiplyScalar(R * 0.95); lf.position.y += 0.3;
    lf.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    lf.rotateX(0.4);
    g.add(lf);
  }
  // упаковочная бумага: складки по кругу, волнистый верх
  const papers = {
    noir: { color: '#141313', sheen: '#5b5650', rough: 0.86 },
    kraft: { color: '#9c7a55', sheen: '#e0c49c', rough: 0.9 },
    ivory: { color: '#e9e3d8', sheen: '#ffffff', rough: 0.88 },
    blush: { color: '#d9b2ab', sheen: '#fff1ee', rough: 0.86 },
  };
  const pp = papers[paper];
  const pmat = new THREE.MeshPhysicalMaterial({ color: pp.color, roughness: pp.rough, sheen: 0.7, sheenColor: new THREE.Color(pp.sheen).multiplyScalar(0.4), side: THREE.DoubleSide });
  for (let layer = 0; layer < 2; layer++) {
    const segA = 140, segH = 24;
    const geo = new THREE.CylinderGeometry(1, 1, 1, segA, segH, true);
    const pos = geo.attributes.position.array;
    const off = layer * 0.5 + r();
    for (let i = 0; i < pos.length / 3; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1] + 0.5, z = pos[i * 3 + 2];
      const a = Math.atan2(z, x);
      const rad = mix(0.065, R * (1.04 + layer * 0.07), Math.pow(y, 1.25));
      const pleat = 1 + 0.06 * Math.sin(a * 11 + off * 3) * y + 0.025 * Math.sin(a * 23 + off) * y;
      const topWave = 0.05 * Math.sin(a * 5 + off * 2) * sstep(0.85, 1, y);
      const yy = mix(-0.15, 0.5 + layer * 0.03, y) + topWave;
      const rr = rad * pleat * (1 + 0.12 * sstep(0.85, 1, y));
      pos[i * 3] = Math.cos(a) * rr; pos[i * 3 + 1] = yy; pos[i * 3 + 2] = Math.sin(a) * rr;
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, pmat);
    m.rotation.y = layer * 0.6;
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  }
  // сатиновая лента
  const satin = new THREE.MeshPhysicalMaterial({ color: paper === 'noir' ? '#8c6a3f' : '#2a2321', roughness: 0.28, sheen: 1, sheenColor: new THREE.Color('#ffe6c4').multiplyScalar(0.5), clearcoat: 0.4 });
  const rib = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.014, 12, 64), satin);
  rib.rotation.x = Math.PI / 2; rib.scale.z = 1.6; rib.position.y = -0.1;
  g.add(rib);
  // стебли снизу
  const stems = new THREE.Group();
  const sm = new THREE.MeshPhysicalMaterial({ color: '#2f4c22', roughness: 0.5 });
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.5, 8), sm);
    const a = r() * 6.28, rr = r() * 0.05;
    s.position.set(Math.cos(a) * rr, -0.42, Math.sin(a) * rr);
    s.rotation.z = (r() - 0.5) * 0.12; s.rotation.x = (r() - 0.5) * 0.12;
    stems.add(s);
  }
  g.add(stems);
  return g;
}

/* ---------- шляпная коробка с розами ---------- */
export function hatbox({ palette = 'rouge', seed = 9 } = {}) {
  const g = new THREE.Group();
  const r = rng(seed);
  const R = 0.42, H = 0.42;
  const velvetBox = new THREE.MeshPhysicalMaterial({ color: '#141113', roughness: 0.75, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color('#6d5a55') });
  const box = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 128, 1, true), velvetBox);
  box.position.y = H / 2; box.castShadow = true; box.receiveShadow = true;
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(R, 64), velvetBox); bottom.rotation.x = -Math.PI / 2;
  const gold = new THREE.MeshPhysicalMaterial({ color: '#c9a36a', metalness: 1, roughness: 0.22, envMapIntensity: 1.3 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.006, 10, 160), gold);
  rim.rotation.x = Math.PI / 2; rim.position.y = H;
  const rim2 = rim.clone(); rim2.position.y = 0.035;
  const foam = new THREE.Mesh(new THREE.CircleGeometry(R - 0.005, 64), new THREE.MeshStandardMaterial({ color: '#0b1408', roughness: 0.95 }));
  foam.rotation.x = -Math.PI / 2; foam.position.y = H - 0.03;
  g.add(box, bottom, rim, rim2, foam);
  // розы плотно сверху
  const heads = new THREE.Group();
  const step = 0.135;
  let i = 0;
  for (let ring = 0; ring < 4; ring++) {
    const n = ring === 0 ? 1 : ring * 6;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + ring * 0.3;
      const rr = ring * step;
      if (rr > R - 0.05) continue;
      const rose = new Rose({ palette, size: 0.22, seed: seed + i * 13, petals: 30, segU: 10, segV: 12 });
      rose.setBloom(0.55 + r() * 0.2);
      rose.position.set(Math.cos(a) * rr, H + 0.035 - rr * 0.06, Math.sin(a) * rr);
      rose.rotation.set((r() - 0.5) * 0.25 + Math.sin(a) * rr * 0.6, r() * 6.28, (r() - 0.5) * 0.25 - Math.cos(a) * rr * 0.6);
      heads.add(rose); i++;
    }
  }
  g.add(heads);
  return g;
}

/* ---------- сцена-студия (общая для сайта и рендеров) ---------- */
export function studioLights(scene, { shadowSize = 1024 } = {}) {
  const key = new THREE.SpotLight('#ffe3c8', 60, 12, 0.42, 0.85, 2);
  key.position.set(2.1, 3.6, 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 6;
  key.shadow.camera.near = 1; key.shadow.camera.far = 9;
  const rim = new THREE.SpotLight('#ffc2cf', 48, 10, 0.5, 0.9, 2);
  rim.position.set(-1.7, 2.6, -2.6);
  const kick = new THREE.SpotLight('#c9d6ff', 14, 10, 0.6, 1, 2);
  kick.position.set(-2.8, 0.9, 1.4);
  const hemi = new THREE.HemisphereLight('#3a3134', '#050404', 0.25);
  scene.add(key, key.target, rim, rim.target, kick, kick.target, hemi);
  return { key, rim, kick, hemi };
}
