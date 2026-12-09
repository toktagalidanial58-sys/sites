// Общие 3D-модели украшений: кольцо, камни, искры, материалы
import * as THREE from 'three';

export const METALS = {
  yellow: { color: 0xffc56b, rough: 0.13, label: 'Жёлтое золото 585' },
  white:  { color: 0xf2f1ee, rough: 0.1,  label: 'Белое золото 585' },
  rose:   { color: 0xf6b49a, rough: 0.13, label: 'Розовое золото 585' },
  plat:   { color: 0xdfe2e6, rough: 0.16, label: 'Платина 950' },
  silver: { color: 0xeef0f3, rough: 0.07, label: 'Серебро 925' },
};

export const STONES = {
  diamond:  { color: 0xffffff, att: 0xffffff, dist: 40,  label: 'Бриллиант' },
  emerald:  { color: 0x3fe08a, att: 0x13a356, dist: 1.4, label: 'Изумруд' },
  sapphire: { color: 0x6a8cff, att: 0x2246d6, dist: 1.2,  label: 'Сапфир' },
  ruby:     { color: 0xff4d6a, att: 0xd0123a, dist: 1.2,  label: 'Рубин' },
};

export function metalMat(key = 'yellow') {
  const m = METALS[key];
  const mat = new THREE.MeshPhysicalMaterial({
    color: m.color, metalness: 1, roughness: m.rough,
    clearcoat: 0.4, clearcoatRoughness: 0.06, envMapIntensity: 1.0,
  });
  mat.userData.isMetal = true;
  return mat;
}

export function setMetal(mat, key) {
  const m = METALS[key];
  mat.color.set(m.color); mat.roughness = m.rough;
}

export function stoneMat(key = 'diamond') {
  const s = STONES[key];
  return new THREE.MeshPhysicalMaterial({
    color: s.color, metalness: 0, roughness: 0,
    transmission: 1, thickness: 0.9, ior: 2.42, dispersion: 6,
    attenuationColor: new THREE.Color(s.att), attenuationDistance: s.dist,
    specularIntensity: 1, specularColor: 0xffffff,
    iridescence: 0.35, iridescenceIOR: 1.6,
    envMapIntensity: 3.2, flatShading: true, transparent: false,
  });
}

export function setStone(mat, key) {
  const s = STONES[key];
  mat.color.set(s.color); mat.attenuationColor.set(s.att); mat.attenuationDistance = s.dist;
  if (mat.userData.inner) mat.userData.inner.color.set(key === 'diamond' ? 0xffffff : s.color);
}

// камень = прозрачная оболочка + зеркальные задние грани внутри (даёт «игру»)
export function gemMesh(geo, mat) {
  if (!mat.userData.inner) {
    mat.userData.inner = new THREE.MeshPhysicalMaterial({ color: mat.color.getHex(), metalness: 1, roughness: 0.02, side: THREE.BackSide, flatShading: true, envMapIntensity: 2.2 });
  }
  const g = new THREE.Group();
  const inner = new THREE.Mesh(geo, mat.userData.inner); inner.scale.setScalar(0.965);
  g.add(inner, new THREE.Mesh(geo, mat));
  return g;
}

// Огранка «кругл. бриллиант» — профиль вращения, грани за счёт flatShading
export function brilliantGeo(R = 0.3, seg = 16) {
  const p = [
    [0.0, -0.86], [0.5, -0.46], [1.0, -0.03], [1.0, 0.03],
    [0.82, 0.17], [0.56, 0.32], [0.0, 0.32],
  ].map(([x, y]) => new THREE.Vector2(x * R + (x === 0 ? 0.0001 : 0), y * R));
  const g = new THREE.LatheGeometry(p, seg);
  return g.toNonIndexed();
}

// Шинка кольца с комфортным профилем (суперэллипс), ось отверстия — Z
export function bandGeo({ rIn = 1.0, thick = 0.13, width = 0.26, seg = 180 } = {}) {
  const pts = [];
  const a = thick / 2, b = width / 2, rc = rIn + a, n = 2.6, N = 56;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const c = Math.cos(t), s = Math.sin(t);
    pts.push(new THREE.Vector2(
      rc + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n),
      b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)
    ));
  }
  const g = new THREE.LatheGeometry(pts, seg);
  g.rotateX(Math.PI / 2);
  return g;
}

