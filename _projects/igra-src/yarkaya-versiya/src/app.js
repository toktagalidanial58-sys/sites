import * as THREE from 'three';
import { C, studio, clamp, lerp, smooth, clk } from './kit.js';
import { nameScene, tubeScene, parkScene, cakeScene, airScene, cityScene, pitScene, THEMES } from './scenes.js';
import { T } from './i18n.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const Q = new URLSearchParams(location.search), clean = (k, n) => (Q.get(k) || '').replace(/[<>]/g, '').trim().slice(0, n);
const store = { get() { try { return localStorage.getItem('igra-l'); } catch { return null; } }, set(v) { try { localStorage.setItem('igra-l', v); } catch { /* private mode */ } } };
const NAME = clean('n', 34) || 'Ойна Парк', WA = clean('wa', 15).replace(/\D/g, ''), RATE = clean('r', 4), CNT = parseInt(clean('c', 6)) || 0, ADDR = clean('a', 110);
let L = Q.get('l') || store.get() || 'ru'; if (!T[L]) L = 'ru';
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gis = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME), wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const st = { age: 5, guests: 12, theme: 0 };

/* ---------- words ---------- */
const money = n => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₸';
const total = () => 45000 + Math.max(0, st.guests - 8) * 4500;
function words() {
  const t = T[L]; document.documentElement.lang = L === 'kz' ? 'kk' : 'ru'; document.title = NAME + ' · ' + t.title;
  $$('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; }); $$('[data-n]').forEach(e => { e.textContent = NAME; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L));
  $$('[data-z]').forEach(e => { const z = t.z[e.dataset.z]; e.querySelector('h3').textContent = z[0]; e.querySelector('p').textContent = z[1]; e.querySelector('b').textContent = z[2]; });
  $$('[data-tk]').forEach(e => { const k = t.tk[e.dataset.tk]; e.querySelector('h3').textContent = k[0]; e.querySelector('strong').textContent = k[1]; e.querySelector('p').textContent = k[2]; e.querySelector('i').textContent = k[3] || t.adm; });
  $$('[data-r]').forEach(e => { const k = t.rv[e.dataset.r]; e.querySelector('p').textContent = k[0]; e.querySelector('cite').textContent = k[1]; });
  $('#rules').replaceChildren(...t.nos.map(x => { const l = document.createElement('li'); l.textContent = x; return l; }));
  $('#addr').textContent = ADDR ? (/алмат|каскелен|талгар|отеген|туздыбастау|иргели|боралдай|бесагаш|панфилово/i.test(ADDR.split(',')[0]) ? ADDR : (L === 'kz' ? 'Алматы, ' : 'Алматы, ') + ADDR) : t.ad;
  $$('[data-th]').forEach(b => { b.textContent = t.ths[THEMES[b.dataset.th].k]; });
  if (RATE && CNT) { $('#score').hidden = false; $('#score b').textContent = RATE.replace('.', ','); $('#score span').textContent = t.on + ', ' + t.cnt(CNT); $('#rate').hidden = false; $('#rate').textContent = RATE.replace('.', ',') + ' ' + t.on; }
  sumUp(); blowTxt();
}
function sumUp() {
  const t = T[L]; $('#ageV').textContent = t.yr(st.age); $('#gsV').textContent = t.kid(st.guests); $('#price').textContent = money(total());
  $$('[data-th]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.th === st.theme)); $('#mine').textContent = t.sumline(t.yr(st.age), t.kid(st.guests), t.ths[THEMES[st.theme].k]);
  for (const i of $$('input[type=range]')) i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%');
}
const blowTxt = () => { $('#blow').textContent = T[L][W && W.cake.blown ? 'again' : 'blow']; };

/* ---------- 3D ---------- */
let W = null; const wrap = $('#gl');
function world() {
  let r; try { r = new THREE.WebGLRenderer({ canvas: wrap, antialias: devicePixelRatio < 2.5, powerPreference: 'high-performance' }); } catch { document.body.classList.add('flat'); return; }
  const mob = innerWidth < 760; let dpr = Math.min(devicePixelRatio, mob ? 1.8 : 1.75); r.setPixelRatio(dpr);
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 260); sc.environment = studio(r); sc.background = new THREE.Color(C.cobalt);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xb79be0, 1.15), sun = new THREE.DirectionalLight(0xfff3e0, 2.5); sun.castShadow = true; sun.shadow.mapSize.setScalar(mob ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; sun.shadow.radius = 5;
  sc.add(hemi, sun, sun.target); const shadow = (s, y, x, h, z) => { const c = sun.shadow.camera; if (c.userData.s !== s) { c.userData.s = s; c.left = c.bottom = -s; c.right = c.top = s; c.near = 1; c.far = 90; c.updateProjectionMatrix(); } sun.target.position.set(0, y, 0); sun.position.set(x, y + h, z); };
  const name = nameScene(sc, NAME), tube = tubeScene(), park = parkScene(), cake = cakeScene(), air = airScene(), city = cityScene(), pit = pitScene();
  const all = { name, tube, park, cake, air, city, pit }; Object.values(all).forEach(s => sc.add(s.g));
  let w = 0, h = 0, port = false; const V = (fov, d) => 2 * d * Math.tan(fov * Math.PI / 360);
  const size = () => { const nw = wrap.clientWidth, nh = wrap.clientHeight; if (nw === w && Math.abs(nh - h) < 1) return; w = nw; h = nh; port = w / h < .95; r.setSize(w, h, false); cam.aspect = w / h; const H = V(40, 26); name.layout(H * w / h, H, port ? H * .13 : H * .1); const P = V(40, 24); pit.size(P * w / h, P); };
  size(); addEventListener('resize', size);
  W = { r, sc, cam, ...all, port: () => port };

  /* pointer on a plane in front of the camera */
  const ptr = { x: 0, y: 0, on: 0, vx: 0, vy: 0, px: 0, py: 0, sx: 0, sy: 0 };
  const world2 = (e, z, y0) => { const nx = e.clientX / w * 2 - 1, ny = 1 - e.clientY / h * 2, H = V(cam.fov, Math.abs(cam.position.z - z)); return [cam.position.x + nx * H * w / h / 2, cam.position.y - y0 + ny * H / 2]; };
  addEventListener('pointermove', e => { ptr.sx = e.clientX / w * 2 - 1; ptr.sy = e.clientY / h * 2 - 1; ptr.e = e; ptr.on = 1; }, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') ptr.on = 0; }, { passive: true }); addEventListener('pointercancel', () => { ptr.on = 0; }, { passive: true });
  const P3 = new THREE.Vector3();
  addEventListener('click', e => {
    if (e.target.closest('a,button,input,label,form,.panel')) return;
    if (cur === 'name') { const [x, y] = world2(e, 0, 200); name.burst(x, y); }
    if (cur === 'park') { let best = null, bd = 70; for (const q of park.pegs) { if (!q.h.visible) continue; q.p.getWorldPosition(P3); P3.y += .6; P3.project(cam); const d = Math.hypot((P3.x + 1) / 2 * w - e.clientX, (1 - P3.y) / 2 * h - e.clientY); if (d < bd) { bd = d; best = q; } } if (best) best.kick = 1; const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(e.clientX / w * 2 - 1, 1 - e.clientY / h * 2), cam); const k = (.9 - ray.ray.origin.y) / ray.ray.direction.y, hit = ray.ray.origin.clone().addScaledVector(ray.ray.direction, k); if (k > 0 && Math.hypot(hit.x - 5.2, hit.z - 5) < 3.7) park.splash(hit.x, hit.z); }
    if (cur === 'pit') { const [x, y] = world2(e, 0, -480); pit.push(x, y, 0, 1.4); }
  });

  /* camera keys for the park: progress, angle°, radius, height, look x y z */
  const K = [[0, 20, 58, 40, 0, 0, 0], [.17, -22, 37, 17, 0, 2.5, 0], [.25, -30, 35, 15, 0, 2.5, 0], [.36, -70, 21, 8.5, -5.2, 5.2, -2.6], [.45, -84, 20, 7, -4.6, 4.6, -2], [.55, -214, 19.5, 6.6, 6, 2.1, -5.2], [.63, -224, 18.5, 6, 6, 2.1, -5.2], [.72, -316, 17, 8.4, 5, .6, 4.8], [.8, -324, 16, 7.4, 5, .6, 4.8], [.89, -398, 18, 7.4, -5.7, 1.2, 6], [.95, -404, 17.5, 6.8, -5.7, 1.2, 6], [1, -390, 40, 24, 0, 2, 0]];
  const parkCam = p => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = smooth(a[0], b[0], p), q = a.map((x, j) => lerp(x, b[j], u)); const k = port ? 1.8 : 1.08, th = q[1] * Math.PI / 180; const zoom = lerp(k, port ? 2.05 : 1.05, smooth(21, 34, q[2])); const lx = q[4], ly = q[5], lz = q[6], x = Math.sin(th) * q[2], z = Math.cos(th) * q[2]; cam.position.set(lx + (x - lx) * zoom, ly + (q[3] - ly) * zoom, lz + (z - lz) * zoom); return [lx, ly, lz]; };
  const look = new THREE.Vector3(), pos = new THREE.Vector3(), bg = new THREE.Color();
  let cur = 'name', y = scrollY, last = 0, slow = 0, t = 0, mx = 0, my = 0;
  const secs = $$('[data-s]').map(e => ({ e, s: e.dataset.s })), iris = $('#iris');
  const caps = $$('[data-c]').map(e => { const [a, b] = e.dataset.c.split(',').map(Number); return { e, a, b, s: e.closest('[data-s]') }; });
  W.jump = yy => { y = yy; };
  const frame = (now, force) => {
    if (!force) requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (document.hidden && !force) return; t += dt; clk.ms += dt * 1000; size();
    y = still || force ? scrollY : lerp(y, scrollY, 1 - Math.exp(-11 * dt)); if (Math.abs(y - scrollY) > h * 2.5) y = scrollY;
    mx = lerp(mx, ptr.sx, .06); my = lerp(my, ptr.sy, .06);
    const off = scrollY, mid = y + h * .5; let act = secs[0], pr = 0;
    for (const s of secs) { s.top = s.e.offsetTop; s.h = s.e.offsetHeight; if (y >= s.top - (s.e.dataset.over ? h * .5 : 0)) act = s; }
    pr = clamp((y - act.top) / Math.max(1, act.h - h * (act.e.dataset.hold ? 1 : 0)));
    cur = act.s; const cover = $('#tickets').getBoundingClientRect(); const hid = cover.top <= 1 && cover.bottom >= h - 1;
    if (cur === 'none') cur = cover.top > 0 ? 'cake' : 'air';
    /* captions */
    for (const c of caps) { const s = secs.find(q => q.e === c.s), q = clamp((off - s.top) / Math.max(1, s.h - (s.e.dataset.hold ? h : 0))); const inn = c.a <= 0 ? 1 : smooth(c.a, c.a + .03, q), out = c.b >= 1 ? (off >= s.top + s.h ? 1 : 0) : smooth(c.b - .03, c.b, q); const o = inn * (1 - out); if (c.o !== o) { c.o = o; c.e.style.opacity = o; c.e.style.transform = `translate3d(0,${((1 - inn) * 46 - out * 46).toFixed(1)}px,0)`; c.e.style.visibility = o < .01 ? 'hidden' : 'visible'; } }
    if (hid && !force) return;
    /* what is on stage */
    const tb = cur === 'tube'; name.g.visible = cur === 'name' || tb && pr < .12; tube.g.visible = tb || cur === 'name' && pr > .02; park.g.visible = cur === 'park'; cake.g.visible = cur === 'cake'; air.g.visible = cur === 'air'; city.g.visible = cur === 'city'; pit.g.visible = cur === 'pit';
    let ox = 0, oy = 0, fov = 40, env = 1; hemi.intensity = 1.15; sun.intensity = 2.5; sun.castShadow = cur === 'park' || cur === 'cake' || cur === 'city' || cur === 'pit'; cam.up.set(0, 1, 0);
    if (cur === 'name') { const z = pr, e2 = Math.pow(smooth(.12, 1, z), 1.6); pos.set(mx * 1.6 * (1 - e2), 200 - my * .8 * (1 - e2) - .9 * smooth(.6, 1, z), lerp(26, -14, e2)); look.set(0, 200 - .7 * smooth(.6, 1, z), pos.z - 20); fov = lerp(40, 78, smooth(.5, 1, z)); bg.set(C.cobalt); shadow(20, 200, 6, 20, 24); let p2 = null; if (ptr.on && ptr.e) { cam.position.copy(pos); const q = world2(ptr.e, 0, 200); p2 = { x: q[0], y: q[1] }; } name.update(t, dt, z, p2); tube.update(t, dt, 0); if (z > .85) bg.lerp(new THREE.Color(C.coral), smooth(.85, 1, z)); }
    if (cur === 'name' || tb) W.grow = 0;
    if (tb) { const u = pr * .955; tube.cam(u, pos, look); fov = 78 + Math.sin(pr * Math.PI) * 14; bg.set(0xffc7a0); tube.update(t, dt, u); if (name.g.visible) name.update(t, dt, 1, null); shadow(20, 200, 6, 20, 24); const a = tube.curve.getTangentAt(clamp(u + .02)), b = tube.curve.getTangentAt(clamp(u)); cam.up.set(clamp((a.x * b.z - a.z * b.x) * 3.2, -.55, .55), 1, 0).normalize(); }
    if (cur === 'park') { const l = parkCam(pr); pos.copy(cam.position); look.set(...l); pos.x += mx * .8; oy = port ? .13 * smooth(.2, .3, pr) : 0; ox = port ? 0 : -.13 * smooth(.2, .32, pr) * (1 - smooth(.95, 1, pr)); bg.set(C.sky); shadow(18, 0, -14, 30, 18); W.grow = Math.min(1.15, (W.grow || 0) + dt * .42); park.update(t, dt, W.grow); }
    if (cur === 'cake') { cake.update(t, dt); const top = cake.height(), d = port ? 24.5 + top * .8 : 18 + top * .5; pos.set(mx * 2.2, -120 + 6.6 + top * .55 - my, d); look.set(0, -120 + top * .5 + .7, 0); oy = port ? .2 : .02; ox = port ? 0 : -.17; bg.copy(cake.bgc); env = .2 + cake.party * .5; hemi.intensity = .42 + cake.party * .75; sun.intensity = .35 + cake.party * 1.7; shadow(12, -120, 6, 22, 14); blowSync(); }
    if (cur === 'air') { pos.set(mx * 1.2, -240, 22); look.set(0, -240, 0); fov = 45; bg.set(0xff9cc6); let p2 = null; if (ptr.on && ptr.e) { cam.position.copy(pos); const q = world2(ptr.e, -4, -240); p2 = { x: q[0], y: q[1] }; } shadow(20, -240, 8, 20, 20); air.update(t, dt, pr, p2); }
    if (cur === 'city') { const a = .62 + pr * .5 + mx * .08 + Math.sin(t * .1) * .05, d = port ? 45 : 31; pos.set(Math.sin(a) * d, -360 + d * .72, Math.cos(a) * d); look.set(0, -360 + 2, 0); oy = port ? .2 : 0; ox = port ? 0 : -.2; bg.set(C.sky); shadow(22, -360, -12, 28, 16); city.update(t); }
    if (cur === 'pit') { const H = V(40, 24); pos.set(0, -480 + H / 2, 24); look.set(0, -480 + H / 2, 0); bg.set(C.cobalt); shadow(18, -480, 7, 26, 22); if (ptr.on && ptr.e) { cam.position.copy(pos); const q = world2(ptr.e, 0, -480); if (ptr.lx !== undefined) pit.push(q[0], q[1], clamp(q[0] - ptr.lx, -1.5, 1.5), clamp(q[1] - ptr.ly, -1.5, 1.5)); ptr.lx = q[0]; ptr.ly = q[1]; } else ptr.lx = undefined; pit.update(t, dt); }
    cam.position.copy(pos); cam.lookAt(look); cam.fov = port && cur !== 'pit' && cur !== 'name' && !tb ? fov : fov; if (ox || oy) cam.setViewOffset(w, h, -ox * w, oy * h, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix();
    sc.background.copy(bg); sc.environmentIntensity = env;
    /* iris: the next scene opens through a ball */
    let ir = '', R = Math.hypot(w, h) / 2; for (let i = 1; i < secs.length; i++) { const s = secs[i]; if (!s.e.dataset.iris) continue; const d = (y - (s.top - (s.e.dataset.over ? h * .5 : 0))) / h; if (d > -.3 && d < .3) { const c = s.e.dataset.iris; if (d < 0) { const k = Math.pow(smooth(-.3, -.02, d), 1.5) * R * 1.06; ir = `radial-gradient(circle at 50% 50%,${c} ${k}px,transparent ${k + 1.5}px)`; } else { const k = Math.pow(smooth(.02, .3, d), 1.5) * R * 1.06; ir = `radial-gradient(circle at 50% 50%,transparent ${k}px,${c} ${k + 1.5}px)`; } } }
    if (iris.v !== ir) { iris.v = ir; iris.style.background = ir || 'none'; iris.style.display = ir ? 'block' : 'none'; }
    r.render(sc, cam);
    if (!force) { slow = slow * .95 + (dt > .03 ? 1 : 0) * .05; if (slow > .55 && dpr > .95) { dpr = Math.max(.95, dpr - .25); r.setPixelRatio(dpr); r.setSize(w, h, false); slow = 0; } }
  };
  W.frame = frame; let wasBlown = false; const blowSync = () => { if (cake.blown !== wasBlown) { wasBlown = cake.blown; blowTxt(); } $('#wish').style.opacity = cake.party > .5 ? 1 : 0; };
  if (!Q.has('shot')) requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
$$('.lang button').forEach(b => { b.onclick = () => { L = b.dataset.l; store.set(L); words(); }; });
const upd = o => { Object.assign(st, o); sumUp(); W && W.cake.set(o); blowTxt(); };
$('#age').oninput = e => upd({ age: +e.target.value }); $('#gs').oninput = e => upd({ guests: +e.target.value });
$$('[data-th]').forEach(b => { b.onclick = () => upd({ theme: +b.dataset.th }); });
$('#blow').onclick = () => { if (W) W.cake.blow(); blowTxt(); };
const d0 = new Date(Date.now() + 864e5), iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); $('#fd').min = iso(d0);
$('#form').onsubmit = e => { e.preventDefault(); const n = $('#fn').value.trim(), d = $('#fd').value, er = $('#ferr'); if (!n || !d) { er.textContent = T[L].err; (n ? $('#fd') : $('#fn')).focus(); return; } er.textContent = ''; W && W.pit.fountain(); const u = wa(T[L].msg(n, d.split('-').reverse().join('.'), $('#mine').textContent)); setTimeout(() => { const w2 = open(u, '_blank', 'noopener'); if (!w2) location.href = u; }, still ? 0 : 500); };
$('#route').href = gis; $('#score').href = gis;
words();
const go = () => { world(); document.body.classList.add('on'); if (W) window.__w = W; };
Promise.race([document.fonts.load('900 80px Rubik', NAME + 'Аa'), new Promise(r => setTimeout(r, 2500))]).then(go, go);
