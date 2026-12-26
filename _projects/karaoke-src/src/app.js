import { createWorld, fam } from './engine.js';
import { createAudio, song, END, LEAD } from './audio.js';
import { T } from './text.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), st = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const q = new URLSearchParams(location.search), clean = (v, n) => String(v || '').replace(/[<>"'`*_~\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const NM = clean(q.get('n'), 26), NAME = NM || 'Дауыс', WA = /^7\d{10}$/.test(q.get('wa') || '') ? q.get('wa') : '', RATE = /^[1-5]([.,]\d)?$/.test(q.get('r') || '') ? q.get('r').replace('.', ',') : '', CNT = /^\d{1,5}$/.test(q.get('c') || '') ? q.get('c') : '', ADDR = clean(q.get('a'), 70);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(pointer:coarse)').matches || innerWidth < 720, GIS = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NM ? NM + ' караоке' : 'караоке');
let L = 'ru'; try { L = localStorage.getItem('kar-l') === 'kz' ? 'kz' : 'ru'; } catch (e) { } if (q.get('l')) L = q.get('l') === 'kz' ? 'kz' : 'ru';
let t = T[L]; const B = { room: 0, hour: 5, we: 0, dur: 2, day: 0, occ: 0, who: '', score: 0, sum: 20000, to: '' };
const HOURS = [...Array(16)].map((_, i) => String((14 + i) % 24).padStart(2, '0') + ':00'), PR = [3, 3, 3, 3.5, 4.5, 6, 7, 8, 8, 7.5, 7, 6, 5, 4, 3.5, 3], MUL = [1, 1.5, 1.8, 3], GST = [6, 10, 12, 25], CERT = [10000, 20000, 30000, 50000], TILE = ['mic', 'sound', 'screen', 'table'];
const money = n => String(Math.round(n / 100) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), rate = i => PR[i] * (B.we ? 1.4 : 1) * MUL[B.room] * 1000;

/* ---- строки, которые закрашиваются как в караоке ---- */
function sung(e, text) { e.textContent = ''; e.setAttribute('aria-label', text); text.split(' ').forEach((w, i, a) => { const s = el('span', w, 'w'); s.setAttribute('aria-hidden', 'true'); e.append(s); if (i < a.length - 1) e.append(' '); }); e._w = $$('.w', e); e._n = e._w.map(w => w.textContent.length); e._s = e._n.reduce((a, b) => a + b, 0); fill(e, calm ? 1 : e._p || 0); }
function fill(e, p) { e._p = p; let a = 0; const x = p * e._s; e._w.forEach((w, i) => { const k = cl((x - a) / e._n[i]); a += e._n[i]; if (w._k !== k) { w._k = k; w.style.setProperty('--k', (100 - k * 100).toFixed(1) + '%'); w.classList.toggle('now', k > 0 && k < 1); } }); }
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting && !x.target._on) { const e = x.target; e._on = 1; const t0 = performance.now(), D = 380 + e._s * 42; const f = n => { const p = cl((n - t0) / D); fill(e, p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); } }), { threshold: .6 });

/* ---- 3D ---- */
let W = null; try { W = createWorld($('#gl'), { phone }); } catch (e) { document.documentElement.classList.add('nogl'); }
const S = W ? W.S : {}; S.name = NAME;
const au = createAudio();

/* ---- тексты ---- */
function chips(box, arr, get, set) { box.textContent = ''; arr.forEach((x, i) => { const b = el('button', x, 'chip'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', get() === i); b.onclick = () => { set(i); upd(); }; box.append(b); }); box._get = get; }
const sync = box => $$('.chip', box).forEach((b, i) => b.setAttribute('aria-checked', box._get() === i));
function lang() {
  document.documentElement.lang = L === 'kz' ? 'kk' : 'ru'; document.title = `${NAME}: ${t.title}`; $$('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L));
  $$('[data-n]').forEach(e => { e.textContent = NAME; e.style.fontFamily = fam(NAME); }); $$('[data-t]').forEach(e => { const v = t[e.dataset.t]; if (v == null) return; e.classList.contains('sung') ? sung(e, v) : e.textContent = v; }); $$('.sung[data-t]').forEach(e => { if (!e.closest('.cap')) io.observe(e); });
  const r = $('#rate'); r.hidden = !(RATE && CNT); r.textContent = RATE && CNT ? t.rate(RATE, CNT) : '';
  const nm = i => t.sizeN[i]; chips($('#cSize'), t.sizeN, () => B.room, i => B.room = i); chips($('#vRooms'), t.sizeN, () => B.room, i => { B.room = i; S.yaw = 0; });
  const cards = $('#cards'); cards.textContent = ''; t.sizeN.forEach((n, i) => { const c = el('article', null, 'card'), im = el('img'); im.src = `img/room${i}.webp`; im.alt = n; im.loading = 'lazy'; im.width = 1200; im.height = 900; const ph = el('button', null, 'ph3'); ph.type = 'button'; ph.setAttribute('aria-label', `${t.look}: ${n}`); const lk = el('span', t.look, 'lk'); ph.append(im, lk); ph.onclick = () => view(i); const bd = el('div', null, 'cb'), hd = el('div', null, 'ch'); hd.append(el('h3', n), el('span', `${t.sizeL}: ${t.sizes[i]}`)); const ft = el('div', null, 'cf'); const bk = el('a', t.take, 'btn sm'); bk.href = '#price'; bk.onclick = () => { B.room = i; upd(); }; ft.append(el('b', t.price0(money(3000 * MUL[i]))), bk); bd.append(hd, el('p', t.rD[i]), ft); c.append(ph, bd); cards.append(c); });
  const yb = $('#bento'); yb.textContent = ''; t.yB.forEach(([h, d], i) => { const c = el('div', null, 'tile t' + i); if (TILE[i]) { const im = el('img'); im.src = `img/${TILE[i]}.webp`; im.alt = ''; im.loading = 'lazy'; c.append(im); } const w = el('div'); w.append(el('h3', h), el('p', d)); c.append(w); yb.append(c); });
  const rv = $('#revs'); rv.textContent = ''; t.rev.forEach(([h, d]) => { const c = el('figure'); c.append(el('blockquote', d), el('figcaption', h)); rv.append(c); });
  const fc = $('#facts'); fc.textContent = ''; [[ADDR || t.noAddr, '#where'], [t.hours, ''], [t.f3(money(3000)), '#price'], RATE && CNT ? [t.f4(RATE, CNT), '#revs_'] : null].forEach((x, i) => { if (!x) return; const d = el('div'); d.append(el('dt', t.facts[i]), el('dd', x[0])); fc.append(d); });
  chips($('#cCert'), CERT.map(x => money(x) + ' ₸'), () => CERT.indexOf(B.sum), i => B.sum = CERT[i]); $('#bar b').textContent = t.price0(money(3000));
  chips($('#cWe'), t.wd, () => B.we, i => B.we = i); chips($('#cDur'), [1, 2, 3, 4].map(t.h), () => B.dur - 1, i => B.dur = i + 1);
  chips($('#fD'), t.days, () => B.day, i => { B.day = i; B.we = i === 2 || i === 3 ? 1 : B.we; }); chips($('#fG'), t.sizeN.map((n, i) => `${n}, ${t.sizes[i]}`), () => B.room, i => B.room = i); chips($('#fO'), t.occ, () => B.occ, i => B.occ = i);
  const s = $('#fT'); s.textContent = ''; HOURS.forEach((h, i) => { const o = el('option', h); o.value = i; s.append(o); });
  const qa = $('#qa'); qa.textContent = ''; t.qa.forEach(([a, b], i) => { const d = el('details'), m = el('summary', a); d.append(m, el('p', b)); if (!i) d.open = true; qa.append(d); });
  const dl = $('#wl'); dl.textContent = ''; $('#waddr').textContent = ADDR || t.noAddr; [t.hours, WA ? '+' + WA.replace(/^7(\d{3})(\d{3})(\d{2})(\d{2})$/, '7 $1 $2 $3 $4') : t.wB].forEach((v, i) => dl.append(el('dt', t.wL[i]), el('dd', v)));
  S.sub = t.kara; { const i = ADDR.lastIndexOf(','), n = i > 0 ? ADDR.slice(i + 1).trim() : ''; const ok = n && n.length < 9; if (W) W.drawStreet(NAME, ok ? ADDR.slice(0, i).trim() : ADDR || t.plate, ok ? n : '', t.kara.toUpperCase()); } const rn = $('#rnum'); rn.hidden = !(RATE && CNT); $('#rbig').textContent = RATE; $('#rcnt').textContent = CNT ? t.cnt(CNT) : ''; upd(); fit();
}
const message = () => t.msg({ n: NM, d: t.days[B.day], t: HOURS[B.hour], h: B.dur, g: t.sizeN[B.room], gs: t.sizes[B.room], o: t.occ[B.occ], who: B.who, s: B.score });
let lastH = -1;
function upd() {

  $$('[role=radiogroup]').forEach(sync); if (W) S.mood = B.room; document.documentElement.dataset.mood = B.room; $('#vName').textContent = t.sizeN[B.room]; $('#vInfo').textContent = `${t.sizeL}: ${t.sizes[B.room]}, ${t.price0(money(3000 * MUL[B.room]))}`; $('#gS').textContent = money(B.sum) + ' ₸'; $('#gW').textContent = B.to || t.gWho;
  const sum = [...Array(B.dur)].reduce((a, _, i) => a + rate(Math.min(15, B.hour + i)), 0); $('#sum').textContent = money(sum) + ' ₸'; $('#per').textContent = t.per(GST[B.room], money(sum / GST[B.room])); $('#hr').textContent = HOURS[B.hour]; $('#hrT').textContent = t.from(String((14 + B.hour + B.dur) % 24).padStart(2, '0') + ':00');
  const mx = 8 * 1.4; $$('#eq i').forEach((b, i) => { b.style.setProperty('--h', (PR[i] * (B.we ? 1.4 : 1) / mx * 100).toFixed(1) + '%'); b.className = i >= B.hour && i < B.hour + B.dur ? 'on' : ''; }); const e = $('#eq'); e.setAttribute('aria-valuenow', B.hour); e.setAttribute('aria-valuetext', HOURS[B.hour]); $('#fT').value = B.hour; $('#msg').textContent = message();
  if (lastH !== B.hour && lastH >= 0 && W) S.beat = .6; lastH = B.hour;
}
/* ---- эквалайзер с ценами ---- */
{ const e = $('#eq'); HOURS.forEach((h, i) => { const b = el('i'); b.style.setProperty('--i', i); e.append(b); if (i % 3 === 0) { const s = el('span', h.slice(0, 2)); s.style.left = (i + .5) / 16 * 100 + '%'; $('#eqL').append(s); } });
  let on = 0; const mv = x => { const r = e.getBoundingClientRect(); const i = cl(Math.floor((x - r.left) / r.width * 16), 0, 15); if (i !== B.hour) { B.hour = i; upd(); } }; e.addEventListener('pointerdown', v => { on = 1; e.setPointerCapture(v.pointerId); mv(v.clientX); }); e.addEventListener('pointermove', v => on && mv(v.clientX)); ['pointerup', 'pointercancel'].forEach(n => e.addEventListener(n, () => on = 0));
  e.addEventListener('keydown', v => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key]; if (d) { v.preventDefault(); B.hour = cl(B.hour + d, 0, 15); upd(); } }); }
/* ---- сертификат ---- */
{ const c = $('#cert'), w = $('.gc'); $('#gTo').addEventListener('input', e => { B.to = clean(e.target.value, 28); upd(); }); $('#gForm').addEventListener('submit', e => { e.preventDefault(); go(t.gMsg(NM, money(B.sum), B.to), $('#gForm .btn')); });
  if (!calm) { w.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = w.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`; c.style.setProperty('--sh', 50 + x * 90 + '%'); }); w.addEventListener('pointerleave', () => { c.style.transform = ''; }); addEventListener('scroll', () => { if (!phone) return; const r = w.getBoundingClientRect(), k = cl((r.top + r.height / 2) / innerHeight) - .5; c.style.transform = `rotateX(${k * 26}deg) rotateY(${k * -16}deg)`; c.style.setProperty('--sh', 50 + k * 120 + '%'); }, { passive: true }); } }
