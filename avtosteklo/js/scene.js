import * as THREE from './three.module.min.js';

/* VIZOR — 3D-сцена.
   Лобовое стекло-триплекс в темноте студии. Отражения софтбоксов скользят по стеклу,
   камень бьёт в стекло → скол с трещинами (физика осколков), при скролле трещина растёт,
   затем UV-лампа «залечивает» скол, потом стекло раскладывается на слои триплекса. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 820;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-gl');
  window.__introDone && window.__introDone();
  throw e;
}
let dpr = Math.min(devicePixelRatio, mobile() ? 1.5 : 2);
renderer.setPixelRatio(dpr);
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050607);
const camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.05, 120);

/* ---------- студийное окружение: тёмная комната и софтбоксы ---------- */
function studio() {
  const s = new THREE.Scene();
  const box = new THREE.Mesh(new THREE.BoxGeometry(30, 16, 30), new THREE.MeshBasicMaterial({ color: 0x020303, side: THREE.BackSide }));
  s.add(box);
  const panel = (w, h, c, k, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); s.add(m);
  };
  // мягкие софтбоксы с градиентными краями — тонкие блики вместо белых пятен
  const soft = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 32); gr.addColorStop(0, '#000'); gr.addColorStop(.5, '#fff'); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 32); const t = new THREE.CanvasTexture(c); return t; })();
  const strip = (w, h, c, k, pos, look, rot = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), map: soft, side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); m.rotateZ(rot); s.add(m);
  };
  strip(16, 0.7, 0xffffff, 2.6, [0, 7.5, 3], [0, 0, 0]);             // верхняя полоса
  strip(16, 0.25, 0xffffff, 3.5, [0, 6.2, -2], [0, 0, 0]);           // вторая тонкая
  strip(12, 0.3, 0xe8f6ff, 2.2, [-8, 1.5, 4], [0, 0, 0], 1.35);      // холодная вертикаль слева
  strip(12, 0.18, 0xffffff, 3, [8.5, 1, 0], [0, 0, 0], 1.5);         // правая вертикаль
  strip(8, 0.22, 0xffe2c2, 1.6, [1, -3, 9], [0, 0, 0]);              // тёплая полоса снизу спереди
  strip(10, 0.15, 0xffffff, 2.4, [-3, 4, 8], [0, 0, 0], -0.5);       // диагональный штрих
  return s;
}
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(studio(), 0.015).texture;
scene.environmentIntensity = 0.9;

/* ---------- геометрия лобового стекла ---------- */
const W0 = 1.78, W1 = 1.4, H = 0.8, P = 7;      // ширина низа/верха (половина), высота (половина), скругление
function surf(x, y) { return -0.42 * (x / W0) ** 2 - 0.06 * (y / H) ** 2; }
function shapeXY(s, t) {
  const m = Math.max(Math.abs(s), Math.abs(t));
  let x0 = s, y0 = t;
  if (m > 1e-6) { const ds = Math.abs(s / m), dt = Math.abs(t / m); const k = 1 / Math.pow(ds ** P + dt ** P, 1 / P); x0 *= k; y0 *= k; }
  const yn = (y0 + 1) / 2;
  const x = x0 * (W0 + (W1 - W0) * yn);
  const y = y0 * H + 0.045 * (1 - (x0 * x0)) * (y0 > 0 ? 1 : -0.6);   // слегка выгнутые верх и низ
  return [x, y];
}
function glassGeo(nx = 110, ny = 56) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const s = i / nx * 2 - 1, t = j / ny * 2 - 1;
    const [x, y] = shapeXY(s, t);
    pos.push(x, y, surf(x, y)); uv.push((s + 1) / 2, (t + 1) / 2);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const geo = glassGeo();

