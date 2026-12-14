(() => {
'use strict';
document.body.classList.remove('no-js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer:fine)').matches;

/* ---------- персонализация (?n=&wa=&r=&c=&a=) — только безопасный текст ---------- */
const P = new URLSearchParams(location.search);
const clean = (v, max) => String(v || '').replace(/[<>"'`\\{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const NAME = clean(P.get('n'), 36) || 'English Academy';
let WA = String(P.get('wa') || '').replace(/\D/g, '');
if (WA.length === 11 && WA[0] === '8') WA = '7' + WA.slice(1);
if (!(WA.length === 11 && WA[0] === '7')) WA = '77000000000';
const R = /^\d(\.\d)?$/.test(P.get('r') || '') ? P.get('r') : '';
const C = /^\d{1,5}$/.test(P.get('c') || '') ? P.get('c') : '';
const ADR = clean(P.get('a'), 60);
document.title = NAME + ' — курсы английского и IELTS в Алматы';
$('#lgN').textContent = NAME; $('#fN').textContent = NAME; $('#fbig').textContent = NAME;
$('#lgI').textContent = (NAME.match(/[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]/) || ['I'])[0].toUpperCase();
if (R) $('#rate').style.display = '', $('#rate').innerHTML = '<b>★ ' + R + '</b> ' + (C ? C + ' оценок' : 'рейтинг') + ' в 2ГИС';
if (ADR) $('#adr').textContent = 'Алматы, ' + ADR;
$('#map').src = 'https://maps.google.com/maps?q=' + encodeURIComponent('Алматы ' + (ADR || NAME)) + '&z=15&output=embed';
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
$('#waL').href = wa('Здравствуйте! Хочу узнать про курсы английского.'); $('#waL').textContent = '+' + WA.replace(/(\d)(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
$('#fab').href = wa('Здравствуйте! Хочу записаться на пробный урок английского.');

/* ---------- флаги ---------- */
// полёт: набор флагов в глубине
const FL3 = $('#fl3'); if (FL3 && window.FLAG) { const cs = ['uk','us','kz','ca','au','kr','uk','us','kz','ca','au','kr','us','uk']; FL3.innerHTML = cs.map(c => '<i data-f="' + c + '"></i>').join(''); }
if (window.FLAG) $$('[data-f]').forEach(e => { if (e.classList.contains('hf')) e.insertAdjacentHTML('afterbegin', FLAG(e.dataset.f)); else e.outerHTML = FLAG(e.dataset.f); });

/* ---------- меню ---------- */
const mm = $('#mm');
$('#burg').onclick = () => mm.classList.add('o');
$('#mmx').onclick = () => mm.classList.remove('o');
$$('#mm a').forEach(a => a.addEventListener('click', () => mm.classList.remove('o')));

/* ---------- деления на шкале ---------- */
let tk = '';
for (let i = 0; i <= 9; i++) { const a = (i / 9) * 270 * Math.PI / 180, x1 = 100 + Math.cos(a) * 70, y1 = 100 + Math.sin(a) * 70, x2 = 100 + Math.cos(a) * 64, y2 = 100 + Math.sin(a) * 64; tk += `<line class="tk" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="1.2"/>`; }
$('#tks').innerHTML = tk;

/* ---------- тест уровня ---------- */
const Q = [
  ['She ___ to work every day.', ['goes', 'go', 'going'], 0],
  ['I have lived in Almaty ___ 2019.', ['for', 'since', 'from'], 1],
  ['If I ___ more time, I would travel more.', ['have', 'will have', 'had'], 2],
  ['The report ___ by Friday.', ['must be finished', 'must finish', 'must finishing'], 0],
  ['Which word means «reluctant»?', ['eager', 'unwilling', 'careful'], 1],
  ['The figures ___ significantly between 2010 and 2020.', ['were fluctuated', 'fluctuating', 'fluctuated'], 2],
  ['Hardly ___ the meeting started when the alarm rang.', ['had', 'has', 'did'], 0],
  ['Not only ___ the exam, but she also won a scholarship.', ['she passed', 'did she pass', 'she did pass'], 1]
];
const LV = [
  [2, 'A2', 'Базовый уровень', 'Начнём с основы и разговорной практики. Подойдёт группа General English.', '4.0–4.5'],
  [4, 'B1', 'Средний уровень', 'Хорошая база. Подтянем разговор, а для IELTS — упор на Writing.', '5.0–5.5'],
  [6, 'B2', 'Выше среднего', 'Вы близко. До 7.0 обычно 2–3 месяца: техника заданий и mock-экзамены.', '6.0–6.5'],
  [8, 'C1', 'Продвинутый', 'Сильный уровень. Отточим технику — и можно идти на 7.0+.', '7.0+']
];
const tc = $('#tcard'); let qi = 0, sc = 0, lock = false;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function showQ() {
  const [q, o] = Q[qi];
  tc.innerHTML = `<div class="tbar"><i style="width:${qi / Q.length * 100}%"></i></div><div class="tmeta"><span>Вопрос ${qi + 1} / ${Q.length}</span><span>Grammar · Vocabulary</span></div>
  <div class="tq">${esc(q).replace('___', '<u>&nbsp;</u>')}</div><div class="to">${o.map((t, i) => `<button type="button" data-i="${i}">${esc(t)}<kbd>${'ABC'[i]}</kbd></button>`).join('')}</div>`;
  requestAnimationFrame(() => $('.tbar i', tc).style.width = (qi + 1) / Q.length * 100 + '%');
  if (window.gsap && !REDUCED) gsap.from($$('.tq,.to button', tc), { y: 24, opacity: 0, duration: .6, stagger: .06, ease: 'expo.out' });
  lock = false;
}
function showRes() {
  const L = LV.find(l => sc <= l[0]) || LV[3];
  tc.innerHTML = `<div class="tres"><small class="eb" style="justify-content:center">Ваш результат · ${sc} из ${Q.length}</small><div class="lv">${L[1]}</div><h3>${L[2]} · примерно IELTS ${L[4]}</h3><p>${L[3]}</p>
  <a class="btn p" target="_blank" rel="noopener" href="${wa('Здравствуйте! Прошёл(ла) тест на сайте: ' + sc + ' из ' + Q.length + ', уровень ' + L[1] + ' (примерно IELTS ' + L[4] + '). Хочу бесплатную диагностику и пробный урок.')}">Получить план и пробный урок</a>
  <button type="button" class="again" id="again">Пройти ещё раз</button></div>`;
  $('#again').onclick = () => { qi = 0; sc = 0; showQ(); };
  if (window.gsap && !REDUCED) { gsap.from('.tres>*', { y: 30, opacity: 0, duration: .8, stagger: .08, ease: 'expo.out' }); const o = { v: 0 }; }
}
tc.addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b || lock) return; lock = true;
  const i = +b.dataset.i, ok = i === Q[qi][2]; if (ok) sc++;
  b.classList.add(ok ? 'ok' : 'no'); if (!ok) $$('button[data-i]', tc)[Q[qi][2]].classList.add('ok');
  setTimeout(() => { qi++; qi < Q.length ? showQ() : showRes(); }, 650);
});
showQ();

/* ---------- калькулятор overall (официальное округление IELTS) ---------- */
const band = a => { const f = Math.floor(a), r = a - f; return r < .25 ? f : r < .75 ? f + .5 : f + 1; };
const ms = $$('[data-m]');
function calc() {
  const v = ms.map(m => +m.value); ms.forEach(m => m.nextElementSibling.textContent = (+m.value).toFixed(1));
  const avg = v.reduce((a, b) => a + b, 0) / 4, b = band(avg);
  $('#ov').textContent = b.toFixed(1);
  $('#ovt').textContent = 'Средний балл ' + (Math.round(avg * 1000) / 1000) + ' → по правилам IELTS округляется до ' + b.toFixed(1);
  ms.forEach(m => m.style.background = `linear-gradient(90deg,var(--acc) ${m.value / 9 * 100}%,var(--paper2) 0)`);
}
ms.forEach(m => m.addEventListener('input', calc)); calc();

/* ---------- FAQ ---------- */
const FAQ = [
  ['С какого уровня можно начать?', 'С любого, даже с нуля. На бесплатной диагностике определим уровень и подберём группу.'],
  ['Есть разговорный английский без IELTS?', 'Да. General English и Speaking Club — для тех, кому нужно заговорить для работы, путешествий или переезда.'],
  ['Сколько времени нужно до 6.5–7.0?', 'Зависит от стартового уровня: с B1 обычно 3–4 месяца, с B2 — 2–3 месяца. Точный срок скажем после диагностики.'],
  ['Academic или General — что выбрать?', 'Academic — для учёбы в вузе и грантов, General — для работы и переезда. Подскажем, какой нужен именно вам.'],
  ['Есть ли онлайн-формат?', 'Да. Группы и индивидуальные занятия проходят и офлайн, и онлайн — программа одинаковая.'],
  ['Что если я пропущу занятие?', 'Дадим запись или материалы урока и разберём вопросы на следующем занятии.'],
  ['Как записаться на пробный урок?', 'Оставьте заявку в форме ниже или напишите в WhatsApp — подберём удобное время.']
];
$('#fq').innerHTML = FAQ.map(([q, a]) => `<div class="fi rv"><button type="button">${esc(q)}<i></i></button><div class="fa"><p>${esc(a)}</p></div></div>`).join('');
$('#fq').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const it = b.parentElement, fa = $('.fa', it), o = it.classList.toggle('o');
  fa.style.height = o ? fa.scrollHeight + 'px' : '0px';
});

/* ---------- форма → WhatsApp ---------- */
let fmt = 'Офлайн', prog = '';
$('#seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#seg button').forEach(x => x.classList.toggle('on', x === b)); fmt = b.textContent; });
$$('[data-p]').forEach(a => a.addEventListener('click', () => { prog = a.dataset.p; }));
$('#fm').addEventListener('submit', e => {
  e.preventDefault();
  const n = clean($('#fn').value, 40), ph = $('#fp').value.replace(/\D/g, ''), g = clean($('#fg').value, 20), er = $('#fe');
  if (n.length < 2) { er.textContent = 'Введите имя'; return; }
  if (ph.length < 10 || ph.length > 12) { er.textContent = 'Проверьте номер телефона'; return; }
  er.textContent = '';
  window.open(wa('Здравствуйте! Хочу на пробный урок английского.\nИмя: ' + n + '\nТелефон: ' + ph + '\nЦель: ' + g + '\nФормат: ' + fmt + (prog ? '\nПрограмма: ' + prog : '')), '_blank', 'noopener');
});

