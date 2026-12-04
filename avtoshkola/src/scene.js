import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import gsap from 'gsap';

/* VECTOR — 3D-сцена.
   Тёмная студия → фары загораются → свет выхватывает машину из дыма.
   По скроллу камера облетает автомобиль, студия растворяется в ночной дороге,
   машина едет: колёса крутятся, подвеска работает, фонари проносятся мимо. */

const D = THREE.MathUtils.degToRad;
const lerp = THREE.MathUtils.lerp;
const clamp = THREE.MathUtils.clamp;
const smooth = t => t * t * (3 - 2 * t);
const TEST = /[?&]test/.test(location.search);

/* Ключевые кадры камеры по секциям (порядок = порядок секций data-scene).
   az — угол вокруг машины (0 = спереди), el — высота, dist — дистанция,
   sx — сдвиг кадра по горизонтали (машина уходит в свободную половину экрана),
   road — 0 студия / 1 ночная дорога, speed — скорость, beams — фары. */
const KEYS = [
  { az: 30,  el: 7,  dist: 10.6, ty: 0.55, sx: 0.16,   road: 0, speed: 0,    beams: 1,   fov: 27 }, // hero
  { az: 92,  el: 3,  dist: 10.5, ty: 0.6,  sx: 0.2,   road: 0, speed: 0,    beams: 1,   fov: 26 }, // about
  { az: 158, el: 11, dist: 11.5, ty: 0.7,  sx: -0.18, road: 1, speed: 1,    beams: 1,   fov: 30 }, // courses
  { az: 308, el: 2,  dist: 8.6,  ty: 0.5,  sx: -0.2,  road: 1, speed: 0.75, beams: 1,   fov: 30 }, // instructors
  { az: 385, el: 9,  dist: 10.4, ty: 0.55, sx: 0.2,   road: 0, speed: 0,    beams: 0.6, fov: 26 }, // fleet
  { az: 540, el: 8,  dist: 12.5, ty: 0.9,  sx: 0.0,   road: 1, speed: 1.25, beams: 1,   fov: 32 }, // process
  { az: 480, el: 26, dist: 14,   ty: 0.3,  sx: -0.18, road: 1, speed: 0.6,  beams: 1,   fov: 28 }, // reviews
  { az: 360, el: 6,  dist: 11.5, ty: 0.55, sx: 0.0,   road: 0, speed: 0,    beams: 1,   fov: 26 }, // pricing
  { az: 328, el: 4,  dist: 10,   ty: 0.55, sx: 0.2,   road: 0, speed: 0,    beams: 0.35, fov: 27 }, // contact
];

