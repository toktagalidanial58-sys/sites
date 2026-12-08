import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { solitaire, studio, dust, METALS, STONES } from './jewel.js';

const isMobile = matchMedia('(max-width: 820px)').matches;
const DPR = Math.min(devicePixelRatio || 1, isMobile ? 1.75 : 2);
const mkClock = () => { let last = performance.now(); const c = { elapsedTime: 0, getDelta() { const n = performance.now(); const d = (n - last) / 1000; last = n; c.elapsedTime += d; return d; } }; return c; };
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  r.setPixelRatio(DPR);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;
  return r;
}

function makeComposer(r, scene, cam, w, h, strength) {
  const c = new EffectComposer(r);
  c.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), strength, 0.4, 0.92);
  c.addPass(bloom); c.addPass(new OutputPass());
  return c;
}

/* ================= HERO ================= */
export function initHero({ canvas, name, onReady }) {
  const r = makeRenderer(canvas);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x060504);
  studio(r, scene);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const ring = solitaire({ metal: 'yellow', stone: 'diamond', R: 0.33, text: name });
  const holder = new THREE.Group(); holder.add(ring.root); scene.add(holder);
  const pts = dust(isMobile ? 260 : 520); scene.add(pts);

  // зеркальный пол-отражение: мягкое свечение под кольцом
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { k: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 v; uniform float k; void main(){ float d=length(v-.5)*2.; float a=smoothstep(1.,0.,d); gl_FragColor=vec4(vec3(1.,.72,.35)*a*a*a*.07*k, 1.); }',
  }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = -1.55; scene.add(glow);

  let W = 1, H = 1, composer;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    if (composer) composer.setSize(W, H); else composer = makeComposer(r, scene, cam, W, H, 0.28);
  }
  resize(); addEventListener('resize', resize);

  let progress = 0, mx = 0, my = 0, tmx = 0, tmy = 0, visible = true, intro = 0;
  addEventListener('pointermove', (e) => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; });
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);

  const camPos = new THREE.Vector3(), look = new THREE.Vector3();
  const clock = mkClock();
  let spin = 0, first = true;

  // ключевые кадры камеры: [позиция камеры, точка взгляда, наклон кольца, смещение]
  const K = isMobile ? [
    [[0, 0.6, 13], [0, -1.0, 0], -0.3, [0, 0.6]],
    [[0, 2.15, 2.9], [0, 1.5, 0], -0.2, [0, 0.0]],
    [[0, 2.9, 2.2], [0, 0.15, -0.9], -1.35, [0, 0]],
  ] : [
    [[0, 0.5, 5.6], [-1.15, 0.38, 0], -0.3, [0, 0]],
    [[0.2, 2.0, 2.2], [0, 1.48, 0], -0.2, [0, 0]],
    [[0, 2.4, 1.6], [0, 0.2, -0.9], -1.35, [0, 0]],
  ];
  const v3 = (a) => new THREE.Vector3(...a);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    intro = Math.min(1, intro + dt / 2.6);
    const ie = 1 - Math.pow(1 - intro, 4);
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;

    const p = progress * 2; const i = Math.min(1, Math.floor(p)); const f = ease(clamp(p - i));
    const A = K[i], B = K[Math.min(2, i + 1)];
    camPos.copy(v3(A[0])).lerp(v3(B[0]), f); look.copy(v3(A[1])).lerp(v3(B[1]), f);
    const tilt = lerp(A[2], B[2], f);
    holder.position.y = lerp(A[3][1], B[3][1], f);

    // вступление: кольцо раскручивается и «въезжает» из темноты
    const spinSpeed = lerp(0.32, 0.08, ease(clamp(progress * 1.6))) + (1 - ie) * 4.5;
    spin += dt * spinSpeed;
    const endAng = progress > 0.55 ? lerp(0, 1, ease(clamp((progress - 0.55) / 0.35))) : 0;
    // на последнем кадре плавно доворачиваем к гравировке
    const target = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
    const ang = lerp(spin, target, endAng);
    if (endAng > 0.999) spin = target;
    ring.root.rotation.set(0, ang, 0);
    holder.rotation.set(tilt + my * 0.15, mx * 0.35, 0);
    holder.scale.setScalar(lerp(0.55, 1, ie));
    camPos.z += (1 - ie) * 3.5;

    cam.position.copy(camPos); cam.lookAt(look);
    glow.material.uniforms.k.value = ie * (1 - ease(clamp((progress - 0.5) * 2)));
    ring.sp.userData.tick(t, 1.2 * ie);
    pts.userData.tick(t);
    composer.render();
    if (first) { first = false; onReady && onReady(); }
  }
  frame();
  return {
    set progress(v) { progress = clamp(v); },
    setText: (s) => ring.eng.userData.set(s),
  };
}

/* ================= КОНСТРУКТОР ================= */
export function initBuilder({ canvas, name }) {
  const r = makeRenderer(canvas);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b0907);
  studio(r, scene);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.set(0, 0.9, 6.2); cam.lookAt(0, 0.45, 0);
  const ring = solitaire({ metal: 'yellow', stone: 'diamond', R: 0.3, text: name });
  const holder = new THREE.Group(); holder.add(ring.root); scene.add(holder);
  holder.position.y = 0.2;

  let composer;
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight;
    r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const fit = W / H < 0.9 ? 7.6 : 6.2; cam.position.z = fit;
    if (composer) composer.setSize(W, H); else composer = makeComposer(r, scene, cam, W, H, 0.22);
  }
  resize(); addEventListener('resize', resize);

  // вращение пальцем / мышкой с инерцией
  let rotY = 0.6, rotX = -0.3, vY = 0.25, vX = 0, drag = false, lx = 0, ly = 0, auto = true, goal = null;
  canvas.addEventListener('pointerdown', (e) => { drag = true; auto = false; goal = null; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    vY = dx * 0.012; vX = dy * 0.008; rotY += vY; rotX = clamp(rotX + vX, -1.3, 0.6);
  });
  const up = () => { drag = false; setTimeout(() => (auto = true), 2500); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  let visible = false; new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const clock = mkClock();
  let sizeCur = 0.3, sizeGoal = 0.3, pulse = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    if (goal) {
      rotY += (goal[0] - rotY) * 0.08; rotX += (goal[1] - rotX) * 0.08;
    } else if (!drag) {
      vY *= 0.95; vX *= 0.9; rotY += vY + (auto ? dt * 0.35 : 0);
      if (Math.abs(vX) < 0.001) rotX += (-0.3 - rotX) * 0.02;
    }
    sizeCur += (sizeGoal - sizeCur) * 0.12; ring.setSize(sizeCur);
    pulse *= 0.92; holder.scale.setScalar(1 + pulse * 0.06);
    holder.rotation.set(rotX, 0, 0); ring.root.rotation.y = rotY;
    ring.sp.userData.tick(t, 1.3);
    composer.render();
  }
  frame();
  return {
    metal(k) { ring.setMetal(k); pulse = 1; },
    stone(k) { ring.setStone(k); pulse = 1; },
    size(v) { sizeGoal = v; pulse = 1; },
    text(s) { ring.eng.userData.set(s); },
    showEngraving() {
      const base = Math.round(rotY / (Math.PI * 2)) * Math.PI * 2;
      goal = [base, -1.35]; auto = false;
      setTimeout(() => { goal = null; auto = true; }, 4200);
    },
  };
}

export { METALS, STONES };
