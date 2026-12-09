import { initShowcase } from './scene.js';

const qs = new URLSearchParams(location.search);
const clean = (s, max) => String(s || '').replace(/[<>"'`]/g, '').trim().slice(0, max);
const NAME = clean(qs.get('n'), 40) || 'Aurum Lux';
const WA = (qs.get('wa') || '77000000000').replace(/\D/g, '').slice(0, 15) || '77000000000';
const R = parseFloat(qs.get('r')), C = parseInt(qs.get('c'), 10);
const mq = (qs.get('m') || '').toLowerCase();
let METAL = mq === 's' || mq === 'g' ? mq : (/serebr|серебр|silver|kumis|күміс/i.test(NAME) ? 's' : 'g');

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => n.toLocaleString('ru-RU').replace(/[\s, ]/g, ' ') + ' ₸';
const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const ML = { s: 'серебро 925', g: 'золото 585' };

document.title = `${NAME} — ювелирный магазин в Алматы. Серебро и золото`;
$$('[data-name]').forEach((e) => (e.textContent = NAME));
$$('[data-wa]').forEach((a) => { a.href = wa(`Здравствуйте! Пишу с сайта ${NAME}.`); a.target = '_blank'; a.rel = 'noopener'; });
const pretty = '+' + WA.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
$$('[data-phone]').forEach((e) => (e.textContent = pretty));
$$('[data-tel]').forEach((a) => (a.href = 'tel:+' + WA));
$$('[data-gis]').forEach((a) => (a.href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME)));
if (R >= 4.5 && C > 0) {
  const pl = (n) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'отзыв' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'отзыва' : 'отзывов'; };
  $$('[data-rating]').forEach((e) => (e.hidden = false));
  const hr = $('.hl .rt'); $('b', hr).textContent = R.toFixed(1).replace('.', ','); hr.lastChild.textContent = ' ' + pl(C) + ' в 2ГИС'; $('i', hr).textContent = C;
  $('#rbig').textContent = R.toFixed(1).replace('.', ',');
  $('#rate p').innerHTML = '';
  $('#rate p').append(`Рейтинг ${NAME} · ${C} ${pl(C)} в 2ГИС`);
}

// заголовок по буквам
const h1 = $('#h1');
NAME.split(' ').forEach((w, wi, arr) => {
  const ws = document.createElement('span'); ws.style.whiteSpace = 'nowrap'; ws.style.display = 'inline-block';
  [...w].forEach((ch, i) => { const s = document.createElement('span'); s.className = 'ch gt'; s.textContent = ch; s.style.transitionDelay = (wi * 0.12 + i * 0.045) + 's'; ws.append(s); });
  h1.append(ws); if (wi < arr.length - 1) h1.append(' ');
});

/* ---------- данные ---------- */
const ITEMS = [
  { k: 'solitaire', cat: ['rings'], n: 'Кольцо с камнем', s: 14900, g: 189000, tag: 'Хит' },
  { k: 'hoops', cat: ['earrings'], n: 'Серьги-конго с дорожкой', s: 18900, g: 129000, tag: 'Новинка' },
  { k: 'pendant', cat: ['pendants'], n: 'Подвеска-капля с цепочкой', s: 19900, g: 139000 },
  { k: 'bracelet', cat: ['bracelets'], n: 'Теннисный браслет', s: 29900, g: 259000, tag: 'К Новому году' },
  { k: 'wedding', cat: ['wedding'], n: 'Обручальные кольца, пара', s: 29900, g: 159000 },
  { k: 'eternity', cat: ['rings'], n: 'Кольцо-дорожка', s: 16900, g: 149000 },
  { k: 'studs', cat: ['earrings'], n: 'Серьги-пусеты', s: 12900, g: 99000 },
  { k: 'signet', cat: ['rings', 'men'], n: 'Печатка с инициалом', s: 24900, g: 179000 },
];
const CATS = [
  { n: 'Кольца', d: 'Помолвочные, дорожки, печатки', f: 'rings' },
  { n: 'Серьги', d: 'Пусеты и конго на каждый день', f: 'earrings' },
  { n: 'Подвески', d: 'Капли и кулоны на цепочке', f: 'pendants' },
  { n: 'Браслеты', d: 'Теннисные браслеты с камнями', f: 'bracelets' },
  { n: 'Обручальные', d: 'Парные кольца для двоих', f: 'wedding' },
];
const minPrice = (f) => Math.min(...ITEMS.filter((i) => i.cat.includes(f)).map((i) => i[METAL]));

