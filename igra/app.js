(() => {
'use strict';
const T = {
ru: { title: 'Детский центр', cta: 'Рассчитать праздник', blow: 'Задуть свечи', relit: 'Зажечь снова', toss: 'Нажмите на зал, бросьте шарик', toss2: 'Нажмите, чтобы бросить шарики', heapT: 'Поводите пальцем по шарам', mHall: 'Зал', mParty: 'День рождения', mPrice: 'Цены', mWhere: 'Контакты',
 h1: 'Днём здесь играют', h2: 'А вечером зажигают свечи', h2p: 'Закроем зал только для вашей семьи и гостей.',
 lead: 'Большой светлый зал, где ребёнку интересно, а вам не нужно быть начеку каждую минуту.',
 f1: 'Возраст', f1v: 'от 1 до 10 лет', f2: 'Часы', f2v: 'ежедневно, 10:00–22:00', f3: 'Праздники', f3v: 'до 30 детей',
 b1: 'Бассейн с мягкими бортами', b1p: 'Высокие борта обиты тканью, внутри тысячи матовых шаров. Малышам безопасно, старшим есть куда нырнуть с горки.', b1a: 'Шары моем каждую неделю',
 b2: 'Горка прямо из домика', b2p: 'Двухэтажный домик из берёзовой фанеры: внизу подушки и книги, наверху выход на горку.', b2a: 'Все края скруглены',
 ph: 'День рождения без хлопот', pp: 'Накроем стол, украсим зал и всё уберём. Вам остаётся привезти именинника.', kids: 'Сколько детей', zone: 'Сколько времени', z: ['2 часа', '3 часа', 'Весь вечер'], add: 'Добавить', a: ['Аниматор', 'Торт', 'Фотограф'], sum: 'Примерно', want: 'Забронировать этот праздник', ex: 'Цены для примера. Поставим ваши.',
 prH: 'Билеты', pr: [['Будний день', 'Без ограничения по времени', '3 000 ₸'], ['Выходной и праздник', 'Без ограничения по времени', '4 500 ₸'], ['Абонемент', '8 посещений, действует два месяца', '20 000 ₸'], ['Взрослые', 'Один сопровождающий на ребёнка', 'бесплатно']], prN: 'Цены для примера. Носочки обязательны, их можно купить на месте.',
 cfH: 'А вы пока спокойно выпьете кофе', cfP: 'Из кафе видно весь зал. Есть розетки, быстрый интернет и тихий угол, если нужно поработать.',
 qnote: 'Отзывы для примера. Здесь будут ваши.', gis: n => 'на 2ГИС, ' + n + ' ' + pl(n, 'оценка', 'оценки', 'оценок'), rate: r => r + ' на 2ГИС',
 ad: 'Здесь будет ваш адрес', hrs: 'Ежедневно, 10:00–22:00', city: 'Алматы, ',
 bkH: 'Займите дату', nm: 'Как вас зовут', dt: 'Дата праздника', send: 'Отправить в WhatsApp', ok: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.', err: 'Напишите имя и выберите дату.',
 kidsF: n => n + ' ' + pl(n, 'ребёнок', 'ребёнка', 'детей'), line: (k, z, a) => `${k}, ${z.toLowerCase()}${a.length ? ', ' + a.join(', ').toLowerCase() : ''}`, msg: (n, d, l, s) => `Здравствуйте! Меня зовут ${n}. Хочу забронировать день рождения на ${d}: ${l}. На сайте получилось примерно ${s}. Свободно?`,
  mGift: 'Сертификат', mWords: 'Отзывы', rvH: 'Что говорят родители',
 q: [['День рождения', 'Приехали к накрытому столу и уехали с чистыми руками. Дочка до сих пор вспоминает, как задувала свечи.', 'Айгуль', 'дочке исполнилось 6, было 14 детей'], ['По выходным', 'Сын два часа не вылезал из шаров. Мы первый раз за месяц допили кофе горячим.', 'Тимур', 'сыну 4 года, ходим по субботам'], ['Первый раз', 'Боялась, что младшую затолкают. Борта мягкие, старшие играют отдельно, я спокойно сидела рядом.', 'Дана', 'дочке 2 года, сыну 7'], ['Подарок', 'Подарили племяннику сертификат. Он сам выбрал день и позвал друзей.', 'Ерлан', 'племяннику 8 лет']],
 fqH: 'Частые вопросы', fq: [['Можно прийти без записи?', 'Да, поиграть можно в любой день. Записываться нужно только на день рождения.'], ['Можно со своим тортом?', 'Да, привозите. Поставим в холодильник, вынесем со свечами и дадим тарелки.'], ['Можно оставить ребёнка одного?', 'Детям до 7 лет нужен взрослый рядом. Старшие могут играть сами, а вы ждать в кафе.'], ['Что взять с собой?', 'Носочки и сменную футболку. Если забыли носочки, их можно купить на месте.']],
 gfH: 'Подарите день, а не игрушку', gfP: 'Ребёнок сам выбирает, когда прийти и кого позвать. Сертификат пришлём в WhatsApp или красиво распечатаем.', gfK: 'Подарочный сертификат', gfTo: 'Для кого', gfX: 'имя ребёнка', gfA: 'Сумма', gfW: 'Имя на сертификате', gfGo: 'Заказать сертификат', gfN: 'Суммы и условия для примера.', gfF: 'Перевернуть', gfB: 'Как пользоваться', gfT: ['Действует 6 месяцев', 'На билеты, кафе и день рождения', 'Можно потратить за несколько раз', 'Покажите его на входе с телефона'], gfM: (a, n) => `Здравствуйте! Хочу подарочный сертификат на ${a}${n ? ', имя на сертификате: ' + n : ''}. Как оплатить и получить?`,
 wH: 'Как добраться', md: ['На машине', 'На автобусе', 'Пешком'], sp: [['Поверните во двор сразу за парком', 'Оставьте машину на парковке у здания', 'Вход под большой аркой, вас встретят'], ['Выйдите на остановке перед зданием', 'Пройдите прямо вдоль деревьев', 'Вход под большой аркой, вас встретят'], ['Идите через парк по главной дорожке', 'Перейдите дорогу по переходу', 'Вход под большой аркой, вас встретят']], rt: 'Открыть в 2ГИС', cp: 'Скопировать адрес', cpd: 'Адрес скопирован', mapN: 'Макет для примера. Сделаем ваше здание и ваш путь.', bkP: 'Ответим в WhatsApp и подтвердим время.',
 alt: { aBalls: 'Матовые шары в бассейне крупным планом', aSlide: 'Горка из домика в бассейн с шарами', aParty: 'Праздничный стол со свечами и тортом', aMap: 'Макет района: здание центра, парк, парковка и остановка', aCafe: 'Чашка кофе на столике, за ней игровой зал' } },
kz: { title: 'Балалар орталығы', cta: 'Мерекені есептеу', blow: 'Шамды үрлеу', relit: 'Қайта жағу', toss: 'Залды түртіп, шар лақтырыңыз', toss2: 'Түртіп, шар лақтырыңыз', heapT: 'Шарларды саусақпен қозғаңыз', mHall: 'Зал', mParty: 'Туған күн', mPrice: 'Бағалар', mWhere: 'Байланыс',
 h1: 'Күндіз мұнда ойнайды', h2: 'Ал кешке шам жағады', h2p: 'Залды тек сіздің отбасыңыз бен қонақтарыңызға жабамыз.',
 lead: 'Балаға қызық, ал сізге минут сайын алаңдаудың қажеті жоқ үлкен жарық зал.',
 f1: 'Жасы', f1v: '1 жастан 10 жасқа дейін', f2: 'Уақыты', f2v: 'күн сайын, 10:00–22:00', f3: 'Мерекелер', f3v: '30 балаға дейін',
 b1: 'Жиегі жұмсақ бассейн', b1p: 'Биік жиегі матамен қапталған, ішінде мыңдаған күңгірт шар бар. Кішкентайларға қауіпсіз, үлкендері сырғанақтан тура шарға түседі.', b1a: 'Шарларды апта сайын жуамыз',
 b2: 'Үйшіктен түсетін сырғанақ', b2p: 'Қайың фанерден жасалған екі қабатты үйшік: төменде жастықтар мен кітаптар, жоғарыда сырғанаққа шығатын есік.', b2a: 'Барлық жиегі жұмырланған',
 ph: 'Әуресіз туған күн', pp: 'Дастарқан жаямыз, залды безендіреміз, бәрін жинап аламыз. Сізге туған күн иесін әкелу ғана қалады.', kids: 'Неше бала', zone: 'Қанша уақыт', z: ['2 сағат', '3 сағат', 'Кеш бойы'], add: 'Қосу', a: ['Аниматор', 'Торт', 'Фотограф'], sum: 'Шамамен', want: 'Осы мерекені брондау', ex: 'Бағалар мысал үшін. Сіздікін қоямыз.',
 prH: 'Билеттер', pr: [['Жұмыс күні', 'Уақыт шектелмейді', '3 000 ₸'], ['Демалыс және мереке', 'Уақыт шектелмейді', '4 500 ₸'], ['Абонемент', '8 рет келуге, екі ай жарамды', '20 000 ₸'], ['Ересектер', 'Бір балаға бір ересек', 'тегін']], prN: 'Бағалар мысал үшін. Шұлық міндетті, оны осы жерден сатып алуға болады.',
 cfH: 'Ал сіз осы кезде алаңсыз кофе ішесіз', cfP: 'Кафеден бүкіл зал көрінеді. Розетка, жылдам интернет және жұмыс істейтін тыныш бұрыш бар.',
 qnote: 'Пікірлер мысал үшін. Мұнда сіздікі болады.', gis: n => '2ГИС-те, ' + n + ' баға', rate: r => '2ГИС-те ' + r,
 ad: 'Мұнда сіздің мекенжайыңыз болады', hrs: 'Күн сайын, 10:00–22:00', city: 'Алматы, ',
 bkH: 'Күнді брондаңыз', nm: 'Атыңыз кім', dt: 'Мереке күні', send: 'WhatsApp-қа жіберу', ok: 'Батырманы басу арқылы дербес деректерді өңдеуге келісесіз.', err: 'Атыңызды жазып, күнді таңдаңыз.',
 kidsF: n => n + ' бала', line: (k, z, a) => `${k}, ${z.toLowerCase()}${a.length ? ', ' + a.join(', ').toLowerCase() : ''}`, msg: (n, d, l, s) => `Сәлеметсіз бе! Менің атым ${n}. ${d} күніне туған күн брондағым келеді: ${l}. Сайтта шамамен ${s} шықты. Бос па?`,
  mGift: 'Сертификат', mWords: 'Пікірлер', rvH: 'Ата-аналар не дейді',
 q: [['Туған күн', 'Дайын дастарқанға келіп, ештеңе жинамай кеттік. Қызым шамды қалай үрлегенін әлі айтып жүр.', 'Айгүл', 'қызым 6 жасқа толды, 14 бала болды'], ['Демалыста', 'Ұлым екі сағат шардан шықпады. Біз бір айда алғаш рет кофені ыстықтай іштік.', 'Тимур', 'ұлым 4 жаста, сенбі сайын келеміз'], ['Алғаш рет', 'Кішкентайымды итеріп кете ме деп қорықтым. Жиегі жұмсақ, үлкендер бөлек ойнайды, мен қасында тыныш отырдым.', 'Дана', 'қызым 2 жаста, ұлым 7 жаста'], ['Сыйлық', 'Жиеніме сертификат сыйладық. Күнін өзі таңдап, достарын шақырды.', 'Ерлан', 'жиенім 8 жаста']],
 fqH: 'Жиі қойылатын сұрақтар', fq: [['Жазылмай келуге бола ма?', 'Иә, ойнауға кез келген күні келе аласыз. Тек туған күнге жазылу керек.'], ['Өз тортымызды әкелуге бола ма?', 'Иә, әкеліңіз. Тоңазытқышқа қоямыз, шаммен шығарамыз, тәрелке береміз.'], ['Баланы жалғыз қалдыруға бола ма?', '7 жасқа дейінгі баланың қасында ересек болуы керек. Үлкендері өздері ойнай алады, сіз кафеде күтесіз.'], ['Өзімізбен не алу керек?', 'Шұлық пен ауыстыратын футболка. Шұлықты ұмытсаңыз, осы жерден сатып алуға болады.']],
 gfH: 'Ойыншық емес, бір күн сыйлаңыз', gfP: 'Қашан келетінін, кімді шақыратынын бала өзі таңдайды. Сертификатты WhatsApp-қа жібереміз немесе әдемілеп басып береміз.', gfK: 'Сыйлық сертификаты', gfTo: 'Кімге', gfX: 'баланың аты', gfA: 'Сомасы', gfW: 'Сертификаттағы есім', gfGo: 'Сертификатқа тапсырыс беру', gfN: 'Сомасы мен шарттары мысал үшін.', gfF: 'Аудару', gfB: 'Қалай қолдануға болады', gfT: ['6 ай жарамды', 'Билетке, кафеге және туған күнге', 'Бірнеше рет бөліп жұмсауға болады', 'Кіреберісте телефоннан көрсетіңіз'], gfM: (a, n) => `Сәлеметсіз бе! ${a} сыйлық сертификатын алғым келеді${n ? ', сертификаттағы есім: ' + n : ''}. Қалай төлеп, қалай аламын?`,
 wH: 'Қалай жетуге болады', md: ['Көлікпен', 'Автобуспен', 'Жаяу'], sp: [['Саябақтан кейін бірден аулаға бұрылыңыз', 'Көлікті ғимарат жанындағы тұраққа қойыңыз', 'Кіреберіс үлкен арканың астында, күтіп аламыз'], ['Ғимарат алдындағы аялдамадан түсіңіз', 'Ағаштарды жағалап тура жүріңіз', 'Кіреберіс үлкен арканың астында, күтіп аламыз'], ['Саябақтың басты жолымен жүріңіз', 'Жаяу жүргіншілер өткелінен өтіңіз', 'Кіреберіс үлкен арканың астында, күтіп аламыз']], rt: '2ГИС-те ашу', cp: 'Мекенжайды көшіру', cpd: 'Көшірілді', mapN: 'Макет мысал үшін. Сіздің ғимаратыңыз бен жолыңызды жасаймыз.', bkP: 'WhatsApp-та жауап беріп, уақытын растаймыз.',
 alt: { aBalls: 'Бассейндегі күңгірт шарлар', aSlide: 'Үйшіктен шарлы бассейнге түсетін сырғанақ', aParty: 'Шам мен торт қойылған мерекелік дастарқан', aMap: 'Аудан макеті: орталық ғимараты, саябақ, тұрақ және аялдама', aCafe: 'Үстелдегі кофе, артында ойын залы' } } };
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

/* certificate, reviews, questions, route */
const RT = {"car": [[1.1978, 0.611], [0.855, 0.611], [0.7653, 0.611], [0.7509, 0.5321], [0.7435, 0.4918], [0.6917, 0.4868], [0.6324, 0.5271], [0.4922, 0.5298], [0.4924, 0.5035]], "bus": [[-0.1489, 0.611], [0.2021, 0.611], [0.3245, 0.611], [0.379, 0.5923], [0.3832, 0.5351], [0.4341, 0.5282], [0.4922, 0.5282], [0.4924, 0.5035]], "walk": [[0.4903, 0.8743], [0.4628, 0.8021], [0.5223, 0.7358], [0.4915, 0.6617], [0.4919, 0.5992], [0.4922, 0.5378], [0.4924, 0.5035]], "pc": [[0.768, 0.5957], [0.6828, 0.4652], [0.4919, 0.4066]], "pb": [[0.3412, 0.5781], [0.4186, 0.5282], [0.4919, 0.4066]], "pw": [[0.5, 0.7638], [0.4918, 0.6071], [0.4919, 0.4066]]}, AM = [10000, 20000, 50000]; let am = 1, md = 0, gn = '';
function gift() { const t = T[L]; $$('#amts button').forEach((b, i) => b.setAttribute('aria-pressed', i === am)); roll($('#gAmt'), fmt(AM[am])); $('#gName').textContent = gn || t.gfX; $('#gName').classList.toggle('e', !gn); $('#gName').classList.toggle('s', gn.length > 11); $$('.side>b[data-n]').forEach(b => b.classList.toggle('s', b.textContent.length > 15)); $('#gGo').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t.gfM(fmt(AM[am]).replace(/\u00a0/g, ' '), gn)); }
const way = p => { let d = `M${p[0]}`; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], k = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]), r = Math.min(26, l / 2) / l; return [u[0] + (v[0] - u[0]) * r, u[1] + (v[1] - u[1]) * r]; }; d += `L${k(b, a)}Q${b} ${k(b, c)}`; } return d + `L${p[p.length - 1]}`; };
let len = 0, r0 = 0; function route(i) { md = i; const t = T[L], m = ['car', 'bus', 'walk'][i], p = RT[m].map(q => [Math.round(q[0] * 1000), Math.round(q[1] * 1000)]), d = way(p); $('#r0').setAttribute('d', d); $('#r1').setAttribute('d', d); len = $('#r1').getTotalLength(); $('#r1').style.strokeDasharray = len; r0 = performance.now(); $$('#modes button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const N = 'http://www.w3.org/2000/svg', at = RT[['pc', 'pb', 'pw'][i]].map(q => [q[0] * 1000, q[1] * 1000]); $('#pins').replaceChildren(...at.map((q, k) => { const g = document.createElementNS(N, 'g'), c = document.createElementNS(N, 'circle'), x = document.createElementNS(N, 'text'); g.setAttribute('transform', `translate(${q})`); g.style.animationDelay = .35 + k * .55 + 's'; c.setAttribute('r', 31); x.textContent = k + 1; x.setAttribute('dy', '.35em'); g.append(c, x); return g; }));
  $('#steps').replaceChildren(...t.sp[i].map((x, k) => { const l = el('li', x); l.style.animationDelay = .1 + k * .14 + 's'; return l; })); }
function extra() { const t = T[L];
  $('#amts').replaceChildren(...AM.map((a, i) => { const b = el('button', fmt(a)); b.type = 'button'; b.onclick = () => { am = i; gift(); }; return b; })); $('#gTerms').replaceChildren(...t.gfT.map(x => el('li', x)));
  $('#notes').replaceChildren(...t.q.map((q, i) => { const n = el('article'), f = el('footer'), b = el('b', q[2]); n.className = 'note n' + i; f.append(b, el('small', q[3])); n.append(el('span', q[0]), el('p', q[1]), f); return n; }));
  $('#faq').replaceChildren(...t.fq.map((q, i) => { const d = el('details'), u = el('summary', q[0]); d.append(u, el('p', q[1])); if (!i) d.open = true; return d; }));
  $('#modes').replaceChildren(...t.md.map((m, i) => { const b = el('button', m); b.type = 'button'; b.onclick = () => route(i); return b; })); $('#copy').textContent = t.cp; gift(); route(md); }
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
  calc(); extra(); if (wax !== undefined && $('#blow').textContent) $('#blow').textContent = T[L][isOut ? 'relit' : 'blow'];
}