/* ---------- материалы ---------- */
const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0xe4f1ec, metalness: 0, roughness: 0.035, transmission: 1, thickness: 0.35, ior: 1.52,
  attenuationColor: new THREE.Color(0x8fb8ad), attenuationDistance: 2.2,
  specularIntensity: 1, envMapIntensity: 1.35, side: THREE.DoubleSide, transparent: false
});
const filmMat = new THREE.MeshPhysicalMaterial({
  color: 0x6d9a92, roughness: 0.25, metalness: 0, transparent: true, opacity: 0.08,
  envMapIntensity: 0.6, side: THREE.DoubleSide, depthWrite: false
});
// чёрная керамическая рамка с точечным растром, как на настоящем лобовом
const fritMat = new THREE.ShaderMaterial({
  uniforms: { uSweep: { value: 0 } },
  vertexShader: `varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 vUv; varying vec3 vP; uniform float uSweep;
    void main(){
      vec2 st=vUv*2.-1.; float m=max(abs(st.x),abs(st.y));
      float band=step(0.958,m);
      float dz=smoothstep(0.9,0.958,m);
      // зона под зеркалом и датчиком дождя
      float mir=step(abs(st.x),0.11)*step(0.74,st.y);
      float mirD=step(abs(st.x),0.15)*smoothstep(0.6,0.74,st.y);
      dz=max(dz,mirD); band=max(band,mir);
      vec2 cell=fract(vP.xy*30.)-.5;
      float dots=step(length(cell),0.5*dz);
      float a=max(band,dots);
      if(a<.5) discard;
      float gloss=exp(-pow((vP.x*.55+vP.y*.35-uSweep)*3.2,2.))*.16;
      vec3 col=vec3(.012)+gloss;
      col=mix(col,vec3(.32,.5,.45),smoothstep(.988,.998,m));   // зелёный торец стекла
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
  side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
});

/* ---------- сборка ---------- */
const rig = new THREE.Group(); scene.add(rig);
rig.rotation.x = -0.4;                    // наклон, как у лобового
const spin = new THREE.Group(); rig.add(spin);
const outer = new THREE.Mesh(geo, glassMat);
const film = new THREE.Mesh(geo, filmMat);
const inner = new THREE.Mesh(geo, glassMat);
const frit = new THREE.Mesh(geo, fritMat);
outer.position.z = 0.012; inner.position.z = -0.012; frit.position.z = -0.004;
inner.add(frit);
spin.add(outer, film, inner);
film.renderOrder = 2;

// площадка зеркала заднего вида
const mount = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.04), new THREE.MeshStandardMaterial({ color: 0x0b0c0d, roughness: 0.45, metalness: 0.2 }));
{ const [mx, my] = shapeXY(0, 0.86); mount.position.set(mx, my, surf(mx, my) - 0.04); inner.add(mount); }

/* ---------- тонкий световой контур каждого слоя (торец стекла ловит свет) ---------- */
function edgeLine(color, op) {
  const pts = [], n = 260;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), m = Math.max(Math.abs(c), Math.abs(s));
    const [x, y] = shapeXY(c / m, s / m); pts.push(new THREE.Vector3(x, y, surf(x, y)));
  }
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, toneMapped: false }));
}
const edgeO = edgeLine(0xbfdcd6, .55), edgeI = edgeLine(0x8fb3ab, .35), edgeF = edgeLine(0x6f9c96, 0);
outer.add(edgeO); inner.add(edgeI); film.add(edgeF);

/* ---------- световое пятно-«подиум» под стеклом ---------- */
{
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(150,190,200,.22)'); gr.addColorStop(.5, 'rgba(60,90,100,.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.25; scene.add(floor);
}

/* ---------- текстура скола: R = яркость, G = расстояние от центра ---------- */
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function crackTex() {
  const S = 1024, C = S / 2, R = 490, rnd = rng(7);
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.lineCap = 'round';
  const seg = (x1, y1, x2, y2, I, w) => {
    const d = Math.min(1, Math.hypot((x1 + x2) / 2 - C, (y1 + y2) / 2 - C) / R);
    g.strokeStyle = `rgb(${I * 255 | 0},${Math.max(1, d * 255) | 0},0)`; g.lineWidth = w;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  };
  // кратер
  g.fillStyle = 'rgb(150,2,0)'; g.beginPath();
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, r = 9 + rnd() * 9; g.lineTo(C + Math.cos(a) * r, C + Math.sin(a) * r); }
  g.fill();
  for (let k = 0; k < 46; k++) { const a = rnd() * Math.PI * 2, r1 = rnd() * 6, r2 = 10 + rnd() * 22; seg(C + Math.cos(a) * r1, C + Math.sin(a) * r1, C + Math.cos(a) * r2, C + Math.sin(a) * r2, 0.95, 1.4); }
  // «бычий глаз» — полумесяцы
  for (const [r, a0, a1] of [[34, -0.6, 2.1], [46, 2.6, 4.9], [40, 4.2, 5.6]]) {
    let px = C + Math.cos(a0) * r, py = C + Math.sin(a0) * r;
    for (let a = a0; a <= a1; a += 0.06) { const rr = r + (rnd() - .5) * 3, x = C + Math.cos(a) * rr, y = C + Math.sin(a) * rr; seg(px, py, x, y, 0.6, 2); px = x; py = y; }
  }
  // лучи звезды с ветвлением
  const leg = (x, y, ang, len, w, I) => {
    let L = 0;
    while (L < len) {
      const st = 5 + rnd() * 4; ang += (rnd() - .5) * 0.32;
      const nx = x + Math.cos(ang) * st, ny = y + Math.sin(ang) * st;
      const f = 1 - L / len; seg(x, y, nx, ny, I * (0.55 + 0.45 * f), Math.max(0.7, w * f + 0.6));
      if (rnd() < 0.035 && len - L > 60) leg(nx, ny, ang + (rnd() < .5 ? -1 : 1) * (0.5 + rnd() * 0.5), (len - L) * (0.25 + rnd() * 0.3), w * 0.6, I * 0.8);
      x = nx; y = ny; L += st;
    }
  };
  const n = 9;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd() * 0.5, r0 = 14; leg(C + Math.cos(a) * r0, C + Math.sin(a) * r0, a, R * (0.3 + rnd() * 0.68), 3, 1); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
const crackMat = new THREE.ShaderMaterial({
  uniforms: { uTex: { value: crackTex() }, uGrow: { value: 0 }, uHeal: { value: 0 }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 vUv; uniform sampler2D uTex; uniform float uGrow,uHeal,uTime;
    void main(){
      vec4 c=texture2D(uTex,vUv); float I=c.r, d=c.g;
      if(I<.02) discard;
      float vis=smoothstep(uGrow+.003,uGrow-.03,d);
      float a=I*vis*(1.-smoothstep(.0,1.,uHeal));
      float front=0.;
      if(uHeal>.001&&uHeal<.999) front=smoothstep(.07,0.,abs(d-(1.-uHeal)))*I*vis*1.6;
      float ang=atan(vUv.y-.5,vUv.x-.5);
      float sp=.72+.28*sin(d*38.-uTime*1.6+ang*3.);
      vec3 col=vec3(.93,.97,1.)*a*1.35*sp+vec3(.62,.86,1.)*front;
      gl_FragColor=vec4(col,1.);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false
});
const CHIP = shapeXY(0.2, 0.18);
const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.64), crackMat);
{
  const [cx, cy] = CHIP, e = 1e-3;
  const nz = new THREE.Vector3(-(surf(cx + e, cy) - surf(cx - e, cy)) / (2 * e), -(surf(cx, cy + e) - surf(cx, cy - e)) / (2 * e), 1).normalize();
  decal.position.set(cx, cy, surf(cx, cy) + 0.016);
  decal.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), nz);
  outer.add(decal);
}

/* ---------- огни ночной дороги за стеклом (непрозрачные, чтобы преломлялись) ---------- */
const bokeh = (() => {
  const N = mobile() ? 40 : 64, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N), sp = new Float32Array(N);
  const r = rng(3), pal = [[1, .62, .3], [1, .78, .52], [.95, .16, .12], [.85, .92, 1], [.55, .75, 1]];
  for (let i = 0; i < N; i++) {
    const lane = r();
    pos[i * 3] = (r() - .5) * 22; pos[i * 3 + 1] = -1.8 + r() * (lane < .5 ? .6 : 2.6); pos[i * 3 + 2] = -10 - r() * 22;
    const p = pal[lane < .5 ? (r() < .5 ? 2 : 3) : (r() < .7 ? 0 : (r() < .5 ? 1 : 4))];
    const k = 0.5 + r() * 0.9; col.set([p[0] * k, p[1] * k, p[2] * k], i * 3);
    sz[i] = 30 + r() * 90; sp[i] = (r() - .35) * 2.2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('size', new THREE.BufferAttribute(sz, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float size; attribute vec3 color; varying vec3 vC; uniform float uPx;
      void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*uPx*(4./-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard;
      float f=smoothstep(1.,.15,d)*(.75+.25*smoothstep(.8,.95,d)); f*=f; gl_FragColor=vec4(vC*f*.32+vec3(.02,.024,.026)*(1.-f),1.);
      #include <colorspace_fragment>
      }`
  });
  const p = new THREE.Points(g, m); p.userData = { sp, N }; p.frustumCulled = false; scene.add(p);
  return p;
})();

