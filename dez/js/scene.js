import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* ZERO — 3D-сцена.
   Белый архитектурный макет квартиры (спальня + гостиная) в темноте.
   В швах матраса, у плинтусов и под диваном — тёмные точки (вредители).
   При скролле: мятная плоскость «тумана» проходит через комнату — точки исчезают,
   затем по периметру загорается защитный барьер и комнату накрывает тонкий купол. */

const canvas = document.getElementById('gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth < 820;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-gl');
  window.__introDone && window.__introDone();
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const BG = 0x06080a;
const MINT = new THREE.Color(0x7ff0c8);
const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
scene.fog = new THREE.Fog(BG, 14, 30);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 80);

/* ---------- свет ---------- */
scene.add(new THREE.HemisphereLight(0xdfe8e4, 0x0a0c0d, 0.45));
const key = new THREE.DirectionalLight(0xfff6ea, 2.1);
key.position.set(-5, 9, 6);
key.castShadow = true;
key.shadow.mapSize.set(isMobile() ? 1024 : 2048, isMobile() ? 1024 : 2048);
key.shadow.camera.left = -7; key.shadow.camera.right = 7;
key.shadow.camera.top = 7; key.shadow.camera.bottom = -7;
key.shadow.camera.near = 1; key.shadow.camera.far = 30;
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
key.shadow.radius = 4;
scene.add(key);
const rim = new THREE.DirectionalLight(0x9ff5d6, 0.0);
rim.position.set(6, 4, -6);
scene.add(rim);

/* ---------- макет ---------- */
const room = new THREE.Group();
scene.add(room);
const W = 9, D = 6.4, H = 2.7, T = 0.16; // ширина, глубина, высота стен, толщина
const mWall = new THREE.MeshStandardMaterial({ color: 0xe9e7e1, roughness: 0.88, metalness: 0 });
const mFloor = new THREE.MeshStandardMaterial({ color: 0xd8d5cd, roughness: 0.92 });
const mSoft = new THREE.MeshStandardMaterial({ color: 0xf1efea, roughness: 0.96 });
const mDark = new THREE.MeshStandardMaterial({ color: 0xbfbbb2, roughness: 0.8 });

function box(w, h, d, mat, x, y, z, parent = room) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
// плита пола (срез макета)
box(W + T * 2, 0.3, D + T * 2, mWall, 0, -0.15, 0);
box(W, 0.02, D, mFloor, 0, 0.01, 0);
// стены: задняя и левая (разрез «кукольного домика»)
box(W + T * 2, H, T, mWall, 0, H / 2, -D / 2 - T / 2);
box(T, H, D + T, mWall, -W / 2 - T / 2, H / 2, -T / 2);
// перегородка между спальней и гостиной с проёмом
box(T, H, 2.6, mWall, 0.6, H / 2, -D / 2 + 1.3);
box(T, 0.5, 1.4, mWall, 0.6, H - 0.25, -D / 2 + 3.3);
// окно в задней стене (рама)
const win = new THREE.Group(); room.add(win);
box(1.9, 1.3, 0.05, new THREE.MeshStandardMaterial({ color: 0x9fb8b0, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 }), -2.4, 1.55, -D / 2 + 0.01, win);
box(2.05, 0.08, 0.2, mWall, -2.4, 0.86, -D / 2 + 0.08, win);
// плинтусы
const baseH = 0.07;
box(W, baseH, 0.03, mDark, 0, baseH / 2, -D / 2 + 0.015);
box(0.03, baseH, D, mDark, -W / 2 + 0.015, baseH / 2, 0);