// Текстура звезды-искры
let _starTex;
export function starTex() {
  if (_starTex) return _starTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,250,235,.8)');
  g.addColorStop(0.35, 'rgba(255,230,180,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  x.globalCompositeOperation = 'lighter';
  for (const [w, h, rot] of [[126, 3, 0], [3, 126, 0], [70, 2, Math.PI / 4], [70, 2, -Math.PI / 4]]) {
    x.save(); x.translate(64, 64); x.rotate(rot);
    const lg = x.createLinearGradient(-w / 2, 0, w / 2, 0);
    if (h > w) { x.rotate(Math.PI / 2); }
    const L = Math.max(w, h);
    const g2 = x.createLinearGradient(-L / 2, 0, L / 2, 0);
    g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(0.5, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g2; x.fillRect(-L / 2, -1.5, L, 3); x.restore();
  }
  _starTex = new THREE.CanvasTexture(c); _starTex.colorSpace = THREE.SRGBColorSpace;
  return _starTex;
}

// Искры поверх камня
export function sparkles(R, count = 7) {
  const grp = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const m = new THREE.SpriteMaterial({ map: starTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
    const s = new THREE.Sprite(m);
    const a = Math.random() * Math.PI * 2, r = R * (0.2 + Math.random() * 0.75);
    s.position.set(Math.cos(a) * r, R * (Math.random() * 0.34 - 0.02), Math.sin(a) * r);
    s.userData = { ph: Math.random() * 10, sp: 0.6 + Math.random() * 1.4, base: R * (0.9 + Math.random() * 1.3) };
    grp.add(s);
  }
  grp.userData.tick = (t, k = 1) => {
    grp.children.forEach(s => {
      const u = s.userData; const v = Math.pow(Math.max(0, Math.sin(t * u.sp + u.ph)), 14);
      s.material.opacity = v * k; const sc = u.base * (0.4 + v * 0.9); s.scale.set(sc, sc, sc);
      s.material.rotation = t * 0.3 + u.ph;
    });
  };
  return grp;
}

// Закрепка «шесть лапок» + корзинка, камень вращается вокруг оси Y
export function setting(R, mat) {
  const g = new THREE.Group();
  const prongs = 6;
  for (let i = 0; i < prongs; i++) {
    const a = (i / prongs) * Math.PI * 2 + Math.PI / prongs;
    const ca = Math.cos(a), sa = Math.sin(a);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ca * R * 0.22, -R * 1.05, sa * R * 0.22),
      new THREE.Vector3(ca * R * 0.78, -R * 0.55, sa * R * 0.78),
      new THREE.Vector3(ca * R * 1.04, -R * 0.02, sa * R * 1.04),
      new THREE.Vector3(ca * R * 0.9, R * 0.17, sa * R * 0.9),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, R * 0.075, 10), mat);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(R * 0.085, 16, 12), mat);
    tip.position.copy(curve.getPoint(1)); tip.scale.set(1, 0.7, 1);
    g.add(tube, tip);
  }
  const basket = new THREE.Mesh(new THREE.TorusGeometry(R * 0.82, R * 0.05, 10, 64), mat);
  basket.rotation.x = Math.PI / 2; basket.position.y = -R * 0.5;
  const basket2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.42, R * 0.045, 10, 48), mat);
  basket2.rotation.x = Math.PI / 2; basket2.position.y = -R * 0.86;
  g.add(basket, basket2);
  return g;
}

