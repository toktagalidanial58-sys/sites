import * as THREE from 'three';
import { RoomEnvironment } from './js/RoomEnvironment.js';

const W = 1080, H = 1920;
const SUBS = await (await fetch('subs.json')).json();

// ---------- fonts ----------
const FF = [['ID', 'fonts/InterDisplay-Black.otf', '900'], ['ID', 'fonts/InterDisplay-Bold.otf', '700'],
  ['ID', 'fonts/InterDisplay-SemiBold.otf', '600'], ['ID', 'fonts/InterDisplay-Medium.otf', '500']];
for (const [n, u, w] of FF) { const f = new FontFace(n, `url(${u})`, { weight: w }); await f.load(); document.fonts.add(f); }

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, x) => clamp((x - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = t => { t = clamp(t); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const elastic = t => { t = clamp(t); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1; };
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function rr(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function roundShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
function planarUV(geo, w, h) { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); uv.needsUpdate = true; }
const font = (w, s) => `${w} ${s}px ID`;

// ---------- renderer ----------
const glc = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const camera = new THREE.PerspectiveCamera(34, W / H, 0.05, 100);

const hemi = new THREE.HemisphereLight(0xbfd4ff, 0x10131c, 0.5); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff1e0, 2.4); key.position.set(-2.5, 5, 4); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 4; key.shadow.camera.bottom = -2; key.shadow.radius = 6; key.shadow.bias = -0.0005;
scene.add(key);
const rim = new THREE.DirectionalLight(0x5aa8ff, 2.2); rim.position.set(3, 3, -4); scene.add(rim);
const glow = new THREE.PointLight(0x2ee87a, 0, 6, 1.6); scene.add(glow);

// floor with radial alpha fade
const fc = document.createElement('canvas'); fc.width = fc.height = 256; { const g = fc.getContext('2d'); const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#fff'); gr.addColorStop(.55, '#888'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }
const floor = new THREE.Mesh(new THREE.CircleGeometry(4.5, 64), new THREE.MeshStandardMaterial({ color: 0x1a2032, roughness: .55, metalness: .1, transparent: true, alphaMap: new THREE.CanvasTexture(fc) }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

// ---------- phone factory ----------
function makePhone(cw = 540, ch = 1140) {
  const g = new THREE.Group();
  const w = .70, h = 1.48;
  const bodyGeo = new THREE.ExtrudeGeometry(roundShape(w + .05, h + .05, .115), { depth: .05, bevelEnabled: true, bevelThickness: .018, bevelSize: .018, bevelSegments: 6, curveSegments: 18 });
  bodyGeo.translate(0, 0, -.05);
  const body = new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x2b2e36, metalness: .85, roughness: .28, clearcoat: .6 }));
  body.castShadow = true; g.add(body);
  const bez = new THREE.Mesh(new THREE.ShapeGeometry(roundShape(w + .03, h + .03, .105), 18), new THREE.MeshPhysicalMaterial({ color: 0x050507, roughness: .15, clearcoat: 1 }));
  bez.position.z = .0185; g.add(bez);
  const canvas = document.createElement('canvas'); canvas.width = cw; canvas.height = ch;
  const ctx = canvas.getContext('2d'); const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const sg = new THREE.ShapeGeometry(roundShape(w, h, .09), 18); planarUV(sg, w, h);
  const scr = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = .02; g.add(scr);
  const isl = new THREE.Mesh(new THREE.ShapeGeometry(roundShape(.2, .055, .0275), 10), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  isl.position.set(0, h / 2 - .06, .021); g.add(isl);
  // glass sheen
  const gl2 = new THREE.Mesh(sg.clone(), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .06, roughness: .05, metalness: 0, clearcoat: 1 }));
  gl2.position.z = .022; g.add(gl2);
  return { g, canvas, ctx, tex, w, h };
}

// ---------- hero character ----------
function makeHero() {
  const g = new THREE.Group();
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xe8b08a, roughness: .55, sheen: .4, sheenColor: new THREE.Color(0xffc8a8) });
  const suit = new THREE.MeshPhysicalMaterial({ color: 0x1d2742, roughness: .75, sheen: .6, sheenColor: new THREE.Color(0x3a4c80) });
  const shirt = new THREE.MeshStandardMaterial({ color: 0xf4f4f6, roughness: .6 });
  const hairM = new THREE.MeshPhysicalMaterial({ color: 0x17110d, roughness: .45, clearcoat: .3 });
  const black = new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, roughness: .1, clearcoat: 1 });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .2, clearcoat: .8 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd4a536, metalness: .9, roughness: .3 });
  // body
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.33, .42, 10, 24), suit); torso.position.y = 1.08; torso.scale.set(1, 1, .72); torso.castShadow = true; g.add(torso);
  const v = new THREE.Mesh(new THREE.ConeGeometry(.13, .34, 3), shirt); v.rotation.z = Math.PI; v.position.set(0, 1.33, .235); v.scale.set(1, 1, .2); g.add(v);
  const tie = new THREE.Mesh(new THREE.ConeGeometry(.045, .3, 4), new THREE.MeshPhysicalMaterial({ color: 0xc0283a, roughness: .45, sheen: .5 })); tie.rotation.z = Math.PI; tie.position.set(0, 1.26, .25); tie.scale.set(1, 1, .4); g.add(tie);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.09, .1, .14, 16), skin); neck.position.y = 1.47; g.add(neck);
  // head group
  const head = new THREE.Group(); head.position.y = 1.78; g.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(.3, 48, 36), skin); skull.scale.set(1, 1.04, .96); skull.castShadow = true; head.add(skull);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.312, 48, 24, 0, Math.PI * 2, 0, 1.2), hairM); hair.rotation.x = -.35; hair.position.set(0, .02, -.015); hair.scale.set(1, 1.04, .98); head.add(hair);
  const quiff = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 16), hairM); quiff.position.set(.05, .24, .12); quiff.scale.set(1.5, .55, 1); quiff.rotation.z = -.2; head.add(quiff);
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 12), skin); ear.position.set(s * .29, -.02, 0); ear.scale.set(.5, 1, .8); head.add(ear); }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.05, 20, 14), skin); nose.position.set(0, -.04, .29); nose.scale.set(1, .9, .9); head.add(nose);
  const eyes = [], brows = [], lids = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * .105, .045, .255); head.add(e);
    const ew = new THREE.Mesh(new THREE.SphereGeometry(.062, 24, 18), white); ew.scale.set(1, 1.15, .55); e.add(ew);
    const pu = new THREE.Mesh(new THREE.SphereGeometry(.036, 20, 14), black); pu.position.set(0, -.005, .03); pu.scale.set(1, 1.1, .6); e.add(pu);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.position.set(.014, .018, .052); e.add(hl);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(.066, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), skin); lid.scale.set(1, 1.2, .62); e.add(lid);
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(.014, .085, 4, 8), hairM); b.rotation.z = Math.PI / 2; b.position.set(s * .105, .15, .27); head.add(b);
    eyes.push({ g: e, pu }); brows.push({ m: b, s }); lids.push(lid);
  }
  const mouthG = new THREE.Group(); mouthG.position.set(0, -.14, .262); head.add(mouthG);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.06, .011, 10, 28, Math.PI), new THREE.MeshStandardMaterial({ color: 0x3a0f14, roughness: .5 })); mouthG.add(smile);
  const worry = new THREE.Mesh(new THREE.SphereGeometry(.05, 20, 12), new THREE.MeshStandardMaterial({ color: 0x3a0f14, roughness: .5 })); worry.scale.set(.9, .38, .25); mouthG.add(worry);
  const cheeks = []; for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(.045, 16, 12), new THREE.MeshStandardMaterial({ color: 0xff8a80, transparent: true, opacity: 0, roughness: .8 })); c.position.set(s * .17, -.07, .225); c.scale.set(1, .6, .3); head.add(c); cheeks.push(c); }
  // arms
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * .36, 1.3, 0); g.add(sh);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .3, 8, 16), suit); up.position.y = -.2; up.castShadow = true; sh.add(up);
    const el = new THREE.Group(); el.position.y = -.4; sh.add(el);
    const fo = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .26, 8, 16), suit); fo.position.y = -.17; el.add(fo);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.075, 18, 14), skin); hand.position.y = -.36; el.add(hand);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(.082, .082, .04, 16), shirt); cuff.position.y = -.3; el.add(cuff);
    arms.push({ sh, el, s });
  }
  const watch = new THREE.Mesh(new THREE.TorusGeometry(.08, .012, 8, 20), gold); watch.rotation.x = Math.PI / 2; watch.position.y = -.27; arms[1].el.add(watch);
  // desk
  const desk = new THREE.Group(); g.add(desk);
  const topGeo = new THREE.ExtrudeGeometry(roundShape(1.75, .9, .06), { depth: .07, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 4 });
  const top = new THREE.Mesh(topGeo, new THREE.MeshPhysicalMaterial({ color: 0xece6dc, roughness: .35, clearcoat: .5 })); top.rotation.x = -Math.PI / 2; top.position.set(0, .86, .38); top.castShadow = top.receiveShadow = true; desk.add(top);
  const front = new THREE.Mesh(new THREE.BoxGeometry(1.68, .84, .06), new THREE.MeshPhysicalMaterial({ color: 0x2a3556, roughness: .5, clearcoat: .4 })); front.position.set(0, .43, .76); front.castShadow = true; desk.add(front);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.68, .02, .065), gold); strip.position.set(0, .7, .765); desk.add(strip);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(.065, .055, .14, 24), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .3, clearcoat: 1 })); mug.position.set(-.6, 1.0, .5); mug.castShadow = true; desk.add(mug);
  const mugH = new THREE.Mesh(new THREE.TorusGeometry(.04, .012, 8, 16), mug.material); mugH.position.set(-.67, 1.0, .5); desk.add(mugH);
  return { g, head, eyes, brows, lids, mouthG, smile, worry, cheeks, arms, torso };
}

