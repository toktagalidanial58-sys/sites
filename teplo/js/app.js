import { createScene } from './engine.js?v=1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sm = t => (t = cl(t), t * t * (3 - 2 * t)), st = (a, b, x) => sm((x - a) / (b - a));
const q = new URLSearchParams(location.search), clean = (v, n) => String(v || '').replace(/[<>"'`*_~\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
// город из ссылки: ?g=astana
const AST = q.get('g') === 'astana';
const toAst = s => s.replace(/Алматыдағы/g, 'Астанадағы').replace(/Алматыда/g, 'Астанада').replace(/в Алматы/g, 'в Астане').replace(/Алматы/g, 'Астана');
const swapCity = o => { for (const k in o) { if (typeof o[k] === 'string') o[k] = toAst(o[k]); else if (o[k] && typeof o[k] === 'object') swapCity(o[k]); } };
const NAME = clean(q.get('n'), 26) || 'Жылу Үй', WA = /^7\d{10}$/.test(q.get('wa') || '') ? q.get('wa') : '', RATE = /^[1-5]([.,]\d)?$/.test(q.get('r') || '') ? q.get('r').replace('.', ',') : '', CNT = /^\d{1,5}$/.test(q.get('c') || '') ? +q.get('c') : 0, ADDR = clean(q.get('a'), 70);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, GIS = 'https://2gis.kz/' + (AST ? 'astana' : 'almaty') + '/search/' + encodeURIComponent(NAME);
const T = {
  ru: {
    nTry: 'Попробовать', nCalc: 'Цена', nWhere: 'Адрес', nBook: 'Вызвать замерщика', title: 'утепление домов и фасадов в Алматы',
    h1: 'Хватит греть улицу', sub: 'Утепляем дома в Алматы: стены, крышу, мансарду и фасад.', call: 'Вызвать замерщика', rate: (r, c) => `${r} из 5 в 2ГИС, оценок: ${c}`,
    c1h: 'За это тепло вы уже заплатили', c1p: 'Так дом видит тепловизор. Чем ярче место, тем быстрее через него уходит тепло.', c2h: 'Надеваем на дом шубу', c2p: 'Утеплитель ложится на стены и под крышу без щелей. Сверху новый фасад.',
    c3h: 'Теперь светятся только окна', c3p: 'Та же зима и тот же котёл. Тепло остаётся внутри.', c4h: 'И дом стал красивее', c4p: 'Снег на крыше лежит ровно: снизу его больше ничто не топит.', toCalc: 'Посчитать мой дом',
    hot: 'тепло', cold: 'холод', tip: 'Листайте вниз', tags: ['Крыша без утепления', 'Голая стена', 'Стена', 'Утеплитель', 'Новый фасад'],
    tryH: 'Утеплите дом пальцем', tryP: 'Проведите по стенам и крыше. Где легла пена, там дом перестаёт светиться.', lossL: 'Тепла уходит через стены и крышу', fill: 'Утеплить весь дом', turn: 'Повернуть', again: 'Заново',
    m0: 'Начните с крыши: тёплый воздух поднимается вверх.', m1: 'Уже теплее. Не забудьте боковую стену.', m2: 'Почти готово, осталось закрыть края.', m3: 'Дом укрыт. Так он будет выглядеть в тепловизоре после работ.',
    wallH: 'Почему в углу появляется плесень', wallP: 'Стена изнутри остывает, и на ней оседает влага из воздуха. Подвигайте ползунки и посмотрите, что происходит у вас.', frost: 'На улице', thick: 'Утеплитель', mm: 'мм', wt: ['Кирпич', 'Бетон', 'Газоблок'], inn: 'дома', out: 'улица',
    vT: t => `Стена изнутри ${t} °C`, vBad: 'На такой стене выступает вода. Дальше обои отходят и появляется чёрная плесень.', vMid: 'Пока сухо, но от стены тянет холодом, и котёл работает чаще.', vOk: 'Стена тёплая и сухая. Можно ставить кровать вплотную.', wallN: 'Расчёт для +20 °C дома и влажности 50%.',
    lookH: 'Выберите новый фасад', lookP: 'Утепление и отделку делаем сразу, одной бригадой.', fins: ['Штукатурка и дерево', 'Клинкерный кирпич', 'Природный камень', 'Тёмные панели'],
    calcH: 'Сколько это стоит', calcP: 'Прикиньте сами. Точную цену скажем после замера.', ct: ['Крыша', 'Стены снаружи', 'Фасад с отделкой', 'Ангар или склад'], area: 'Площадь', m2: 'м²', total: 'Примерно', per: p => `${p} ₸ за м² с материалом и работой`, sendCalc: 'Отправить расчёт в WhatsApp', calcN: 'Цены стоят для примера.', mCalc: (o, a, t, s) => `Здравствуйте! Посчитал на вашем сайте.\n\nЧто утеплить: ${o}\nПлощадь: ${a} м²\nУтеплитель: ${t} мм\nПолучилось примерно ${s}\n\nКогда можете приехать на замер?`,
    stepH: 'Как мы работаем', steps: [['Приезжаем', 'Смотрим дом, меряем, показываем, где уходит тепло.'], ['Считаем', 'Цена, срок и материал записаны в договоре.'], ['Утепляем', 'Укрываем окна и двор, работаем слой за слоем.'], ['Проверяем', 'Проходим дом вместе с вами и убираем за собой.']],
    qaH: 'Что обычно спрашивают', qa: [['Можно ли утеплять зимой?', 'Крышу и мансарду изнутри можно. Стены снаружи зависят от погоды и материала, это скажем после осмотра.'], ['Утеплитель не горит?', 'У каждого материала есть класс горючести. До начала работ покажем документы и посоветуем, что подойдёт именно вашему дому.'], ['Нужно ли съезжать на время работ?', 'Снаружи работаем, пока вы живёте как обычно. Если утепляем изнутри, заранее скажем, какую комнату освободить и на сколько.'], ['А если потом что-то отойдёт?', 'Гарантия прописана в договоре. Напишите в WhatsApp, приедем и исправим.']],
    revH: 'У кого уже тепло', revA: 'Читать отзывы в 2ГИС', revTag: 'Пример отзыва', cnt: c => `оценок в 2ГИС: ${c}`, win: i => `Отзыв ${i}`, rev: ['Раньше в углу спальни зимой был лёд. Вторую зиму там сухо.', 'Котёл включается реже, а дети бегают дома босиком.', 'Приехали с тепловизором и показали, где дует. Сразу стало понятно, за что платим.', 'Крышу сделали за день и мусор увезли сами.', 'Заодно обновили фасад. Соседи уже спрашивают, кто делал.'],
    whereH: 'Мы здесь', whereP: 'Приезжайте посмотреть материалы вживую или позовите нас к себе.', wl: ['Адрес', 'Часы работы', 'Выезд на замер'], noAddr: 'Здесь будет ваш адрес', hours: 'Пн–Сб, 9:00–18:00', zone: 'Алматы и пригород', go: 'Маршрут в 2ГИС',
    bookH: 'Позовите нас на замер', bookP: 'Ответьте на пару вопросов. Заявка сразу придёт нам в WhatsApp.', msgT: 'Так выглядит ваше сообщение', fWhat: 'Что утепляем', fWhen: 'Когда удобно', when: ['Сегодня', 'Завтра', 'На выходных', 'Просто узнать цену'], fPlace: 'Район или посёлок', fName: 'Ваше имя', send: 'Отправить в WhatsApp', consent: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.', msg: (o, w, p, n) => `Здравствуйте! Нужно утепление.\n\nЧто: ${o}\nКогда: ${w}${p ? `\nГде: ${p}` : ''}${n ? `\nМеня зовут ${n}` : ''}`,
    noWa: 'Номер ещё не подключён', demo: 'Это черновик сайта. Цены, часы работы, карта и отзывы стоят для примера, на готовом сайте будут данные вашей компании и фото ваших объектов.', addr0: 'Алматы'
  },
  kz: {
    nTry: 'Байқап көру', nCalc: 'Бағасы', nWhere: 'Мекенжай', nBook: 'Өлшеуші шақыру', title: 'Алматыда үй мен қасбетті жылыту',
    h1: 'Көшені жылыта бермеңіз', sub: 'Алматыда үй жылытамыз: қабырға, шатыр, мансарда және қасбет.', call: 'Өлшеуші шақыру', rate: (r, c) => `2GIS-те 5-тен ${r}, баға саны: ${c}`,
    c1h: 'Бұл жылудың ақшасын төлеп қойдыңыз', c1p: 'Тепловизор үйді осылай көреді. Жер неғұрлым жарық болса, жылу содан соғұрлым тез шығады.', c2h: 'Үйге тон кигіземіз', c2p: 'Жылытқыш қабырға мен шатыр астына саңылаусыз жатады. Үстінен жаңа қасбет.',
    c3h: 'Енді тек терезелер жарқырайды', c3p: 'Сол қыс, сол қазандық. Жылу үйде қалады.', c4h: 'Үй де әдемі болды', c4p: 'Шатырдағы қар тегіс жатыр: оны астынан ештеңе ерітпейді.', toCalc: 'Үйімді есептеу',
    hot: 'жылы', cold: 'суық', tip: 'Төмен қарай жылжытыңыз', tags: ['Жылытылмаған шатыр', 'Жалаңаш қабырға', 'Қабырға', 'Жылытқыш', 'Жаңа қасбет'],
    tryH: 'Үйді саусақпен жылытыңыз', tryP: 'Қабырға мен шатырды сипаңыз. Көбік жатқан жер жарқырамайды.', lossL: 'Қабырға мен шатырдан шығатын жылу', fill: 'Бүкіл үйді жылыту', turn: 'Бұру', again: 'Қайтадан',
    m0: 'Шатырдан бастаңыз: жылы ауа жоғары көтеріледі.', m1: 'Жылына бастады. Бүйір қабырғаны ұмытпаңыз.', m2: 'Дайын болуға жақын, шеттері қалды.', m3: 'Үй жабылды. Жұмыстан кейін тепловизорда осылай көрінеді.',
    wallH: 'Бұрышта зең неге пайда болады', wallP: 'Қабырғаның іші суып, ауадағы ылғал соған қонады. Жүгірткіні жылжытып, өз үйіңізде не болып жатқанын көріңіз.', frost: 'Далада', thick: 'Жылытқыш', mm: 'мм', wt: ['Кірпіш', 'Бетон', 'Газоблок'], inn: 'үй іші', out: 'дала',
    vT: t => `Қабырғаның іші ${t} °C`, vBad: 'Мұндай қабырғаға су шығады. Кейін тұсқағаз ажырап, қара зең пайда болады.', vMid: 'Әзірге құрғақ, бірақ қабырғадан суық соғады, қазандық жиі қосылады.', vOk: 'Қабырға жылы әрі құрғақ. Төсекті тақап қоюға болады.', wallN: 'Есеп үй іші +20 °C, ылғалдылық 50% үшін.',
    lookH: 'Жаңа қасбетті таңдаңыз', lookP: 'Жылыту мен әрлеуді бір бригада бірден жасайды.', fins: ['Сылақ және ағаш', 'Клинкер кірпіш', 'Табиғи тас', 'Қара панельдер'],
    calcH: 'Қанша тұрады', calcP: 'Өзіңіз шамалап көріңіз. Нақты бағаны өлшегеннен кейін айтамыз.', ct: ['Шатыр', 'Сыртқы қабырға', 'Әрленген қасбет', 'Ангар не қойма'], area: 'Ауданы', m2: 'м²', total: 'Шамамен', per: p => `м² үшін ${p} ₸, материал мен жұмысты қосқанда`, sendCalc: 'Есепті WhatsApp-қа жіберу', calcN: 'Бағалар мысал үшін берілген.', mCalc: (o, a, t, s) => `Сәлеметсіз бе! Сайтыңызда есептеп көрдім.\n\nНені жылыту керек: ${o}\nАуданы: ${a} м²\nЖылытқыш: ${t} мм\nШамамен ${s} шықты\n\nӨлшеуге қашан келе аласыз?`,
    stepH: 'Қалай жұмыс істейміз', steps: [['Келеміз', 'Үйді көріп, өлшеп, жылу қайдан шығатынын көрсетеміз.'], ['Есептейміз', 'Баға, мерзім мен материал шартта жазылады.'], ['Жылытамыз', 'Терезе мен ауланы жауып, қабаттап жұмыс істейміз.'], ['Тексереміз', 'Үйді сізбен бірге қарап шығып, орнымызды жинаймыз.']],
    qaH: 'Жиі қойылатын сұрақтар', qa: [['Қыста жылытуға бола ма?', 'Шатыр мен мансарданы ішінен болады. Сыртқы қабырға ауа райы мен материалға байланысты, көргеннен кейін айтамыз.'], ['Жылытқыш жанбай ма?', 'Әр материалдың жанғыштық класы бар. Жұмыс алдында құжаттарын көрсетіп, үйіңізге не жарайтынын айтамыз.'], ['Жұмыс кезінде көшу керек пе?', 'Сыртта жұмыс істегенде үйде тұра бересіз. Ішінен жылытсақ, қай бөлмені қанша уақытқа босату керегін алдын ала айтамыз.'], ['Кейін бір жері ажыраса ше?', 'Кепілдік шартта жазылған. WhatsApp-қа жазыңыз, келіп түзетеміз.']],
    revH: 'Кімдер жылынып алды', revA: '2GIS-тегі пікірлерді оқу', revTag: 'Пікір үлгісі', cnt: c => `2GIS-тегі баға саны: ${c}`, win: i => `${i}-пікір`, rev: ['Бұрын қыста жатын бөлменің бұрышы мұз болатын. Екінші қыс құрғақ.', 'Қазандық сирек қосылады, балалар үйде жалаңаяқ жүреді.', 'Тепловизормен келіп, қай жерден соғатынын көрсетті. Не үшін төлейтініміз бірден түсінікті болды.', 'Шатырды бір күнде бітіріп, қоқысты өздері алып кетті.', 'Қасбетті де жаңарттық. Көршілер кім жасағанын сұрап жүр.'],
    whereH: 'Біз осындамыз', whereP: 'Материалдарды көруге келіңіз немесе бізді өзіңізге шақырыңыз.', wl: ['Мекенжай', 'Жұмыс уақыты', 'Өлшеуге шығу'], noAddr: 'Мұнда сіздің мекенжайыңыз болады', hours: 'Дс–Сб, 9:00–18:00', zone: 'Алматы және маңы', go: '2GIS-тегі бағыт',
    bookH: 'Бізді өлшеуге шақырыңыз', bookP: 'Бірнеше сұраққа жауап беріңіз. Өтінім бірден WhatsApp-қа келеді.', msgT: 'Хабарламаңыз осылай көрінеді', fWhat: 'Нені жылытамыз', fWhen: 'Қашан ыңғайлы', when: ['Бүгін', 'Ертең', 'Демалыста', 'Бағасын білу'], fPlace: 'Аудан не ауыл', fName: 'Атыңыз', send: 'WhatsApp-қа жіберу', consent: 'Батырманы басу арқылы сіз жеке деректеріңізді өңдеуге келісесіз.', msg: (o, w, p, n) => `Сәлеметсіз бе! Үй жылыту керек.\n\nНе: ${o}\nҚашан: ${w}${p ? `\nҚайда: ${p}` : ''}${n ? `\nМенің атым ${n}` : ''}`,
    noWa: 'Нөмір әлі қосылмаған', demo: 'Бұл сайттың үлгісі. Бағалар, жұмыс уақыты, карта мен пікірлер мысал үшін, дайын сайтта компанияңыздың деректері мен нысандарыңыздың фотосы болады.', addr0: 'Алматы'
  }
};
if (AST) swapCity(T);
let L = q.get('l') === 'kz' ? 'kz' : 'ru'; try { if (!q.get('l')) L = localStorage.getItem('teplo-l') === 'kz' ? 'kz' : 'ru'; } catch (e) { }
let t = T[L];
const link = m => WA ? `https://wa.me/${WA}?text=${encodeURIComponent(m)}` : '';
const send = (m, b) => { const w = link(m); if (w) return window.open(w, '_blank', 'noopener'); const o = b.textContent; b.textContent = t.noWa; setTimeout(() => b.textContent = o, 2400); };

/* ---- сцены ---- */
const phone = matchMedia('(pointer:coarse)').matches, BUD = phone ? 8e5 : 1.8e6, cA = $('#A'), cB = document.createElement('canvas'); cB.setAttribute('aria-hidden', 'true'); $('#hostTry').append(cB);
let A = null, B = null; try { A = createScene(cA, { budget: BUD, parts: phone ? 420 : 760 }); } catch (e) { console.error(e); } if (!A) document.documentElement.classList.add('nogl');
const orb = (az, e, d, at) => [at[0] + Math.sin(az) * Math.cos(e) * d, at[1] + Math.sin(e) * d, at[2] + Math.cos(az) * Math.cos(e) * d];
const view = (c, k, pan = 0) => { const tall = c.clientWidth / c.clientHeight < .95, nar = cl(1.0 / (c.clientWidth / c.clientHeight * 1.75), .0, 1.5); const at = [k.x, k.y, 0], d = tall ? k.d * 1.15 * Math.max(1, nar * .78) : k.d * Math.max(1, nar * 1.05); return { eye: orb(k.az + pan, k.el, d, at), at, fov: tall ? .95 : .62, sx: tall ? 0 : k.sx ?? .29, sy: tall ? k.ty ?? -.31 : k.sy ?? 0 }; };
/* ключи камеры: p, азимут, наклон, дистанция, цель x,y */
const K = [[0, -.44, .035, 24, 1.6, 4.4], [.14, -.56, .09, 25, 1.6, 3.9], [.36, -.72, .17, 25, 1.4, 3.8], [.50, -.52, .16, 33, 1.4, 4.5], [.66, -.34, .15, 33, 1.4, 4.5], [.76, -.50, .12, 26, 1.5, 3.8], [.88, -.66, .09, 25, 1.6, 3.8], [1, -.40, .045, 23, 1.6, 4.1]];
const key = p => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], f = sm((p - a[0]) / (b[0] - a[0])); const v = j => lerp(a[j], b[j], f); return { az: v(1), el: v(2), d: v(3), x: v(4), y: v(5) }; };
const caps = $$('.cap'), CR = [[-1, .11], [.20, .37], [.46, .665], [.755, .865], [.925, 2]], story = $('#story'), tagsA = $('#tagsA'), scaleE = $('#scale'), tip = $('#tip'); let P = 0, px = 0, pxs = 0; const tagE = [];
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') px = e.clientX / innerWidth - .5; }, { passive: true });
function storyDraw(time, dt) {
  const r = story.getBoundingClientRect(), goal = cl(-r.top / Math.max(1, r.height - innerHeight)); P += (goal - P) * (calm ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(goal - P) < 1e-4) P = goal; pxs += (px - pxs) * (1 - Math.exp(-dt * 3)); const p = P;
  const s = view(cA, key(p), pxs * .16 + (calm ? 0 : Math.sin(time * .25) * .025)); s.T = calm ? 3 : time;
  s.scan = p < .42 ? [-.1 + 1.3 * st(.37, .43, p), -.1 + 1.3 * st(.13, .22, p)] : [-.1 + 1.3 * st(.865, .92, p), -.1 + 1.3 * st(.71, .765, p)]; if (p > .435 && p < .70) s.scan = [2, 2];
  s.heat = p < .45 ? 1 : 0; const o = st(.44, .54, p), c = st(.60, .70, p), op = o * (1 - c);
  s.g1 = st(.45, .52, p); s.g2 = st(.48, .55, p); s.g4 = st(.47, .53, p); s.d3 = 3.1 * op; s.d4 = 1.5 * op + (1 - o) * 0; s.d1 = 1.5 * (1 - c); s.d2 = 3.3 * (1 - c); if (c > .995) { s.g1 = s.g4 = 0; s.g2 = 1; } s.ins = st(.56, .70, p); s.day = st(.885, .985, p);
  A.size(); A.draw(s);
  caps.forEach((e, i) => { const [a, b] = CR[i], f = .028, v = Math.min(a < 0 ? 1 : cl((p - a) / f), b > 1 ? 1 : cl((b - p) / f)), tall = innerWidth <= 860; const y = (1 - v) * (p < (a + b) / 2 ? 34 : -34); e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden'; e.style.transform = tall ? `translateY(${y}px)` : `translateY(calc(-50% + ${y}px))`; });
  const th = Math.min(st(.21, .24, p), 1 - st(.36, .39, p)), ex = Math.min(st(.54, .57, p), 1 - st(.60, .63, p)); const D = [[[-1.2, 7.0, 1.2], th], [[-4, 2.75, .2], th], [[-4, 4.4, 1.6], ex], [[-2.6, 5.2, 3 + s.d1 + .16], ex], [[2.2, 4.95, 3.23 + s.d2], ex]];
  D.forEach(([w, v], i) => { const e = tagE[i]; if (!e) return; const k = A.project(w); e.style.opacity = v; if (v > .01) { const x = cl(k[0], 14, cA.clientWidth - 14); e.classList.toggle('rt', x > cA.clientWidth * .62); e.style.transform = `translate(${x}px,${k[1]}px)`; } });
  scaleE.style.opacity = Math.max(th, Math.min(st(.76, .78, p), 1 - st(.87, .89, p))); tip.style.opacity = p < .02 ? .9 : 0;
}
/* ---- вторая сцена: пена, фасад, город ---- */
const hosts = [$('#hostTry'), $('#hostLook'), $('#hostWhere')], pin = $('#pin'); let cur = -1, yaw = 0, yawG = 0, touched = false, auto = 0, fillY = null, cov = 0, covT = 0, shown = 1, painting = false, drag = null;
let fa = 0, fb = 0, ft = 99, fo = [0, 0, 0], cy = 0, cyG = 0, rise = 0, route = 0;
const say = () => { $('#tryMsg').textContent = cov > .93 ? t.m3 : cov > .6 ? t.m2 : cov > .12 ? t.m1 : t.m0; };
function hostDraw(time, dt) {
  let best = -1, bv = 40; hosts.forEach((h, i) => { const r = h.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); if (v > bv) { bv = v; best = i; } }); if (best < 0) return;
  if (!B) { try { B = createScene(cB, { budget: BUD, parts: phone ? 300 : 500 }); } catch (e) { } if (!B) { B = { dead: 1 }; } } if (B.dead) return;
  if (best !== cur) { cur = best; hosts[cur].append(cB); } B.size(); const tt = calm ? 3 : time;
  if (cur === 0) {
    yaw += (yawG - yaw) * (1 - Math.exp(-dt * 4)); const s = view(cB, { az: -.62 + yaw, el: .22, d: 25, x: 1.9, y: 3.3, sx: .28, ty: -.06, sy: -.02 }, calm || touched ? 0 : Math.sin(time * .3) * .05);
    const top = hosts[0].getBoundingClientRect().top; if (!touched && !calm && top < innerHeight * .35 && auto < 1) { auto = Math.min(1, auto + dt / 2.6); const u = auto; B.paint([lerp(-3.2, 2.4, u), 6.3 + Math.sin(u * 9) * .7, 1.75 - Math.sin(u * 9) * .7], .95); }
    if (fillY != null) { fillY += dt * 4.6; B.level(fillY); if (fillY > 10.5) fillY = null; }
    covT -= dt; if (covT < 0) { covT = .12; const c = B.covered(), was = cov; cov = c; if (c !== was) say(); }
    const lo = lerp(1, .22, cl(cov * 1.03)); shown += (lo - shown) * (1 - Math.exp(-dt * 7)); $('#lossN').textContent = Math.round(shown * 100); $('#lossB').style.transform = `scaleX(${shown})`;
    Object.assign(s, { T: tt, scan: [-1, 3], mask: true, heat: cl(1 - cov * 1.15), mel: cov > .6 ? 0 : 1 }); B.draw(s);
  } else if (cur === 1) {
    if (ft < 18) ft += dt * 7; const s = view(cB, { az: -.52, el: .05, d: 24, x: 1.7, y: 4.0, sx: .33, ty: -.14, sy: -.03 }, calm ? 0 : Math.sin(time * .22) * .16 + pxs * .2); pxs += (px - pxs) * (1 - Math.exp(-dt * 3));
    Object.assign(s, { T: tt, g2: 1, ins: 1, day: 1, mel: 0, fs: [fa, fb, ft], fo }); B.draw(s);
  } else {
    if (hosts[2].getBoundingClientRect().top < innerHeight * .5) { rise = calm ? 9 : Math.min(9, rise + dt * .75); route = calm ? 1 : cl((rise - 1.3) / 1.6); } cy += (cyG - cy) * (1 - Math.exp(-dt * 6)); const tall = cB.clientWidth < cB.clientHeight * .95, at = tall ? [4.9, 0, -3.6] : [3, 0, -2], d = tall ? 27 : 27;
    B.draw({ city: true, T: tt, rise, route: sm(route), eye: orb(.55 + cy + (calm ? 0 : Math.sin(time * .2) * .10), .72, d, at), at, fov: tall ? .82 : .62, sx: tall ? 0 : .30, sy: tall ? -.06 : -.05 });
    const k = B.project([6, 1.7, -6]); pin.style.transform = `translate(${k[0]}px,${k[1]}px)`; pin.style.opacity = st(.85, 1, route);
  }
}
/* касание: по горизонтали красим, по вертикали страница листается */
const stroke = e => { const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev.filter((_, i) => i % 2 === 0) : [e]).forEach(k => { const p = B.pick(k.clientX, k.clientY); if (p) B.paint(p, 1.2); }); };
cB.addEventListener('pointerdown', e => { if (!B || B.dead) return; if (cur === 0) { painting = touched = true; stroke(e); if (e.pointerType === 'mouse') cB.setPointerCapture(e.pointerId); } else if (cur === 2) drag = { x: e.clientX, y: cyG }; });
cB.addEventListener('pointermove', e => { if (painting && cur === 0) stroke(e); else if (drag) cyG = cl(drag.y - (e.clientX - drag.x) * .005, -1.1, 1.1); });
['pointerup', 'pointercancel', 'pointerleave'].forEach(n => cB.addEventListener(n, () => { painting = false; drag = null; }));
$('#fill').onclick = () => { touched = true; if (fillY == null) fillY = -.5; }; $('#turn').onclick = () => { touched = true; yawG = yawG > .5 ? 0 : yawG + 1.24; }; $('#again').onclick = () => { if (!B || B.dead) return; touched = true; fillY = null; B.clear(); cov = 0; say(); };