export function initScene({ canvas, onProgress, onReady, sections, reduce }) {
  const mobile = () => innerWidth < 860;
  const isMobile = mobile();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 1.75));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const BG = new THREE.Color(0x040506);
  const ROAD_BG = new THREE.Color(0x070a10);
  scene.background = BG.clone();
  scene.fog = new THREE.FogExp2(0x040506, 0.035);

  const camera = new THREE.PerspectiveCamera(27, innerWidth / innerHeight, 0.1, 400);

  /* ---------- окружение: чёрная студия со световыми полосами (отражения на кузове) ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x000000);
  const strip = (w, h, x, y, z, ry, rx, k0) => { const k = k0 * 1.35;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * 1.04), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); envScene.add(m);
  };
  strip(14, 1.4, 0, 9, 0, 0, Math.PI / 2, 6);       // верхний софтбокс-полоса
  strip(14, 0.5, 0, 8.5, 3.5, 0, Math.PI / 2, 4);
  strip(14, 0.5, 0, 8.5, -3.5, 0, Math.PI / 2, 4);
  strip(0.5, 5, -11, 3, 0, Math.PI / 2, 0, 2.2);    // боковые вертикальные
  strip(0.5, 5, 11, 3, 4, -Math.PI / 2, 0, 1.6);
  strip(10, 0.3, 0, 1.2, -12, 0, 0, 1.2);           // контровой низкий
  strip(30, 6, 0, -2, 0, 0, Math.PI / 2, 0.03);     // пол чуть отражает
  const envTex = pmrem.fromScene(envScene, 0.035).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0;

  /* ---------- утилиты для текстур ---------- */
  const canvasTex = (w, h, draw, srgb = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const radial = (stops) => canvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    stops.forEach(([o, c]) => gr.addColorStop(o, c));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const glowTex = radial([[0, 'rgba(255,255,255,1)'], [0.12, 'rgba(235,242,255,.85)'], [0.35, 'rgba(170,200,255,.18)'], [1, 'rgba(0,0,0,0)']]);
  const redGlowTex = radial([[0, 'rgba(255,90,70,1)'], [0.2, 'rgba(255,30,20,.55)'], [1, 'rgba(0,0,0,0)']]);
  const shadowTex = radial([[0, 'rgba(0,0,0,.92)'], [0.55, 'rgba(0,0,0,.55)'], [1, 'rgba(0,0,0,0)']]);
  const poolTex = radial([[0, 'rgba(255,214,160,.55)'], [0.5, 'rgba(255,190,120,.16)'], [1, 'rgba(0,0,0,0)']]);
  const smokeTex = canvasTex(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = w * (0.2 + Math.random() * 0.6), y = h * (0.2 + Math.random() * 0.6), r = 40 + Math.random() * 120;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(255,255,255,${0.05 + Math.random() * 0.06})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    const m = g.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w / 2);
    m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = m; g.fillRect(0, 0, w, h);
  });

  /* ---------- студия: пол с отражением, контактная тень, дым ---------- */
  const studio = new THREE.Group(); scene.add(studio);
  let reflector = null;
  if (!isMobile) {
    reflector = new Reflector(new THREE.CircleGeometry(40, 64), {
      textureWidth: Math.floor(innerWidth * 0.5), textureHeight: Math.floor(innerHeight * 0.5), color: 0x6a6f78,
    });
    reflector.rotation.x = -Math.PI / 2; reflector.position.y = -0.002;
    studio.add(reflector);
  }
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.6, metalness: 0.0, transparent: true, opacity: 1,
    map: radial([[0, '#16171a'], [0.35, '#0b0c0e'], [1, '#040506']]),
    alphaMap: radial([[0, reflector ? '#d8d8d8' : '#ffffff'], [0.3, reflector ? '#e4e4e4' : '#ffffff'], [0.7, '#ffffff'], [1, '#ffffff']]),
  });
  floorMat.alphaMap.colorSpace = THREE.NoColorSpace;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), floorMat);
  floor.rotation.x = -Math.PI / 2; studio.add(floor);
  // световое пятно сверху на полу
  const topPool = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(150,160,175,.35)'], [0.6, 'rgba(60,64,72,.12)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  topPool.rotation.x = -Math.PI / 2; topPool.position.y = 0.004; studio.add(topPool);

  const smoke = [];
  const smokeMat = () => new THREE.MeshBasicMaterial({ map: smokeTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xb9c8dc, opacity: 0 });
  const SMOKE = isMobile ? 7 : 12;
  for (let i = 0; i < SMOKE; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), smokeMat());
    const sc = 5 + Math.random() * 7;
    s.scale.set(sc, sc * 0.55, 1);
    s.userData = { x: (Math.random() - 0.5) * 9, y: 0.3 + Math.random() * 1.4, z: -5 + Math.random() * 10, sp: 0.05 + Math.random() * 0.12, ph: Math.random() * 6, base: 0.35 + Math.random() * 0.45 };
    s.position.set(s.userData.x, s.userData.y, s.userData.z);
    studio.add(s); smoke.push(s);
  }

  // пылинки в свете
  const DUST = isMobile ? 260 : 600;
  const dustGeo = new THREE.BufferGeometry();
  const dPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) { dPos[i * 3] = (Math.random() - 0.5) * 10; dPos[i * 3 + 1] = Math.random() * 4; dPos[i * 3 + 2] = -3 + Math.random() * 13; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.018, color: 0xdfe8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, map: glowTex });
  const dust = new THREE.Points(dustGeo, dustMat); studio.add(dust);

  /* ---------- ночная дорога (беговая дорожка: мир едет навстречу) ---------- */
  const road = new THREE.Group(); scene.add(road); road.visible = false;
  const ROAD_LEN = 240;
  const asphaltTex = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#17191c'; g.fillRect(0, 0, w, h);
    const id = g.getImageData(0, 0, w, h); const d = id.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() * 34) | 0; d[i] += n; d[i + 1] += n; d[i + 2] += n + 2; }
    g.putImageData(id, 0, 0);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() > 0.5 ? '0,0,0' : '120,124,130'},${Math.random() * 0.25})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 3); }
    // следы шин — тёмные полосы
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(w * 0.27, 0, w * 0.08, h); g.fillRect(w * 0.65, 0, w * 0.08, h);
  });
  asphaltTex.wrapS = asphaltTex.wrapT = THREE.RepeatWrapping; asphaltTex.repeat.set(3, 40);
  const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.62, metalness: 0.05, transparent: true, opacity: 0, envMapIntensity: 0.6 });
  const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(26, ROAD_LEN), asphaltMat);
  asphalt.rotation.x = -Math.PI / 2; asphalt.position.y = 0.001; road.add(asphalt);
  // разметка
  const markTex = canvasTex(64, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(236,236,228,.95)'; g.fillRect(w * 0.3, 0, w * 0.4, h * 0.45);
  });
  markTex.wrapS = markTex.wrapT = THREE.RepeatWrapping; markTex.repeat.set(1, ROAD_LEN / 12);
  const markMat = new THREE.MeshStandardMaterial({ map: markTex, transparent: true, opacity: 0, roughness: 0.4, depthWrite: false });
  [-1.9, 1.9].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, ROAD_LEN), markMat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.004, 0); road.add(m); });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xd8d8d0, transparent: true, opacity: 0, roughness: 0.5 });
  [-5.7, 5.7].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.14, ROAD_LEN), edgeMat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.004, 0); road.add(m); });
  // бордюр/тротуар
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.8, transparent: true, opacity: 0 });
  [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(3, 0.16, ROAD_LEN), curbMat); c.position.set(s * 7.6, 0.08, 0); road.add(c); });

  // фонари: столб + консоль + лампа + пятно света на асфальте
  const LAMPS = 12, LAMP_GAP = ROAD_LEN / LAMPS;
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: 0.5, metalness: 0.7, transparent: true, opacity: 0 });
  const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.82, 0.6).multiplyScalar(3), transparent: true, opacity: 0 });
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const poleGeo = new THREE.CylinderGeometry(0.07, 0.1, 7.5, 8); poleGeo.translate(0, 3.75, 0);
  const armGeo = new THREE.BoxGeometry(2.2, 0.08, 0.1); armGeo.translate(-1.1, 7.4, 0);
  const headGeo = new THREE.BoxGeometry(0.7, 0.08, 0.28); headGeo.translate(-2.0, 7.33, 0);
  const poolGeo = new THREE.PlaneGeometry(9, 9); poolGeo.rotateX(-Math.PI / 2); poolGeo.translate(-2.4, 0.006, 0);
  const lampParts = [poleGeo, armGeo, headGeo, poolGeo].map((g, i) => {
    const m = new THREE.InstancedMesh(g, [poleMat, poleMat, headMat, poolMat][i], LAMPS * 2);
    m.frustumCulled = false; road.add(m); return m;
  });

  // город: силуэты зданий с окнами
  const winTex = canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#050608'; g.fillRect(0, 0, w, h);
    for (let y = 8; y < h; y += 22) for (let x = 8; x < w; x += 18) {
      if (Math.random() < 0.28) { const k = Math.random(); g.fillStyle = k > 0.7 ? 'rgba(255,210,150,.9)' : k > 0.4 ? 'rgba(210,225,255,.55)' : 'rgba(255,190,120,.35)'; g.fillRect(x, y, 9, 12); }
    }
  });
  const bMat = new THREE.MeshStandardMaterial({ color: 0x0a0b0e, roughness: 0.9, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: 0.9, transparent: true, opacity: 0 });
  const BLD = isMobile ? 26 : 44;
  const bGeo = new THREE.BoxGeometry(1, 1, 1); bGeo.translate(0, 0.5, 0);
  const buildings = new THREE.InstancedMesh(bGeo, bMat, BLD); buildings.frustumCulled = false; road.add(buildings);
  const bData = [];
  for (let i = 0; i < BLD; i++) {
    const side = i % 2 ? 1 : -1;
    bData.push({ x: side * (14 + Math.random() * 14), z: (i / BLD) * ROAD_LEN, w: 6 + Math.random() * 8, d: 6 + Math.random() * 8, h: 8 + Math.random() * 34 });
  }
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpP = new THREE.Vector3();
  const wrapZ = (z) => ((z % ROAD_LEN) + ROAD_LEN) % ROAD_LEN - ROAD_LEN * 0.35;

  /* ---------- свет ---------- */
  scene.add(new THREE.HemisphereLight(0x8090a8, 0x050505, 0.12));
  const key = new THREE.SpotLight(0xdfe6f0, 0, 30, D(34), 0.8, 1.4);
  key.position.set(0, 11, 0.5); key.target.position.set(0, 0, 0); scene.add(key, key.target);
  const rim = new THREE.SpotLight(0xa8bbd8, 0, 30, D(30), 0.9, 1.4);
  rim.position.set(-6, 4, -9); rim.target.position.set(0, 0.6, 0); scene.add(rim, rim.target);
  // курсорный «луч»: мягкое пятно света бежит за мышью по полу
  const cursorLight = new THREE.SpotLight(0xffffff, 0, 25, D(9), 1, 1.2);
  cursorLight.position.set(0, 9, 6); scene.add(cursorLight, cursorLight.target);
  const cursorSpot = new THREE.Mesh(new THREE.PlaneGeometry(5, 5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(190,205,230,.32)'], [0.5, 'rgba(120,135,160,.1)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  cursorSpot.position.y = 0.006; scene.add(cursorSpot);
  // дорожный свет
  const moon = new THREE.DirectionalLight(0x7d90b8, 0); moon.position.set(-10, 20, -12); scene.add(moon);
  // фонарный свет, который проносится по кузову
  const streetL = [1, -1].map(s => { const l = new THREE.PointLight(0xffc58a, 0, 26, 1.6); scene.add(l); return { l, s }; });

  /* ---------- автомобиль ---------- */
  const carRoot = new THREE.Group(); scene.add(carRoot);
  const body = new THREE.Group(); carRoot.add(body);
  const wheels = []; // {steer, spin, front}
  const mats = {};
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.95 }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = 0.008; carRoot.add(contact);

  // фары: прожекторы, объёмные лучи, блики
  const HL_Z = 1.98, HL_Y = 0.66, HL_X = 0.62;
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uI: { value: 0 }, uT: { value: 0 }, uCol: { value: new THREE.Color(0.82, 0.9, 1.0) } },
    vertexShader: `
      varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      uniform float uLen;
      void main(){
        vT = clamp(position.z / 9.0, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vN = normalize(normalMatrix * normal); vV = -mv.xyz; vW = (modelMatrix*vec4(position,1.0)).xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      uniform float uI; uniform float uT; uniform vec3 uCol;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        float along = pow(1.0 - vT, 1.8) * smoothstep(0.0, 0.06, vT);
        float sm = 0.55 + 0.45 * n3(vW * 0.9 + vec3(uT*0.25, uT*0.08, -uT*0.15));
        gl_FragColor = vec4(uCol * edge * along * sm * uI * 0.13, 1.0);
      }`,
  });
  const beamGeo = new THREE.ConeGeometry(2.1, 9, 40, 1, true);
  beamGeo.translate(0, -4.5, 0); beamGeo.rotateX(-Math.PI / 2); // вершина в 0, раскрывается по +Z
  const lightsGroup = new THREE.Group(); carRoot.add(lightsGroup);
  const spots = [], flares = [], beams = [];
  [-1, 1].forEach(s => {
    const sp = new THREE.SpotLight(0xe8f0ff, 0, 45, D(26), 0.55, 1.3);
    sp.position.set(s * HL_X, HL_Y, HL_Z); sp.target.position.set(s * 1.2, 0, HL_Z + 16);
    lightsGroup.add(sp, sp.target); spots.push(sp);
    const b = new THREE.Mesh(beamGeo, beamMat); b.position.set(s * HL_X, HL_Y, HL_Z + 0.05); b.rotation.x = D(4); b.rotation.y = s * D(3);
    lightsGroup.add(b); beams.push(b);
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    f.position.set(s * HL_X, HL_Y, HL_Z + 0.32); f.scale.set(1.0, 1.0, 1); lightsGroup.add(f); flares.push(f);
    const t = new THREE.Sprite(new THREE.SpriteMaterial({ map: redGlowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    t.position.set(s * 0.55, 0.96, -1.88); t.scale.set(0.9, 0.5, 1); lightsGroup.add(t); flares.push(t);
  });

  // выхлопная пыль из-под задних колёс
  const PART = isMobile ? 160 : 360;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PART * 3), pVel = new Float32Array(PART * 3), pLife = new Float32Array(PART);
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.09, map: glowTex, color: 0x8a8f98, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const particles = new THREE.Points(pGeo, pMat); particles.frustumCulled = false; scene.add(particles);
  for (let i = 0; i < PART; i++) pLife[i] = -1;

  /* ---------- загрузка модели ---------- */
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  let ready = false;
  loader.load('models/car.glb', (gltf) => {
    const m = gltf.scene;
    m.position.z = -0.24; // центр машины в 0
    body.add(m); carRoot.updateMatrixWorld(true);
    m.traverse(o => {
      if (!o.isMesh) return;
      const mm = o.material; if (mm && mm.name) mats[mm.name] = mm;
    });
    const paint = mats['Paint 1 Graphite'];
    if (paint) { paint.color.setHex(0x34383e); paint.metalness = 0.85; paint.roughness = 0.32; paint.clearcoat = 1; paint.clearcoatRoughness = 0.04; }
    const paint2 = mats['Paint 2 Graphite'];
    if (paint2) { paint2.clearcoat = 1; paint2.clearcoatRoughness = 0.05; }
    const hl = mats['Headlight']; if (hl) { hl.emissive = new THREE.Color(0xdfe9ff); hl.emissiveIntensity = 0; }
    const bl = mats['Brakelight']; if (bl) { bl.emissive = new THREE.Color(0xff1a10); bl.emissiveIntensity = 0; }
    const plate = m.getObjectByName('License Plate'); if (plate) plate.visible = false;
    const rim2 = mats['Rim2']; if (rim2) rim2.roughness = 0.12;

    // колёса: переносим в отдельные группы «поворот → вращение», выпрямляем
    ['WheelFrontL', 'WheelFrontR', 'WheelRearL', 'WheelRearR'].forEach(name => {
      const node = m.getObjectByName(name); if (!node) return;
      node.updateWorldMatrix(true, true);
      const box = new THREE.Box3().setFromObject(node); const c = box.getCenter(new THREE.Vector3());
      let tyre = null, vol = 0;
      node.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); const s = o.geometry.boundingBox.getSize(new THREE.Vector3()); const v = s.x * s.y * s.z; if (v > vol) { vol = v; tyre = o; } } });
      const steer = new THREE.Group(); carRoot.worldToLocal(steer.position.copy(c)); carRoot.add(steer);
      const spin = new THREE.Group(); steer.add(spin); spin.updateMatrixWorld(true);
      spin.attach(node);
      if (tyre) {
        const s = tyre.geometry.boundingBox.getSize(new THREE.Vector3());
        const ax = s.x <= s.y && s.x <= s.z ? new THREE.Vector3(1, 0, 0) : s.y <= s.z ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
        const q = tyre.getWorldQuaternion(new THREE.Quaternion()); ax.applyQuaternion(q); ax.y = 0; ax.normalize();
        if (ax.x < 0) ax.negate();
        const fix = new THREE.Quaternion().setFromUnitVectors(ax, new THREE.Vector3(1, 0, 0));
        node.position.applyQuaternion(fix); node.quaternion.premultiply(fix);
      }
      wheels.push({ steer, spin, front: name.includes('Front') });
    });
    ready = true;
    onReady && onReady();
  }, (e) => { if (e.total) onProgress && onProgress(e.loaded / e.total); }, (err) => { console.error(err); onReady && onReady(true); });

  /* ---------- пост-обработка ---------- */
  let composer = null, bloom = null;
  if (/bloom/.test(location.search)) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.2, 0.22, 0.9);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  /* ---------- состояние ---------- */
  const st = { intro: reduce ? 1 : 0, lights: reduce ? 1 : 0, studioLight: reduce ? 1 : 0, beamsOn: reduce ? 1 : 0 };
  const cur = { ...KEYS[0] };
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  let dragYaw = 0, dragTarget = 0, dist = 0, steerT = 0, time = 0, speedNow = 0;
  const paintTarget = new THREE.Color(0x34383e);
  addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  function sceneIndex() {
    const y = scrollY + innerHeight * 0.5;
    let i = 0;
    for (let k = 0; k < sections.length; k++) if (sections[k].offsetTop <= y) i = k;
    const s = sections[i]; const f = clamp((y - s.offsetTop) / Math.max(1, s.offsetHeight), 0, 1);
    return i + f - 0.5;
  }
  function targetState() {
    const p = clamp(sceneIndex(), 0, KEYS.length - 1);
    const a = Math.floor(p), b = Math.min(a + 1, KEYS.length - 1);
    const t = smooth(clamp((p - a - 0.18) / 0.64, 0, 1));
    const o = {}; for (const k in KEYS[0]) o[k] = lerp(KEYS[a][k], KEYS[b][k], t);
    return o;
  }

  /* ---------- интро: фары моргают и загораются, затем студийный свет ---------- */
  function playIntro() {
    if (reduce) return;
    const tl = gsap.timeline();
    tl.to(st, { lights: 1, duration: 0.07 }, 0.35)
      .to(st, { lights: 0.1, duration: 0.09 }, 0.45)
      .to(st, { lights: 1, duration: 0.06 }, 0.62)
      .to(st, { lights: 0.35, duration: 0.08 }, 0.7)
      .to(st, { lights: 1, duration: 0.25 }, 0.86)
      .to(st, { beamsOn: 1, duration: 1.6, ease: 'power2.out' }, 0.9)
      .to(st, { studioLight: 1, duration: 2.6, ease: 'power2.inOut' }, 1.5)
      .to(st, { intro: 1, duration: 4.2, ease: 'power3.inOut' }, 0.2);
    return tl;
  }

  /* ---------- кадр ---------- */
  const clock = new THREE.Clock();
  const tgtV = new THREE.Vector3();
  const ray = new THREE.Raycaster(); const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); const hit = new THREE.Vector3();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05); time += dt;
    const T = targetState();
    const k = TEST ? 1 : 1 - Math.pow(0.0015, dt); // сглаживание
    for (const key in T) cur[key] = lerp(cur[key], T[key], k);
    mouse.sx = lerp(mouse.sx, mouse.x, 1 - Math.pow(0.02, dt)); mouse.sy = lerp(mouse.sy, mouse.y, 1 - Math.pow(0.02, dt));
    dragYaw = lerp(dragYaw, dragTarget, 1 - Math.pow(0.004, dt));

    const roadK = smooth(clamp(cur.road, 0, 1));
    const studioK = 1 - roadK;

    // интро-облёт камеры
    const iK = st.intro;
    const az = lerp(70, cur.az, iK) + mouse.sx * 5 * (1 - roadK * 0.5);
    const el = lerp(3, cur.el, iK) - mouse.sy * 2.2;
    const ds = lerp(17, cur.dist, iK);
    const m = mobile();
    const dsM = m ? ds * 1.28 : ds;
    camera.fov = m ? cur.fov + 8 : cur.fov;
    tgtV.set(0, cur.ty, 0.15);
    camera.position.set(Math.sin(D(az)) * Math.cos(D(el)) * dsM, Math.sin(D(el)) * dsM + cur.ty, Math.cos(D(az)) * Math.cos(D(el)) * dsM);
    camera.lookAt(tgtV);
    const w = innerWidth, h = innerHeight;
    if (m) camera.setViewOffset(w, h, 0, h * 0.16, w, h); else camera.setViewOffset(w, h, -cur.sx * w, 0, w, h);
    camera.updateProjectionMatrix();

    // движение
    speedNow = TEST ? cur.speed * roadK : lerp(speedNow, cur.speed * roadK, 1 - Math.pow(0.05, dt));
    const v = speedNow * 15; // м/с
    dist += v * dt;
    const yawSway = Math.sin(time * 0.45) * 0.05 * speedNow;
    steerT = lerp(steerT, Math.cos(time * 0.45) * 0.22 * speedNow, 0.1);
    carRoot.rotation.y = lerp(0, mouse.sx * 0.1, studioK * iK) + dragYaw + yawSway;
    carRoot.position.x = Math.sin(time * 0.45) * 0.6 * speedNow;
    // подвеска: кузов чуть дышит, на скорости — мелкая вибрация и клевок
    body.position.y = Math.sin(time * 13) * 0.004 * speedNow + Math.sin(time * 2.1) * 0.006 * speedNow;
    body.rotation.x = -0.008 * speedNow + Math.sin(time * 1.7) * 0.003 * speedNow;
    body.rotation.z = -yawSway * 0.25;
    for (const wh of wheels) {
      wh.spin.rotation.x += v * dt / 0.385;
      if (wh.front) wh.steer.rotation.y = steerT;
    }

    // фары
    const L = st.lights * lerp(1, cur.beams, iK);
    spots.forEach(s => s.intensity = L * 70);
    beamMat.uniforms.uI.value = st.beamsOn * L * (0.75 + roadK * 0.25);
    beamMat.uniforms.uT.value = time;
    flares.forEach((f, i) => { f.material.opacity = (i % 2 ? Math.max(0.5 * iK, speedNow * 0.85) * st.lights : L * 0.55); });
    if (mats['Headlight']) mats['Headlight'].emissiveIntensity = L * 2.2;
    if (mats['Brakelight']) mats['Brakelight'].emissiveIntensity = st.lights * (1.2 + (1 - speedNow) * 1.6);
    if (mats['Paint 1 Graphite']) mats['Paint 1 Graphite'].color.lerp(paintTarget, 1 - Math.pow(0.02, dt));

    // студия
    const SL = st.studioLight;
    scene.environmentIntensity = lerp(0.55 * SL, SL * 1.8, studioK);
    key.intensity = 0; rim.intensity = 0;
    topPool.material.opacity = SL * studioK;
    studio.visible = studioK > 0.01;
    floorMat.opacity = studioK; floor.visible = studioK > 0.01;
    if (reflector) reflector.visible = studioK > 0.05;
    smoke.forEach((s, i) => {
      const u = s.userData; s.position.x = u.x + Math.sin(time * u.sp + u.ph) * 1.2; s.position.y = u.y + Math.sin(time * u.sp * 0.7 + u.ph) * 0.25;
      s.quaternion.copy(camera.quaternion);
      s.material.opacity = u.base * 0.075 * st.beamsOn * studioK * (0.6 + 0.4 * SL);
    });
    const dp = dustGeo.attributes.position.array;
    for (let i = 0; i < DUST; i++) { dp[i * 3 + 1] += dt * 0.04 * (1 + (i % 5) * 0.2); dp[i * 3] += Math.sin(time * 0.3 + i) * dt * 0.02; if (dp[i * 3 + 1] > 4) dp[i * 3 + 1] = 0; }
    dustGeo.attributes.position.needsUpdate = true;
    dustMat.opacity = 0.5 * st.beamsOn * studioK;
    contact.material.opacity = 0.95;

    // курсорный луч
    ray.setFromCamera({ x: mouse.sx, y: -mouse.sy }, camera);
    if (ray.ray.intersectPlane(ground, hit)) { hit.x = clamp(hit.x, -8, 8); hit.z = clamp(hit.z, -8, 10); cursorLight.target.position.copy(hit); }
    cursorLight.intensity = 0; cursorSpot.position.set(lerp(cursorSpot.position.x, hit.x, 0.12), 0.006, lerp(cursorSpot.position.z, hit.z, 0.12)); cursorSpot.material.opacity = 0.55 * SL * studioK * iK;

    // дорога
    road.visible = roadK > 0.01;
    if (road.visible) {
      asphaltMat.opacity = roadK; markMat.opacity = roadK; edgeMat.opacity = roadK * 0.8; curbMat.opacity = roadK; poleMat.opacity = roadK; headMat.opacity = roadK; poolMat.opacity = roadK; bMat.opacity = roadK;
      asphaltTex.offset.y = -dist * asphaltTex.repeat.y / ROAD_LEN;
      markTex.offset.y = -dist * markTex.repeat.y / ROAD_LEN;
      for (let i = 0; i < LAMPS * 2; i++) {
        const side = i < LAMPS ? 1 : -1; const n = i % LAMPS;
        const z = wrapZ(n * LAMP_GAP + (side > 0 ? 0 : LAMP_GAP * 0.5) - dist);
        tmpP.set(side * 6.9, 0, z); tmpQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, side > 0 ? 0 : Math.PI); tmpS.set(1, 1, 1);
        tmpM.compose(tmpP, tmpQ, tmpS);
        lampParts.forEach(p => p.setMatrixAt(i, tmpM));
      }
      lampParts.forEach(p => p.instanceMatrix.needsUpdate = true);
      bData.forEach((b, i) => {
        tmpP.set(b.x, 0, wrapZ(b.z - dist)); tmpQ.identity(); tmpS.set(b.w, b.h, b.d);
        tmpM.compose(tmpP, tmpQ, tmpS); buildings.setMatrixAt(i, tmpM);
      });
      buildings.instanceMatrix.needsUpdate = true;
    }
    moon.intensity = roadK * 1.1;
    streetL.forEach(({ l, s }) => {
      const off = s > 0 ? 0 : LAMP_GAP * 0.5;
      let z = wrapZ(off - dist); z = ((z % LAMP_GAP) + LAMP_GAP) % LAMP_GAP; if (z > LAMP_GAP / 2) z -= LAMP_GAP;
      const fade = Math.cos(z / (LAMP_GAP / 2) * Math.PI / 2);
      l.position.set(s * 4.9, 7.2, z);
      l.intensity = roadK * 260 * fade * fade;
    });
    scene.background.copy(BG).lerp(ROAD_BG, roadK);
    scene.fog.color.copy(scene.background);
    scene.fog.density = lerp(0.035, 0.022, roadK);

    // пыль из-под колёс
    if (speedNow > 0.05) {
      const emit = Math.floor(speedNow * 5);
      for (let e = 0, i = 0; e < emit && i < PART; i++) {
        if (pLife[i] > 0) continue;
        const s = Math.random() > 0.5 ? 1 : -1;
        const wp = carRoot.localToWorld(tmpP.set(s * 0.95, 0.08, -1.55));
        pPos[i * 3] = wp.x; pPos[i * 3 + 1] = wp.y; pPos[i * 3 + 2] = wp.z;
        pVel[i * 3] = s * (0.2 + Math.random() * 0.6); pVel[i * 3 + 1] = 0.2 + Math.random() * 0.6; pVel[i * 3 + 2] = -v * (0.6 + Math.random() * 0.3);
        pLife[i] = 1; e++;
      }
    }
    for (let i = 0; i < PART; i++) {
      if (pLife[i] <= 0) { pPos[i * 3 + 1] = -50; continue; }
      pLife[i] -= dt * 1.4;
      pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
      pVel[i * 3 + 2] *= 0.96;
    }
    pGeo.attributes.position.needsUpdate = true;
    pMat.opacity = 0.35 * roadK * Math.min(1, speedNow * 2);

    if (bloom) bloom.strength = 0.18 + roadK * 0.14;
    composer ? composer.render() : renderer.render(scene, camera);
    hud && hud(speedNow, roadK);
    if (TEST) window.__dbg = { roadK, az: cur.az, dist: cur.dist, dt, cam: camera.position.toArray().map(v=>+v.toFixed(2)), intro: st.intro };
  }

  let hud = null;
  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    composer && composer.setSize(innerWidth, innerHeight);
    if (reflector) reflector.getRenderTarget().setSize(Math.floor(innerWidth * 0.5), Math.floor(innerHeight * 0.5));
  }
  addEventListener('resize', resize);
  frame();

  return {
    start: playIntro,
    setPaint: (hex) => paintTarget.setHex(hex),
    drag: (dx) => { dragTarget += dx * 0.008; },
    resetDrag: () => { dragTarget = Math.round(dragTarget / (Math.PI * 2)) * Math.PI * 2; },
    onHud: (fn) => { hud = fn; },
    isReady: () => ready,
  };
}