function poseHero(h, t, emo, bounce = 0, look = [0, 0], headDrop = 0) {
  // emo: -1 sad .. 1 happy
  const by = Math.abs(Math.sin(t * 9)) * bounce * .08;
  h.torso.position.y = 1.08 + by; h.head.position.y = 1.78 + by * 1.2 - headDrop * .05 + Math.sin(t * 2) * .006;
  h.head.rotation.x = headDrop * .35 - emo * .04 + Math.sin(t * 1.7) * .02;
  h.head.rotation.z = Math.sin(t * 1.3) * .03 + (emo > 0 ? Math.sin(t * 9) * .06 * bounce : 0);
  h.head.rotation.y = look[0] * .5;
  for (const e of h.eyes) { e.pu.position.x = look[0] * .02; e.pu.position.y = -.005 + look[1] * .02 - Math.max(0, -emo) * .01; }
  // blink
  const bl = (t % 3.1) < .12 ? 1 : 0;
  h.lids.forEach((l, i) => { l.rotation.x = lerp(-1.75, -0.15, Math.max(bl, Math.max(0, -emo) * .35)); });
  for (const b of h.brows) { b.m.rotation.z = Math.PI / 2 + b.s * (emo * .38); b.m.position.y = .15 + emo * .02 + Math.max(0, -emo) * .015; }
  // mouth: frown (arc up) for sad, smile (arc down) for happy
  h.smile.rotation.z = Math.PI; h.smile.visible = emo >= 0; h.worry.visible = emo < 0; h.worry.scale.set(.6 + Math.abs(emo) * .3, .28 + Math.abs(emo) * .14, .25);
  const a = Math.abs(emo); h.smile.scale.set(.75 + a * .45, .3 + a * .75, 1); h.mouthG.position.y = emo >= 0 ? -.12 : -.15;
  h.cheeks.forEach(c => c.material.opacity = clamp(emo) * .45);
  // arms
  const [L, R] = h.arms;
  if (emo > .5 && bounce > .5) {
    L.sh.rotation.set(0, 0, -2.5 + Math.sin(t * 9) * .15); L.el.rotation.set(0, 0, -.4);
    R.sh.rotation.set(0, 0, 2.5 - Math.sin(t * 9 + 1) * .15); R.el.rotation.set(0, 0, .4);
  } else {
    for (const A of h.arms) { A.sh.rotation.set(-.55, 0, A.s * .18); A.el.rotation.set(-1.05, 0, -A.s * .25); }
    if (emo < -.4) { R.sh.rotation.set(-1.0, 0, .55); R.el.rotation.set(-1.9, 0, -.9); } // hand to chin
  }
}

