// 3D-витрина магазина: карусель украшений на подиумах, переключение серебро/золото
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as J from './jewel.js';

const isMobile = matchMedia('(max-width: 820px)').matches;
const DPR = Math.min(devicePixelRatio || 1, isMobile ? 1.6 : 2);
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// приводим украшение к единому размеру и ставим на подиум
function fit(obj, size) {
  const holder = new THREE.Group();
  holder.add(obj);
  const box = new THREE.Box3().setFromObject(obj);
  const s = new THREE.Vector3(); box.getSize(s);
  const k = size / Math.max(s.x, s.y, s.z);
  obj.scale.multiplyScalar(k);
  const box2 = new THREE.Box3().setFromObject(obj);
  const c = new THREE.Vector3(); box2.getCenter(c);
  obj.position.sub(c);
  return holder;
}

function beamMat(color) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(color) }, k: { value: 1 }, t: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; uniform vec3 c; uniform float k; uniform float t;
      void main(){ float x=1.-abs(v.x-.5)*2.; float a=pow(x,3.)*smoothstep(0.,.9,v.y)*(1.-smoothstep(.75,1.,v.y));
      a*=.75+.25*sin(t*.7+v.y*6.); gl_FragColor=vec4(c*a*.16*k,1.); }`,
  });
}

export const PIECES = [
  { key: 'rings', make: (m) => { const o = J.solitaire({ metal: m, R: 0.34, text: '' }); o.root.rotation.set(-0.25, 0.5, 0); return o; }, size: 1.55, spin: true },
  { key: 'earrings', make: (m) => { const o = J.hoops({ metal: m }); return o; }, size: 1.75, spin: true },
  { key: 'pendants', make: (m) => { const o = J.pendant({ metal: m, stone: 'emerald' }); return o; }, size: 1.9, spin: false },
  { key: 'bracelets', make: (m) => { const o = J.bracelet({ metal: m }); o.root.rotation.set(0.55, 0, 0.12); return o; }, size: 1.85, spin: true },
  { key: 'wedding', make: (m) => { const o = J.weddingPair({ metal: m }); return o; }, size: 1.9, spin: true },
];

export function initShowcase({ canvas, metal = 'yellow', onReady }) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(DPR);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
  r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050506);
  scene.fog = new THREE.Fog(0x050506, 9, 22);
  J.studio(r, scene);
  const cam = new THREE.PerspectiveCamera(isMobile ? 40 : 30, 1, 0.1, 60);

  const N = PIECES.length, RC = 3.1;
  const wheel = new THREE.Group(); scene.add(wheel);
  const metals = [];
  const pedMat = new THREE.MeshPhysicalMaterial({ color: 0x0c0b0a, roughness: 0.22, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 });
  const rimMat = J.metalMat(metal);
  metals.push(rimMat);
  const items = PIECES.map((P, i) => {
    const a = (i / N) * Math.PI * 2;
    const slot = new THREE.Group();
    slot.position.set(Math.sin(a) * RC, 0, Math.cos(a) * RC);
    slot.rotation.y = a;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.86, 0.32, 96), pedMat);
    ped.position.y = -1.32;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.785, 0.018, 12, 128), rimMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = -1.155;
    const o = P.make(metal);
    o.root.traverse((m) => { if (m.material && m.material.userData && m.material.userData.isMetal && !metals.includes(m.material)) metals.push(m.material); });
    const piece = fit(o.root, P.size);
    const lift = new THREE.Group(); lift.add(piece); lift.position.y = 0.05;
    // световой столб сверху на подиум
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 5.2), beamMat(0xffe2b0));
    beam.position.set(0, 1.2, -0.2);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.75, 64), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = -1.158;
    slot.add(ped, rim, lift, beam, pool);
    wheel.add(slot);
    const sps = []; o.root.traverse((m) => { if (m.userData && m.userData.tick && m.isGroup) sps.push(m); });
    return { slot, lift, piece, beam, pool, sps, spin: P.spin, a, rot: Math.random() * 6 };
  });

  // пол-зеркало: тёмный глянец
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 96), new THREE.MeshPhysicalMaterial({ color: 0x060606, roughness: 0.35, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.2 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.48; scene.add(floor);

  // пыль
  const dust = J.dust(isMobile ? 220 : 480, 16); scene.add(dust);

  let W = 1, H = 1, comp, bloom;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    if (comp) { comp.setSize(W, H); return; }
    comp = new EffectComposer(r); comp.addPass(new RenderPass(scene, cam));
    bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.32, 0.45, 0.9); comp.addPass(bloom); comp.addPass(new OutputPass());
  }
  resize(); addEventListener('resize', resize);

  // переключение металла
  let mFrom = new THREE.Color(J.METALS[metal].color), mTo = mFrom.clone(), mK = 1, rFrom = J.METALS[metal].rough, rTo = rFrom;
  function setMetal(key) {
    mFrom = metals[0].color.clone(); mTo = new THREE.Color(J.METALS[key].color);
    rFrom = metals[0].roughness; rTo = J.METALS[key].rough; mK = 0; flash = 1;
  }

  let progress = 0, mx = 0, my = 0, tmx = 0, tmy = 0, visible = true, intro = 0, flash = 0, first = true;
  addEventListener('pointermove', (e) => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  let last = performance.now(), T = 0;
  let wheelAng = 0;

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) { last = performance.now(); return; }
    const now = performance.now(); const dt = Math.min((now - last) / 1000, 0.05); last = now; T += dt;
    intro = Math.min(1, intro + dt / 3.2);
    const ie = 1 - Math.pow(1 - intro, 4);
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;

    // колесо: по скроллу подаём следующее украшение вперёд
    const pos = progress * (N - 1);
    const target = -pos * (Math.PI * 2 / N) + (1 - ie) * 2.4;
    wheelAng += (target - wheelAng) * Math.min(1, dt * 5);
    wheel.rotation.y = wheelAng;

    items.forEach((it, i) => {
      const d = Math.abs(pos - i);
      const act = clamp(1 - d);           // 1 = украшение впереди
      const drop = clamp(ie * 1.6 - i * 0.12);
      it.lift.position.y = lerp(3.2, 0.05, ease(drop)) + Math.sin(T * 1.1 + i) * 0.05;
      it.rot += dt * (it.spin ? lerp(0.18, 0.55, act) : 0.12);
      it.piece.rotation.y = it.spin ? it.rot : Math.sin(it.rot) * 0.5;
      const sc = lerp(0.72, 1.06, ease(act)); it.lift.scale.setScalar(sc);
      it.beam.material.uniforms.k.value = lerp(0.15, 1.3, act) * ie;
      it.beam.material.uniforms.t.value = T + i;
      it.pool.material.opacity = 0.18 * act * ie;
      it.sps.forEach((s) => s.userData.tick(T + i, (0.4 + act) * ie));
    });

    if (mK < 1) {
      mK = Math.min(1, mK + dt / 0.9); const e = ease(mK);
      metals.forEach((m) => { m.color.copy(mFrom).lerp(mTo, e); m.roughness = lerp(rFrom, rTo, e); });
    }
    flash = Math.max(0, flash - dt * 1.4);
    if (bloom) bloom.strength = 0.32 + flash * 0.9;

    const cz = isMobile ? RC + 7.6 : RC + 8.6;
    cam.position.set(mx * 0.6 + (isMobile ? 0 : -0.2), (isMobile ? 1.0 : 0.85) - my * 0.3, cz + (1 - ie) * 6);
    cam.lookAt(isMobile ? 0 : -1.0, isMobile ? -1.75 : -0.35, RC - 0.4);
    dust.userData.tick(T);
    comp.render();
    if (first) { first = false; onReady && onReady(); }
  }
  frame();
  return {
    set progress(v) { progress = clamp(v); },
    setMetal,
    count: N,
  };
}
