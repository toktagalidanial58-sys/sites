import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
const BR = window.BRAND || { name: 'Часовая мастерская', addr: '' };
const up = BR.name.toUpperCase();
const DIAL1 = up.length <= 10 ? up.split('').join(' ') : 'М А С Т Е Р С К А Я';

/* Золотые карманные часы в 3D (демо часовой мастерской).
   Крышка с гравировкой-монограммой открывается, внутри чёрный эмалевый
   циферблат с римскими цифрами; стрелки показывают настоящее время Алматы,
   секундная тикает. Часы висят на цепочке, качаются и ловят блики.
   При прокрутке крышка закрывается, часы уходят вверх. */

const canvas = document.getElementById('gl');
const hero = document.getElementById('hero');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 860;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { document.documentElement.classList.add('no-gl'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.7 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 1.15;

const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 100);
camera.position.set(0, 0, 14);

const key = new THREE.DirectionalLight(0xffe2b0, 2.4); key.position.set(4, 6, 8); scene.add(key);
const rim = new THREE.DirectionalLight(0xffb060, 1.6); rim.position.set(-6, 2, -4); scene.add(rim);
const glint = new THREE.PointLight(0xfff0cc, 0, 12, 1.6); scene.add(glint);

/* ---------- материалы ---------- */
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe6b862, metalness: 1, roughness: .16, clearcoat: .7, clearcoatRoughness: .1 });
const goldSatin = new THREE.MeshPhysicalMaterial({ color: 0xd9a24e, metalness: 1, roughness: .34, clearcoat: .3 });
const goldHand = new THREE.MeshPhysicalMaterial({ color: 0xf4cf7a, metalness: 1, roughness: .12, clearcoat: 1 });
const blued = new THREE.MeshPhysicalMaterial({ color: 0x2b4cb0, metalness: .9, roughness: .22, clearcoat: 1 });
const ruby = new THREE.MeshPhysicalMaterial({ color: 0x9a0c22, metalness: .2, roughness: .06, clearcoat: 1, emissive: 0x300008, emissiveIntensity: .6 });

const R = 2; // радиус корпуса
const S = R * .91 / 512; // пикселей холста → единицы

