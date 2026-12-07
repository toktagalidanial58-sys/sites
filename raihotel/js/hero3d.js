import * as THREE from 'three';
import { RoomEnvironment } from 'rai-roomenv';
import { SVGLoader } from 'rai-svgloader';
import { GLYPHS } from 'rai-glyphs';

const canvas = document.getElementById('medal');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 13.5);

  /* ---------- materials ---------- */
  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xe3b866, metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 1.25
  });
  const goldBrushed = new THREE.MeshPhysicalMaterial({
    color: 0xd6a956, metalness: 1, roughness: 0.34, envMapIntensity: 1.1
  });
  const pearl = new THREE.MeshPhysicalMaterial({
    color: 0xf1e4cf, metalness: 0.55, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08,
    sheen: 0.4, sheenColor: new THREE.Color(0xffe9c4), envMapIntensity: 1.1
  });
  const velvet = new THREE.MeshStandardMaterial({
    color: 0x420112, roughness: 1, metalness: 0, envMapIntensity: 0.1, emissive: 0x0e0105, bumpScale: 0.5
  });

  const nc = document.createElement('canvas'); nc.width = nc.height = 256;
  const nx = nc.getContext('2d'); const id = nx.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const v = 110 + Math.random() * 60; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nx.putImageData(id, 0, 0);
  const ntex = new THREE.CanvasTexture(nc); ntex.wrapS = ntex.wrapT = THREE.RepeatWrapping; ntex.repeat.set(6, 6);
  velvet.bumpMap = ntex; velvet.roughnessMap = ntex;

  const medal = new THREE.Group();
  scene.add(medal);

  /* ---------- velvet disc ---------- */
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 1.86, 0.12, 128, 1), velvet);
  disc.rotation.x = Math.PI / 2;
  disc.position.z = -0.08;
  medal.add(disc);

  /* ---------- rings (lathe profile = real bevelled ring) ---------- */
  function ringProfile(rIn, rOut, h, b) {
    const p = [];
    p.push(new THREE.Vector2(rIn, -h / 2));
    p.push(new THREE.Vector2(rOut - b, -h / 2));
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * Math.PI; p.push(new THREE.Vector2(rOut - b + Math.cos(a) * b, Math.sin(a) * (h / 2))); }
    p.push(new THREE.Vector2(rIn, h / 2));
    p.push(new THREE.Vector2(rIn, -h / 2));
    return p;
  }
  const outer = new THREE.Mesh(new THREE.LatheGeometry(ringProfile(1.86, 2.06, 0.34, 0.12), 160), gold);
  outer.rotation.x = Math.PI / 2; medal.add(outer);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.022, 20, 220), goldBrushed);
  inner.position.z = 0.02; medal.add(inner);

  /* ---------- monogram RH ---------- */
  const loader = new SVGLoader();
  const extrude = { depth: 70, bevelEnabled: true, bevelThickness: 16, bevelSize: 9, bevelSegments: 5, curveSegments: 18 };
  const mono = new THREE.Group();
  let x = 0; const gap = 30;
  ['R', 'H'].forEach((ch) => {
    const data = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${GLYPHS[ch].d}"/></svg>`);
    const shapes = [];
    data.paths.forEach((p) => SVGLoader.createShapes(p).forEach((s) => shapes.push(s)));
    const geo = new THREE.ExtrudeGeometry(shapes, extrude);
    geo.translate(x, 0, 0);
    mono.add(new THREE.Mesh(geo, pearl));
    x += GLYPHS[ch].adv + gap;
  });
  const box = new THREE.Box3().setFromObject(mono);
  const w = box.max.x - box.min.x, h = box.max.y - box.min.y;
  mono.children.forEach((m) => m.geometry.translate(-box.min.x - w / 2, -box.min.y - h / 2, 0));
  const s = 1.62 / w;
  mono.scale.set(s, s, s);
  mono.position.set(0, -0.12, 0.02);
  medal.add(mono);

  /* gold underline + roof chevron */
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.42, 0); roofShape.lineTo(0, 0.3); roofShape.lineTo(0.42, 0);
  roofShape.lineTo(0.36, 0); roofShape.lineTo(0, 0.24); roofShape.lineTo(-0.36, 0); roofShape.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 3 }), gold);
  roof.position.set(0, 0.62, 0.02); medal.add(roof);
  const bar = (xx) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.018, 0.03), goldBrushed); m.position.set(xx, -0.92, 0.04); medal.add(m); };
  bar(-0.62); bar(0.62);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 24, 16), gold); dot.position.set(0, -0.92, 0.05); medal.add(dot);

  /* ---------- lights: moving key light makes the gold "breathe" ---------- */
  const key = new THREE.SpotLight(0xfff0e4, 55, 30, 0.5, 0.6, 1.4);
  key.position.set(4, 4, 7); scene.add(key); key.target = medal;
  const rim = new THREE.PointLight(0xff9a7a, 14, 20, 1.6); rim.position.set(-5, -2, 2); scene.add(rim);
  scene.add(new THREE.AmbientLight(0x2a0a10, 0.6));

  /* ---------- soft snow ---------- */
  const N = 260;
  const pos = new Float32Array(N * 3), spd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = (Math.random() - 0.5) * 10; pos[i * 3 + 2] = -6 + Math.random() * 10;
    spd[i] = 0.15 + Math.random() * 0.35;
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dotC = document.createElement('canvas'); dotC.width = dotC.height = 64;
  const dx = dotC.getContext('2d'); const gr = dx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,244,225,1)'); gr.addColorStop(0.35, 'rgba(255,236,205,.55)'); gr.addColorStop(1, 'rgba(255,230,200,0)');
  dx.fillStyle = gr; dx.fillRect(0, 0, 64, 64);
  const snow = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.07, map: new THREE.CanvasTexture(dotC), transparent: true, depthWrite: false, opacity: 0.75, blending: THREE.AdditiveBlending }));
  scene.add(snow);

  /* ---------- sizing ---------- */
  let mobile = false;
  function resize() {
    const r = canvas.getBoundingClientRect();
    const W = Math.max(1, r.width), H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    mobile = W < 820;
    camera.position.z = mobile ? 12.5 : 13.5;
  }
  resize(); addEventListener('resize', resize);

  /* ---------- input ---------- */
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 30)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  }, { passive: true });

  let visible = true;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(canvas);

  const clock = new THREE.Clock();
  let intro = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    intro = Math.min(1, intro + dt * 0.55);
    const e = 1 - Math.pow(1 - intro, 3);
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    const sc = Math.min(1, scrollY / (innerHeight * 0.9));
    const swing = reduced ? -0.18 : -0.18 + Math.sin(t * 0.45) * 0.26;
    medal.rotation.y = (1 - e) * -2.6 + swing + mx * 0.35 + sc * 1.1;
    medal.rotation.x = -my * 0.22 + (reduced ? 0 : Math.sin(t * 0.33) * 0.05);
    medal.position.y = (reduced ? 0 : Math.sin(t * 0.8) * 0.06) + sc * 1.2;
    medal.position.z = (1 - e) * -3 - sc * 2;
    key.position.x = Math.sin(t * 0.5) * 5; key.position.y = 3 + Math.cos(t * 0.4) * 2;
    if (!reduced) {
      for (let i = 0; i < N; i++) {
        let y = pos[i * 3 + 1] - spd[i] * dt; if (y < -5) y = 5;
        pos[i * 3 + 1] = y; pos[i * 3] += Math.sin(t * 0.7 + i) * dt * 0.05;
      }
      sg.attributes.position.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }
  frame();
  document.documentElement.classList.add('has3d');
}

if (canvas && webglOK()) { try { init(); } catch (e) { console.warn(e); document.documentElement.classList.add('no3d'); } }
else document.documentElement.classList.add('no3d');
