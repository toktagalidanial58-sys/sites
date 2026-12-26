import TX from './text.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
/* данные из ссылки: только текст, без разметки */
const Q = new URLSearchParams(location.search), clean = (s, n) => (s || '').replace(/[\u0000-\u001f<>`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const NM = clean(Q.get('n'), 60), WA = /^\d{10,15}$/.test((Q.get('wa') || '').replace(/\D/g, '')) ? Q.get('wa').replace(/\D/g, '') : '', AD = clean(Q.get('a'), 90);
const rr = parseFloat((Q.get('r') || '').replace(',', '.')), RT = rr >= 1 && rr <= 5 ? String(Math.round(rr * 10) / 10).replace('.', ',') : '', cc = parseInt(Q.get('c'), 10), CN = cc > 0 && cc < 1e6 ? String(cc).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : '';
let L = Q.get('l') === 'kz' || Q.get('l') === 'kk' ? 'kz' : 'ru', t = TX[L];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, money = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const B = { zone: 0, bz: 0, bs: 0, bd: 0, who: '', cond: 0, rev: 0, rf: -1, tab: 0 };
const PRICE = [10000, 10000, 10000], svgNS = 'http://www.w3.org/2000/svg', sv = (n, a) => { const e = document.createElementNS(svgNS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
const gis = () => 'https://2gis.kz/almaty/search/' + encodeURIComponent([NM, AD].filter(Boolean).join(' ') || t.name0);
function toast(s) { const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, 2600); }
function wa(m) { if (!WA) return toast(t.noWa); window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`, '_blank', 'noopener'); }
const message = () => t.msg({ n: NM, z: t.b1o[B.bz], s: t.b2o[B.bs], d: t.b3o[B.bd], who: B.who });