// ---------- objects ----------
const hero = makeHero(); scene.add(hero.g);
const deskPhone = makePhone(540, 1140); deskPhone.g.scale.setScalar(.34); hero.g.add(deskPhone.g);
const stand = new THREE.Mesh(new THREE.BoxGeometry(.1, .04, .12), new THREE.MeshPhysicalMaterial({ color: 0x222, metalness: .8, roughness: .3 })); stand.position.set(.5, .955, .55); hero.g.add(stand);
deskPhone.g.position.set(.5, 1.19, .56); deskPhone.g.rotation.set(-.18, -.25, 0);
const big = makePhone(540, 1140); scene.add(big.g);
const comp = makePhone(540, 1140); scene.add(comp.g);
// price slab
const pc = document.createElement('canvas'); pc.width = 1000; pc.height = 640; const pctx = pc.getContext('2d'); const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace; ptex.anisotropy = 8;
const price = new THREE.Group(); scene.add(price);
{ const geo = new THREE.ExtrudeGeometry(roundShape(1.5, .96, .1), { depth: .06, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 6 }); geo.translate(0, 0, -.06);
  price.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xd8ab45, metalness: 1, roughness: .22, clearcoat: .6 })));
  const fg = new THREE.ShapeGeometry(roundShape(1.46, .92, .085), 16); planarUV(fg, 1.46, .92);
  const f = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: ptex, toneMapped: false })); f.position.z = .021; price.add(f); }
// particles (gold/green coins-like)
const PN = 70, partGeo = new THREE.OctahedronGeometry(.035, 0);
const parts = new THREE.InstancedMesh(partGeo, new THREE.MeshPhysicalMaterial({ color: 0xffd23f, metalness: .9, roughness: .25 }), PN); scene.add(parts);
const PR = rng(7); const pdat = [...Array(PN)].map(() => ({ a: PR() * Math.PI * 2, s: .6 + PR() * 1.6, v: 1.2 + PR() * 2.2, r: PR() * 6, z: (PR() - .5) * 1.2 }));
const dummy = new THREE.Object3D();

// ---------- screen drawers ----------
const C = { bg: '#0d1220', card: '#ffffff', ink: '#111827', mute: '#6b7280', red: '#ff4d5e', green: '#25d366', gold: '#ffd23f' };
function statusBar(ctx, dark = false) { ctx.fillStyle = dark ? '#fff' : '#111'; ctx.font = font(600, 26); ctx.fillText('9:41', 44, 52); ctx.fillRect(440, 34, 52, 22); }

function drawSearch(ctx, t) {
  ctx.fillStyle = '#f5f6f8'; ctx.fillRect(0, 0, 540, 1140); statusBar(ctx);
  // search bar
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.12)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6; rr(ctx, 30, 110, 480, 84, 42); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#9aa0a6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(80, 147, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(90, 158); ctx.lineTo(102, 170); ctx.stroke();
  const q = 'жиһаз жасау алматы'; const n = Math.floor(clamp(t / .65) * q.length);
  ctx.fillStyle = C.ink; ctx.font = font(600, 30); ctx.fillText(q.slice(0, n), 118, 160);
  if (t < .8 && Math.floor(t * 6) % 2 === 0) { const w = ctx.measureText(q.slice(0, n)).width; ctx.fillRect(120 + w, 132, 3, 36); }
  const res = [['Мебель Pro', 'mebelpro.kz', '★ 4.9 · 214 пікір'], ['Uy Jihaz', 'uyjihaz.kz', '★ 4.8 · 156 пікір'], ['Grand Mebel', 'grandmebel.kz', '★ 4.7 · 98 пікір']];
  res.slice(0, 2).forEach((r, i) => {
    const k = eo(inv(.7 + i * .17, 1.0 + i * .17, t)); if (k <= 0) return;
    const y = 230 + i * 190 + (1 - k) * 60; ctx.globalAlpha = k;
    ctx.fillStyle = '#fff'; rr(ctx, 30, y, 480, 168, 26); ctx.fill();
    ctx.fillStyle = ['#2563eb', '#16a34a', '#9333ea'][i]; rr(ctx, 54, y + 30, 64, 64, 18); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(900, 32); ctx.fillText(r[0][0], 74, y + 74);
    ctx.fillStyle = C.ink; ctx.font = font(700, 30); ctx.fillText(r[0], 138, y + 56);
    ctx.fillStyle = '#1a7f37'; ctx.font = font(500, 23); ctx.fillText(r[1], 138, y + 90);
    ctx.fillStyle = C.mute; ctx.font = font(500, 22); ctx.fillText(r[2], 54, y + 138);
    ctx.fillStyle = '#e8f0fe'; rr(ctx, 360, y + 112, 126, 40, 20); ctx.fill(); ctx.fillStyle = '#1a56db'; ctx.font = font(700, 20); ctx.fillText('Сайт →', 386, y + 139);
    ctx.globalAlpha = 1;
  });
  // missing slot
  const k = eo(inv(1.45, 1.75, t));
  if (k > 0) {
    const y = 610; ctx.globalAlpha = k; ctx.setLineDash([14, 10]); ctx.strokeStyle = C.red; ctx.lineWidth = 4; rr(ctx, 30, y, 480, 168, 26); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,77,94,.08)'; rr(ctx, 30, y, 480, 168, 26); ctx.fill();
    ctx.fillStyle = C.red; ctx.font = font(800, 30); ctx.textAlign = 'center'; ctx.fillText('Сіздің компания', 270, y + 72); ctx.font = font(600, 24); ctx.fillText('нәтиже жоқ', 270, y + 112); ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
}

function notif(ctx, x, y, w, title, msg, a = 1) {
  ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; rr(ctx, x, y, w, 118, 28); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = C.green; rr(ctx, x + 20, y + 24, 70, 70, 18); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x + 55, y + 59, 20, 0, 7); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.font = font(700, 25); ctx.fillText(title, x + 108, y + 52); ctx.fillStyle = '#4b5563'; ctx.font = font(500, 22); ctx.fillText(msg, x + 108, y + 88);
  ctx.globalAlpha = 1;
}
const MSGS = [['Жаңа өтінім', 'Бағасы қанша?'], ['Айгерім', 'Ертеңге бола ма?'], ['Жаңа өтінім', 'Шкаф керек, 3 есік'], ['Ерлан', 'Өлшеуге келесіз бе?'], ['Жаңа өтінім', 'Кухня жасайсыз ба?'], ['Дана', 'Сайттан көрдім 👍'], ['Жаңа өтінім', 'Тапсырыс бергім келеді']];