// Гравировка на внутренней стороне шинки
export function engraving(text, rIn = 1.0, width = 0.26) {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 160;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = -1; tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ color: 0x3a2508, metalness: 0.6, roughness: 0.55, alphaMap: tex, transparent: true, side: THREE.BackSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const geo = new THREE.CylinderGeometry(rIn + 0.003, rIn + 0.003, width * 0.62, 200, 1, true);
  geo.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.set = (t) => {
    const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'italic 500 104px "Cormorant Garamond", Georgia, serif';
    const s = String(t || '').slice(0, 28);
    // текст по центру «нижней» части шинки, повторяем на противоположной стороне
    x.fillText(s, c.width * 0.5, c.height * 0.52);
    x.fillText(s, 0, c.height * 0.52); x.fillText(s, c.width, c.height * 0.52);
    tex.needsUpdate = true;
  };
  mesh.userData.set(text);
  return mesh;
}

// Помолвочное кольцо-солитер
export function solitaire({ metal = 'yellow', stone = 'diamond', R = 0.3, text = '' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  const band = new THREE.Mesh(bandGeo(), mMat);
  root.add(band);
  const head = new THREE.Group();
  const gem = gemMesh(brilliantGeo(1), sMat);
  const set = setting(1, mMat);
  const sp = sparkles(1, 8);
  head.add(gem, set, sp);
  root.add(head);
  const eng = engraving(text);
  root.add(eng);
  const api = {
    root, band, head, gem, sMat, mMat, sp, eng,
    setSize(r) { head.scale.setScalar(r); head.position.set(0, 1.115 + r * 0.98, 0); },
    setMetal(k) { setMetal(mMat, k); },
    setStone(k) { setStone(sMat, k); },
  };
  api.setSize(R);
  return api;
}

// Дорожка «этернити»: камни по верхней половине шинки
export function eternity({ metal = 'yellow', stone = 'diamond' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  root.add(new THREE.Mesh(bandGeo({ thick: 0.15, width: 0.24 }), mMat));
  const n = 13, r = 0.1, geo = brilliantGeo(r, 12);
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + (i - (n - 1) / 2) * 0.19;
    const g = gemMesh(geo, sMat);
    const rr = 1.15 + r * 0.25;
    g.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0);
    g.lookAt(Math.cos(a) * 3, Math.sin(a) * 3, 0); g.rotateX(Math.PI / 2);
    root.add(g);
    const sp = sparkles(r * 1.4, 1); sp.position.copy(g.position).multiplyScalar(1.02); root.add(sp);
  }
  return { root, mMat, sMat };
}

// Мужская печатка
export function signet({ metal = 'yellow', letter = 'A' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal);
  root.add(new THREE.Mesh(bandGeo({ thick: 0.2, width: 0.34 }), mMat));
  const shape = new THREE.Shape();
  const w = 0.42, h = 0.5, rr = 0.12;
  shape.moveTo(-w + rr, -h); shape.lineTo(w - rr, -h); shape.quadraticCurveTo(w, -h, w, -h + rr);
  shape.lineTo(w, h - rr); shape.quadraticCurveTo(w, h, w - rr, h); shape.lineTo(-w + rr, h);
  shape.quadraticCurveTo(-w, h, -w, h - rr); shape.lineTo(-w, -h + rr); shape.quadraticCurveTo(-w, -h, -w + rr, -h);
  const top = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 6, curveSegments: 24 }), mMat);
  top.geometry.center(); top.rotation.x = -Math.PI / 2; top.position.set(0, 1.3, 0);
  root.add(top);
  // инициал
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512);
  x.fillStyle = '#fff'; x.font = 'italic 600 420px "Cormorant Garamond", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(letter, 256, 280);
  const tex = new THREE.CanvasTexture(c);
  const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.84), new THREE.MeshStandardMaterial({ color: 0x2a1a06, metalness: 0.5, roughness: 0.6, alphaMap: tex, transparent: true, depthWrite: false }));
  lm.rotation.x = -Math.PI / 2; lm.position.set(0, 1.3 + 0.1 + 0.002, 0);
  root.add(lm);
  return { root, mMat };
}

