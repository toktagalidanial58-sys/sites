import * as THREE from './three.module.min.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';
import { RoomEnvironment } from './RoomEnvironment.js';

const canvas = document.getElementById('scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const O = window.ORNEK;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

if (canvas && O && webglOK()) { try { init(); } catch (e) { document.documentElement.classList.add('no3d'); } }
else document.documentElement.classList.add('no3d');

function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  scene.fog = new THREE.Fog(0x121212, 11, 20);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  /* ---------- свет: тёплый вечер ---------- */
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x2a2622, 0.45));
  const sun = new THREE.DirectionalLight(0xffd6a0, 2.6);
  sun.position.set(-5.5, 7.5, 4.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 6; sc.bottom = -6; sc.near = 1; sc.far = 25;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9db4ff, 0.55);
  rim.position.set(5, 3, -6); scene.add(rim);

  /* ---------- текстуры: зерно бетона и гравий ---------- */
  function noiseTex(size, lo, hi, dots) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d'); const img = x.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = lo + Math.random() * (hi - lo);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    if (dots) for (let i = 0; i < dots; i++) {
      x.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${.08 + Math.random() * .12})`;
      const r = .6 + Math.random() * 1.6; x.beginPath(); x.arc(Math.random() * size, Math.random() * size, r, 0, 7); x.fill();
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const grain = noiseTex(256, 214, 255, 900);
  const bump = noiseTex(256, 0, 255, 0); bump.colorSpace = THREE.NoColorSpace;

  const stoneMat = new THREE.MeshStandardMaterial({ map: grain, bumpMap: bump, bumpScale: 0.6, roughness: 0.88, metalness: 0 });

  /* ---------- земля ---------- */
  const groundTex = noiseTex(512, 20, 46, 4000); groundTex.repeat.set(10, 10);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60),
    new THREE.MeshStandardMaterial({ map: groundTex, color: 0x5a5450, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.065; ground.receiveShadow = true;
  scene.add(ground);

  /* ---------- брусчатка ---------- */
  const UNIT = 0.2, GAP = 0.016, H = 0.12, HX = 3.3, HY = 2.15;
  const geoBrick = new RoundedBoxGeometry(UNIT * 2 - GAP, H, UNIT - GAP, 2, 0.022);
  const geoSquare = new RoundedBoxGeometry(UNIT * 1.5 - GAP, H, UNIT * 1.5 - GAP, 2, 0.026);
  const MAX = 700;
  const mBrick = new THREE.InstancedMesh(geoBrick, stoneMat, MAX);
  const mSquare = new THREE.InstancedMesh(geoSquare, stoneMat, MAX);
  for (const m of [mBrick, mSquare]) {
    m.castShadow = m.receiveShadow = true; m.count = 0;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    scene.add(m);
  }

  /* бордюр */
  const kerbMat = new THREE.MeshStandardMaterial({ map: grain, bumpMap: bump, bumpScale: .5, color: 0x3a3a3c, roughness: .9 });
  const kerb = new THREE.Group();
  const kw = 0.3, kh = 0.2;
  [[HX * 2 + kw * 2, 0, HY + kw / 2], [HX * 2 + kw * 2, 0, -HY - kw / 2]].forEach(([len, x, z]) => {
    const k = new THREE.Mesh(new RoundedBoxGeometry(len, kh, kw, 2, .03), kerbMat); k.position.set(x, kh / 2 - .07, z);
    k.castShadow = k.receiveShadow = true; kerb.add(k);
  });
  [[HX + kw / 2], [-HX - kw / 2]].forEach(([x]) => {
    const k = new THREE.Mesh(new RoundedBoxGeometry(kw, kh, HY * 2, 2, .03), kerbMat); k.position.set(x, kh / 2 - .07, 0);
    k.castShadow = k.receiveShadow = true; kerb.add(k);
  });
  scene.add(kerb);

  let tiles = [];          // текущие плитки
  let leaving = [];        // уходящие плитки
  let clock0 = performance.now() / 1000;
  const dummy = new THREE.Object3D(), col = new THREE.Color();

  function build(patternKey, colorKey, first) {
    const lay = O.layout(patternKey, UNIT, HX, HY, true);
    const pal = O.COLORS[colorKey].c, r = O.rng(42);
    const now = performance.now() / 1000;
    const outLen = tiles.length ? 0.55 : 0;
    leaving = tiles.map(t => ({ ...t, out0: now + Math.hypot(t.x, t.z) * 0.06 }));
    tiles = lay.map(b => {
      const vertical = b.h > b.w + 1e-6;
      const isSq = Math.abs(b.w - b.h) < 1e-6;
      const d = first ? (b.x + HX) * 0.16 + (b.y + HY) * 0.08 : Math.hypot(b.x, b.y) * 0.14;
      return {
        x: b.x, z: b.y, sq: isSq,
        rot: -(b.rot + (vertical ? Math.PI / 2 : 0)),
        c: pal[Math.floor(r() * pal.length)],
        tint: 0.92 + r() * 0.12,
        lift: 0.004 * (r() - .5),
        t0: now + outLen + d + r() * 0.18,
        h0: 1.4 + r() * 1.2, spin: (r() - .5) * 1.4
      };
    });
    animating = true;
  }

  function ease(t) { // мягкая посадка с лёгким отскоком
    t = Math.min(Math.max(t, 0), 1);
    const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  let animating = false;
  function updateInstances(now) {
    let nb = 0, ns = 0, busy = false;
    const put = (t, y, s, extraRot) => {
      dummy.position.set(t.x, H / 2 - 0.06 + y + t.lift, t.z);
      dummy.rotation.set(0, t.rot + extraRot, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      col.set(t.c).multiplyScalar(t.tint);
      if (t.sq) { mSquare.setMatrixAt(ns, dummy.matrix); mSquare.setColorAt(ns, col); ns++; }
      else { mBrick.setMatrixAt(nb, dummy.matrix); mBrick.setColorAt(nb, col); nb++; }
    };
    for (const t of leaving) {
      const k = (now - t.out0) / 0.35;
      if (k >= 1) continue;
      busy = true;
      const e = Math.max(k, 0);
      put(t, -0.25 * e * e, 1 - e * .98, 0);
    }
    for (const t of tiles) {
      if (reduced) { put(t, 0, 1, 0); continue; }
      const k = (now - t.t0) / 0.75;
      if (k <= 0) { busy = true; continue; }
      if (k >= 1) { put(t, 0, 1, 0); continue; }
      busy = true;
      const e = ease(k);
      put(t, (1 - e) * t.h0, Math.min(1, 0.4 + k * 1.4), (1 - e) * t.spin);
    }
    mBrick.count = nb; mSquare.count = ns;
    mBrick.instanceMatrix.needsUpdate = mSquare.instanceMatrix.needsUpdate = true;
    if (mBrick.instanceColor) mBrick.instanceColor.needsUpdate = true;
    if (mSquare.instanceColor) mSquare.instanceColor.needsUpdate = true;
    if (!busy) { leaving = []; animating = false; }
  }

  /* ---------- камера ---------- */
  let mx = 0, my = 0, tmx = 0, tmy = 0, scrollK = 0;
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });
  addEventListener('scroll', () => { scrollK = Math.min(1, scrollY / (innerHeight * 0.9)); }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas); resize();

  function placeCamera(t) {
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    const narrow = camera.aspect < 1;
    const radius = (narrow ? 14.5 : 11.6) - scrollK * 1.2;
    const az = (reduced ? 0 : Math.sin(t * 0.12) * 0.14) + mx * 0.5 - 0.35;
    const pol = (narrow ? 0.62 : 0.86) - my * 0.18 - scrollK * 0.25;
    camera.position.set(Math.sin(az) * Math.sin(pol) * radius, Math.cos(pol) * radius, Math.cos(az) * Math.sin(pol) * radius);
    if (narrow) camera.lookAt(0, -0.3, 0.55); else camera.lookAt(-2.3 * Math.min(1, camera.aspect / 1.6), -0.2, 0);
  }

  /* ---------- цикл ---------- */
  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }).observe(canvas);
  let raf = 0;
  function loop() {
    cancelAnimationFrame(raf);
    const step = () => {
      if (!visible) return;
      const now = performance.now() / 1000;
      if (animating) updateInstances(now);
      placeCamera(now - clock0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(step);
    };
    step();
  }

  let cur = { p: 'elka', c: 'pesok' };
  window.ORNEK3D = {
    set(p, c) {
      const changed = (p && p !== cur.p) || (c && c !== cur.c);
      cur = { p: p || cur.p, c: c || cur.c };
      if (changed) build(cur.p, cur.c, false);
    }
  };
  build(cur.p, cur.c, true);
  updateInstances(performance.now() / 1000);
  document.documentElement.classList.add('ready3d');
  loop();
}
