import * as THREE from './three.module.min.js';

/* ---------- параметры ссылки ---------- */
const q = new URLSearchParams(location.search);
const clean = (s, n = 40) => String(s || '').replace(/[<>"'`*_~\\]/g, '').trim().slice(0, n);
const NAME = clean(q.get('n')) || 'Autogas Almaty';
let WA = (q.get('wa') || '').replace(/\D/g, '');
if (WA.length === 11 && WA[0] === '8') WA = '7' + WA.slice(1);
if (WA.length === 10) WA = '7' + WA;
if (!(WA.length === 11 && WA[0] === '7')) WA = '77000000000';
const R = /^\d(\.\d)?$/.test(q.get('r') || '') ? q.get('r') : '';
const C = /^\d{1,5}$/.test(q.get('c') || '') ? q.get('c') : '';
const ADDR = clean(q.get('a'), 70);
const STILL = q.get('_still');            // для проверки кадров: ?_still=hero|how|tank|engine
const T0 = parseFloat(q.get('_t') || '1.5');

document.title = NAME + ' — установка ГБО в Алматы';
document.querySelectorAll('[data-name]').forEach(e => e.textContent = NAME);
const waLink = m => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m);
const fmtPhone = n => '+7 ' + n.slice(1, 4) + ' ' + n.slice(4, 7) + ' ' + n.slice(7, 9) + ' ' + n.slice(9, 11);
document.querySelectorAll('[data-wa]').forEach(a => a.href = waLink(a.dataset.wa + ' (' + NAME + ')'.replace(/^ \(.*\)$/, '')));
document.querySelectorAll('[data-wa]').forEach(a => a.href = waLink(a.dataset.wa));
document.getElementById('waTxt').textContent = WA === '77000000000' ? '+7 700 000 00 00' : fmtPhone(WA);
if (ADDR) { document.getElementById('itAddr').hidden = false; document.getElementById('addr').textContent = ADDR; }
if (R && C && +C >= 5) {
  document.getElementById('itRate').hidden = false;
  document.getElementById('rate').textContent = '★ ' + R + ' · ' + C + ' отзывов на картах';
  const chips = document.getElementById('chips');
  const c = document.createElement('span'); c.className = 'chip'; c.innerHTML = '<b>★ ' + R + '</b> · ' + C + ' отзывов на картах';
  chips.prepend(c);
}

/* ---------- калькулятор ---------- */
const $ = id => document.getElementById(id);
const nf = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
const setP = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
let shown = 0, target = 0, raf = 0;
function countTo(v) {
  target = v; cancelAnimationFrame(raf);
  const a = shown, t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - k, 3);
    shown = a + (target - a) * e; $('oSave').textContent = nf(shown);
    if (k < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}
function calc() {
  const km = +$('km').value, cons = +$('cons').value;
  const pP = Math.max(0, +$('pP').value || 0), pG = Math.max(0, +$('pG').value || 0), cost = Math.max(0, +$('cost').value || 0);
  setP($('km')); setP($('cons'));
  $('vKm').textContent = nf(km) + ' км'; $('vCons').textContent = String(cons).replace('.', ',') + ' л/100 км';
  const lit = km * cons / 100;
  const petrol = lit * pP, gas = lit * 1.2 * pG, save = petrol - gas;
  $('oP').textContent = nf(petrol) + ' ₸'; $('oG').textContent = nf(gas) + ' ₸';
  $('oY').textContent = nf(Math.max(0, save) * 12) + ' ₸';
  $('oPay').textContent = save > 0 && cost > 0 ? (cost / save < 1 ? 'меньше месяца' : (Math.ceil(cost / save)) + ' мес.') : '—';
  countTo(Math.max(0, save));
  $('calcWa').href = waLink('Здравствуйте! Посчитал экономию на сайте: пробег ' + nf(km) + ' км в месяц, расход ' + cons + ' л/100 км, экономия около ' + nf(Math.max(0, save)) + ' ₸ в месяц. Хочу узнать про установку ГБО.');
}
['km', 'cons', 'pP', 'pG', 'cost'].forEach(id => $(id).addEventListener('input', calc));
calc();

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const n = clean($('fName').value), car = clean($('fCar').value, 60), t = $('fType').value;
  const m = 'Здравствуйте! Хочу записаться на установку ГБО.' + (car ? '\nАвто: ' + car : '') + (t ? '\nДвигатель: ' + t : '') + (n ? '\nМеня зовут ' + n : '');
  window.open(waLink(m), '_blank', 'noopener');
});