function drawNotifPhone(ctx, t, rate, start = 0, label = '') {
  const gr = ctx.createLinearGradient(0, 0, 0, 1140); gr.addColorStop(0, '#0f3d2a'); gr.addColorStop(1, '#06140e'); ctx.fillStyle = gr; ctx.fillRect(0, 0, 540, 1140); statusBar(ctx, true);
  const n = Math.max(0, Math.floor((t - start) * rate));
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = font(900, 150); ctx.fillText(String(Math.min(n + 3, 99)), 270, 300);
  ctx.font = font(700, 34); ctx.fillStyle = '#7dffb0'; ctx.fillText('өтінім бүгін', 270, 360); ctx.textAlign = 'left';
  for (let i = 0; i < 5; i++) {
    const idx = n - i; if (idx < 0) continue;
    const age = (t - start) * rate - idx; const k = eo(clamp(age * 3));
    const y = 420 + i * 136 + (1 - k) * -40; notif(ctx, 24, y, 492, MSGS[(idx + 7) % MSGS.length][0], MSGS[(idx + 7) % MSGS.length][1], i === 0 ? k : 1 - i * .12);
  }
}
function drawIdlePhone(ctx, t) {
  ctx.fillStyle = '#14161c'; ctx.fillRect(0, 0, 540, 1140); statusBar(ctx, true);
  ctx.textAlign = 'center'; ctx.fillStyle = (Math.floor(t * 3) % 2 && t > 4.3) ? '#ff4d5e' : '#c9ccd3'; ctx.font = font(900, 260); ctx.fillText('0', 270, 560);
  ctx.fillStyle = '#7b8090'; ctx.font = font(700, 40); ctx.fillText('өтінім', 270, 640); ctx.textAlign = 'left';
}

function drawSite(ctx, t, tt) {
  // tt = absolute time; reveal steps
  const kHead = eo(inv(8.25, 8.75, tt)), kServ = eo(inv(9.85, 10.2, tt)), kPrice = eo(inv(10.4, 10.75, tt)), kPh = eo(inv(11.0, 11.4, tt)), kWa = back(inv(12.1, 12.5, tt));
  ctx.fillStyle = '#0c0f17'; ctx.fillRect(0, 0, 540, 1140);
  // skeleton grid before build
  ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1; for (let x = 0; x < 540; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1140); ctx.stroke(); } for (let y = 0; y < 1140; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(540, y); ctx.stroke(); }
  statusBar(ctx, true);
  const slide = (k, d = 50) => (1 - k) * d;
  // header + hero
  if (kHead > 0) {
    ctx.globalAlpha = kHead; const y = 80 + slide(kHead);
    ctx.fillStyle = '#ffd23f'; rr(ctx, 30, y, 52, 52, 14); ctx.fill(); ctx.fillStyle = '#111'; ctx.font = font(900, 30); ctx.fillText('С', 44, y + 37);
    ctx.fillStyle = '#fff'; ctx.font = font(800, 26); ctx.fillText('СІЗДІҢ КОМПАНИЯ', 96, y + 36);
    const hg = ctx.createLinearGradient(30, y + 76, 510, y + 300); hg.addColorStop(0, '#3b2a8f'); hg.addColorStop(1, '#0f766e'); ctx.fillStyle = hg; rr(ctx, 30, y + 76, 480, 230, 26); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(440, y + 110, 120, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(900, 40); ctx.fillText('Сапалы жиһаз', 56, y + 150); ctx.fillText('тапсырыспен', 56, y + 196);
    ctx.fillStyle = '#ffd23f'; rr(ctx, 56, y + 224, 190, 54, 27); ctx.fill(); ctx.fillStyle = '#111'; ctx.font = font(800, 22); ctx.fillText('Тапсырыс беру', 72, y + 258);
    ctx.globalAlpha = 1;
  }
  if (kServ > 0) {
    ctx.globalAlpha = kServ; const y = 410 + slide(kServ);
    ctx.fillStyle = '#9aa4b8'; ctx.font = font(800, 20); ctx.fillText('ҚЫЗМЕТТЕР', 30, y);
    ['Шкаф', 'Кухня', 'Кереует'].forEach((s, i) => { const x = 30 + i * 164; ctx.fillStyle = '#1a2030'; rr(ctx, x, y + 16, 152, 120, 20); ctx.fill(); ctx.fillStyle = ['#7c6cff', '#2ee87a', '#ffb547'][i]; rr(ctx, x + 18, y + 34, 40, 40, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = font(700, 24); ctx.fillText(s, x + 18, y + 112); });
    ctx.globalAlpha = 1;
  }
  if (kPrice > 0) {
    ctx.globalAlpha = kPrice; const y = 580 + slide(kPrice);
    ctx.fillStyle = '#9aa4b8'; ctx.font = font(800, 20); ctx.fillText('БАҒАЛАР', 30, y);
    [['Шкаф-купе', '180 000 ₸'], ['Кухня 1 м', '95 000 ₸']].forEach((p, i) => { const yy = y + 16 + i * 66; ctx.fillStyle = '#1a2030'; rr(ctx, 30, yy, 480, 56, 16); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = font(600, 23); ctx.fillText(p[0], 50, yy + 37); ctx.fillStyle = '#2ee87a'; ctx.font = font(800, 23); ctx.textAlign = 'right'; ctx.fillText(p[1], 490, yy + 37); ctx.textAlign = 'left'; });
    ctx.globalAlpha = 1;
  }
  if (kPh > 0) {
    ctx.globalAlpha = kPh; const y = 760 + slide(kPh);
    ctx.fillStyle = '#9aa4b8'; ctx.font = font(800, 20); ctx.fillText('ЖҰМЫСТАР', 30, y);
    const cols = [['#8b5e3c', '#d9b38c'], ['#334155', '#94a3b8'], ['#7c2d12', '#fdba74'], ['#14532d', '#86efac']];
    cols.forEach((c, i) => { const x = 30 + (i % 4) * 120; const g = ctx.createLinearGradient(x, y + 16, x + 110, y + 130); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); ctx.fillStyle = g; rr(ctx, x, y + 16, 110, 120, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x + 20, y + 40, 70, 8); ctx.fillRect(x + 20, y + 56, 46, 8); });
    ctx.globalAlpha = 1;
  }
  if (kWa > 0) {
    const y = 960; const s = kWa; const pulse = 1 + Math.sin(tt * 10) * .03 * clamp(tt - 12.5);
    ctx.save(); ctx.translate(270, y + 45); ctx.scale(s * pulse, s * pulse);
    ctx.shadowColor = 'rgba(37,211,102,.7)'; ctx.shadowBlur = 40; ctx.fillStyle = C.green; rr(ctx, -240, -45, 480, 90, 45); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-150, 0, 18, 0, 7); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = font(800, 28); ctx.fillText('WhatsApp-қа жазу', -112, 10); ctx.restore();
  }
}