function seg(box, list, get, set) { box.textContent = ''; list.forEach((x, i) => { const b = el('button', '', x); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', get() === i); b.tabIndex = get() === i ? 0 : -1; b.onclick = () => { set(i); $$('button', box).forEach((e, j) => { e.setAttribute('aria-selected', j === i); e.tabIndex = j === i ? 0 : -1; }); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = $$('button', box)[(i + d + list.length) % list.length]; n.focus(); n.click(); } }; box.append(b); }); }
function chips(box, list, get, set) { box.textContent = ''; list.forEach((x, i) => { const b = el('button', 'chip', x); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', get() === i); b.onclick = () => { set(i); $$('button', box).forEach((e, j) => e.setAttribute('aria-checked', j === i)); }; box.append(b); }); }

function zone(i, from) { B.zone = i; if (from) $$('#zt button').forEach((e, j) => { e.setAttribute('aria-selected', 2 - j === i); e.tabIndex = 2 - j === i ? 0 : -1; }); const z = t.z[i], c = $('#zc'); c.textContent = ''; const a = el('div'), b = el('div'); const u = el('ul'); z.why.forEach(x => u.append(el('li', '', x))); a.append(el('h3', '', t.zWhy), u); b.append(el('h3', '', t.zDo), el('p', '', z.act)); c.append(a, b); if (z.warn) c.append(el('p', 'warn', z.warn)); const f = el('div', 'zf'), pr = el('p', 'pr'); pr.append(el('span', '', t.zPrice + ' '), el('b', '', t.from(money(PRICE[i])))); const g = el('a', 'lnk', t.sign); g.href = '#book'; g.onclick = () => { B.bz = i; form(); }; f.append(pr, g); c.append(f, el('p', 'fine', t.zNote)); yawAdd = 0; kick(); }
function cond(i, user) { B.cond = i; $$('#cl .row').forEach((r, j) => { r.classList.toggle('on', j === i); $('button', r).setAttribute('aria-expanded', j === i); }); $$('#ci img').forEach((m, j) => m.classList.toggle('on', j === i)); }
function review() { const L_ = t.r.filter(x => B.rf < 0 || x[0] === B.rf); B.rev = (B.rev + L_.length) % L_.length; const [z, q, w] = L_[B.rev], f = $('#rv'); f.textContent = ''; f.classList.remove('sw'); void f.offsetWidth; f.classList.add('sw'); f.append(el('blockquote', '', q)); const c = el('figcaption'); c.append(el('span', '', w), el('small', '', t.zN[z])); f.append(c); $('#ri').textContent = `${B.rev + 1} / ${L_.length}`; }
function form() { chips($('#f1'), t.b1o, () => B.bz, i => { B.bz = i; msg(); }); chips($('#f2'), t.b2o, () => B.bs, i => { B.bs = i; msg(); }); chips($('#f3'), t.b3o, () => B.bd, i => { B.bd = i; msg(); }); msg(); }
const msg = () => $('#msg').textContent = message();

/* карта */
const ROUTE = ['M-110 445 L435 445 L435 366', 'M555 90 L555 260 L490 260 L490 358 L452 358', 'M285 -60 L285 260 L383 260 L383 358 L420 358'];
function map() {
  const m = $('#map'); m.textContent = ''; const s = sv('svg', { viewBox: '0 0 760 600', role: 'img', 'aria-label': t.aH }); const g = sv('g', { transform: 'rotate(-9.700 380 300)' });
  const R = (x, y, w, h, c) => g.append(sv('rect', { x, y, width: w, height: h, rx: 7, class: c }));
  R(-120, -90, 1000, 790, 'gr');
  [[-90, -60, 180, 150], [120, -60, 150, 110], [120, 70, 150, 90], [300, -60, 240, 200], [570, -60, 150, 120], [570, 80, 150, 130], [750, -60, 160, 270], [-90, 120, 180, 130], [-90, 280, 110, 150], [50, 280, 220, 70], [50, 372, 220, 58], [-90, 460, 360, 180], [570, 240, 340, 110], [570, 380, 150, 260], [750, 380, 170, 260], [300, 460, 120, 180], [450, 460, 90, 180]].forEach(a => R(...a, 'bk'));
  R(120, 190, 150, 60, 'bk'); R(300, 170, 240, 70, 'pk'); [[318, 188], [352, 214], [392, 190], [430, 216], [470, 192], [512, 212]].forEach(([x, y]) => g.append(sv('circle', { cx: x, cy: y, r: 9, class: 'tr' })));
  R(300, 270, 70, 160, 'bk'); R(500, 270, 40, 160, 'bk'); [[60, 294, 60, 40], [140, 294, 50, 40], [205, 294, 50, 40], [590, 258, 90, 70], [720, 258, 60, 70], [320, 480, 80, 50], [320, 550, 80, 60], [140, -40, 100, 60], [330, -30, 60, 120], [420, -30, 90, 60], [590, 100, 50, 80], [660, 100, 40, 80], [-60, 150, 90, 70], [600, 410, 90, 60], [600, 500, 90, 90]].forEach(a => R(...a, 'hs'));
  ROUTE.forEach((d, i) => { g.append(sv('path', { d, class: 'r0', 'data-r': i }), sv('path', { d, class: 'r1', 'data-r': i, pathLength: 1 })); });
  g.append(sv('path', { d: 'M396 296 L486 296 L486 362 L408 362 Z', class: 'sh' })); R(394, 284, 84, 46, 'cn'); R(394, 322, 84, 24, 'cs'); [402, 420, 446, 464].forEach(x => g.append(sv('rect', { x, y: 330, width: 9, height: 8, rx: 1, class: 'wn' }))); g.append(sv('rect', { x: 431, y: 334, width: 11, height: 12, class: 'wn' }), sv('circle', { cx: 555, cy: 90, r: 9, class: 'sp' }), sv('rect', { x: 398, y: 384, width: 26, height: 26, rx: 6, class: 'cs' }));
  s.append(g); const tx = (x, y, q, c) => { const e = sv('text', { x, y, class: c || '' }); e.textContent = q; s.append(e); }; tx(296, 224, t.aPark); tx(532, 70, t.aStop); tx(400, 402, 'P', 'pk1');
  const f = sv('g', { class: 'pin', transform: 'translate(0 28)' }); f.append(sv('path', { d: 'M436 262c-16-20-27-33-27-48a27 27 0 0 1 54 0c0 15-11 28-27 48Z' }), sv('path', { d: 'M428 203h16v5h-16zM428 211h16v5h-16zM428 219h16v5h-16z', class: 'pi' })); s.append(f); m.append(s); route(B.tab);
}
function route(i) { B.tab = i; $$('#map [data-r]').forEach(p => { const on = +p.dataset.r === i; p.classList.remove('go'); p.classList.toggle('on', on); if (on) { void p.getBoundingClientRect(); p.classList.add('go'); } }); const o = $('#as'); o.textContent = ''; t.a[i].forEach(x => o.append(el('li', '', x))); }

/* маленький позвоночник сбоку: выпрямляется вместе с прокруткой */
const rail = $('#rail'), RM = []; for (let i = 0; i < 24; i++) { const g = sv('g', {}), w = 11 - i * .24, h = 8.6 - i * .16; g.append(sv('rect', { x: -w / 2 + 2, y: -h / 2, width: w, height: h, rx: 2.4 }), sv('path', { d: `M${-w / 2 + 2} 0l-${5.5 - i * .1} ${i > 4 && i < 17 ? 4 : 1.6}`, 'stroke-width': 2.2, 'stroke-linecap': 'round' })); rail.append(g); RM.push(g); }
function drawRail(p) { let x = 13, y = 290, a = 0; RM.forEach((g, i) => { const k = ss(0, 1, p * 1.5 - i / 23 * .5), good = [-5, -5, -4, -2, 0, 1, 2, 2.6, 2.8, 2.8, 2.4, 2, 1.6, 1, .4, -.4, -1.4, -2.4, -2.6, -2, -1.4, -.6, 0, 0][i], bad = [-2, 0, 1, 1.5, 2, 2.4, 2.8, 3, 3, 3, 2.8, 2.4, 2, 1.6, 1, .6, 0, -1, -2, -3, -3.4, -3, -2, 0][i]; a += mix(bad, good, k); const s = 12.7 - i * .1, r = (a + 8) * Math.PI / 180; g.setAttribute('transform', `translate(${(x - 4).toFixed(2)} ${y.toFixed(2)}) rotate(${(a + 8).toFixed(1)})`); g.style.fill = g.style.stroke = i === 1 || i === 2 ? `color-mix(in srgb, var(--c) ${Math.round((1 - p) * 100)}%, #9aa6ad)` : ''; x += Math.sin(r) * s * .42; y -= Math.cos(r) * s * .96; }); }

const cards = [];
function build() {
  document.documentElement.lang = t.lang; document.title = t.title(NM); $$('[data-t]').forEach(e => e.textContent = t[e.dataset.t]); $$('[data-n]').forEach(e => { e.textContent = NM || t.name0; e.title = NM; }); $$('[data-wa]').forEach(e => e.textContent = t.book); $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L)); $('#mb').setAttribute('aria-label', t.menu);
  const ids = ['#where', '#methods', '#docs', '#revs', '#faq', '#addr']; [$('#nav'), $('#menu')].forEach(n => { n.textContent = ''; t.nav.forEach((x, i) => { const a = el('a', '', x); a.href = ids[i]; a.onclick = () => menu(0); n.append(a); }); }); const mb = el('a', 'btn big', t.sign); mb.href = '#book'; mb.onclick = () => menu(0); $('#menu').append(mb);
  const rt = $('#rate'); rt.hidden = !RT; if (RT) rt.textContent = t.rate(RT, CN);
  seg($('#zt'), [...t.zN].reverse(), () => 2 - B.zone, i => zone(2 - i)); zone(B.zone);
  const lab = $('#lab'); lab.textContent = ''; ['bone', 'disc', 'nerve'].forEach((k, i) => { const d = el('div', 'lb'); d.append(el('span', '', t.iL[i])); d.dataset.k = k; lab.append(d); }); const cp = $('#caps'); cp.textContent = ''; t.i.forEach(([h, p]) => { const li = el('li'); li.append(el('h3', '', h), el('p', '', p)); cp.append(li); });
  const c = $('#cl'), ci = $('#ci'); c.textContent = ci.textContent = ''; t.c.forEach(([h, p], i) => { const r = el('div', 'row'), b = el('button', '', h); b.type = 'button'; b.onclick = () => cond(i, 1); r.onpointerenter = e => { if (e.pointerType === 'mouse') cond(i); }; const im = el('img'); im.src = `img/c${i}.webp`; im.alt = ''; im.loading = 'lazy'; im.width = im.height = 800; const w = el('div', 'rw'), q = el('div'); const mi = im.cloneNode(); q.append(mi, el('p', '', p)); w.append(q); r.append(b, w); c.append(r); ci.append(im); }); cond(B.cond);
  const mt = $('#mt'); mt.textContent = ''; t.m.forEach(([h, f, w, p], i) => { const r = el('div', i ? 'mr' : 'mr first'); const a = el('div', 'ma'); a.append(el('h3', '', h), el('p', '', f)); const z = el('div', 'mz'); z.append(el('span', '', w), el('b', '', `${money(p)} ₸`)); r.append(a, z); if (!i) { const b = el('a', 'btn wt', t.sign); b.href = '#book'; r.append(b); } mt.append(r); });
  const s = $('#st'); s.textContent = ''; t.s.forEach(([h, p]) => { const li = el('li'); li.append(el('h3', '', h), el('p', '', p)); s.append(li); });
  const tr = $('#tr'); tr.textContent = ''; t.t.forEach(([h, p]) => { const d = el('div'); d.append(el('dt', '', h), el('dd', '', p)); tr.append(d); });
  const dg = $('#dg'); dg.textContent = ''; t.d.forEach(([h, p], i) => { const d = el('article', 'doc d' + i), f = el('div', 'df'); f.append(el('span', '', t.dPh)); const x = el('div', 'dx'); x.append(el('h3', '', h), el('p', '', p), el('small', '', `${t.dN} · ${t.dE}`)); d.append(f, x); dg.append(d); });
  const lg = $('#lg'); lg.textContent = ''; cards.length = 0; t.l.forEach((h, i) => { const b = el('button', 'lc l' + i); b.type = 'button'; b.append(sheet(h, t.lIn[i])); b.onclick = () => { if (b.dataset.mv) return; $('#dc').textContent = ''; const q = sheet(h, t.lIn[i]); $('#dc').append(q); $('#dlg').showModal(); tilt($('#dc'), q); }; lg.append(b); tilt(b, b.firstChild, 1); });
  chips($('#rf'), [t.rAll, ...[2, 1, 0].map(i => t.zN[i])], () => B.rf < 0 ? 0 : 3 - B.rf, i => { B.rf = i ? 3 - i : -1; B.rev = 0; review(); }); $$('#rf button').forEach(b => b.removeAttribute('role')); review(); $('#rp').setAttribute('aria-label', t.rPrev); $('#rx').setAttribute('aria-label', t.rNext); $('#r2').href = $('#a2').href = gis();
  const qa = $('#qa'); qa.textContent = ''; t.q.forEach(([h, p], i) => { const d = el('details'); d.open = !i; d.append(el('summary', '', h), el('p', '', p)); qa.append(d); }); const ul = $('#ul'); ul.textContent = ''; t.u.forEach(x => ul.append(el('li', '', x)));
  $('#av').textContent = AD || t.aNo; seg($('#at'), t.aT, () => B.tab, route); const af = $('#af'); af.textContent = ''; t.aF.forEach(([a, b]) => { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); af.append(d); }); map();
  form(); $('#fa').textContent = AD; const bc = $('#bc'); if (WA) bc.href = 'tel:+' + WA; else { bc.removeAttribute('href'); bc.onclick = () => toast(t.noWa); } see();
}
/* документ под стеклом */
function sheet(h, x) { const s = el('div', 'sheet'); s.append(el('i', 'ed'), el('div', 'pp')); const p = s.lastChild; p.append(el('b', '', h), el('span', '', x), el('u'), el('u'), el('u')); s.append(el('i', 'gl')); return s; }
function tilt(box, s, idle) { const set = (x, y) => { s.style.setProperty('--x', x.toFixed(3)); s.style.setProperty('--y', y.toFixed(3)); }; let sx = 0, sy = 0; box.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; delete box.dataset.mv; }); box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); if (e.pointerType !== 'mouse' && Math.abs(e.clientX - sx) > 8) box.dataset.mv = 1; s.classList.add('hot'); set(cl((e.clientX - r.left) / r.width) * 2 - 1, cl((e.clientY - r.top) / r.height) * 2 - 1); }); const off = () => { s.classList.remove('hot'); setTimeout(() => delete box.dataset.mv, 60); if (!idle) set(0, 0); }; box.addEventListener('pointerleave', off); box.addEventListener('pointercancel', off); if (idle) cards.push([box, s, set]); else set(0, 0); }

