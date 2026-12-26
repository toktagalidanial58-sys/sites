(() => {
'use strict';
const T = {
ru: { title: 'Детский центр', cta: 'Рассчитать праздник', mHall: 'Зал', mParty: 'День рождения', mPrice: 'Цены', mWhere: 'Контакты',
 h1: 'Днём здесь играют', h2: 'А вечером зажигают свечи', h2p: 'Закроем зал только для вашей семьи и гостей.',
 lead: 'Большой светлый зал, где ребёнку интересно, а вам не нужно быть начеку каждую минуту.',
 f1: 'Возраст', f1v: 'от 1 до 10 лет', f2: 'Часы', f2v: 'ежедневно, 10:00–22:00', f3: 'Праздники', f3v: 'до 30 детей',
 b1: 'Бассейн с мягкими бортами', b1p: 'Высокие борта обиты тканью, внутри тысячи матовых шаров. Малышам безопасно, старшим есть куда нырнуть с горки.', b1a: 'Шары моем каждую неделю',
 b2: 'Горка прямо из домика', b2p: 'Двухэтажный домик из берёзовой фанеры: внизу подушки и книги, наверху выход на горку.', b2a: 'Все края скруглены',
 ph: 'День рождения без хлопот', pp: 'Накроем стол, украсим зал и всё уберём. Вам остаётся привезти именинника.', kids: 'Сколько детей', zone: 'Сколько времени', z: ['2 часа', '3 часа', 'Весь вечер'], add: 'Добавить', a: ['Аниматор', 'Торт', 'Фотограф'], sum: 'Примерно', want: 'Забронировать этот праздник', ex: 'Цены для примера. Поставим ваши.',
 prH: 'Билеты', pr: [['Будний день', 'Без ограничения по времени', '3 000 ₸'], ['Выходной и праздник', 'Без ограничения по времени', '4 500 ₸'], ['Абонемент', '8 посещений, действует два месяца', '20 000 ₸'], ['Взрослые', 'Один сопровождающий на ребёнка', 'бесплатно']], prN: 'Цены для примера. Носочки обязательны, их можно купить на месте.',
 cfH: 'А вы пока спокойно выпьете кофе', cfP: 'Из кафе видно весь зал. Есть розетки, быстрый интернет и тихий угол, если нужно поработать.',
 q: [['Приехали к накрытому столу и уехали с чистыми руками. Дочка до сих пор вспоминает свечи.', 'Мама, день рождения на 14 детей'], ['Сын два часа не вылезал из шаров. Мы первый раз за месяц допили кофе горячим.', 'Папа, ходим по субботам'], ['Наконец красивое место, где не хочется сразу надеть наушники.', 'Мама двоих детей']], qnote: 'Отзывы для примера. Здесь будут ваши.', gis: n => 'на 2ГИС, ' + n + ' ' + pl(n, 'оценка', 'оценки', 'оценок'), rate: r => r + ' на 2ГИС',
 wH: 'Приезжайте', ad: 'Здесь будет ваш адрес', hrs: 'Ежедневно, 10:00–22:00', rt: 'Построить маршрут', city: 'Алматы, ',
 bkH: 'Займите дату', nm: 'Как вас зовут', dt: 'Дата праздника', send: 'Отправить в WhatsApp', ok: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.', err: 'Напишите имя и выберите дату.',
 kidsF: n => n + ' ' + pl(n, 'ребёнок', 'ребёнка', 'детей'), line: (k, z, a) => `${k}, ${z.toLowerCase()}${a.length ? ', ' + a.join(', ').toLowerCase() : ''}`, msg: (n, d, l, s) => `Здравствуйте! Меня зовут ${n}. Хочу забронировать день рождения на ${d}: ${l}. На сайте получилось примерно ${s}. Свободно?`,
 alt: { aBalls: 'Матовые шары в бассейне крупным планом', aSlide: 'Горка из домика в бассейн с шарами', aParty: 'Праздничный стол со свечами и тортом', aCafe: 'Чашка кофе на столике, за ней игровой зал' } },
kz: { title: 'Балалар орталығы', cta: 'Мерекені есептеу', mHall: 'Зал', mParty: 'Туған күн', mPrice: 'Бағалар', mWhere: 'Байланыс',
 h1: 'Күндіз мұнда ойнайды', h2: 'Ал кешке шам жағады', h2p: 'Залды тек сіздің отбасыңыз бен қонақтарыңызға жабамыз.',
 lead: 'Балаға қызық, ал сізге минут сайын алаңдаудың қажеті жоқ үлкен жарық зал.',
 f1: 'Жасы', f1v: '1 жастан 10 жасқа дейін', f2: 'Уақыты', f2v: 'күн сайын, 10:00–22:00', f3: 'Мерекелер', f3v: '30 балаға дейін',
 b1: 'Жиегі жұмсақ бассейн', b1p: 'Биік жиегі матамен қапталған, ішінде мыңдаған күңгірт шар бар. Кішкентайларға қауіпсіз, үлкендері сырғанақтан тура шарға түседі.', b1a: 'Шарларды апта сайын жуамыз',
 b2: 'Үйшіктен түсетін сырғанақ', b2p: 'Қайың фанерден жасалған екі қабатты үйшік: төменде жастықтар мен кітаптар, жоғарыда сырғанаққа шығатын есік.', b2a: 'Барлық жиегі жұмырланған',
 ph: 'Әуресіз туған күн', pp: 'Дастарқан жаямыз, залды безендіреміз, бәрін жинап аламыз. Сізге туған күн иесін әкелу ғана қалады.', kids: 'Неше бала', zone: 'Қанша уақыт', z: ['2 сағат', '3 сағат', 'Кеш бойы'], add: 'Қосу', a: ['Аниматор', 'Торт', 'Фотограф'], sum: 'Шамамен', want: 'Осы мерекені брондау', ex: 'Бағалар мысал үшін. Сіздікін қоямыз.',
 prH: 'Билеттер', pr: [['Жұмыс күні', 'Уақыт шектелмейді', '3 000 ₸'], ['Демалыс және мереке', 'Уақыт шектелмейді', '4 500 ₸'], ['Абонемент', '8 рет келуге, екі ай жарамды', '20 000 ₸'], ['Ересектер', 'Бір балаға бір ересек', 'тегін']], prN: 'Бағалар мысал үшін. Шұлық міндетті, оны осы жерден сатып алуға болады.',
 cfH: 'Ал сіз осы кезде алаңсыз кофе ішесіз', cfP: 'Кафеден бүкіл зал көрінеді. Розетка, жылдам интернет және жұмыс істейтін тыныш бұрыш бар.',
 q: [['Дайын дастарқанға келіп, ештеңе жинамай кеттік. Қызым шамдарды әлі айтып жүр.', 'Анасы, 14 баламен туған күн'], ['Ұлым екі сағат шардан шықпады. Біз бір айда алғаш рет кофені ыстықтай іштік.', 'Әкесі, сенбі сайын келеміз'], ['Әйтеуір әдемі, шуы басты ауыртпайтын жер.', 'Екі баланың анасы']], qnote: 'Пікірлер мысал үшін. Мұнда сіздікі болады.', gis: n => '2ГИС-те, ' + n + ' баға', rate: r => '2ГИС-те ' + r,
 wH: 'Келіңіздер', ad: 'Мұнда сіздің мекенжайыңыз болады', hrs: 'Күн сайын, 10:00–22:00', rt: 'Маршрут құру', city: 'Алматы, ',
 bkH: 'Күнді брондаңыз', nm: 'Атыңыз кім', dt: 'Мереке күні', send: 'WhatsApp-қа жіберу', ok: 'Батырманы басу арқылы дербес деректерді өңдеуге келісесіз.', err: 'Атыңызды жазып, күнді таңдаңыз.',
 kidsF: n => n + ' бала', line: (k, z, a) => `${k}, ${z.toLowerCase()}${a.length ? ', ' + a.join(', ').toLowerCase() : ''}`, msg: (n, d, l, s) => `Сәлеметсіз бе! Менің атым ${n}. ${d} күніне туған күн брондағым келеді: ${l}. Сайтта шамамен ${s} шықты. Бос па?`,
 alt: { aBalls: 'Бассейндегі күңгірт шарлар', aSlide: 'Үйшіктен шарлы бассейнге түсетін сырғанақ', aParty: 'Шам мен торт қойылған мерекелік дастарқан', aCafe: 'Үстелдегі кофе, артында ойын залы' } } };
function pl(n, a, b, c) { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 11 || h > 14) ? b : c; }
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], Q = new URLSearchParams(location.search);
const get = (k, n) => (Q.get(k) || '').replace(/[<>]/g, '').trim().slice(0, n);
const NAME = get('n', 34) || 'Ойна', WA = get('wa', 15).replace(/\D/g, ''), RATE = get('r', 4).replace(/[^\d.,]/g, ''), CNT = parseInt(get('c', 7), 10) || 0, ADDR = get('a', 120);
let L; try { L = Q.get('l') || localStorage.getItem('igra-l'); } catch (e) { L = null; } if (!T[L]) L = 'ru';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, R = document.documentElement; R.classList.add('js');
const st = { kids: 12, z: 1, a: [true, false, false] }, ZP = [60000, 85000, 140000], AP = [25000, 22000, 30000], KP = 3500;
const el = (t, x) => { const e = document.createElement(t); if (x !== undefined) e.textContent = x; return e; };
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₸', total = () => ZP[st.z] + st.kids * KP + st.a.reduce((s, v, i) => s + (v ? AP[i] : 0), 0);

