import * as THREE from './three.module.min.js';

/* ---------- параметры из ссылки: ?n=Название&wa=7701...&r=4.9&c=21&a=Адрес ---------- */
const q = new URLSearchParams(location.search);
const clean = (v, max = 40) => (v || '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const NAME = clean(q.get('n')) || 'Visa House';
let WA = (q.get('wa') || '').replace(/\D/g, '');
if (WA.length === 11 && WA[0] === '8') WA = '7' + WA.slice(1);
if (WA.length === 10) WA = '7' + WA;
if (!(WA.length === 11 && WA[0] === '7')) WA = '';
const R = /^\d(\.\d)?$/.test(q.get('r') || '') ? q.get('r') : '';
const C = /^\d{1,5}$/.test(q.get('c') || '') ? q.get('c') : '';
const ADDR = clean(q.get('a'), 70);

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const m = n % 10; return n > 10 && n < 20 ? c : m > 1 && m < 5 ? b : m === 1 ? a : c; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

document.title = NAME + ' — визовый центр, Алматы';
$$('.nm').forEach(e => e.textContent = NAME);
$('#yr').textContent = new Date().getFullYear();
if (ADDR) $('#addr').textContent = ADDR;
if (WA) $('#waTxt').textContent = '+' + WA.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
if (R) { const el = $('#rate'); el.hidden = false; el.textContent = '★ ' + R + (C ? ' · ' + C + ' ' + plural(+C, 'оценка', 'оценки', 'оценок') : '') + ' в 2ГИС'; }
const baseMsg = 'Здравствуйте! Пишу с вашего сайта. Хочу консультацию по визе.';
$$('.wa').forEach(a => a.href = waLink(baseMsg));
$('#gis').href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME + (ADDR ? ' ' + ADDR : ''));

/* ---------- данные ---------- */
const DOCS = {
  sch: ['Загранпаспорт (действует ещё 3 месяца после поездки)', 'Фото 3,5×4,5 на светлом фоне', 'Справка с работы с должностью и зарплатой', 'Выписка с банковского счёта', 'Бронь отеля и билетов', 'Медицинская страховка', 'Анкета — заполним сами'],
  us: ['Загранпаспорт', 'Анкета DS-160 — заполним сами', 'Фото 5×5', 'Квитанция об оплате консульского сбора', 'Справка с работы и доходы', 'Документы о семье и имуществе в Казахстане'],
  gb: ['Загранпаспорт', 'Онлайн-анкета — заполним сами', 'Справка с работы', 'Выписка с банка за 6 месяцев', 'Бронь отеля и билетов', 'Переводы на английский'],
  ca: ['Загранпаспорт', 'Онлайн-анкета — заполним сами', 'Сдача биометрии', 'Справка с работы', 'Выписка с банка', 'Цель поездки: бронь или приглашение'],
  jp: ['Загранпаспорт', 'Анкета — заполним сами', 'Фото 4,5×4,5', 'Справка с работы', 'Выписка с банка', 'Программа поездки'],
  au: ['Загранпаспорт', 'Онлайн-заявка — заполним сами', 'Справка с работы', 'Выписка с банка', 'Бронь отеля и билетов', 'Медицинская страховка'],
};
const SCH = { type: 'Шенген C', days: '~15 дней', price: 'от 35 000 ₸', docs: 'sch', sch: 1 };
const CS = [
  { id: 'it', name: 'Италия', city: 'Рим', code: 'FCO', lat: 41.9, lon: 12.5, ...SCH },
  { id: 'fr', name: 'Франция', city: 'Париж', code: 'CDG', lat: 48.86, lon: 2.35, ...SCH },
  { id: 'us', name: 'США', city: 'Нью-Йорк', code: 'JFK', lat: 40.71, lon: -74.0, type: 'B1/B2', days: 'по записи', price: 'от 60 000 ₸', docs: 'us' },
  { id: 'gb', name: 'Великобритания', short: 'Британия', city: 'Лондон', code: 'LHR', lat: 51.5, lon: -0.13, type: 'Standard Visitor', days: '~3 недели', price: 'от 50 000 ₸', docs: 'gb' },
  { id: 'de', name: 'Германия', city: 'Берлин', code: 'BER', lat: 52.52, lon: 13.4, ...SCH },
  { id: 'es', name: 'Испания', city: 'Мадрид', code: 'MAD', lat: 40.42, lon: -3.7, ...SCH },
  { id: 'jp', name: 'Япония', city: 'Токио', code: 'NRT', lat: 35.68, lon: 139.69, type: 'Краткосрочная', days: '~1 неделя', price: 'от 40 000 ₸', docs: 'jp' },
  { id: 'ca', name: 'Канада', city: 'Торонто', code: 'YYZ', lat: 43.65, lon: -79.38, type: 'TRV', days: 'от 1 месяца', price: 'от 60 000 ₸', docs: 'ca' },
  { id: 'gr', name: 'Греция', city: 'Афины', code: 'ATH', lat: 37.98, lon: 23.73, ...SCH },
  { id: 'au', name: 'Австралия', city: 'Сидней', code: 'SYD', lat: -33.87, lon: 151.21, type: 'Visitor 600', days: '~1 месяц', price: 'от 50 000 ₸', docs: 'au' },
  { id: 'cz', name: 'Чехия', city: 'Прага', code: 'PRG', lat: 50.08, lon: 14.44, ...SCH },
];
const FL = id => 'flags/' + id + '.svg';
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* hero chips + marquee */
const HERO = ['it', 'us', 'gb', 'fr', 'jp', 'ca'];
$('#chips').innerHTML = HERO.map(id => { const c = CS.find(x => x.id === id); return `<button class="chip" data-id="${id}"><img src="${FL(id)}" alt="">${c.name}</button>`; }).join('');
const mItems = CS.map(c => `<span><img src="${FL(c.id)}" alt="">${c.name}<em>✦</em></span>`).join('');
$('#mtrack').innerHTML = mItems + mItems;

