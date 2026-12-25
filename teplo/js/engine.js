/* 3D-дом: свой движок на WebGL2, без библиотек */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
const look = (e, t) => { const z = norm(sub(e, t)), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
const persp = (f, a, n, r, sx, sy) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, -sx, -sy, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]); };
const ortho = (s, n, f) => new Float32Array([1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);
const inv = m => { const o = new Float32Array(16), a = m; const b = []; b[0] = a[0] * a[5] - a[1] * a[4]; b[1] = a[0] * a[6] - a[2] * a[4]; b[2] = a[0] * a[7] - a[3] * a[4]; b[3] = a[1] * a[6] - a[2] * a[5]; b[4] = a[1] * a[7] - a[3] * a[5]; b[5] = a[2] * a[7] - a[3] * a[6]; b[6] = a[8] * a[13] - a[9] * a[12]; b[7] = a[8] * a[14] - a[10] * a[12]; b[8] = a[8] * a[15] - a[11] * a[12]; b[9] = a[9] * a[14] - a[10] * a[13]; b[10] = a[9] * a[15] - a[11] * a[13]; b[11] = a[10] * a[15] - a[11] * a[14];
  const d = 1 / (b[0] * b[11] - b[1] * b[10] + b[2] * b[9] + b[3] * b[8] - b[4] * b[7] + b[5] * b[6]);
  o[0] = (a[5] * b[11] - a[6] * b[10] + a[7] * b[9]) * d; o[1] = (a[2] * b[10] - a[1] * b[11] - a[3] * b[9]) * d; o[2] = (a[13] * b[5] - a[14] * b[4] + a[15] * b[3]) * d; o[3] = (a[10] * b[4] - a[9] * b[5] - a[11] * b[3]) * d; o[4] = (a[6] * b[8] - a[4] * b[11] - a[7] * b[7]) * d; o[5] = (a[0] * b[11] - a[2] * b[8] + a[3] * b[7]) * d; o[6] = (a[14] * b[2] - a[12] * b[5] - a[15] * b[1]) * d; o[7] = (a[8] * b[5] - a[10] * b[2] + a[11] * b[1]) * d; o[8] = (a[4] * b[10] - a[5] * b[8] + a[7] * b[6]) * d; o[9] = (a[1] * b[8] - a[0] * b[10] - a[3] * b[6]) * d; o[10] = (a[12] * b[4] - a[13] * b[2] + a[15] * b[0]) * d; o[11] = (a[9] * b[2] - a[8] * b[4] - a[11] * b[0]) * d; o[12] = (a[5] * b[7] - a[4] * b[9] - a[6] * b[6]) * d; o[13] = (a[0] * b[9] - a[1] * b[7] + a[2] * b[6]) * d; o[14] = (a[13] * b[1] - a[12] * b[3] - a[14] * b[0]) * d; o[15] = (a[8] * b[3] - a[9] * b[1] + a[10] * b[0]) * d; return o; };

/* материалы: 0 снег, 1 голая стена, 2 крыша, 3 стекло, 4 рама, 5 дерево/дверь, 6 ель, 7 цоколь, 9 утеплитель, 10 фасад, 11 сосулька, 13 дома города, 14 земля города, 15 офис, 16 маршрут */
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function builder() {
  const L = [[], [], [], [], []];
  const tri = (l, P, N, U, m, d) => P.forEach((p, i) => L[l].push(...p, ...(Array.isArray(N[0]) ? N[i] : N), ...U[i], m, ...d));
  const quad = (l, a, b, c, d, n, ua, m, dir) => { const [u0, v0, u1, v1] = ua; tri(l, [a, b, c], n, [[u0, v0], [u1, v0], [u1, v1]], m, dir); tri(l, [a, c, d], n, [[u0, v0], [u1, v1], [u0, v1]], m, dir); };
  /* брус по трём полуосям */
  const box = (l, c, X, Y, Z, m, dir = [0, 0, 0]) => { const f = (n, a, b) => { const o = add(c, n), p = (i, j) => add(add(o, a, i), b, j), w = Math.hypot(...a), h = Math.hypot(...b); quad(l, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), norm(n), [-w, -h, w, h], m, dir); }; const g = v => v.map(k => -k); f(Z, X, Y); f(g(Z), g(X), Y); f(X, g(Z), Y); f(g(X), Z, Y); f(Y, X, g(Z)); f(g(Y), X, Z); };
  const bx = (l, x0, y0, z0, x1, y1, z1, m, dir) => box(l, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], m, dir);
  return { L, tri, quad, box, bx };
}
export const H = 5.2, RG = 8.1, W = 4, D = 3, AX = 8.2, AH = 3;
function houseMesh() {
  const B = builder(), { tri, quad, box, bx } = B, Y = [0, 1, 0];
  function wall(l, O, N, w, h, holes, off, th, m, ext, v0 = 0, gable = 0) {
    const U = cross(Y, N), P = (u, v, d) => add(add(add(O, U, u), Y, v), N, off + d), dir = l ? N : [0, 0, 0], nU = U.map(k => -k);
    const us = [...new Set([-ext, w + ext, ...holes.flatMap(k => [k[0], k[2]])])].sort((a, b) => a - b), vs = [...new Set([v0, h, ...holes.flatMap(k => [k[1], k[3]])])].filter(v => v >= v0).sort((a, b) => a - b);
    for (let i = 0; i < us.length - 1; i++) for (let j = 0; j < vs.length - 1; j++) {
      const a = us[i], b = us[i + 1], c = vs[j], d = vs[j + 1], mu = (a + b) / 2, mv = (c + d) / 2; if (holes.some(k => mu > k[0] && mu < k[2] && mv > k[1] && mv < k[3])) continue;
      quad(l, P(a, c, th), P(b, c, th), P(b, d, th), P(a, d, th), N, [a, c, b, d], m, dir);
      if (l) quad(l, P(b, c, 0), P(a, c, 0), P(a, d, 0), P(b, d, 0), N.map(k => -k), [a, c, b, d], m, dir);
    }
    const lo = l === 2 ? -.17 : l ? 0 : -.16;
    holes.forEach(([a, c, b, d]) => { if (d <= v0) return; c = Math.max(c, v0); quad(l, P(a, c, th), P(a, c, lo), P(a, d, lo), P(a, d, th), U, [0, c, .2, d], m, dir); quad(l, P(b, c, lo), P(b, c, th), P(b, d, th), P(b, d, lo), nU, [0, c, .2, d], m, dir); quad(l, P(a, d, lo), P(b, d, lo), P(b, d, th), P(a, d, th), [0, -1, 0], [a, 0, b, .2], m, dir); quad(l, P(a, c, th), P(b, c, th), P(b, c, lo), P(a, c, lo), Y, [a, 0, b, .2], m, dir); });
    if (l) { const a = -ext, b = w + ext; quad(l, P(a, v0, 0), P(a, v0, th), P(a, h, th), P(a, h, 0), nU, [0, v0, .2, h], m, dir); quad(l, P(b, v0, th), P(b, v0, 0), P(b, h, 0), P(b, h, th), U, [0, v0, .2, h], m, dir); if (!gable) quad(l, P(a, h, th), P(b, h, th), P(b, h, 0), P(a, h, 0), Y, [a, 0, b, .2], m, dir); }
    if (gable) { tri(l, [P(0, h, th), P(w, h, th), P(w / 2, gable, th)], N, [[0, h], [w, h], [w / 2, gable]], m, dir); if (l) { const s = norm([0, w / 2, 0]); [[w, w / 2, h, gable, 1], [w / 2, 0, gable, h, -1]].forEach(([a, b, c, d, k]) => { const n = norm(add([0, w / 2, 0], U, k * (gable - h))); quad(l, P(a, c, th), P(a, c, 0), P(b, d, 0), P(b, d, th), n, [0, 0, .2, 3], m, dir); }); } }
    return P;
  }
  function win(O, N, a, c, b, d, mull = 1, door = 0) {
    const U = cross(Y, N), P = (u, v, k) => add(add(add(O, U, u), Y, v), N, k), f = .055;
    const bar = (u0, v0, u1, v1, k = -.08) => box(0, P((u0 + u1) / 2, (v0 + v1) / 2, k), U.map(q => q * (u1 - u0) / 2), [0, (v1 - v0) / 2, 0], N.map(q => q * .045), 4);
    if (door) { box(0, P((a + b) / 2, (c + d) / 2, -.1), U.map(q => q * (b - a) / 2), [0, (d - c) / 2, 0], N.map(q => q * .04), 5); if (door === 1) box(0, P(b - .16, 1.15, -.02), U.map(q => q * .02), [0, .42, 0], N.map(q => q * .025), 4); return; }
    quad(0, P(a, c, -.12), P(b, c, -.12), P(b, d, -.12), P(a, d, -.12), N, [a, c, b, d], 3, [0, 0, 0]);
    bar(a, c, b, c + f); bar(a, d - f, b, d); bar(a, c, a + f, d); bar(b - f, c, b, d); for (let i = 1; i <= mull; i++) { const u = a + (b - a) * i / (mull + 1); bar(u - f / 2, c, u + f / 2, d); }
  }
  const sides = [ // главный объём и пристройка
    { O: [-W, 0, D], N: [0, 0, 1], w: 2 * W, h: H, z: 1, ho: [[.6, .3, 3.5, 2.5, 2], [4.3, .05, 5.35, 2.35, 0, 1], [6, .9, 7.4, 2.4, 1], [.8, 3.2, 2.2, 4.7, 1], [3.3, 3.2, 4.7, 4.7, 1], [5.8, 3.2, 7.2, 4.7, 1]] },
    { O: [W, 0, -D], N: [0, 0, -1], w: 2 * W, h: H, z: 1, ho: [[1, .9, 2.4, 2.4, 1], [4.6, .3, 7, 2.5, 1], [1, 3.2, 2.4, 4.7, 1], [5.2, 3.2, 6.6, 4.7, 1]] },
    { O: [-W, 0, -D], N: [-1, 0, 0], w: 2 * D, h: H, g: RG, ho: [[.8, .9, 2.2, 2.4, 1], [3.7, .9, 5.1, 2.4, 1], [2, 3.1, 4, 5, 1]] },
    { O: [W, 0, D], N: [1, 0, 0], w: 2 * D, h: H, g: RG, v0: AH + .25, ho: [[2.2, 3.6, 3.8, 5, 1]] },
    { O: [W, 0, D], N: [0, 0, 1], w: AX - W, h: AH, z: 1, one: 1, ho: [[.55, .05, 3.65, 2.35, 0, 2]] },
    { O: [AX, 0, D], N: [1, 0, 0], w: 2 * D, h: AH, ho: [[1.2, 1.1, 2.6, 2.2, 1], [3.6, 1.1, 5, 2.2, 1]] },
    { O: [AX, 0, -D], N: [0, 0, -1], w: AX - W, h: AH, z: 1, one: 1, ho: [] }
  ];
  sides.forEach(s => { const ho = s.ho; wall(0, s.O, s.N, s.w, s.h, ho, 0, 0, 1, 0, s.v0 || 0, s.g || 0); wall(1, s.O, s.N, s.w, s.h, ho, 0, .16, 9, s.z && !s.one ? .16 : 0, s.v0 || 0, s.g || 0); wall(2, s.O, s.N, s.w, s.h, ho, .16, .07, 10, s.z ? (s.one ? 0 : .23) : .16, s.v0 || 0, s.g || 0); ho.forEach(k => win(s.O, s.N, k[0], k[1], k[2], k[3], k[4], k[5])); });
  /* цоколь, крыльцо, козырёк */
  bx(0, -W - .3, -.6, -D - .3, AX + .3, .05, D + .3, 7); bx(0, .1, -.4, D, 1.6, .06, D + 1.3, 7); bx(0, .0, 2.62, D, 1.7, 2.74, D + 1.35, 4); bx(0, .06, 0, D + 1.2, .14, 2.65, D + 1.28, 4); bx(0, 1.56, 0, D + 1.2, 1.64, 2.65, D + 1.28, 4);
  bx(0, -W + .05, 4.92, -D + .05, W - .05, 5.12, D - .05, 5); bx(0, W + .05, 2.75, -D + .05, AX - .05, 2.95, D - .05, 5);
  /* скатная крыша */
  const slab = (l, s, ov, ox, t, y0, m, x0 = -W, x1 = W) => { const sl = (RG - H) / D, e = D + ov, ye = H - ov * sl, n = norm([0, D, s * (RG - H)]), mid = [(x0 + x1) / 2, (RG + ye) / 2, s * e / 2], a = [0, (RG - ye) / 2, -s * e / 2]; const c = add(mid, n, y0 + t / 2); box(l, c, s > 0 ? [(x1 - x0) / 2 + ox, 0, 0] : [-(x1 - x0) / 2 - ox, 0, 0], a, n.map(k => k * t / 2), m, Y); };
  for (const s of [1, -1]) { slab(4, s, .12, 0, .2, -.02, 9); slab(3, s, .62, .55, .17, .2, 2); }
  box(3, [0, RG + .42, 0], [W + .55, 0, 0], [0, .05, 0], [0, 0, .13], 4, Y); bx(3, 1.7, RG - 1.6, -1.6, 2.4, RG + 1.15, -.9, 7, Y); bx(3, 1.62, RG + 1.15, -1.68, 2.48, RG + 1.25, -.82, 4, Y);
  for (const s of [1, -1]) bx(3, -W - .55, H - .52, s > 0 ? D + .62 : -D - .74, W + .55, H - .42, s > 0 ? D + .74 : -D - .62, 4, Y);
  /* плоская крыша пристройки */
  bx(4, W + .02, AH, -D, AX, AH + .16, D, 9, Y); bx(3, W, AH + .17, -D - .22, AX + .22, AH + .4, D + .24, 2, Y);
  /* сосульки */
  const r = rng(77); for (let i = 0; i < 46; i++) { const x = -W - .4 + r() * (2 * W + .8), l = .12 + r() * r() * .75, q = .035 + l * .035, y = H - .5, z = D + .68; for (let k = 0; k < 5; k++) { const a = k * 1.2566, b = a + 1.2566, n = [Math.cos(a), .1, Math.sin(a)], n2 = [Math.cos(b), .1, Math.sin(b)]; tri(3, [[x + Math.cos(b) * q, y, z + Math.sin(b) * q], [x + Math.cos(a) * q, y, z + Math.sin(a) * q], [x, y - l, z]], [n2, n, [0, -1, 0]], [[0, 0], [1, 0], [.5, 1]], 11, Y); } }
  /* рельеф */
  const gh = (x, z) => { const dx = Math.max(-W - 1.5 - x, 0, x - AX - 1.5), dz = Math.max(-D - 1.5 - z, 0, z - D - 4), d = Math.hypot(dx, dz), k = Math.min(1, d / 7); return -.02 + k * k * (Math.sin(x * .31 + z * .13) * .5 + Math.sin(z * .37 - x * .11 + 2) * .45 + .55) + Math.min(6, Math.max(0, d - 22) * .12); };
  const N = 56, S = 1.02, g = i => { const t = i / N * 2 - 1; return Math.sign(t) * (Math.abs(t) * 18 + Math.pow(Math.abs(t), 4) * 62); }, gp = (i, j) => { const x = g(i) + 2, z = g(j); return [x, gh(x, z), z]; }, gn = p => norm([gh(p[0] - .3, p[2]) - gh(p[0] + .3, p[2]), .6, gh(p[0], p[2] - .3) - gh(p[0], p[2] + .3)]);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = gp(i, j + 1), b = gp(i + 1, j + 1), c = gp(i + 1, j), d = gp(i, j); for (const t of [[a, b, c], [a, c, d]]) tri(0, t, t.map(gn), t.map(p => [p[0], p[2]]), 0, [0, 0, 0]); }
  /* ели */
  const q = rng(4242), T = [[-9, -5, 7.5], [-11.5, -1.5, 6], [-8.5, -10, 9], [-13, -8, 10], [-3, -11, 8.5], [3, -12, 10], [9, -10, 8], [13.5, -7, 9.5], [14, -1, 7], [17, 3, 8.5], [-16, 3, 8.5], [-19, -5, 11], [20, -9, 11], [-5, -16, 11], [7, -17, 12], [12.6, 5.4, 4.2], [-11, 7.6, 3.6], [24, 0, 10], [-24, 1, 11]];
  T.forEach(([x, z, h]) => { const y0 = gh(x, z), n = 9, sg = 12; for (let k = 0; k < n; k++) { const f = k / n, R = h * .25 * (1 - f) * (.88 + q() * .24) + .12, yb = y0 + h * (.09 + f * .84), yt = yb + h * .20 * (1 - f * .45), o = q() * 6; for (let i = 0; i < sg; i++) { const a = o + i / sg * 6.2832, b = o + (i + 1) / sg * 6.2832, ra = R, p = (t, rr, y) => [x + Math.cos(t) * rr, y, z + Math.sin(t) * rr], nn = t => norm([Math.cos(t), .55, Math.sin(t)]); tri(0, [p(b, ra, yb), p(a, ra, yb), [x, yt, z]], [nn(b), nn(a), nn((a + b) / 2)], [[i + 1 + k * 3, 0], [i + k * 3, 0], [i + .5 + k * 3, 1]], 6, [0, 0, 0]); } } });
  return B.L;
}
function cityMesh() {
  const B = builder(), { quad, bx } = B, r = rng(99), z0 = [0, 0, 0], st = [-9, -3, 3, 9];
  quad(0, [-17, 0, 17], [17, 0, 17], [17, 0, -17], [-17, 0, -17], [0, 1, 0], [-17, 17, 17, -17], 14, z0); bx(0, -17, -.5, -17, 17, -.02, 17, 14);
  for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x = i * 1.98 + (r() - .5) * .2, z = j * 1.98 + (r() - .5) * .2; if (st.some(s => Math.abs(x - s) < 1.05 || Math.abs(z - s) < 1.05)) continue; if (Math.abs(x - 6) < 2.2 && Math.abs(z + 6) < 2.2) continue; if (r() < .1) continue; const w = .5 + r() * .32, d = .5 + r() * .32, h = .7 + r() * r() * 4.2; bx(0, x - w, 0, z - d, x + w, h, z + d, 13, [Math.hypot(x - 6, z + 6) * .035, r(), 0]); }
  bx(0, 4.7, 0, -7, 7.3, 1.7, -5, 15, [0, 0, 0]);
  const R = [[-17, 9], [-3, 9], [-3, -3], [6, -3], [6, -4.9]]; let s = 0; const tot = R.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - R[i][0], p[1] - R[i][1]), 0);
  R.slice(1).forEach((p, i) => { const a = R[i], l = Math.hypot(p[0] - a[0], p[1] - a[1]), d = [(p[0] - a[0]) / l, (p[1] - a[1]) / l], n = [-d[1] * .2, d[0] * .2], y = .06, e = .2, A = [a[0] - d[0] * e, a[1] - d[1] * e], P = [p[0] + d[0] * e, p[1] + d[1] * e]; quad(0, [A[0] - n[0], y, A[1] - n[1]], [A[0] + n[0], y, A[1] + n[1]], [P[0] + n[0], y, P[1] + n[1]], [P[0] - n[0], y, P[1] - n[1]], [0, 1, 0], [0, s / tot, 1, (s + l) / tot], 16, z0); s += l; });
  return B.L;
}

