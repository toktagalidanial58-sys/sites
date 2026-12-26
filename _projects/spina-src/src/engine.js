import * as T from 'three';
import { gunzipSync } from 'fflate';
const D = Math.PI / 180, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), st = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

function unpack(buf) {
  let u = new Uint8Array(buf); if (u[0] === 0x1f && u[1] === 0x8b) u = gunzipSync(u);
  const hl = new DataView(u.buffer, u.byteOffset).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + hl))), base = 4 + hl, out = {};
  for (const k in H) {
    const h = H[k], n = h.n, m = h.t * 3; let o = base + h.o; const pos = new Float32Array(n * 3), nor = new Int8Array(n * 3), idx = new Uint16Array(m);
    for (let a = 0; a < 3; a++) { let s = 0; for (let i = 0; i < n; i++) { s = (s + (u[o + i] | u[o + n + i] << 8)) & 65535; pos[i * 3 + a] = h.mn[a] + s / 65535 * h.sc[a]; } o += n * 2; }
    for (let a = 0; a < 3; a++) { for (let i = 0; i < n; i++) nor[i * 3 + a] = u[o + i] << 24 >> 24; o += n; }
    const ao = u.slice(o, o + n); o += n; let s = 0; for (let i = 0; i < m; i++) { const z = u[o + i] | u[o + m + i] << 8; s += (z >>> 1) ^ -(z & 1); idx[i] = s; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3, true)); g.setAttribute('ao', new T.BufferAttribute(ao, 1, true)); g.setIndex(new T.BufferAttribute(idx, 1)); g.computeBoundingSphere(); out[k] = g;
  }
  return out;
}
/* снизу вверх: L5…L1, T12…T1, C7…C1 : [модель, масштаб, полувысота тела, высота диска] */
const LV = [];
[1.05, 1.03, 1, .965, .93].forEach((s, i) => LV.push(['lum', s, 1.36, [1.15, 1.2, 1.1, 1, .9][i]]));
[1.27, 1.22, 1.16, 1.11, 1.07, 1.03, 1, .97, .95, .93, .93, .94].forEach((s, i) => LV.push(['tho', s, 1.12, [.72, .64, .58, .54, .5, .48, .46, .45, .44, .44, .44, .46][i]]));
LV.push(['cv7', 1.06, .74, .5]); [1.1, 1.06, 1.02, .98].forEach(s => LV.push(['cer', s, .68, .5])); LV.push(['ax2', 1, .8, .46], ['at1', 1, .28, 0]);
const N = LV.length;
/* углы между соседями: хорошая осанка и сутулая */
const GOOD = [-13, -12, -9, -7, -4, 0, 2, 3, 3.6, 4, 4.2, 4.2, 4, 3.6, 3, 2, .5, -4, -5, -5, -5, -4, -2, 0], BAD = [-6, -4, -2, -.6, 1, 2.6, 3.6, 4.2, 4.7, 5, 5, 4.8, 4.6, 4.4, 4, 3.4, 2.4, .5, -2.5, -5.5, -8.5, -11, -12, -7], SIDE = [2, 2.4, 1.6, .4, -.8, -1.6, -1.8, -1.6, -1.2, -.6, 0, .6, 1, 1.2, 1, .8, .4, 0, -.4, -.6, -.4, 0, 0, 0];