/* ---- стена в разрезе ---- */
const R0 = [.38 / .7, .2 / 1.7, .3 / .16], W0 = [.38, .2, .3], LAM = .028; let wt = 0, wT = [0, -20], fluxP = 0; const sn = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random()]), hp = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]);
const wc = $('#wall'), wx = wc.getContext('2d'), iron = v => { const S = [[0, 5, 3, 18], [.18, 31, 10, 92], [.38, 118, 13, 140], [.56, 214, 38, 77], [.72, 250, 120, 23], [.87, 255, 204, 51], [1, 255, 251, 225]]; v = cl(v); let i = 0; while (i < 5 && v > S[i + 1][0]) i++; const f = (v - S[i][0]) / (S[i + 1][0] - S[i][0]); return `rgb(${[1, 2, 3].map(k => Math.round(lerp(S[i][k], S[i + 1][k], f)))})`; };
const calcW = (k, th, to) => { const Ri = .115, Ro = .043, Rw = R0[k], Rs = th / 1000 / LAM, U = 1 / (Ri + Rw + Rs + Ro), dT = 20 - to; return { U, si: 20 - U * dT * Ri, sw: 20 - U * dT * (Ri + Rw), so: to + U * dT * Ro }; };
let wth = 0, wvis = false;
function wallDraw(time, dt) {
  const w = wc.clientWidth, h = wc.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (wc.width !== Math.round(w * d)) { wc.width = Math.round(w * d); wc.height = Math.round(h * d); } wx.setTransform(d, 0, 0, d, 0, 0);
  const to = +$('#iFrost').value; wth += (+$('#iThick').value - wth) * (1 - Math.exp(-dt * 8)); const c = calcW(wt, wth, to), x0 = w * .40, ww = w * (.16 + W0[wt] * .28), xi = x0 + ww, wi = wth / 1000 * w * 1.15, x1 = xi + wi, x = wx, col = v => iron((v + 32) / 58);
  let g = x.createLinearGradient(0, 0, x0, 0); g.addColorStop(0, '#ffe9bd'); g.addColorStop(1, '#ffd58a'); x.fillStyle = g; x.fillRect(0, 0, x0, h); g = x.createLinearGradient(x1, 0, w, 0); g.addColorStop(0, '#152450'); g.addColorStop(1, '#0a1330'); x.fillStyle = g; x.fillRect(x1, 0, w - x1, h);
  g = x.createLinearGradient(x0, 0, xi, 0); g.addColorStop(0, col(c.si)); g.addColorStop(.5, col((c.si + c.sw) / 2)); g.addColorStop(1, col(c.sw)); x.fillStyle = g; x.fillRect(x0, 0, ww, h);
  x.strokeStyle = 'rgba(255,255,255,.26)'; x.lineWidth = 2; const rh = wt === 1 ? h * 2 : wt === 2 ? 74 : 34; for (let y = 0, i = 0; y < h; y += rh, i++) { x.beginPath(); x.moveTo(x0, y); x.lineTo(xi, y); if (wt !== 1) { const u = x0 + ww * (wt === 2 ? .5 : i % 2 ? .33 : .66); if (wt === 0 || 0) { x.moveTo(u, y); x.lineTo(u, y + rh); } } x.stroke(); }
  if (wi > 1) { g = x.createLinearGradient(xi, 0, x1, 0); g.addColorStop(0, col(c.sw)); g.addColorStop(.5, col((c.sw + c.so) / 2)); g.addColorStop(1, col(c.so)); x.fillStyle = g; x.fillRect(xi, 0, wi, h); x.fillStyle = 'rgba(255,240,200,.22)'; for (let i = 0; i < 90; i++) { const a = (i * 73 % 97) / 97, b = (i * 41 % 89) / 89; x.beginPath(); x.arc(xi + a * wi, b * h, 2 + i % 4, 0, 7); if (a * wi > 5 && a * wi < wi - 5) x.fill(); } }
  /* снег и батарея */
  x.fillStyle = '#fff'; sn.forEach(s => { s[1] += dt * (.05 + s[2] * .07); if (s[1] > 1) s[1] = 0; const X = x1 + 5 + s[0] * (w - x1 - 5) + Math.sin(time + s[2] * 9) * 4; x.globalAlpha = .4 + s[2] * .6; if (X > x1 + 3) { x.beginPath(); x.arc(X, s[1] * h, 1 + s[2] * 1.8, 0, 7); x.fill(); } }); x.globalAlpha = 1;
  const bw = Math.min(110, x0 * .55), bx = x0 * .16, by = h * .62; x.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { x.beginPath(); x.roundRect(bx + i * bw / 5, by, bw / 5 - 4, h * .25, 7); x.fill(); }
  /* поток тепла: чем хуже утеплено, тем гуще */
  const fl = cl(c.U * (20 - to) / 95); hp.forEach((s, i) => { s[0] += dt * (.10 + fl * .20); if (s[0] > 1) { s[0] = 0; s[1] = Math.random(); } const n = i / hp.length; let X = lerp(bx + bw, w + 10, s[0]); const past = X > x0; if (past && n > fl * 1.15 + .02) return; const y = h * (.08 + s[1] * .82) + Math.sin(time * 1.6 + s[2] * 20) * 8, a = .8 * Math.min(1, s[0] * 7, (1 - s[0]) * 5); x.strokeStyle = X > x1 ? `rgba(255,150,60,${a * cl(1 - (X - x1) / (w - x1) * 1.1)})` : past ? `rgba(255,255,255,${a})` : `rgba(240,110,20,${a * .8})`; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k <= 5; k++) { const u = X - 22 + k * 4.4; x[k ? 'lineTo' : 'moveTo'](u, y + Math.sin(u * .22 + time * 4) * 3); } x.stroke(); });
  /* вода и плесень */
  if (c.si < 9.3) { const b = cl((9.3 - c.si) / 7, .25, 1); x.fillStyle = 'rgba(16,30,26,.55)'; for (let i = 0; i < 46 * b; i++) { const a = (i * 57 % 61) / 61; x.beginPath(); x.arc(x0 - (i * 13 % 10), h - a * a * h * .5 * b, 2 + i % 5, 0, 7); x.fill(); } x.fillStyle = '#2f86d6'; for (let i = 0; i < 12 * b; i++) { const y = ((i * .173 + time * (.03 + i % 3 * .012)) % 1) * h; x.beginPath(); x.moveTo(x0 - 4, y - 11); x.quadraticCurveTo(x0 + 2, y, x0 - 4, y + 3); x.quadraticCurveTo(x0 - 10, y, x0 - 4, y - 11); x.fill(); } }
  /* линия температуры */
  const Y = v => h * lerp(.88, .13, (v + 30) / 50), pt = [[0, Y(20)], [x0 - 26, Y(20)], [x0, Y(c.si)], [xi, Y(c.sw)], [x1, Y(c.so)], [x1 + 14, Y(to)], [w, Y(to)]]; x.lineJoin = 'round'; for (const [lw, s] of [[9, 'rgba(8,13,32,.75)'], [4, '#fff']]) { x.lineWidth = lw; x.strokeStyle = s; x.beginPath(); pt.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); }
  x.fillStyle = '#fff'; x.strokeStyle = '#080d20'; x.lineWidth = 3; x.beginPath(); x.arc(x0, Y(c.si), 8, 0, 7); x.fill(); x.stroke();
  const f = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + '°'; x.font = '800 26px RC,Onest,sans-serif'; x.fillStyle = '#3a1a00'; x.textAlign = 'left'; x.fillText('+20°', 16, Y(20) + 36); x.font = '500 15px Onest,sans-serif'; x.fillText(t.inn, 16, Y(20) + 56); x.fillStyle = '#fff'; x.textAlign = 'right'; x.font = '800 26px RC,Onest,sans-serif'; const oy = 38; x.fillText(f(to), w - 14, oy); x.font = '500 15px Onest,sans-serif'; x.fillText(t.out, w - 14, oy + 20);
}
const rf = i => i.style.setProperty('--f', (i.value - i.min) / (i.max - i.min) * 100 + '%');
function wallText() { const to = +$('#iFrost').value, th = +$('#iThick').value, c = calcW(wt, th, to), s = Math.round(c.si * 10) / 10; $('#oFrost').textContent = (to < 0 ? '−' : '') + Math.abs(to) + ' °C'; $('#oThick').textContent = th + ' ' + t.mm; const k = c.si < 9.3 ? 'bad' : c.si < 16 ? 'mid' : 'ok'; $('#verd').dataset.s = k; $('#vT').textContent = t.vT((s > 0 ? '+' : s < 0 ? '−' : '') + String(Math.abs(s)).replace('.', ',')); $('#vP').textContent = k === 'bad' ? t.vBad : k === 'mid' ? t.vMid : t.vOk; rf($('#iFrost')); rf($('#iThick')); }
const chips = (box, arr, val, cb) => { box.setAttribute('role', 'radiogroup'); box.replaceChildren(...arr.map((v, i) => { const b = el('button', v); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', i === val()); b.onclick = () => { cb(i); [...box.children].forEach((c, j) => c.setAttribute('aria-checked', j === i)); }; return b; })); };
['iFrost', 'iThick'].forEach(i => $('#' + i).addEventListener('input', wallText));

/* ---- цена ---- */
const PR = [[2500, 45], [4500, 60], [9500, 60], [2200, 40]]; let ct = 0, sumS = 0, sumG = 0, sumR = 0; const money = n => Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, ' ') + ' ₸';
function calcT() { const a = +$('#iArea').value, th = +$('#iCt').value, p = PR[ct][0] + PR[ct][1] * th; sumG = p * a; $('#oArea').textContent = a + ' ' + t.m2; $('#oCt').textContent = th + ' ' + t.mm; $('#per').textContent = t.per(money(p).replace(' ₸', '')); rf($('#iArea')); rf($('#iCt')); if (calm) sumS = sumG; if (!sumR) sumR = requestAnimationFrame(sumA); }
function sumA() { sumS += (sumG - sumS) * .2; if (Math.abs(sumG - sumS) < 400) sumS = sumG; $('#sum').textContent = money(Math.round(sumS / 500) * 500); sumR = sumS === sumG ? 0 : requestAnimationFrame(sumA); }
['iArea', 'iCt'].forEach(i => $('#' + i).addEventListener('input', calcT)); $('#sendCalc').onclick = e => send(t.mCalc(t.ct[ct], $('#iArea').value, $('#iCt').value, money(sumG)), e.currentTarget);

/* ---- отзывы ---- */
let rv = 0, rt = 0, rb = 0; const bwin = $('#bwin'); function show(i) { rv = i; $$('#mini button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); bwin.classList.remove('open'); clearTimeout(rb); rb = setTimeout(() => { $('#rtext').textContent = t.rev[i]; bwin.classList.add('open'); }, calm ? 0 : 800); rt = 0; }
/* ---- заявка ---- */
let fw = 0, fn = 0; const msg = () => t.msg(t.ct[fw], t.when[fn], clean($('#fPlace').value, 60), clean($('#fName').value, 40)), upM = () => $('#msg').textContent = msg(); ['fPlace', 'fName'].forEach(i => $('#' + i).addEventListener('input', upM)); $('#form').addEventListener('submit', e => { e.preventDefault(); send(msg(), $('#form .btn')); });

const SW = ['linear-gradient(#9a5b2c 50%,#efece4 50%)', 'repeating-linear-gradient(0deg,#c9bfae 0 2px,transparent 2px 9px),repeating-linear-gradient(90deg,#a14f2f 0 14px,#8a3f26 14px 26px)', 'conic-gradient(from 40deg,#b9ad9a,#8f8473,#cfc6b4,#9f9482,#b9ad9a)', 'linear-gradient(90deg,#2b3038 48%,#12151a 48% 52%,#2f353e 52%)'];
function paint() {
  t = T[L]; document.documentElement.lang = L === 'kz' ? 'kk' : 'ru'; document.title = NAME + ': ' + t.title; $$('[data-t]').forEach(e => e.textContent = t[e.dataset.t]); $$('[data-n]').forEach(e => e.textContent = NAME); $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L));
  const r = $('#rate'); r.hidden = !(RATE && CNT); if (RATE && CNT) { r.textContent = t.rate(RATE, CNT); $('#rbig').hidden = false; $('#rnum').textContent = RATE; $('#rcnt').textContent = t.cnt(CNT); }
  tagsA.replaceChildren(...t.tags.map((v, i) => { const e = el('div', null, 'tag'); if (i === 2) e.style.setProperty('--h', '132px'); if (i === 3) e.style.setProperty('--h', '78px'); e.append(el('span', v)); return tagE[i] = e; })); say();
  chips($('#wtype'), t.wt, () => wt, i => { wt = i; wallText(); }); wallText(); chips($('#ctype'), t.ct, () => ct, i => { ct = i; calcT(); }); calcT();
  $('#sw').replaceChildren(...t.fins.map((v, i) => { const b = el('button'), k = el('i'); k.style.background = SW[i]; b.type = 'button'; b.append(k, el('span', v)); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', i === fb); b.onclick = () => { if (i === fb) return; fa = fb; fb = i; ft = calm ? 99 : 0; fo = [[-4, 0, 3.2], [8, 0, 3.2], [0, 8, 3], [-4, 5, 0]][i]; [...$('#sw').children].forEach((c, j) => c.setAttribute('aria-checked', j === i)); }; return b; }));
  $('#steps').replaceChildren(...t.steps.map(([a, b]) => { const l = el('li'); l.append(el('h3', a), el('p', b)); return l; })); $('#qa').replaceChildren(...t.qa.map(([a, b]) => { const d = el('details'); d.append(el('summary', a), el('p', b)); return d; }));
  $('#mini').replaceChildren(...t.rev.map((_, i) => { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', t.win(i + 1)); b.onclick = () => show(i); return b; })); show(rv);
  $('#wl').replaceChildren(...[ADDR || t.noAddr, t.hours, t.zone].map((v, i) => { const d = el('div'); d.append(el('dt', t.wl[i]), el('dd', v)); return d; })); $('#wgo').href = $('#rall').href = GIS;
  chips($('#fwhat'), t.ct, () => fw, i => { fw = i; upM(); }); chips($('#fwhen'), t.when, () => fn, i => { fn = i; upM(); }); upM(); $('#faddr').textContent = ADDR || t.addr0; const f = $('#fwa'); f.hidden = !WA; if (WA) f.href = 'https://wa.me/' + WA;
}
$$('.lang button').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('teplo-l', L); } catch (e) { } paint(); }); paint();
if (!calm) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 }); $$('.big,.lead,.bill,form,.bubble,.wall-g canvas').forEach(e => { e.classList.add('up'); io.observe(e); }); }
new IntersectionObserver(e => wvis = e[0].isIntersecting, { rootMargin: '60px' }).observe(wc); const sayE = $('.says'), stepE = $('#steps');

/* ---- один цикл на всё, качество подстраивается под телефон ---- */
let last = 0, slow = 0, fast = 0; function frame(N) {
  requestAnimationFrame(frame); const raw = (N - last) / 1000 || .016, dt = Math.min(.05, raw); last = N; if (document.hidden) return; const time = N / 1000, vis = e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const sv = A && vis(story); if (sv) storyDraw(time, dt); else if (A) hostDraw(time, dt); if (wvis) wallDraw(calm ? 0 : time, dt);
  if (vis(stepE)) { const r = stepE.getBoundingClientRect(); stepE.style.setProperty('--p', calm ? 1 : cl((innerHeight * .85 - r.top) / (r.height * .8 + innerHeight * .25))); } if (!calm && vis(sayE)) { rt += dt; if (rt > 6.5) show((rv + 1) % t.rev.length); }
  const E = sv ? A : B; if (E && !E.dead && raw < .3) { if (raw > .024) { if (++slow > 14) { E.q = E.q * .84; slow = 0; fast = 0; } } else { slow = Math.max(0, slow - .5); if (++fast > 400) { E.q = E.q * 1.06; fast = 0; } } }
}
if (window.__hold) Object.assign(window, { __t: { A: () => A, B: () => B, storyDraw, hostDraw, wallDraw, setP: v => P = v } }); else requestAnimationFrame(frame); window.__ready = true;
