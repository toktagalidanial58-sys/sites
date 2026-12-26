import * as THREE from 'three';
import { C, BALLS, Build, rbox, toy, peg, inst, put, rnd, clamp, lerp, smooth, elastic, clk } from './kit.js';

const small = () => innerWidth < 760;
const TAU = Math.PI * 2;

/* ============ 1. The name, built from play balls ============ */
export function nameScene(env, name) {
  const g = new THREE.Group(); g.position.y = 200;
  const N = small() ? 950 : 1500;
  const mat = new THREE.MeshPhysicalMaterial({ roughness: .38, clearcoat: 1, clearcoatRoughness: .08 });
  const m = inst(new THREE.SphereGeometry(1, small() ? 14 : 20, small() ? 10 : 14), mat, N, i => BALLS[i % 6]);
  g.add(m);
  const p = new Float32Array(N * 3), v = new Float32Array(N * 3), home = new Float32Array(N * 3), r = new Float32Array(N), dl = new Float32Array(N), sw = new Float32Array(N);
  let used = 0, born = 0;
  const ring = new Build().tor(4.1, .85, C.coral, 0, 0, 0, 0).tor(5.1, .4, C.milk, 0, 0, -.25, 0).mesh(toy()); ring.position.z = -15; g.add(ring);
  const col = new THREE.Color();

  function layout(vw, vh, top) {
    /* sample the word on a hidden canvas, one ball per grid cell */
    const words = name.toUpperCase().split(/\s+/), cv = document.createElement('canvas'), x = cv.getContext('2d', { willReadFrequently: true });
    let lines = [words.join(' ')];
    if (vw < vh * 1.15 && words.length > 1) {
      lines = []; const max = Math.max(...words.map(w => w.length), 7);
      for (const w of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + w).length <= max) lines[lines.length - 1] = l + ' ' + w; else lines.push(w); }
      lines = lines.slice(0, 4);
    }
    const F = 160, LH = F * .93; x.font = '900 ' + F + 'px Rubik';
    const w = Math.max(...lines.map(l => x.measureText(l).width)); cv.width = Math.ceil(w + 24); cv.height = Math.ceil(LH * lines.length + 40);
    x.font = '900 ' + F + 'px Rubik'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    lines.forEach((l, i) => x.fillText(l, cv.width / 2, F * .8 + i * LH + 6));
    const d = x.getImageData(0, 0, cv.width, cv.height).data, at = (a, b) => d[(Math.floor(b) * cv.width + Math.floor(a)) * 4 + 3] > 120;
    let st = 7, pts = [];
    for (; st < 40; st += .5) { pts = []; let row = 0; for (let b = st / 2; b < cv.height; b += st * .87, row++) for (let a = (row % 2 ? st / 2 : 0) + 1; a < cv.width; a += st) if (at(a, b)) pts.push([a, b]); if (pts.length <= N * .93) break; }
    const k = Math.min(vw * .9 / cv.width, vh * .4 / cv.height), W = cv.width * k, H = cv.height * k;
    used = pts.length;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      if (i < used) {
        const q = pts[i]; home[j] = q[0] * k - W / 2; home[j + 1] = H / 2 - q[1] * k + top; home[j + 2] = rnd(-.12, .12); r[i] = st * k * .56;
        const li = Math.min(lines.length - 1, Math.floor(q[1] / LH)); col.set([C.milk, C.butter, C.pink, C.milk][li]);
        if (Math.random() < .1) col.set(BALLS[(i * 7) % 3]); m.setColorAt(i, col); dl[i] = q[0] / cv.width * .9 + rnd(.35);
      } else { home[j] = rnd(-vw * .6, vw * .6); home[j + 1] = (i % 3 ? 1 : -1) * (H * .5 + rnd(.8, Math.max(1.2, i % 3 ? vh * .5 - top - H * .5 : 2.2))) + top; home[j + 2] = rnd(-9, -3); r[i] = rnd(.12, .42); m.setColorAt(i, col.set(BALLS[i % 5])); dl[i] = rnd(1.2); }
      sw[i] = rnd(TAU);
      if (!born) { p[j] = home[j] + rnd(-3, 3); p[j + 1] = vh * .7 + rnd(18); p[j + 2] = rnd(-4, 4); }
    }
    m.instanceColor.needsUpdate = true;
    if (!born) born = clk.ms;
  }
  let boom = 0;
  return {
    g, layout, bg: C.cobalt, burst(x, y) { boom = 1; for (let i = 0; i < N; i++) { const j = i * 3, dx = p[j] - x, dy = p[j + 1] - y, d = Math.hypot(dx, dy) + .4, f = 13 / (d + .8); v[j] += dx / d * f + rnd(-1, 1); v[j + 1] += dy / d * f + rnd(-1, 1); v[j + 2] += rnd(-2, 7) * f * .16; } },
    settle() { for (let i = 0; i < N * 3; i++) { p[i] = home[i]; v[i] = 0; } born = 1; },
    update(t, dt, pr, ptr) {
      const age = (clk.ms - born) / 1000, out = smooth(.3, 1, pr), kS = lerp(46, 2, out), h = Math.min(dt, .033);
      for (let i = 0; i < N; i++) {
        const j = i * 3; let tx = home[j], ty = home[j + 1], tz = home[j + 2];
        if (i >= used) { ty += Math.sin(t * .6 + sw[i]) * .6; tx += Math.cos(t * .4 + sw[i]) * .4; }
        else if (out < .02) tz += Math.sin(t * 1.6 - home[j] * .55) * .16;
        if (out > 0) { const a = sw[i] + out * 5 + t * .5, R = 5.5 + (i % 9) * .75; tx = lerp(tx, Math.cos(a) * R, out); ty = lerp(ty, Math.sin(a) * R, out); tz = lerp(tz, (i % 40) * .75 - 12, out); }
        if (age > dl[i]) {
          v[j] += (tx - p[j]) * kS * h; v[j + 1] += (ty - p[j + 1]) * kS * h; v[j + 2] += (tz - p[j + 2]) * kS * h;
          if (ptr && out < .3 && i < used) { const dx = p[j] - ptr.x, dy = p[j + 1] - ptr.y, d2 = dx * dx + dy * dy; if (d2 < 3.2) { const f = (1 - d2 / 3.2) * 95 * h, d = Math.sqrt(d2) + .05; v[j] += dx / d * f; v[j + 1] += dy / d * f; v[j + 2] += f * .8; } }
          const da = Math.exp(-6.4 * h); v[j] *= da; v[j + 1] *= da; v[j + 2] *= da;
          p[j] += v[j] * h; p[j + 1] += v[j + 1] * h; p[j + 2] += v[j + 2] * h;
        }
        put(m, i, p[j], p[j + 1], p[j + 2], r[i]);
      }
      m.instanceMatrix.needsUpdate = true; ring.rotation.z = t * .2; ring.scale.setScalar(Math.max(.001, elastic((pr - .1) / .5)));
    },
  };
}