export async function createSpine(canvas, opt = {}) {
  const res = await fetch(opt.src || 'img/spine.bin?v=1'); if (!res.ok) throw new Error('model'); const G = unpack(await res.arrayBuffer());
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep }); R.setClearColor(0, 0);
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, 1, 600);
  /* студия: мягкие панели вместо картинки окружения */
  { const e = new T.Scene(), box = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    e.add(new T.Mesh(new T.SphereGeometry(40, 24, 16), new T.MeshBasicMaterial({ color: '#8d959b', side: 1 }))); box('#ffffff', 5.2, -14, 12, 12, 16, 18); box('#ffffff', 3.2, 0, 22, 0, 26, 18); box('#dfe9f2', 1.9, 18, 2, -6, 8, 26); box('#fff3e6', 1.1, -4, -16, 8, 26, 10); box('#23282c', 1, 14, -4, 14, 12, 16);
    const p = new T.PMREMGenerator(R); scene.environment = p.fromScene(e, .05).texture; scene.environmentIntensity = .62; p.dispose(); }
  const key = new T.DirectionalLight('#fff8ef', 3.0); key.castShadow = true; key.shadow.radius = 7; key.shadow.bias = -.0006; key.shadow.normalBias = .13; scene.add(key, key.target);
  const rim = new T.DirectionalLight('#dcebf7', .9); scene.add(rim, rim.target);
  const wall = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ color: '#2b3a45', opacity: .2 })); wall.receiveShadow = true; scene.add(wall);

  const U = { uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uR: { value: 4 }, uP: { value: 0 }, uT: { value: 0 }, uC: { value: new T.Color('#ff4b33') }, uBul: { value: 0 } };
  const NOI = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}`;
  const skin = (m, kind) => { m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float ao;varying float vAo;varying vec3 vO,vW;uniform float uBul;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${kind === 'bulge' ? 'vec2 q_=position.xz/vec2(2.42,1.72);float an_=dot(normalize(q_+1e-4),normalize(vec2(-.72,-.70)));float b_=uBul*smoothstep(.58,1.,an_)*smoothstep(.45,1.,length(q_))*(1.-.35*pow(abs(position.y)*2.,2.));transformed.xz+=normalize(vec2(-.66,-.75))*b_*1.0;transformed.y*=1.-.20*uBul*smoothstep(-.4,1.,an_);' : ''}vAo=ao;vO=position;`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vAo;varying vec3 vO,vW;uniform mat3 normalMatrix;uniform vec3 uA,uB,uC;uniform float uR,uP,uT;float pain_;${NOI}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {vec3 ba=uB-uA;float t_=clamp(dot(vW-uA,ba)/max(dot(ba,ba),1e-4),0.,1.);float d_=length(vW-uA-ba*t_)/uR;pain_=uP*exp(-d_*d_*1.6);
        ${kind === 'bone' ? `float n1=vn(vO*2.2),n2=vn(vO*9.),n3=vn(vO*24.);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.955,.925,.88),n1*.8);diffuseColor.rgb*=.975+.05*n2;
          diffuseColor.rgb*=1.-.13*smoothstep(.70,.86,n3)*smoothstep(.35,.7,n1);
          diffuseColor.rgb*=mix(vec3(.60,.47,.39),vec3(1.),smoothstep(.05,.85,vAo));`
        : `float l_=length(vO.xz/vec2(2.42,1.72));float f_=sin(l_*58.+vn(vO*3.)*2.5);diffuseColor.rgb*=.965+.035*f_;diffuseColor.rgb*=.94+.09*vn(vO*vec3(6.,16.,6.));`}
        diffuseColor.rgb=mix(diffuseColor.rgb,uC,clamp(pain_*.86,0.,.9));}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {vec3 g_;float e_=.035;${kind === 'bone' ? 'float s_=vn(vO*7.)*.7+vn(vO*19.)*.3;g_=vec3(vn((vO+vec3(e_,0,0))*7.)*.7+vn((vO+vec3(e_,0,0))*19.)*.3,vn((vO+vec3(0,e_,0))*7.)*.7+vn((vO+vec3(0,e_,0))*19.)*.3,vn((vO+vec3(0,0,e_))*7.)*.7+vn((vO+vec3(0,0,e_))*19.)*.3)-s_;normal=normalize(normal-normalMatrix*g_*.62);' : 'vec3 k_=vec3(9.,3.,9.);float s_=vn(vO*k_);g_=vec3(vn((vO+vec3(e_,0,0))*k_),vn((vO+vec3(0,e_,0))*k_),vn((vO+vec3(0,0,e_))*k_))-s_;normal=normalize(normal-normalMatrix*g_*.3);'}}`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        {float a_=mix(.18,1.,vAo);reflectedLight.indirectDiffuse*=a_;reflectedLight.indirectSpecular*=a_*a_;reflectedLight.directDiffuse*=mix(.62,1.,vAo);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.16,.085,.05)*(1.-vAo)*.5;}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uC*pain_*(.30+.10*sin(uT*2.1));`); }; m.customProgramCacheKey = () => kind; return m; };
  const bone = skin(new T.MeshPhysicalMaterial({ color: '#f7efe2', roughness: .56, metalness: 0, sheen: .35, sheenRoughness: .6, sheenColor: '#fff1e2', clearcoat: .10, clearcoatRoughness: .5 }), 'bone');
  const dm = { color: '#c9d6db', roughness: .34, clearcoat: .35, clearcoatRoughness: .35 }, disc = skin(new T.MeshPhysicalMaterial(dm), 'disc'), bulge = skin(new T.MeshPhysicalMaterial(dm), 'bulge');
  const nerveM = new T.MeshPhysicalMaterial({ color: '#f0d9a4', roughness: .38, clearcoat: .45, clearcoatRoughness: .3 }), painM = nerveM.clone();

  const root = new T.Group(), spin = new T.Group(); spin.add(root); scene.add(spin);
  const add = (g, m, par) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; par.add(o); return o; };
  const sac = new T.Group(); root.add(sac); add(G.sac, bone, sac);
  const V = LV.map(([k, s]) => { const g = new T.Group(); root.add(g); add(G[k], bone, g).scale.setScalar(s); return g; });
  const DS = LV.map(([k, s, , d], i) => { if (!d) return null; const m = add(G.dis, i === 1 ? bulge : disc, root); const w = k === 'lum' ? s : k === 'tho' ? s * .72 : s * .47; m.userData = { w, z: k === 'lum' ? s : k === 'tho' ? s * .84 : s * .52, d }; return m; });
  /* нервные корешки: по одному с каждой стороны на уровнях поясницы */
  const RP = [[.45, 1.6, -2.6], [.80, .3, -2.45], [1.25, -.75, -2.35], [1.85, -1.45, -2.2], [2.6, -2.05, -2.05], [3.3, -2.85, -1.9], [3.75, -3.8, -1.75]].map(a => new T.Vector3(...a));
  const rootGeo = (sg, push) => { const c = new T.CatmullRomCurve3(RP.map((p, i) => { const q = p.clone(); if (i > 1 && i < 5) { const w = [0, 0, .8, 1, .45][i]; q.x += push * w * .42; q.z -= push * w * .62; } q.x *= sg; return q; })); const S = 56, K = 14, fr = c.computeFrenetFrames(S), pos = [], id = []; for (let i = 0; i <= S; i++) { const t = i / S, p = c.getPoint(t); let r = (.20 + .12 * Math.exp(-(((t - .46) / .085) ** 2))) * (t > .95 ? Math.sqrt(Math.max(.0001, 1 - ((t - .95) / .05) ** 2)) : 1); r *= 1 - .24 * push * Math.exp(-(((t - .40) / .05) ** 2)); for (let j = 0; j <= K; j++) { const a = j / K * 6.28318, n = fr.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a)); pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); if (i < S && j < K) { const q = i * (K + 1) + j; id.push(q, q + K + 1, q + 1, q + 1, q + K + 1, q + K + 2); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(id); g.computeVertexNormals(); return g; };
  const nerves = new T.Group(); let hot; [0, 1, 2, 3].forEach(i => [1, -1].forEach(sg => { const h = i === 1 && sg === -1, m = add(rootGeo(sg, 0), h ? painM : nerveM, V[i]); m.scale.setScalar(LV[i][1]); m.visible = false; if (h) hot = m; nerves.userData[i + '_' + sg] = m; }));
  const cordM = add(new T.BufferGeometry(), nerveM, root); cordM.visible = false;

  const S = { post: 0, pain: 1, zone: 0, scol: 0, bulge: 0, nerve: 0, gap: 0, yaw: 120, pitch: 0, tx: 0, ty: 0, look: 'all', h: 80, sx: 0, sy: 0, thin: 0, op: .2, pr: 3.3 };
  const cur = { yaw: null }, pts = []; const v = new T.Vector3(), E = new T.Euler();
  function pose() {
    pts.length = 0; const P = S.post; let th = mix(13, 36, st(0, .4, P)) * D, z = 0; const p = new T.Vector3(0, 0, 0); sac.rotation.set(th - .62, 0, 0); sac.position.set(0, 0, 0);
    const up = (a, b) => new T.Vector3(-Math.sin(b), Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b)); p.addScaledVector(up(th, 0), 1.14);
    for (let i = 0; i < N; i++) {
      const [, s, hh, d0] = LV[i], t = st(0, 1, cl(P * 1.55 - i / (N - 1) * .55)), a = mix(BAD[i], GOOD[i], t) * D, b = (SIDE[i] * (1 - t) + S.scol * SIDE[i] * 3.6) * D; let d = d0 * (1 - .38 * S.thin * (i < 3 ? 1 : 0)); if (i === 1) d *= 1 - .30 * S.bulge + .22 * S.gap; else if (i < 4) d *= 1 + .14 * S.gap;
      const th2 = th + a, z2 = z + b; const mid = up((th + th2) / 2, (z + z2) / 2); const f = i === 0 ? -.15 : 0;
      if (DS[i]) { const m = DS[i]; m.position.copy(p).addScaledVector(mid, d / 2); m.rotation.set((th + th2) / 2, 0, (z + z2) / 2); m.scale.set(m.userData.w, d * 1.12 + .06, m.userData.z); }
      p.addScaledVector(mid, d); const u = up(th2, z2), h = hh * s; p.addScaledVector(u, h); V[i].position.copy(p); V[i].rotation.set(th2, i > 4 ? S.scol * SIDE[i] * 1.6 * D : 0, z2); pts.push(p.clone()); p.addScaledVector(u, h); th = th2; z = z2;
      if (i === N - 2) p.addScaledVector(u, .12);
    }
    root.position.set(0, 0, 0);
  }
  let lastB = -1, lastCord = '';
  function build() { for (const k in nerves.userData) nerves.userData[k].visible = S.nerve > .01; cordM.visible = S.nerve > .01;
    if (S.nerve > .01) { const b = Math.round(S.bulge * 40) / 40; if (b !== lastB) { hot.geometry.dispose(); hot.geometry = rootGeo(-1, b); lastB = b; } const k = S.post.toFixed(2) + S.gap.toFixed(1); if (k !== lastCord) { const c = []; for (let i = 6; i >= 0; i--) c.push(new T.Vector3(0, .2, -2.55 * LV[i][1] * (i > 4 ? .82 : 1)).applyEuler(V[i].rotation).add(V[i].position)); c.push(new T.Vector3(0, -.6, -2.2).applyEuler(sac.rotation)); cordM.geometry.dispose(); cordM.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(c), 60, .56, 18); lastCord = k; } painM.color.set('#f0d9a4').lerp(U.uC.value, S.bulge * .82); painM.emissive.copy(U.uC.value).multiplyScalar(S.bulge * .22); } }
  const ZON = [[0, 4], [5, 16], [17, 22]];
  const wp = (o, x = 0, y = 0, z = 0) => o.localToWorld(new T.Vector3(x, y, z));
  let W = 1, H = 1, dpr = 1;
  const api = { S, N, cam, R, G,
    size(w, h, d) { W = w; H = h; dpr = d; R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; const m = w * d > 1500 ? 2048 : 1536; if (key.shadow.mapSize.x !== m) { key.shadow.mapSize.set(m, m); key.shadow.map?.dispose(); key.shadow.map = null; } },
    render(t = 0) {
      pose(); build(); spin.rotation.set(0, S.yaw * D, 0); spin.updateMatrixWorld(true);
      /* куда смотрим */
      let c = v.set(0, 0, 0); if (S.look === 'all') { const a = pts[0], b = pts[N - 1]; c.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 2.5, (Math.min(...pts.map(q => q.z)) + Math.max(...pts.map(q => q.z))) / 2 - 1.2); } else if (Array.isArray(S.look)) { const [A, B, k] = S.look, get = q => q === 'all' ? new T.Vector3((pts[0].x + pts[N - 1].x) / 2, (pts[0].y + pts[N - 1].y) / 2 - 2.5, (Math.min(...pts.map(q => q.z)) + Math.max(...pts.map(q => q.z))) / 2 - 1.2) : q === 'disc' ? DS[1].position.clone().add(new T.Vector3(0, 0, -1.5)) : pts[Math.floor(q)].clone().lerp(pts[Math.min(N - 1, Math.ceil(q))], q % 1).add(new T.Vector3(0, 0, -1.6)); c = get(A).lerp(get(B), k); }
      c.applyMatrix4(spin.matrixWorld); const dist = S.h / 2 / Math.tan(cam.fov / 2 * D); E.set(-S.pitch * D, 0, 0); cam.position.copy(c).add(new T.Vector3(0, 0, dist).applyEuler(E)); cam.lookAt(c); cam.near = dist * .2; cam.far = dist + 90; cam.setViewOffset(W, H, -S.sx * W, S.sy * H, W, H); cam.updateProjectionMatrix();
      wall.position.set(c.x, c.y, -13); wall.material.opacity = S.op;
      const span = Math.max(21, Math.min(46, S.h * .62 + 7)); key.position.set(c.x - 30, c.y + 38, c.z + 58); key.target.position.copy(c); const sc = key.shadow.camera; sc.left = -span * 1.15; sc.right = span * 1.15; sc.top = span; sc.bottom = -span; sc.near = 5; sc.far = 170; sc.updateProjectionMatrix(); key.shadow.radius = S.h < 30 ? 9 : 5.5;
      rim.position.set(c.x + 40, c.y + 14, c.z - 30); rim.target.position.copy(c);
      const z = S.zone; if (z) { const [a, b] = ZON[z - 1]; U.uA.value.copy(pts[a]).add(v.set(0, 0, -1.4)).applyMatrix4(spin.matrixWorld); U.uB.value.copy(pts[b]).add(v.set(0, 0, -1.4)).applyMatrix4(spin.matrixWorld); U.uR.value = z === 3 ? 3.4 : 4.6; } else { if (S.nerve > .5) U.uA.value.copy(wp(DS[1], -1.75, 0, -1.5)); else U.uA.value.copy(DS[1].position).add(v.set(0, 0, -.9)).applyMatrix4(spin.matrixWorld); U.uB.value.copy(U.uA.value); U.uR.value = S.pr; }
      U.uP.value = S.pain; U.uBul.value = S.bulge; U.uT.value = t; R.render(scene, cam);
    },
    mark(k) { const p = k === 'bone' ? wp(V[1], -2.0, .3, .9) : k === 'disc' ? wp(DS[1], -2.2, 0, .5) : wp(hot, -2.75, -2.2, -2.0); p.project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2]; },
    pick(x, y) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), cam); const h = r.intersectObjects(V, true)[0]; if (!h) return 0; const i = V.indexOf(h.object.parent); return i < 5 ? 1 : i < 17 ? 2 : 3; },
  }; return api;
}