/* ---------- загрузчик ---------- */
const loader = $('#loader');
let ready = false;
const done = () => { if (!loader.classList.contains('out')) { loader.classList.add('out'); document.body.classList.add('in'); setTimeout(() => loader.remove(), 1400); } };
setTimeout(() => ready && done(), 1800);
setTimeout(done, 6500);

/* ---------- 3D-витрина ---------- */
let show;
const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
document.fonts.ready.then(() => {
  if (!webgl) { document.body.classList.add('no3d'); done(); return; }
  try {
    show = initShowcase({ canvas: $('#hero-canvas'), metal: METAL === 's' ? 'silver' : 'yellow', onReady: () => { ready = true; setTimeout(done, 900); } });
  } catch (e) { document.body.classList.add('no3d'); done(); }
});

let curCat = -1;
function setCat(i, force) {
  if (i === curCat && !force) return;
  const nm = $('#cname');
  $('#cnum').textContent = String(i + 1).padStart(2, '0') + ' / 05';
  $('#cdesc').textContent = CATS[i].d;
  $('#cprice').textContent = 'от ' + fmt(minPrice(CATS[i].f));
  $('#hcat').dataset.f = CATS[i].f;
  $$('#dots i').forEach((d, k) => d.classList.toggle('on', k === i));
  if (i !== curCat) {
    nm.classList.add('out');
    setTimeout(() => { nm.textContent = CATS[i].n; nm.className = 'pre'; requestAnimationFrame(() => requestAnimationFrame(() => (nm.className = ''))); }, curCat < 0 ? 0 : 380);
  }
  curCat = i;
}
const heroEl = $('#hero');
function onScroll() {
  const r = heroEl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  if (show) show.progress = p;
  setCat(Math.round(p * 4));
  $('#hint').style.opacity = p > 0.03 ? 0 : 1;
  document.body.classList.toggle('scrolled', scrollY > 40);
}
addEventListener('scroll', onScroll, { passive: true });
setCat(0, true); onScroll();
$('#hcat').addEventListener('click', () => filter($('#hcat').dataset.f || 'all'));

/* ---------- металл ---------- */
function applyMetal(m, anim) {
  METAL = m; document.body.dataset.metal = m;
  $$('.mt button').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
  if (show && anim) show.setMetal(m === 's' ? 'silver' : 'yellow');
  if (anim) { const sw = $('#sweep'); sw.classList.remove('go'); void sw.offsetWidth; sw.classList.add('go'); }
  setCat(curCat < 0 ? 0 : curCat, true);
  renderPrices(anim);
  if (gift.done) showResult();
}
$$('.mt button').forEach((b) => b.addEventListener('click', () => b.dataset.m !== METAL && applyMetal(b.dataset.m, true)));

/* ---------- бегущая строка ---------- */
const MQ = ['Подарочная упаковка бесплатно', '✦', 'Отложим украшение до вечера', '✦', 'Серебро 925 и золото 585', '✦', 'Оплата Kaspi', '✦', 'Подгоним размер кольца', '✦'];
$('#mq').innerHTML = [...MQ, ...MQ].map((t) => `<span>${t}</span>`).join('');

