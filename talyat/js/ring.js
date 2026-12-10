import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* ТАЛЯТ — 3D-печатка из жёлтого золота с рельефной монограммой «Т».
   Вокруг — искры от пайки и золотая пыль. Кольцо поворачивается
   за пальцем / мышкой и при прокрутке. */

const canvas = document.getElementById('ring');
const REC = new URLSearchParams(location.search).has('rec');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: REC }); }
catch (e) { document.documentElement.classList.add('no-gl'); throw e; }
const mobile = matchMedia('(max-width: 820px)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
const camera = new THREE.PerspectiveCamera(28, 1, .1, 80);

scene.add(new THREE.AmbientLight(0x2a1a0c, .5));
const key = new THREE.DirectionalLight(0xfff1d6, 2.2); key.position.set(4, 6, 6); scene.add(key);
const rim = new THREE.PointLight(0xff8a2a, 30, 14, 2); rim.position.set(-3.5, -1, -1.5); scene.add(rim);
const spark = new THREE.PointLight(0xffc46b, 0, 6, 2); scene.add(spark);

/* ---------- материалы ---------- */
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe9b65c, metalness: 1, roughness: .16, clearcoat: .6, clearcoatRoughness: .1, envMapIntensity: 1.25 });
const goldSatin = new THREE.MeshPhysicalMaterial({ color: 0xd9a24c, metalness: 1, roughness: .42, envMapIntensity: 1.1 });
const goldMirror = new THREE.MeshPhysicalMaterial({ color: 0xf4c977, metalness: 1, roughness: .05, clearcoat: 1, envMapIntensity: 1.5 });

/* ---------- кольцо-печатка ---------- */
const ring = new THREE.Group(); scene.add(ring);
const lathe = (pts, mat, seg = 160) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat);

// шинка: толще сверху, тоньше снизу — делаем через деформацию
const bandGeo = new THREE.LatheGeometry([[.92, -.2], [1.02, -.24], [1.12, -.18], [1.16, 0], [1.12, .18], [1.02, .24], [.92, .2], [.9, 0], [.92, -.2]].map(([x, y]) => new THREE.Vector2(x, y)), 200);
{
  const p = bandGeo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // в локальных осях латхе: x,z — окружность, y — ширина. «Верх» кольца — +x
    const ang = Math.atan2(v.z, v.x);
    const k = .55 + .45 * Math.pow((Math.cos(ang) + 1) / 2, 2.2); // 1 вверху, ~.55 внизу
    const r = Math.hypot(v.x, v.z), inner = .9;
    const nr = inner + (r - inner) * (0.7 + 0.9 * k);
    v.x = Math.cos(ang) * nr; v.z = Math.sin(ang) * nr; v.y *= (.62 + .62 * k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  bandGeo.computeVertexNormals();
}
const band = new THREE.Mesh(bandGeo, gold);
band.rotation.x = Math.PI / 2;           // окружность — в плоскости XY
const bandHolder = new THREE.Group(); bandHolder.rotation.z = Math.PI / 2; // толстая часть вверх
bandHolder.add(band); ring.add(bandHolder);

// щиток печатки (восьмиугольник со скруглением)
const shieldShape = new THREE.Shape();
{
  const w = .62, h = .5, c = .16;
  shieldShape.moveTo(-w + c, -h); shieldShape.lineTo(w - c, -h); shieldShape.quadraticCurveTo(w, -h, w, -h + c);
  shieldShape.lineTo(w, h - c); shieldShape.quadraticCurveTo(w, h, w - c, h); shieldShape.lineTo(-w + c, h);
  shieldShape.quadraticCurveTo(-w, h, -w, h - c); shieldShape.lineTo(-w, -h + c); shieldShape.quadraticCurveTo(-w, -h, -w + c, -h);
}
const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, { depth: .26, bevelEnabled: true, bevelThickness: .07, bevelSize: .07, bevelSegments: 6, curveSegments: 18 });
shieldGeo.translate(0, 0, -.13);
const shield = new THREE.Mesh(shieldGeo, gold);
shield.rotation.x = -Math.PI / 2; shield.position.y = 1.2; ring.add(shield);
// подложка щитка (переход к шинке)
const neck = lathe([[0, -.24], [.5, -.24], [.56, -.1], [.5, .02], [0, .02]], gold, 80);
neck.scale.set(1.1, 1, .9); neck.position.y = 1.18; ring.add(neck);

