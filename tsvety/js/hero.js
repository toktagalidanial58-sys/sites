import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import * as F from './flora.js';

/* ROSÉE — живая сцена.
   Роза выходит из темноты и раскрывается (пружинная анимация), лепестки падают
   с физикой (гравитация, сопротивление воздуха, «планирование», ветер от курсора).
   Скролл ведёт камеру по сценам с инерцией. */

const canvas = document.getElementById('gl');
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth < 900;
const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || isMobile();

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!renderer.getContext()) throw new Error('no gl');
} catch (e) {
  root.classList.add('no-gl', 'ready');
  throw e;
}
let dpr = Math.min(devicePixelRatio, lowEnd ? 1.5 : 2);
renderer.setPixelRatio(dpr);
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const BG = new THREE.Color('#070605');
const scene = new THREE.Scene();
scene.background = BG;
scene.fog = new THREE.Fog(BG, 3.0, 8.5);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;

const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.05, 30);

/* ---------- студия ---------- */
const L = F.studioLights(scene, { shadowSize: lowEnd ? 1024 : 2048 });
const FOCUS = new THREE.Vector3(0, 0.95, 0);
[L.key, L.rim, L.kick].forEach(l => l.target.position.copy(FOCUS));
const lightFull = { key: L.key.intensity, rim: L.rim.intensity, kick: L.kick.intensity, hemi: L.hemi.intensity };
L.key.intensity = L.rim.intensity = L.kick.intensity = 0; L.hemi.intensity = 0;

const floor = new THREE.Mesh(new THREE.CircleGeometry(7, 96), new THREE.MeshPhysicalMaterial({ color: '#080706', roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 0.25 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.59; floor.receiveShadow = true;
scene.add(floor);

const stand = F.plinth(); scene.add(stand);
const glass = F.vase({ cheap: lowEnd }); scene.add(glass);
const flower = F.stemRose({ height: 1.05, segU: lowEnd ? 11 : 14, segV: lowEnd ? 14 : 18 });
flower.position.y = 0.02;
scene.add(flower);
const rose = flower.userData.rose;
const head = rose; // голова розы — отдельная пружина

/* ---------- луч света и пылинки ---------- */
const beamMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uOp: { value: 0 }, uCol: { value: new THREE.Color('#ffe3c8') } },
  vertexShader: `varying float vY; varying vec3 vN; varying vec3 vV;
    void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform float uOp; uniform vec3 uCol; varying float vY; varying vec3 vN; varying vec3 vV;
    void main(){ float f = pow(abs(dot(vN, vV)), 2.2); float a = f * smoothstep(0.0, 0.85, vY) * (1.0 - smoothstep(0.92, 1.0, vY)); gl_FragColor = vec4(uCol, a * uOp); }`,
});
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.62, 1, 48, 1, true), beamMat);
{
  const from = L.key.position.clone(), to = FOCUS.clone().add(new THREE.Vector3(0, -0.5, 0));
  const len = from.distanceTo(to);
  beam.scale.set(1, len, 1);
  beam.position.copy(from).lerp(to, 0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), to.clone().sub(from).normalize());
  // uv.y=1 у узкого конца (свет), 0 у широкого
}
scene.add(beam);