function drawPrice(t) {
  const ctx = pctx; const g = ctx.createLinearGradient(0, 0, 1000, 640); g.addColorStop(0, '#11151f'); g.addColorStop(1, '#0a0c12'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1000, 640);
  ctx.strokeStyle = 'rgba(255,210,63,.25)'; ctx.lineWidth = 3; rr(ctx, 30, 30, 940, 580, 50); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9aa4b8'; ctx.font = font(800, 44); ctx.fillText('САЙТ · 1 КҮНДЕ', 500, 130);
  // old price
  ctx.fillStyle = '#6b7280'; ctx.font = font(800, 84); ctx.fillText('200 000 ₸', 500, 260);
  const ks = eo(inv(19.72, 20.0, t)); if (ks > 0) { ctx.strokeStyle = '#ff4d5e'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 236); ctx.lineTo(300 + 400 * ks, 226 - 6 * ks); ctx.stroke(); }
  const kn = back(inv(20.22, 20.55, t));
  if (kn > 0) { ctx.save(); ctx.translate(500, 450); ctx.scale(kn, kn); ctx.shadowColor = 'rgba(46,232,122,.8)'; ctx.shadowBlur = 50; ctx.fillStyle = '#2ee87a'; ctx.font = font(900, 190); ctx.fillText('50 000 ₸', 0, 60); ctx.restore(); }
  ctx.textAlign = 'left'; ptex.needsUpdate = true;
}

// ---------- overlay & bg ----------
const bgc = document.getElementById('bg').getContext('2d');
const ov = document.getElementById('ov').getContext('2d');
const grainC = document.createElement('canvas'); grainC.width = grainC.height = 256; { const g = grainC.getContext('2d'); const im = g.createImageData(256, 256); const r = rng(3); for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 18; } g.putImageData(im, 0, 0); }