// Серьги-пусеты (пара)
export function studs({ metal = 'yellow', stone = 'diamond' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  [-0.75, 0.75].forEach((x, i) => {
    const e = new THREE.Group();
    const R = 0.42;
    const gem = gemMesh(brilliantGeo(R), sMat);
    const set = setting(R, mMat);
    const halo = new THREE.Group();
    const hg = brilliantGeo(0.07, 10);
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2; const s = gemMesh(hg, sMat);
      s.position.set(Math.cos(a) * R * 1.32, -R * 0.02, Math.sin(a) * R * 1.32); halo.add(s);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.32, 0.05, 12, 72), mMat);
    ring.rotation.x = Math.PI / 2; ring.position.y = -R * 0.1;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 12), mMat); post.position.y = -0.7;
    const sp = sparkles(R, 6);
    e.add(gem, set, halo, ring, post, sp);
    e.rotation.x = 1.05; e.rotation.z = (i ? -1 : 1) * 0.12; e.position.x = x;
    root.add(e);
  });
  return { root, mMat, sMat };
}

// Подвеска-капля на цепочке
export function pendant({ metal = 'yellow', stone = 'diamond' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  // камень «груша»: профиль вращения, вытянутый по Y
  const R = 0.5;
  const gem = gemMesh(brilliantGeo(R, 14), sMat);
  gem.rotation.x = Math.PI / 2; gem.scale.set(1, 1, 1.45); // таблом к камере
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(R * 1.02, 0.045, 12, 64), mMat);
  bezel.scale.set(1, 1.45, 1);
  const bail = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.035, 12, 32), mMat);
  bail.position.y = R * 1.45 + 0.14;
  const chain = new THREE.Group();
  const link = new THREE.TorusGeometry(0.06, 0.016, 8, 20);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.9, 2.6, -0.3), new THREE.Vector3(-0.9, 1.4, 0), new THREE.Vector3(0, R * 1.45 + 0.26, 0.05),
    new THREE.Vector3(0.9, 1.4, 0), new THREE.Vector3(1.9, 2.6, -0.3),
  ]);
  const N = 120;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1); const p = curve.getPoint(t); const tg = curve.getTangent(t);
    const m = new THREE.Mesh(link, mMat); m.position.copy(p);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tg);
    m.rotateX(i % 2 ? Math.PI / 2 : 0); m.scale.set(1.4, 1, 1);
    chain.add(m);
  }
  const sp = sparkles(R, 7); sp.rotation.x = Math.PI / 2;
  root.add(gem, bezel, bail, chain, sp);
  return { root, mMat, sMat };
}

// Обручальная пара
export function weddingPair({ metal = 'yellow' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal);
  const m2 = metalMat(metal === 'yellow' ? 'white' : metal);
  const a = new THREE.Mesh(bandGeo({ thick: 0.16, width: 0.42 }), mMat);
  const b = new THREE.Mesh(bandGeo({ rIn: 0.86, thick: 0.13, width: 0.3 }), m2);
  a.position.set(-0.55, 0, 0); a.rotation.y = 0.9;
  b.position.set(0.62, -0.12, 0.2); b.rotation.set(0.25, -0.7, 0.1);
  const sMat = stoneMat('diamond'); const hg = brilliantGeo(0.06, 10);
  for (let k = 0; k < 7; k++) {
    const ang = Math.PI / 2 + (k - 3) * 0.16; const s = gemMesh(hg, sMat);
    s.position.set(Math.cos(ang) * 1.0, Math.sin(ang) * 1.0, 0); s.lookAt(Math.cos(ang) * 3, Math.sin(ang) * 3, 0); s.rotateX(Math.PI / 2);
    b.add(s);
  }
  root.add(a, b);
  return { root, mMat };
}