const VS = `#version 300 es
precision highp float;layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in vec2 U;layout(location=3)in float M;layout(location=4)in vec3 X;
uniform mat4 V,SV;uniform float off,rise;out vec3 p,n,q;out vec2 u;out vec4 s;flat out float m;out float d;
void main(){vec3 a=P;if(M>12.5&&M<15.5&&M!=14.){float t=clamp(rise-X.x*2.,0.,1.);t=1.-pow(1.-t,3.);a.y*=t;}q=a;a+=X*(M>12.5?0.:off);p=a;n=N;u=U;m=M;d=X.y;s=SV*vec4(a+N*.03,1.);s.xyz=s.xyz*.5+.5;gl_Position=V*vec4(a,1.);}`;
const COMMON = `precision highp float;precision highp sampler2D;
uniform vec2 res;uniform float T,day;uniform vec2 scan;uniform vec3 eye;uniform sampler2D noi;
vec3 iron(float t){t=clamp(t,0.,1.);vec3 c=mix(vec3(.02,.012,.07),vec3(.12,.04,.36),smoothstep(0.,.18,t));c=mix(c,vec3(.46,.05,.55),smoothstep(.16,.38,t));c=mix(c,vec3(.84,.15,.30),smoothstep(.36,.56,t));c=mix(c,vec3(.98,.47,.09),smoothstep(.54,.72,t));c=mix(c,vec3(1.,.80,.20),smoothstep(.70,.87,t));return mix(c,vec3(1.,.985,.88),smoothstep(.86,1.,t));}
vec3 tone(vec3 c){c*=1.05;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
float h1(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float scanK(out float e){float x=gl_FragCoord.x/res.x+(gl_FragCoord.y/res.y-.5)*.10;float a=smoothstep(-.001,.001,x-scan.x),b=smoothstep(-.001,.001,scan.y-x);float w=.0035+1.2/res.x;e=exp(-pow((x-scan.x)/w,2.))*step(.001,scan.x)*step(scan.x,1.05)+exp(-pow((x-scan.y)/w,2.))*step(-.05,scan.y)*step(scan.y,1.05);e+=.35*(exp(-abs(x-scan.x)*38.)*step(.001,scan.x)*step(scan.x,1.05)+exp(-abs(x-scan.y)*38.)*step(-.05,scan.y)*step(scan.y,1.05));return a*b;}
vec3 fin(vec3 c,float t){float e,k=scanK(e);t+=(h1(gl_FragCoord.xy+floor(T*12.)*7.)-.5)*.022;vec3 o=mix(tone(c),iron(t),k);return o+vec3(1.,.72,.42)*e*.8;}
vec3 skyc(vec3 r){float y=max(r.y,0.);vec3 a=mix(vec3(.085,.115,.235),vec3(.006,.013,.048),pow(smoothstep(0.,.5,y),.6));a=mix(a,vec3(.62,.25,.16),exp(-y*8.)*.40*smoothstep(-.9,.9,-r.x+.3*r.z));vec3 b=mix(vec3(.88,.56,.38),vec3(.10,.24,.52),pow(smoothstep(0.,.5,y),.55));return mix(a,b,day);}`;
const FS = `#version 300 es
${COMMON}
precision highp sampler3D;precision highp sampler2DShadow;
in vec3 p,n,q;in vec2 u;in vec4 s;flat in float m;in float d;out vec4 o;
uniform sampler2DShadow sh;uniform sampler3D msk;uniform vec3 mn,mx,L,fo;uniform float ins,useM,grow,rise,route,mel;uniform vec3 fs;
float shd(){vec3 c=s.xyz;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.)return 1.;c.z-=.0016;float a=0.;for(int i=0;i<4;i++)a+=texture(sh,c+vec3(vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*.00055,0.));return a*.25;}
vec4 nz(vec2 a){return texture(noi,a);}
float ln(float x,float w){float f=fwidth(x)+1e-4,a=abs(fract(x-.5)-.5);return (1.-smoothstep(w,w+f,a))*clamp(w*4./f,0.,1.);}
struct Mt{vec3 c;vec3 b;float sp;};
Mt face(float id,vec2 v,vec3 N){Mt r;vec4 a=nz(v*.35),b=nz(v*2.3);r.b=vec3(0.);r.sp=.05;
 if(id<.5){bool up=v.y>2.86&&abs(q.x)<4.4;if(up){float x=v.x*5.5,i=floor(x),f=fract(x);vec4 g=nz(vec2(i*.137+v.x*.3,v.y*.06+i*.31));r.c=mix(vec3(.30,.145,.06),vec3(.50,.27,.12),g.z*.7+h1(vec2(i,3.))*.45);float e=smoothstep(0.,.10,f)*smoothstep(1.,.90,f);r.c*=mix(1.,.25+.75*e,clamp(1.25-fwidth(x)*2.2,0.,1.));r.c*=mix(.86,1.,smoothstep(.0,.08,abs(v.y-2.9)));r.sp=.18;}else{r.c=vec3(.80,.785,.75)*(.93+a.z*.12);r.b=vec3(b.xy-.5,0.)*.16;}}
 else if(id<1.5){vec2 g=vec2(v.x/.52,v.y/.155);float y=floor(g.y);g.x+=.5*mod(y,2.);vec2 c=floor(g);float h=h1(c),j=max(ln(g.x,.022),ln(g.y,.07));r.c=mix(vec3(.30,.105,.06),vec3(.55,.235,.13),h)*(.72+b.z*.55);r.c=mix(r.c,vec3(.13,.07,.06),step(.86,h)*.7);r.c=mix(r.c,vec3(.50,.47,.43),j);r.b=vec3(b.xy-.5,0.)*.3*(1.-j)+vec3(0.,j*.3,0.);}
 else if(id<2.5){float y=v.y/.36,Y=floor(y);float k=mix(.7,1.5,h1(vec2(Y,1.)));float x=v.x/k+h1(vec2(Y,9.))*7.;vec2 c=vec2(floor(x),Y);float h=h1(c),j=max(ln(x,.012/k),ln(y,.035));vec4 e=nz(v*.9+h);r.c=mix(vec3(.40,.36,.31),vec3(.68,.63,.55),h*.7+e.z*.4);r.c*=.70+b.z*.55;r.c=mix(r.c,vec3(.10,.09,.08),j*.85);r.b=vec3(e.xy-.5,0.)*.9*(1.-j);}
 else{vec2 g=vec2(v.x/1.36,v.y/.65);float j=max(ln(g.x,.006),ln(g.y,.012)),h=h1(floor(g));r.c=vec3(.052,.058,.068)*(.85+h*.4+a.z*.3);r.c=mix(r.c,vec3(.006),j);r.sp=.55;}
 return r;}
void main(){
 vec3 N=normalize(n),V=normalize(eye-p);vec4 g=nz(q.xz*.11+q.y*.07);float dn=1.-day;
 if(m>12.5){ /* город в тепловизоре */
  float t;vec3 c;
  if(m<13.5){t=.30+d*.30;if(N.y>.5)t+=.20+g.z*.12;else{vec2 w=vec2(dot(q,vec3(N.z,0.,-N.x))*3.2,q.y*3.);vec2 f=fract(w);float k=smoothstep(.2,.28,f.x)*smoothstep(.8,.72,f.x)*smoothstep(.25,.33,f.y)*smoothstep(.8,.72,f.y),hh=h1(floor(w)+floor(d*99.));t+=k*mix(.05,.42,step(.45,hh))*clamp(1.4-fwidth(w.x),0.,1.);t-=.10*(.5+.5*N.x);t+=.12*exp(-q.y*1.3);}t*=smoothstep(0.,.5,rise-.15);c=iron(t);}
  else if(m<14.5){float r1=min(min(abs(q.x+9.),abs(q.x+3.)),min(abs(q.x-3.),abs(q.x-9.))),r2=min(min(abs(q.z+9.),abs(q.z+3.)),min(abs(q.z-3.),abs(q.z-9.)));float r=min(r1,r2);t=.10+g.z*.10+.20*smoothstep(.72,.62,r);float al=r1<r2?q.z:q.x,ln0=r1<r2?floor(q.x/6.):floor(q.z/6.)+9.;float sd=(r1<r2?q.x-floor(q.x/6.+.5)*6.:q.z-floor(q.z/6.+.5)*6.);sd=r1<r2?sin(q.x):sin(q.z);float ps=al*1.5+(sd>0.?1.:-1.)*T*1.3;vec2 cr=vec2(floor(ps),ln0+sign(sd)*3.);float cx=abs(fract(ps)-.5);t+=.62*smoothstep(.20,.12,cx)*smoothstep(.13,.07,abs(r-.32))*step(.66,h1(cr))*step(min(r1,r2),.6)*step(.75,max(r1,r2))*step(.5,N.y);c=iron(t);if(N.y<.5)c=iron(.08);}
  else if(m<15.5){float k=max(dot(N,normalize(vec3(.4,.8,.5))),0.);c=mix(vec3(.55,.70,.86),vec3(1.),k);if(N.y<.5){vec2 f=fract(vec2(dot(q,vec3(N.z,0.,-N.x))*1.9+.5,q.y*1.5));float w=smoothstep(.18,.2,f.x)*smoothstep(.82,.8,f.x)*smoothstep(.25,.27,f.y)*smoothstep(.8,.78,f.y);c=mix(c,vec3(1.,.80,.36),w);}}
  else{if(u.y>route)discard;float e=smoothstep(.0,.2,u.x)*smoothstep(1.,.8,u.x);c=mix(vec3(.35,.85,1.),vec3(1.),.5+.5*sin(u.y*70.-T*6.))*e+.1;}
  float f=smoothstep(15.,17.,max(abs(q.x),abs(q.z)));o=vec4(c*(1.-f*.6),1.);return;}
 float cov=0.;if(useM>.5){vec3 c=(q-N*.0-mn)/(mx-mn);cov=smoothstep(.34,.60,texture(msk,c).r+(nz(u*.9).z-.5)*.34);}
 float I=max(ins,cov);vec3 c;float sp=.04,t=.12,em=0.;vec3 b=vec3(0.);
 vec4 a1=nz(u*.31),a2=nz(u*1.7);
 if(m<.5){c=vec3(.80,.86,.95);b=vec3(g.x-.5,0.,g.y-.5)*.34+vec3(a2.x-.5,0.,a2.y-.5)*.22;
  float path=smoothstep(1.,.55,abs(q.x-.85-sin(q.z*.5)*.25)/.95)*step(3.,q.z),dr=smoothstep(1.,.8,abs(q.x-6.1)/1.75)*step(3.,q.z);path=max(path,dr)*smoothstep(17.,9.,q.z);c=mix(c,vec3(.52,.57,.66)*(.8+a2.z*.4),path*.55);b+=path*vec3(a2.x-.5,0.,a2.y-.5)*.5;
  vec2 e=max(vec2(-4.-q.x,abs(q.z)-3.),vec2(q.x-8.2,0.));float ds=length(max(e,0.));c*=1.-.50*exp(-ds*1.7);t=.10+.03*g.z+mix(.34,.07,ins)*exp(-ds*1.1);sp=.25*step(.985,h1(floor(u*46.)))*dn;}
 else if(m<1.5){vec2 k=vec2(u.x/.6+.5*mod(floor(u.y/.3),2.),u.y/.3);float j=max(ln(k.x,.018),ln(k.y,.034)),h=h1(floor(k));c=vec3(.42,.415,.40)*(.80+h*.16+a2.z*.28);c*=.72+.5*a1.z;c=mix(c,vec3(.56,.55,.52),j*.8);c*=.7+.3*smoothstep(0.,1.2,u.y);b=vec3(a2.xy-.5,0.)*.35;float hot=.58+a1.z*.16+j*.10+.07*smoothstep(2.2,2.8,mod(u.y,2.75));t=mix(hot,.27+a1.z*.06,I);
  if(cov>0.){vec3 f=vec3(.88,.74,.44)*(.75+a2.z*.5);c=mix(c,f,cov);b=mix(b,vec3(a1.xy-.5,0.)*2.2,cov);t+=.16*cov*(1.-cov)*4.*.6;}}
 else if(m<2.5){float sm=ln(u.x/.55,.05);c=vec3(.048,.053,.062)*(1.+sm*1.5);sp=.35;float up=smoothstep(.3,.6,N.y);float hole=smoothstep(.40,.62,nz(q.xz*.045+.3).z*.62+nz(q.xz*.13).z*.42);float sn=up*mix(1.,mix(1.,hole,.96),mel*(1.-I));sn*=smoothstep(.0,.35,sn+a2.z*.2);c=mix(c,vec3(.82,.88,.96),sn);b=mix(vec3(0.),vec3(g.x-.5,0.,g.y-.5)*.5,sn);sp*=1.-sn;t=mix(.72+nz(q.xz*.09).z*.22+sm*.05,.24+a1.z*.07,I);if(N.y<.3)t-=.12*(1.-I);}
 else if(m<3.5){vec3 X=normalize(cross(vec3(0.,1.,0.),N));vec3 rd=normalize(p-eye);vec3 r=vec3(dot(rd,X),rd.y,-dot(rd,N));float fl=q.y>2.9?2.95:.1;vec3 bs=vec3(4.,2.55,3.2);float ux=u.x+.01;vec3 o0=vec3(mod(ux,4.),q.y-fl,0.);vec3 k=(step(0.,r)*bs-o0)/(r+sign(r)*1e-4);float tt=min(k.x,min(k.y,k.z));vec3 hp=o0+r*tt;float id=h1(vec2(floor(ux/4.)+N.x*3.+N.z*7.,fl));vec3 w=mix(vec3(1.,.40,.075),vec3(1.,.50,.14),id);float li=.22+1.25*exp(-length(hp-vec3(2.,2.4,1.5))*.75);if(tt==k.y&&r.y<0.)w*=vec3(.62,.42,.28);else if(tt==k.z){w*=.86;vec2 pf=abs(hp.xy-vec2(1.2+id*1.5,1.45))-vec2(.42,.3);if(max(pf.x,pf.y)<0.)w*=vec3(.42,.36,.40);if(hp.y<.72&&hp.x>1.3&&hp.x<3.3)w*=.34;}c=w*li;float fr=pow(1.-max(dot(N,V),0.),4.);vec3 rf=skyc(reflect(-V,N));em=1.;c=mix(c*mix(1.55,.75,day),rf,.05+fr*.6);t=mix(.93,.80,I)+a1.z*.03;}
 else if(m<4.5){c=vec3(.035,.038,.045);sp=.4;t=mix(.52,.36,I);if(N.y>.8)c=mix(c,vec3(.8,.86,.95),.92);}
 else if(m<5.5){float x=u.y*5.;c=mix(vec3(.17,.075,.035),vec3(.27,.13,.06),nz(vec2(u.x*.05,u.y*.8)).z);c*=1.-.6*ln(x,.05);sp=.15;t=mix(.70,.40,I)+a1.z*.05;}
 else if(m<6.5){float x=u.x*5.,f=abs(fract(x)-.5)*2.;float jag=.10+.34*nz(vec2(u.x*.21,.3)).z+f*.16;if(u.y<jag)discard;c=mix(vec3(.012,.035,.030),vec3(.035,.085,.060),a2.z)*(.55+u.y);float sn=smoothstep(.30,.75,u.y*.55+nz(q.xz*.5+q.y*.2).z*.75-.18);c=mix(c,vec3(.72,.80,.92),sn);t=.14+.04*g.z;}
 else if(m<7.5){c=vec3(.20,.195,.19)*(.7+a2.z*.6);if(N.y>.7)c=mix(c,vec3(.8,.86,.95),.75);b=vec3(a2.xy-.5,0.)*.5;t=mix(.56+a1.z*.1,.26,I);}
 else if(m<9.5){vec4 k=nz(u*.8);c=vec3(1.25,.74,.24)*(.62+k.z*.62);b=vec3(k.xy-.5+(a2.xy-.5)*.7,0.)*1.9;t=.30+k.z*.1;}
 else if(m<10.5){float w=distance(q,fo);Mt A=face(fs.x,u,N),B=face(fs.y,u,N);float k=smoothstep(0.,.05,fs.z-w+(a2.z-.5)*.9);Mt M=A;if(k>.5)M=B;c=M.c;b=M.b;sp=M.sp;float ed=exp(-abs(fs.z-w)*3.)*step(.01,fs.z)*step(fs.z,17.);c+=vec3(1.,.55,.2)*ed*.9;t=.27+a1.z*.06;}
 else{if(mel*(1.-I)<.5)discard;c=vec3(.42,.58,.75);sp=.9;t=.3;}
 if(grow<1.){float k=nz(u*.42).z;if(k>grow*1.15-.05)discard;}
 vec3 X=abs(N.y)>.9?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),N)),Yb=cross(N,X);if(m<.5||m==2.)N=normalize(N+b);else N=normalize(N+X*b.x+Yb*b.y);
 float nl=max(dot(N,L),0.),S=nl>0.?shd():0.;vec3 key=mix(vec3(.42,.56,1.)*.33,vec3(1.,.72,.46)*1.55,day),am=mix(mix(vec3(.034,.040,.070),vec3(.032,.050,.122),N.y*.5+.5),mix(vec3(.20,.17,.18),vec3(.20,.27,.43),N.y*.5+.5),day);
 vec3 col;if(em>.5)col=c;else{col=c*(am+key*nl*S);vec3 hv=normalize(L+V);col+=key*S*pow(max(dot(N,hv),0.),40.)*sp*1.6+skyc(reflect(-V,N))*sp*pow(1.-max(dot(N,V),0.),3.)*.8;
  if(m<.5){float gl=0.;gl+=exp(-pow((q.x+1.95)/1.9,2.)-pow((q.z-4.2)/2.3,2.))*1.1;gl+=exp(-pow((q.x-2.7)/1.2,2.)-pow((q.z-4.)/1.8,2.))*.5;gl*=step(3.,q.z);gl+=exp(-pow(q.z/2.6,2.)-pow((q.x+5.2)/1.9,2.))*.7*step(q.x,-4.);col+=c*vec3(1.,.42,.12)*gl*1.15*dn;}
  if(m==7.||m==4.||m==5.)col+=c*vec3(1.,.55,.22)*.35*dn*exp(-pow((q.x-.85)/1.5,2.))*step(3.,q.z);}
 float fd=length(p-eye)-length(eye-vec3(1.4,3.,0.)),fg=1.-exp(-pow(max(fd+4.,0.)*.018,1.4));col=mix(col,skyc(normalize(vec3((p-eye).x,.03,(p-eye).z)))*.9,fg);t=mix(t,.11,fg*.7);
 o=vec4(fin(col,t),1.);}`;