/* ---- 3D-осмотр поверх сайта ---- */
let open3 = false, back = null; const V = $('#view');
function view(i) { if (!W) { location.hash = 'price'; return; } if (G.on) finish(false); back = document.activeElement; open3 = true; B.room = i; S.yaw = 0; S.snap = 1; S.view = 'rooms'; V.hidden = false; document.documentElement.classList.add('v3'); $('main').inert = true; $('.nav').inert = true; upd(); $('#vX').focus({ preventScroll: true }); setTimeout(() => S.snap = 0, 300); }
function shut() { if (!open3) return; open3 = false; V.hidden = true; document.documentElement.classList.remove('v3'); $('main').inert = false; $('.nav').inert = false; scroll(); if (back) back.focus({ preventScroll: true }); }
$('#vX').onclick = shut; $('#vBook').onclick = () => { shut(); $('#price').scrollIntoView(); }; addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); menu(0); } });
/* ---- меню ---- */
const menu = v => { const m = $('#menu'), o = v == null ? m.hidden : !!v; m.hidden = !o; $('#burger').setAttribute('aria-expanded', o); document.documentElement.classList.toggle('mo', o); }; $('#burger').onclick = () => menu(); $$('#menu a').forEach(a => a.addEventListener('click', () => menu(0)));
/* ---- осмотреться в кабинке ---- */
{ const h = $('#drag'); let x0 = null, y0 = 0; h.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = S.yaw || 0; h.setPointerCapture(e.pointerId); }); h.addEventListener('pointermove', e => { if (x0 != null) S.yaw = cl(y0 - (e.clientX - x0) / innerWidth * (phone ? 2.2 : 1.6), -2.4, .75); }); ['pointerup', 'pointercancel'].forEach(n => h.addEventListener(n, () => x0 = null)); }