// СПАЛЬНЯ (слева)
const bed = new THREE.Group(); room.add(bed);
bed.position.set(-2.55, 0, -1.55);
box(2.0, 0.32, 2.3, mDark, 0, 0.16, 0, bed);          // основание
const mattress = box(1.9, 0.26, 2.2, mSoft, 0, 0.45, 0.02, bed);
box(2.1, 1.0, 0.12, mWall, 0, 0.5, -1.18, bed);       // изголовье
box(0.7, 0.12, 0.42, mSoft, -0.45, 0.64, -0.82, bed); // подушки
box(0.7, 0.12, 0.42, mSoft, 0.45, 0.64, -0.82, bed);
box(1.94, 0.04, 1.3, new THREE.MeshStandardMaterial({ color: 0xe2ded6, roughness: 1 }), 0, 0.6, 0.45, bed); // плед
box(0.5, 0.5, 0.45, mWall, -1.4, 0.25, -0.9, bed);    // тумбы
box(0.5, 0.5, 0.45, mWall, 1.4, 0.25, -0.9, bed);
box(2.4, 2.3, 0.62, mWall, -W / 2 + 0.36, 1.15, 1.6).rotation.y = Math.PI / 2; // шкаф
box(3.0, 0.015, 2.0, new THREE.MeshStandardMaterial({ color: 0xcac6bd, roughness: 1 }), -2.5, 0.03, 0.5); // ковёр

// ГОСТИНАЯ (справа)
const sofa = new THREE.Group(); room.add(sofa);
sofa.position.set(2.7, 0, -1.9);
box(2.6, 0.38, 0.95, mSoft, 0, 0.19, 0, sofa);
box(2.6, 0.55, 0.22, mSoft, 0, 0.62, -0.38, sofa);
box(0.22, 0.55, 0.95, mSoft, -1.2, 0.42, 0, sofa);
box(0.22, 0.55, 0.95, mSoft, 1.2, 0.42, 0, sofa);
box(0.78, 0.12, 0.7, mSoft, -0.4, 0.44, 0.05, sofa);
box(0.78, 0.12, 0.7, mSoft, 0.4, 0.44, 0.05, sofa);
box(1.3, 0.32, 0.7, mWall, 2.7, 0.16, -0.3);           // журнальный стол
box(1.9, 0.55, 0.42, mWall, 2.7, 0.27, 2.3);           // тумба ТВ
box(1.5, 0.82, 0.05, new THREE.MeshStandardMaterial({ color: 0x15191b, roughness: 0.25, metalness: 0.3 }), 2.7, 1.0, 2.38);
// растение — абстрактное
const pot = box(0.34, 0.42, 0.34, mWall, 4.05, 0.21, -2.7);
const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), mSoft);
leaf.position.set(4.05, 0.85, -2.7); leaf.castShadow = true; room.add(leaf);

room.traverse(o => { if (o.isMesh) o.matrixAutoUpdate = true; });

/* ---------- вредители ---------- */
const N = isMobile() ? 520 : 1100;
const pestGeo = new THREE.SphereGeometry(1, 8, 6);
pestGeo.scale(0.034, 0.016, 0.05);
const pestMat = new THREE.MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.32, metalness: 0.15 });
const pests = new THREE.InstancedMesh(pestGeo, pestMat, N);
pests.castShadow = false;
pests.frustumCulled = false;
pests.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(pests);

// зоны обитания: [центр x, y, z, разброс x, разброс z, вес]
const bedWorld = new THREE.Vector3(); bed.getWorldPosition(bedWorld);
const zones = [
  // швы матраса — край по периметру на высоте верха матраса
  { kind: 'rect', cx: bedWorld.x, cy: 0.585, cz: bedWorld.z + 0.02, hw: 0.95, hd: 1.1, w: 0.34 },
  // плинтус задней стены
  { kind: 'line', x0: -W / 2 + 0.1, x1: W / 2 - 0.1, y: 0.035, z: -D / 2 + 0.07, w: 0.2 },
  // плинтус левой стены
  { kind: 'lineZ', z0: -D / 2 + 0.1, z1: D / 2 - 0.1, y: 0.035, x: -W / 2 + 0.07, w: 0.12 },
  // под диваном
  { kind: 'area', cx: 2.7, cy: 0.025, cz: -1.3, hw: 1.4, hd: 0.25, w: 0.18 },
  // под кроватью
  { kind: 'area', cx: bedWorld.x, cy: 0.025, cz: bedWorld.z + 1.25, hw: 1.0, hd: 0.15, w: 0.16 }
];
const P = [];
const rnd = (a, b) => a + Math.random() * (b - a);
function pickZone() { let r = Math.random(), s = 0; for (const z of zones) { s += z.w; if (r <= s) return z; } return zones[0]; }
for (let i = 0; i < N; i++) {
  const z = pickZone();
  let x, y, zz;
  if (z.kind === 'rect') {
    const side = Math.floor(Math.random() * 4);
    if (side < 2) { x = rnd(z.cx - z.hw, z.cx + z.hw); zz = z.cz + (side ? z.hd : -z.hd) + rnd(-0.03, 0.03); }
    else { zz = rnd(z.cz - z.hd, z.cz + z.hd); x = z.cx + (side === 2 ? z.hw : -z.hw) + rnd(-0.03, 0.03); }
    y = z.cy;
  } else if (z.kind === 'line') { x = rnd(z.x0, z.x1); y = z.y; zz = z.z + rnd(0, 0.12); }
  else if (z.kind === 'lineZ') { zz = rnd(z.z0, z.z1); y = z.y; x = z.x + rnd(0, 0.12); }
  else { x = rnd(z.cx - z.hw, z.cx + z.hw); y = z.cy; zz = rnd(z.cz - z.hd, z.cz + z.hd); }
  P.push({ hx: x, hz: zz, x, y, z: zz, a: Math.random() * Math.PI * 2, sp: rnd(0.08, 0.22), s: rnd(0.7, 1.25), life: 1, ph: Math.random() * 10, pause: 0 });
}
const dummy = new THREE.Object3D();