/* ---------- 3D ---------- */
let W = null, vw = innerWidth, vh = innerHeight, wide = vw >= 900, vis = true, need = true, last = 0, slow = 0, dpr = 1, yawAdd = 0, px = 0, first = true; const kick = () => { need = true; };
const cur = {}, KEY = ['post', 'pain', 'bulge', 'gap', 'nerve', 'yaw', 'pitch', 'idx', 'k', 'h', 'sx', 'sy', 'pr', 'op'];
const VIEW = { // idx: уровень, куда смотрит камера; k: 0 весь позвоночник, 1 крупно
  hero: () => wide ? { yaw: 118, pitch: 2, idx: 8, k: 0, h: 70, sx: .21, sy: .015 } : { yaw: 118, pitch: 2, idx: 8, k: 0, h: 96 * cl(vh / vw / 2.16, .82, 1.05), sx: .10, sy: -.065 },
  z: i => { const a = [{ yaw: 142, idx: 1.6, h: 34 }, { yaw: 148, idx: 10.5, h: 46 }, { yaw: 122, idx: 19.6, h: 25 }][i]; return { ...a, k: 1, pitch: i === 2 ? 4 : 0, sx: wide ? .20 : .02, sy: wide ? 0 : .17, h: a.h * (wide ? 1 : 2.35 * cl(vh / vw / 2.16, .8, 1)) }; },
  in: p => ({ yaw: mix(150, 106, ss(0, .32, p)) + mix(0, -5, ss(.4, 1, p)), idx: .52, k: 1, pitch: mix(0, 3, p), h: (wide ? 1 : 1.75) * mix(24, 13.5, ss(0, .36, p)), sx: wide ? .17 : .04, sy: wide ? 0 : .055 }),
  book: () => wide ? { yaw: 150, pitch: 0, idx: 8, k: 0, h: 78, sx: .25, sy: 0 } : { yaw: 150, pitch: 0, idx: 12, k: .6, h: 92, sx: .23, sy: .16 },
};
const sec = {}; function measure() { vw = innerWidth; vh = innerHeight; wide = vw >= 900; ['hero', 'where', 'inside', 'book'].forEach(k => { const r = $('#' + k).getBoundingClientRect(); sec[k] = { t: r.top + scrollY, h: r.height }; }); if (W) { W.size(vw, vh, dpr); need = true; } }
function target(now) {
  const y = scrollY, a = cl(y / Math.max(1, sec.where.t - vh * .10)), ip = cl((y - sec.inside.t) / Math.max(1, sec.inside.h - vh)), o = { post: 0, pain: 1, bulge: 0, gap: 0, nerve: 0, pr: 3.3, op: .2, zone: 0 };
  const e = calm ? 0 : Math.sin(now * .00042) * 5;
  if (y > sec.book.t - vh * 1.2) { Object.assign(o, VIEW.book(), { post: 1, pain: 0 }); o.yaw += e * 1.6; return o; }
  const mid = sec.inside.t - vh * .55;
  if (y < mid) { const A = VIEW.hero(), Z = VIEW.z(B.zone), k = ss(.25, 1, a); KEY.forEach(q => { if (q in A) o[q] = mix(A[q], Z[q], k); }); o.post = mix(0, .5, ss(0, 1, a)); o.zone = k > .5 ? B.zone + 1 : 0; o.pain = k > .5 ? .5 * ss(.5, .9, k) : 1 - ss(.2, .5, k) * .9; o.yaw += e * (1 - k * .55) + px * 7 + yawAdd * k; return o; }
  Object.assign(o, VIEW.in(ip)); o.post = .72; o.nerve = 1; o.bulge = ss(.36, .56, ip) * (1 - ss(.70, .94, ip)); o.gap = ss(.72, .96, ip); o.pain = o.bulge * .85; o.pr = 1.9; o.yaw += e * .5; o.ip = ip; return o;
}
function frame(now) {
  requestAnimationFrame(frame); if (!W || !vis || document.hidden) return; const dt = Math.min(.1, (now - last) / 1000); if (calm && !need) return; if (slow > 2 && !need && now - last < 90) return; const t0 = performance.now(); last = now; const o = target(now), S = W.S; const k = first || calm ? 1 : 1 - Math.exp(-dt * 6.5); let mv = 0; KEY.forEach(q => { if (cur[q] == null) cur[q] = o[q]; const d = (o[q] - cur[q]) * k; cur[q] += d; mv += Math.abs(d); }); need = calm ? mv > .001 : false;
  if (S.zone !== o.zone) { if (!first && cur.pain > .12) cur.pain *= .55; if (cur.pain <= .12 || first) S.zone = o.zone; else need = true; } first = false;
  Object.assign(S, cur); S.look = ['all', cl(cur.idx, 0, 23), cur.k]; W.render(now / 1000); const ms = performance.now() - t0;
  if (o.ip != null) labels(o.ip); else if (labels.on) { $('#lab').style.opacity = 0; labels.on = 0; }
  if (!document.documentElement.classList.contains('g3')) document.documentElement.classList.add('g3');
  frame.n = (frame.n || 0) + 1; if (frame.n > 6) { frame.a = (frame.a || dt * 1000) * .9 + Math.max(ms, dt * 1000) * .1; if (frame.n % 45 === 0 && frame.a > 30 && dpr > .8) { dpr = Math.max(.8, dpr * .8); W.size(vw, vh, dpr); frame.a = 0; } else if (frame.a > 70 && dpr <= .8) slow = 3; }
}
function labels(p) { const box = $('#lab'), on = ss(.24, .34, p); box.style.opacity = on; labels.on = 1; if (on) $$('.lb', box).forEach(d => { const [x, y] = W.mark(d.dataset.k); d.classList.toggle('fl', x * vw + 190 > vw); d.style.transform = `translate(${(x * vw).toFixed(1)}px,${(y * vh).toFixed(1)}px)`; }); $$('#caps li').forEach((c, i) => c.classList.toggle('on', i === (p < .38 ? 0 : p < .70 ? 1 : 2))); }
async function start3d() { try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return; const m = await import('./engine.js'); const w = await m.createSpine($('#gl'), { keep: Q.has('shot') }); dpr = Math.min(devicePixelRatio || 1, vw < 900 ? 2 : 1.75); W = w; measure(); window.__s = { W, B, cur, target, frame, sec, zone, set first(v) { first = v; } }; requestAnimationFrame(frame); } catch (e) { document.documentElement.classList.add('no3'); } }