// сатинированное поле внутри щитка
const fieldShape = new THREE.Shape();
{
  const w = .5, h = .38, c = .12;
  fieldShape.moveTo(-w + c, -h); fieldShape.lineTo(w - c, -h); fieldShape.quadraticCurveTo(w, -h, w, -h + c);
  fieldShape.lineTo(w, h - c); fieldShape.quadraticCurveTo(w, h, w - c, h); fieldShape.lineTo(-w + c, h);
  fieldShape.quadraticCurveTo(-w, h, -w, h - c); fieldShape.lineTo(-w, -h + c); fieldShape.quadraticCurveTo(-w, -h, -w + c, -h);
}
const fieldGeo = new THREE.ShapeGeometry(fieldShape, 18);
{ const p = fieldGeo.attributes.position, uv = fieldGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + .5) / 1, (p.getY(i) + .38) / .76); }
const engCanvas = document.createElement('canvas'); engCanvas.width = 1024; engCanvas.height = 778;
const ectx = engCanvas.getContext('2d');
const engTex = new THREE.CanvasTexture(engCanvas); engTex.colorSpace = THREE.SRGBColorSpace; engTex.anisotropy = 4;
const fieldMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: engTex, bumpMap: engTex, bumpScale: -2.2, metalness: 1, roughness: .42, envMapIntensity: .9 });
function paintField(text, reveal) {
  const W = engCanvas.width, H = engCanvas.height;
  const g = ectx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#c99543'); g.addColorStop(.5, '#a8762c'); g.addColorStop(1, '#d1a052');
  ectx.fillStyle = g; ectx.fillRect(0, 0, W, H);
  // сатиновая штриховка
  ectx.globalAlpha = .08; ectx.fillStyle = '#fff';
  for (let y = 0; y < H; y += 3) ectx.fillRect(0, y, W, 1);
  ectx.globalAlpha = 1;
  if (!text) { engTex.needsUpdate = true; return; }
  let fs = 300;
  ectx.font = `italic 500 ${fs}px "Cormorant Garamond", Georgia, serif`;
  while (ectx.measureText(text).width > W * .84 && fs > 60) { fs -= 6; ectx.font = `italic 500 ${fs}px "Cormorant Garamond", Georgia, serif`; }
  ectx.save(); ectx.beginPath(); ectx.rect(0, 0, W * reveal, H); ectx.clip();
  ectx.textAlign = 'center'; ectx.textBaseline = 'middle';
  ectx.translate(W / 2, H / 2);
  ectx.fillStyle = 'rgba(255,240,200,.9)'; ectx.fillText(text, 2, -3);
  ectx.fillStyle = '#2e1c06'; ectx.fillText(text, 0, 0);
  ectx.restore(); engTex.needsUpdate = true;
}
paintField('', 0);
const field = new THREE.Mesh(fieldGeo, fieldMat);
field.rotation.x = -Math.PI / 2; field.position.y = 1.2 + .13 + .071; ring.add(field);

// рельефная монограмма «Т» с засечками
const T = new THREE.Shape();
{
  const pts = [[-.3, .27], [.3, .27], [.31, .14], [.27, .14], [.22, .19], [.065, .19], [.065, -.2], [.12, -.25], [.12, -.28], [-.12, -.28], [-.12, -.25], [-.065, -.2], [-.065, .19], [-.22, .19], [-.27, .14], [-.31, .14]];
  T.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) T.lineTo(...pts[i]); T.closePath();
}
const tGeo = new THREE.ExtrudeGeometry(T, { depth: .05, bevelEnabled: true, bevelThickness: .022, bevelSize: .014, bevelSegments: 4 });
const mono = new THREE.Mesh(tGeo, goldMirror);
mono.rotation.x = -Math.PI / 2; mono.position.y = 1.2 + .13 + .072; ring.add(mono);
// тонкая рамка вокруг поля
const frameGeo = new THREE.ShapeGeometry(fieldShape, 18);
const edges = new THREE.EdgesGeometry(frameGeo);
const frameLine = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: .5 }));
frameLine.rotation.x = -Math.PI / 2; frameLine.position.y = 1.2 + .13 + .074; ring.add(frameLine);

ring.rotation.set(.55, -.5, .12);