const SKV = `#version 300 es
out vec2 v;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(v,.99999,1.);}`;
const SKF = `#version 300 es
${COMMON}
in vec2 v;uniform mat4 IV;out vec4 o;
float rg(float x,float k){return texture(noi,vec2(x*.13+k,.5+k*.37)).z*.62+texture(noi,vec2(x*.41+k,.2+k)).z*.26+texture(noi,vec2(x*1.3+k,.7)).z*.12;}
void main(){vec4 a=IV*vec4(v,1.,1.);vec3 r=normalize(a.xyz/a.w-eye);vec3 c=skyc(r);float az=atan(r.x,-r.z),t=.02+.05*exp(-max(r.y,0.)*6.);
 vec2 sp=vec2(az*2.,r.y*2.4)*90.;float st=h1(floor(sp));c+=step(.9965,st)*smoothstep(.45,.1,length(fract(sp)-.5))*(1.-day)*smoothstep(.12,.4,r.y)*1.4*(.6+.4*sin(T*2.+st*900.));
 vec3 md=normalize(vec3(.55,.42,-.72));float mo=dot(r,md);c+=(1.-day)*(vec3(.55,.68,1.)*pow(max(mo,0.),220.)*.35+vec3(.95,.97,1.)*smoothstep(.99965,.99975,mo)*1.6);
 for(int i=0;i<3;i++){float f=float(i),x=az*(1.+f*.25)+f*1.7;float a1=1.-abs(2.*texture(noi,vec2(x*.17,.13+f*.21)).z-1.),a2=1.-abs(2.*texture(noi,vec2(x*.52,.6+f*.17)).z-1.),a3=texture(noi,vec2(x*1.9,.3+f*.11)).z;
  float h=mix(.215,.085,f*.5)*(.22+.62*a1*a1+.26*a2+.10*a3)-.012;float k=smoothstep(0.,.0022,h-r.y),e=clamp((h-r.y)/max(h,.01),0.,1.);
  vec2 g=vec2(x*2.6,r.y*9.);float sl=texture(noi,g*vec2(.55,.16)+vec2(r.y*2.6,0.)).z,s2=texture(noi,g*vec2(1.7,.5)-vec2(r.y*6.,.2)).z;float lit=smoothstep(.40,.60,sl*.68+s2*.34),sn=smoothstep(.95,.25,e+(s2-.5)*.6);
  vec3 dk=mix(vec3(.018,.028,.070),vec3(.13,.16,.28),day),sh=mix(vec3(.055,.085,.19),vec3(.34,.40,.60),day),li=mix(vec3(.16,.22,.42),vec3(1.05,.72,.55),day);vec3 mc=mix(dk,mix(sh,li,lit),sn*mix(1.,.55,f*.5));
  mc=mix(mc,skyc(vec3(r.x,.02,r.z)),mix(.38,.10,f*.5)+.45*smoothstep(.45,1.,e));c=mix(c,mc,k);t=mix(t,.075+.03*lit*sn,k);}
 o=vec4(fin(c,t),1.);}`;