/* ---------- прокрутка ---------- */
function see() {
  const y = scrollY, H = document.documentElement.scrollHeight - vh, r = $('#hero .btn').getBoundingClientRect(), f = $('#form button[type=submit]').getBoundingClientRect(), sol = $('.solid').getBoundingClientRect(); vis = sol.top > 0 || sol.bottom < vh; document.documentElement.classList.toggle('rl', !vis || (sol.top < vh * .3 && sol.bottom > vh * .7)); drawRail(cl(y / Math.max(1, sec.book ? sec.book.t - vh * .3 : H))); need = true;
  $('#hd').classList.toggle('on', y > 20); $('#bar').classList.toggle('on', r.bottom < 0 && !(f.top < vh && f.bottom > 0));
  if (!W && sec.inside) { const p = cl((y - sec.inside.t) / Math.max(1, sec.inside.h - vh)); $$('#caps li').forEach((c, i) => c.classList.toggle('on', i === (p < .38 ? 0 : p < .70 ? 1 : 2))); }
  if (!calm) cards.forEach(([b, s, set], i) => { if (s.classList.contains('hot')) return; const q = b.getBoundingClientRect(); if (q.bottom < 0 || q.top > vh) return; const k = (q.top + q.height / 2) / vh * 2 - 1; set(cl(-k * .9 + (i - 1) * .3, -1, 1), cl(k * .8, -1, 1)); });
}
function menu(v) { const m = $('#menu'), o = v == null ? m.hidden : !!v; m.hidden = !o; $('#mb').setAttribute('aria-expanded', o); document.documentElement.classList.toggle('mo', o); }
$('#mb').onclick = () => menu(); addEventListener('keydown', e => { if (e.key === 'Escape') menu(0); });
$$('.lang button').forEach(b => b.onclick = () => { L = b.dataset.l; t = TX[L]; const u = new URL(location.href); if (L === 'kz') u.searchParams.set('l', 'kz'); else u.searchParams.delete('l'); history.replaceState(null, '', u); build(); measure(); });
$$('[data-wa],[data-hi]').forEach(b => b.onclick = () => wa(t.hi(NM))); $('#form').addEventListener('submit', e => { e.preventDefault(); wa(message()); }); $('#who').addEventListener('input', e => { B.who = clean(e.target.value, 40); msg(); });
$('#rp').onclick = () => { B.rev--; review(); }; $('#rx').onclick = () => { B.rev++; review(); }; $('#dx').onclick = () => $('#dlg').close(); $('#dlg').onclick = e => { if (e.target.id === 'dlg') e.target.close(); };
{ const g = $('#grab'); let d = null; g.addEventListener('pointerdown', e => { d = { x: e.clientX, y: e.clientY, a: yawAdd, m: 0 }; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!d) return; d.m = Math.max(d.m, Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y)); yawAdd = d.a + (e.clientX - d.x) * .45; g.classList.add('used'); kick(); }); g.addEventListener('pointerup', e => { if (d && d.m < 8 && W) { let z = 0; for (const [ox, oy] of [[0, 0], [-14, 0], [14, 0], [0, -14], [0, 14], [-28, 0], [28, 0]]) if ((z = W.pick((e.clientX + ox) / vw, (e.clientY + oy) / vh))) break; const r = g.getBoundingClientRect(), f = (e.clientY - r.top) / r.height; if (z) { let q = z - 1; if (q === B.zone && B.zone !== (f < .3 ? 2 : f > .7 ? 0 : B.zone)) q += f < .3 ? 1 : -1; zone(q, 1); } } d = null; }); g.addEventListener('pointercancel', () => d = null); }
if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', e => { px = e.clientX / vw * 2 - 1; }, { passive: true });
addEventListener('scroll', see, { passive: true }); addEventListener('resize', () => { if (innerWidth !== vw || Math.abs(innerHeight - vh) > 130) { measure(); see(); } });
build(); measure(); see(); if (document.fonts) document.fonts.ready.then(() => { measure(); see(); });
if ('IntersectionObserver' in window && !calm) { document.documentElement.classList.add('io'); const io = new IntersectionObserver(a => a.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: .18 }); $$('.solid section').forEach(s => io.observe(s)); }
(window.requestIdleCallback || (f => setTimeout(f, 60)))(start3d, { timeout: 500 });
