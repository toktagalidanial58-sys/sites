import { createWater } from './water.js?v=3';
import { initMore } from './more.js?v=3';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const q = new URLSearchParams(location.search);
const clean = (v, n) => String(v || '').replace(/[<>"'`*_~\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
// город из ссылки: ?g=astana
const AST = q.get('g') === 'astana';
const toAst = s => s.replace(/Алматыдағы/g, 'Астанадағы').replace(/Алматыда/g, 'Астанада').replace(/в Алматы/g, 'в Астане').replace(/Алматы/g, 'Астана');
const swapCity = o => { for (const k in o) { if (typeof o[k] === 'string') o[k] = toAst(o[k]); else if (o[k] && typeof o[k] === 'object') swapCity(o[k]); } };
const NAME = clean(q.get('n'), 26) || 'Тамшы';
const WA = /^7\d{10}$/.test(q.get('wa') || '') ? q.get('wa') : '';
const RATE = /^[1-5]([.,]\d)?$/.test(q.get('r') || '') ? q.get('r').replace('.', ',') : '';
const CNT = /^\d{1,5}$/.test(q.get('c') || '') ? +q.get('c') : 0;
const ADDR = clean(q.get('a'), 70);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const T = {
  ru: {
    nAge: 'По возрасту', nAsk: 'Вопросы мам', nPrice: 'Цены', nBook: 'Записаться',
    h1: 'Первый заплыв в тёплой воде', sub: 'Плавание для малышей в Алматы. Инструктор рядом, мама видит всё.', try: 'Записаться на пробное',
    rate: (r, c) => `${r} из 5 в 2ГИС, оценок: ${c}`,
    d1h: 'Сначала просто привыкаем', d1p: 'Никто не торопит. На первом занятии малыш знакомится с водой и с инструктором.',
    d2h: 'А потом не хочет выходить', d2p: 'Программа растёт вместе с ребёнком: от первых недель в воде до своих первых метров.', tip: 'Коснитесь воды', m: 'м',
    ageH: 'Сколько вашему малышу?', dl: ['Занятие', 'Вода', 'Группа', 'Взять с собой'], cm: 'см', lvl: 'уровень воды', pick: 'Записаться на пробное',
    ages: [
      ['2–6 месяцев', 'Знакомство с водой', 'Инструктор держит малыша всё занятие, мама стоит рядом у бортика.', '20 минут', '33–34 °C', 'один на один', 'подгузник для плавания, полотенце с капюшоном', 90],
      ['6–12 месяцев', 'Игры в воде', 'Учимся держаться за бортик, спокойно относиться к брызгам и двигать ножками.', '25 минут', '33 °C', 'один на один', 'подгузник для плавания, любимую игрушку', 90],
      ['1–3 года', 'Вместе с мамой', 'Мама или папа в воде рядом. Песенки, игры и первые самостоятельные движения.', '30 минут', '32 °C', 'до 4 детей', 'купальник себе, шапочку и подгузник малышу', 90],
      ['3–5 лет', 'Держусь на воде сам', 'Дышим, ныряем за игрушкой, лежим на спине без поддержки.', '40 минут', '31 °C', 'до 5 детей', 'плавки, шапочку, очки', 100],
      ['5–8 лет', 'Плыву', 'Ставим технику: кроль на спине и на груди, старт от бортика.', '45 минут', '30 °C', 'до 6 детей', 'плавки, шапочку, очки', 120]],
    short: ['2 мес', '6 мес', '1 год', '3 года', '5 лет'],
    askH: 'Что мамы спрашивают первым',
    qa: [['А если заплачет?', 'Сделаем паузу. Малыша можно взять на руки, успокоить и вернуться в воду позже или в другой день. Через силу не занимаемся.'],
      ['Какая у вас вода?', 'Для самых маленьких 33–34 °C. Здесь клуб рассказывает, как чистят воду, как часто делают анализ, и показывает документы.'],
      ['Он не наглотается?', 'Инструктор держит малыша и следит за лицом всё занятие. Погружений без вашего согласия не делаем.'],
      ['Нужна ли справка?', 'Перед первым занятием спросите педиатра, можно ли малышу в бассейн. Какие справки нужны, пришлём в WhatsApp при записи.'],
      ['Не простынет после?', 'Раздевалка тёплая, есть место, чтобы спокойно вытереться, покормить и одеться. Выходить сразу на улицу не нужно.'],
      ['Можно смотреть и снимать?', 'Да. С малышами до трёх лет мама всегда рядом: в воде или у бортика.']],
    crewH: 'Кому вы доверите малыша', crewP: 'Мама выбирает не бассейн, а человека. Поэтому тренеры здесь с фото, опытом и дипломом.', ph: 'фото тренера',
    crew: [['Айгерим', 'Грудничковое плавание, 2–12 месяцев'], ['Мария', 'Группы «Вместе с мамой», 1–3 года'], ['Руслан', 'Обучение плаванию, 3–8 лет']],
    priceH: 'Сколько стоит', rows: [['Пробное занятие', 'Знакомимся с водой и тренером', '3 000 ₸'], ['8 занятий', 'Два раза в неделю, месяц', '36 000 ₸'], ['12 занятий', 'Три раза в неделю, месяц', '48 000 ₸']], priceN: 'Если малыш заболел, предупредите заранее, и мы перенесём занятие.',
    revH: 'Говорят мамы', rev: ['Боялась больше, чем сын. На третьем занятии он уже смеялся в воде.', 'Понравилось, что не торопят. Дочка плакала, нас просто подождали.', 'Тренер объясняет каждое движение. Теперь дома в ванной повторяем.'], revA: 'Пример отзыва',
    bookH: 'Пробное занятие', bookP: 'Выберите день и время. Заявка придёт клубу в WhatsApp, администратор подтвердит запись.', msgT: 'Так выглядит ваше сообщение',
    fDay: 'День', fTime: 'Время', fAge: 'Возраст малыша', fName: 'Ваше имя', send: 'Отправить в WhatsApp', consent: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.',
    times: ['Утро, 9–12', 'День, 12–16', 'Вечер, 16–20'], wd: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    msg: (d, t, a, n) => `Здравствуйте! Хочу записать малыша на пробное занятие.\n\nКлуб: ${NAME}\nВозраст: ${a}\nКогда: ${d}, ${t.toLowerCase()}${n ? `\nМеня зовут ${n}` : ''}`,
    map: 'Открыть в 2ГИС', demo: 'Это черновик сайта. Цены, программы, часы работы, карта, тренеры и отзывы стоят для примера, на готовом сайте будут данные клуба.', noAddr: 'Адрес клуба', noWa: 'Это демо: номер клуба ещё не подключён', title: 'детский бассейн в Алматы'
  },
  kz: {
    nAge: 'Жасына қарай', nAsk: 'Аналар сұрағы', nPrice: 'Бағалар', nBook: 'Жазылу',
    h1: 'Жылы судағы алғашқы қадам', sub: 'Алматыда сәбилерге арналған жүзу. Ана бәрін көріп тұрады.', try: 'Сынақ сабаққа жазылу',
    rate: (r, c) => `2GIS-те 5-тен ${r}, баға саны: ${c}`,
    d1h: 'Алдымен суға үйренеміз', d1p: 'Ешкім асықтырмайды. Алғашқы сабақта сәби сумен және нұсқаушымен танысады.',
    d2h: 'Кейін судан шыққысы келмейді', d2p: 'Бағдарлама баламен бірге өседі: судағы алғашқы апталардан алғашқы метрлерге дейін.', tip: 'Суға қол тигізіп көріңіз', m: 'м',
    ageH: 'Балаңыз неше жаста?', dl: ['Сабақ', 'Су', 'Топ', 'Өзіңізбен алыңыз'], cm: 'см', lvl: 'су деңгейі', pick: 'Сынақ сабаққа жазылу',
    ages: [
      ['2–6 ай', 'Сумен танысу', 'Нұсқаушы сәбиді сабақ бойы ұстап тұрады, ана жиекте қасында тұрады.', '20 минут', '33–34 °C', 'жеке сабақ', 'жүзуге арналған жаялық, капюшонды сүлгі', 90],
      ['6–12 ай', 'Судағы ойындар', 'Жиектен ұстауды, судың шашырауынан қорықпауды және аяқты қимылдатуды үйренеміз.', '25 минут', '33 °C', 'жеке сабақ', 'жүзуге арналған жаялық, сүйікті ойыншық', 90],
      ['1–3 жас', 'Анамен бірге', 'Ана не әке суда қасында. Әндер, ойындар және алғашқы өздік қимылдар.', '30 минут', '32 °C', '4 балаға дейін', 'өзіңізге суға түсетін киім, балаға телпек пен жаялық', 90],
      ['3–5 жас', 'Суда өзім тұрамын', 'Дем алуды, ойыншыққа сүңгуді, арқамен өзі жатуды үйренеміз.', '40 минут', '31 °C', '5 балаға дейін', 'суға түсетін киім, телпек, көзілдірік', 100],
      ['5–8 жас', 'Жүземін', 'Техниканы қоямыз: арқамен және кеудемен кроль, жиектен старт.', '45 минут', '30 °C', '6 балаға дейін', 'суға түсетін киім, телпек, көзілдірік', 120]],
    short: ['2 ай', '6 ай', '1 жас', '3 жас', '5 жас'],
    askH: 'Аналар бірінші не сұрайды',
    qa: [['Жылап қалса ше?', 'Үзіліс жасаймыз. Сәбиді қолға алып, жұбатып, суға кейінірек не басқа күні қайта түсуге болады. Күштеп үйретпейміз.'],
      ['Суларыңыз қандай?', 'Ең кішкентайларға 33–34 °C. Мұнда клуб суды қалай тазалайтынын, талдауды қаншалықты жиі жасайтынын айтады және құжаттарын көрсетеді.'],
      ['Су жұтып қоймай ма?', 'Нұсқаушы сәбиді ұстап, сабақ бойы бетін бақылайды. Сіздің келісіміңізсіз сүңгітпейміз.'],
      ['Анықтама керек пе?', 'Алғашқы сабақ алдында педиатрдан балаға бассейнге баруға бола ма, сұраңыз. Қандай анықтама керегін жазылған кезде WhatsApp-қа жібереміз.'],
      ['Кейін суық тимей ме?', 'Киім ауыстыратын бөлме жылы, асықпай сүртініп, тамақтандырып, киіндіретін орын бар. Бірден далаға шығудың қажеті жоқ.'],
      ['Қарап тұрып, түсіруге бола ма?', 'Иә. Үш жасқа дейінгі балалардың анасы әрдайым қасында: суда не жиекте.']],
    crewH: 'Балаңызды кімге сенесіз', crewP: 'Ана бассейнді емес, адамды таңдайды. Сондықтан жаттықтырушылар фотосымен, тәжірибесімен және дипломымен көрсетілген.', ph: 'фотосы',
    crew: [['Айгерім', 'Сәбилер жүзуі, 2–12 ай'], ['Мария', '«Анамен бірге» тобы, 1–3 жас'], ['Руслан', 'Жүзуге үйрету, 3–8 жас']],
    priceH: 'Қанша тұрады', rows: [['Сынақ сабақ', 'Сумен және жаттықтырушымен танысамыз', '3 000 ₸'], ['8 сабақ', 'Аптасына екі рет, бір ай', '36 000 ₸'], ['12 сабақ', 'Аптасына үш рет, бір ай', '48 000 ₸']], priceN: 'Бала ауырып қалса, алдын ала айтыңыз, сабақты ауыстырамыз.',
    revH: 'Аналар не дейді', rev: ['Ұлымнан гөрі өзім қатты қорықтым. Үшінші сабақта ол суда күліп жүрді.', 'Асықтырмайтыны ұнады. Қызым жылағанда бізді жай ғана күтті.', 'Жаттықтырушы әр қимылды түсіндіреді. Енді үйде ваннада қайталаймыз.'], revA: 'Пікір үлгісі',
    bookH: 'Сынақ сабақ', bookP: 'Күн мен уақытты таңдаңыз. Өтінім клубтың WhatsApp-ына барады, әкімші растайды.', msgT: 'Хабарламаңыз осылай көрінеді',
    fDay: 'Күні', fTime: 'Уақыты', fAge: 'Баланың жасы', fName: 'Атыңыз', send: 'WhatsApp-қа жіберу', consent: 'Батырманы басу арқылы сіз жеке деректерді өңдеуге келісім бересіз.',
    times: ['Таңертең, 9–12', 'Түсте, 12–16', 'Кешке, 16–20'], wd: ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'],
    msg: (d, t, a, n) => `Сәлеметсіз бе! Баламды сынақ сабаққа жазғым келеді.\n\nКлуб: ${NAME}\nЖасы: ${a}\nҚашан: ${d}, ${t.toLowerCase()}${n ? `\nМенің атым ${n}` : ''}`,
    map: '2GIS-те ашу', demo: 'Бұл сайттың үлгісі. Бағалар, бағдарламалар, жұмыс уақыты, карта, жаттықтырушылар мен пікірлер мысал үшін берілген, дайын сайтта клубтың өз деректері болады.', noAddr: 'Клуб мекенжайы', noWa: 'Бұл демо: клуб нөмірі әлі қосылмаған', title: 'Алматыдағы балалар бассейні'
  }
};
if (AST) swapCity(T);
let lang = 'ru'; try { lang = localStorage.getItem('malysh-lang') || 'ru'; } catch (e) {} if (!T[lang]) lang = 'ru';
let age = 1, day = 1, time = 0; const L = () => T[lang];
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = String(x).replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2'); if (c) e.className = c; return e; };
const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
const dstr = d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;

$$('[data-n]').forEach(e => e.textContent = NAME);
const wlink = t => WA ? `https://wa.me/${WA}?text=${encodeURIComponent(t)}` : null;
const message = () => L().msg(`${L().wd[days[day].getDay()]} ${dstr(days[day])}`, L().times[time], L().ages[age][0], clean($('#fName').value, 40));

function paint() {
  const t = L(); document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru'; document.title = `${NAME} — ${t.title}`;
  $$('[data-t]').forEach(e => e.textContent = t[e.dataset.t]);
  $$('.lang button').forEach(b => { b.classList.toggle('on', b.dataset.l === lang); b.setAttribute('aria-pressed', b.dataset.l === lang); });
  if (RATE && CNT >= 20 && parseFloat(RATE.replace(',', '.')) >= 4.5) { $('#rate').hidden = false; $('#rate').textContent = t.rate(RATE, CNT); }
  $('#ticks').replaceChildren(...t.short.map(x => el('span', x)));
  $('#qa').replaceChildren(...t.qa.map(([a, b], i) => { const d = el('details'); if (i === 0) d.open = true; d.append(el('summary', a), el('p', b)); return d; }));
  $('#ports').replaceChildren(...t.crew.map(([a, b]) => { const d = el('div', null, 'port'), w = el('div', null, 'win'); w.append(el('span', t.ph)); if (portImg) w.style.backgroundImage = `url(${portImg})`; d.append(w, el('h3', a), el('p', b)); return d; }));
  $('#rows').replaceChildren(...t.rows.map(([a, b, c]) => { const d = el('div', null, 'row'); d.append(el('h3', a), el('p', b), el('b', c)); return d; }));
  $('#fAge').replaceChildren(...t.ages.map((x, i) => { const o = el('option', x[0]); o.value = i; return o; }));
  $('#addr').textContent = ADDR || t.noAddr; $('#map').href = 'https://2gis.kz/' + (AST ? 'astana' : 'almaty') + '/search/' + encodeURIComponent(NAME + ' бассейн');
  const w = wlink(message()); for (const a of [$('#fwa'), $('#fab')]) { if (w) a.href = w; else a.removeAttribute('href'); a.style.display = w ? '' : 'none'; }
  pickAge(age); picks(); more.paint(lang);
}
function picks() {
  const t = L(), mk = (n, on, f) => { const b = n; b.type = 'button'; b.setAttribute('aria-pressed', on); b.onclick = f; return b; };
  $('#days').replaceChildren(...days.map((d, i) => { const b = el('button'); b.append(el('small', t.wd[d.getDay()]), String(d.getDate())); return mk(b, i === day, () => { day = i; picks(); }); }));
  $('#times').replaceChildren(...t.times.map((x, i) => mk(el('button', x), i === time, () => { time = i; picks(); })));
  $('#msg').textContent = message(); const w = wlink(message()); if (w) { $('#fwa').href = w; $('#fab').href = w; }
}
const more = initMore({ name: NAME, addr: ADDR, rate: RATE && CNT >= 5 && parseFloat(RATE.replace(',', '.')) >= 4.5 ? RATE : '', cnt: CNT, clean, link: wlink, noWa: () => L().noWa, gis: 'https://2gis.kz/' + (AST ? 'astana' : 'almaty') + '/search/' + encodeURIComponent(NAME + ' бассейн') });
let level = 90, target = 90;
function pickAge(i) {
  age = i; const t = L(), a = t.ages[i]; $('#ageIn').value = i; $('#ageIn').setAttribute('aria-label', t.ageH); $('#ageIn').setAttribute('aria-valuetext', a[0]); $('#ageOut').textContent = a[0]; $('#fAge').value = i; target = a[7];
  const dl = el('dl'); [a[3], a[4], a[5], a[6]].forEach((v, k) => dl.append(el('dt', t.dl[k]), el('dd', v)));
  const go = el('a', t.pick, 'btn'); go.href = '#book'; $('#prog').replaceChildren(el('h3', a[1]), el('p', a[2]), dl, go); $('#msg').textContent = message();
}
$('#ageIn').addEventListener('input', e => pickAge(+e.target.value));
$('#fAge').addEventListener('change', e => { pickAge(+e.target.value); picks(); });
$('#fName').addEventListener('input', () => { $('#msg').textContent = message(); });
$('#form').addEventListener('submit', e => { e.preventDefault(); const w = wlink(message()); if (w) window.open(w, '_blank', 'noopener'); else { const b = $('#form .btn'); b.textContent = L().noWa; setTimeout(() => b.textContent = L().send, 2600); } });
$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem('malysh-lang', lang); } catch (e) {} paint(); });