/* ---------- текстуры ---------- */
function dialTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d');
  const C = 512;
  let gr = g.createRadialGradient(C, C - 120, 40, C, C, 512);
  gr.addColorStop(0, '#1a120b'); gr.addColorStop(.7, '#0b0806'); gr.addColorStop(1, '#040302');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  // гильоше «солнечные лучи» + концентрические круги
  g.save(); g.translate(C, C);
  for (let i = 0; i < 240; i++) { g.rotate(Math.PI * 2 / 240); g.fillStyle = i % 2 ? 'rgba(255,220,160,.035)' : 'rgba(0,0,0,.12)'; g.fillRect(0, -1.2, 330, 2.4); }
  g.restore();
  g.strokeStyle = 'rgba(230,180,94,.08)'; g.lineWidth = 1.4;
  for (let r = 18; r < 330; r += 9) { g.beginPath(); g.arc(C, C, r, 0, 7); g.stroke(); }
  // кольцо минут
  g.strokeStyle = '#d9a95a'; g.lineWidth = 3;
  g.beginPath(); g.arc(C, C, 488, 0, 7); g.stroke();
  g.beginPath(); g.arc(C, C, 452, 0, 7); g.stroke();
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
    g.save(); g.translate(C, C); g.rotate(a);
    g.fillStyle = '#e8bd6a';
    if (big) { g.beginPath(); g.arc(0, -470, 7, 0, 7); g.fill(); } else g.fillRect(-1.6, -486, 3.2, 30);
    g.restore();
  }
  // римские цифры
  const rom = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  g.fillStyle = '#efc878'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6;
  rom.forEach((t, i) => {
    if (i === 6) return; // место под малую секундную
    const a = i / 12 * Math.PI * 2;
    g.save(); g.translate(C + Math.sin(a) * 382, C - Math.cos(a) * 382); g.rotate(a);
    g.font = '600 78px "Cormorant Garamond", Georgia, serif'; g.fillText(t, 0, 0); g.restore();
  });
  g.shadowBlur = 0;
  g.font = '600 50px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#f3d48a';
  g.fillText(DIAL1, C, C - 190);
  g.font = '500 24px "Cormorant Garamond", Georgia, serif'; g.fillStyle = 'rgba(230,190,110,.8)';
  g.fillText('А Л М А Т Ы', C, C - 146);
  // малая секундная
  const sy = C + 230;
  g.fillStyle = '#060404'; g.beginPath(); g.arc(C, sy, 112, 0, 7); g.fill();
  g.strokeStyle = 'rgba(230,180,94,.14)'; g.lineWidth = 1.2;
  for (let r = 10; r < 104; r += 7) { g.beginPath(); g.arc(C, sy, r, 0, 7); g.stroke(); }
  g.strokeStyle = '#d9a95a'; g.lineWidth = 2.5; g.beginPath(); g.arc(C, sy, 112, 0, 7); g.stroke();
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2;
    g.save(); g.translate(C, sy); g.rotate(a); g.fillStyle = '#e8bd6a';
    g.fillRect(-1.2, -108, 2.4, i % 15 === 0 ? 22 : i % 5 === 0 ? 14 : 7); g.restore();
  }
  g.font = '600 26px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#efc878';
  [['60', 0], ['15', 1], ['30', 2], ['45', 3]].forEach(([t, k]) => { const a = k * Math.PI / 2; g.fillText(t, C + Math.sin(a) * 70, sy - Math.cos(a) * 70); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function lidTexture(mono) {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d'); const C = 512;
  g.fillStyle = '#c99447'; g.fillRect(0, 0, 1024, 1024);
  // гильоше «ячменное зерно»
  for (let r = 40; r < 512; r += 11) {
    g.strokeStyle = r % 22 ? 'rgba(255,236,190,.22)' : 'rgba(80,45,10,.25)'; g.lineWidth = 3;
    g.beginPath();
    for (let a = 0; a <= Math.PI * 2 + .01; a += .02) { const rr = r + Math.sin(a * 24) * 4; const x = C + Math.cos(a) * rr, y = C + Math.sin(a) * rr; a ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
  }
  // гладкий медальон под монограмму
  const gr = g.createRadialGradient(C - 60, C - 80, 20, C, C, 260);
  gr.addColorStop(0, '#f6d891'); gr.addColorStop(1, '#b9853c');
  g.fillStyle = gr; g.beginPath(); g.arc(C, C, 250, 0, 7); g.fill();
  g.strokeStyle = '#7a4d16'; g.lineWidth = 6; g.beginPath(); g.arc(C, C, 252, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,240,200,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(C, C, 262, 0, 7); g.stroke();
  if (mono) {
    // гравировка: тёмная тень + светлый срез
    const w = 380, h = w * mono.height / mono.width;
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const tg = tmp.getContext('2d'); tg.drawImage(mono, 0, 0, w, h);
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#5a3308'; tg.fillRect(0, 0, w, h);
    g.globalAlpha = .9; g.drawImage(tmp, C - w / 2 + 3, C - h / 2 + 4);
    tg.fillStyle = '#ffeab0'; tg.fillRect(0, 0, w, h);
    g.globalAlpha = .55; g.drawImage(tmp, C - w / 2 - 1, C - h / 2 - 1);
    g.globalAlpha = 1;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function innerLidTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#d6a052'; g.fillRect(0, 0, 512, 512);
  g.save(); g.translate(256, 256);
  for (let i = 0; i < 180; i++) { g.rotate(Math.PI / 90); g.fillStyle = i % 2 ? 'rgba(255,240,200,.25)' : 'rgba(90,50,10,.12)'; g.fillRect(0, -2, 260, 4); }
  g.restore();
  g.translate(512, 0); g.scale(-1, 1); // внутренняя сторона — зеркалим, чтобы читалось
  g.font = 'italic 500 30px "Cormorant Garamond", Georgia, serif'; g.fillStyle = 'rgba(70,40,8,.75)'; g.textAlign = 'center';
  g.fillText(BR.name.length > 26 ? BR.name.slice(0, 25) + '…' : BR.name, 256, 236); g.fillText(BR.addr ? (BR.addr.length > 28 ? BR.addr.slice(0, 27) + '…' : BR.addr) : 'Алматы', 256, 282);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- часы ---------- */
const rig = new THREE.Group(); scene.add(rig);      // положение на экране
const swing = new THREE.Group(); rig.add(swing);    // качание на цепочке (ось у ушка)
const watch = new THREE.Group(); swing.add(watch);
const PIV = R + .55; // ушко — точка подвеса
swing.position.y = PIV; watch.position.y = -PIV;

// корпус: профиль вращения
const prof = [];
[[0, -.34], [R * .9, -.34], [R * .99, -.28], [R * 1.04, -.12], [R * 1.05, 0], [R * 1.04, .12], [R * .99, .26], [R * .96, .3]].forEach(([x, y]) => prof.push(new THREE.Vector2(x, y)));
const caseGeo = new THREE.LatheGeometry(prof, 160); caseGeo.rotateX(Math.PI / 2);
watch.add(new THREE.Mesh(caseGeo, gold));
const bezel = new THREE.Mesh(new THREE.TorusGeometry(R * .955, .07, 24, 180), gold); bezel.position.z = .3; watch.add(bezel);
// насечка на ободе
const knurl = new THREE.Group(); watch.add(knurl);
for (let i = 0; i < 120; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.02, .045, .16), goldSatin); const a = i / 120 * Math.PI * 2; m.position.set(Math.cos(a) * R * 1.052, Math.sin(a) * R * 1.052, 0); m.rotation.z = a; knurl.add(m); }

// циферблат
const dial = new THREE.Mesh(new THREE.CircleGeometry(R * .93, 128), new THREE.MeshPhysicalMaterial({ map: dialTexture(), metalness: .25, roughness: .4, clearcoat: 1, clearcoatRoughness: .05 }));
dial.position.z = .24; watch.add(dial);
// стекло
const glass = new THREE.Mesh(new THREE.SphereGeometry(R * 2.4, 64, 16, 0, Math.PI * 2, 0, Math.asin(.95 / 2.4)), new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transparent: true, opacity: .1, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }));
glass.rotation.x = Math.PI / 2; glass.position.z = .3 - R * 2.4 * Math.cos(Math.asin(.95 / 2.4)); watch.add(glass);

// стрелки
function hand(len, w, loop, mat, z) {
  const sh = new THREE.Shape();
  sh.moveTo(-w * .5, -len * .18); sh.lineTo(w * .5, -len * .18); sh.lineTo(w * .16, len * .9); sh.lineTo(0, len); sh.lineTo(-w * .16, len * .9); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .025, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 2 });
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat));
  if (loop) { const o = new THREE.Mesh(new THREE.TorusGeometry(w * .62, w * .16, 12, 40), mat); o.position.set(0, len * .68, .015); g.add(o); }
  g.position.z = z; watch.add(g); return g;
}
const hHour = hand(R * .52, .17, true, goldHand, .27);
const hMin = hand(R * .8, .12, true, goldHand, .3);
const subY = -230 * S;
const hSec = hand(112 * S * .95, .05, false, blued, .27); hSec.position.y = subY;
const cap = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .07, 32), goldHand); cap.rotation.x = Math.PI / 2; cap.position.z = .35; watch.add(cap);
const jewel = new THREE.Mesh(new THREE.SphereGeometry(.045, 16, 12), ruby); jewel.position.z = .39; watch.add(jewel);
const capS = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .05, 20), blued); capS.rotation.x = Math.PI / 2; capS.position.set(0, subY, .3); watch.add(capS);