/* headline: each visual line rises on its own */
function lines(h, text) { h.replaceChildren(); h.setAttribute('aria-label', text); const ws = text.split(' ').map(w => { const s = el('span', w); s.style.display = 'inline-block'; h.append(s, ' '); return s; }); let top = null, row = [], rows = []; ws.forEach(s => { if (top === null || Math.abs(s.offsetTop - top) > 6) { row = []; rows.push(row); top = s.offsetTop; } row.push(s.textContent); }); h.replaceChildren(...rows.map((r, i) => { const a = el('span'), b = el('span', r.join(' ')); a.className = 'ln'; a.setAttribute('aria-hidden', 'true'); b.style.transitionDelay = i * 110 + 'ms'; a.append(b); return a; })); }

/* rolling total */
function roll(box, text) {
  if (box.dataset.v === text) return; box.dataset.v = text; box.setAttribute('aria-label', text); const old = [...box.children], ch = [...text];
  const same = old.length === ch.length && ch.every((c, i) => /\d/.test(c) === old[i].classList.contains('dg'));
  if (!same) box.replaceChildren(...ch.map(c => { if (!/\d/.test(c)) { const s = el('span', c); s.setAttribute('aria-hidden', 'true'); return s; } const s = el('span'), i = el('i'); s.className = 'dg'; s.setAttribute('aria-hidden', 'true'); for (let k = 0; k < 10; k++) i.append(el('b', k)); s.append(i); return s; }));
  requestAnimationFrame(() => [...box.children].forEach((s, i) => { if (s.classList.contains('dg')) s.firstChild.style.transform = `translateY(-${+ch[i]}em)`; }));
}
let qi = 0, qt;
function quote(n) { const b = $('#quote'), q = T[L].q; qi = (n + q.length) % q.length; b.classList.add('sw'); clearTimeout(qt); qt = setTimeout(() => { b.querySelector('p').textContent = q[qi][0]; b.querySelector('footer').textContent = q[qi][1]; $('#qn').textContent = qi + 1 + ' / ' + q.length; b.classList.remove('sw'); }, calm ? 0 : 380); }
const mine = () => T[L].line(T[L].kidsF(st.kids), T[L].z[st.z], T[L].a.filter((_, i) => st.a[i]));
function calc() { const k = $('#kids'); k.style.setProperty('--p', (k.value - k.min) / (k.max - k.min) * 100 + '%'); $('#kidsV').textContent = st.kids; roll($('#sum'), fmt(total())); $('#mine').textContent = mine(); $$('#zones button').forEach((b, i) => b.setAttribute('aria-pressed', i === st.z)); }
function text() {
  const t = T[L]; R.lang = L === 'kz' ? 'kk' : 'ru'; document.title = NAME + ', ' + t.title.toLowerCase();
  $$('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; }); $$('[data-n]').forEach(e => { e.textContent = NAME; }); $$('[data-a]').forEach(e => { e.alt = t.alt[e.dataset.a]; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L)); lines($('.h-day h1'), t.h1); lines($('.h-eve h2'), t.h2);
  $('#zones').replaceChildren(...t.z.map((z, i) => { const b = el('button', z); b.type = 'button'; b.onclick = () => { st.z = i; calc(); }; return b; }));
  $('#adds').replaceChildren(...t.a.map((a, i) => { const l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = st.a[i]; c.onchange = () => { st.a[i] = c.checked; calc(); }; l.append(c, el('span', a), el('span', '+ ' + fmt(AP[i]))); return l; }));
  $('#rows').replaceChildren(...t.pr.map(r => { const tr = el('tr'), a = el('td', r[0]), b = el('td', r[2]); a.append(el('small', r[1])); tr.append(a, b); return tr; }));
  $('#addr').textContent = ADDR ? (/алмат|каскелен|талгар|батыр,|туздыбастау|иргели|боралдай|бесагаш|панфилово/i.test(ADDR.split(',')[0] + ',') ? ADDR : t.city + ADDR) : t.city + t.ad.toLowerCase();
  if (RATE && CNT) { const r = RATE.replace('.', ','); $('#rate').hidden = $('#gis').hidden = false; $('#rate').textContent = t.rate(r); $('#gis strong').textContent = r; $('#gis span').textContent = t.gis(CNT); }
  quote(qi); calc();
}

/* the hall: two exposures of one frame, with depth */
function room() {
  const cv = $('#room'), gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D d,e,z;uniform vec2 m,c;uniform float k,s,t;
  void main(){vec2 q=(v-.5)*c;vec2 u=q/(1.04*(1.+s*.09))+.5;
    for(int i=0;i<5;i++){float h=texture2D(z,u).r;float g=1.+s*(.075+h*.05);u=mix(u,(q/(1.04*g))+.5+m*(h-.35),.6);}
    vec3 A=texture2D(d,u).rgb,B=texture2D(e,u).rgb;float l=max(B.r,max(B.g,B.b));
    float w=smoothstep(0.,1.,clamp(k*1.75-(1.-l)*.75,0.,1.));
    float f=1.+.035*sin(t*7.3)*sin(t*3.1+u.x*20.)*smoothstep(.75,1.,l)*k;
    gl_FragColor=vec4(mix(A,B*f,w),1.);}`));
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const U = n => gl.getUniformLocation(p, n), u = { m: U('m'), c: U('c'), k: U('k'), s: U('s'), t: U('t') }; ['d', 'e', 'z'].forEach((n, i) => gl.uniform1i(U(n), i));
  let ar = 1, key = '', ready = false;
  const load = async () => { const port = innerWidth / innerHeight < .9, k = port ? 'p' : 'l'; if (k === key) return; key = k; ready = false; const im = await Promise.all(['day', 'eve', 'depth'].map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `img/${n}-${k}.webp`; }))); if (k !== key) return; ar = im[0].width / im[0].height; im.forEach((i, n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); }); ready = true; cv.classList.add('on'); };
  load().catch(() => {}); addEventListener('resize', () => load().catch(() => {}));
  return { draw(k, s, mx, my, t) { if (!ready) return; const dp = Math.min(devicePixelRatio, 2), w = Math.round(cv.clientWidth * dp), h = Math.round(cv.clientHeight * dp); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } const a = w / h; gl.uniform2f(u.c, a > ar ? 1 : a / ar, a > ar ? ar / a : 1); gl.uniform2f(u.m, mx, my); gl.uniform1f(u.k, k); gl.uniform1f(u.s, s); gl.uniform1f(u.t, t); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
}
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
let hall = null; try { hall = room(); } catch (e) { hall = null; }
const hero = $('#hero'), day = $('.h-day'), eve = $('.h-eve'), nav = $('#nav'), pics = $$('.im img'); let y0 = scrollY, y = scrollY, mx = 0, my = 0, tx = 0, ty = 0;
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; } }, { passive: true });
function frame(ms) {
  y += (scrollY - y) * (calm ? 1 : .14); mx += (tx - mx) * .05; my += (ty - my) * .05; const vh = innerHeight, H = hero.offsetHeight - vh, p = cl(y / H);
  if (y < hero.offsetHeight) {
    const k = sm(.22, .74, p); hall && hall.draw(k, calm ? 0 : p, -mx * .03, my * .02, ms / 1000);
    const a = 1 - sm(.16, .32, p), b = sm(.62, .76, p); day.style.opacity = a; day.style.visibility = a < .02 ? 'hidden' : 'visible'; eve.style.opacity = b; eve.style.visibility = b < .02 ? 'hidden' : 'visible'; eve.classList.toggle('in', b > .3);
    const mn = 660 + Math.round(sm(.05, .82, p) * 96) * 5; $('#clock').textContent = String(mn / 60 | 0).padStart(2, '0') + ':' + String(mn % 60).padStart(2, '0'); $('#bar').style.transform = `scaleX(${p})`;
  }
  if (!calm) pics.forEach(i => { const r = i.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) i.style.transform = `translate3d(0,${(-cl((vh - r.top) / (vh + r.height)) * r.height * .107).toFixed(1)}px,0)`; });
  requestAnimationFrame(frame);
}
addEventListener('scroll', () => { const s = scrollY; nav.classList.toggle('solid', s > hero.offsetHeight - 80); nav.classList.toggle('up', s > hero.offsetHeight - innerHeight + 40 && s > y0); y0 = s; }, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' }); $$('.rv,.im').forEach(e => io.observe(e));

$$('.lang button').forEach(b => { b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('igra-l', L); } catch (e) { /* private mode */ } text(); }; });
$('#kids').oninput = e => { st.kids = +e.target.value; calc(); }; $('#prev').onclick = () => quote(qi - 1); $('#next').onclick = () => quote(qi + 1);
const gis = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME); $('#route').href = $('#gis').href = gis;
const tm = new Date(Date.now() + 864e5); $('#fd').min = [tm.getFullYear(), String(tm.getMonth() + 1).padStart(2, '0'), String(tm.getDate()).padStart(2, '0')].join('-');
$('#form').onsubmit = e => { e.preventDefault(); const n = $('#fn').value.trim(), d = $('#fd').value; if (!n || !d) { $('#err').textContent = T[L].err; (n ? $('#fd') : $('#fn')).focus(); return; } $('#err').textContent = ''; const u = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(T[L].msg(n, d.split('-').reverse().join('.'), mine(), fmt(total()).replace(/\u00a0/g, ' '))); if (!open(u, '_blank')) location.href = u; };
text(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; lines($('.h-day h1'), T[L].h1); lines($('.h-eve h2'), T[L].h2); } });
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { lines($('.h-day h1'), T[L].h1); lines($('.h-eve h2'), T[L].h2); setTimeout(() => day.classList.add('in'), 60); });
requestAnimationFrame(frame);
})();