function drawBG(c1, c2, t) {
  const g = bgc.createRadialGradient(540, 760, 50, 540, 900, 1300); g.addColorStop(0, c1); g.addColorStop(1, c2); bgc.fillStyle = g; bgc.fillRect(0, 0, W, H);
  // soft light blobs
  bgc.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const x = 540 + Math.sin(t * .4 + i * 2) * 380, y = 500 + i * 450 + Math.cos(t * .3 + i) * 120; const gg = bgc.createRadialGradient(x, y, 0, x, y, 420); gg.addColorStop(0, 'rgba(120,140,255,.06)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); bgc.fillStyle = gg; bgc.fillRect(0, 0, W, H); }
  bgc.globalCompositeOperation = 'source-over';
}

function textFit(ctx, s, maxW, size, weight) { ctx.font = font(weight, size); while (ctx.measureText(s).width > maxW && size > 30) { size -= 4; ctx.font = font(weight, size); } return size; }

function drawSubs(t) {
  const s = SUBS.find(x => t >= x.t0 && t < x.t1 && x.line < 4); if (!s) return;
  const lt = t - s.t0; const k = eo(clamp(lt / .14));
  const y = 1300; const size = s.big ? 118 : 74; const weight = s.big ? 900 : 800;
  const sz = textFit(ov, s.text, 940, size, weight);
  ov.save(); ov.translate(540, y); const sc = lerp(1.25, 1, k) * (s.big ? 1 + .06 * Math.sin(clamp(lt / .25) * Math.PI) : 1); ov.scale(sc, sc);
  ov.globalAlpha = k; ov.filter = `blur(${(1 - k) * 14}px)`; ov.textAlign = 'center'; ov.textBaseline = 'middle';
  ov.lineJoin = 'round'; ov.lineWidth = s.big ? 18 : 14; ov.strokeStyle = 'rgba(0,0,0,.85)'; ov.strokeText(s.text, 0, 0);
  ov.fillStyle = s.col; ov.fillText(s.text, 0, 0);
  ov.restore(); ov.filter = 'none';
}

function pill(x, y, text, bg, fg, size = 40, a = 1, sc = 1) {
  ov.save(); ov.globalAlpha = a; ov.translate(x, y); ov.scale(sc, sc); ov.font = font(800, size); const w = ov.measureText(text).width + size * 1.2;
  ov.shadowColor = 'rgba(0,0,0,.35)'; ov.shadowBlur = 24; ov.fillStyle = bg; rr(ov, -w / 2, -size * .9, w, size * 1.8, size * .9); ov.fill(); ov.shadowColor = 'transparent';
  ov.fillStyle = fg; ov.textAlign = 'center'; ov.textBaseline = 'middle'; ov.fillText(text, 0, 2); ov.restore();
}
function proj(v) { const p = v.clone().project(camera); return [(p.x * .5 + .5) * W, (-p.y * .5 + .5) * H]; }

// ---------- camera helper ----------
function cam(px, py, pz, tx, ty, tz, fov = 34, roll = 0) { camera.position.set(px, py, pz); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(tx, ty, tz); camera.fov = fov; camera.updateProjectionMatrix(); }

// ---------- timeline ----------
const CUTS = [2.75, 4.75, 7.62, 13.42, 19.15];
function shotOf(t) { let i = 0; while (i < CUTS.length && t >= CUTS[i]) i++; return i; }

function renderCore(t) {
  ov.clearRect(0, 0, W, H);
  const shot = shotOf(t); const st = [0, ...CUTS][shot]; const lt = t - st;
  hero.g.visible = big.g.visible = comp.g.visible = price.visible = parts.visible = false; floor.visible = true; glow.intensity = 0;
  let shake = 0;

  if (shot === 0) { // search: client can't find you
    drawBG('#1a2340', '#05070d', t);
    big.g.visible = true; drawSearch(big.ctx, t); big.tex.needsUpdate = true;
    big.g.position.set(0, 1.62, 0); big.g.rotation.set(-.05 + Math.sin(t) * .02, lerp(-.45, .12, eo(t / 1.3)), lerp(.08, 0, eo(t / 1.3)));
    const st2 = clamp((t - 1.97) / .25); shake = t > 1.97 && t < 2.3 ? (1 - st2) * 14 : 0;
    const z = lerp(3.6, 2.75, eio(t / 2.7));
    cam(0, 1.5, z, 0, 1.52, 0, 34);
    rim.color.set(0x5aa8ff);
  } else if (shot === 1) { // competitor exploding with leads
    drawBG('#0f3b2a', '#020806', t);
    comp.g.visible = true; drawNotifPhone(comp.ctx, t, 3.6, 2.75); comp.tex.needsUpdate = true;
    comp.g.position.set(0, 1.6 + Math.sin(t * 40) * .006, 0); comp.g.rotation.set(0, Math.sin(t * 38) * .025 + lerp(.35, -.1, eo(lt / 1.2)), Math.sin(t * 45) * .02);
    glow.position.set(0, 1.6, .8); glow.intensity = 6 + Math.sin(t * 20) * 2; glow.color.set(0x2ee87a);
    const a = lerp(-.5, .35, eio(lt / 2)); cam(Math.sin(a) * 2.9, 1.65, Math.cos(a) * 2.9, 0, 1.55, 0, 34);
    rim.color.set(0x2ee87a);
  } else if (shot === 2) { // hero sad, 0 leads
    drawBG('#2a1420', '#07050a', t);
    hero.g.visible = true; drawIdlePhone(deskPhone.ctx, t); deskPhone.tex.needsUpdate = true;
    comp.g.visible = t < 6.5; if (comp.g.visible) { drawNotifPhone(comp.ctx, t, 3.6, 2.75); comp.tex.needsUpdate = true; comp.g.position.set(.75, 2.55, -1.3); comp.g.scale.setScalar(.55); comp.g.rotation.set(0, -.35 + Math.sin(t * 30) * .03, 0); glow.position.set(.75, 2.55, -.8); glow.intensity = 3; }
    const emo = lerp(-.55, -1, inv(6.6, 7.1, t)); poseHero(hero, t, emo, 0, [lerp(.6, 0, inv(5.2, 5.8, t)), lerp(.5, -.4, inv(6.6, 7.1, t))], inv(6.9, 7.4, t));
    hero.g.rotation.y = -.12;
    const push = eio(inv(6.55, 7.4, t));
    cam(lerp(.35, .2, push), lerp(1.75, 1.72, push), lerp(4.6, 2.95, push) - lt * .08, lerp(.15, .18, push), lerp(1.55, 1.55, push), 0, 34);
    rim.color.set(0xff4d5e);
  } else if (shot === 3) { // site builds in 1 day
    drawBG('#261a52', '#05040d', t);
    big.g.visible = true; drawSite(big.ctx, lt, t); big.tex.needsUpdate = true;
    const fly = eo(lt / .7);
    big.g.position.set(0, lerp(.8, 1.62, fly), lerp(-2, 0, fly)); big.g.rotation.set(lerp(.6, -.04, fly), lerp(Math.PI * 1.2, -.18, fly) + Math.sin(t * .8) * .05, lerp(-.3, 0, fly));
    // camera punches toward the section being built
    const focus = t < 9.8 ? 1.95 : t < 10.4 ? 1.85 : t < 11.0 ? 1.62 : t < 12.05 ? 1.45 : 1.25;
    const fy = 1.62 + (focus - 1.62) * .9; // world y on phone approximated
    const yy = [[9.8, 1.98], [10.4, 1.86], [11.0, 1.66], [12.05, 1.48], [99, 1.24]];
    let ty = 1.62, z = 2.9;
    if (t > 9.55) { let prev = 1.62; for (const [e, v] of yy) { if (t < e) { ty = v; break; } } z = 2.15; }
    cam(.12, ty - .05, z, 0, ty - .03, 0, 34);
    if (t > 9.55) { const sw = clamp((t % 1) * 1); }
    rim.color.set(0x8b7cff);
    glow.position.set(0, 1.2, .8); glow.intensity = kWaGlow(t); glow.color.set(0x25d366);
  } else if (shot === 4) { // hero happy, leads flow
    drawBG('#0e3a2b', '#020806', t);
    hero.g.visible = true; drawNotifPhone(deskPhone.ctx, t, 3.2, 13.42); deskPhone.tex.needsUpdate = true;
    const joy = inv(13.5, 14.0, t); poseHero(hero, t, lerp(-.3, 1, joy), t > 14.3 && t < 16 ? 1 : (t > 18.5 ? 1 : 0), [.25, -.25]);
    hero.g.rotation.y = -.12; glow.position.set(.5, 1.4, 1.2); glow.intensity = 3 + Math.sin(t * 8); glow.color.set(0x2ee87a);
    const a = lerp(.25, -.2, eio(lt / 5.7)); cam(Math.sin(a) * 4.3 + .1, 1.85, Math.cos(a) * 4.3, .1, 1.62, 0, 34);
    rim.color.set(0x2ee87a);
    // particles burst on each lead
    parts.visible = true; parts.material.color.set(0x2ee87a);
    for (let i = 0; i < PN; i++) { const d = pdat[i]; const age = ((t - 13.5) * .7 + d.r) % 3; dummy.position.set(.5 + Math.cos(d.a) * age * .5 * d.s, 1.3 + age * d.v * .45 - age * age * .25, .6 + d.z * .4); dummy.rotation.set(t * 3 + i, t * 2, 0); dummy.scale.setScalar(clamp(1.2 - age * .4) * .8); dummy.updateMatrix(); parts.setMatrixAt(i, dummy.matrix); }
    parts.instanceMatrix.needsUpdate = true;
  } else { // price + CTA
    drawBG('#2a2108', '#060503', t);
    price.visible = true; drawPrice(t); floor.visible = true;
    const kin = back(inv(19.15, 19.6, t));
    price.position.set(0, lerp(3.4, 1.75, kin) + Math.sin(t * 1.5) * .02, 0); price.rotation.set(lerp(-1.2, -.06, kin), Math.sin(t * .9) * .12, lerp(.3, 0, kin));
    const bump = t > 20.22 ? Math.exp(-(t - 20.22) * 6) * .08 : 0; price.scale.setScalar(1 + bump);
    shake = t > 20.22 && t < 20.5 ? (1 - (t - 20.22) / .28) * 10 : 0;
    const z = lerp(5.1, 4.75, eio(lt / 6)); const up = eio(inv(21.35, 21.75, t));
    cam(0, lerp(1.6, 1.25, up), z, 0, lerp(1.62, 1.12, up), 0, 34);
    rim.color.set(0xffd23f);
    parts.visible = t > 20.2; parts.material.color.set(0xffd23f);
    if (parts.visible) { for (let i = 0; i < PN; i++) { const d = pdat[i]; const age = (t - 20.22) * (0.8 + d.r * .1); dummy.position.set(Math.cos(d.a) * age * d.s * .9, 1.75 + Math.sin(d.a) * age * d.s * .55 - age * age * .4, d.z * .5 + .2); dummy.rotation.set(t * 4 + i, t * 3, 0); dummy.scale.setScalar(clamp(1.4 - age * .45)); dummy.updateMatrix(); parts.setMatrixAt(i, dummy.matrix); } parts.instanceMatrix.needsUpdate = true; }
  }

  // render 3D with shake
  if (shake) { camera.position.x += Math.sin(t * 90) * shake * .002; camera.position.y += Math.cos(t * 77) * shake * .002; }
  renderer.render(scene, camera);

  // ----- overlays per shot -----
  if (shot === 0) {
    const ks = back(inv(1.97, 2.2, t));
    if (ks > 0) { ov.save(); ov.translate(540, 560); ov.rotate(-.12); ov.scale(lerp(2.2, 1, ks), lerp(2.2, 1, ks)); ov.globalAlpha = clamp(ks * 1.5); ov.strokeStyle = '#ff4d5e'; ov.lineWidth = 12; rr(ov, -330, -80, 660, 160, 30); ov.stroke(); ov.fillStyle = '#ff4d5e'; ov.font = font(900, 104); ov.textAlign = 'center'; ov.textBaseline = 'middle'; ov.fillText('ТАБЫЛМАДЫ', 0, 6); ov.restore(); }
  }
  if (shot === 1) {
    pill(540, 300, 'БӘСЕКЕЛЕСІҢІЗ', '#2ee87a', '#04140c', 46, eo(lt / .25), back(lt / .35));
    const n = Math.floor((t - 2.75) * 3.6);
    for (let i = 0; i < 4; i++) { const id = n - i; if (id < 0) continue; const age = (t - 2.75) * 3.6 - id; const r = rng(id * 13 + 5); const x = 200 + r() * 680, y = 1050 - age * 260; pill(x, y, '+1 өтінім', '#ffffff', '#0a7a3c', 34, clamp(1 - age / 1.2), back(age * 4)); }
  }
  if (shot === 2) {
    const [px, py] = proj(new THREE.Vector3(.5, 1.45, .6).applyMatrix4(hero.g.matrixWorld));
    if (t > 4.9) pill(540, 260, 'АЛ СІЗ…', '#ff4d5e', '#fff', 46, eo(inv(4.9, 5.15, t)), back(inv(4.9, 5.25, t)));
  }
  if (shot === 3) {
    const kb = back(inv(7.82, 8.15, t));
    if (kb > 0) { // 1 DAY badge with ring
      ov.save(); ov.translate(870, 330); ov.scale(kb, kb);
      ov.fillStyle = 'rgba(10,12,20,.85)'; ov.beginPath(); ov.arc(0, 0, 118, 0, 7); ov.fill();
      ov.strokeStyle = 'rgba(255,255,255,.15)'; ov.lineWidth = 14; ov.beginPath(); ov.arc(0, 0, 98, 0, 7); ov.stroke();
      ov.strokeStyle = '#2ee87a'; ov.lineCap = 'round'; ov.beginPath(); ov.arc(0, 0, 98, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eio(inv(8.0, 13.1, t))); ov.stroke();
      ov.fillStyle = '#fff'; ov.textAlign = 'center'; ov.textBaseline = 'middle'; ov.font = font(900, 84); ov.fillText('1', 0, -12); ov.font = font(800, 30); ov.fillText('КҮН', 0, 48); ov.restore();
    }
  }
  if (shot === 4) {
    const items = [[14.3, 'Өтінім — WhatsApp-қа'], [15.8, 'Google-ға қосамын'], [17.75, 'Ай сайын төлем жоқ']];
    items.forEach(([s, txt], i) => {
      const k = back(inv(s, s + .3, t)); if (k <= 0) return; const y = 250 + i * 128;
      ov.save(); ov.translate(lerp(-500, 0, eo(inv(s, s + .3, t))), 0); ov.globalAlpha = clamp(k);
      ov.fillStyle = 'rgba(8,20,14,.82)'; ov.strokeStyle = 'rgba(46,232,122,.55)'; ov.lineWidth = 3; rr(ov, 90, y - 50, 900, 100, 50); ov.fill(); ov.stroke();
      ov.fillStyle = '#2ee87a'; ov.beginPath(); ov.arc(150, y, 32, 0, 7); ov.fill();
      ov.strokeStyle = '#04140c'; ov.lineWidth = 9; ov.lineCap = 'round'; ov.lineJoin = 'round'; ov.beginPath(); ov.moveTo(135, y + 1); ov.lineTo(147, y + 13); ov.lineTo(167, y - 12); ov.stroke();
      ov.fillStyle = '#fff'; ov.font = font(800, 46); ov.textBaseline = 'middle'; ov.fillText(txt, 205, y + 2); ov.restore();
    });
  }
  if (shot === 5) {
    const kc = back(inv(21.45, 21.8, t));
    if (kc > 0) {
      ov.save(); ov.translate(540, 1210); ov.scale(kc, kc); ov.textAlign = 'center'; ov.textBaseline = 'middle';
      ov.font = font(900, 92); ov.lineJoin = 'round'; ov.lineWidth = 16; ov.strokeStyle = 'rgba(0,0,0,.8)'; ov.strokeText('ТОЛЫҒЫРАҚ —', 0, -60); ov.fillStyle = '#fff'; ov.fillText('ТОЛЫҒЫРАҚ —', 0, -60);
      const k2 = back(inv(21.92, 22.2, t)); ov.scale(1 + k2 * .0, 1); ov.font = font(900, 130); ov.globalAlpha = clamp(k2 * 2); ov.strokeText('ТӨМЕНДЕ', 0, 70); ov.fillStyle = '#ffd23f'; ov.fillText('ТӨМЕНДЕ', 0, 70); ov.restore();
    }
    const ka = clamp((t - 22.0) * 3);
    if (ka > 0) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 - i * .22) % 1 + 1) % 1; const y = 1440 + ph * 90; ov.save(); ov.globalAlpha = ka * Math.sin(ph * Math.PI); ov.strokeStyle = '#ffd23f'; ov.lineWidth = 16; ov.lineCap = 'round'; ov.lineJoin = 'round'; ov.beginPath(); ov.moveTo(480, y); ov.lineTo(540, y + 50); ov.lineTo(600, y); ov.stroke(); ov.restore(); }
  }
  drawSubs(t);
  // transitions: flash + zoom blur at cuts
  for (const c of CUTS) { const d = t - c; if (d > -0.08 && d < 0.16) { const k = d < 0 ? (d + .08) / .08 : 1 - d / .16; ov.fillStyle = `rgba(255,255,255,${k * .55})`; ov.fillRect(0, 0, W, H); } }
  // vignette + grain
  const vg = ov.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ov.fillStyle = vg; ov.fillRect(0, 0, W, H);
  const gx = Math.floor(t * 97) % 256, gy = Math.floor(t * 61) % 256; ov.save(); ov.translate(-gx, -gy); ov.fillStyle = ov.createPattern(grainC, 'repeat'); ov.fillRect(0, 0, W + 256, H + 256); ov.restore();
  // stage blur at cuts (CSS filter on 3D + bg)
  let bl = 0; for (const c of CUTS) { const d = t - c; if (d > -0.1 && d < 0.14) bl = Math.max(bl, (1 - Math.abs(d) / .14) * 10); }
  glc.style.filter = bl ? `blur(${bl}px)` : 'none'; document.getElementById('bg').style.filter = glc.style.filter;
  const sc = bl ? 1 + bl * .006 : 1; glc.style.transform = `scale(${sc})`;
  return true;
};
function kWaGlow(t) { return t > 12.1 ? 3 + Math.sin(t * 10) * 1.5 : 0; }