/* ---------- гравировка ---------- */
let eng = null, focus = 0, focusT = 0;
window.talyatEngrave = (text) => {
  text = (text || '').replace(/[<>]/g, '').trim().slice(0, 14);
  if (!text) { mono.visible = true; frameLine.visible = true; paintField('', 0); focusT = 0; return; }
  mono.visible = false; frameLine.visible = true;
  eng = { text, t: 0 }; focusT = 1;
};

/* ---------- искры пайки ---------- */
const N = mobile ? 50 : 140;
const sGeo = new THREE.BufferGeometry();
const sPos = new Float32Array(N * 3), sVel = new Float32Array(N * 3), sLife = new Float32Array(N), sSize = new Float32Array(N);
sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
sGeo.setAttribute('life', new THREE.BufferAttribute(sLife, 1));
sGeo.setAttribute('size', new THREE.BufferAttribute(sSize, 1));
const sMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { px: { value: renderer.getPixelRatio() } },
  vertexShader: `attribute float life; attribute float size; varying float vL; uniform float px;
    void main(){ vL = life; vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = size * px * (8. / -mv.z) * (0.35 + life); }`,
  fragmentShader: `varying float vL; void main(){ float d = length(gl_PointCoord - .5); if(d>.5) discard; float a = smoothstep(.5,0.,d);
    vec3 c = mix(vec3(1.,.38,.08), vec3(1.,.93,.7), vL); gl_FragColor = vec4(c, a * vL); }`
});
scene.add(new THREE.Points(sGeo, sMat));
const emitter = new THREE.Vector3();
let burst = 0;
function emit(i) {
  sPos[i * 3] = emitter.x; sPos[i * 3 + 1] = emitter.y; sPos[i * 3 + 2] = emitter.z;
  const a = Math.random() * Math.PI * 2, up = .6 + Math.random() * 2.2, sp = .8 + Math.random() * 2.4;
  sVel[i * 3] = Math.cos(a) * sp; sVel[i * 3 + 1] = up; sVel[i * 3 + 2] = Math.sin(a) * sp;
  sLife[i] = .6 + Math.random() * .4; sSize[i] = 1 + Math.random() * 2.2;
}
for (let i = 0; i < N; i++) sLife[i] = 0;

/* ---------- золотая пыль ---------- */
const D = mobile ? 90 : 320;
const dGeo = new THREE.BufferGeometry(), dPos = new Float32Array(D * 3), dSeed = new Float32Array(D);
for (let i = 0; i < D; i++) { dPos[i * 3] = (Math.random() - .5) * 12; dPos[i * 3 + 1] = (Math.random() - .5) * 8; dPos[i * 3 + 2] = -1 - Math.random() * 6; dSeed[i] = Math.random() * 100; }
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3)); dGeo.setAttribute('seed', new THREE.BufferAttribute(dSeed, 1));
const dMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { t: { value: 0 }, px: { value: renderer.getPixelRatio() } },
  vertexShader: `attribute float seed; uniform float t; uniform float px; varying float vA;
    void main(){ vec3 p = position; p.y += mod(t*.12 + seed, 8.) - 4.; p.x += sin(t*.3+seed)*.25;
      vA = .35 + .65*abs(sin(t*1.3+seed*3.)); vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = px * (1.5 + fract(seed)*2.) * (6./-mv.z); }`,
  fragmentShader: `varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(1.,.78,.4, smoothstep(.5,0.,d)*vA*.55); }`
});
if (!REC) scene.add(new THREE.Points(dGeo, dMat));

/* ---------- раскладка и управление ---------- */
let W = 0, H = 0, wide = true;
function resize() {
  const r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
  renderer.setSize(W, H, false); camera.aspect = W / H;
  wide = innerWidth > 820;
  camera.position.set(0, .2, wide ? 9.2 : 10.5);
  camera.updateProjectionMatrix();
}
resize(); let lastW = innerWidth; addEventListener('resize', () => { if (innerWidth > 820 || innerWidth !== lastW) { lastW = innerWidth; resize(); } });

