import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
await Promise.all([document.fonts.load('600 46px "Cormorant Garamond"'), document.fonts.load('600 46px Manrope')]).catch(() => {});

const V = +(new URLSearchParams(location.search).get('v') || 1);
const INFO = {
  1: ['ВАРИАНТ 1', 'Золотая витрина', 'Витрина вращается, предмет впереди подсвечивается и показывает услугу. Можно крутить пальцем.'],
  2: ['ВАРИАНТ 2', 'Ремонт на глазах', 'Золотой лазер чинит вещи прямо на экране: цепочка спаивается, кольцо блестит, ключ вырезается.'],
  3: ['ВАРИАНТ 3', 'Шкатулка мастера', 'Шкатулка с монограммой открывается, из неё поднимаются вещи и кружатся. Нажал — услуга.'],
}[V];
document.getElementById('num').textContent = INFO[0];
document.getElementById('ttl').textContent = INFO[1];
document.getElementById('txt').textContent = INFO[2];

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
const CH = innerHeight * .62;
renderer.setPixelRatio(devicePixelRatio); renderer.setSize(innerWidth, CH, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = 1.1;
const camera = new THREE.PerspectiveCamera(30, innerWidth / CH, .1, 100);
const keyL = new THREE.DirectionalLight(0xffe0b0, 2.2); keyL.position.set(3, 6, 6); scene.add(keyL);
const rimL = new THREE.DirectionalLight(0xffa850, 1.5); rimL.position.set(-5, 2, -4); scene.add(rimL);

/* ---------- материалы ---------- */
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe6b862, metalness: 1, roughness: .17, clearcoat: .7, clearcoatRoughness: .1 });
const goldS = new THREE.MeshPhysicalMaterial({ color: 0xd59e4c, metalness: 1, roughness: .32 });
const silver = new THREE.MeshPhysicalMaterial({ color: 0xd8dde4, metalness: 1, roughness: .16, clearcoat: .6 });
const steel = new THREE.MeshPhysicalMaterial({ color: 0xb9c0c8, metalness: 1, roughness: .22, clearcoat: .5 });
const woodTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#3a1c0c'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { const y = Math.random() * 512; g.strokeStyle = `rgba(${Math.random() < .5 ? '20,8,2' : '110,55,22'},${.15 + Math.random() * .3})`; g.lineWidth = .5 + Math.random() * 2.5; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * .02 + i) * 4); g.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const wood = new THREE.MeshPhysicalMaterial({ map: woodTex, color: 0xffffff, roughness: .32, clearcoat: 1, clearcoatRoughness: .12 });
const velvet = new THREE.MeshStandardMaterial({ color: 0x24040a, roughness: .95, envMapIntensity: .25 });
const blackLac = new THREE.MeshPhysicalMaterial({ color: 0x050403, roughness: .4, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: .35 });
const fobMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: .3, clearcoat: 1, clearcoatRoughness: .08 });
const diamond = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .4, ior: 2.4, clearcoat: 1, envMapIntensity: 3 });
const lens = new THREE.MeshPhysicalMaterial({ color: 0x3a2a1a, metalness: 0, roughness: .02, transparent: true, opacity: .55, clearcoat: 1, envMapIntensity: 2.5, clearcoat: 1 });