const PV = `#version 300 es
precision highp float;layout(location=0)in vec4 a;uniform mat4 V;uniform float T,kind,px,amt,rf;uniform vec3 eye;out float al,ty;out vec2 sc;
void main(){vec3 p;float s=1.;ty=kind;if(kind<.5){vec3 b=a.xyz*vec3(34.,15.,34.)+vec3(-15.,0.,-15.);float sp=.55+a.w*.7;b.y=mod(b.y-T*sp,15.);b.x+=sin(T*.5+a.w*40.)*.6+T*.25;b.x=mod(b.x+15.,34.)-15.;p=b;s=.028+a.w*.035;al=.85;}
 else{float l=fract(a.w*7.31+T*(.10+a.w*.07));float x,y,z;if(a.x<.62){x=mix(-4.4,4.4,a.y);z=(a.z*2.-1.)*3.3;y=8.3-abs(z)*.967+rf;}else if(a.x<.80){x=mix(4.2,8.2,a.y);z=mix(-3.,3.,a.z);y=3.4+rf;}else{float k=a.y;x=mix(-4.3,8.,k);z=3.3;y=a.z*4.6;if(x>4.)y=min(y,2.6);}p=vec3(x,y,z);p.y+=l*(2.6+a.w*2.2);p.x+=sin(l*6.+a.w*30.+T*.4)*.35*l+l*.9;p.z+=cos(l*5.+a.w*50.)*.3*l+(a.x>.80?l*.6:0.);s=.55+l*1.5;al=amt*smoothstep(0.,.12,l)*pow(1.-l,1.6)*.20;}
 gl_Position=V*vec4(p,1.);gl_PointSize=clamp(s*px/gl_Position.w,1.5,260.);if(kind<.5&&gl_Position.w<1.2)gl_Position.w=-1.;}`;