// заводная головка и ушко
const stem = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, .3, 32), gold); stem.position.y = R * 1.08 + .1; watch.add(stem);
const crown = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .26, 40), goldSatin); crown.position.y = R * 1.08 + .36; watch.add(crown);
for (let i = 0; i < 36; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.03, .24, .04), gold); const a = i / 36 * Math.PI * 2; r.position.set(Math.cos(a) * .275, crown.position.y, Math.sin(a) * .275); r.rotation.y = -a; watch.add(r); }
const crownTop = new THREE.Mesh(new THREE.SphereGeometry(.27, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), gold); crownTop.scale.y = .35; crownTop.position.y = crown.position.y + .13; watch.add(crownTop);
const bow = new THREE.Mesh(new THREE.TorusGeometry(.42, .065, 20, 64, Math.PI * 1.25), gold); bow.rotation.z = -Math.PI * .125; bow.position.y = R * 1.08 + .32; watch.add(bow);

// крышка (шарнир на 3 часах — открывается вправо, не закрывая текст)
const hinge = new THREE.Group(); hinge.position.set(R * 1.03, 0, .3); watch.add(hinge);
const lid = new THREE.Group(); lid.position.x = -R * 1.03; hinge.add(lid);
const lidProf = [[0, .2], [R * .5, .19], [R * .8, .15], [R * .97, .07], [R * 1.03, 0], [R * 1.0, -.02]].map(([x, y]) => new THREE.Vector2(x, y));
const lidGeo = new THREE.LatheGeometry(lidProf, 160); lidGeo.rotateX(Math.PI / 2);
lid.add(new THREE.Mesh(lidGeo, gold));
const lidFace = new THREE.Mesh(new THREE.CircleGeometry(R * .74, 128), new THREE.MeshPhysicalMaterial({ map: lidTexture(null), metalness: 1, roughness: .26, clearcoat: .8, clearcoatRoughness: .1 }));
lidFace.position.z = .175; lid.add(lidFace);
const inner = new THREE.Mesh(new THREE.CircleGeometry(R * .98, 128), new THREE.MeshPhysicalMaterial({ map: innerLidTexture(), metalness: 1, roughness: .3, side: THREE.BackSide }));
inner.position.z = -.015; lid.add(inner);
const knuckle = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .7, 24), gold); knuckle.position.set(.04, 0, 0); hinge.add(knuckle);
// кнопка-защёлка на 9 часах
const latch = new THREE.Mesh(new THREE.SphereGeometry(.09, 20, 12), gold); latch.position.set(-R * 1.07, 0, .2); watch.add(latch);