/* ---------- текстуры ---------- */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const dialTex = canvasTex(512, 512, (g) => {
  const gr = g.createRadialGradient(256, 220, 20, 256, 256, 256); gr.addColorStop(0, '#1d140c'); gr.addColorStop(1, '#050403'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#d9a95a'; g.lineWidth = 3; g.beginPath(); g.arc(256, 256, 244, 0, 7); g.stroke();
  g.fillStyle = '#efc878'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 46px "Cormorant Garamond", serif';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = i / 12 * Math.PI * 2; g.save(); g.translate(256 + Math.sin(a) * 190, 256 - Math.cos(a) * 190); g.rotate(a); g.fillText(t, 0, 0); g.restore(); });
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); g.fillRect(-1.2, -240, 2.4, i % 5 ? 10 : 18); g.restore(); }
  g.font = '600 26px "Cormorant Garamond", serif'; g.fillText('МАЭСТРО', 256, 160);
});
const glowTex = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,245,215,1)'); r.addColorStop(.2, 'rgba(255,200,110,.55)'); r.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
glowTex.colorSpace = THREE.NoColorSpace;
function glow(size, op = 1, color = 0xffffff) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; }
function label(text) {
  const t = canvasTex(512, 128, (g) => {
    g.fillStyle = 'rgba(12,8,5,.78)'; const r = 56; g.beginPath(); g.roundRect(6, 14, 500, 100, r); g.fill();
    g.strokeStyle = 'rgba(226,180,94,.8)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#f6d58c'; g.font = '600 46px Manrope, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.set(1.6, .4, 1); s.renderOrder = 10; return s;
}
function sparks(n, spread, size, color = 0xffd08a) {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const r = Math.pow(Math.random(), 1.6) * spread, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1); p[i * 3] = Math.sin(b) * Math.cos(a) * r; p[i * 3 + 1] = Math.cos(b) * r; p[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ map: glowTex, size, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
}

/* ---------- предметы ---------- */
function watch() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.56, .56, .18, 96), gold); c.rotation.x = Math.PI / 2; g.add(c);
  const b = new THREE.Mesh(new THREE.TorusGeometry(.53, .035, 16, 96), gold); b.position.z = .09; g.add(b);
  const d = new THREE.Mesh(new THREE.CircleGeometry(.5, 64), new THREE.MeshPhysicalMaterial({ map: dialTex, roughness: .35, clearcoat: 1 })); d.position.z = .092; g.add(d);
  const hm = new THREE.Mesh(new THREE.BoxGeometry(.028, .36, .01), gold); hm.geometry.translate(0, .16, 0); hm.position.z = .11; hm.rotation.z = -.9; g.add(hm);
  const hh = new THREE.Mesh(new THREE.BoxGeometry(.036, .24, .01), gold); hh.geometry.translate(0, .1, 0); hh.position.z = .115; hh.rotation.z = -3.6; g.add(hh);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, .12, 20), gold); st.position.y = .62; g.add(st);
  const cr = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 24), goldS); cr.position.y = .72; g.add(cr);
  const bw = new THREE.Mesh(new THREE.TorusGeometry(.15, .025, 12, 40), gold); bw.position.y = .86; g.add(bw);
  return g;
}
function glasses() {
  const g = new THREE.Group();
  [-1, 1].forEach(s => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(.3, .028, 14, 64), gold); r.scale.y = .82; r.position.x = s * .37; g.add(r);
    const l = new THREE.Mesh(new THREE.CircleGeometry(.29, 48), lens); l.scale.y = .82; l.position.x = s * .37; g.add(l);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.022, .03, .95), gold); arm.position.set(s * .68, .07, -.47); arm.rotation.y = s * .06; g.add(arm);
    const tip = new THREE.Mesh(new THREE.TorusGeometry(.12, .015, 8, 24, Math.PI / 2), gold); tip.position.set(s * .7, -.05, -.95); tip.rotation.y = Math.PI / 2; g.add(tip);
  });
  const br = new THREE.Mesh(new THREE.TorusGeometry(.09, .022, 10, 24, Math.PI), gold); br.position.y = .06; g.add(br);
  return g;
}
function ring() {
  const g = new THREE.Group();
  const band = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 32, 96), gold); g.add(band);
  const set = new THREE.Mesh(new THREE.CylinderGeometry(.09, .05, .1, 6), gold); set.position.y = .4; g.add(set);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.11, .17, .07, 8), diamond); crown.position.y = .5; g.add(crown);
  const pav = new THREE.Mesh(new THREE.ConeGeometry(.17, .16, 8), diamond); pav.rotation.x = Math.PI; pav.position.y = .385; g.add(pav);
  const gl = glow(.55, .55); gl.position.y = .5; g.add(gl);
  return g;
}
function key() {
  const g = new THREE.Group();
  const bow = new THREE.Mesh(new THREE.TorusGeometry(.16, .05, 16, 48), gold); bow.position.x = -.55; g.add(bow);
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .9, 20), gold); sh.rotation.z = Math.PI / 2; sh.position.x = .05; g.add(sh);
  [[.35, .12], [.43, .08], [.5, .14]].forEach(([x, h]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(.06, h, .03), gold); t.position.set(x, -h / 2 - .02, 0); g.add(t); });
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .06, 20), goldS); col.rotation.z = Math.PI / 2; col.position.x = -.36; g.add(col);
  return g;
}
function fob() {
  const g = new THREE.Group();
  const s = new THREE.Shape(); s.absarc(0, 0, .25, Math.PI * 1.15, Math.PI * -.15, false); s.lineTo(.05, .42); s.absarc(0, .42, .07, 0, Math.PI, false); s.closePath();
  const h = new THREE.Path(); h.absarc(0, .42, .035, 0, Math.PI * 2, true); s.holes.push(h);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .08, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 4, curveSegments: 32 }), fobMat); m.position.z = -.04; g.add(m);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .02, 32), silver); disc.rotation.x = Math.PI / 2; disc.position.z = .08; g.add(disc);
  const rg = new THREE.Mesh(new THREE.TorusGeometry(.12, .015, 10, 32), silver); rg.position.y = .55; g.add(rg);
  return g;
}
function battery() {
  const g = new THREE.Group();
  const t = canvasTex(256, 256, (x) => { x.fillStyle = '#c9ced5'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#5b6168'; x.font = '600 40px Manrope'; x.textAlign = 'center'; x.fillText('CR2032', 128, 120); x.font = '600 70px Manrope'; x.fillText('+', 128, 190); });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .07, 64), [steel, new THREE.MeshPhysicalMaterial({ map: t, metalness: 1, roughness: .25 }), steel]); g.add(c);
  return g;
}
function knife() {
  const g = new THREE.Group();
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(.95, 0); s.quadraticCurveTo(1.15, .02, 1.25, .16); s.quadraticCurveTo(.9, .22, .55, .22); s.lineTo(0, .2); s.closePath();
  const bl = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 }), steel); bl.position.set(-.3, -.1, 0); g.add(bl);
  const hd = new THREE.Mesh(new THREE.BoxGeometry(.6, .17, .09), wood); hd.position.set(-.62, .0, .005); g.add(hd);
  [-.8, -.62, -.44].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .1, 12), gold); r.rotation.x = Math.PI / 2; r.position.set(x, 0, .006); g.add(r); });
  const bol = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, .1), gold); bol.position.set(-.31, 0, .005); g.add(bol);
  return g;
}
function chain(n, mat = gold, r = .1) {
  const g = new THREE.Group(); const geo = new THREE.TorusGeometry(r, r * .28, 12, 28); geo.scale(1.5, 1, 1);
  for (let i = 0; i < n; i++) { const l = new THREE.Mesh(geo, mat); l.position.x = i * r * 2.2; l.rotation.x = i % 2 ? Math.PI / 2 : 0; g.add(l); }
  return g;
}