/* countries grid */
$('#cgrid').innerHTML = CS.map(c => `<button class="cc rv${c.sch ? ' sch' : ''}" data-id="${c.id}">
  <img class="bgf" src="${FL(c.id)}" alt="">
  <span class="fl"><img src="${FL(c.id)}" alt="Флаг: ${c.name}"></span>
  <span class="go">${arrow}</span>
  <h3>${c.short ? `<span class="nl">${c.name}</span><span class="ns">${c.short}</span>` : c.name}</h3><span class="vt">${c.type} · ${c.city}</span>
  <span class="row"><span><small>Рассмотрение</small><b>${c.days}</b></span><span style="text-align:right"><small>Наша работа</small><b class="pr">${c.price}</b></span></span>
</button>`).join('');

/* drawer */
const dw = $('#dw');
function openC(id) {
  const c = CS.find(x => x.id === id); if (!c) return;
  const docs = DOCS[c.docs];
  $('#dwc').innerHTML = `<span class="eyebrow">${c.sch ? 'Шенгенская виза' : 'Виза'}</span>
  <div class="hd"><img src="${FL(c.id)}" alt=""><h3>${c.short ? `<span class="nl">${c.name}</span><span class="ns">${c.short}</span>` : c.name}</h3></div>
  <div class="kv"><div><small>Тип</small>${c.type}</div><div><small>Рассмотрение</small>${c.days}</div><div><small>Наша работа</small>${c.price}</div><div><small>Консульский сбор</small>отдельно</div></div>
  <h4>Что понадобится · отметьте, что уже есть</h4>
  <ul class="docs">${docs.map(d => `<li><i></i>${d}</li>`).join('')}</ul>
  <a class="btn btn-gold" id="dwSend" target="_blank" rel="noopener" href="#">Хочу визу: ${c.name}</a>
  <p class="mini">Остальное соберём вместе. Отвечаем в течение 15 минут.</p>`;
  const upd = () => {
    const have = $$('.docs li.ok').map(li => li.textContent), miss = $$('.docs li:not(.ok)').map(li => li.textContent);
    $('#dwSend').href = waLink(`Здравствуйте! Хочу оформить визу: ${c.name}.` + (have.length ? `\nУже есть: ${have.join('; ')}` : '') + (miss.length && have.length ? `\nНужна помощь: ${miss.join('; ')}` : ''));
  };
  $('#dwc .docs').addEventListener('click', e => { const li = e.target.closest('li'); if (li) { li.classList.toggle('ok'); upd(); } });
  upd();
  dw.classList.add('on'); document.body.style.overflow = 'hidden';
  globe && globe.focus(id);
}
const closeD = () => { dw.classList.remove('on'); document.body.style.overflow = ''; };
dw.querySelector('.ov').onclick = closeD; dw.querySelector('.x').onclick = closeD;
addEventListener('keydown', e => e.key === 'Escape' && closeD());
$('#cgrid').addEventListener('click', e => { const b = e.target.closest('.cc'); if (b) openC(b.dataset.id); });