// ---------- portfolio insert ----------
const P0 = 13.42, PD = 2.4;
const SITES = ['raihotel', 'dverium', 'aistim', 'botaqan', 'evrozabor', 'mabdulkz', 'qalqamjan', 'niet7'];
const IMGS = await Promise.all(SITES.map(n => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.src = `sites/${n}.jpg`; })));
const side = [makePhone(540, 1140), makePhone(540, 1140)]; side.forEach(p => scene.add(p.g));
function drawShot(ctx, im, k = 1) { const s = Math.max(540 / im.width, 1140 / im.height); const w = im.width * s, h = im.height * s; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 540, 1140); ctx.drawImage(im, (540 - w) / 2, 0, w, h); }
const PSUBS = [{ t0: 13.57, t1: 13.82, text: 'Міне,', big: 0, col: '#ffffff' }, { t0: 13.82, t1: 14.42, text: 'менің жасаған', big: 0, col: '#ffffff' }, { t0: 14.42, t1: 15.75, text: 'САЙТТАРЫМ!', big: 1, col: '#2ee87a' }];
function renderPortfolio(t) {
  ov.clearRect(0, 0, W, H); const lt = t - P0;
  hero.g.visible = comp.g.visible = price.visible = parts.visible = false; big.g.visible = true; glow.intensity = 0;
  drawBG('#14243f', '#03050a', t); rim.color.set(0x7aa8ff);
  const per = (PD - .2) / SITES.length; const idx = Math.min(SITES.length - 1, Math.max(0, Math.floor((lt - .1) / per)));
  drawShot(big.ctx, IMGS[idx]); big.tex.needsUpdate = true;
  const sw = ((lt - .1) % per) / per; const kick = Math.exp(-sw * 10);
  big.g.position.set(0, 1.62, 0); big.g.rotation.set(-.04, lerp(-.35, .35, eio(lt / PD)) + kick * .18 * (idx % 2 ? 1 : -1), 0); big.g.scale.setScalar(1 + kick * .04);
  side.forEach((p, i) => { p.g.visible = true; const j = (idx + 1 + i * 3) % SITES.length; drawShot(p.ctx, IMGS[j]); p.tex.needsUpdate = true; const sx = i ? 1 : -1; p.g.position.set(sx * .82, 1.55 + Math.sin(t * 2 + i) * .03, -1.0); p.g.rotation.set(0, -sx * .5, 0); p.g.scale.setScalar(.8); });
  cam(0, 1.66, lerp(4.4, 4.0, eio(lt / PD)), 0, 1.67, 0, 34);
  renderer.render(scene, camera);
  side.forEach(p => p.g.visible = false); big.g.scale.setScalar(1);
  pill(540, 215, 'ЖАСАҒАН САЙТТАРЫМ', '#ffffff', '#0b1220', 44, eo(lt / .2), back(lt / .3));
  // counter
  ov.save(); ov.globalAlpha = eo(lt / .3); ov.fillStyle = '#2ee87a'; ov.font = font(900, 64); ov.textAlign = 'center'; ov.fillText(`${idx + 1} / ${SITES.length}+`, 540, 335); ov.restore();
  // swipe flash between sites
  if (sw < .12 && lt > .3) { ov.fillStyle = `rgba(255,255,255,${(1 - sw / .12) * .18})`; ov.fillRect(0, 0, W, H); }
  const s = PSUBS.find(x => t >= x.t0 && t < x.t1);
  if (s) { const k = eo(clamp((t - s.t0) / .14)); const sz = textFit(ov, s.text, 940, s.big ? 118 : 74, s.big ? 900 : 800); ov.save(); ov.translate(540, 1300); ov.scale(lerp(1.25, 1, k), lerp(1.25, 1, k)); ov.globalAlpha = k; ov.filter = `blur(${(1 - k) * 14}px)`; ov.textAlign = 'center'; ov.textBaseline = 'middle'; ov.lineJoin = 'round'; ov.lineWidth = s.big ? 18 : 14; ov.strokeStyle = 'rgba(0,0,0,.85)'; ov.strokeText(s.text, 0, 0); ov.fillStyle = s.col; ov.fillText(s.text, 0, 0); ov.restore(); ov.filter = 'none'; }
  const d = t - P0; if (d < .16) { ov.fillStyle = `rgba(255,255,255,${(1 - d / .16) * .55})`; ov.fillRect(0, 0, W, H); }
  const vg = ov.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ov.fillStyle = vg; ov.fillRect(0, 0, W, H);
  const bl = d < .14 ? (1 - d / .14) * 10 : 0; glc.style.filter = bl ? `blur(${bl}px)` : 'none'; document.getElementById('bg').style.filter = glc.style.filter; glc.style.transform = 'scale(1)';
}
window.renderAt = function (t) {
  if (t >= P0 && t < P0 + PD) return renderPortfolio(t);
  return renderCore(t >= P0 + PD ? t - PD : t);
};
window.ready = true;