/* ---------- реализм: глянцевый пол с отражением, размытый задний план ---------- */
const far = o => { o.traverse(c => c.layers.set(1)); return o; };
const reflectables = [];
function add(o, opts = {}) { scene.add(o); if (opts.far) far(o); if (opts.reflect !== false) reflectables.push(o); return o; }
function floor(y) {
  reflectables.forEach(o => {
    const c = o.clone(true); c.position.y = 2 * y - o.position.y; c.rotation.x = -o.rotation.x; c.rotation.z = -o.rotation.z; c.scale.y = -o.scale.y;
    c.traverse(m => { if (m.isSprite || m.isPoints) m.visible = false; }); scene.add(c);
  });
  const t = canvasTex(512, 512, (g) => { const r = g.createRadialGradient(256, 256, 0, 256, 256, 256); r.addColorStop(0, 'rgba(255,255,255,.6)'); r.addColorStop(.35, 'rgba(255,255,255,.88)'); r.addColorStop(.6, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); });
  t.colorSpace = THREE.NoColorSpace;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ color: 0x080605, alphaMap: t, transparent: true, depthWrite: false }));
  f.rotation.x = -Math.PI / 2; f.position.y = y; scene.add(f);
}
[keyL, rimL].forEach(l => l.layers.enableAll());