const PF = `#version 300 es
${COMMON}
in float al,ty;uniform float amt;out vec4 o;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;if(r>1.)discard;float e,k=scanK(e);if(ty<.5){float a=smoothstep(1.,.2,r)*al*(1.-k*.85)*amt;o=vec4(mix(vec3(.86,.92,1.),vec3(1.),day)*a,a);}else{float a=pow(1.-r,1.4)*al*k;o=vec4(mix(vec3(.75,.12,.45),vec3(1.,.55,.12),pow(1.-r,1.2))*a,0.);}}`;
const SVS = `#version 300 es
layout(location=0)in vec3 P;layout(location=4)in vec3 X;uniform mat4 SV;uniform float off;void main(){gl_Position=SV*vec4(P+X*off,1.);}`;
const SFS = `#version 300 es
precision mediump float;void main(){}`;

function noiseTex() { // цикличный шум 256: xy наклон, z высота
  const n = 256, h = new Float32Array(n * n), r = rng(31337); let amp = 1, tot = 0;
  for (const c of [4, 8, 16, 32, 64]) { const g = Float32Array.from({ length: c * c }, r), s = n / c; for (let y = 0; y < n; y++) { const fy = y / s, y0 = fy | 0, ty = fy - y0, sy = ty * ty * (3 - 2 * ty), a = y0 * c, b = ((y0 + 1) % c) * c; for (let x = 0; x < n; x++) { const fx = x / s, x0 = fx | 0, tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % c; h[y * n + x] += amp * ((g[a + x0] * (1 - sx) + g[a + x1] * sx) * (1 - sy) + (g[b + x0] * (1 - sx) + g[b + x1] * sx) * sy); } } tot += amp; amp *= .55; }
  let mi = 9, ma = -9; for (let i = 0; i < h.length; i++) { h[i] /= tot; mi = Math.min(mi, h[i]); ma = Math.max(ma, h[i]); }
  const o = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, k = 9 / (ma - mi), dx = (h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n]) * k, dy = (h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x]) * k; o[i * 4] = 128 - Math.max(-1, Math.min(1, dx)) * 127; o[i * 4 + 1] = 128 - Math.max(-1, Math.min(1, dy)) * 127; o[i * 4 + 2] = (h[i] - mi) / (ma - mi) * 255; o[i * 4 + 3] = 255; } return o;
}

