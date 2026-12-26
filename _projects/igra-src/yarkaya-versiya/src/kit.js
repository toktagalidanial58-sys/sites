import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const C = {
  cobalt: 0x2743f5, coral: 0xff5230, butter: 0xffc933, pink: 0xff8fc0, milk: 0xfff4ea,
  mint: 0x1fc49a, night: 0x1d0b33, sky: 0xbfe0ff, lilac: 0xe9d3ff, wood: 0xf3c79a,
};
export const BALLS = [C.coral, C.butter, C.pink, C.milk, C.cobalt, C.mint];
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const elastic = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + Math.pow(2, -9 * t) * Math.sin((t * 8 - .75) * 2.094) ;

const tmpC = new THREE.Color();
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();

/* Builder: many coloured primitives collapse into one mesh with vertex colours, so the whole park is a handful of draw calls. */
export class Build {
  constructor() { this.g = []; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    Array.isArray(s) ? S.set(...s) : S.setScalar(s);
    g.applyMatrix4(M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S));
    const n = g.attributes.position.count, a = new Float32Array(n * 3); tmpC.set(color);
    for (let i = 0; i < n; i++) { a[i * 3] = tmpC.r; a[i * 3 + 1] = tmpC.g; a[i * 3 + 2] = tmpC.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); this.g.push(g); return this;
  }
  box(w, h, d, c, x, y, z, rx, ry, rz, r) { return this.add(rbox(w, h, d, r), c, x, y, z, rx, ry, rz); }
  cyl(r1, r2, h, c, x, y, z, rx, ry, rz, seg = 24) { return this.add(new THREE.CylinderGeometry(r1, r2, h, seg), c, x, y, z, rx, ry, rz); }
  ball(r, c, x, y, z, s) { return this.add(new THREE.SphereGeometry(r, 20, 14), c, x, y, z, 0, 0, 0, s); }
  tor(r, t, c, x, y, z, rx = Math.PI / 2, ry, rz, arc) { return this.add(new THREE.TorusGeometry(r, t, 12, 40, arc), c, x, y, z, rx, ry, rz); }
  mesh(mat, cast = true) { const m = new THREE.Mesh(mergeGeometries(this.g), mat); m.castShadow = cast; m.receiveShadow = true; this.g = []; return m; }
}
export const rbox = (w, h, d, r = Math.min(w, h, d) * .28) => new RoundedBoxGeometry(w, h, d, 3, r);

export const toy = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: 0, envMapIntensity: .75, ...o });

/* Studio light for reflections, painted in code */
export function studio(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x9fb4d8);
  const add = (c, i, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  add(0xffffff, 7, 6, 6, 0, 9, 2); add(0xfff0dd, 5, 3, 7, 8, 3, 4); add(0xdfe8ff, 3, 3, 7, -8, 2, 3); add(0xffc7d8, 1.4, 14, 5, 0, -7, 0);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

/* Wooden peg people: a body, a round head, a cap. No faces. */
const SKIN = [0xf6cfa8, 0xe9b98c, 0xd9a273, 0xf3c39a];
export function peg(mat, body, cap, kind = 0, i = 0) {
  const b = new Build();
  const pts = [[0, 0], [.3, 0], [.36, .05], [.36, .14], [.3, .5], [.2, .74], [.12, .8], [0, .8]].map(p => new THREE.Vector2(...p));
  b.add(new THREE.LatheGeometry(pts, 22), body);
  b.ball(.31, SKIN[i % 4], 0, 1.02, 0);
  const half = new THREE.SphereGeometry(.335, 22, 10, 0, 6.29, 0, 1.45);
  if (kind === 0) { b.add(half, cap, 0, 1.04, 0, -.12); b.ball(.07, cap, 0, 1.39, -.03); }
  if (kind === 1) { b.add(half, 0x4a2a1b, 0, 1.04, -.02, -.35); b.ball(.14, 0x4a2a1b, -.32, 1.06, -.06); b.ball(.14, 0x4a2a1b, .32, 1.06, -.06); }
  if (kind === 2) { b.add(half, 0x2b1a14, 0, 1.04, -.02, -.4); b.cyl(0, .19, .42, cap, 0, 1.52, 0); b.ball(.06, C.milk, 0, 1.74, 0); }
  b.box(.1, .3, .1, body, -.31, .5, .02, 0, 0, -.5, .045); b.box(.1, .3, .1, body, .31, .5, .02, 0, 0, .5, .045);
  return b.mesh(mat);
}

export function inst(geo, mat, n, colors) {
  const m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false;
  if (colors) for (let i = 0; i < n; i++) m.setColorAt(i, tmpC.set(typeof colors === 'function' ? colors(i) : colors[i % colors.length]));
  return m;
}
export const put = (m, i, x, y, z, s = 1, rx = 0, ry = 0, rz = 0) => {
  Array.isArray(s) ? S.set(...s) : S.setScalar(s);
  m.setMatrixAt(i, M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S));
};

export const clk = { ms: 1 };