/* card tilt (только мышь) */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $$('.cc').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`; });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
}

/* boarding pass */
function setPass(c) {
  const p = $('#pass'); p.classList.remove('sw'); void p.offsetWidth; p.classList.add('sw');
  $('#pTo').innerHTML = c.code + '<small>' + c.city + '</small>';
  $('#pType').textContent = c.type; $('#pDays').textContent = c.days; $('#pFlag').src = FL(c.id);
  $('#pCode').textContent = 'VH ' + (1000 + Math.abs([...c.code].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7)) % 9000);
  $$('.chip').forEach(x => x.classList.toggle('on', x.dataset.id === c.id));
}

/* ---------- глобус ---------- */
const ALA = { lat: 43.24, lon: 76.95 };
const ll = (lat, lon, r = 1) => { const p = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t)); };
let globe = null;

function makeGlobe(host, dots) {
  const DPR = Math.min(devicePixelRatio || 1, 2);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  renderer.setPixelRatio(DPR);
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
  cam.position.set(0, 0, 4.6);
  const G = new THREE.Group(); scene.add(G);

  // сфера
  G.add(new THREE.Mesh(new THREE.SphereGeometry(.995, 96, 96), new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: `varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vP=mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 vN;varying vec3 vP;void main(){float f=pow(1.-max(dot(vN,normalize(-vP)),0.),2.2);vec3 c=mix(vec3(.025,.045,.09),vec3(.12,.2,.42),f);c+=vec3(.85,.7,.45)*.05*(vN.y*.5+.5);gl_FragColor=vec4(c,1.);}`,
  })));
  // атмосфера
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.16, 64, 64), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 vN;void main(){float i=pow(max(.68-dot(vN,vec3(0.,0.,1.)),0.),3.5);gl_FragColor=vec4(mix(vec3(.35,.5,1.),vec3(.95,.78,.5),.25)*i*.75,i*.6);}`,
  }));
  scene.add(atm);

  // точки суши
  const n = dots.length / 2, pos = new Float32Array(n * 3), rnd = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = ll(dots[i * 2], dots[i * 2 + 1], 1.003); pos.set([v.x, v.y, v.z], i * 3); rnd[i] = Math.random(); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); dg.setAttribute('rnd', new THREE.BufferAttribute(rnd, 1));
  const dotMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uT: { value: 0 }, uS: { value: 1 } },
    vertexShader: `attribute float rnd;uniform float uT;uniform float uS;varying float vF;varying float vR;void main(){vec3 n=normalize(normalMatrix*position);vF=n.z;vR=rnd;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=uS*(2.2+rnd*1.2)*(4.6/-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float uT;varying float vF;varying float vR;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);if(d>.5)discard;float a=smoothstep(.5,.2,d);float tw=.65+.35*sin(uT*1.5+vR*40.);vec3 col=mix(vec3(.55,.65,.85),vec3(.95,.82,.58),step(.93,vR));gl_FragColor=vec4(col,a*smoothstep(-.15,.45,vF)*tw*.9);}`,
  });
  G.add(new THREE.Points(dg, dotMat));

  // Алматы
  const aP = ll(ALA.lat, ALA.lon, 1.006);
  const ringMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: { value: 0 } },
    vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform float uT;varying vec2 vU;void main(){float d=length(vU-.5)*2.;float p=fract(uT*.6);float r=smoothstep(.06,0.,abs(d-p))*(1.-p);float core=smoothstep(.22,.12,d);gl_FragColor=vec4(vec3(.95,.8,.52),max(r,core));}` });
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(.14, .14), ringMat);
  ring.position.copy(aP); ring.lookAt(aP.clone().multiplyScalar(2)); G.add(ring);

  // дуги
  const arcs = [];
  const arcMat = (off) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uA: { value: 0 }, uO: { value: off } },
    vertexShader: `varying float vT;void main(){vT=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform float uT;uniform float uA;uniform float uO;varying float vT;void main(){float h=fract(uT*.22+uO);float head=exp(-pow((vT-h)*10.,2.));float trail=smoothstep(h-.35,h,vT)*step(vT,h)*.6;float base=.10+uA*.32;float a=base+(head*1.2+trail)*(.35+uA*.65);vec3 c=mix(vec3(.5,.65,1.),vec3(1.,.85,.55),.55+uA*.45);gl_FragColor=vec4(c,a);}`,
  });
  const pinGeo = new THREE.SphereGeometry(.013, 16, 16);
  CS.forEach((c, i) => {
    const a = ll(ALA.lat, ALA.lon, 1.004), b = ll(c.lat, c.lon, 1.004);
    const dist = a.distanceTo(b), h = 1 + dist * .32;
    const m1 = a.clone().lerp(b, .25).normalize().multiplyScalar(h), m2 = a.clone().lerp(b, .75).normalize().multiplyScalar(h);
    const curve = new THREE.CubicBezierCurve3(a, m1, m2, b);
    const mat = arcMat(i / CS.length);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, .0032, 6, false), mat);
    G.add(mesh);
    const pin = new THREE.Mesh(pinGeo, new THREE.MeshBasicMaterial({ color: 0xF1D9A8 }));
    pin.position.copy(b); G.add(pin);
    arcs.push({ c, curve, mat, pin, b });
  });
  // самолёт
  const plane = new THREE.Mesh(new THREE.SphereGeometry(.016, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const glowTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,236,200,1)'); g.addColorStop(.3, 'rgba(241,217,168,.5)'); g.addColorStop(1, 'rgba(241,217,168,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv); })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(.16, .16, 1); plane.add(glow); G.add(plane);

  // управление
  let rotY = 0, rotX = .3, tY = 0, tX = .3, vel = .0009, drag = false, lx = 0, ly = 0, idleT = 0, active = 0, planeT = 0;
  const focusAng = c => { const m = ll((c.lat + ALA.lat) / 2, (c.lon + ALA.lon + (Math.abs(c.lon - ALA.lon) > 180 ? 360 : 0)) / 2); return { y: Math.atan2(-m.x, m.z), x: THREE.MathUtils.clamp(((c.lat + ALA.lat) / 2) * Math.PI / 180 * .75, -.5, .7) }; };
  const near = (cur, tar) => cur + Math.atan2(Math.sin(tar - cur), Math.cos(tar - cur));
  function focus(id) {
    const i = arcs.findIndex(a => a.c.id === id); if (i < 0) return;
    active = i; planeT = 0; const f = focusAng(arcs[i].c); tY = near(rotY, f.y); tX = f.x; idleT = performance.now();
    arcs.forEach((a, j) => a.mat.uniforms.uA.value = j === i ? 1 : 0);
    tag.querySelector('img').src = FL(id); tag.querySelector('span').textContent = arcs[i].c.city;
    setPass(arcs[i].c);
  }
  const el = renderer.domElement;
  el.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; tY += dx * .006; tX = THREE.MathUtils.clamp(tX + dy * .004, -.6, .9); idleT = performance.now(); });
  const up = () => drag = false; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

  const tag = $('#gtag'), hero = $('.hero');
  function size() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const s = Math.min(w, h) / 700; dotMat.uniforms.uS.value = DPR * Math.max(.75, Math.min(1.5, s)); cam.position.z = w < h ? 4.9 : 5.0; }
  size(); addEventListener('resize', size);

  let vis = true; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(host);
  const wp = new THREE.Vector3(), clock = new THREE.Clock();
  function loop() {
    requestAnimationFrame(loop);
    if (!vis || document.hidden) return;
    const t = clock.getElapsedTime(), now = performance.now();
    if (!drag && now - idleT > 7000) tY += vel;
    rotY += (tY - rotY) * .05; rotX += (tX - rotX) * .05;
    G.rotation.set(rotX, rotY, 0);
    dotMat.uniforms.uT.value = t; ringMat.uniforms.uT.value = t;
    arcs.forEach(a => a.mat.uniforms.uT.value = t);
    planeT = Math.min(1, planeT + .006); const pt = 1 - Math.pow(1 - planeT, 2.2);
    plane.position.copy(arcs[active].curve.getPoint(pt)); glow.material.opacity = planeT < 1 ? 1 : .5 + .5 * Math.sin(t * 3);
    renderer.render(scene, cam);
    // подпись
    arcs[active].pin.getWorldPosition(wp);
    const facing = wp.clone().normalize().z > .15;
    const p = wp.project(cam), r = el.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    tag.style.left = (r.left - hr.left + (p.x * .5 + .5) * r.width) + 'px';
    tag.style.top = (r.top - hr.top + (-p.y * .5 + .5) * r.height) + 'px';
    tag.classList.toggle('on', facing && planeT > .6);
  }
  loop();
  return { focus };
}

fetch('js/dots.json').then(r => r.json()).then(d => {
  globe = makeGlobe($('#globe'), d);
  if (!globe) return;
  globe.focus('it');
  let k = 0, last = performance.now();
  const auto = setInterval(() => { if (performance.now() - last < 9000) return; k = (k + 1) % HERO.length; globe.focus(HERO[k]); }, 4500);
  $('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; last = performance.now(); k = HERO.indexOf(b.dataset.id); globe.focus(b.dataset.id); });
}).catch(() => {});
setPass(CS[0]);

/* ---------- шансы ---------- */
const QS = [
  { k: 'c', t: 'Куда летите', o: [['sch', 'Шенген', 70], ['us', 'США', 48], ['gb', 'Великобритания', 62], ['ca', 'Канада', 52], ['jp', 'Япония', 72], ['au', 'Австралия', 62]] },
  { k: 'p', t: 'Цель поездки', o: [['t', 'Туризм', 4], ['b', 'Бизнес', 6], ['g', 'В гости', 0], ['s', 'Учёба', -2]] },
  { k: 'h', t: 'Визовая история', o: [['top', 'Были визы США / Шенген / UK', 18], ['oth', 'Были другие визы', 8], ['no', 'Виз не было', 0], ['ref', 'Был отказ', -12]] },
  { k: 'w', t: 'Занятость', o: [['job', 'Работаю официально', 10], ['ip', 'ИП / свой бизнес', 8], ['st', 'Студент / пенсионер', 2], ['nw', 'Не работаю', -15]] },
];
const ans = {};
$('#qs').innerHTML = QS.map((qq, i) => `<div class="q"><h5>${i + 1} · ${qq.t}</h5><div class="opts" data-k="${qq.k}">${qq.o.map(o => `<button class="op" data-v="${o[0]}">${o[1]}</button>`).join('')}</div></div>`).join('');
$('#qs').addEventListener('click', e => {
  const b = e.target.closest('.op'); if (!b) return; const g = b.parentElement;
  g.querySelectorAll('.op').forEach(x => x.classList.toggle('on', x === b)); ans[g.dataset.k] = b.dataset.v; calc();
});
let shown = 0;
function calc() {
  const pick = k => { const qq = QS.find(x => x.k === k), o = qq.o.find(x => x[0] === ans[k]); return o ? o : null; };
  const done = QS.every(qq => ans[qq.k]);
  const label = QS.map(qq => { const o = pick(qq.k); return o ? qq.t + ': ' + o[1] : null; }).filter(Boolean);
  $('#gsend').href = waLink('Здравствуйте! Проверил шансы на сайте, хочу разбор.\n' + label.join('\n'));
  if (!done) { $('#glvl').textContent = 'Ещё ' + QS.filter(qq => !ans[qq.k]).length + ' ' + plural(QS.filter(qq => !ans[qq.k]).length, 'вопрос', 'вопроса', 'вопросов'); return; }
  let s = QS.reduce((a, qq) => a + pick(qq.k)[2], 0);
  s = Math.max(15, Math.min(94, s));
  const lv = s >= 75 ? ['Высокие шансы', 'С правильным пакетом документов виза почти формальность. Подготовим всё за 1–2 дня.'] :
    s >= 55 ? ['Хорошие шансы', 'Шансы хорошие, но многое решат выписка и справки. Подскажем, как их подать сильнее.'] :
    s >= 35 ? ['Средние шансы', 'Здесь важна подготовка: соберём пакет так, чтобы консул видел вашу связь с Казахстаном.'] :
    ['Нужна подготовка', 'Подавать прямо сейчас рискованно. Разберём ситуацию и скажем, что усилить до подачи.'];
  $('#glvl').textContent = lv[0]; $('#gtxt').textContent = lv[1];
  $('#garc').style.strokeDashoffset = 346 * (1 - s / 100);
  const an = Math.PI * (1 - s / 100), gd = $('#gdot'); gd.setAttribute('cx', (130 + 110 * Math.cos(an)).toFixed(1)); gd.setAttribute('cy', (140 - 110 * Math.sin(an)).toFixed(1));
  const from = shown, t0 = performance.now();
  (function tick() { const k = Math.min(1, (performance.now() - t0) / 1100), e = 1 - Math.pow(1 - k, 3); $('#gval').textContent = Math.round(from + (s - from) * e); if (k < 1) requestAnimationFrame(tick); })();
  shown = s;
}
calc();

/* ---------- отзывы ---------- */
const RV = [
  ['Айгерим С.', 'it', 'Италия · Шенген', 'Делали шенген через Италию первый раз в жизни. Ребята проверили каждую справку, переделали выписку, которую я сама бы отправила неправильно. Виза на год, мультивиза!'],
  ['Ерлан Т.', 'us', 'США · B1/B2', 'Больше всего боялся собеседования. Провели со мной две тренировки, разобрали все вопросы. На собеседовании было 4 минуты, визу дали на 5 лет.'],
  ['Динара К.', 'gb', 'Великобритания', 'Анкета на английском, переводы, бронь — всё сделали за меня. Я только принесла документы и сдала биометрию. Очень спокойно и чётко.'],
  ['Асхат М.', 'jp', 'Япония', 'Летали с женой в Токио. Объяснили, какая нужна программа поездки, и помогли её составить. Паспорта с визами забрали через неделю.'],
  ['Мадина Б.', 'fr', 'Франция · Шенген', 'До этого был отказ от другой страны. Здесь нашли причину отказа и подали заново по-другому. Виза одобрена, спасибо огромное!'],
  ['Тимур Ж.', 'ca', 'Канада', 'Сложная виза, долгое ожидание, но меня всё время держали в курсе в WhatsApp. Получил визу, лечу к брату в Торонто.'],
];
$('#rvw').innerHTML = RV.map(r => `<div class="rc"><span class="vs"><img src="${FL(r[1])}" alt="">Виза ✓</span><span class="st">★★★★★</span><p>${esc(r[3])}</p><div class="who"><span class="av">${r[0][0]}</span><div><b>${r[0]}</b><small>${r[2]}</small></div></div></div>`).join('');
const rw = $('#rvw'), step = () => (rw.querySelector('.rc')?.offsetWidth || 300) + 16;
$('#rn').onclick = () => rw.scrollBy({ left: step(), behavior: 'smooth' });
$('#rp').onclick = () => rw.scrollBy({ left: -step(), behavior: 'smooth' });

/* ---------- FAQ ---------- */
const FQ = [
  ['Вы гарантируете, что визу дадут?', 'Решение принимает только консульство, и честно гарантировать визу не может никто. Мы гарантируем другое: правильный пакет документов, анкету без ошибок и подготовку к собеседованию. Это сильнее всего влияет на результат.'],
  ['Сколько стоят ваши услуги?', 'Наша работа стоит от 35 000 ₸ в зависимости от страны. Консульский сбор оплачивается отдельно по тарифу консульства. Точную сумму назовём после бесплатной консультации, без скрытых доплат.'],
  ['Раньше был отказ. Можно подать снова?', 'Да. Сначала разберём, почему отказали: чаще всего дело в выписке, справке с работы или цели поездки. Исправим это и подадим заново.'],
  ['Нужно ли приезжать в офис?', 'Почти всё делаем дистанционно через WhatsApp. Лично нужно прийти только на подачу документов или сдачу биометрии.'],
  ['Сколько времени занимает оформление?', 'Пакет документов собираем за 1–2 дня. Дальше всё зависит от консульства: шенген обычно около 15 дней, Япония около недели, США по записи на собеседование.'],
];
$('#fq').innerHTML = FQ.map(f => `<div class="fq rv"><button>${f[0]}<i></i></button><div class="a"><div><p>${f[1]}</p></div></div></div>`).join('');
$('#fq').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const it = b.parentElement, on = it.classList.contains('on'); $$('.fq').forEach(x => x.classList.remove('on')); if (!on) it.classList.add('on'); });

/* ---------- форма ---------- */
$('#fCountry').innerHTML = '<option value="">Куда хотите поехать?</option>' + CS.map(c => `<option>${c.name}</option>`).join('') + '<option>Другая страна</option>';
const ph = $('#fPhone');
ph.addEventListener('input', () => {
  let d = ph.value.replace(/\D/g, ''); if (d[0] === '8') d = '7' + d.slice(1); if (d && d[0] !== '7') d = '7' + d; d = d.slice(0, 11);
  const p = d.slice(1); let o = d ? '+7' : '';
  if (p.length) o += ' (' + p.slice(0, 3); if (p.length >= 3) o += ') ' + p.slice(3, 6); if (p.length >= 6) o += '-' + p.slice(6, 8); if (p.length >= 8) o += '-' + p.slice(8, 10);
  ph.value = o;
});
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const nm = clean($('#fName').value), tel = ph.value.replace(/\D/g, ''), co = $('#fCountry').value;
  if (!nm) { $('#fName').focus(); return; }
  if (tel.length !== 11) { ph.focus(); return; }
  open(waLink(`Здравствуйте! Заявка с сайта.\nИмя: ${nm}\nТелефон: +${tel}` + (co ? `\nСтрана: ${co}` : '')), '_blank', 'noopener');
});

/* ---------- скролл ---------- */
const hdr = $('#hdr'), fab = $('#fab');
const onS = () => { hdr.classList.toggle('s', scrollY > 30); fab.classList.toggle('on', scrollY > innerHeight * .6); };
addEventListener('scroll', onS, { passive: true }); onS();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * .08 + 's'; io.observe(el); });
requestAnimationFrame(() => document.body.classList.add('ready'));
const bigN = $('#bigN'), fitBig = () => { bigN.parentElement.style.fontSize = ''; const w = bigN.parentElement.clientWidth * .92, cur = parseFloat(getComputedStyle(bigN.parentElement).fontSize); bigN.style.display = 'inline-block'; const k = w / bigN.offsetWidth; if (k < 1) bigN.parentElement.style.fontSize = cur * k + 'px'; };
document.fonts.ready.then(fitBig); addEventListener('resize', fitBig);