/* ---------- плоскость тумана (скан) ---------- */
const scanMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uT: { value: 0 }, uA: { value: 0 }, uC: { value: MINT.clone() } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uT; uniform float uA; uniform vec3 uC; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){
      float edge = smoothstep(.0,.06,vUv.x) * (1.-smoothstep(.94,1.,vUv.x));
      float vert = 1.-smoothstep(.55,1.,vUv.y);
      float mist = n(vUv*vec2(6.,3.)+vec2(0.,-uT*.25))*.6 + n(vUv*vec2(14.,7.)+vec2(uT*.1,-uT*.4))*.4;
      float a = (.10 + mist*.22) * vert * edge;
      gl_FragColor = vec4(uC, a*uA);
    }`
});
const scan = new THREE.Mesh(new THREE.PlaneGeometry(D + 0.4, H + 0.6), scanMat);
scan.rotation.y = Math.PI / 2;
scene.add(scan);
// яркая кромка
const edgeMat = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const edge = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, D + 0.4), edgeMat);
scene.add(edge);
const edge2 = new THREE.Mesh(new THREE.BoxGeometry(0.008, H + 0.6, 0.008), edgeMat);
scene.add(edge2);

// частицы тумана, оседающие за плоскостью
const FN = isMobile() ? 700 : 1600;
const fogGeo = new THREE.BufferGeometry();
const fp = new Float32Array(FN * 3), fs = new Float32Array(FN);
const fogData = [];
for (let i = 0; i < FN; i++) {
  fogData.push({ x: 0, y: rnd(0.05, 2.4), z: rnd(-D / 2, D / 2), vx: rnd(-0.25, -0.05), vy: rnd(-0.08, 0.02), born: -10, l: rnd(1.6, 3.2) });
  fs[i] = rnd(0.5, 1.4);
}
fogGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
fogGeo.setAttribute('aS', new THREE.BufferAttribute(fs, 1));
const fogA = new Float32Array(FN); fogGeo.setAttribute('aA', new THREE.BufferAttribute(fogA, 1));
const fogMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uC: { value: MINT.clone() }, uPx: { value: renderer.getPixelRatio() } },
  vertexShader: `attribute float aS; attribute float aA; varying float vA; uniform float uPx;
    void main(){ vA=aA; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*28.*uPx/-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 uC; varying float vA;
    void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d); gl_FragColor=vec4(uC,a*vA*.55); }`
});
const fog = new THREE.Points(fogGeo, fogMat);
fog.frustumCulled = false;
scene.add(fog);

/* ---------- барьер ---------- */
const barrier = new THREE.Group(); scene.add(barrier);
const barMat = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const bw = 0.025;
const segs = [
  [W, bw, bw, 0, 0.02, -D / 2 + 0.11],
  [bw, bw, D, -W / 2 + 0.11, 0.02, 0],
  [W, bw, bw, 0, 0.02, D / 2 - 0.02],
  [bw, bw, D, W / 2 - 0.02, 0.02, 0]
];
segs.forEach(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(s[0], s[1], s[2]), barMat); m.position.set(s[3], s[4], s[5]); barrier.add(m); });
// мягкое свечение пола по периметру
const glowMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uA: { value: 0 }, uC: { value: MINT.clone() }, uT: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uA; uniform vec3 uC; uniform float uT; varying vec2 vUv;
    void main(){ vec2 d=min(vUv,1.-vUv); float e=min(d.x*${(W / D).toFixed(3)},d.y); float g=exp(-e*38.);
      float wave = .65 + .35*sin(uT*1.6 - e*60.);
      gl_FragColor=vec4(uC, g*uA*.55*wave); }`
});
const glow = new THREE.Mesh(new THREE.PlaneGeometry(W, D), glowMat);
glow.rotation.x = -Math.PI / 2; glow.position.y = 0.025;
barrier.add(glow);
// купол
const domeMat = new THREE.MeshBasicMaterial({ color: MINT, wireframe: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const dome = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 4), domeMat);
dome.scale.set(W * 0.62, 3.6, D * 0.7);
dome.position.y = 0;
barrier.add(dome);
// отсечь нижнюю половину купола
dome.geometry = (() => {
  const g = dome.geometry.toNonIndexed(); const p = g.attributes.position; const keep = [];
  for (let i = 0; i < p.count; i += 3) { if (p.getY(i) > -0.02 && p.getY(i + 1) > -0.02 && p.getY(i + 2) > -0.02) for (let k = 0; k < 3; k++) keep.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k)); }
  const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); return ng;
})();