const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
let drag = null, spinV = 0, spin = 0;
canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, s: spin }; burst = 1; });
addEventListener('pointerup', () => drag = null);
addEventListener('pointermove', e => {
  target.x = (e.clientX / innerWidth - .5); target.y = (e.clientY / innerHeight - .5);
  if (drag) { const ns = drag.s + (e.clientX - drag.x) * .01; spinV = ns - spin; spin = ns; }
});
let scrollK = 0;
addEventListener('scroll', () => { scrollK = innerWidth > 820 ? Math.min(1, Math.max(0, scrollY) / innerHeight) : 0; }, { passive: true });

let visible = true;
new IntersectionObserver(([en]) => visible = en.isIntersecting).observe(canvas);

const clock = new THREE.Clock(); let t = 0, nextBurst = 1.2, intro = 0;
if (REC) {
  window.__rec = (i, n) => {
    const a = i / n * Math.PI * 2;
    ring.position.set(0, -.25 + Math.sin(a) * .06, 0);
    ring.rotation.set(.5, -.6 + a, .1 + Math.sin(a) * .05);
    ring.scale.setScalar(.95);
    rim.intensity = 26 + Math.sin(a * 2) * 6;
    dMat.uniforms.t.value = 0;
    renderer.render(scene, camera);
    return canvas.toDataURL('image/png');
  };
}
const tmp = new THREE.Vector3();
function frame() {
  if (REC) return;
  requestAnimationFrame(frame);
  if (!visible || document.hidden) return;
  const dt = Math.min(clock.getDelta(), .05); t += dt;
  intro = Math.min(1, intro + dt * .5);
  const ei = 1 - Math.pow(1 - intro, 3);

  if (!drag) { spinV *= .94; spin += spinV + (reduce ? 0 : dt * .22); }
  cur.x += (target.x - cur.x) * .05; cur.y += (target.y - cur.y) * .05;

  const baseX = wide ? 2.1 : 0, baseY = wide ? .1 : -.25;
  ring.position.set(baseX, baseY - scrollK * 1.4 + Math.sin(t * .8) * .06 + (1 - ei) * -1.2, 0);
  focus += (focusT - focus) * .06;
  if (focus > .02) { spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * .08 * focus; }
  ring.rotation.set(.5 + cur.y * .35 + scrollK * .9 + focus * .55, -.6 + spin + cur.x * .6 + focus * .6, .1 + Math.sin(t * .5) * .05);
  const s = (wide ? 1 : .95) * (.7 + .3 * ei); ring.scale.setScalar(s);

  // точка пайки — на краю щитка
  if (eng && focus > .85) {
    eng.t = Math.min(1, eng.t + dt / 1.6);
    paintField(eng.text, eng.t);
    tmp.set(-.46 + .92 * eng.t, 1.41, Math.sin(eng.t * 40) * .1); ring.localToWorld(tmp); emitter.copy(tmp);
    if (Math.random() < .7) { let k = 0; for (let i = 0; i < N && k < 4; i++) if (sLife[i] <= 0) { emit(i); sVel[i*3+1] *= .6; k++; } spark.intensity = 14; }
    if (eng.t >= 1) { eng = null; setTimeout(() => { if (!eng) focusT = .35; }, 1400); }
  } else { tmp.set(.62, 1.42, 0); ring.localToWorld(tmp); emitter.copy(tmp); }
  nextBurst -= dt; if (nextBurst <= 0 && !reduce && !eng) { burst = 1; nextBurst = 2.6 + Math.random() * 2.2; }
  if (burst > 0) { let k = 0; for (let i = 0; i < N && k < 26; i++) if (sLife[i] <= 0) { emit(i); k++; } burst = 0; spark.intensity = 26; }
  spark.position.copy(emitter); spark.intensity *= .88;
  for (let i = 0; i < N; i++) {
    if (sLife[i] <= 0) { sPos[i * 3 + 1] = -99; continue; }
    sVel[i * 3 + 1] -= 6.5 * dt;
    sPos[i * 3] += sVel[i * 3] * dt; sPos[i * 3 + 1] += sVel[i * 3 + 1] * dt; sPos[i * 3 + 2] += sVel[i * 3 + 2] * dt;
    sLife[i] -= dt * 1.15;
  }
  sGeo.attributes.position.needsUpdate = true; sGeo.attributes.life.needsUpdate = true; sGeo.attributes.size.needsUpdate = true;
  dMat.uniforms.t.value = t;
  rim.intensity = 26 + Math.sin(t * 1.7) * 6;
  renderer.render(scene, camera);
}
frame();
document.documentElement.classList.add('gl-ok');
