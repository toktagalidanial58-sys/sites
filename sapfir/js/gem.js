import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';

/* САПФИР — 3D-кольцо с крупным сапфиром в ореоле бриллиантов.
   Камень играет светом, вспыхивают искры, кольцо поворачивается
   за пальцем / мышкой и при прокрутке. */

const canvas = document.getElementById('gem');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('no-gl'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.02).texture;
const camera = new THREE.PerspectiveCamera(30, 1, .1, 60);

scene.add(new THREE.AmbientLight(0x1a2448, .6));
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 5, 6); scene.add(key);
const blueL = new THREE.PointLight(0x3d6bff, 40, 14, 2); blueL.position.set(-3, 1.5, 2); scene.add(blueL);
const warmL = new THREE.PointLight(0xffd59a, 22, 12, 2); warmL.position.set(3, -2, 3); scene.add(warmL);

/* ---------- материалы ---------- */
const platinum = new THREE.MeshPhysicalMaterial({ color: 0xe9edf3, metalness: 1, roughness: .1, clearcoat: 1, clearcoatRoughness: .05 });
const gold = new THREE.MeshPhysicalMaterial({ color: 0xeab964, metalness: 1, roughness: .14, clearcoat: .8 });
const sapphire = new THREE.MeshPhysicalMaterial({ color: 0x1430d0, emissive: 0x081a8a, emissiveIntensity: .4, metalness: .05, roughness: 0, transmission: .55, thickness: 1.6, ior: 1.77, dispersion: 3, attenuationColor: new THREE.Color(0x0a1d8a), attenuationDistance: .55, clearcoat: 1, envMapIntensity: 3.2, flatShading: true, specularIntensity: 1 });
const diamond = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .8, ior: 2.42, dispersion: 6, clearcoat: 1, envMapIntensity: 3.5, flatShading: true });

const lathe = (pts, mat, seg = 96) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat);
function brilliant(r, mat, seg = 16) {
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [r, 0], [r * .62, r * .36], [0, r * .38]], mat, seg)); // корона и площадка
  g.add(lathe([[0, -r * .9], [r, 0], [0, 0]], mat, seg)); // павильон
  return g;
}

/* ---------- кольцо ---------- */
const ring = new THREE.Group(); scene.add(ring);
// шинка с плавным профилем
const band = lathe([[.95, -.13], [1.03, -.16], [1.1, -.11], [1.13, 0], [1.1, .11], [1.03, .16], [.95, .13], [.93, 0], [.95, -.13]], platinum, 160);
band.rotation.x = Math.PI / 2; ring.add(band);
// дорожки камней по плечам
for (let s = -1; s <= 1; s += 2) for (let i = 1; i <= 6; i++) {
  const a = Math.PI / 2 + s * (.2 + i * .13);
  const st = brilliant(.055, diamond, 12); st.position.set(Math.cos(a) * 1.13, Math.sin(a) * 1.13, 0); st.rotation.z = a - Math.PI / 2; ring.add(st);
}
// корзинка и ореол
const head = new THREE.Group(); head.position.y = 1.36; ring.add(head);
head.add(lathe([[0, -.32], [.14, -.32], [.3, -.08], [.34, -.02], [0, -.02]], platinum, 64));
const halo = new THREE.Mesh(new THREE.TorusGeometry(.66, .035, 16, 96), gold); halo.rotation.x = Math.PI / 2; halo.position.y = .02; head.add(halo);
for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const d = brilliant(.075, diamond, 12); d.position.set(Math.cos(a) * .66, .06, Math.sin(a) * .66); head.add(d); }
// центральный сапфир
const gem = brilliant(.56, sapphire, 24); gem.position.y = .12; head.add(gem);
// крапаны
for (let i = 0; i < 6; i++) {
  const a = i / 6 * Math.PI * 2 + Math.PI / 6;
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(a) * .25, -.15, Math.sin(a) * .25), new THREE.Vector3(Math.cos(a) * .55, .1, Math.sin(a) * .55), new THREE.Vector3(Math.cos(a) * .54, .24, Math.sin(a) * .54), new THREE.Vector3(Math.cos(a) * .46, .3, Math.sin(a) * .46)]);
  head.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, .035, 10), platinum));
}