/* ---- спеть на сайте ---- */
const G = { on: 0, voice: 0, N: [], f: null, sum: 0, max: 0, trail: [], good: 0, lt: 0 }, cv = $('#lane'), cx = cv.getContext('2d'); const LO = 64, HI = 81;
function sizeLane() { const d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; }
const words = l => t.lines[l].join('');
async function begin(voice) {
  $('#sErr').textContent = ''; if (voice) { try { await au.mic(); } catch (e) { $('#sErr').textContent = t.noMic; return; } }
  Object.assign(G, { on: 1, voice, N: song(t.lines), f: null, sum: 0, max: 0, trail: [], good: 0, lt: 0 }); $('#sing').dataset.s = 'play'; $('#how').textContent = voice ? t.howV : t.howF; $('#live').textContent = '0'; sizeLane(); await au.start(voice); $('#sing').scrollIntoView({ block: 'start', behavior: 'auto' });
}
function finish(show) { if (!G.on) return; G.on = 0; au.note(null); au.stop(); S.line = null; S.lvl = 0; if (!show) { $('#sing').dataset.s = 'idle'; return; } const a = cl(G.max ? G.sum / G.max : 0), pts = Math.round(100 * Math.pow(a, .72)); B.score = pts >= 40 ? pts : 0; $('#sing').dataset.s = 'done'; $('#res').textContent = t.res[pts < 40 ? 0 : pts < 65 ? 1 : pts < 85 ? 2 : 3]; const o = $('#pts'), t0 = performance.now(); const f = n => { const k = calm ? 1 : cl((n - t0) / 1100); o.textContent = Math.round(pts * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); S.beat = 2; upd(); }
$('#bF').onclick = () => begin(0); $('#bV').onclick = () => begin(1); $('#bA').onclick = () => begin(G.voice); $('#bS').onclick = () => finish(G.sum > 0);
{ const g = e => { const r = cv.getBoundingClientRect(); G.f = LO + (1 - cl((e.clientY - r.top) / r.height)) * (HI - LO); }; cv.addEventListener('pointerdown', e => { if (!G.on || G.voice) return; cv.setPointerCapture(e.pointerId); g(e); }); cv.addEventListener('pointermove', e => { if (G.on && !G.voice && G.f != null) g(e); }); ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { G.f = null; })); }
let bt = -1;
function play(dt) {
  const b = au.now(); if (b > END) return finish(true); const fb = Math.floor(b); if (fb !== bt) { bt = fb; S.beat = 1; }
  let v = 0, m = G.f; if (G.voice) { const x = au.listen(); v = cl(x.v * 7); m = x.m; } else v = m != null ? .7 : 0;
  const n = G.N.find(x => b >= x.t && b < x.t + x.d); let ok = 0;
  if (!G.voice && m != null) { const s = n && Math.abs(m - n.m) < 1.3 ? m + (n.m - m) * .65 : m; au.note(s); m = s; } else if (!G.voice) au.note(null);
  if (n) { G.max += dt; if (m != null) { let d = Math.abs(m - n.m); if (G.voice) { d = ((m - n.m) % 12 + 18) % 12 - 6; d = Math.abs(d); ok = .55 + .45 * cl(1.35 - d / 3); } else ok = cl(1.25 - d / 2.6); G.sum += ok * dt; } else if (G.voice && v > .1) { ok = .45; G.sum += ok * dt; } }
  G.good += (ok - G.good) * Math.min(1, dt * 8); S.lvl = (S.lvl || 0) + (v * (.35 + G.good * .75) - (S.lvl || 0)) * Math.min(1, dt * 9); if (G.max > .3) $('#live').textContent = Math.round(100 * Math.pow(cl(G.sum / G.max), .72));
  const l = b < LEAD + 7.6 ? 0 : 1, ln = G.N.filter(x => x.l === l); let c = 0, tot = 0; ln.forEach(x => { const w = x.s.length; tot += w; c += w * cl((b - x.t) / Math.max(.1, x.d)); }); S.line = b < LEAD - .1 ? t.ready + ' ' + Math.max(1, Math.ceil(LEAD - b)) : words(l); S.lineP = b < LEAD - .1 ? 0 : c / tot;
  // дорожка нот
  const w = cv.width, h = cv.height, X = x => w * .24 + (x - b) * (cv.clientWidth < 520 ? .205 : .12) * w, Y = k => h * (1 - (k - LO) / (HI - LO)); cx.clearRect(0, 0, w, h); const th = h * .062; cx.lineCap = 'round'; cx.lineJoin = 'round';
  cx.strokeStyle = 'rgba(255,255,255,.09)'; cx.lineWidth = 1; for (let k = 66; k < 81; k += 3) { cx.beginPath(); cx.moveTo(0, Y(k)); cx.lineTo(w, Y(k)); cx.stroke(); }
  cx.fillStyle = 'rgba(255,255,255,.28)'; cx.fillRect(w * .24 - 1, 0, 2, h);
  const F = Math.round(Math.min(h * .115, w * .062)); cx.font = `italic 900 ${F}px ${fam(words(0) + words(1))}`; cx.textAlign = 'left';
  G.N.forEach(x => { const a = X(x.t), z = X(x.t + x.d); if (z < -20 || a > w + 20) return; const y = Y(x.m), k = cl((b - x.t) / x.d); cx.lineWidth = th; cx.strokeStyle = 'rgba(255,255,255,.26)'; cx.beginPath(); cx.moveTo(a + th / 2, y); cx.lineTo(Math.max(a + th / 2 + 1, z - th / 2), y); cx.stroke(); if (k > 0) { cx.strokeStyle = '#ffd23e'; cx.beginPath(); cx.moveTo(a + th / 2, y); cx.lineTo(a + th / 2 + Math.max(1, (z - a - th) * k), y); cx.stroke(); } cx.fillStyle = k > 0 ? '#ffd23e' : '#fff'; cx.fillText(x.s.trim(), a, y - th * .95); });
  G.trail.push([b, m, ok]); if (G.trail.length > 90) G.trail.shift(); const oct = k => { while (k < LO) k += 12; while (k > HI) k -= 12; return k; }; for (let i = 1; i < G.trail.length; i++) { const p = G.trail[i - 1], r = G.trail[i]; if (p[1] == null || r[1] == null) continue; const y1 = Y(oct(p[1])), y2 = Y(oct(r[1])); if (Math.abs(y1 - y2) > h * .4) continue; cx.globalAlpha = i / G.trail.length; cx.strokeStyle = r[2] > .5 ? '#fff' : '#ff5a4a'; cx.lineWidth = th * .42; cx.beginPath(); cx.moveTo(X(p[0]), y1); cx.lineTo(X(r[0]), y2); cx.stroke(); } cx.globalAlpha = 1;
  if (m != null) { const y = Y(oct(m)), g = cx.createRadialGradient(w * .24, y, 0, w * .24, y, th * 2.6); g.addColorStop(0, ok > .5 ? 'rgba(255,220,120,.9)' : 'rgba(255,90,74,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(w * .24 - th * 3, y - th * 3, th * 6, th * 6); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(w * .24, y, th * .55, 0, 7); cx.fill(); }
}

/* ---- бронь ---- */
function go(m, b) { if (WA) return window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`, '_blank', 'noopener'); const o = b.textContent; b.textContent = t.noWa; setTimeout(() => b.textContent = o, 2400); }
const send = b => go(message(), b);
$('#form').addEventListener('submit', e => { e.preventDefault(); send($('#form .btn')); }); $('#fName').addEventListener('input', e => { B.who = clean(e.target.value, 40); upd(); }); $('#fT').addEventListener('change', e => { B.hour = +e.target.value; upd(); });
$('#go').href = GIS; $('#revA').href = GIS; const fw = $('#fwa'); if (WA) fw.href = `https://wa.me/${WA}`; else fw.hidden = true; $('#fad').textContent = ADDR; $('#copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('Алматы, ' + (ADDR || NAME)); b.textContent = t.copied; } catch (x) { b.textContent = ADDR || t.noAddr; } setTimeout(() => b.textContent = t.copy, 2200); };
$$('[data-l]').forEach(b => b.onclick = () => { if (G.on) finish(false); L = b.dataset.l; t = T[L]; try { localStorage.setItem('kar-l', L); } catch (e) { } $$('.sung').forEach(e => e._p = e.closest('.cap') ? e._p : 1); lang(); });

/* ---- прокрутка и кадры ---- */
const caps = $$('.cap'), R = [[-1, .12], [.60, 2]], secs = $$('[data-v]'), nav = $('.nav'), pin = null;
function fit() { }
let vis = true;
function scroll() {
  if (open3) return;
  const vh = innerHeight; let best = null, bv = 0, need = 0; secs.forEach(s => { const r = s.getBoundingClientRect(), o = Math.min(r.bottom, vh) - Math.max(r.top, 0); if (o > 0) need = 1; if (o > bv) { bv = o; best = s; } if (s.dataset.v === 'story') { const p = cl(-r.top / Math.max(1, r.height - vh)); s._p = p; } else s._p = cl((vh - r.top) / (vh + r.height)); });
  vis = !!need; if (best) { if (S.view !== best.dataset.v && G.on && best.dataset.v !== 'sing') finish(false); S.view = best.dataset.v; S.p = best._p; }
  const p = secs[0]._p; caps.forEach((c, i) => { const [a, b] = R[i], o = Math.min(i ? st(a, a + .035, p) : 1, 1 - st(b - .035, b, p)); c.style.opacity = o; c.style.visibility = o > .01 ? 'visible' : 'hidden'; const h = $('.sung', c); if (i && h._w) fill(h, calm ? 1 : cl((p - a - .02) / Math.max(.05, Math.min(b, 1) - a - .09))); });
  $('#tip').style.opacity = 1 - st(.01, .05, p); nav.classList.toggle('scr', scrollY > vh * .5); const bk = $('#book').getBoundingClientRect(); $('#bar').classList.toggle('up', p > .9 && bk.top > vh * .75 && $('#sing').dataset.s !== 'play');
}
addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', () => { if (W) W.size(); fit(); if (G.on) sizeLane(); scroll(); });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { S.mx = e.clientX / innerWidth - .5; S.my = .5 - e.clientY / innerHeight; } }, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden && G.on) finish(false); });
let last = 0, acc = 0, cnt = 0, T0 = 0, clock = 0, sp = 0;
function step(dt) { clock += dt; if (S.view === 'story' || S.view === 'where') { /* плавная прокрутка камеры */ sp += (S.p - sp) * (calm ? 1 : 1 - Math.exp(-dt * 9)); if (step.v !== S.view) sp = S.p; } step.v = S.view; const p = S.p; if (S.view === 'story' || S.view === 'where') S.p = sp; if (!G.on && !calm && Math.floor(clock * 1.53) !== step.b) { step.b = Math.floor(clock * 1.53); S.beat = Math.max(S.beat, .5); } W.frame(calm ? 3 : clock, dt); S.p = p; }
function loop(n) { requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000 || .016); const raw = n - last; last = n; if (G.on) play(dt); if (!W || !(vis || open3) || document.hidden) return; step(dt); if (raw < 250) { acc += raw; cnt++; } if (cnt >= 45) { if (acc / cnt > 27 && clock > 2) W.lower(); acc = cnt = 0; } }
const h1 = $('.cap .sung');
function start() { lang(); if (W) { W.drawSign(NAME); W.size(); } scroll(); document.documentElement.classList.add('on'); if (!calm) { const t0 = performance.now() + 350, D = 1500; const f = n => { const p = cl((n - t0) / D); fill(h1, p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); } if (!window.__still) requestAnimationFrame(loop); }
window.__k = { S, G, B, view, shut, step, play, fill, begin, scroll, au, W };
Promise.race([Promise.all([document.fonts.load('italic 900 60px "Kar Kz"', 'Дауыс'), document.fonts.load('italic 900 60px "Kar Kz"', 'Әңғіқө'), ...['Дауыс', 'Dauys', 'Дә'].map(x => document.fonts.load('italic 900 60px "Sofia Sans Extra Condensed Variable"', x))]), new Promise(r => setTimeout(r, 1800))]).then(start, start);
document.fonts.ready.then(() => t && fit());