/* ---------- погружение ---------- */
let portImg = '';
const lerp = (a, b, t) => a + (b - a) * t, sm = t => t * t * (3 - 2 * t), cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const dive = $('#dive'), stage = $('.stage'), cv = $('#water'), caps = $$('.cap');
let W = null, prog = 0, vis = true;
function keys() {
  const wide = innerWidth / innerHeight > 1;
  return wide ? [
    [0, [-.10, 1.62, 1.60], [-0.62, 0, 0.16], 0.52, 0], [.16, [-.10, 1.56, 1.54], [-0.60, 0, 0.16], 0.52, 0], [.42, [-.12, 1.02, .82], [-.22, 0, .24], 0.55, 0],
    [.60, [.1, .30, 1.34], [.0, -.05, .1], .62, 0], [.68, [.12, -.16, 1.36], [0, -.16, 0], .68, 0], [.80, [.18, -.62, 1.3], [-.06, -.06, .05], .72, 0], [.90, [.12, -.56, 1.1], [-.04, .1, .2], .72, 0], [1, [.06, -.3, .7], [0, .6, .34], .72, 1]]
    : [
    [0, [0.05, 2.3, .55], [0.05, 0, -.25], 0.60, 0], [.16, [0.05, 2.25, .55], [0.05, 0, -.23], 0.60, 0], [.42, [0.05, 1.45, .74], [.05, 0, .06], 0.60, 0],
    [.60, [.1, .36, 1.40], [.04, -.02, .0], .74, 0], [.68, [.12, -.16, 1.42], [.02, -.12, 0], .80, 0], [.80, [.16, -.66, 1.38], [.0, .02, .05], .86, 0], [.90, [.12, -.6, 1.14], [.02, .14, .2], .86, 0], [1, [.06, -.3, .7], [.04, .6, .34], .86, 1]];
}
let K = keys();
function pose(p) {
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], t = sm(cl((p - a[0]) / (b[0] - a[0])));
  W.cam.eye = a[1].map((v, k) => lerp(v, b[1][k], t)); W.cam.look = a[2].map((v, k) => lerp(v, b[2][k], t)); W.cam.fov = lerp(a[3], b[3], t); W.cam.fade = lerp(a[4], b[4], cl((p - .9) / .09));
}
const band = [[-1, 0, .14, .22], [.27, .34, .48, .56], [.70, .76, .87, .93]];
function captions(p) {
  caps.forEach((c, i) => { const [a, b, d, e] = band[i]; const o = calm ? (i ? 0 : 1) : cl((p - a) / (b - a)) * cl((e - p) / (e - d)); c.style.opacity = o; c.style.transform = `translateY(${(1 - o) * (p < b ? 26 : -26)}px)`; c.classList.toggle('off', o < .5); });
  $('.veil').style.opacity = calm ? 1 : Math.max(.12, ...caps.map(c => +c.style.opacity));
  const g = cl((p - .60) / .22) * 1.2 * (p < .9 ? 1 : 1 - cl((p - .9) / .1)); $('#gv').textContent = g.toFixed(1).replace('.', ',') + ' ' + L().m; const y = g / 1.2 * 100; $('#gv').style.top = $('#gi').style.top = y + '%';
  $('.gauge').style.opacity = calm ? 0 : cl((p - .2) / .1) * cl((.97 - p) / .05); $('#tip').style.opacity = p < .1 ? 1 : 0;
}
function scroll() {
  const r = dive.getBoundingClientRect(); prog = calm ? 0 : cl(-r.top / Math.max(1, r.height - innerHeight)); vis = r.bottom > 0;
  $('#nav').classList.toggle('s', r.bottom < 70 || (!calm && prog > .9)); { const b = $('#book').getBoundingClientRect(); $('#fab').classList.toggle('on', r.bottom < innerHeight * .5 && b.top > innerHeight * .6); } captions(prog);
}
addEventListener('scroll', scroll, { passive: true });
let lw = 0; addEventListener('resize', () => { K = keys(); if (W && (innerWidth !== lw)) W.resize(); lw = innerWidth; tankSize(); scroll(); });