/* ---------- искры-блики на гранях ---------- */
const starTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64);
  const r = g.createRadialGradient(0, 0, 0, 0, 0, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.15, 'rgba(200,220,255,.6)'); r.addColorStop(1, 'rgba(120,160,255,0)'); g.fillStyle = r; g.fillRect(-64, -64, 128, 128);
  g.fillStyle = 'rgba(255,255,255,.9)'; for (const a of [0, Math.PI / 2]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-64, 0); g.lineTo(0, -2.5); g.lineTo(64, 0); g.lineTo(0, 2.5); g.closePath(); g.fill(); g.restore(); }
  return new THREE.CanvasTexture(c); })();
const stars = [];
for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); s.scale.setScalar(.5); scene.add(s); stars.push({ s, t: Math.random() * 3, dur: .7 + Math.random() * .6, obj: null }); }
const sparkTargets = []; head.traverse(o => { if (o.isMesh && (o.material === diamond || o.material === sapphire)) sparkTargets.push(o); });

/* ---------- голубая пыль ---------- */
const N = 260, pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3);
for (let i = 0; i < N; i++) { pp[i * 3] = (Math.random() - .5) * 14; pp[i * 3 + 1] = (Math.random() - .5) * 9; pp[i * 3 + 2] = (Math.random() - .5) * 6 - 1; }
pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: .05, map: starTex, color: 0x9fb8ff, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(dust);

/* ---------- раскладка ---------- */
const hero = document.getElementById('hero');
function layout() {
  const r = canvas.getBoundingClientRect();
  renderer.setSize(r.width, r.height, false);
  camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
}
layout(); addEventListener('resize', layout);

const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { ptr.tx = e.clientX / innerWidth - .5; ptr.ty = e.clientY / innerHeight - .5; }, { passive: true });
let drag = null, spinV = 0, spin = 0;
canvas.addEventListener('pointerdown', e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (drag === null) return; const d = e.clientX - drag; drag = e.clientX; spin += d * .012; spinV = d * .6; });
const end = () => { drag = null; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

const clock = new THREE.Clock(); let visible = true;
new IntersectionObserver(e => visible = e[0].isIntersecting).observe(canvas);
const tmp = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 30), t = clock.elapsedTime;
  if (!visible) return;
  const m = camera.aspect < 1;
  const prog = Math.min(1, scrollY / Math.max(1, hero.offsetHeight));
  const intro = reduce ? 1 : Math.min(1, t / 2.2), ie = 1 - Math.pow(1 - intro, 3);
  ptr.x += (ptr.tx - ptr.x) * dt * 3; ptr.y += (ptr.ty - ptr.y) * dt * 3;
  if (drag === null) { spinV *= .94; spin += (reduce ? 0 : .32) * dt + spinV * dt * .02; }
  ring.rotation.set(.55 + ptr.y * .3 + prog * .5, spin + ptr.x * .5 + (1 - ie) * 2.5, Math.sin(t * .5) * .05);
  ring.position.set(m ? 0 : 1.9, (m ? 1.0 : -.45) + (reduce ? 0 : Math.sin(t * .8) * .06) - (1 - ie) * 1.5 - prog * .8, 0);
  ring.scale.setScalar((m ? .42 : .88) * (.6 + .4 * ie));
  camera.position.set(0, .3, 8); camera.lookAt(0, 0, 0);
  blueL.position.x = Math.sin(t * .6) * 3.5; warmL.position.y = Math.cos(t * .4) * 2.5;
  // искры
  stars.forEach(S => {
    S.t += dt;
    if (S.t > S.dur) { S.t = -Math.random() * 1.5; S.obj = sparkTargets[(Math.random() * sparkTargets.length) | 0]; }
    if (S.t < 0 || !S.obj) { S.s.material.opacity = 0; return; }
    S.obj.getWorldPosition(tmp); S.s.position.copy(tmp).add(new THREE.Vector3(0, .05, .2));
    const k = Math.sin(S.t / S.dur * Math.PI); S.s.material.opacity = k * ie; S.s.material.rotation = S.t * 1.5; S.s.scale.setScalar((.25 + k * .55) * ring.scale.x);
  });
  dust.rotation.y = t * .015;
  renderer.render(scene, camera);
}
frame();
document.documentElement.classList.add('gl-on');