/* ---------- сцены ---------- */
function v1() {
  camera.position.set(0, 2.5, 8.6); camera.lookAt(0, .35, 0);
  const tt = new THREE.Group(); tt.position.y = -.75;
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, .16, 160), blackLac); tt.add(disc);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.25, .025, 12, 200), gold); rim.rotation.x = Math.PI / 2; rim.position.y = .08; tt.add(rim);
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(2.25, .02, 12, 200), gold); rim2.rotation.x = Math.PI / 2; rim2.position.y = -.08; tt.add(rim2);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, .5, 96), blackLac); base.position.y = -.33; tt.add(base);
  add(tt);
  const R = 1.55;
  const list = [[watch(), 1.15, .62], [ring(), .9, .34], [glasses(), .75, .3], [key(), .75, .2], [fob(), .85, .38], [battery(), .9, .16], [knife(), .7, .2]];
  list.forEach(([o, sc, h], i) => {
    const a = i / list.length * Math.PI * 2 + Math.PI / 2;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(.2, .22, .08, 48), goldS); ped.position.set(Math.cos(a) * R, -.63, Math.sin(a) * R);
    o.scale.setScalar(sc); o.position.set(Math.cos(a) * R, -.59 + h, Math.sin(a) * R); o.rotation.y = -a + Math.PI / 2;
    if (i === 3 || i === 6) o.rotation.z = .25;
    const g = new THREE.Group(); g.add(ped); g.add(o);
    add(g);
  });
  const sp = new THREE.SpotLight(0xffe4b0, 70, 9, .35, .7); sp.position.set(0, 4.5, 3.5); sp.target.position.set(0, -.2, R); scene.add(sp, sp.target); sp.layers.enableAll();
  const gl = glow(2.2, .28); gl.position.set(0, .1, R); scene.add(gl);
  const dust = sparks(120, 3.5, .045); dust.position.y = 1; scene.add(dust);
  floor(-1.0);
}

function v2() {
  camera.position.set(0, .8, 6.6); camera.lookAt(0, -.05, 0);
  const left = chain(7); left.position.set(-1.72, .02, 0); left.rotation.z = -.05; add(left);
  const right = chain(7); right.position.set(.28, -.01, 0); right.rotation.z = .04; add(right);
  const weld = new THREE.Vector3(.05, .05, .1);
  const from = new THREE.Vector3(1.6, 3.4, 1.0);
  const dir = new THREE.Vector3().subVectors(weld, from), len = dir.length();
  const mk = (r, op, col) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.copy(from).addScaledVector(dir, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); scene.add(m); };
  mk(.008, 1, 0xffffff); mk(.025, .55, 0xffd27a); mk(.07, .14, 0xff9a30);
  const g1 = glow(1.3, 1); g1.position.copy(weld); scene.add(g1);
  const g2 = glow(3.6, .3); g2.position.copy(weld); scene.add(g2);
  const sp = sparks(200, 1.1, .045, 0xffe0a0); sp.position.copy(weld); scene.add(sp);
  const streakM = new THREE.MeshBasicMaterial({ color: 0xffd48a, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < 34; i++) {
    const a = Math.random() * Math.PI * 2, l = .1 + Math.random() * .3, d = .2 + Math.random() * 1.0;
    const v = new THREE.Vector3(Math.cos(a), Math.random() * 1.1 - .1, Math.sin(a) * .6).normalize();
    const s2 = new THREE.Mesh(new THREE.CylinderGeometry(.004, .001, l, 6), streakM); s2.position.copy(weld).addScaledVector(v, d); s2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v); scene.add(s2);
  }
  const pt = new THREE.PointLight(0xffb050, 22, 5, 1.6); pt.position.copy(weld).add(new THREE.Vector3(0, .25, .5)); pt.layers.enableAll(); scene.add(pt);
  const r = ring(); r.position.set(-2.1, .0, -2.6); r.rotation.set(0, .5, 0); r.scale.setScalar(1.2); add(r, { far: true });
  const w = watch(); w.position.set(2.3, .15, -3.2); w.rotation.set(0, -.5, 0); w.scale.setScalar(1.2); add(w, { far: true });
  const gls = glasses(); gls.position.set(-.4, -.55, -3.6); gls.rotation.set(.1, .3, 0); add(gls, { far: true });
  floor(-.68);
}