/* ---------- камера ---------- */
const target = new THREE.Vector3(0, 0.6, 0);
const camA = { r: 13.6, th: 0.62, ph: 0.74 };  // герой
const camB = { r: 10.4, th: 0.42, ph: 0.62 };  // во время обработки — ближе
const camC = { r: 15.2, th: 0.78, ph: 0.86 };  // барьер — выше и дальше
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth - 0.5); mouse.ty = (e.clientY / innerHeight - 0.5); }, { passive: true });
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function setView() {
  const w = innerWidth, h = innerHeight;
  camera.aspect = w / h;
  if (isMobile()) { camera.setViewOffset(w, h, 0, h * 0.2, w, h); camera.fov = 44; }
  else { camera.setViewOffset(w, h, -w * 0.2, 0, w, h); camera.fov = 32; }
  camera.updateProjectionMatrix();
}
setView();
addEventListener('resize', () => {
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.5 : 2));
  renderer.setSize(innerWidth, innerHeight, false);
  fogMat.uniforms.uPx.value = renderer.getPixelRatio();
  setView();
});

/* ---------- цикл ---------- */
const clock = new THREE.Clock();
let sp = 0; // сглаженный прогресс
const solid = document.querySelector('.solid');

let first = true;
function frame() {
  requestAnimationFrame(frame);
  const coveredTop = solid.getBoundingClientRect().top;
  if (coveredTop <= 0 && !first) return; // сцена полностью закрыта
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const pr = window.__prog || 0;
  sp += (pr - sp) * (reduce ? 1 : Math.min(1, dt * 5));

  // фазы
  const kill = clamp((sp - 0.25) / 0.45, 0, 1);     // проход тумана
  const bar = clamp((sp - 0.66) / 0.24, 0, 1);      // барьер
  const scanX = lerp(-W / 2 - 0.6, W / 2 + 0.6, ease(kill));
  const scanOn = kill > 0 && kill < 1 ? 1 : 0;

  // камера
  const k1 = ease(clamp(sp / 0.4, 0, 1)), k2 = ease(clamp((sp - 0.6) / 0.35, 0, 1));
  const r = lerp(lerp(camA.r, camB.r, k1), camC.r, k2) * (isMobile() ? (innerHeight / innerWidth > 1.6 ? 1.55 : 1.3) : 1);
  const th = lerp(lerp(camA.th, camB.th, k1), camC.th, k2) + (reduce ? 0 : Math.sin(t * 0.08) * 0.05);
  const ph = lerp(lerp(camA.ph, camB.ph, k1), camC.ph, k2);
  mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
  const TH = th + mouse.x * 0.12, PH = clamp(ph - mouse.y * 0.06, 0.3, 1.2);
  camera.position.set(target.x + r * Math.sin(TH) * Math.cos(PH), target.y + r * Math.sin(PH), target.z + r * Math.cos(TH) * Math.cos(PH));
  camera.lookAt(target);

  // вредители
  let alive = 0;
  for (let i = 0; i < N; i++) {
    const p = P[i];
    const dead = p.x < scanX - 0.05;
    p.life += ((dead ? 0 : 1) - p.life) * Math.min(1, dt * (dead ? 6 : 3));
    if (p.life > 0.02) {
      alive++;
      if (!reduce && !dead) {
        if (p.pause > 0) p.pause -= dt;
        else {
          p.a += Math.sin(t * 1.3 + p.ph) * dt * 2.2;
          p.x += Math.cos(p.a) * p.sp * dt; p.z += Math.sin(p.a) * p.sp * dt;
          const dx = p.x - p.hx, dz = p.z - p.hz;
          if (dx * dx + dz * dz > 0.05) p.a = Math.atan2(-dz, -dx) + rnd(-0.6, 0.6);
          if (Math.random() < 0.004) p.pause = rnd(0.4, 1.8);
        }
      }
      dummy.position.set(p.x, p.y + 0.012, p.z);
      dummy.rotation.set(0, -p.a + Math.PI / 2, 0);
      const s = p.s * p.life;
      dummy.scale.set(s, s, s);
    } else {
      dummy.scale.set(0, 0, 0);
    }
    dummy.updateMatrix();
    pests.setMatrixAt(i, dummy.matrix);
  }
  pests.instanceMatrix.needsUpdate = true;
  window.__alive = alive;

  // скан
  scan.position.set(scanX, H / 2 + 0.15, 0);
  scanMat.uniforms.uT.value = t;
  scanMat.uniforms.uA.value += ((scanOn ? 1 : 0) - scanMat.uniforms.uA.value) * Math.min(1, dt * 6);
  edge.position.set(scanX, 0.03, 0);
  edge2.position.set(scanX, H / 2 + 0.15, D / 2 + 0.2);
  edgeMat.opacity = scanMat.uniforms.uA.value * 0.95;
  rim.intensity = scanMat.uniforms.uA.value * 0.8 + bar * 0.5;
  rim.position.set(scanX + 2, 4, 2);

  // туман
  const pa = fogGeo.attributes.position.array;
  for (let i = 0; i < FN; i++) {
    const f = fogData[i];
    let age = t - f.born;
    if (scanOn && age > f.l && Math.random() < 0.08) { f.born = t; f.x = scanX + rnd(-0.1, 0.1); f.y = rnd(0.05, 2.6); f.z = rnd(-D / 2, D / 2); age = 0; }
    if (!reduce) { f.x += f.vx * dt; f.y = Math.max(0.03, f.y + f.vy * dt); }
    const lifeA = age < f.l ? Math.sin(Math.PI * clamp(age / f.l, 0, 1)) : 0;
    pa[i * 3] = f.x; pa[i * 3 + 1] = f.y; pa[i * 3 + 2] = f.z;
    fogA[i] = lifeA;
  }
  fogGeo.attributes.position.needsUpdate = true; fogGeo.attributes.aA.needsUpdate = true;

  // барьер
  barMat.opacity = bar * (0.75 + 0.25 * Math.sin(t * 2.4));
  glowMat.uniforms.uA.value = bar; glowMat.uniforms.uT.value = t;
  const domeK = clamp((sp - 0.78) / 0.18, 0, 1);
  domeMat.opacity = ease(domeK) * 0.07;
  dome.rotation.y = t * 0.03;
  const ds = lerp(0.9, 1, ease(domeK));
  dome.scale.set(W * 0.62 * ds, 3.6 * ds, D * 0.7 * ds);

  renderer.render(scene, camera);
  if (first) { first = false; window.__introDone && window.__introDone(); }
}
renderer.compile(scene, camera);
frame();