/* ---------- пыль в свете ---------- */
const dust = (() => {
  const N = mobile() ? 220 : 420, pos = new Float32Array(N * 3), r = rng(11);
  for (let i = 0; i < N; i++) pos.set([(r() - .5) * 9, (r() - .5) * 5, -2.5 + r() * 3.7], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `uniform float uT,uPx; varying float vA;
      void main(){ vec3 p=position; p.y+=mod(uT*.05+p.x*.3,5.)-2.5+sin(uT*.3+p.z)*.1; p.x+=sin(uT*.2+p.y*2.)*.15;
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=uPx*(1.6+fract(position.x*17.)*2.4)*(3./-mv.z);
        vA=smoothstep(4.5,1.,abs(p.x-.6))*.55; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(vec3(.9,.95,1.)*vA*(1.-d*2.),1.); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p); return p;
})();

/* ---------- удар камня: камень, вспышка, осколки с гравитацией ---------- */
const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.022, 0), new THREE.MeshStandardMaterial({ color: 0x4a4744, roughness: 0.9 }));
rock.visible = false; scene.add(rock);
const glow = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(200,235,255,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
})();
const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false }));
scene.add(flash);
const SH = 70;
const shards = (() => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SH * 3), 3));
  const m = new THREE.PointsMaterial({ size: 0.02, map: glow, color: 0xe8f6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.userData.v = new Float32Array(SH * 3); scene.add(p); return p;
})();

/* ---------- UV-лампа для ремонта ---------- */
const uv = new THREE.Group(); scene.add(uv);
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.0035, 12, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xbfe3ff).multiplyScalar(2.2), toneMapped: false, transparent: true, opacity: 0 }));
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.002, 8, 72), ring.material);
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x9fd2ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false }));
halo.scale.setScalar(0.5);
uv.add(ring, ring2, halo);
const uvLight = new THREE.PointLight(0xaad8ff, 0, 1.2, 2); uv.add(uvLight);

/* ---------- ключевые состояния по скроллу ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const chipW = new THREE.Vector3(), chipN = new THREE.Vector3();
function layout() {
  const m = mobile();
  camera.fov = m ? 50 : 36; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  rig.scale.setScalar(m ? 0.74 : 1);
}
// t: 'c' — смотреть на скол, 'o' — на центр
const S = {
  hero:  { t: 'o', tx: -1.05, ty: 0,    off: V(0, .12, 6.4),    my: -0.32, ex: 0, cr: .3, he: 0, uv: 0, dim: 0 },
  chipA: { t: 'c', tx: .3,   ty: .02,  off: V(-.5, .14, 1.7),  my: -0.2, ex: 0, cr: .42, he: 0, uv: 0, dim: 0 },
  chipB: { t: 'c', tx: .26,  ty: .02,  off: V(-.3, .1, 1.45),  my: -0.16, ex: 0, cr: 1, he: 0, uv: 0, dim: 0 },
  repA:  { t: 'c', tx: -.3,  ty: 0,    off: V(.32, .06, 1.35), my: -0.1, ex: 0, cr: 1, he: 0, uv: 1, dim: 0 },
  repB:  { t: 'c', tx: -.28, ty: 0,    off: V(.22, .02, 1.2),  my: -0.08, ex: 0, cr: 1, he: 1, uv: 1, dim: 0 },
  layA:  { t: 'o', tx: 1.2,  ty: .05,  off: V(2.6, 1.0, 5.3),  my: .5, ex: .25, cr: 1, he: 1, uv: 0, dim: 0 },
  layB:  { t: 'o', tx: 1.25, ty: .05,  off: V(3.1, 1.25, 4.6), my: .62, ex: 1, cr: 1, he: 1, uv: 0, dim: 0 },
  rest:  { t: 'o', tx: 0,    ty: .1,   off: V(0, .5, 8.6),     my: 0, ex: 0, cr: 1, he: 1, uv: 0, dim: .62 }
};
// для телефона: стекло в верхней части экрана, текст снизу
function adapt(s) {
  if (!mobile()) return s;
  const o = { ...s, off: s.off.clone() };
  o.tx = 0; o.ty = s.t === 'c' ? -0.3 : (s === S.hero ? -2.0 : -1.25);
  o.off.multiplyScalar(s.t === 'c' ? 1.3 : (s === S.hero ? 1.2 : 1.15)); o.off.x *= 0.4;
  if (s === S.rest) o.dim = .7;
  return o;
}
let keys = [];
function measure() {
  const secs = [...document.querySelectorAll('[data-s]')], vh = innerHeight;
  const top = el => el.getBoundingClientRect().top + scrollY;
  const [h0, s1, s2, s3, s4] = secs;
  keys = [
    [0, S.hero],
    [top(s1) - vh * .15, S.chipA],
    [top(s1) + s1.offsetHeight - vh, S.chipB],
    [top(s2) - vh * .05, S.repA],
    [top(s2) + s2.offsetHeight - vh * 1.05, S.repB],
    [top(s3) - vh * .1, S.layA],
    [top(s3) + s3.offsetHeight - vh, S.layB],
    [top(s4) - vh * .35, S.rest]
  ];
  for (let i = 1; i < keys.length; i++) if (keys[i][0] <= keys[i - 1][0]) keys[i][0] = keys[i - 1][0] + 1;
}
const ease = x => x * x * (3 - 2 * x);
const cur = { tx: 0, ty: 0, off: V(0, 0, 6), my: 0, ex: 0, cr: 0, he: 0, uv: 0, dim: 0, tc: 0 };
const tgt = { ...cur, off: V(0, 0, 6) };
function sample(y) {
  let i = 0; while (i < keys.length - 1 && y > keys[i + 1][0]) i++;
  const [y0, a0] = keys[i], [y1, b0] = keys[Math.min(i + 1, keys.length - 1)];
  const a = adapt(a0), b = adapt(b0);
  const k = y1 > y0 ? ease(Math.min(1, Math.max(0, (y - y0) / (y1 - y0)))) : 0;
  const L = (p, q) => p + (q - p) * k;
  tgt.tx = L(a.tx, b.tx); tgt.ty = L(a.ty, b.ty); tgt.off.lerpVectors(a.off, b.off, k);
  tgt.my = L(a.my, b.my); tgt.ex = L(a.ex, b.ex); tgt.cr = L(a.cr, b.cr); tgt.he = L(a.he, b.he);
  tgt.uv = L(a.uv, b.uv); tgt.dim = L(a.dim, b.dim);
  tgt.tc = L(a.t === 'c' ? 1 : 0, b.t === 'c' ? 1 : 0);
}

/* ---------- мышь с инерцией ---------- */
const mouse = { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0 };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; } }, { passive: true });

/* ---------- DOM-связки ---------- */
const dimEl = document.getElementById('dim'), stepsEl = [...document.querySelectorAll('#steps li')], rbar = document.getElementById('rbar');
let lastHe = -1;
function dom() {
  dimEl.style.opacity = cur.dim.toFixed(3);
  const h = Math.round(tgt.he * 100) / 100;
  if (h !== lastHe) {
    lastHe = h;
    stepsEl.forEach((li, i) => li.classList.toggle('on', h >= i / 4 + 0.02 || (i === 0 && tgt.uv > .5)));
    if (rbar) rbar.style.width = (h * 100) + '%';
  }
}

/* ---------- анимация удара ---------- */
let impact = reduce ? 2 : 0;   // 0 — ждём, 1 — летит, 2 — готово
let tImpact = 0, crackIntro = reduce ? 1 : 0, shardLife = 0;
const rockFrom = new THREE.Vector3(), rockVel = new THREE.Vector3();
function startShards() {
  const p = shards.geometry.attributes.position.array, v = shards.userData.v, r = rng(Math.random() * 1e9 | 0);
  for (let i = 0; i < SH; i++) {
    p.set([chipW.x, chipW.y, chipW.z], i * 3);
    const d = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize().multiplyScalar(.25 + r() * .9).addScaledVector(chipN, .6 + r() * .9);
    v.set([d.x, d.y, d.z], i * 3);
  }
  shards.geometry.attributes.position.needsUpdate = true; shardLife = 1.3;
}

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
const look = new THREE.Vector3(), camPos = new THREE.Vector3(), center = new THREE.Vector3();
let frames = 0, slow = 0, t = 0, introCalled = false;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05); t += dt;
  sample(scrollY);
  // инерция: критически демпфированное сглаживание
  const k = 1 - Math.exp(-dt * 3.2);
  for (const f of ['tx', 'ty', 'my', 'ex', 'cr', 'he', 'uv', 'dim', 'tc']) cur[f] += (tgt[f] - cur[f]) * k;
  cur.off.lerp(tgt.off, k);
  // пружина мыши
  const kx = 28, dmp = 9;
  mouse.vx += ((mouse.x - mouse.sx) * kx - mouse.vx * dmp) * dt; mouse.vy += ((mouse.y - mouse.sy) * kx - mouse.vy * dmp) * dt;
  mouse.sx += mouse.vx * dt; mouse.sy += mouse.vy * dt;

  // стекло
  const idle = reduce ? 0 : Math.sin(t * .35) * .035;
  spin.rotation.y = cur.my + idle + mouse.sx * .14;
  spin.rotation.x = mouse.sy * .07 + (reduce ? 0 : Math.sin(t * .27) * .012);
  outer.position.z = 0.012 + cur.ex * 0.55;
  inner.position.z = -0.012 - cur.ex * 0.55;
  filmMat.opacity = 0.07 + cur.ex * 0.42;
  edgeF.material.opacity = cur.ex * 0.7;
  film.position.x = 0; outer.position.x = cur.ex * 0.3; inner.position.x = -cur.ex * 0.3; outer.position.y = cur.ex * 0.16; inner.position.y = -cur.ex * 0.16;
  rig.updateMatrixWorld(true);
  decal.getWorldPosition(chipW);
  chipN.set(0, 0, 1).applyQuaternion(decal.getWorldQuaternion(new THREE.Quaternion()));
  center.set(0, 0, 0);

  // камера: смесь «смотреть на центр» и «смотреть на скол»
  look.lerpVectors(center, chipW, cur.tc);
  look.x += cur.tx; look.y += cur.ty;
  camPos.copy(look).add(cur.off);
  camPos.x += mouse.sx * .18; camPos.y -= mouse.sy * .1;
  camera.position.copy(camPos); camera.lookAt(look);

  // отражения скользят по стеклу
  if (!reduce) scene.environmentRotation.y = Math.sin(t * .11) * .9 + scrollY * .0004;
  fritMat.uniforms.uSweep.value = Math.sin(t * .4) * 2.2;

  // удар камня
  if (impact === 0 && t > 1.1) {
    impact = 1; tImpact = 0;
    rockFrom.copy(chipW).addScaledVector(chipN, 3.2).add(V(-1.6, 0.9, 0));
    rock.position.copy(rockFrom); rock.visible = true;
  }
  if (impact === 1) {
    tImpact += dt; const p = Math.min(1, tImpact / 0.42);
    rock.position.lerpVectors(rockFrom, chipW, p * p); rock.position.y += Math.sin(p * Math.PI) * 0.25;
    rock.rotation.x += dt * 14; rock.rotation.y += dt * 9;
    if (p >= 1) {
      impact = 2; startShards(); flash.material.opacity = 1;
      rockVel.copy(chipN).multiplyScalar(1.4).add(V(-0.6, 0.8, 0));
    }
  }
  if (impact === 2 && rock.visible) {
    rockVel.y -= 9.8 * dt * 0.6; rock.position.addScaledVector(rockVel, dt);
    rock.rotation.z += dt * 10; if (rock.position.y < chipW.y - 3) rock.visible = false;
  }
  if (impact === 2 && crackIntro < 1) crackIntro = Math.min(1, crackIntro + dt / 0.35);
  // вспышка
  if (flash.material.opacity > 0) {
    flash.position.copy(chipW).addScaledVector(chipN, 0.01);
    flash.material.opacity = Math.max(0, flash.material.opacity - dt * 3.2);
    flash.scale.setScalar(0.12 + (1 - flash.material.opacity) * 0.6);
  }
  // осколки: скорость + гравитация + сопротивление воздуха
  if (shardLife > 0) {
    shardLife -= dt;
    const p = shards.geometry.attributes.position.array, v = shards.userData.v;
    for (let i = 0; i < SH * 3; i += 3) {
      v[i + 1] -= 9.8 * dt * 0.35; v[i] *= 1 - dt * .8; v[i + 2] *= 1 - dt * .8;
      p[i] += v[i] * dt; p[i + 1] += v[i + 1] * dt; p[i + 2] += v[i + 2] * dt;
    }
    shards.geometry.attributes.position.needsUpdate = true;
    shards.material.opacity = Math.max(0, Math.min(1, shardLife / 0.8));
  }

  // трещина
  crackMat.uniforms.uGrow.value = Math.min(cur.cr, 0.3 * ease(crackIntro) + (crackIntro >= 1 ? 1 : 0));
  crackMat.uniforms.uHeal.value = cur.he;
  crackMat.uniforms.uTime.value = t;

  // UV-лампа
  const u = cur.uv;
  uv.position.copy(chipW).addScaledVector(chipN, 0.05 + (1 - u) * 0.25);
  uv.lookAt(uv.position.clone().add(chipN));
  ring.rotation.z += dt * 1.6; ring2.rotation.z -= dt * 2.4;
  ring.material.opacity = u * (0.75 + 0.25 * Math.sin(t * 6));
  halo.material.opacity = u * 0.55; halo.scale.setScalar(0.35 + 0.08 * Math.sin(t * 3));
  uvLight.intensity = u * 1.4;

  // огни дороги едут
  if (!reduce) {
    const a = bokeh.geometry.attributes.position.array, sp = bokeh.userData.sp;
    for (let i = 0; i < bokeh.userData.N; i++) { let z = a[i * 3 + 2] + sp[i] * dt; if (z > -10) z = -32; if (z < -32) z = -10; a[i * 3 + 2] = z; }
    bokeh.geometry.attributes.position.needsUpdate = true;
  }
  dust.material.uniforms.uT.value = t;

  dom();
  renderer.render(scene, camera);

  if (!introCalled && frames > 2) { introCalled = true; window.__introDone && window.__introDone(); }
  // адаптивное качество: если кадры тяжёлые — снижаем плотность пикселей
  frames++;
  if (dt > 0.024) slow++; else slow = Math.max(0, slow - 1);
  if (slow > 60 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); slow = 0; bokeh.material.uniforms.uPx.value = dust.material.uniforms.uPx.value = dpr; }
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  layout(); measure();
}
addEventListener('resize', resize);
addEventListener('load', measure);
layout(); measure();
setTimeout(measure, 800);
renderer.setAnimationLoop(() => { if (!document.hidden) frame(); });