/* ============ 2. Inside the slide ============ */
export function tubeScene() {
  const g = new THREE.Group(); g.position.y = 200;
  const pts = []; pts.push([0, 0, -14], [0, 0, -24], [0, -1, -34]);
  for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU * 2.1; pts.push([Math.sin(a) * 9 * Math.min(1, i / 4), -2 - i * 1.9 - Math.sin(i * .9) * 1.2, -44 - (1 - Math.cos(a)) * 9 - i * 1.2]); }
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal');
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { t: { value: 0 }, c0: { value: new THREE.Color(C.coral) }, c1: { value: new THREE.Color(C.pink) }, c2: { value: new THREE.Color(C.butter) }, c3: { value: new THREE.Color(C.cobalt) }, sky: { value: new THREE.Color(0xfffaf0) }, cam: { value: 0 } },
    vertexShader: `varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec2 vU;varying vec3 vN,vP;uniform float t,cam;uniform vec3 c0,c1,c2,c3,sky;
    void main(){float s=vU.x*46.;float id=floor(s),f=fract(s);float k=mod(id,4.);
      vec3 c=k<1.?c0:k<2.?c1:k<3.?c2:c0;if(mod(id,8.)>6.5)c=c3;
      vec3 V=normalize(cameraPosition-vP);float nv=abs(dot(normalize(vN),V));
      float seam=1.-smoothstep(0.,.035,min(f,1.-f));
      float fl=.5+.5*cos((vU.y)*6.2831);
      c*=.62+.38*smoothstep(0.,1.,fl);
      c+=pow(1.-nv,2.2)*vec3(1.,.8,.7)*.3;
      vec2 q=vec2((f-.5)*1.45,(fract(vU.y*6.+id*.5)-.5)*1.);float d=length(q);
      float port=mod(id,2.)<.5?1.-smoothstep(.245,.27,d):0.;float rim=mod(id,2.)<.5?(1.-smoothstep(.34,.36,d))*(1.-port):0.;
      c=mix(c,c*.72,rim);c=mix(c,sky*1.08,port);
      c=mix(c,vec3(1.,.96,.9),seam*.85);
      float pulse=1.-smoothstep(0.,.02,abs(vU.x-cam-.045-.012*sin(t*3.)));c+=pulse*vec3(.35,.28,.2);
      float d3=distance(cameraPosition,vP);c=mix(c,vec3(1.,.78,.6),smoothstep(14.,46.,d3)*.75);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
  });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 420, 3, 36), mat));
  const n = 46, balls = inst(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ roughness: .2 }), n, i => BALLS[(i * 5) % 6]); g.add(balls);
  const seed = [...Array(n)].map(() => [rnd(), rnd(TAU), rnd(.25, .55), rnd(.6, 1.4)]);
  const end = new THREE.Mesh(new THREE.CircleGeometry(3.4, 40), new THREE.MeshBasicMaterial({ color: 0xfffaf2, side: 2 })); const e = curve.getPointAt(1); end.position.copy(e); end.lookAt(curve.getPointAt(.99)); g.add(end);
  const fr = curve.computeFrenetFrames(200, false), P = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const at = (u, a, R, o) => { u = clamp(u, 0, .999); curve.getPointAt(u, o); curve.getTangentAt(u, T); B.crossVectors(T, UP).normalize(); const Up = new THREE.Vector3().crossVectors(B, T); return o.addScaledVector(B, Math.cos(a) * R).addScaledVector(Up, Math.sin(a) * R); };
  return {
    g, curve, bg: C.coral,
    cam(u, pos, look) { at(u, -Math.PI / 2, .9, pos); at(Math.min(.999, u + .035), -Math.PI / 2, .7, look); pos.y += 200; look.y += 200; },
    update(t, dt, u) {
      mat.uniforms.t.value = t; mat.uniforms.cam.value = u;
      for (let i = 0; i < n; i++) { const s = seed[i], q = u + .012 + ((s[0] + t * .035 * s[3]) % 1) * .16 - .01, a = -Math.PI / 2 + Math.sin(t * s[3] * 2 + s[1]) * 1.25; at(q, a, 2.95 - s[2], P); put(balls, i, P.x, P.y, P.z, q < u + .02 || q > .99 ? .0001 : s[2], t * 3, i, 0); }
      balls.instanceMatrix.needsUpdate = true;
    },
  };
}

/* ============ 3. The play park ============ */
export function parkScene() {
  const g = new THREE.Group(), mat = toy(), parts = [], pegs = [];
  const zone = (mesh, d, x = 0, y = 0, z = 0) => { const h = new THREE.Group(); h.position.set(x, y, z); h.add(mesh); h.userData.d = d; g.add(h); parts.push(h); return h; };
  /* base */
  const base = new Build();
  const prof = [[0, -1.6], [14.2, -1.6], [15.2, -1.2], [15.5, -.6], [15.2, -.08], [14.8, 0], [0, 0]].map(p => new THREE.Vector2(...p));
  base.add(new THREE.LatheGeometry(prof, 80), C.milk).tor(13.1, .09, C.cobalt, 0, .06, 0).tor(12.3, .09, C.cobalt, 0, .06, 0);
  for (let i = 0; i < 64; i++) { const a = i / 64 * TAU; base.box(1.25, .07, .2, 0xc9b6ee, Math.cos(a) * 12.7, .04, Math.sin(a) * 12.7, 0, -a, 0, .03); }
  base.cyl(4.7, 4.7, .06, C.lilac, 5.2, .03, 5, 0, 0, 0, 48).cyl(4.6, 4.6, .06, 0xffd9c9, -5.4, .035, -3.2, 0, 0, 0, 48).cyl(4.2, 4.2, .06, 0xd3efe2, 6, .03, -5.2, 0, 0, 0, 48).cyl(3.9, 3.9, .06, 0xfff0b8, -5.6, .03, 6, 0, 0, 0, 48);
  zone(base.mesh(mat, false), 0);

  /* tower: three floors */
  const TX = -5.4, TZ = -3.2, cols = [C.coral, C.butter, C.cobalt];
  for (let f = 0; f < 3; f++) {
    const b = new Build(), y = f * 3;
    for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) { b.cyl(.2, .2, 3.1, C.milk, x, 1.5, z); b.ball(.27, cols[f], x, 2.95, z); }
    b.box(4.9, .34, 4.9, cols[f], 0, 2.9, 0);
    if (f) { b.box(4, 1, .14, [0, C.pink, C.mint][f], 0, .75, -2, 0, 0, 0, .06); b.box(.14, 1, 4, [0, C.cobalt, C.coral][f], -2, .75, 0, 0, 0, 0, .06); for (let k = -4; k <= 4; k++) b.cyl(.035, .035, 1.05, C.milk, k * .42, .7, 2); b.cyl(.06, .06, 4, C.butter, 0, 1.25, 2, 0, 0, Math.PI / 2); }
    else { b.box(1.5, 2.2, .3, C.pink, -1, 1.1, -2, 0, 0, 0, .14); for (let k = 0; k < 6; k++) b.cyl(.06, .06, 1.5, C.butter, 2.35, .45 + k * .45, 0, Math.PI / 2); }
    zone(b.mesh(mat), .1 + f * .11, TX, y, TZ);
  }
  const roof = new Build(); roof.add(new THREE.SphereGeometry(2.75, 40, 18, 0, TAU, 0, Math.PI / 2), C.coral, 0, 2.3, 0); roof.cyl(2.85, 2.85, .3, C.milk, 0, 2.3, 0, 0, 0, 0, 40);
  for (const [x, z] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]]) roof.cyl(.15, .15, 2.2, C.milk, x, 1.1, z);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; roof.ball(.32, C.butter, Math.cos(a) * 1.95, 4.2, Math.sin(a) * 1.95); }
  roof.ball(.55, C.butter, 0, 5.35, 0); zone(roof.mesh(mat), .43, TX, 9, TZ);

  /* helter-skelter slide around the tower into the pit */
  const sp = [new THREE.Vector3(TX + 2.2, 9.7, TZ)]; for (let i = 0; i <= 22; i++) { const a = -i / 22 * TAU * 1.45; sp.push(new THREE.Vector3(TX + Math.cos(a) * 4.3, 9.4 - i * .31, TZ - Math.sin(a) * 4.3)); }
  sp.push(new THREE.Vector3(-.6, 2, 2.6), new THREE.Vector3(1.4, 1.5, 3.6)); const sc = new THREE.CatmullRomCurve3(sp);
  const slide = new THREE.Mesh(new THREE.TubeGeometry(sc, 220, .82, 20), new THREE.MeshStandardMaterial({ color: C.cobalt, roughness: .12, transparent: true, opacity: .5, side: 2, depthWrite: false })); slide.castShadow = true;
  zone(slide, .5);
  const rings = new Build(), qq = new THREE.Quaternion(), ee = new THREE.Euler(); for (let i = 0; i <= 17; i++) { const u = i / 17, p = sc.getPointAt(u); qq.setFromUnitVectors(new THREE.Vector3(0, 0, 1), sc.getTangentAt(u)); ee.setFromQuaternion(qq); rings.tor(.85, .1, i % 2 ? C.milk : C.butter, p.x, p.y, p.z, ee.x, ee.y, ee.z); }
  zone(rings.mesh(mat), .54);

  /* ball pit */
  const PX = 5.2, PZ = 5, pit = new Build(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; pit.box(1.72, 1.25, .75, i % 2 ? C.pink : C.milk, Math.cos(a) * 3.75, .62, Math.sin(a) * 3.75, 0, -a + Math.PI / 2, 0, .3); }
  zone(pit.mesh(mat), .3, PX, 0, PZ);
  const nb = small() ? 420 : 700, pb = inst(new THREE.SphereGeometry(.27, 12, 9), new THREE.MeshStandardMaterial({ roughness: .24 }), nb, i => BALLS[(i * 7 + (i >> 3)) % 6]); pb.receiveShadow = true; const pbh = zone(pb, .38, PX, 0, PZ);
  const ps = []; for (let i = 0; i < nb; i++) { const a = i * 2.39996, R = Math.sqrt((i % (nb / 2)) / (nb / 2)) * 3.3; ps.push([Math.cos(a) * R, (i < nb / 2 ? .45 : .8) + rnd(.12), Math.sin(a) * R, rnd(TAU), 0]); }

  /* trampolines */
  const tr = []; const TC = [C.coral, C.cobalt, C.butter, C.pink];
  for (let i = 0; i < 4; i++) {
    const b = new Build(); b.box(3.3, .5, .55, TC[i], 0, .55, 1.38, 0, 0, 0, .2).box(3.3, .5, .55, TC[i], 0, .55, -1.38, 0, 0, 0, .2).box(.55, .5, 2.4, TC[i], 1.38, .55, 0, 0, 0, 0, .2).box(.55, .5, 2.4, TC[i], -1.38, .55, 0, 0, 0, 0, .2);
    for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) b.cyl(.09, .09, .5, C.milk, x, .25, z);
    const x = 6 + (i % 2 ? 1.75 : -1.75), z = -5.2 + (i > 1 ? 1.75 : -1.75), h = zone(b.mesh(mat), .24 + i * .05, x, 0, z);
    const mg = new THREE.PlaneGeometry(2.3, 2.3, 12, 12); mg.rotateX(-Math.PI / 2); const mt = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ color: 0x2a1748, roughness: .6 })); mt.position.y = .68; mt.receiveShadow = true; h.add(mt); tr.push({ h, mg, x, z, ph: i * .77 });
  }

  /* soft maze: arches, tunnels, blocks */
  const mz = new Build(); const arch = (x, z, ry, c) => { mz.tor(1.05, .34, c, x, .35, z, 0, ry, 0, Math.PI); mz.cyl(.34, .34, .4, c, x - Math.cos(ry) * 1.05, .2, z + Math.sin(ry) * 1.05); mz.cyl(.34, .34, .4, c, x + Math.cos(ry) * 1.05, .2, z - Math.sin(ry) * 1.05); };
  arch(-5.6, 8.6, 0, C.coral); arch(-7.7, 7.2, 1, C.butter); arch(-8, 5, 1.6, C.cobalt); arch(-3.2, 7.2, -1, C.pink); arch(-3, 5, 1.55, C.mint);
  mz.box(1.5, 1, 1.5, C.mint, -5.6, .5, 6, 0, .4, 0, .3).box(1, .9, 1, C.butter, -5.5, 1.42, 6, 0, .1, 0, .26).cyl(0, .62, 1, C.coral, -5.5, 2.35, 6, 0, .4, 0, 4).cyl(.55, .55, 1.6, C.pink, -6.6, .55, 3.7, 0, 0, Math.PI / 2).box(1.2, .6, .9, C.cobalt, -4.3, .3, 3.7, 0, .3, 0, .24).ball(.5, C.butter, -7.1, .5, 8.9);
  zone(mz.mesh(mat), .33);

  /* sign balls and trees */
  const tree = (x, z, s, c) => { const b = new Build(); b.cyl(.12, .16, 1, C.wood, 0, .5, 0).ball(.75, c, 0, 1.5, 0).ball(.5, c, .5, 1.15, .1).ball(.45, c, -.45, 1.25, .1); const h = zone(b.mesh(mat), .5 + rnd(.1), x, 0, z); h.children[0].scale.setScalar(s); };
  tree(1, -9, 1.3, C.mint); tree(2.6, -9.4, .9, 0x7fdcae); tree(-1.2, 9.6, 1.1, C.mint); tree(10.5, 0, 1.2, 0x7fdcae); tree(-10.6, 1.4, 1, C.mint); tree(-9.7, -6, .8, 0x7fdcae);

  /* little train */
  const train = []; const car = (c, i) => { const b = new Build(); b.box(1.5, .5, 1, c, 0, .52, 0, 0, 0, 0, .2); for (const [x, z] of [[-.45, .5], [.45, .5], [-.45, -.5], [.45, -.5]]) b.cyl(.26, .26, .16, C.night, x, .28, z, Math.PI / 2).cyl(.12, .12, .2, C.butter, x, .28, z, Math.PI / 2); if (!i) { b.cyl(.42, .42, .95, C.coral, .25, 1, 0, 0, 0, Math.PI / 2).box(.65, 1.1, .95, C.cobalt, -.45, 1.2, 0, 0, 0, 0, .12).box(.85, .18, 1.15, C.butter, -.45, 1.82, 0, 0, 0, 0, .08).cyl(.2, .13, .5, C.butter, .5, 1.6, 0).ball(.14, C.milk, .78, 1, 0); } const h = zone(b.mesh(mat), .52 + i * .03); h.userData.train = i; train.push(h); };
  [C.coral, C.butter, C.pink, C.cobalt].forEach(car);
  const steam = inst(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), 9); g.add(steam);

  /* people */
  const add = (parent, body, cap, kind, i, s, fn) => { const p = peg(mat, body, cap, kind, i); p.scale.setScalar(s); const h = new THREE.Group(); h.add(p); parent.add(h); pegs.push({ h, p, fn, kick: 0, ph: i * 1.7 }); return h; };
  tr.forEach((q, i) => add(q.h, [C.butter, C.pink, C.cobalt, C.mint][i], [C.coral, C.butter, C.pink, C.cobalt][i], i % 3, i, .95, 'jump'));
  [[-1.2, .6, 0], [1.3, 1.1, 1], [.4, -1.5, 2]].forEach(([x, z, k], i) => { const h = add(pbh, [C.coral, C.mint, C.butter][i], [C.cobalt, C.pink, C.coral][i], k, i + 1, .85, 'splash'); h.position.set(x, .45, z); });
  [0, 1, 2].forEach(i => add(g, [C.pink, C.butter, C.coral][i], [C.cobalt, C.mint, C.milk][i], i, i, .62, 'slide'));
  [0, 1].forEach(i => add(g, [C.cobalt, C.coral][i], [C.butter, C.pink][i], i, i + 2, .72, 'run'));
  train.slice(1).forEach((h, i) => { const q = add(h, [C.mint, C.coral, C.butter][i], [C.pink, C.cobalt, C.coral][i], (i + 1) % 3, i, .72, 'ride'); q.position.y = .7; });
  [[-6.3, 6.4, 0], [-4.4, 3.2, 1]].forEach(([x, dy, k], i) => { const h = add(g, [C.butter, C.pink][i], [C.cobalt, C.coral][i], k, i, .8, 'wave'); h.position.set(x, dy - .1, -2.2); });
  const run = new THREE.CatmullRomCurve3([[-5.6, 8.6], [-7.7, 7.2], [-8, 5], [-6.8, 2.6], [-4.4, 2.6], [-3, 5], [-3.2, 7.2]].map(p => new THREE.Vector3(p[0], 0, p[1])), true);

  const P = new THREE.Vector3(), T = new THREE.Vector3();
  let ripple = null;
  return {
    g, bg: C.sky, pegs, splash(x, z) { ripple = { x: x - PX, z: z - PZ, t: 0 }; },
    update(t, dt, grow) {
      for (const h of parts) { const k = elastic((grow - h.userData.d) / .42), s = Math.max(.0001, k); h.scale.set(s, s, s); if (h.userData.d === 0) h.scale.setScalar(Math.max(.0001, smooth(0, .22, grow))); }
      train.forEach((h, i) => { const a = -t * .32 + i * .142; h.position.set(Math.cos(a) * 12.7, .06, Math.sin(a) * 12.7); h.rotation.y = -a + Math.PI / 2; });
      for (let i = 0; i < 9; i++) { const u = (t * .55 + i / 9) % 1, a = -t * .32 - .03 + u * .22; put(steam, i, Math.cos(a) * 12.7 + Math.sin(i * 9.1) * u * .8, 2 + u * 2.6 + Math.cos(i * 5) * .15, Math.sin(a) * 12.7, grow > .8 ? (.14 + u * .5) * smooth(1, .6, u) * smooth(0, .1, u) + .0001 : .0001); } steam.instanceMatrix.needsUpdate = true;
      if (ripple) { ripple.t += dt; if (ripple.t > 1.6) ripple = null; }
      for (let i = 0; i < nb; i++) { const b = ps[i]; let y = b[1] + Math.sin(t * 1.7 + b[3]) * .035; if (ripple) { const d = Math.hypot(b[0] - ripple.x, b[2] - ripple.z), w = ripple.t * 5 - d; if (w > 0 && w < 2.4) y += Math.sin(w / 2.4 * Math.PI) * 1.3 * (1 - ripple.t / 1.6); } put(pb, i, b[0], y, b[2]); }
      pb.instanceMatrix.needsUpdate = true;
      const push = [];
      pegs.forEach((q, i) => {
        q.kick = Math.max(0, q.kick - dt * .9); const k = q.kick;
        if (q.fn === 'jump') { const n = pegs.indexOf(q), T1 = 1.15, u = (t / T1 + q.ph * .37) % 1, hgt = 2.1 + k * 3.2, y = 4 * u * (1 - u) * hgt; const land = Math.max(0, 1 - Math.min(u, 1 - u) * 12); push[n] = land; q.h.position.y = .72 + y - land * .28; q.p.scale.set(.95 * (1 + land * .2), .95 * (1 - land * .28 + Math.sin(u * Math.PI) * .07), .95 * (1 + land * .2)); q.h.rotation.x = Math.floor(t / T1 + q.ph * .37) % 3 === 0 || k ? smooth(.15, .85, u) * TAU : 0; q.h.rotation.y = t * .5 + i; }
        if (q.fn === 'splash') { q.h.position.y = .42 + Math.abs(Math.sin(t * 2 + q.ph)) * .3 + Math.sin(k * Math.PI) * 2; q.h.rotation.z = Math.sin(t * 2 + q.ph) * .18; q.h.rotation.y = t * .4 + q.ph + k * 6; }
        if (q.fn === 'slide') { const u = (t * .13 + i * .333) % 1, e = Math.pow(u, 1.35); sc.getPointAt(e, P); sc.getTangentAt(e, T); q.h.position.copy(P); q.h.position.y -= .5; q.h.rotation.set(0, Math.atan2(T.x, T.z), 0); q.p.rotation.x = -1.05; q.h.visible = grow > .95 && u < .985; }
        if (q.fn === 'run') { const u = (t * .055 + (i % 2) * .5) % 1; run.getPointAt(u, P); run.getTangentAt(u, T); q.h.position.set(P.x, Math.abs(Math.sin(t * 8 + i)) * .16 + Math.sin(k * Math.PI) * 1.6, P.z); q.h.rotation.set(.12, Math.atan2(T.x, T.z), Math.sin(t * 8 + i) * .12); q.h.visible = grow > .9; }
        if (q.fn === 'wave') { q.h.rotation.z = Math.sin(t * 5 + i) * .14; q.p.position.y = Math.abs(Math.sin(t * 5 + i)) * .12 + Math.sin(k * Math.PI) * 1.4; q.h.visible = grow > .8; }
        if (q.fn === 'ride') { q.h.rotation.x = Math.sin(t * 6 + i) * .06; q.p.position.y = Math.sin(k * Math.PI) * 1.6; q.h.rotation.y = Math.PI / 2 + k * 6; }
      });
      tr.forEach((q, i) => { const a = q.mg.attributes.position, d = push[i] || 0; if (q.last === d) return; q.last = d; for (let j = 0; j < a.count; j++) { const r2 = Math.hypot(a.getX(j), a.getZ(j)); a.setY(j, -d * .42 * Math.max(0, 1 - r2 / 1.15)); } a.needsUpdate = true; });
    },
  };
}

/* ============ 4. Birthday cake ============ */
export const THEMES = [
  { k: 'space', a: 0x4a35d9, b: 0xff8fc0, c: 0xffc933, bg: 0x140a36 },
  { k: 'ocean', a: 0x1aa7c9, b: 0xfff4ea, c: 0xff5230, bg: 0x05283f },
  { k: 'jungle', a: 0x1fa56f, b: 0xffc933, c: 0xff7a3d, bg: 0x0b2a1f },
  { k: 'circus', a: 0xff5230, b: 0xfff4ea, c: 0x2743f5, bg: 0x36091d },
];
export function cakeScene() {
  const g = new THREE.Group(); g.position.y = -120; let mat = toy({ roughness: .42 });
  const table = new Build(); table.add(new THREE.LatheGeometry([[0, -.5], [6.6, -.5], [6.9, -.3], [6.9, -.1], [6.6, 0], [0, 0]].map(p => new THREE.Vector2(...p)), 72), 0xfff1f4); const tm = table.mesh(mat); g.add(tm);
  const plate = new Build().add(new THREE.LatheGeometry([[0, 0], [2.7, 0], [3.35, .22], [3.3, .3], [2.6, .12], [0, .12]].map(p => new THREE.Vector2(...p)), 60), C.butter).mesh(toy({ metalness: .55, roughness: .28 })); g.add(plate);
  const cake = new THREE.Group(); cake.position.y = .12; g.add(cake);
  const flameMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } },
    vertexShader: `attribute float on;varying vec2 u;varying float o,i;void main(){u=uv;o=on;i=float(gl_InstanceID);vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*vec2(1.,1.)*on;gl_Position=projectionMatrix*c;}`,
    fragmentShader: `varying vec2 u;varying float o,i;uniform float t;void main(){vec2 p=u*2.-1.;p.x+=sin(t*9.+i*2.+u.y*4.)*.13*(u.y);float w=.34*smoothstep(-.75,-.35,p.y)*(1.-smoothstep(-.35,.8,p.y));float core=(1.-smoothstep(w*.25,w+.002,abs(p.x)))*step(.004,w);float halo=exp(-dot(p,p)*3.2)*.5;vec3 c=mix(vec3(1.,.42,.1),vec3(1.,.95,.7),core*(1.-smoothstep(-.4,.7,p.y)));gl_FragColor=vec4(c*(core*1.5+halo)*o,1.);}` });
  const F = 12, fg = new THREE.PlaneGeometry(1.25, 1.7); const on = new THREE.InstancedBufferAttribute(new Float32Array(F), 1); fg.setAttribute('on', on); const flames = new THREE.InstancedMesh(fg, flameMat, F); flames.frustumCulled = false; g.add(flames);
  const light = new THREE.PointLight(0xffa24d, 90, 30, 1.7); light.position.set(0, 7, 1.5); g.add(light);
  const smoke = inst(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xcfc3e6, transparent: true, opacity: .35, depthWrite: false }), F * 5); g.add(smoke);
  const cn = 320, conf = inst(new THREE.PlaneGeometry(.2, .32), new THREE.MeshStandardMaterial({ side: 2, roughness: .5 }), cn, i => BALLS[i % 6]); g.add(conf); const cs = [...Array(cn)].map(() => ({ p: [0, -99, 0], v: [0, 0, 0], r: rnd(TAU) }));
  const hats = [], gifts = []; const st = { age: 5, guests: 12, theme: 0 }; let candles = [], topY = 0, topper, lit = 1, blown = 0, key = '';
  for (let i = 0; i < 24; i++) { const b = new Build(); const c = BALLS[i % 6]; b.cyl(0, .36, .85, c, 0, .43, 0).ball(.13, C.milk, 0, .9, 0).tor(.36, .06, C.milk, 0, .05, 0); const m = b.mesh(mat); const a = i / 24 * TAU + .13, R = i % 2 ? 5.75 : 4.75; m.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); m.rotation.z = -.1; m.userData.s = 0; g.add(m); hats.push(m); }
  for (let i = 0; i < 6; i++) { const b = new Build(), s = [2, 1.5, 2.4, 1.7, 1.3, 2][i]; b.box(s, s * .85, s, BALLS[(i + 1) % 6], 0, s * .42, 0, 0, 0, 0, .14).box(s * 1.03, s * .87, .26, BALLS[(i + 3) % 6], 0, s * .42, 0, 0, 0, 0, .06).box(.26, s * .87, s * 1.03, BALLS[(i + 3) % 6], 0, s * .42, 0, 0, 0, 0, .06).tor(.28, .1, BALLS[(i + 3) % 6], -.25, s * .95, 0, 0, 0, .5).tor(.28, .1, BALLS[(i + 3) % 6], .25, s * .95, 0, 0, 0, -.5); const m = b.mesh(mat); const a = Math.PI + i / 5 * Math.PI; m.position.set(Math.cos(a) * 9, -2.6, Math.sin(a) * 6 - 2); m.rotation.y = i; g.add(m); gifts.push(m); }
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshStandardMaterial({ color: 0x3a2466, roughness: .9 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.6; floor.receiveShadow = true; g.add(floor);

  function topMesh(k, th) {
    const b = new Build();
    if (k === 0) { b.ball(.75, th.c, 0, .95, 0).tor(1.15, .1, th.b, 0, .95, 0, 1.25, .25).cyl(.05, .05, .5, C.milk, 0, .1, 0).ball(.18, C.milk, 1, 1.75, -.2); }
    if (k === 1) { b.add(new THREE.SphereGeometry(.95, 28, 14, 0, TAU, Math.PI / 2, Math.PI / 2), th.c, 0, .95, 0, 0, 0, 0, [1.1, .8, .6]).cyl(.05, .05, 1.8, C.wood, 0, 1.6, 0).cyl(0, .75, 1.3, C.milk, .03, 1.75, 0, 0, 0, 0, 3).ball(.12, C.butter, 0, 2.55, 0); }
    if (k === 2) { for (let i = 0; i < 5; i++) b.cyl(.13 - i * .012, .15 - i * .012, .4, 0x9a6237, Math.sin(i * .3) * .12, .2 + i * .33, 0); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; b.add(new THREE.SphereGeometry(.5, 14, 10), i % 2 ? 0x1fc49a : 0x12875a, Math.cos(a) * .55 + .12, 1.78, Math.sin(a) * .55, 0, -a, -.42, [1.35, .16, .42]); } b.ball(.13, th.c, .2, 1.6, .15).ball(.13, th.c, .02, 1.58, .2); }
    if (k === 3) { for (let i = 0; i < 10; i++) { b.add(new THREE.ConeGeometry(1, 1, 4, 1, false, i / 10 * TAU, TAU / 10), i % 2 ? C.milk : C.coral, 0, 1.35, 0); b.add(new THREE.CylinderGeometry(.82, .82, .85, 4, 1, false, i / 10 * TAU, TAU / 10), i % 2 ? C.coral : C.milk, 0, .43, 0); } b.ball(.15, C.butter, 0, 1.92, 0); }
    return b.mesh(mat);
  }
  function build() {
    const th = THEMES[st.theme], tiers = st.guests > 18 ? 3 : st.guests > 9 ? 2 : 1, k = tiers + '|' + st.theme; if (k !== key) {
      key = k; for (const c of [...cake.children]) { c.traverse(o => o.geometry && o.geometry.dispose()); cake.remove(c); }
      let y = 0; for (let i = 0; i < tiers; i++) {
        const R = [[2.1], [2.35, 1.6], [2.5, 1.85, 1.2]][tiers - 1][i], H = tiers === 1 ? 2 : tiers === 2 ? 1.6 : 1.35, b = new Build(), col = [th.a, th.b, th.a][i], cream = [th.b, th.c, th.b][i];
        b.add(new THREE.LatheGeometry([[0, 0], [R - .1, 0], [R, .1], [R, H - .22], [R - .07, H - .07], [R - .22, H], [0, H]].map(p => new THREE.Vector2(...p)), 64), col);
        b.add(new THREE.LatheGeometry([[0, H + .1], [R - .15, H + .1], [R + .03, H], [R + .06, H - .14], [R - .02, H - .2], [0, H - .2]].map(p => new THREE.Vector2(...p)), 64), cream);
        const n = Math.round(R * 7); for (let j = 0; j < n; j++) { const a = j / n * TAU, l = .28 + ((j * 7) % 5) * .13; b.add(new THREE.CapsuleGeometry(.15, l, 5, 10), cream, Math.cos(a) * (R - .01), H - .16 - l / 2, Math.sin(a) * (R - .01)); }
        const m2 = Math.round(R * 8); for (let j = 0; j < m2; j++) { const a = j / m2 * TAU; b.ball(.17, j % 2 ? th.c : C.milk, Math.cos(a) * (R + .02), .13, Math.sin(a) * (R + .02)); }
        for (let j = 0; j < R * 20; j++) { const a = j * 2.4, yy = .4 + (j * .37 % 1) * (H - 1); if (H - yy > .75) b.add(new THREE.CapsuleGeometry(.035, .12, 3, 6), BALLS[j % 4], Math.cos(a) * (R + .01), yy, Math.sin(a) * (R + .01), j, a, j * .7); }
        const h = new THREE.Group(); h.add(b.mesh(mat)); h.position.y = y; h.userData.b = clk.ms + i * 130; cake.add(h); y += H;
      }
      topY = y; topper = new THREE.Group(); const tp = topMesh(st.theme, th); tp.scale.setScalar(tiers === 3 ? .78 : .95); topper.add(tp); topper.position.y = y + .08; topper.userData.b = clk.ms + tiers * 130 + 80; cake.add(topper); candles = [];
    }
    const Rt = [1.65, 1.2, .92][tiers - 1]; const n = st.age; candles.forEach(c => { c.traverse(o => o.geometry && o.geometry.dispose()); cake.remove(c); }); candles = [];
    /* with many candles on a small tier, the rest stand on the plate rim of the tier below */
    const cap = Math.max(4, Math.floor(Rt * 6)); for (let i = 0; i < n; i++) { const b = new Build(), c = BALLS[(i * 5 + 1) % 6]; b.cyl(.075, .075, .72, c, 0, .36, 0, 0, 0, 0, 12); for (let j = 0; j < 3; j++) b.tor(.078, .022, C.milk, 0, .15 + j * .2, 0, Math.PI / 2 + .35); b.cyl(.014, .014, .12, 0x3a2030, 0, .78, 0, 0, 0, 0, 6); const m = b.mesh(mat); const a = i / n * TAU + Math.PI / 2; m.position.set(Math.cos(a) * Rt, topY + .08, Math.sin(a) * Rt); m.userData.b = clk.ms + (candles.length * 45); cake.add(m); candles.push(m); }
    lit = 1; blown = 0;
  }
  build();
  const W = new THREE.Vector3();
  return {
    g, st, bgc: new THREE.Color(THEMES[0].bg), floor, set(o) { Object.assign(st, o); build(); }, get blown() { return blown > 0; }, height: () => topY,
    blow() { if (blown) { build(); return false; } blown = clk.ms; return true; },
    update(t, dt) {
      const now = clk.ms; flameMat.uniforms.t.value = t; let alive = 0;
      cake.children.forEach(c => { if (c.userData.b) { const k = elastic((now - c.userData.b) / 850); c.scale.setScalar(Math.max(.001, k)); } });
      cake.rotation.y = t * .16; if (topper) topper.rotation.y = -t * .5;
      const bt = blown ? (now - blown) / 1000 : -1;
      for (let i = 0; i < F; i++) { const c = candles[i]; let o = 0; if (c) { const off = blown ? smooth(i * .09, i * .09 + .22, bt) : 0; o = (now > c.userData.b + 500 ? 1 : 0) * (1 - off); alive += o; c.updateWorldMatrix(true, false); W.set(0, 1.12, 0).applyMatrix4(c.matrixWorld); W.y += 120; put(flames, i, W.x, W.y, W.z, 1); for (let k = 0; k < 5; k++) { const q = blown ? bt - i * .09 - k * .13 : -1, u = q / 1.5; put(smoke, i * 5 + k, W.x + Math.sin(q * 3 + i + k) * .22, W.y - .2 + u * 2.4, W.z, u > 0 && u < 1 ? Math.sin(u * Math.PI) * .2 : .0001); } } else { put(flames, i, 0, -99, 0, .001); for (let k = 0; k < 5; k++) put(smoke, i * 5 + k, 0, -99, 0, .0001); } on.array[i] = o; }
      on.needsUpdate = true; flames.instanceMatrix.needsUpdate = true; smoke.instanceMatrix.needsUpdate = true;
      const ratio = candles.length ? alive / candles.length : 0; lit = lerp(lit, ratio, .2);
      const party = blown ? smooth(1.5, 1.9, bt) : 0; light.intensity = (90 + Math.sin(t * 13) * 7 + Math.sin(t * 21) * 5) * lit + party * 60; light.color.set(party ? 0xffe0f0 : 0xffa24d); light.position.y = topY + 4;
      if (blown && bt > 1.5 && !this.fired) { this.fired = 1; cs.forEach((c, i) => { const s = i % 2 ? 1 : -1; c.p = [s * 7, 0, 1]; const a = rnd(.5, 1.25); const V = rnd(9, 19); c.v = [-s * Math.cos(a) * V * .8, Math.sin(a) * V, rnd(-4, 4)]; }); } if (!blown) this.fired = 0;
      cs.forEach((c, i) => { if (c.p[1] < -60) return put(conf, i, 0, -99, 0, .001); c.v[1] -= 12 * dt; const dr = Math.exp(-1.6 * dt); c.v[0] *= dr; c.v[1] = Math.max(c.v[1] * Math.exp(-.5 * dt), -2.6); c.v[2] *= dr; for (let k = 0; k < 3; k++) c.p[k] += c.v[k] * dt; if (c.p[1] < -2.5) c.p[1] = -99; c.r += dt * 6; put(conf, i, c.p[0] + Math.sin(c.r) * .3, c.p[1], c.p[2], 1, c.r, c.r * .7, i); }); conf.instanceMatrix.needsUpdate = true;
      const need = Math.min(24, Math.round(st.guests * 24 / 30)); hats.forEach((h, i) => { const want = ((i * 7) % 24) < need ? 1 : 0; h.userData.v = ((h.userData.v || 0) + (want - h.userData.s) * 160 * dt) * Math.exp(-11 * dt); h.userData.s += h.userData.v * dt; h.scale.setScalar(Math.max(.001, h.userData.s)); if (party) h.position.y = Math.abs(Math.sin(t * 5 + i)) * .5 * Math.max(0, 1 - (bt - 1.5) / 5); });
      this.dark = 1 - party * .55; this.party = party; this.bgc.lerp(W2.set(THEMES[st.theme].bg), .08); floor.material.color.copy(this.bgc).multiplyScalar(2.1);
    }, fired: 0, dark: 1, party: 0,
  };
}
const W2 = new THREE.Color();

/* ============ 5. Balloons ============ */
export function airScene() {
  const g = new THREE.Group(); g.position.y = -240; const n = small() ? 26 : 44;
  const pr = [[0, -1.28], [.1, -1.3], [.07, -1.18], [.42, -.85], [.8, -.32], [.98, .2], [.9, .66], [.58, 1], [.25, 1.12], [0, 1.14]].map(p => new THREE.Vector2(...p));
  const b = inst(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(26), 26), new THREE.MeshPhysicalMaterial({ roughness: .16, clearcoat: .6, clearcoatRoughness: .1 }), n, i => [C.coral, C.butter, C.cobalt, C.milk, C.mint][i % 5]);
  const s = inst(new THREE.CylinderGeometry(.012, .012, 4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), n); g.add(b, s);
  const o = [...Array(n)].map((_, i) => ({ x: rnd(-13, 13), z: rnd(-13, 1), u: i / n, s: rnd(.8, 1.5), v: rnd(.018, .034), dx: 0, vx: 0 }));
  return { g, bg: 0xff9cc6, update(t, dt, pr2, ptr) { o.forEach((q, i) => { q.u = (q.u + q.v * dt) % 1; const y = -14 + q.u * 30; if (ptr) { const d = q.x + q.dx - ptr.x, e = y - ptr.y; if (d * d + e * e < 7) q.vx += Math.sign(d || 1) * 14 * dt; } q.vx += -q.dx * 2 * dt; q.vx *= Math.exp(-1.4 * dt); q.dx += q.vx * dt; const x = q.x + q.dx + Math.sin(t * .7 + i) * .4, r = Math.sin(t * .9 + i) * .09 - q.vx * .08; put(b, i, x, y, q.z, q.s, 0, i, r); put(s, i, x + Math.sin(r) * 3.2 * q.s, y - 3.2 * q.s, q.z, [1, q.s, 1], 0, 0, r); }); b.instanceMatrix.needsUpdate = s.instanceMatrix.needsUpdate = true; } };
}

/* ============ 6. Toy city with the pin ============ */
export function cityScene() {
  const g = new THREE.Group(); g.position.y = -360; const mat = toy(); const b = new Build();
  b.box(34, 1, 34, 0xd8efdf, 0, -.5, 0, 0, 0, 0, .45);
  const pal = [C.milk, 0xffd9c9, C.lilac, 0xffe9a8, 0xcfe0ff, C.pink];
  for (let i = -3; i <= 3; i++) { b.box(33, .06, 1.5, 0x9aa6c9, 0, .03, i * 4.6 + 2.3, 0, 0, 0, .02); b.box(1.5, .06, 33, 0x9aa6c9, i * 4.6 + 2.3, .035, 0, 0, 0, 0, .02); }
  let k = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { if (!i && !j) continue; k++; const x = i * 4.6, z = j * 4.6; if (k % 7 === 0) { for (const [a, c] of [[-.7, -.6], [.8, .3], [-.3, .9]]) b.cyl(.09, .12, .7, C.wood, x + a, .35, z + c).ball(.62, C.mint, x + a, 1.15, z + c); continue; } const h = 1.2 + (k * 37 % 10) / 10 * 3.4 * (j < 0 ? 1.25 : .75); b.box(2.5, h, 2.5, pal[k % 6], x, h / 2, z, 0, 0, 0, .28); for (let q = .6; q < h - .4; q += .7) b.box(1.8, .26, 2.54, k % 2 ? 0x6f83c9 : 0xffffff, x, q, z, 0, 0, 0, .05); if (k % 3 === 0) b.box(1, .4, 1, C.coral, x, h + .1, z, 0, 0, 0, .12); }
  for (let i = 0; i < 9; i++) { const x = -20 + i * 5, h = 9 + (i * 5 % 4) * 2.4; b.cyl(0, 6, h, 0x7f9be8, x, h / 2 - 1, -23 - (i % 2) * 2, 0, i, 0, 7).cyl(0, 2.3, h * .385, 0xffffff, x, h * .81 - .95, -23 - (i % 2) * 2, 0, i, 0, 7); }
  g.add(b.mesh(mat));
  const v = new Build(); v.box(3, 1.5, 3, C.coral, 0, .75, 0, 0, 0, 0, .3).box(2.2, 1, 2.2, C.butter, 0, 1.9, 0, 0, 0, 0, .26).add(new THREE.SphereGeometry(1, 28, 12, 0, TAU, 0, Math.PI / 2), C.cobalt, 0, 2.35, 0).box(.8, 1, .2, C.milk, 0, .55, 1.48, 0, 0, 0, .1); const venue = v.mesh(mat); g.add(venue);
  const pin = new THREE.Group(), pb = new Build(); pb.add(new THREE.LatheGeometry([[0, -2], [.35, -1.35], [1, -.45], [1.25, .3], [1.05, .95], [.6, 1.3], [0, 1.42]].map(p => new THREE.Vector2(...p)), 36), C.coral).ball(.55, C.milk, 0, .28, .82); pin.add(pb.mesh(mat)); g.add(pin);
  const cars = [C.butter, C.cobalt, C.coral, C.milk, C.mint, C.pink].map((c, i) => { const q = new Build(); q.box(1.15, .36, .62, c, 0, .3, 0, 0, 0, 0, .15).box(.62, .32, .54, 0xdbe8ff, -.04, .58, 0, 0, 0, 0, .12); for (const [x, z] of [[-.34, .28], [.34, .28], [-.34, -.28], [.34, -.28]]) q.cyl(.14, .14, .1, C.night, x, .16, z, Math.PI / 2, 0, 0, 14); const m = q.mesh(mat); g.add(m); return { m, a: i, l: (i % 5 - 2) * 4.6 + 2.3, h: i % 2, v: rnd(1.8, 3.2) }; });
  const rp = [[-13, 11.5], [-6.9, 11.5], [-6.9, 2.3], [-2.3, 2.3], [-.2, 2.3]], dots = inst(new THREE.SphereGeometry(.2, 12, 10), new THREE.MeshStandardMaterial({ color: C.coral, roughness: .4 }), 40); g.add(dots);
  const L = []; let sum = 0; for (let i = 1; i < rp.length; i++) { const d = Math.hypot(rp[i][0] - rp[i - 1][0], rp[i][1] - rp[i - 1][1]); L.push([sum, d]); sum += d; }
  return { g, bg: C.sky, update(t) {
    pin.position.y = 6 + Math.abs(Math.sin(t * 2.2)) * 1.1; const sq = 1 - Math.max(0, .12 - Math.abs(Math.sin(t * 2.2))) * 1.6; pin.scale.set(2 - sq, sq, 2 - sq); pin.rotation.y = Math.sin(t * .8) * .5; venue.scale.y = 1 - (1 - sq) * .4;
    cars.forEach(c => { const p = ((t * c.v + c.a * 9) % 34) - 17, d = c.a % 4 < 2 ? 1 : -1; if (c.h) { c.m.position.set(p * d, .05, c.l + .32 * d); c.m.rotation.y = d > 0 ? 0 : Math.PI; } else { c.m.position.set(c.l + .32 * d, .05, p * d); c.m.rotation.y = d > 0 ? -Math.PI / 2 : Math.PI / 2; } });
    for (let i = 0; i < 40; i++) { const s = (i + (t * 1.3) % 1) / 40 * sum; let k2 = L.findIndex(q => s <= q[0] + q[1]); if (k2 < 0) k2 = L.length - 1; const u = (s - L[k2][0]) / L[k2][1]; put(dots, i, lerp(rp[k2][0], rp[k2 + 1][0], u), .3, lerp(rp[k2][1], rp[k2 + 1][1], u), .7 + .45 * Math.max(0, Math.sin(t * 3 - i * .35))); } dots.instanceMatrix.needsUpdate = true;
  } };
}

/* ============ 7. Final ball pit with real collisions ============ */
export function pitScene() {
  const g = new THREE.Group(); g.position.y = -480; const N = small() ? 170 : 430, R = .62;
  const m = inst(new THREE.SphereGeometry(R, 22, 16), new THREE.MeshPhysicalMaterial({ roughness: .38, clearcoat: 1, clearcoatRoughness: .08 }), N, i => BALLS[(i * 7 + (i >> 2)) % 6]); m.castShadow = m.receiveShadow = true; g.add(m);
  const p = new Float32Array(N * 3), o = new Float32Array(N * 3); let W = 10, H = 10, D = 2.4, ready = 0, wake = 0;
  const cell = R * 2, head = new Int32Array(4096), next = new Int32Array(N);
  const hash = (a, b, c) => ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791)) & 4095;
  return {
    g, bg: C.cobalt,
    size(w, h) { W = w / 2; H = h; if (!ready) { for (let i = 0; i < N; i++) { const j = i * 3; p[j] = o[j] = rnd(-W + R, W - R); p[j + 1] = o[j + 1] = rnd(2, 46); p[j + 2] = o[j + 2] = rnd(-D, D); } ready = 1; } },
    enter() { if (wake) return; wake = 1; },
    fountain() { for (let i = 0; i < N; i++) { const j = i * 3; if (Math.random() < .75) { o[j + 1] = p[j + 1] - rnd(.35, .85); o[j] = p[j] + rnd(-.12, .12); } } },
    push(x, y, vx, vy) { for (let i = 0; i < N; i++) { const j = i * 3, dx = p[j] - x, dy = p[j + 1] - y, d = Math.hypot(dx, dy); if (d < 2.6) { const f = (1 - d / 2.6); o[j] -= clamp(vx * .35, -.5, .5) * f + dx / (d + .1) * .05 * f; o[j + 1] -= clamp(vy * .35, -.5, .5) * f + .1 * f; } } },
    update(t, dt, tilt = 0) {
      const steps = 2, h = 1 / 120, G = -26 * h * h;
      for (let s = 0; s < steps; s++) {
        for (let i = 0; i < N; i++) { const j = i * 3; for (let k = 0; k < 3; k++) { let v = (p[j + k] - o[j + k]) * .996; v = clamp(v, -.55, .55); o[j + k] = p[j + k]; p[j + k] += v; } p[j + 1] += G; p[j] += tilt * h * h * 14; }
        for (let it = 0; it < 3; it++) {
          head.fill(-1); for (let i = 0; i < N; i++) { const j = i * 3, q = hash(Math.floor(p[j] / cell), Math.floor(p[j + 1] / cell), Math.floor(p[j + 2] / cell)); next[i] = head[q]; head[q] = i; }
          for (let i = 0; i < N; i++) { const j = i * 3, a = Math.floor(p[j] / cell), b = Math.floor(p[j + 1] / cell), c = Math.floor(p[j + 2] / cell);
            for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (let q = head[hash(a + x, b + y, c + z)]; q >= 0; q = next[q]) if (q > i) { const l = q * 3, dx = p[l] - p[j], dy = p[l + 1] - p[j + 1], dz = p[l + 2] - p[j + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < cell * cell && d2 > 1e-6) { const d = Math.sqrt(d2), f = (cell - d) / d * .5; p[j] -= dx * f; p[j + 1] -= dy * f; p[j + 2] -= dz * f; p[l] += dx * f; p[l + 1] += dy * f; p[l + 2] += dz * f; } }
            if (p[j] < -W + R) p[j] = -W + R; if (p[j] > W - R) p[j] = W - R; if (p[j + 1] < R) { p[j + 1] = R; o[j] += (p[j] - o[j]) * .1; } if (p[j + 2] < -D) p[j + 2] = -D; if (p[j + 2] > D) p[j + 2] = D; }
        }
      }
      for (let i = 0; i < N; i++) { const j = i * 3; put(m, i, p[j], p[j + 1], p[j + 2]); } m.instanceMatrix.needsUpdate = true;
    },
  };
}