/* ---------- nav ---------- */
const nav = $('#nav'); let ly = 0;
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('s', y > 60); nav.classList.toggle('up', y > ly && y > 400 && !mm.classList.contains('o')); ly = y; $('#fab').classList.toggle('on', y > innerHeight * .6); }, { passive: true });

/* ---------- магнитные кнопки ---------- */
if (FINE && !REDUCED) $$('.mg').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
  b.addEventListener('mouseleave', () => b.style.transform = '');
});

/* ---------- анимации ---------- */
function split(el) {
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = w; o.append(i); f.append(o); } }); c.replaceWith(f); }
    else if (c.nodeType === 1 && !c.classList.contains('w')) walk(c);
  }); walk(el); return $$('.w>span', el);
}
const G = window.gsap;
if (!G || REDUCED) { $$('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); $('#gn').textContent = '7.5'; $('#gv').setAttribute('stroke-dasharray', (395.8 * 7.5 / 9).toFixed(1) + ' 527.8'); $$('.mv').forEach(c => c.setAttribute('stroke-dasharray', (308 * c.dataset.v / 9).toFixed(1) + ' 308')); return; }
G.registerPlugin(ScrollTrigger);
// hero
G.set('.hero .rv', { opacity: 0, y: 40 });
const tl = G.timeline({ delay: .1 });
tl.from('#h1 .ln>span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .1 })
  .to('.hero .rv:not(.gz)', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .1 }, .3)
  .to('#gz', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, .2)
  .from('.md', { scale: 0, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: .12 }, .6);
const gv = { v: 0 };
tl.to(gv, { v: 7.5, duration: 2.2, ease: 'power3.out', onUpdate: () => { $('#gn').textContent = (Math.round(gv.v * 2) / 2).toFixed(1); $('#gv').setAttribute('stroke-dasharray', (395.8 * gv.v / 9).toFixed(1) + ' 527.8'); } }, .5);
$$('.mv').forEach((c, i) => { const o = { v: 0 }; tl.to(o, { v: +c.dataset.v, duration: 1.6, ease: 'power3.out', onUpdate: () => c.setAttribute('stroke-dasharray', (308 * o.v / 9).toFixed(1) + ' 308') }, .9 + i * .12); });
G.to('.hg>div:first-child', { yPercent: -14, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
G.to('#gz', { yPercent: 12, rotate: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
if (FINE) { const gz = $('#gz'); addEventListener('mousemove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; G.to('.md', { x: i => x * (14 + i * 6), y: i => y * (14 + i * 6), duration: 1.2, ease: 'power3.out' }); G.to('.gz svg.ring', { rotate: 135 + x * 6, duration: 1.4, ease: 'power3.out' }); }, { passive: true }); }
// заголовки
$$('.split').forEach(h => { const w = split(h); G.from(w, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
// reveal
const io = new IntersectionObserver(es => { const hit = es.filter(e => e.isIntersecting).map(e => e.target); if (!hit.length) return; hit.forEach(t => io.unobserve(t)); G.to(hit, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }); }, { rootMargin: '0px 0px -8% 0px' });
$$('.rv').filter(e => !e.closest('.hero')).forEach(e => io.observe(e));
// счётчики в карточках боли
$$('.pc .big').forEach(b => { const t = b.firstChild; const end = parseFloat(t.textContent); if (isNaN(end)) return; const o = { v: 0 }, dec = /\./.test(t.textContent); G.to(o, { v: end, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%' }, onUpdate: () => t.textContent = dec ? o.v.toFixed(1) : Math.round(o.v) }); });
// шаги: горизонтальный скролл на десктопе
if (innerWidth > 760) { const st = $('#st'); G.to(st, { x: () => -(st.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '#how', start: 'top top', end: () => '+=' + (st.scrollWidth - innerWidth), scrub: 1, pin: true, invalidateOnRefresh: true } }); }

// 3D-орбита флагов вокруг шкалы
const ob = $$('#orb .flag'); let oa = 0, ov = 0, osc = 0;
addEventListener('scroll', () => { const y = scrollY; ov += Math.min(Math.abs(y - osc), 80) * .0006; osc = y; }, { passive: true });
const R0 = () => { const g = $('#gz').getBoundingClientRect(); return g.width * .62; };
let OR = R0(); addEventListener('resize', () => OR = R0());
G.ticker.add(() => { oa += .006 + ov; ov *= .92; const n = ob.length; ob.forEach((f, i) => { const a = oa + i / n * Math.PI * 2, x = Math.cos(a) * OR, z = Math.sin(a), y = Math.sin(a) * OR * .22 - 10, sc = .72 + (z + 1) * .2; f.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px'; f.style.scale = sc.toFixed(3); f.style.zIndex = z > 0 ? 3 : 0; f.style.opacity = (.45 + (z + 1) * .275).toFixed(2); f.style.filter = z < 0 ? 'blur(' + (-z * 1.6).toFixed(1) + 'px) brightness(.7)' : 'none'; }); });
G.from('#orb', { scale: 0, opacity: 0, duration: 1.6, ease: 'expo.out', delay: 1 });
// полёт флагов из глубины
const fls = $$('#fl3 .flag'), vw = () => innerWidth, vh = () => innerHeight;
const seeds = fls.map((_, i) => { const a = i * 2.399, r = .28 + (i % 4) * .12; return { x: Math.cos(a) * r, y: Math.sin(a) * r * .8, z0: -2600 + i * 190, ry: (i % 2 ? 1 : -1) * (18 + i * 3), rz: (i % 3 - 1) * 8 }; });
const placeFly = p => fls.forEach((f, i) => { const s = seeds[i], z = s.z0 + p * 3600, fade = z > 500 ? Math.max(0, 1 - (z - 500) / 300) : Math.min(1, (z + 2600) / 900); f.style.transform = `translate(-50%,-50%) translate3d(${(s.x * vw()).toFixed(0)}px,${(s.y * vh()).toFixed(0)}px,${z.toFixed(0)}px) rotateY(${(s.ry * (1 - p)).toFixed(1)}deg) rotateZ(${s.rz}deg)`; f.style.opacity = fade.toFixed(2); });
placeFly(0);
ScrollTrigger.create({ trigger: '#fly', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: st => placeFly(st.progress) });
G.fromTo('#flyh', { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#fly', start: 'top 60%', end: 'top top', scrub: true } });
// карточки стран: переворот в 3D
G.fromTo('.ds', { rotateX: -80, y: 60, opacity: 0, transformPerspective: 900, transformOrigin: '50% 100%' }, { rotateX: 0, y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.dg', start: 'top 82%' } });
// шкала: 3D-наклон за мышью
if (FINE) addEventListener('mousemove', e => { G.to('#gz', { rotateY: (e.clientX / innerWidth - .5) * 16, rotateX: -(e.clientY / innerHeight - .5) * 12, transformPerspective: 1000, duration: 1.2, ease: 'power3.out' }); }, { passive: true });
// карточки стран: 3D-наклон
if (FINE) $$('.ds').forEach(c => { c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; G.to(c, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: .6, ease: 'power3.out' }); }); c.addEventListener('mouseleave', () => G.to(c, { rotateY: 0, rotateX: 0, duration: .8, ease: 'power3.out' })); });
// результаты: стрелки
$$('.rs').forEach(r => G.from($('.sc b', r), { scale: .4, opacity: 0, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: r, start: 'top 85%' } }));
// footer
G.from('#fbig', { yPercent: 100, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: 'footer', start: 'top 85%' } });
G.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
addEventListener('load', () => ScrollTrigger.refresh());
})();