/* ---------- таймер до Нового года ---------- */
function tick() {
  const now = new Date(); const ny = new Date(now.getFullYear() + 1, 0, 1);
  let s = Math.max(0, Math.floor((ny - now) / 1000));
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  $$('#cd b').forEach((b, i) => (b.textContent = String(v[i]).padStart(2, '0')));
}
tick(); setInterval(tick, 1000);
// снег
(() => {
  const c = $('#snow'), x = c.getContext('2d'); let W, H, P = [], vis = false;
  const rs = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; P = Array.from({ length: Math.round(W / 9) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.4, s: Math.random() * 0.5 + 0.2, o: Math.random() * 0.6 + 0.2 })); };
  rs(); addEventListener('resize', rs);
  new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(c);
  (function f() {
    requestAnimationFrame(f); if (!vis) return;
    x.clearRect(0, 0, W, H);
    for (const p of P) { p.y += p.s; p.x += Math.sin(p.y * 0.02) * 0.3; if (p.y > H) { p.y = -4; p.x = Math.random() * W; } x.globalAlpha = p.o; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fillStyle = '#fff'; x.fill(); }
  })();
})();

/* ---------- каталог ---------- */
const grid = $('#grid');
grid.innerHTML = ITEMS.map((it, i) => `
  <article class="card rv" data-i="${i}" data-c="${it.cat.join(' ')}">
    <div class="ph">${it.tag ? `<span class="tag">${it.tag}</span>` : ''}
      <img class="g" src="img/${it.k}-g.webp" alt="${it.n}, золото 585" loading="lazy" width="560" height="700">
      <img class="s" src="img/${it.k}-s.webp" alt="${it.n}, серебро 925" loading="lazy" width="560" height="700"></div>
    <div class="in"><h3>${it.n}</h3><div class="mm"></div>
      <div class="row"><div class="p"><small>от </small><span></span></div><a target="_blank" rel="noopener">Отложить</a></div></div>
  </article>`).join('');
const shown = new Map();
function renderPrices(anim) {
  $$('.card').forEach((card) => {
    const it = ITEMS[+card.dataset.i];
    $('.mm', card).textContent = METAL === 's' ? 'Серебро 925, фианиты' : 'Золото 585, бриллианты';
    const to = it[METAL], from = shown.get(card) ?? to, el = $('.p span', card), t0 = performance.now();
    shown.set(card, to);
    const step = (now) => { const k = anim ? Math.min(1, (now - t0) / 900) : 1, e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round((from + (to - from) * e) / 100) * 100); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    $('a', card).href = wa(`Здравствуйте! Увидел на сайте ${NAME}: «${it.n}» (${ML[METAL]}), от ${fmt(to)}. Можно отложить до вечера? Подойду примерить.`);
  });
}
function filter(f) {
  $$('#chips button').forEach((b) => b.classList.toggle('on', b.dataset.f === f));
  $$('.card').forEach((c) => { const on = f === 'all' || c.dataset.c.split(' ').includes(f); c.classList.toggle('hide', !on); if (on) c.classList.add('vis'); });
}
$$('#chips button').forEach((b) => b.addEventListener('click', () => filter(b.dataset.f)));
if (matchMedia('(hover:hover)').matches) {
  $$('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`;
      card.style.setProperty('--mx', (x + 0.5) * 100 + '%'); card.style.setProperty('--my', (y + 0.5) * 100 + '%');
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  });
}