// монограмма + шрифты → перерисовать текстуры
// гравировка на крышке — первая буква названия мастерской
const initial = () => { const c = document.createElement('canvas'); c.width = c.height = 400; const g = c.getContext('2d');
  const L = (BR.name.replace(/[^A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]/g, '')[0] || 'Ч').toUpperCase();
  g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic 500 300px "Cormorant Garamond", Georgia, serif'; g.fillText(L, 200, 214);
  g.lineWidth = 6; g.strokeStyle = '#000'; g.beginPath(); g.arc(200, 200, 186, 0, 7); g.stroke(); return c; };
const engrave = () => { lidFace.material.map = lidTexture(initial()); lidFace.material.needsUpdate = true; };
engrave();
if (document.fonts) Promise.all([document.fonts.load('600 78px "Cormorant Garamond"'), document.fonts.load('italic 500 30px "Cormorant Garamond"')]).then(() => {
  dial.material.map = dialTexture(); dial.material.needsUpdate = true; engrave();
  inner.material.map = innerLidTexture(); inner.material.needsUpdate = true;
}).catch(() => {});

/* ---------- цепочка ---------- */
const chainPts = [new THREE.Vector3(0, R * 1.08 + .74, 0), new THREE.Vector3(-.35, R + 1.6, .25), new THREE.Vector3(-.6, R + 2.7, .3), new THREE.Vector3(-.5, R + 4, 0), new THREE.Vector3(-.2, R + 5.6, -.4), new THREE.Vector3(.2, R + 7.5, -.8)];
const curve = new THREE.CatmullRomCurve3(chainPts);
const linkGeo = new THREE.TorusGeometry(.13, .035, 12, 28); linkGeo.scale(1.45, 1, 1);
const L = curve.getLength(), step = .27, n = Math.floor(L / step);
const linkMesh = new THREE.InstancedMesh(linkGeo, gold, n);
const X = new THREE.Vector3(1, 0, 0), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), M = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
for (let i = 0; i < n; i++) {
  const u = i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u);
  q.setFromUnitVectors(X, tg); q2.setFromAxisAngle(tg, i % 2 ? Math.PI / 2 : 0); q.premultiply(q2);
  M.compose(p, q, one); linkMesh.setMatrixAt(i, M);
}
watch.add(linkMesh);

/* ---------- золотые искры ---------- */
const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,240,200,1)'); r.addColorStop(.25, 'rgba(255,200,110,.6)'); r.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const NS = 140, sp = new Float32Array(NS * 3), sv = [];
for (let i = 0; i < NS; i++) { sp[i * 3] = (Math.random() - .5) * 9; sp[i * 3 + 1] = (Math.random() - .5) * 9; sp[i * 3 + 2] = (Math.random() - .5) * 4 - 1; sv.push(.15 + Math.random() * .35); }
const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const sparks = new THREE.Points(sGeo, new THREE.PointsMaterial({ map: sparkTex, size: .16, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .85 }));
rig.add(sparks);

/* ---------- время Алматы ---------- */
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Almaty', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
function almaty() {
  const d = new Date(); const p = {}; fmt.formatToParts(d).forEach(x => p[x.type] = +x.value);
  return { h: p.hour, m: p.minute, s: p.second, ms: d.getMilliseconds() };
}