// Студия: отражения и свет
export function studio(renderer, scene) {
  const pm = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x050403);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const L = (w, h, d, x, y, z, i, c = 0xffffff) => {
    const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) }));
    m.scale.set(w, h, d); m.position.set(x, y, z); env.add(m);
  };
  // софтбоксы как в ювелирной фотостудии: узкие полосы света на чёрном
  L(10, 0.2, 1.2, 0, 7, -2, 2.4);             // верх, полоса
  L(10, 0.2, 0.8, 0, 7, 3, 1.6);
  L(0.2, 7, 0.9, -8, 1, 1, 2.6);              // левая полоса
  L(0.2, 7, 0.6, 8, 0, -2, 2.0, 0xffe7c4);    // правая тёплая
  L(3.5, 2.2, 0.2, -2, 1.5, 9, 0.9);          // фронтальный мягкий
  L(0.15, 3, 0.15, 3, -2, 8, 3.0);
  L(14, 0.1, 14, 0, -8, 0, 0.12, 0xffd9a0);   // тёплый пол
  for (let i = 0; i < 18; i++) L(0.18, 0.18, 0.18, (Math.random() - .5) * 18, (Math.random() - .2) * 12, (Math.random() - .5) * 18, 7);
  const rt = pm.fromScene(env, 0.02);
  scene.environment = rt.texture;
  const key = new THREE.DirectionalLight(0xfff2df, 1.2); key.position.set(3, 5, 4);
  const rim = new THREE.DirectionalLight(0xffd59a, 0.9); rim.position.set(-4, 2, -3);
  scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.04));
  return rt;
}

// Золотая пыль
export function dust(n = 500, spread = 14) {
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    p[i * 3] = (Math.random() - .5) * spread; p[i * 3 + 1] = (Math.random() - .5) * spread * 0.7; p[i * 3 + 2] = (Math.random() - .5) * spread * 0.8 - 2;
    s[i] = Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { t: { value: 0 }, px: { value: Math.min(devicePixelRatio, 2) } },
    vertexShader: `attribute float seed; uniform float t; uniform float px; varying float a;
      void main(){ vec3 q=position; q.y+=mod(t*0.08*(0.4+seed)+seed*10.,10.)-5.; q.x+=sin(t*.3+seed*20.)*.3;
      vec4 mv=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*mv;
      a=(0.35+0.65*pow(abs(sin(t*(0.5+seed)+seed*30.)),6.))*smoothstep(-16.,-2.,mv.z);
      gl_PointSize=px*(1.5+seed*3.5)*(6./-mv.z); }`,
    fragmentShader: `varying float a; void main(){ float d=length(gl_PointCoord-.5); float k=smoothstep(.5,0.,d);
      gl_FragColor=vec4(vec3(1.,.82,.5)*k,k*a); }`,
  });
  const pts = new THREE.Points(g, m);
  pts.userData.tick = (t) => (m.uniforms.t.value = t);
  return pts;
}

// Серьги-конго (кольца) с дорожкой камней
export function hoops({ metal = 'yellow', stone = 'diamond' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  const hg = brilliantGeo(0.055, 10);
  [-0.68, 0.68].forEach((x, i) => {
    const e = new THREE.Group();
    const R = 0.55;
    const t = new THREE.Mesh(new THREE.TorusGeometry(R, 0.075, 24, 120), mMat);
    e.add(t);
    for (let k = 0; k < 16; k++) {
      const a = -Math.PI / 2 + (k - 7.5) * 0.17;
      const g = gemMesh(hg, sMat);
      g.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.07);
      g.rotation.x = Math.PI / 2; e.add(g);
    }
    const sp = sparkles(0.35, 4); sp.position.set(0, -R, 0.1); e.add(sp);
    e.position.x = x; e.rotation.y = (i ? -1 : 1) * 0.35;
    root.add(e);
  });
  return { root, mMat, sMat };
}

// Теннисный браслет
export function bracelet({ metal = 'yellow', stone = 'diamond' } = {}) {
  const root = new THREE.Group();
  const mMat = metalMat(metal), sMat = stoneMat(stone);
  const n = 30, R = 1.15, geo = brilliantGeo(0.1, 12);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const cell = new THREE.Group();
    const g = gemMesh(geo, sMat);
    const cup = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 24), mMat);
    cup.rotation.x = Math.PI / 2; cup.position.y = -0.005;
    cell.add(g, cup);
    cell.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
    cell.lookAt(Math.cos(a) * 3, 0, Math.sin(a) * 3); cell.rotateX(Math.PI / 2);
    root.add(cell);
  }
  const rail = new THREE.Mesh(new THREE.TorusGeometry(R * 0.985, 0.02, 8, 200), mMat); rail.rotation.x = Math.PI / 2;
  root.add(rail);
  return { root, mMat, sMat };
}