/* касания */
let last = null;
const at = e => { const r = cv.getBoundingClientRect(); return W && W.pick((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); };
stage.addEventListener('pointerdown', e => { if (e.target.closest('a')) return; const p = at(e); $('#tip').classList.add('gone'); if (p) { W.drop(p[0], p[1], .11, -.055); W.push(p[0], p[1], .55); } });
stage.addEventListener('pointermove', e => { const p = at(e); if (!p) return; if (last) { const d = Math.hypot(p[0] - last[0], p[1] - last[1]); if (d > .03) { W.drop(p[0], p[1], .075, -Math.min(.022, d * .16)); W.push(p[0], p[1], .07); last = p; } } else last = p; }, { passive: true });

/* уровень воды по возрасту */
const tk = $('#tank'), tx = tk.getContext('2d'); let tw = 0, th = 0, tvis = false;
function tankSize() { const d = Math.min(devicePixelRatio || 1, 2); tw = tk.clientWidth; th = tk.clientHeight; tk.width = tw * d; tk.height = th * d; tx.setTransform(d, 0, 0, d, 0, 0); }
$('#ruler').replaceChildren(...[30, 60, 90, 120].map(v => { const s = el('span', v); s.style.bottom = v / 150 * 100 + '%'; s.dataset.v = v; return s; }));
new IntersectionObserver(e => tvis = e[0].isIntersecting).observe(tk);
function drawTank(t, dt) {
  level += (target - level) * (1 - Math.exp(-dt * 3.2)); const amp = 3.2 + Math.min(12, Math.abs(target - level) * .7), Y = x => th - level / 150 * th + Math.sin(x * .017 + t * 1.5) * amp + Math.sin(x * .041 - t * 2.1) * amp * .4;
  tx.clearRect(0, 0, tw, th);
  for (const [o, c] of [[0.9, 'rgba(127,214,216,.75)'], [0, null]]) {
    tx.beginPath(); tx.moveTo(0, th); for (let x = 0; x <= tw + 8; x += 8) tx.lineTo(x, Y(x + o * 90) - o * 9); tx.lineTo(tw, th); tx.closePath();
    if (c) tx.fillStyle = c; else { const g = tx.createLinearGradient(0, th * .15, 0, th); g.addColorStop(0, '#37b3bd'); g.addColorStop(1, '#0b7285'); tx.fillStyle = g; } tx.fill();
  }
  /* круг на волне */
  const bx = tw * .54 + Math.sin(t * .5) * 10, by = Y(bx) - 2, an = Math.atan2(Y(bx + 30) - Y(bx - 30), 60), R = Math.min(tw, th) * .17;
  tx.save(); tx.translate(bx, by); tx.rotate(an + Math.sin(t) * .03);
  const h = R * .3; const rr = (x, w) => { tx.beginPath(); tx.roundRect(x, -h, w, h * 2, h); }; rr(-R, R * 2); tx.save(); tx.clip(); tx.fillStyle = '#f2452b'; tx.fillRect(-R, -h, R * 2, h * 2); tx.fillStyle = '#fff'; tx.fillRect(-R * .62, -h, R * .3, h * 2); tx.fillRect(R * .32, -h, R * .3, h * 2);
  const s = tx.createLinearGradient(0, -h, 0, h); s.addColorStop(0, 'rgba(255,255,255,.35)'); s.addColorStop(.45, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(5,50,59,.42)'); tx.fillStyle = s; tx.fillRect(-R, -h, R * 2, h * 2); tx.restore(); tx.restore();
  /* вода поверх нижней части круга */
  tx.globalAlpha = .55; tx.beginPath(); tx.moveTo(0, th); for (let x = 0; x <= tw + 8; x += 8) tx.lineTo(x, Y(x) + 5); tx.lineTo(tw, th); tx.closePath(); tx.fillStyle = '#1c94a2'; tx.fill(); tx.globalAlpha = 1;
  for (const s of $('#ruler').children) s.style.color = +s.dataset.v < level + 4 ? '#fff' : ''; const lv = $('#lvl'); lv.style.bottom = level / 150 * 100 + '%'; lv.textContent = `${L().lvl}: ${Math.round(level)} ${L().cm}`;
}

/* запуск */
let pt = 0, slow = 0, fr = 0, drip = 1.5;
function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(.05, (now - pt) / 1000 || .016); pt = now; const t = now / 1000;
  if (tvis && tw) drawTank(calm ? 0 : t, dt);
  if (!W || !vis || document.hidden) return;
  if (!(calm && fr > 3)) { if (!calm) { drip -= dt; if (drip < 0) { drip = 2.6 + Math.random() * 2.4; W.drop((Math.random() * 1.6 - .8), (Math.random() * 2.4 - 1.4), .05, -.012); } } pose(prog); W.step(dt); W.render(); }
  fr++; if (fr > 8 && W.scale > .45) { slow = slow * .9 + (dt > .024 ? .1 : 0); if (slow > .5) { slow = 0; fr = 0; W.resize(Math.max(.45, W.scale * .78)); } }
}
paint(); tankSize(); scroll();
(async () => {
  try { await Promise.race([document.fonts.load('700 100px Geologica', NAME.toUpperCase() + 'A'), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  try { W = createWater(cv, NAME); } catch (e) { console.warn(e); }
  if (W) {
    W.resize(1);
    for (let i = 0; i < 60; i++) { if (i === 10) W.drop(-.5, -.6, .1, .04); if (i === 34) W.drop(.55, -.1, .08, .03); W.step(1 / 60); }
    /* кадр воды для окошек тренеров */
    const w = cv.width, h = cv.height; cv.width = cv.height = 420; Object.assign(W.cam, { eye: [-.35, .75, -.75], look: [-.35, 0, -.86], fov: .5, fade: 0 }); W.render(); portImg = cv.toDataURL('image/jpeg', .82); cv.width = w; cv.height = h; more.setWater(portImg); paint();
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); W = null; });
  } else { cv.style.display = 'none'; stage.classList.add('nogl'); const r = el('i', null, 'buoy big-b'); stage.insertBefore(r, stage.children[1]); }
  window.__w = W; window.__ready = true; requestAnimationFrame(tick);
})();
