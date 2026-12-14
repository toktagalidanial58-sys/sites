import * as THREE from 'three';
import { RoomEnvironment } from './three/jsm/RoomEnvironment.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const eOut = t => 1 - Math.pow(1 - t, 3);
const TAU = Math.PI * 2;
const wrap = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;

function radTex(stops, size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// шейдер флакона-фотографии: затемнение по глубине, отражение, появление снизу
const BV = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const BF = `uniform sampler2D map;uniform float uDim,uOp,uRef,uRise,uGlow;varying vec2 vUv;
void main(){vec4 c=texture2D(map,vUv);if(vUv.y>uRise)discard;
vec3 col=c.rgb*uDim+c.rgb*uGlow*.25;
float a=c.a*uOp;
if(uRef>.5){a*=pow(1.-vUv.y,3.)*.38;col*=.75;}
if(a<.004)discard;gl_FragColor=vec4(col,a);
#include <colorspace_fragment>
}`;

export function init(canvas, { items = [], reduced = false, onReady, onFront } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  if (!renderer.getContext() || !items.length) return null;
  const mobile = () => innerWidth < 820;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 80);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .7;

  // ----- фон -----
  const bgC = document.createElement('canvas'); bgC.width = bgC.height = 512;
  const bgT = new THREE.CanvasTexture(bgC); bgT.colorSpace = THREE.SRGBColorSpace; scene.background = bgT;
  function drawBg() {
    const x = bgC.getContext('2d'), m = mobile(), cx = (m ? .5 : .68) * 512, cy = (m ? .62 : .5) * 512;
    x.fillStyle = '#0a0807'; x.fillRect(0, 0, 512, 512);
    let g = x.createRadialGradient(cx, cy, 0, cx, cy, 300); g.addColorStop(0, '#2e1d11'); g.addColorStop(.5, '#150e09'); g.addColorStop(1, 'rgba(10,8,7,0)');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    g = x.createRadialGradient(cx, cy - 150, 0, cx, cy - 150, 160); g.addColorStop(0, 'rgba(242,220,174,.10)'); g.addColorStop(1, 'rgba(242,220,174,0)');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512); bgT.needsUpdate = true;
  }

  // ----- свет -----
  const key = new THREE.DirectionalLight(0xffe2b8, 2.2); key.position.set(2, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb066, 1.6); rim.position.set(-5, 2, -4); scene.add(rim);

  const root = new THREE.Group(); scene.add(root);

  // ----- подиум: чёрное зеркальное стекло + золотой кант -----
  const R0 = 3.05, PH = .34;
  const pod = new THREE.Group(); root.add(pod);
  const side = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0 + .04, PH, 128, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x0b0806, roughness: .25, metalness: .6, clearcoat: 1, envMapIntensity: .8 }));
  side.position.y = -PH / 2; pod.add(side);
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(R0 - .02, R0, .045, 128, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdab673, metalness: 1, roughness: .18, envMapIntensity: 1.6 }));
  lip.position.y = -.02; pod.add(lip);
  const lip2 = lip.clone(); lip2.position.y = -PH + .02; pod.add(lip2);
  const top = new THREE.Mesh(new THREE.CircleGeometry(R0, 128), new THREE.MeshPhysicalMaterial({ color: 0x050403, roughness: .06, metalness: .2, clearcoat: 1, clearcoatRoughness: .04, transparent: true, opacity: .86, envMapIntensity: .42, depthWrite: false }));
  top.rotation.x = -Math.PI / 2; top.renderOrder = 2; pod.add(top);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xd6b27a, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending });
  [1.2, 2.9].forEach(r => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + .012, 160), ringM); m.rotation.x = -Math.PI / 2; m.position.y = .002; m.renderOrder = 3; pod.add(m); });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(11, 5), new THREE.MeshBasicMaterial({ map: radTex([[0, 'rgba(255,165,80,.5)'], [.45, 'rgba(199,119,47,.12)'], [1, 'rgba(199,119,47,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = -PH - .02; root.add(pool);

  // луч света сверху на передний флакон
  const beamM = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uOp: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform float uT,uOp;varying vec2 vUv;void main(){float e=pow(sin(vUv.x*3.14159),2.);float v=smoothstep(0.,.9,vUv.y)*smoothstep(1.,.75,vUv.y);
      float f=.8+.2*sin(uT*1.7+vUv.x*20.);gl_FragColor=vec4(vec3(1.,.86,.62)*e*v*f*.16*uOp,1.);}`
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.35, 6, 48, 1, true), beamM);
  beam.position.set(0, 3, 2.3); root.add(beam);
  const spot = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshBasicMaterial({ map: radTex([[0, 'rgba(255,236,200,.42)'], [.5, 'rgba(255,214,160,.08)'], [1, 'rgba(255,214,160,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  spot.rotation.x = -Math.PI / 2; spot.position.set(0, .004, 2.3); spot.renderOrder = 3; root.add(spot);

  // ----- флаконы -----
  const N = items.length, RAD = 2.3, BH = 1.6;
  const shTex = radTex([[0, 'rgba(0,0,0,.8)'], [.6, 'rgba(0,0,0,.2)'], [1, 'rgba(0,0,0,0)']], 128);
  const loader = new THREE.TextureLoader();
  const bottles = [];
  let loaded = 0;
  items.forEach((it, i) => {
    const mk = ref => new THREE.ShaderMaterial({ uniforms: { map: { value: null }, uDim: { value: 1 }, uOp: { value: 0 }, uRef: { value: ref }, uRise: { value: 1 }, uGlow: { value: 0 } }, vertexShader: BV, fragmentShader: BF, transparent: true, depthWrite: false });
    const g = new THREE.Group(); root.add(g);
    const mat = mk(0), rmat = mk(1);
    const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, .5, 0);
    const m = new THREE.Mesh(geo, mat); m.renderOrder = 5; g.add(m);
    const r = new THREE.Mesh(geo, rmat); r.scale.y = -1; r.renderOrder = 1; g.add(r);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, .4), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = .006; sh.renderOrder = 3; g.add(sh);
    const b = { g, m, r, sh, mat, rmat, k: 0 };
    bottles.push(b);
    loader.load(it.src, t => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const asp = t.image.width / t.image.height, h = BH * (it.h || 1), w = h * asp;
      m.scale.set(w, h, 1); r.scale.set(w, -h, 1); sh.scale.set(w * 1.5, 1, 1);
      mat.uniforms.map.value = t; rmat.uniforms.map.value = t;
      if (++loaded === N) done();
    }, undefined, () => { if (++loaded === N) done(); });
  });
  let isReady = false;
  function done() { isReady = true; layout(); render(0); requestAnimationFrame(() => onReady && onReady()); }

  // ----- золотая пыль -----
  const sprite = radTex([[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,240,210,.6)'], [1, 'rgba(255,220,160,0)']], 64);
  const U = { uT: { value: 0 }, uOp: { value: 0 }, uMouse: { value: new THREE.Vector2(99, 99) }, uMs: { value: 0 }, uTex: { value: sprite }, uPR: { value: 1 } };
  function dust(n) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      p[i * 3] = (Math.random() - .5) * 14; p[i * 3 + 1] = Math.random() * 7 - 1; p[i * 3 + 2] = (Math.random() - .5) * 9;
      s[i * 4] = Math.random(); s[i * 4 + 1] = .05 + Math.random() * .16; s[i * 4 + 2] = .4 + Math.random() * Math.random() * 2.2; s[i * 4 + 3] = Math.random();
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 4));
    return new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uT,uMs,uPR;uniform vec2 uMouse;attribute vec4 aS;varying float vA;varying float vM;
        void main(){vec3 p=position;p.y=mod(p.y+1.+uT*aS.y,7.)-1.;p.x+=sin(uT*.25+aS.x*40.)*.35;p.z+=cos(uT*.2+aS.w*30.)*.3;
        vec2 d=p.xy-uMouse;float l=length(d);p.xy+=normalize(d+1e-4)*.9*exp(-l*l*1.4)*uMs;
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        vA=(.55+.45*sin(uT*(1.+aS.w*2.)+aS.x*50.))*smoothstep(-1.,.2,p.y)*smoothstep(6.,4.,p.y);vM=aS.w;
        gl_PointSize=aS.z*uPR*30./-mv.z;}`,
      fragmentShader: `uniform sampler2D uTex;uniform float uOp;varying float vA;varying float vM;
        void main(){vec4 t=texture2D(uTex,gl_PointCoord);gl_FragColor=vec4(mix(vec3(1.,.89,.66),vec3(.85,.5,.2),vM)*t.rgb,t.a*vA*uOp);}`
    }));
  }
  root.add(dust(mobile() ? 600 : 1400));

  // кольца нот вокруг переднего флакона (верх / сердце / база)
  function ring(n, y, r, col) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, rr = r + (Math.random() - .5) * .35;
      p[i * 3] = Math.cos(a) * rr; p[i * 3 + 1] = y + (Math.random() - .5) * .22; p[i * 3 + 2] = Math.sin(a) * rr * .55;
      s[i * 4] = Math.random(); s[i * 4 + 1] = .3 + Math.random() * .5; s[i * 4 + 2] = .5 + Math.random() * 1.5; s[i * 4 + 3] = Math.random();
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 4));
    const m = new THREE.ShaderMaterial({
      uniforms: { uT: U.uT, uTex: U.uTex, uPR: U.uPR, uOp: { value: 0 }, c: { value: new THREE.Color(col) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uT,uPR,uOp;attribute vec4 aS;varying float vA;
        void main(){vec3 p=position;float a=uT*aS.y*.4;float c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;p.y+=sin(uT+aS.x*20.)*.05;
        p.xz*=mix(1.5,1.,uOp);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;vA=.5+.5*sin(uT*2.+aS.w*40.);
        gl_PointSize=aS.z*uPR*26./-mv.z;}`,
      fragmentShader: `uniform sampler2D uTex;uniform float uOp;uniform vec3 c;varying float vA;
        void main(){vec4 t=texture2D(uTex,gl_PointCoord);gl_FragColor=vec4(c*t.rgb,t.a*vA*uOp);}`
    });
    const pts = new THREE.Points(g, m); pts.position.set(0, 0, RAD); pts.renderOrder = 6; root.add(pts); return m;
  }
  const RN = [ring(220, 1.4, .85, 0xfff0c2), ring(260, .85, 1, 0xf0a59a), ring(280, .3, 1.15, 0xe08a3a)];

  // вспышка по подиуму после появления
  const flash = new THREE.Mesh(new THREE.RingGeometry(.96, 1, 160), new THREE.MeshBasicMaterial({ color: 0xf2dcae, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  flash.rotation.x = -Math.PI / 2; flash.position.y = .01; flash.renderOrder = 4; root.add(flash);

  // ----- состояние -----
  let introAt = 0, introOn = reduced, introT = reduced ? 1 : 0, W = 1, H = 1, prog = 0, visible = true, flashT = -1;
  let ang = 0, angV = 0, drag = null, front = -1, lastMove = 0, msT = 0;
  const ptr = new THREE.Vector2(), ptrS = new THREE.Vector2(), mouseW = new THREE.Vector2(99, 99);
  const clock = new THREE.Clock();
  const L = { x: 1.9, y: -.9, s: 1, z: 11.5, cy: 2.2 };
  const STEP = TAU / N;

  function layout() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    const m = mobile(), pr = Math.min(devicePixelRatio || 1, m ? 1.7 : 1.8);
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false); U.uPR.value = pr;
    cam.aspect = W / H; cam.updateProjectionMatrix();
    if (m) { L.x = 0; L.y = -2.3; L.s = .74; L.z = 15.5; L.cy = 2.0; }
    else { const a = W / H; L.x = clamp(1.7 * a - .15, 1.8, 3.4); L.y = -1.05; L.s = .9; L.z = 14; L.cy = 2.3; }
    drawBg(); if (reduced && isReady) render(0);
  }

  function render(dt) {
    const t = clock.elapsedTime; U.uT.value = t; beamM.uniforms.uT.value = t;
    if (introOn && introT < 1) introT = Math.min(1, (t - introAt) / 3.2);
    const it = eOut(clamp(introT / .5, 0, 1));
    U.uOp.value = it;

    const st1 = sstep(.17, .3, prog) * (1 - sstep(.42, .5, prog));
    const st2 = sstep(.42, .55, prog) * (1 - sstep(.67, .75, prog));
    const st3 = sstep(.67, .8, prog) * (1 - sstep(.95, 1, prog));
    const notesK = sstep(.12, .26, prog) * (1 - sstep(.93, 1, prog));
    RN[0].uniforms.uOp.value = st1; RN[1].uniforms.uOp.value = st2; RN[2].uniforms.uOp.value = st3;

    if (!drag) {
      const auto = reduced ? 0 : .16 * (1 - notesK);
      angV = lerp(angV, 0, Math.min(1, dt * 2.2));
      ang += (auto + angV) * dt;
      if (notesK > 0) { const target = Math.round(ang / TAU) * TAU; ang = lerp(ang, target, Math.min(1, dt * 3 * notesK)); }
    }

    let best = -1, bz = -9;
    bottles.forEach((b, i) => {
      const th = ang + i * STEP, x = Math.sin(th) * RAD, z = Math.cos(th) * RAD;
      b.g.position.set(x, 0, z);
      b.g.rotation.y = Math.atan2(cam.position.x - root.position.x - x * root.scale.x, cam.position.z - z * root.scale.x) * .9;
      const fz = (z / RAD + 1) / 2;
      const isF = Math.abs(wrap(th)) < STEP / 2;
      b.k = lerp(b.k, isF ? 1 : 0, Math.min(1, dt * 4));
      const dim = lerp(.28, 1, Math.pow(fz, 1.6)) * (1 - notesK * .7 * (1 - b.k));
      b.mat.uniforms.uDim.value = dim; b.rmat.uniforms.uDim.value = dim;
      b.mat.uniforms.uGlow.value = b.k * .6;
      const ri = clamp((introT * 3.2 - .3 - i * .12) / .9, 0, 1), re = eOut(ri);
      b.mat.uniforms.uRise.value = re * 1.001; b.rmat.uniforms.uRise.value = re * 1.001;
      const op = re * (1 - notesK * .65 * (1 - b.k)); b.mat.uniforms.uOp.value = op; b.rmat.uniforms.uOp.value = op;
      b.g.scale.setScalar(1 + b.k * .08 + notesK * b.k * .1);
      b.sh.material.opacity = re * (.5 + fz * .4);
      if (z > bz) { bz = z; best = i; }
    });
    if (best !== front) { front = best; onFront && onFront(front); }
    if (introT >= .62 && flashT < 0 && !reduced) flashT = t;
    if (flashT >= 0) { const f = (t - flashT) / 1.8; flash.material.opacity = f < 1 ? (1 - f) * .8 : 0; const sc = .3 + eOut(Math.min(1, f)) * 3.2; flash.scale.set(sc, sc, sc); }
    beamM.uniforms.uOp.value = it * (.8 + notesK * .5);
    spot.material.opacity = it;
    pod.scale.setScalar(lerp(.6, 1, it)); pod.position.y = lerp(-.4, 0, it);

    ptrS.lerp(ptr, Math.min(1, dt * 3));
    const m = mobile();
    root.position.set(L.x, L.y + (reduced ? 0 : Math.sin(t * .6) * .03), 0);
    root.scale.setScalar(L.s);
    const fy = st1 * 1.45 + st2 * .9 + st3 * .35;
    const hx = ptrS.x * .6, hy = lerp(L.cy + 1.5, L.cy, it) + ptrS.y * .25, hz = lerp(L.z + 4, L.z, it);
    const ly0 = L.y + 1.1 * L.s + (m ? 1.25 : 0);
    const tx = L.x, ty = L.y + (.75 + (fy - .9) * .35) * L.s * (notesK > 0 ? 1 : 1), tz = RAD * L.s;
    const nlx = tx + (m ? 0 : -1.2), nly = ty + (m ? .95 : 0), nlz = tz;
    const nx = nlx + ptrS.x * .3, ny = nly + .45 + ptrS.y * .15, nz = nlz + (m ? 8 : 6.4);
    cam.position.set(lerp(hx, nx, notesK), lerp(hy, ny, notesK), lerp(hz, nz, notesK));
    cam.lookAt(lerp(0, nlx, notesK), lerp(ly0, nly, notesK), lerp(0, nlz, notesK));

    msT = lerp(msT, performance.now() - lastMove < 600 ? 1 : 0, Math.min(1, dt * 2.5)); U.uMs.value = msT;
    U.uMouse.value.lerp(mouseW, Math.min(1, dt * 6));
    renderer.render(scene, cam);
  }

  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(.05, clock.getDelta());
    if (visible && isReady) render(dt);
  }

  // ----- управление: мышь и свайп крутят витрину -----
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1), hit = new THREE.Vector3();
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') {
      ptr.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(ptr, cam);
      if (ray.ray.intersectPlane(plane, hit)) mouseW.set((hit.x - root.position.x) / root.scale.x, (hit.y - root.position.y) / root.scale.x);
      lastMove = performance.now();
    }
    if (drag) { const dx = e.clientX - drag.x; drag.x = e.clientX; const d = dx / W * 5; ang += d; drag.v = d / Math.max(.016, (performance.now() - drag.t) / 1000); drag.t = performance.now(); }
  }, { passive: true });
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, v: 0, t: performance.now() }; });
  addEventListener('pointerup', () => { if (drag) { angV = clamp(drag.v, -6, 6); drag = null; } });
  addEventListener('pointercancel', () => { drag = null; });
  canvas.style.touchAction = 'pan-y';
  addEventListener('resize', layout);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(canvas);

  layout();
  if (!reduced) { clock.getDelta(); loop(); }

  return {
    intro() { if (introOn) return; introOn = true; introAt = clock.elapsedTime; },
    scroll(p) { prog = p; if (reduced && isReady) render(0); }
  };
}
