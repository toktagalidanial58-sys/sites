import * as THREE from './three.module.min.js';

const canvas = document.getElementById('scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 760px)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

/* --- value noise + fbm --- */
const P = new Uint8Array(512);
(function () { const p = []; for (let i = 0; i < 256; i++) p[i] = i; let s = 7;
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255]; })();
const fade = t => t * t * (3 - 2 * t);
function hash(x, y) { return P[(P[x & 255] + y) & 255] / 255; }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  const u = fade(xf), v = fade(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function ridge(x, y) {
  let s = 0, amp = 1, f = 1, norm = 0;
  for (let o = 0; o < 6; o++) {
    let n = 1 - Math.abs(vnoise(x * f, y * f) * 2 - 1);
    n = n * n;
    s += n * amp; norm += amp; amp *= 0.5; f *= 2.05;
  }
  return s / norm;
}

function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.6 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const fogCol = new THREE.Color('#1b2440');
  scene.fog = new THREE.FogExp2(fogCol, mobile ? 0.0042 : 0.0036);

  const camera = new THREE.PerspectiveCamera(mobile ? 62 : 48, 1, 0.1, 600);

  /* --- mountains --- */
  const W = 340, D = 190, SX = mobile ? 150 : 230, SZ = mobile ? 85 : 130;
  const geo = new THREE.PlaneGeometry(W, D, SX, SZ);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const rock = new THREE.Color('#2a3352'), rock2 = new THREE.Color('#3d4766'), snow = new THREE.Color('#eef2fb'), forest = new THREE.Color('#162033');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const back = THREE.MathUtils.clamp((-z + 20) / 110, 0, 1);            // further = higher
    const range = Math.pow(back, 1.35) * 62;
    let h = ridge(x * 0.012 + 3.1, z * 0.016 + 7.7) * range;
    h += vnoise(x * 0.06, z * 0.06) * 2.2;
    const valley = 1 - Math.exp(-Math.pow(x / 38, 2)) * 0.25 * back;     // soft gorge in the middle
    h *= valley;
    if (z > 40) h *= Math.max(0, 1 - (z - 40) / 45);                     // flat city plain in front
    pos.setY(i, h - 6);
    const snowLine = 24 + vnoise(x * 0.05, z * 0.05) * 9;
    if (h > snowLine) c.copy(snow).lerp(rock2, THREE.MathUtils.clamp(1 - (h - snowLine) / 7, 0, 0.55));
    else if (h > 8) c.copy(rock).lerp(rock2, vnoise(x * 0.2, z * 0.2));
    else c.copy(forest).lerp(rock, h / 8);
    cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, flatShading: true });
  const mountains = new THREE.Mesh(geo, mat);
  scene.add(mountains);

  /* --- light: moon + warm city glow --- */
  scene.add(new THREE.HemisphereLight('#a9bcff', '#2a2030', 0.9));
  const moon = new THREE.DirectionalLight('#e6ecff', 3.2); moon.position.set(70, 60, -10); scene.add(moon);
  const warm = new THREE.PointLight('#ffb067', 900, 160, 1.6); warm.position.set(0, 6, 70); scene.add(warm);

  /* moon disc */
  const moonTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(255,250,235,1)'); gr.addColorStop(.28, 'rgba(255,244,220,.95)'); gr.addColorStop(.34, 'rgba(255,236,200,.25)'); gr.addColorStop(1, 'rgba(255,236,200,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); })();
  const moonSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, fog: false, depthWrite: false, transparent: true }));
  moonSpr.scale.set(26, 26, 1); moonSpr.position.set(mobile ? 52 : 95, mobile ? 150 : 92, -170); scene.add(moonSpr);

  /* --- city lights on the plain --- */
  const glowTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv); })();
  const N = mobile ? 900 : 1800;
  const cg = new THREE.BufferGeometry(); const cp = new Float32Array(N * 3), cc = new Float32Array(N * 3), ph = new Float32Array(N);
  const pal = ['#ffcf8a', '#ffb067', '#fff1cf', '#ffd9a0', '#9fd0ff'].map(h => new THREE.Color(h));
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - .5) * 300, z = 48 + Math.random() * 46;
    if (Math.random() < .55 && Math.abs(((x * 0.08) % 2)) < .35) { /* street lines */ }
    cp[i * 3] = x; cp[i * 3 + 1] = -5.4 + Math.random() * .6; cp[i * 3 + 2] = z;
    const k = pal[(Math.random() * pal.length) | 0]; cc[i * 3] = k.r; cc[i * 3 + 1] = k.g; cc[i * 3 + 2] = k.b; ph[i] = Math.random() * 6.28;
  }
  cg.setAttribute('position', new THREE.BufferAttribute(cp, 3)); cg.setAttribute('color', new THREE.BufferAttribute(cc, 3));
  const city = new THREE.Points(cg, new THREE.PointsMaterial({ size: 0.9, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, opacity: .95 }));
  scene.add(city);

  /* --- stars --- */
  const SN = 700, sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) { const a = Math.random() * Math.PI, r = 240; sp[i * 3] = Math.cos(a) * r * 1.6; sp[i * 3 + 1] = 40 + Math.random() * 140; sp[i * 3 + 2] = -200 - Math.random() * 60; }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.9, color: '#cfd9ff', map: glowTex, transparent: true, depthWrite: false, fog: false, opacity: .8 }));
  scene.add(stars);

  /* --- snowfall --- */
  const FN = mobile ? 500 : 1100, fg = new THREE.BufferGeometry(), fp = new Float32Array(FN * 3), fv = new Float32Array(FN);
  for (let i = 0; i < FN; i++) { fp[i * 3] = (Math.random() - .5) * 120; fp[i * 3 + 1] = Math.random() * 60 - 5; fp[i * 3 + 2] = 20 + Math.random() * 80; fv[i] = .6 + Math.random() * 1.4; }
  fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  const snowPts = new THREE.Points(fg, new THREE.PointsMaterial({ size: .45, color: '#ffffff', map: glowTex, transparent: true, depthWrite: false, opacity: .85 }));
  scene.add(snowPts);

  /* --- sizing --- */
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  /* --- interaction --- */
  let mx = 0, my = 0, tx = 0, ty = 0, scrollK = 0;
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = THREE.MathUtils.clamp(e.gamma / 30, -1, 1); ty = THREE.MathUtils.clamp((e.beta - 45) / 40, -1, 1); }, { passive: true });
  addEventListener('scroll', () => { scrollK = Math.min(1, scrollY / innerHeight); }, { passive: true });

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);

  const clock = new THREE.Clock(); let intro = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    intro = Math.min(1, intro + dt * .35); const e = 1 - Math.pow(1 - intro, 3);
    mx += (tx - mx) * .04; my += (ty - my) * .04;
    const drift = reduced ? 0 : Math.sin(t * .07) * 6;
    camera.position.set(drift + mx * 6, 10 + (1 - e) * 22 + scrollK * 10 - my * 2, 112 - (1 - e) * 10 - scrollK * 18);
    camera.lookAt(mx * 4, (mobile ? 25 : 27) + scrollK * 4 - my * 2, -30);
    if (!reduced) {
      for (let i = 0; i < FN; i++) {
        let y = fp[i * 3 + 1] - fv[i] * dt * 3.2; let x = fp[i * 3] + Math.sin(t * .6 + i) * dt * .8;
        if (y < -6) { y = 55; x = (Math.random() - .5) * 120; }
        fp[i * 3 + 1] = y; fp[i * 3] = x;
      }
      fg.attributes.position.needsUpdate = true;
      city.material.opacity = .85 + Math.sin(t * 1.3) * .08;
      stars.rotation.z = Math.sin(t * .02) * .01;
    }
    renderer.render(scene, camera);
  }
  frame();
  document.documentElement.classList.add('has3d');
}

if (canvas && webglOK()) { try { init(); } catch (e) { document.documentElement.classList.add('no3d'); } }
else document.documentElement.classList.add('no3d');