export function createScene(cv, { budget = 1e6, parts = 700 } = {}) {
  const gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); p[t] = o; gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getShaderInfoLog(p[gl.VERTEX_SHADER]), gl.getShaderInfoLog(p[gl.FRAGMENT_SHADER]), gl.getProgramInfoLog(p)); return null; } const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u }; };
  const PM = prog(VS, FS), PS = prog(SKV, SKF), PP = prog(PV, PF), PD = prog(SVS, SFS); if (!PM || !PS || !PP || !PD) return null;
  const mesh = L => L.map(a => { const d = new Float32Array(a), v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); let o = 0; [3, 3, 2, 1, 3].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, o * 4); o += n; }); return { v, n: d.length / 12, d }; });
  const HM = mesh(houseMesh()); let CM = null;
  const ev = gl.createVertexArray(), pv = gl.createVertexArray(); gl.bindVertexArray(pv); { const r = rng(5), a = new Float32Array(parts * 4).map(r); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); }
  const tx = (u, t) => { const o = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(t, o); return o; }, par = (t, k, v) => gl.texParameteri(t, k, v);
  tx(0, gl.TEXTURE_2D); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseTex()); gl.generateMipmap(gl.TEXTURE_2D); par(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const SZ = 1536, st = tx(1, gl.TEXTURE_2D); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SZ, SZ, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) par(gl.TEXTURE_2D, k, gl.LINEAR); par(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); par(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); par(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); par(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, st, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const MD = [56, 40, 36], mn = [-5.2, -.8, -4.4], mx = [9, 9.2, 4.4], mask = new Uint8Array(MD[0] * MD[1] * MD[2]); const mt = tx(2, gl.TEXTURE_3D); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, ...MD, 0, gl.RED, gl.UNSIGNED_BYTE, mask); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) par(gl.TEXTURE_3D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) par(gl.TEXTURE_3D, k, gl.CLAMP_TO_EDGE);
  const upMask = () => { gl.activeTexture(gl.TEXTURE2); gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, ...MD, gl.RED, gl.UNSIGNED_BYTE, mask); };
  /* треугольники для касания и точки для процента */
  const T3 = [], pts = []; { const r = rng(11); [0, 3].forEach(l => { const d = HM[l].d; for (let i = 0; i < d.length; i += 36) { const m = d[i + 8], a = [d[i], d[i + 1], d[i + 2]], b = [d[i + 12], d[i + 13], d[i + 14]], c = [d[i + 24], d[i + 25], d[i + 26]], n = [d[i + 3], d[i + 4], d[i + 5]]; if (m === 0 || m === 6 || m === 11) continue; T3.push([a, b, c, m]); if (m === 1 || (m === 2 && n[1] > .4)) { const k = Math.hypot(...cross(sub(b, a), sub(c, a))) / 2 * 2.2; for (let j = 0; j < k; j++) { let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } if (n[2] < -.9) continue; pts.push(add(add(a, sub(b, a), u), sub(c, a), v)); } } } }); }
  const cell = p => [0, 1, 2].map(i => (p[i] - mn[i]) / (mx[i] - mn[i]) * MD[i] - .5), at = p => { const c = cell(p).map(Math.round); return c.some((v, i) => v < 0 || v >= MD[i]) ? 0 : mask[c[0] + MD[0] * (c[1] + MD[1] * c[2])]; };
  const Ls = [norm([-.42, .60, .68]), norm([-.62, .42, .66])]; let lvp = null, sk = '', VP = null, lost = false, Q = 1, cam = null;
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  const api = {
    get q() { return Q; }, set q(v) { Q = Math.max(.55, Math.min(1, v)); },
    size() { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(budget / Math.max(1, w * h))) * Q, a = Math.max(2, Math.round(w * d)), b = Math.max(2, Math.round(h * d)); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } },
    camera(s) { cam = s; const a = cv.width / cv.height; VP = mul(persp(s.fov || .62, a, .5, 160, s.sx || 0, s.sy || 0), look(s.eye, s.at)); },
    draw(s) {
      if (lost) return; api.camera(s); const day = s.day || 0, off = [0, s.d1 || 0, s.d2 || 0, s.d3 || 0, s.d4 || 0], gr = [1, s.g1 || 0, s.g2 || 0, 1, s.g4 || 0], L = Ls[day > .5 ? 1 : 0], city = s.city; const M = city ? (CM = CM || mesh(cityMesh())) : HM;
      const key = city ? 'c' : [L[0], ...off, ...gr.map(v => v > .5)].map(v => typeof v === 'number' ? v.toFixed(3) : v).join();
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL);
      if (key !== sk || !lvp) { sk = key; const c = [2, 3, 0]; lvp = mul(ortho(17, 5, 70), look(add(c, L, 35), c)); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, SZ, SZ); gl.clear(gl.DEPTH_BUFFER_BIT); if (!city) { gl.useProgram(PD.p); gl.uniformMatrix4fv(PD.u.SV, false, lvp); gl.disable(gl.CULL_FACE); M.forEach((m, i) => { if (gr[i] <= .5) return; gl.uniform1f(PD.u.off, off[i]); gl.bindVertexArray(m.v); gl.drawArrays(gl.TRIANGLES, 0, m.n); }); gl.enable(gl.CULL_FACE); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.02, .012, .07, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const sc = s.scan || [2, 2];
      const com = P => { gl.useProgram(P.p); const u = P.u; if (u.res) gl.uniform2f(u.res, cv.width, cv.height); if (u.T) gl.uniform1f(u.T, s.T || 0); if (u.day) gl.uniform1f(u.day, day); if (u.scan) gl.uniform2f(u.scan, ...sc); if (u.eye) gl.uniform3fv(u.eye, s.eye); if (u.noi) gl.uniform1i(u.noi, 0); if (u.V) gl.uniformMatrix4fv(u.V, false, VP); return u; };
      let u = com(PM); gl.uniformMatrix4fv(u.SV, false, lvp); gl.uniform1i(u.sh, 1); gl.uniform1i(u.msk, 2); gl.uniform3fv(u.mn, mn); gl.uniform3fv(u.mx, mx); gl.uniform3fv(u.L, L); gl.uniform1f(u.ins, s.ins || 0); gl.uniform1f(u.useM, s.mask ? 1 : 0); gl.uniform1f(u.rise, s.rise ?? 1); gl.uniform1f(u.route, s.route || 0); gl.uniform1f(u.mel, s.mel ?? 1); gl.uniform3f(u.fs, ...(s.fs || [0, 0, 99])); gl.uniform3fv(u.fo, s.fo || [0, 0, 0]);
      [2, 3, 1, 4, 0].forEach(i => { const m = M[i]; if (!m.n || gr[i] <= 0) return; gl.uniform1f(u.off, off[i]); gl.uniform1f(u.grow, gr[i]); gl.bindVertexArray(m.v); gl.drawArrays(gl.TRIANGLES, 0, m.n); });
      if (!city) { u = com(PS); gl.uniformMatrix4fv(u.IV, false, inv(VP)); gl.bindVertexArray(ev); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); u = com(PP); gl.uniform1f(u.px, cv.height / (2 * Math.tan((s.fov || .62) / 2))); gl.uniform1f(u.rf, off[3]); gl.bindVertexArray(pv); if (s.heat > .01) { gl.uniform1f(u.kind, 1); gl.uniform1f(u.amt, s.heat); gl.drawArrays(gl.POINTS, 0, Math.min(parts, 300)); } gl.uniform1f(u.kind, 0); gl.uniform1f(u.amt, 1); gl.drawArrays(gl.POINTS, 0, parts); gl.depthMask(true); }
    },
    project(p) { if (!VP) return [0, 0, -1]; const x = VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12], y = VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13], w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; return [(x / w * .5 + .5) * cv.clientWidth, (.5 - y / w * .5) * cv.clientHeight, w]; },
    pick(cx, cy) { if (!VP || !cam) return null; const r = cv.getBoundingClientRect(), x = (cx - r.left) / r.width * 2 - 1, y = 1 - (cy - r.top) / r.height * 2, I = inv(VP), v = [0, 1, 2, 3].map(i => I[i] * x + I[4 + i] * y + I[8 + i] + I[12 + i]), o = cam.eye, d = norm(sub(v.slice(0, 3).map(k => k / v[3]), o)); let t = 1e9; for (const [a, b, c] of T3) { const e = sub(b, a), f = sub(c, a), h = cross(d, f), k = dot(e, h); if (k < 1e-7) continue; const s = sub(o, a), u = dot(s, h) / k; if (u < 0 || u > 1) continue; const g = cross(s, e), w = dot(d, g) / k; if (w < 0 || u + w > 1) continue; const q = dot(f, g) / k; if (q > .1 && q < t) t = q; } return t < 1e8 ? add(o, d, t) : null; },
    paint(p, R = 1.15) { const c = cell(p), k = [0, 1, 2].map(i => MD[i] / (mx[i] - mn[i]) * R); let ch = false; for (let z = Math.max(0, Math.ceil(c[2] - k[2])); z <= Math.min(MD[2] - 1, c[2] + k[2]); z++) for (let y = Math.max(0, Math.ceil(c[1] - k[1])); y <= Math.min(MD[1] - 1, c[1] + k[1]); y++) for (let x = Math.max(0, Math.ceil(c[0] - k[0])); x <= Math.min(MD[0] - 1, c[0] + k[0]); x++) { const e = Math.hypot((x - c[0]) / k[0], (y - c[1]) / k[1], (z - c[2]) / k[2]); if (e > 1) continue; const v = Math.min(255, (1 - e) * 2.2 * 255) | 0, i = x + MD[0] * (y + MD[1] * z); if (v > mask[i]) { mask[i] = v; ch = true; } } if (ch) upMask(); return ch; },
    level(h) { for (let y = 0; y < MD[1]; y++) { const wy = mn[1] + (y + .5) / MD[1] * (mx[1] - mn[1]), v = Math.max(0, Math.min(1, (h - wy) / 1.1)) * 255 | 0; if (!v) break; for (let z = 0; z < MD[2]; z++) for (let x = 0; x < MD[0]; x++) { const i = x + MD[0] * (y + MD[1] * z); if (v > mask[i]) mask[i] = v; } } upMask(); },
    clear() { mask.fill(0); upMask(); }, covered() { let n = 0; for (const p of pts) if (at(p) > 105) n++; return n / pts.length; }
  };
  return api;
}