/* candles on the party table: a lit and an unlit frame, flames move, smoke rises */
function candles(cv) {
  const gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return null;
  const F = [[.5708, .4254, .4076], [.56, .4225, .4053], [.5208, .4216, .4046], [.4905, .4235, .4061], [.4992, .4265, .4086], [.5402, .4275, .4094], [.079, .4869, .4577], [.1512, .5216, .4904]], n = F.length;
  const sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D l,o;uniform vec2 c;uniform vec3 f[${n}];uniform vec2 s[${n}];uniform float t,g;
  void main(){vec2 u=(v-.5)*c+.5;vec2 q=u;float near=0.,alive=0.,smoke=0.,glow=0.;
    for(int i=0;i<${n};i++){float h=f[i].y-f[i].z;vec2 d=vec2((u.x-f[i].x)*.75,u.y-f[i].y);float r=length(vec2(d.x,d.y+h*.5))/h;float w=1.-smoothstep(.7,1.6,r);float up=clamp(-d.y/h,0.,1.3);
      q.x+=w*up*up*h*(.2*sin(t*6.1+float(i)*2.3)+.13*sin(t*11.7+float(i)*4.1))*s[i].x;q.y+=w*up*h*.13*sin(t*8.3+float(i)*1.7)*s[i].x;near=max(near,w);alive+=w*s[i].x;
      glow+=exp(-r*r*.22)*s[i].x*(.09+.03*sin(t*9.+float(i)*3.));
      if(s[i].y>0.){float a=s[i].y,y=-d.y;float x=d.x+sin(y*38.-t*2.2+float(i))*.007*smoothstep(0.,.12,y);float z=.0022+y*.05;smoke+=exp(-x*x/(z*z))*smoothstep(0.,.012,y)*(1.-smoothstep(a*.09,a*.13+.01,y))*(1.-smoothstep(.8,3.2,a))*.3;}}
    float k=mix(g,near>.0?clamp(alive/max(near,.001),0.,1.):g,near);vec3 A=texture2D(l,q).rgb,B=texture2D(o,u).rgb;
    vec3 x=mix(B,A,k)*(1.+.022*sin(t*7.1)*sin(t*2.7)*g);x+=vec3(1.,.62,.28)*glow*.8;x=mix(x,vec3(.86,.84,.82),clamp(smoke,0.,.5));gl_FragColor=vec4(x,1.);}`));
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const loc = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = x => gl.getUniformLocation(p, x); gl.uniform1i(U('l'), 0); gl.uniform1i(U('o'), 1); gl.uniform3fv(U('f'), F.flat()); const us = U('s'), ut = U('t'), ug = U('g'), uc = U('c'); let ok = 0, out = 0;
  ['party', 'party-off'].forEach((x, i) => { const m = new Image(); m.onload = () => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m); if (++ok === 2) cv.classList.add('on'); }; m.src = `img/${x}.webp`; });
  const S = new Float32Array(n * 2), A = new Float32Array(n).fill(1); let g = 1, pt = 0;
  return { toggle() { out = out ? 0 : performance.now(); return !!out; }, draw(ms) { if (ok < 2) return; const dt = Math.min(.05, (ms - pt) / 1000); pt = ms; const d = Math.min(devicePixelRatio, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } let sum = 0; for (let i = 0; i < n; i++) { const e = out ? (ms - out) / 1000 - i * .11 : -1, on = out ? e < .06 : (ms > 0); A[i] += ((on ? 1 : 0) - A[i]) * Math.min(1, dt * (on ? 5 : 14)); S[i * 2] = A[i]; S[i * 2 + 1] = e > 0 ? e : 0; sum += A[i] / n; } g += (sum - g) * Math.min(1, dt * 7); const a = w / h; gl.uniform2f(uc, a > .75 ? 1 : a / .75, a > .75 ? .75 / a : 1); gl.uniform2fv(us, S); gl.uniform1f(ut, ms / 1000); gl.uniform1f(ug, g); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
}
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const hero = $('#hero'); let hall = null, chute = null, heap = null, wax = null; const near = (e, m = .3) => { const r = e.getBoundingClientRect(); return r.bottom > -innerHeight * m && r.top < innerHeight * (1 + m); };
const live = $('#live'); live.onload = () => { try { hall = IgraLive.hall($('#room')); } catch (e) { hall = null; } }; if (window.IgraLive) live.onload();
try { wax = candles($('#wax')); } catch (e) { wax = null; } if (!wax) $('#blow').hidden = true;
let isOut = false; const blowT = () => { $('#blow').textContent = T[L][isOut ? 'relit' : 'blow']; }; $('#blow').onclick = () => { if (wax) { isOut = wax.toggle(); blowT(); } };
hero.addEventListener('click', e => { if (hall && !e.target.closest('a,button')) hall.tap(e.clientX, e.clientY, 4); }); $('#chute').addEventListener('click', e => { if (chute) chute.tap(e.clientX, e.clientY, 5); });
{ const h = $('#heap'); let l = null; const mv = e => { if (heap && l) heap.push(e.clientX, e.clientY, e.clientX - l[0], e.clientY - l[1]); l = [e.clientX, e.clientY]; }; h.addEventListener('pointermove', mv, { passive: true }); h.addEventListener('pointerdown', e => { l = [e.clientX, e.clientY]; }); h.addEventListener('pointerleave', () => { l = null; }); h.addEventListener('click', () => heap && heap.jump()); }
const day = $('.h-day'), eve = $('.h-eve'), nav = $('#nav'), pics = $$('.im > .mv'); let y0 = scrollY, y = scrollY, mx = 0, my = 0, tx = 0, ty = 0;
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; } }, { passive: true });
function frame(ms) {
  y += (scrollY - y) * (calm ? 1 : .14); mx += (tx - mx) * .05; my += (ty - my) * .05; const vh = innerHeight, H = hero.offsetHeight - vh, p = cl(y / H);
  if (y < hero.offsetHeight) {
    const k = sm(.22, .74, p); if (hall) hall.render(ms, k, calm ? 0 : p, mx * 2, my * 2);
    const a = 1 - sm(.16, .32, p), b = sm(.62, .76, p); day.style.opacity = a; day.style.visibility = a < .02 ? 'hidden' : 'visible'; const tp = $('.tip.top'); tp.style.opacity = a; tp.style.visibility = a < .02 ? 'hidden' : 'visible'; eve.style.opacity = b; eve.style.visibility = b < .02 ? 'hidden' : 'visible'; eve.classList.toggle('in', b > .3);
    const mn = 660 + Math.round(sm(.05, .82, p) * 96) * 5; $('#clock').textContent = String(mn / 60 | 0).padStart(2, '0') + ':' + String(mn % 60).padStart(2, '0'); $('#bar').style.transform = `scaleX(${p})`;
  }
  if (window.IgraLive) { const c = $('#chute'); if (near(c)) { if (!chute) try { chute = IgraLive.slide(c); } catch (e) { chute = { render() {}, tap() {} }; } const r = c.getBoundingClientRect(); chute.render(ms, 0, cl((vh - r.top) / (vh + r.height)), mx * 2, my * 2); } const q = $('#heap'); if (near(q, .1)) { if (!heap) try { heap = IgraLive.drift(q); } catch (e) { heap = { render() {}, push() {}, jump() {} }; } heap.render(ms); } }
  if (wax && near($('#wax'), 0)) wax.draw(ms);
  cardFrame(ms); wayFrame(ms);
  if (!calm) pics.forEach(i => { const r = i.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) i.style.transform = `translate3d(0,${(-cl((vh - r.top) / (vh + r.height)) * r.height * .107).toFixed(1)}px,0)`; });
  requestAnimationFrame(frame);
}
addEventListener('scroll', () => { const s = scrollY; nav.classList.toggle('solid', s > hero.offsetHeight - 80); nav.classList.toggle('up', s > hero.offsetHeight - innerHeight + 40 && s > y0); y0 = s; }, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' }); $$('.rv,.im,.table').forEach(e => io.observe(e));

$$('.lang button').forEach(b => { b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('igra-l', L); } catch (e) { /* private mode */ } text(); }; });
$('#kids').oninput = e => { st.kids = +e.target.value; calc(); };
const gis = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME); $('#gis').href = gis; $('#route').href = gis;
const tm = new Date(Date.now() + 864e5); $('#fd').min = [tm.getFullYear(), String(tm.getMonth() + 1).padStart(2, '0'), String(tm.getDate()).padStart(2, '0')].join('-');
$('#form').onsubmit = e => { e.preventDefault(); const n = $('#fn').value.trim(), d = $('#fd').value; if (!n || !d) { $('#err').textContent = T[L].err; (n ? $('#fd') : $('#fn')).focus(); return; } $('#err').textContent = ''; const u = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(T[L].msg(n, d.split('-').reverse().join('.'), mine(), fmt(total()).replace(/\u00a0/g, ' '))); if (!open(u, '_blank')) location.href = u; };
$('#gn').oninput = e => { gn = e.target.value.replace(/[<>]/g, '').trim(); gift(); };
$('#copy').onclick = () => { const c = $('#copy'), ok = () => { c.textContent = T[L].cpd; setTimeout(() => { c.textContent = T[L].cp; }, 1800); }; if (navigator.clipboard) navigator.clipboard.writeText($('#addr').textContent).then(ok, () => {}); };
/* the certificate is held by hand: drag turns it, release lets it settle */
const gc = $('#card'), gw = $('#cardw'); let gy = -24, gx = 8, vy = 0, turn = 0, dr = null; $('#flip').onclick = () => { turn = turn ? 0 : 180; };
gw.addEventListener('pointerdown', e => { dr = [e.clientX, e.clientY, e.clientX]; gw.setPointerCapture(e.pointerId); }); gw.addEventListener('pointermove', e => { if (!dr) return; vy = (e.clientX - dr[0]) * .55; gy += vy; gx = cl(gx - (e.clientY - dr[1]) * .2, -26, 30); dr[0] = e.clientX; dr[1] = e.clientY; });
const up = e => { if (!dr) return; if (Math.abs(e.clientX - dr[2]) < 6) turn = turn ? 0 : 180; else turn = Math.round((gy + vy * 9) / 180) * 180; dr = null; }; gw.addEventListener('pointerup', up); gw.addEventListener('pointercancel', () => { dr = null; });
function cardFrame(ms) { if (!near(gw, 0)) return; const t = ms / 1000; if (!dr) { const a = turn + Math.sin(t * .7) * 13 + mx * 20, b = 7 + Math.sin(t * .9 + 1) * 4 - my * 10; vy = (vy + (a - gy) * .012) * .88; gy += vy; gx += (b - gx) * .05; } const rad = gy * Math.PI / 180; gc.style.transform = `rotateX(${gx.toFixed(2)}deg) rotateY(${gy.toFixed(2)}deg)`; gc.style.setProperty('--s', (50 + Math.sin(rad) * 130).toFixed(1) + '%'); gc.style.setProperty('--d', (1 - Math.abs(Math.sin(rad)) * .32).toFixed(3)); gw.style.setProperty('--w', Math.max(.12, Math.abs(Math.cos(rad))).toFixed(3)); }
function wayFrame(ms) { if (!near($('#map'), 0)) { r0 = ms; return; } const u = cl((ms - r0 - 200) / 2600), e = u * u * (3 - 2 * u), l = len * e; $('#r1').style.strokeDashoffset = len - l; const p = $('#r1').getPointAtLength(l); $('#dot').setAttribute('cx', p.x); $('#dot').setAttribute('cy', p.y); if (ms - r0 > 7500) r0 = ms; }
text(); blowT(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; lines($('.h-day h1'), T[L].h1); lines($('.h-eve h2'), T[L].h2); } });
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { lines($('.h-day h1'), T[L].h1); lines($('.h-eve h2'), T[L].h2); setTimeout(() => day.classList.add('in'), 60); });
requestAnimationFrame(frame);
})();