/* появление блоков и шапка */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(e => io.observe(e));
const top = $('top');
const onTop = () => top.classList.toggle('s', scrollY > 30);
addEventListener('scroll', onTop, { passive: true }); onTop();

/* ---------- 3D ---------- */
const canvas = $('gl');
const mobile = matchMedia('(max-width:900px)').matches;
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
} catch (e) { renderer = null; }
if (!renderer) {
  canvas.style.background = 'radial-gradient(60% 50% at 70% 45%,rgba(79,216,255,.18),transparent 70%)';
} else {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  const CY = new THREE.Color(0x4fd8ff);

  scene.add(new THREE.HemisphereLight(0x9fe3ff, 0x05070a, .7));
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0x3a7bff, 1.6); rim.position.set(-4, 2, -3); scene.add(rim);

  /* свет-спрайт */
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(160,235,255,.7)'); gr.addColorStop(1, 'rgba(79,216,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = (size, op = 1) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x6fe0ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: op }));
    s.scale.set(size, size, 1); return s;
  };

  /* пол: круглая сетка */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 96), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uT: { value: 0 } },
    vertexShader: 'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 vP;uniform float uT;
      void main(){float r=length(vP);float a=atan(vP.y,vP.x);
        float ring=smoothstep(.03,0.,abs(fract(r*.9)-.5)-.47);
        float spoke=smoothstep(.012,0.,abs(fract(a*6./3.14159*1.)-.5)-.495)*.5;
        float pulse=smoothstep(.1,0.,abs(fract(r*.12-uT*.08)-.5)-.45)*.6;
        float fade=smoothstep(8.8,2.,r);
        float v=(ring*.35+spoke*.25+pulse*.35)*fade;
        gl_FragColor=vec4(.31,.85,1.,v*.55);}`
  }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.0; scene.add(floor);

  const car = new THREE.Group(); scene.add(car);

  /* кузов: лофт по профилю */
  const L = 4.7;
  const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const prof = [[0, .52], [.035, .78], [.11, .93], [.27, .97], [.35, 1.27], [.50, 1.47], [.63, 1.45], [.74, 1.12], [.84, .97], [.955, .82], [1, .55]];
  const spline = new THREE.SplineCurve(prof.map(p => new THREE.Vector2(p[0], p[1])));
  const NX = 96, NR = 48, N = 3;
  const secs = [];
  for (let i = 0; i <= NX; i++) {
    const p = spline.getPoint(i / NX), tx = p.x, yt = p.y;
    const e = Math.min(tx, 1 - tx);
    const yb = .30 + .12 * (1 - sm(0, .07, e));
    const w = .90 * (.84 + .16 * sm(0, .12, e)) * (1 - .24 * sm(1.0, 1.48, yt));
    const f = .28 + .72 * sm(0, .06, e);
    secs.push({ x: (tx - .5) * L, yc: (yt + yb) / 2, hh: (yt - yb) / 2, w, f });
  }
  const pos = [], idx = [];
  const sg = v => v < 0 ? -1 : 1;
  secs.forEach(s => {
    for (let j = 0; j <= NR; j++) {
      const ph = Math.PI * 2 * j / NR, c = Math.cos(ph), sn = Math.sin(ph);
      pos.push(s.x, s.yc + s.hh * s.f * sg(sn) * Math.pow(Math.abs(sn), 2 / N), s.w * s.f * sg(c) * Math.pow(Math.abs(c), 2 / N));
    }
  });
  for (let i = 0; i < NX; i++) for (let j = 0; j < NR; j++) {
    const a = i * (NR + 1) + j, b = a + 1, c2 = a + NR + 1, d = c2 + 1;
    idx.push(a, c2, b, b, c2, d);
  }
  [0, NX].forEach(i => {
    const s = secs[i], ci = pos.length / 3; pos.push(s.x, s.yc, 0);
    for (let j = 0; j < NR; j++) { const a = i * (NR + 1) + j; idx.push(ci, a + 1, a); if (i === NX) idx.splice(idx.length - 3, 3, ci, a, a + 1); }
  });
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); bg.computeVertexNormals();
  const bodyMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uC: { value: CY }, uA: { value: 1 } },
    vertexShader: 'varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform vec3 uC;uniform float uA;varying vec3 vN;varying vec3 vV;void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));float a=(.045+pow(f,2.3)*.8)*uA;gl_FragColor=vec4(uC*(.45+f*1.1),a);}'
  });
  const body = new THREE.Mesh(bg, bodyMat); body.renderOrder = 5; car.add(body);

  /* контурные линии кузова */
  const lp = [];
  const P = (i, j) => { const k = (i * (NR + 1) + j) * 3; return [pos[k], pos[k + 1], pos[k + 2]]; };
  for (let i = 3; i < NX - 1; i += 6) for (let j = 0; j < NR; j++) lp.push(...P(i, j), ...P(i, j + 1));
  for (let j = 0; j < NR; j += 4) for (let i = 0; i < NX; i++) lp.push(...P(i, j), ...P(i + 1, j));
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false }));
  lines.renderOrder = 4; car.add(lines);

  /* колёса */
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0e13, roughness: .85, metalness: .1 });
  const rimLines = new THREE.LineBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .55 });
  const mkWheel = (x, z) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TorusGeometry(.33, .115, 16, 48), tireMat));
    const rimM = new THREE.Mesh(new THREE.CylinderGeometry(.225, .225, .14, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x1c2a36, metalness: .9, roughness: .3, side: THREE.DoubleSide }));
    rimM.rotation.x = Math.PI / 2; g.add(rimM);
    const sp = []; for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; sp.push(0, 0, 0, Math.cos(a) * .22, Math.sin(a) * .22, 0); }
    const spl = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)), rimLines); g.add(spl);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.225, .012, 8, 48), new THREE.MeshBasicMaterial({ color: 0x4fd8ff })); g.add(ring);
    g.position.set(x, .345, z); g.userData.spin = spl; return g;
  };
  const wheels = [mkWheel(1.42, .82), mkWheel(1.42, -.82), mkWheel(-1.38, .82), mkWheel(-1.38, -.82)];
  wheels.forEach(w => car.add(w));

  /* баллон (тороидальный) */
  const tank = new THREE.Group(); tank.position.set(-1.62, .50, 0); car.add(tank);
  const tMesh = new THREE.Mesh(new THREE.TorusGeometry(.40, .16, 28, 64), new THREE.MeshStandardMaterial({ color: 0x1c2b38, metalness: .92, roughness: .28, emissive: 0x06374d, emissiveIntensity: .8 }));
  tMesh.rotation.x = Math.PI / 2; tank.add(tMesh);
  const tWire = new THREE.Mesh(new THREE.TorusGeometry(.41, .168, 12, 40), new THREE.MeshBasicMaterial({ color: 0x4fd8ff, wireframe: true, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false }));
  tWire.rotation.x = Math.PI / 2; tank.add(tWire);
  const tFill = new THREE.Mesh(new THREE.TorusGeometry(.40, .105, 16, 56), new THREE.MeshBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }));
  tFill.rotation.x = Math.PI / 2; tank.add(tFill);
  const valve = new THREE.Group(); valve.position.set(.40, .17, 0); tank.add(valve);
  valve.add(new THREE.Mesh(new THREE.CylinderGeometry(.055, .065, .13, 20), new THREE.MeshStandardMaterial({ color: 0x8fa6b4, metalness: 1, roughness: .25 })));
  const vg = glow(.22, .9); vg.position.y = .1; valve.add(vg);

  /* газовая магистраль */
  const lineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.22, .67, 0), new THREE.Vector3(-1.05, .44, .26), new THREE.Vector3(-.3, .27, .31),
    new THREE.Vector3(.8, .27, .31), new THREE.Vector3(1.3, .42, .28), new THREE.Vector3(1.58, .60, .2)
  ]);
  car.add(new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 140, .014, 6), new THREE.MeshBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false })));
  const PN = mobile ? 90 : 160, pp = new Float32Array(PN * 3), poff = new Float32Array(PN);
  for (let i = 0; i < PN; i++) poff[i] = Math.random();
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: glowTex, color: 0xbff3ff, size: .16, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  pts.frustumCulled = false; car.add(pts);

  /* редуктор */
  const red = new THREE.Group(); red.position.set(1.5, .56, .22); car.add(red);
  red.add(new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, .2, 24), new THREE.MeshStandardMaterial({ color: 0x24394a, metalness: .9, roughness: .3, emissive: 0x08405a, emissiveIntensity: .8 })));
  const rr = new THREE.Mesh(new THREE.TorusGeometry(.09, .012, 8, 32), new THREE.MeshBasicMaterial({ color: 0x4fd8ff })); rr.rotation.x = Math.PI / 2; rr.position.y = .06; red.add(rr);

  /* двигатель */
  const eng = new THREE.Group(); eng.position.set(1.72, .70, 0); car.add(eng);
  const blockG = new THREE.BoxGeometry(.64, .40, .58);
  eng.add(new THREE.Mesh(blockG, new THREE.MeshStandardMaterial({ color: 0x131d27, metalness: .7, roughness: .45 })));
  eng.add(new THREE.LineSegments(new THREE.EdgesGeometry(blockG), new THREE.LineBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .55 })));
  const manG = new THREE.BoxGeometry(.5, .07, .5); const man = new THREE.Mesh(manG, new THREE.MeshStandardMaterial({ color: 0x1b2a38, metalness: .8, roughness: .35 }));
  man.position.y = .235; eng.add(man);
  const injs = [];
  for (let i = 0; i < 4; i++) {
    const z = -.18 + i * .12;
    const n = new THREE.Mesh(new THREE.CylinderGeometry(.018, .026, .11, 10), new THREE.MeshStandardMaterial({ color: 0x9fb4c2, metalness: 1, roughness: .2 }));
    n.position.set(-.05, .33, z); eng.add(n);
    const fl = glow(.2, 0); fl.position.set(-.05, .27, z); eng.add(fl); injs.push(fl);
  }
  const engGlow = glow(1.6, .22); engGlow.position.y = .1; eng.add(engGlow);

  /* блок управления в салоне */
  const ecu = new THREE.Group(); ecu.position.set(.55, .95, -.34); car.add(ecu);
  ecu.add(new THREE.Mesh(new THREE.BoxGeometry(.24, .05, .15), new THREE.MeshStandardMaterial({ color: 0x142230, metalness: .8, roughness: .4, emissive: 0x06303f, emissiveIntensity: .6 })));
  const led = glow(.14, 1); led.position.set(.08, .05, .05); ecu.add(led);
  const wire = new THREE.CatmullRomCurve3([new THREE.Vector3(.55, .95, -.34), new THREE.Vector3(.95, 1.0, -.2), new THREE.Vector3(1.4, .95, -.12), new THREE.Vector3(1.67, .93, -.05)]);
  const wg = new THREE.BufferGeometry().setFromPoints(wire.getPoints(40));
  car.add(new THREE.Line(wg, new THREE.LineBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .45 })));

  car.position.y = 0;

  /* якоря подписей */
  const anchors = {
    tank: new THREE.Vector3(-1.62, .72, .36), valve: new THREE.Vector3(-1.22, .78, 0),
    line: new THREE.Vector3(-.1, .27, .32), reducer: new THREE.Vector3(1.5, .70, .26),
    inj: new THREE.Vector3(1.67, 1.06, .0), ecu: new THREE.Vector3(.55, 1.02, -.34)
  };
  const tagEls = {}; document.querySelectorAll('.tag').forEach(t => tagEls[t.dataset.a] = t);
  const stageTags = { hero: [], how: mobile ? [] : ['tank', 'valve', 'line', 'reducer', 'inj', 'ecu'], tank: mobile ? ['tank'] : ['tank', 'valve', 'line'], engine: mobile ? ['inj'] : ['reducer', 'inj', 'ecu'], dim: [] };

  /* камеры по этапам: [позиция], [цель], сдвиг кадра по x/y в долях экрана */
  const K = mobile ? {
    hero: { p: [9.6, 3.2, 9.4], t: [0, .45, 0], ox: 0, oy: .36 },
    how: { p: [.4, 11, 3.6], t: [0, .2, 0], ox: 0, oy: .27 },
    tank: { p: [-6.0, 2.2, 5.0], t: [-1.4, .5, 0], ox: 0, oy: .2 },
    engine: { p: [6.2, 2.3, 5.2], t: [1.5, .65, 0], ox: 0, oy: .2 },
    dim: { p: [5.5, 2.2, 7], t: [0, .6, 0], ox: 0, oy: 0 }
  } : {
    hero: { p: [7.4, 2.2, 6.9], t: [0, .7, 0], ox: .22, oy: 0 },
    how: { p: [.8, 7.6, 3.9], t: [0, .2, 0], ox: .2, oy: 0 },
    tank: { p: [-5.0, 1.7, 4.4], t: [-1.5, .55, 0], ox: -.2, oy: 0 },
    engine: { p: [5.5, 1.9, 4.6], t: [1.6, .68, 0], ox: .2, oy: 0 },
    dim: { p: [6.6, 2.4, 6.8], t: [0, .6, 0], ox: 0, oy: 0 }
  };
  const cur = { p: new THREE.Vector3(...K.hero.p), t: new THREE.Vector3(...K.hero.t), ox: K.hero.ox, oy: K.hero.oy };
  let stage = 'hero';
  const pick = () => {
    const vh = innerHeight; let best = 'hero', bd = 1e9;
    document.querySelectorAll('[data-stage]').forEach(s => {
      if (s === document.body) return;
      const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const d = Math.abs((r.top + r.bottom) / 2 - vh * .5); if (d < bd) { bd = d; best = s.dataset.stage; }
    });
    return best;
  };
  const setStage = s => { stage = s; document.body.dataset.dim = s === 'dim' ? '1' : '0'; };
  addEventListener('scroll', () => setStage(pick()), { passive: true });

  const resize = () => {
    const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < .8 ? 46 : 32; camera.updateProjectionMatrix();
  };
  addEventListener('resize', resize); resize();

  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; }, { passive: true });

  const v3 = new THREE.Vector3();
  function frame(time, dt, snap) {
    const k = K[stage] || K.hero;
    const a = snap ? 1 : 1 - Math.exp(-dt * 2.4);
    cur.p.x += (k.p[0] - cur.p.x) * a; cur.p.y += (k.p[1] - cur.p.y) * a; cur.p.z += (k.p[2] - cur.p.z) * a;
    cur.t.x += (k.t[0] - cur.t.x) * a; cur.t.y += (k.t[1] - cur.t.y) * a; cur.t.z += (k.t[2] - cur.t.z) * a;
    cur.ox += (k.ox - cur.ox) * a; cur.oy += (k.oy - cur.oy) * a;
    mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05;
    const drift = reduce ? 0 : Math.sin(time * .17) * .1;
    const rel = v3.copy(cur.p).sub(cur.t);
    const ang = drift - mouse.sx * .35;
    const cs = Math.cos(ang), sn = Math.sin(ang);
    camera.position.set(cur.t.x + rel.x * cs - rel.z * sn, cur.t.y + rel.y + mouse.sy * -.5, cur.t.z + rel.x * sn + rel.z * cs);
    camera.lookAt(cur.t);
    camera.setViewOffset(innerWidth, innerHeight, -cur.ox * innerWidth, cur.oy * innerHeight, innerWidth, innerHeight);

    /* анимации */
    floor.material.uniforms.uT.value = time;
    wheels.forEach(w => w.userData.spin.rotation.z = -time * .6);
    tFill.material.opacity = .38 + Math.sin(time * 1.6) * .12;
    vg.material.opacity = .6 + Math.sin(time * 3) * .3;
    led.material.opacity = .5 + .5 * (Math.sin(time * 5) > 0 ? 1 : 0);
    injs.forEach((f, i) => { const p = Math.pow(Math.max(0, Math.sin(time * 6 - i * Math.PI / 2)), 8); f.material.opacity = p; f.scale.setScalar(.16 + p * .12); });
    engGlow.material.opacity = .16 + Math.sin(time * 1.3) * .05;
    for (let i = 0; i < PN; i++) {
      const u = (poff[i] + time * .09 * (.8 + (i % 5) * .08)) % 1; lineCurve.getPointAt(u, v3);
      pp[i * 3] = v3.x; pp[i * 3 + 1] = v3.y; pp[i * 3 + 2] = v3.z;
    }
    pg.attributes.position.needsUpdate = true;
    rimLines.opacity = .45 + Math.sin(time * 2) * .1;

    renderer.render(scene, camera);

    /* подписи */
    const show = stageTags[stage] || [];
    const w = innerWidth, h = innerHeight;
    for (const key2 in tagEls) {
      const el = tagEls[key2], on = show.includes(key2);
      if (!on) { el.classList.remove('on'); continue; }
      v3.copy(anchors[key2]).applyMatrix4(car.matrixWorld).project(camera);
      const x = (v3.x * .5 + .5) * w, y = (-v3.y * .5 + .5) * h;
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-4px,-50%)';
      el.classList.toggle('on', v3.z < 1 && x > 0 && x < w - 40 && y > 70 && y < h - 70);
    }
  }

  if (STILL) {
    setStage(K[STILL] ? STILL : 'hero'); car.updateMatrixWorld(true);
    window.__still = () => frame(T0, 1, true); frame(T0, 1, true); setTimeout(() => { frame(T0, 1, true); document.body.dataset.ready = '1'; }, 60);
  } else {
    setStage(pick());
    let last = performance.now(), running = true;
    document.addEventListener('visibilitychange', () => { running = !document.hidden; last = performance.now(); if (running) loop(last); });
    const loop = now => { if (!running) return; const dt = Math.min(.05, (now - last) / 1000); last = now; frame(now / 1000, dt, false); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}