/* ---------- раскладка ---------- */
function layout() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  const vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), vw = vh * camera.aspect;
  if (mobile()) {
    const sc = Math.min(.72, vw / 6.2);
    rig.scale.setScalar(sc); rig.position.set(-vw * .06, 0, 0);
    rig.userData.y = vh * .5 - vh * .29;
  } else {
    rig.scale.setScalar(Math.min(1.1, vh / 7.6)); rig.position.set(vw * .2, 0, 0); rig.userData.y = -vh * .02;
  }
}
addEventListener('resize', layout); layout();

/* ---------- взаимодействие ---------- */
let px = 0, py = 0, tx = 0, ty = 0;
addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-.5, Math.min(.5, e.gamma / 50)); ty = Math.max(-.5, Math.min(.5, (e.beta - 45) / 60)); }, { passive: true });
let scrollT = 0, scrollS = 0;
addEventListener('scroll', () => { scrollT = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight * .9))); }, { passive: true });

const ease = x => x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 4);
const easeIO = x => x < 0 ? 0 : x > 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const t0 = performance.now();
let lastSec = -1, secAng = 0, secCount = 0, secT = 0, running = true, parked = false;

function frame(now) {
  const t = reduce ? 10 : (now - t0) / 1000;
  scrollS += (scrollT - scrollS) * .1;
  px += (tx - px) * .05; py += (ty - py) * .05;

  // появление и открытие крышки
  const appear = ease(t / 1.4);
  const open = easeIO((t - 1.5) / 1.6) * (1 - scrollS * 1.15);
  hinge.rotation.y = Math.max(0, open) * 2.0;
  latch.position.z = .2 + Math.max(0, open) * .02;

  // качание на цепочке + реакция на палец / мышь
  swing.rotation.z = Math.sin(t * .9) * .045 * appear + px * .12;
  swing.rotation.x = Math.sin(t * .7 + 1) * .03 + py * .1;
  watch.rotation.y = .3 + Math.sin(t * .45) * .12 + px * .45 + scrollS * .9;
  watch.rotation.x = .05 + py * .25;

  const base = rig.userData.y;
  rig.position.y = base + (1 - appear) * -1.2 + scrollS * 2.4 + Math.sin(t * 1.1) * .05;
  watch.scale.setScalar(.85 + .15 * appear);
  renderer.domElement.style.opacity = String(appear * (1 - scrollS * .85));

  // время Алматы; секундная тикает с отскоком
  const a = almaty();
  const mins = a.m + a.s / 60, hrs = (a.h % 12) + mins / 60;
  hMin.rotation.z = -mins / 60 * Math.PI * 2;
  hHour.rotation.z = -hrs / 12 * Math.PI * 2;
  if (a.s !== lastSec) { if (lastSec >= 0) secCount += (a.s - lastSec + 60) % 60; else secCount = a.s; lastSec = a.s; secT = now; }
  const k = Math.min(1, (now - secT) / 160);
  const kick = 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * .15;
  secAng = -((secCount - 1) + kick) / 60 * Math.PI * 2;
  hSec.rotation.z = secAng;

  // блик пробегает по золоту
  const gp = (t % 6) / 6;
  glint.position.set(THREE.MathUtils.lerp(-4, 4, gp) + rig.position.x, rig.position.y + 2.2 - gp * 3, 3.2);
  glint.intensity = Math.sin(gp * Math.PI) * 26;

  // искры
  const arr = sGeo.attributes.position.array;
  for (let i = 0; i < NS; i++) { arr[i * 3 + 1] += sv[i] * .008; if (arr[i * 3 + 1] > 4.5) arr[i * 3 + 1] = -4.5; arr[i * 3] += Math.sin(t + i) * .0015; }
  sGeo.attributes.position.needsUpdate = true;
  sparks.material.opacity = .85 * appear;

  renderer.render(scene, camera);
  if (reduce) return;
  if (running && scrollY < hero.offsetHeight * 1.6) requestAnimationFrame(frame); else parked = true;
}
const wake = () => { if (parked && running && scrollY < hero.offsetHeight * 1.6) { parked = false; requestAnimationFrame(frame); } };
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', () => { running = !document.hidden; wake(); });
if (reduce) addEventListener('resize', () => requestAnimationFrame(frame));
requestAnimationFrame(frame);