function v3() {
  camera.position.set(0, 2.4, 8.8); camera.lookAt(0, .25, 0);
  const box = new THREE.Group(); box.position.y = -1.3;
  const W = 2.6, D = 1.7, H = .75, T = .1;
  const wall = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wood); m.position.set(x, y, z); box.add(m); };
  wall(W, .12, D, 0, .06, 0); wall(W, H, T, 0, H / 2, D / 2 - T / 2); wall(W, H, T, 0, H / 2, -D / 2 + T / 2); wall(T, H, D, W / 2 - T / 2, H / 2, 0); wall(T, H, D, -W / 2 + T / 2, H / 2, 0);
  const vel = new THREE.Mesh(new THREE.BoxGeometry(W - 2 * T, .1, D - 2 * T), velvet); vel.position.y = H - .25; box.add(vel);
  [[0, H, D / 2], [0, H, -D / 2]].forEach(([x, y, z]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(W + .02, .025, .025), gold); t.position.set(x, y, z); box.add(t); });
  [[W / 2, D / 2], [-W / 2, D / 2], [W / 2, -D / 2], [-W / 2, -D / 2]].forEach(([x, z]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(.09, H + .02, .09), gold); c.position.set(x, H / 2, z); box.add(c); });
  const lock = new THREE.Mesh(new THREE.BoxGeometry(.24, .2, .03), gold); lock.position.set(0, H - .13, D / 2 + .02); box.add(lock);
  const hinge = new THREE.Group(); hinge.position.set(0, H, -D / 2); hinge.rotation.x = -1.92; box.add(hinge);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(W, .12, D), wood); lid.position.set(0, .06, D / 2); hinge.add(lid);
  const lidIn = new THREE.Mesh(new THREE.PlaneGeometry(W - .2, D - .2), velvet); lidIn.rotation.x = Math.PI / 2; lidIn.position.set(0, -.004, D / 2); hinge.add(lidIn);
  const mono = new THREE.TextureLoader().load('monogram.webp', () => { draw(); }); mono.colorSpace = THREE.SRGBColorSpace;
  const mp = new THREE.Mesh(new THREE.PlaneGeometry(.8, .82), new THREE.MeshPhysicalMaterial({ map: mono, transparent: true, metalness: 1, roughness: .2 })); mp.rotation.x = Math.PI / 2; mp.rotation.z = Math.PI; mp.position.set(0, -.008, D / 2); hinge.add(mp);
  add(box);
  const gIn = glow(2.6, .35); gIn.position.set(0, -.55, 0); scene.add(gIn);
  const pt = new THREE.PointLight(0xffb860, 6, 4, 1.5); pt.position.set(0, -.45, .1); pt.layers.enableAll(); scene.add(pt);
  const w = watch(); w.position.set(0, .55, .75); w.rotation.set(.05, -.25, 0); w.scale.setScalar(1.0); add(w);
  const items = [[ring(), -2.3, .7, -1.2, .8], [glasses(), 2.35, 1.0, -1.4, .75], [key(), -2.4, 1.75, -2.4, .7], [knife(), 2.4, .0, -1.8, .7], [battery(), 2.0, 2.0, -2.6, .8]];
  items.forEach(([o, x, y, z, sc], i) => { o.position.set(x, y, z); o.rotation.set(.3 + i * .4, .6 - i * .5, .2 * i); o.scale.setScalar(sc); add(o, { far: true, reflect: false }); });
  const dust = sparks(160, 2.2, .04); dust.position.y = .3; scene.add(dust);
  floor(-1.3);
}

({ 1: v1, 2: v2, 3: v3 })[V]();
const bgl = document.getElementById('bgl');
function draw() {
  renderer.setClearColor(0x000000, 0);
  camera.layers.set(1); renderer.render(scene, camera);
  bgl.style.backgroundImage = `url(${renderer.domElement.toDataURL('image/png')})`;
  camera.layers.set(0); renderer.render(scene, camera);
}
draw(); setTimeout(() => { draw(); document.body.dataset.done = 1; }, 900);
