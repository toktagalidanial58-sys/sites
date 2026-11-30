import * as THREE from './three.module.min.js';

/* 3D-глобус: точки суши, атмосфера, маршруты из Алматы с бегущими огнями.
   Управление снаружи: window.GLOBE.focus(id) поворачивает глобус к направлению. */

const canvas = document.getElementById('globe');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

if (canvas && window.LAND && window.DEST && webglOK()) {
  try { init(); } catch (e) { console.warn(e); document.documentElement.classList.add('no3d'); }
} else document.documentElement.classList.add('no3d');

function ll(lat, lon, r = 1) {
  const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 4.4);

  const world = new THREE.Group();
  world.rotation.z = 0.32;           // наклон оси
  scene.add(world);
  const spin = new THREE.Group();     // вращение вокруг оси
  world.add(spin);

  /* ---------- ядро ---------- */
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.985, 64, 64),
    new THREE.ShaderMaterial({
      uniforms: { c1: { value: new THREE.Color('#0d1626') }, c2: { value: new THREE.Color('#050810') } },
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 c1; uniform vec3 c2; varying vec3 vN; varying vec3 vV;
        void main(){ float f=clamp(dot(vN,vV),0.,1.); vec3 c=mix(c2,c1,pow(f,1.6)); float rim=pow(1.-f,3.); c+=vec3(.95,.62,.33)*rim*.18; gl_FragColor=vec4(c,1.); }`
    })
  );
  spin.add(core);

  /* ---------- атмосфера ---------- */
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 64, 64),
    new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vN; varying vec3 vV;
        void main(){ float f=dot(vN,vV); float a=pow(smoothstep(0.,-.56,f),4.);
          vec3 c=mix(vec3(.35,.55,1.),vec3(1.,.66,.38),.3); gl_FragColor=vec4(c,a*.6); }`
    })
  );
  world.add(atmo);

  /* ---------- суша точками ---------- */
  const bin = atob(window.LAND);
  const buf = new Int16Array(new Uint8Array([...bin].map(c => c.charCodeAt(0))).buffer);
  const n = buf.length / 2;
  const pos = new Float32Array(n * 3), rnd = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const v = ll(buf[i * 2 + 1] / 100, buf[i * 2] / 100, 1.0);
    pos.set([v.x, v.y, v.z], i * 3); rnd[i] = Math.random();
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dg.setAttribute('rnd', new THREE.BufferAttribute(rnd, 1));
  const dotU = { t: { value: 0 }, px: { value: renderer.getPixelRatio() }, size: { value: 1 }, intro: { value: reduced ? 1 : 0 } };
  const dots = new THREE.Points(dg, new THREE.ShaderMaterial({
    uniforms: dotU, transparent: true, depthWrite: false,
    vertexShader: `uniform float t; uniform float px; uniform float size; uniform float intro; attribute float rnd; varying float vA; varying float vR;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*position);
        float facing=dot(n,normalize(-mv.xyz)); vR=rnd;
        float appear=smoothstep(rnd*.8,rnd*.8+.2,intro);
        vA=smoothstep(-.15,.35,facing)*appear;
        gl_PointSize=size*px*(2.1+rnd*.9)*(4.4/-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float t; varying float vA; varying float vR;
      void main(){ vec2 p=gl_PointCoord-.5; float d=length(p); if(d>.5) discard;
        float tw=.75+.25*sin(t*1.6+vR*40.);
        vec3 c=mix(vec3(.62,.72,.92),vec3(1.,.86,.7),step(.93,vR));
        gl_FragColor=vec4(c,(1.-smoothstep(.28,.5,d))*vA*.85*tw); }`
  }));
  spin.add(dots);

  /* ---------- звёзды ---------- */
  const sn = 700, sp = new Float32Array(sn * 3);
  for (let i = 0; i < sn; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 20);
    sp.set([v.x, v.y, v.z], i * 3);
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x9fb2d9, size: 0.05, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(stars);

  /* ---------- Алматы ---------- */
  const HOME = { lat: 43.24, lon: 76.89 };
  const homeV = ll(HOME.lat, HOME.lon, 1.004);
  const pinTex = makeGlowTex();
  const homeGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: pinTex, color: 0xffc27a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  homeGlow.position.copy(homeV); homeGlow.scale.setScalar(0.16); spin.add(homeGlow);
  const ringGeo = new THREE.RingGeometry(0.03, 0.036, 48);
  const rings = [0, 1].map(k => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffc27a, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    m.position.copy(homeV); m.lookAt(homeV.clone().multiplyScalar(2)); spin.add(m); m.userData.k = k; return m;
  });

  /* ---------- маршруты ---------- */
  const arcMat = (col) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { t: { value: 0 }, draw: { value: reduced ? 1 : 0 }, hi: { value: 0 }, col: { value: new THREE.Color(col) }, off: { value: Math.random() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float t; uniform float draw; uniform float hi; uniform vec3 col; uniform float off; varying vec2 vUv;
      void main(){ float x=vUv.x; if(x>draw) discard;
        float base=.3+.4*hi;
        float h=fract(t*.22+off); float d=x-h; float head=exp(-d*d*900.)*1.4 + smoothstep(-.18,0.,d)*step(d,0.)*.55;
        float edge=1.-abs(vUv.y-.5)*2.;
        float a=(base+head*(.6+.6*hi))*smoothstep(0.,.5,edge)*smoothstep(0.,.03,x)*smoothstep(1.,.97,x);
        gl_FragColor=vec4(mix(col,vec3(1.),head*.35),a); }`
  });

  const arcs = {};
  window.DEST.forEach((d, i) => {
    const b = ll(d.lat, d.lon, 1.004);
    const a = homeV.clone();
    const dist = a.angleTo(b);
    const mid = a.clone().add(b).normalize().multiplyScalar(1 + 0.12 + dist * 0.22);
    const c1 = a.clone().lerp(mid, 0.66).normalize().multiplyScalar(mid.length() * 0.98);
    const c2 = b.clone().lerp(mid, 0.66).normalize().multiplyScalar(mid.length() * 0.98);
    const curve = new THREE.CubicBezierCurve3(a, c1, c2, b);
    const mat = arcMat(i % 3 === 2 ? '#7fb6ff' : '#ffb067');
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 0.0055, 6, false), mat);
    spin.add(tube);
    const end = new THREE.Sprite(new THREE.SpriteMaterial({ map: pinTex, color: 0xfff1de, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    end.position.copy(b); end.scale.setScalar(0.07); spin.add(end);
    arcs[d.id] = { mat, end, d, delay: 0.35 + i * 0.12 };
  });

  /* ---------- управление ---------- */
  let target = null;           // целевой угол поворота
  let rotY = -toRotY(HOME.lon) + 0.5, velY = 0, rotX = 0, active = null;
  let dragging = false, lastX = 0, lastY = 0, idle = 0;

  function toRotY(lon) { return (lon + 90) * Math.PI / 180; }

  canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; target = null; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    velY = dx * 0.006; rotY += velY; rotX = Math.max(-0.5, Math.min(0.5, rotX + dy * 0.004)); idle = 0;
  });
  const up = () => { dragging = false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  window.GLOBE = {
    focus(id) {
      const a = arcs[id]; if (!a) return;
      active = id; idle = 0;
      // повернуть так, чтобы середина между Алматы и точкой была к зрителю
      const midLon = (HOME.lon + a.d.lon) / 2;
      let tY = -toRotY(midLon);
      while (tY - rotY > Math.PI) tY -= Math.PI * 2;
      while (tY - rotY < -Math.PI) tY += Math.PI * 2;
      target = { y: tY, x: Math.max(-0.35, Math.min(0.35, ((HOME.lat + a.d.lat) / 2 - 25) * 0.012)) };
      velY = 0;
    },
    clear() { active = null; }
  };

  /* ---------- размер ---------- */
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 4.9 : 4.4;
    camera.updateProjectionMatrix();
    dotU.px.value = renderer.getPixelRatio();
  }
  new ResizeObserver(resize).observe(canvas); resize();

  /* ---------- цикл ---------- */
  let visible = true, raf = 0;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }).observe(canvas);
  const t0 = performance.now();
  function loop() {
    cancelAnimationFrame(raf);
    const step = () => {
      if (!visible) return;
      const t = (performance.now() - t0) / 1000;
      // интро
      if (!reduced) {
        dotU.intro.value = Math.min(1, t / 2.2);
        for (const k in arcs) {
          const a = arcs[k];
          a.mat.uniforms.draw.value = Math.min(1, Math.max(0, (t - 1.2 - a.delay) / 1.1));
        }
      }
      for (const k in arcs) {
        const a = arcs[k];
        a.mat.uniforms.t.value = t;
        const h = a.mat.uniforms.hi;
        h.value += ((active === k ? 1 : (active ? -0.4 : 0)) - h.value) * 0.08;
        a.end.material.opacity += ((a.mat.uniforms.draw.value >= 1 ? (active === k ? 1 : 0.55) : 0) - a.end.material.opacity) * 0.1;
        a.end.scale.setScalar(active === k ? 0.12 + Math.sin(t * 4) * 0.015 : 0.07);
      }
      dotU.t.value = t;
      rings.forEach(r => { const p = ((t * 0.6 + r.userData.k * 0.5) % 1); r.scale.setScalar(1 + p * 2.4); r.material.opacity = (1 - p) * 0.8; });
      homeGlow.scale.setScalar(0.15 + Math.sin(t * 2.4) * 0.015);

      if (target && !dragging) {
        rotY += (target.y - rotY) * 0.06; rotX += (target.x - rotX) * 0.06;
        if (Math.abs(target.y - rotY) < 0.002) target = null;
      } else if (!dragging) {
        idle += 1 / 60;
        velY *= 0.94;
        rotY += velY + (reduced ? 0 : (idle > 4 || !active ? 0.0012 : 0));
        if (!active) rotX *= 0.985;
      }
      spin.rotation.y = rotY;
      world.rotation.x = rotX;
      stars.rotation.y = rotY * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(step);
    };
    step();
  }
  document.documentElement.classList.add('ready3d');
  loop();
}

function makeGlowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,.85)');
  gr.addColorStop(0.45, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