/* ---------- подбор подарка ---------- */
const gift = { who: null, why: null, bud: null, done: false, alt: 0 };
const order = ['who', 'why', 'bud'];
function pickList() {
  const { who, why } = gift;
  if (why === 'prop') return who === 'him' ? ['signet', 'wedding'] : ['solitaire', 'eternity', 'wedding'];
  if (who === 'him') return ['signet', 'bracelet'];
  if (who === 'mom') return ['pendant', 'hoops', 'studs'];
  if (who === 'me') return ['eternity', 'bracelet', 'hoops'];
  return ['hoops', 'pendant', 'bracelet', 'studs'];
}
function showResult() {
  const bud = +gift.bud;
  const list = pickList().map((k) => ITEMS.find((i) => i.k === k));
  let opts = [];
  list.forEach((it) => { if (bud >= 100000 && it.g <= bud) opts.push([it, 'g']); if (it.s <= bud) opts.push([it, 's']); });
  if (METAL === 'g') opts.sort((a, b) => (a[1] === 'g' ? -1 : 1) - (b[1] === 'g' ? -1 : 1));
  if (bud < 100000) opts = opts.filter((o) => o[1] === 's');
  if (!opts.length) opts = [[list[0], 's']];
  const [it, m] = opts[gift.alt % opts.length];
  const res = $('#res');
  res.innerHTML = `<img src="img/${it.k}-${m}.webp" alt=""><div class="rb"><div class="ri">Наш совет</div><h4>${it.n}</h4>
    <p>${m === 's' ? 'Серебро 925' : 'Золото 585'} · от ${fmt(it[m])}. Отложим на ваше имя и упакуем в подарок бесплатно.</p>
    <div class="acts"><a class="btn pr" target="_blank" rel="noopener" href="${wa(`Здравствуйте! Подобрал подарок на сайте ${NAME}: «${it.n}» (${ML[m]}), от ${fmt(it[m])}. Можно отложить?`)}">Отложить в WhatsApp</a>
    ${opts.length > 1 ? '<button class="btn gh" id="alt">Другой вариант</button>' : ''}</div></div>`;
  res.classList.remove('on'); requestAnimationFrame(() => requestAnimationFrame(() => res.classList.add('on')));
  const a = $('#alt'); if (a) a.onclick = () => { gift.alt++; showResult(); };
  if (innerWidth < 980) res.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function goStep(n) {
  $$('.step').forEach((s, i) => s.classList.toggle('on', i === n));
  $('#qbar').style.width = ((n + 1) / 3) * 100 + '%';
}
$$('.step').forEach((st, si) => $$('button', st).forEach((b) => b.addEventListener('click', () => {
  gift[order[si]] = b.dataset.v;
  $$('button', st).forEach((x) => (x.style.borderColor = '')); b.style.borderColor = 'var(--acc)';
  if (si < 2) setTimeout(() => goStep(si + 1), 220);
  else { gift.done = true; gift.alt = 0; $('#qback').hidden = false; showResult(); }
})));
$('#qback').addEventListener('click', () => { Object.assign(gift, { who: null, why: null, bud: null, done: false }); $('#qback').hidden = true; $$('.opts button').forEach((x) => (x.style.borderColor = '')); goStep(0); $('#res').innerHTML = '<div class="ph0">Ответьте на вопросы,<br>и здесь появится украшение</div>'; });

/* ---------- форма ---------- */
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const n = clean(f.name.value, 40), p = clean(f.phone.value, 20), m = clean(f.msg.value, 400);
  if (!n || p.replace(/\D/g, '').length < 10) { f.classList.add('err'); return; }
  open(wa(`Здравствуйте! Заявка с сайта ${NAME}.\nИмя: ${n}\nТелефон: ${p}\n${m ? 'Ищу: ' + m : ''}`), '_blank', 'noopener');
});

/* ---------- появление, кнопка WhatsApp ---------- */
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); rv.unobserve(e.target); } }), { threshold: 0.12 });
$$('.rv').forEach((el) => rv.observe(el));
// круглая кнопка прячется у формы и в подборе подарка, чтобы ничего не закрывать
const fab = $('#fab'); const hideAt = new Set();
const fo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? hideAt.add(e.target) : hideAt.delete(e.target))); fab.classList.toggle('away', hideAt.size > 0); }, { threshold: 0.05 });
['#grid', '#gift .box', '.why', '.faq', '#contact', 'footer'].forEach((s) => fo.observe($(s)));

applyMetal(METAL, false);