const DUST = lowEnd ? 160 : 320;
const dustGeo = new THREE.BufferGeometry();
const dPos = new Float32Array(DUST * 3), dSeed = new Float32Array(DUST);
for (let i = 0; i < DUST; i++) {
  dPos[i * 3] = (Math.random() - 0.5) * 2.6; dPos[i * 3 + 1] = Math.random() * 2.4 - 0.2; dPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
  dSeed[i] = Math.random();
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
dustGeo.setAttribute('seed', new THREE.BufferAttribute(dSeed, 1));
const dustMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uT: { value: 0 }, uOp: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uLight: { value: L.key.position } , uFocus: { value: FOCUS } },
  vertexShader: `attribute float seed; uniform float uT; uniform float uPx; uniform vec3 uLight; uniform vec3 uFocus; varying float vA;
    void main(){
      vec3 p = position;
      p.y += mod(uT * (0.02 + seed * 0.03) + seed * 3.0, 2.4) - 1.0;
      p.x += sin(uT * 0.3 + seed * 20.0) * 0.08; p.z += cos(uT * 0.27 + seed * 13.0) * 0.08;
      // светятся только в конусе ключевого света
      vec3 axis = normalize(uFocus - uLight); vec3 d = p - uLight; float along = dot(d, axis);
      float r = length(d - axis * along); float cone = 1.0 - smoothstep(0.08 + along * 0.14, 0.2 + along * 0.2, r);
      vA = cone * (0.35 + 0.65 * seed);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = (1.6 + seed * 2.6) * uPx * (2.2 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `uniform float uOp; varying float vA;
    void main(){ vec2 c = gl_PointCoord - .5; float a = smoothstep(.5, 0., length(c)); gl_FragColor = vec4(1., .93, .84, a * vA * uOp); }`,
});
const dust = new THREE.Points(dustGeo, dustMat);
if (!reduce) scene.add(dust);

/* ---------- падающие лепестки ---------- */
const PET = reduce ? 0 : (lowEnd ? 26 : 64);
const petMat = new THREE.MeshPhysicalMaterial({ roughness: 0.7, specularIntensity: 0.35, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color('#ff5a70').multiplyScalar(0.5), side: THREE.DoubleSide });
const petals = new THREE.InstancedMesh(F.looseGeometry(), petMat, Math.max(1, PET));
petals.castShadow = !lowEnd;
petals.count = PET;
const P = [];
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpS = new THREE.Vector3(), tmpC = new THREE.Color();
const shades = ['#4a020a', '#5c040d', '#6e0914', '#3a0107', '#7a0b18'];
function spawn(p, first) {
  p.pos.set((Math.random() - 0.5) * 2.8, first ? Math.random() * 2.6 + 0.2 : 2.3 + Math.random() * 0.8, (Math.random() - 0.5) * 1.8 - 0.1);
  p.vel.set((Math.random() - 0.5) * 0.05, -0.05, (Math.random() - 0.5) * 0.05);
  p.rot.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
  p.spin.set((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.6);
  p.phase = Math.random() * 6.28; p.freq = 0.9 + Math.random() * 1.1; p.s = 0.6 + Math.random() * 0.45;
}
for (let i = 0; i < PET; i++) {
  const p = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Vector3(), spin: new THREE.Vector3(), phase: 0, freq: 1, s: 1 };
  spawn(p, true); P.push(p);
  petals.setColorAt(i, tmpC.set(shades[i % shades.length]));
}
if (PET) scene.add(petals);

/* ---------- сцены (ключевые кадры камеры) ---------- */
// pos, look, side: +1 — объект справа (текст слева), −1 — слева, 0 — по центру
const KF = [
  { pos: [0.52, 1.36, 1.62], look: [0, 1.1, 0], side: 1 },
  { pos: [1.25, 0.82, 1.7], look: [0, 0.58, 0], side: -1 },
  { pos: [-1.0, 1.7, 3.9], look: [0, 0.95, 0], side: 1 },
  { pos: [0.06, 2.1, 0.66], look: [0, 1.1, 0], side: -1 },
  { pos: [-1.45, 0.95, 1.75], look: [0, 0.95, 0], side: 1 },
  { pos: [0.95, 1.25, 2.35], look: [0, 0.92, 0], side: 1 },
].map(k => ({ pos: new THREE.Vector3(...k.pos), look: new THREE.Vector3(...k.look), side: k.side }));
const INTRO_FROM = new THREE.Vector3(0.9, 1.9, 3.4);

const sections = [...document.querySelectorAll('[data-k]')];
let tops = [];
function measure() { tops = sections.map(s => s.getBoundingClientRect().top + scrollY + s.offsetHeight * 0.0); }
measure();
addEventListener('load', measure);
new ResizeObserver(measure).observe(document.body);

function scrollK() {
  const y = scrollY + innerHeight * 0.45;
  let i = 0;
  while (i < tops.length - 1 && y >= tops[i + 1]) i++;
  if (i >= tops.length - 1) return tops.length - 1;
  const f = (y - tops[i]) / Math.max(1, tops[i + 1] - tops[i]);
  return i + Math.min(1, Math.max(0, f));
}
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), curLook = new THREE.Vector3().copy(KF[0].look);
let side = 1;
function sample(k) {
  const i = Math.min(KF.length - 2, Math.floor(k));
  const raw = Math.min(1, Math.max(0, k - i));
  // камера держит кадр, потом плавно уезжает в следующую сцену
  const f = ease(Math.min(1, Math.max(0, (raw - 0.42) / 0.58)));
  const a = KF[i], b = KF[i + 1] || a;
  camPos.lerpVectors(a.pos, b.pos, f);
  camLook.lerpVectors(a.look, b.look, f);
  // дуга вместо прямой: камера облетает, а не проезжает сквозь
  const arc = Math.sin(f * Math.PI) * 0.35;
  camPos.add(new THREE.Vector3(camPos.z, 0, -camPos.x).normalize().multiplyScalar(arc * 0.4));
  return { side: a.side + (b.side - a.side) * f, f, i };
}

/* ---------- курсор ---------- */
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
const mouseWorld = new THREE.Vector3(), mousePrev = new THREE.Vector3(), mouseVel = new THREE.Vector3();
let hasMouse = false;
addEventListener('pointermove', e => {
  mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  hasMouse = true;
}, { passive: true });
const ray = new THREE.Raycaster(), plane = new THREE.Plane();

/* ---------- пружины ---------- */
const sway = { x: 0, vx: 0, z: 0, vz: 0 };
function spring(o, key, vkey, target, k, d, dt) { const a = (target - o[key]) * k - o[vkey] * d; o[vkey] += a * dt; o[key] += o[vkey] * dt; }
let bloomV = 0, bloomX = 0.12;

/* ---------- цикл ---------- */
let kSmooth = scrollK(), last = performance.now(), t0 = last, frames = 0, slow = 0;
const intro = { t: 0 };
let readyFlag = false;

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
  measure();
}
addEventListener('resize', resize);

function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) { last = now; return; }
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const T = (now - t0) / 1000;

  // адаптивное качество
  frames++;
  if (dt > 0.026) slow++;
  if (frames % 90 === 0) {
    if (slow > 45 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); }
    slow = 0;
  }

  // вступление: свет загорается, камера подъезжает
  intro.t = reduce ? 1 : Math.min(1, intro.t + dt / 2.6);
  const it = 1 - Math.pow(1 - intro.t, 3);
  L.key.intensity = lightFull.key * it;
  L.rim.intensity = lightFull.rim * Math.min(1, Math.max(0, (intro.t - 0.25) / 0.75));
  L.kick.intensity = lightFull.kick * it;
  L.hemi.intensity = lightFull.hemi * it;
  beamMat.uniforms.uOp.value = 0.075 * it;
  dustMat.uniforms.uOp.value = 0.9 * it;
  dustMat.uniforms.uT.value = T;

  // скролл с инерцией
  const kT = scrollK();
  kSmooth += (kT - kSmooth) * (1 - Math.exp(-dt * 3.4));
  const s = sample(kSmooth);
  side += (s.side - side) * (1 - Math.exp(-dt * 4));
  if (intro.t < 1) camPos.lerpVectors(INTRO_FROM, camPos, it);

  // мобильный: объект по центру, камера чуть дальше
  if (isMobile()) {
    const dir = camPos.clone().sub(camLook); camPos.copy(camLook).add(dir.multiplyScalar(1.38));
  }
  mouseS.lerp(mouse, 1 - Math.exp(-dt * 5));
  const par = new THREE.Vector3(mouseS.x * 0.09, mouseS.y * 0.05, 0).applyQuaternion(camera.quaternion);
  camera.position.copy(camPos).add(par);
  curLook.lerp(camLook, 1 - Math.exp(-dt * 6));
  camera.lookAt(curLook);
  const W = innerWidth, H = innerHeight;
  // ПК: объект сбоку от текста; телефон: объект в верхней части экрана, текст снизу
  if (isMobile()) camera.setViewOffset(W, H, 0, H * 0.2, W, H);
  else camera.setViewOffset(W, H, -side * W * 0.19, 0, W, H);

  // раскрытие: интро до 0.42, дальше — по ходу скролла
  const bloomTarget = (reduce ? 0.6 : 0.12 + 0.3 * it) + Math.min(1, kSmooth / (KF.length - 1)) * 0.5;
  bloomV += ((bloomTarget - bloomX) * 18 - bloomV * 7) * dt;
  bloomX += bloomV * dt;
  rose.setBloom(Math.max(0, Math.min(1, bloomX)));

  // роза покачивается за курсором (пружина с затуханием)
  spring(sway, 'x', 'vx', -mouseS.y * 0.05 + Math.sin(T * 0.6) * 0.012, 14, 3.2, dt);
  spring(sway, 'z', 'vz', -mouseS.x * 0.07 + Math.sin(T * 0.45 + 1) * 0.015, 14, 3.2, dt);
  flower.rotation.x = sway.x * 0.35; flower.rotation.z = sway.z * 0.35;
  head.rotation.x = sway.x * 0.9; head.rotation.z = sway.z * 0.9;
  head.rotation.y += dt * 0.05;

  // ветер от курсора
  if (hasMouse) {
    ray.setFromCamera(mouseS, camera);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), FOCUS);
    if (ray.ray.intersectPlane(plane, mouseWorld)) {
      mouseVel.subVectors(mouseWorld, mousePrev).divideScalar(Math.max(dt, 0.001)).clampLength(0, 4);
      mousePrev.copy(mouseWorld);
    }
  }
  const swirl = Math.max(0, 1 - Math.abs(kSmooth - 2) * 1.2);   // в «Коллекции» лепестки кружат
  for (let i = 0; i < PET; i++) {
    const p = P[i];
    // гравитация + сопротивление + «планирование» (боковой снос от ориентации)
    p.vel.y -= 0.42 * dt;
    const drag = Math.exp(-dt * 1.9);
    p.vel.multiplyScalar(drag);
    const flut = Math.sin(T * p.freq * 2.2 + p.phase);
    p.vel.x += flut * 0.32 * dt + Math.cos(p.rot.y) * 0.05 * dt;
    p.vel.z += Math.cos(T * p.freq * 1.7 + p.phase) * 0.22 * dt;
    p.vel.y += Math.abs(flut) * 0.18 * dt; // подъёмная сила при раскачке
    if (swirl > 0) {
      const tx = -p.pos.z, tz = p.pos.x, l = Math.hypot(tx, tz) || 1;
      p.vel.x += tx / l * swirl * 0.9 * dt; p.vel.z += tz / l * swirl * 0.9 * dt;
      p.vel.y += swirl * 0.3 * dt;
    }
    if (hasMouse) {
      const d = p.pos.distanceTo(mouseWorld);
      if (d < 0.75) { const f = (1 - d / 0.75); p.vel.addScaledVector(mouseVel, f * f * 1.6 * dt); p.spin.x += mouseVel.length() * f * dt * 2; }
    }
    p.pos.addScaledVector(p.vel, dt);
    p.rot.addScaledVector(p.spin, dt);
    p.spin.multiplyScalar(Math.exp(-dt * 0.3));
    if (p.pos.y < -0.6 || Math.abs(p.pos.x) > 3.4 || Math.abs(p.pos.z) > 3) spawn(p, false);
    tmpE.set(p.rot.x, p.rot.y, p.rot.z);
    tmpQ.setFromEuler(tmpE);
    tmpS.setScalar(p.s * Math.min(1, it * 1.5));
    tmpM.compose(p.pos, tmpQ, tmpS);
    petals.setMatrixAt(i, tmpM);
  }
  if (PET) petals.instanceMatrix.needsUpdate = true;

  renderer.render(scene, camera);
  if (!readyFlag) { readyFlag = true; requestAnimationFrame(() => root.classList.add('ready')); }
}
requestAnimationFrame(frame);
