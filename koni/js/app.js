import * as THREE from './three.module.min.js';
import { GLTFLoader } from './loaders/GLTFLoader.js';

/* ---------- параметры из ссылки: ?n=Название&wa=7701...&r=4.9&c=21&a=Адрес ---------- */
const q = new URLSearchParams(location.search);
const clean = (v, max = 40) => (v || '').replace(/[<>"'`\\*_~]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const NAME = clean(q.get('n')) || 'Horse Club';
let WA = (q.get('wa') || '').replace(/\D/g, '');
if (WA.length === 11 && WA[0] === '8') WA = '7' + WA.slice(1);
if (WA.length === 10) WA = '7' + WA;
if (!(WA.length === 11 && WA[0] === '7')) WA = '';
const R = /^\d(\.\d)?$/.test(q.get('r') || '') ? q.get('r') : '';
const C = /^\d{1,5}$/.test(q.get('c') || '') ? q.get('c') : '';
const ADDR = clean(q.get('a'), 70);

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const fmt = n => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₸';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 700px)').matches;

/* ---------- тексты на трёх языках ---------- */
const T = {
ru: {
 title: 'конные прогулки в горах Алматы', tag: ['прогулки', 'верхом', 'в горах', 'Алматы'],
 nav1: 'Маршруты', nav2: 'Бронь', nav3: 'Сертификаты', nav4: 'Отзывы', nav5: 'Контакты', navcta: 'Забронировать',
 chip: 'Принимаем гостей круглый год',
 heroP: 'Конные прогулки по предгорьям Алматы. Спокойные обученные лошади, инструктор рядом, маршруты для новичков, детей и опытных всадников.',
 heroB1: 'Выбрать прогулку', heroB2: 'Смотреть маршруты',
 mq: ['Конные прогулки', 'Закаты в горах', 'Для новичков и детей', 'Фотосессии верхом', 'Подарочные сертификаты', 'Конные походы'],
 iE: '01 — О клубе', iH: 'Горы, которые лучше всего видно <em>из седла</em>',
 iP: 'Мы подбираем лошадь под каждого гостя: по росту, весу и опыту. Перед выездом — короткий инструктаж и шлем. В пути инструктор всегда рядом, а на привале — горячий чай и фото, которые останутся надолго.',
 s1: 'маршрута от 30 минут до 5 часов', s2: 'лет — с этого возраста катаем детей', s3: 'инструктор на каждую группу', s4: 'дней в году — катаемся и зимой', s4r: 'рейтинг в 2ГИС',
 rE: '02 — Маршруты', rH: 'Выберите <em>свою</em> тропу', mapL: 'Карта маршрутов<br>Предгорья Алатау', leg1: 'маршрут', leg2: 'вершина',
 dur: 'Время', len: 'Путь', lvl: 'Сложность', per: 'за всадника', pick: 'Забронировать этот маршрут', club: 'Клуб',
 bE: '03 — Бронь', bH: 'Бронь за <em>30 секунд</em>', bP: 'Выберите маршрут, дату и сколько вас. Заявка сразу придёт нам в WhatsApp, мы подтвердим время и пришлём точку на карте.',
 fR: 'Маршрут', fD: 'Дата', fT: 'Время', fP: 'Всадников', fK: 'С нами дети', fF: 'Первый раз в седле', fN: 'Ваше имя', fSum: 'Итого, примерно', fBtn: 'Отправить в WhatsApp',
 times: ['10:00', '12:00', '15:00', 'На закат'], today: 'Сегодня', wd: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
 consent: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных',
 gE: '04 — Подарок', gH: 'Подарите <em>впечатление</em>, а не вещь', gT: 'Подарочный сертификат', gV: 'действует<br>12 месяцев',
 gP: 'Сертификат на конную прогулку — подарок к Новому году, дню рождения или свадьбе. Красивая карта в конверте или PDF в WhatsApp за 5 минут.', gBtn: 'Заказать сертификат',
 wE: '05 — Почему мы', wH: 'Спокойно даже <em>в первый раз</em>',
 w1h: 'Спокойные лошади', w1p: 'Каждая лошадь обучена работать с новичками. Подбираем по росту и опыту всадника.',
 w2h: 'Шлем и инструктаж', w2p: 'Перед выездом объясняем, как сидеть и управлять. Шлемы для взрослых и детей бесплатно.',
 w3h: 'Фото в подарок', w3p: 'На привале делаем кадры на фоне гор и сразу отправляем вам в WhatsApp.',
 vE: '06 — Отзывы', vH: 'Что говорят <em>гости</em>', vS: 'рейтинг в 2ГИС', vRevs: n => n + ' ' + pl(n, 'отзыв', 'отзыва', 'отзывов') + ' в 2ГИС',
 vNote: 'Пример оформления: на вашем сайте здесь будут ваши настоящие отзывы из 2ГИС и Instagram.', vBtn: 'Все отзывы в 2ГИС',
 qE: '07 — Вопросы', qH: 'Частые <em>вопросы</em>',
 cE: '08 — Контакты', cH: 'До встречи', cH2: 'в седле →', cA: 'Адрес', cAv: 'Предгорья Алатау, Алматинская область', cRoute: 'Построить маршрут в 2ГИС', cW: 'Время', cWv: 'Ежедневно, 9:00 — 19:00. Зимой прогулки до заката.', fRights: 'Алматы · Конные прогулки', waW: 'Написать в WhatsApp',
 msg: (r, d, t, p, k, f, n, s) => `Здравствуйте! Хочу забронировать конную прогулку.\n\nМаршрут: ${r}\nДата: ${d}\nВремя: ${t}\nВсадников: ${p}${k ? '\nЕсть дети' : ''}${f ? '\nПервый раз в седле' : ''}${n ? '\nИмя: ' + n : ''}\nСумма по сайту: ${s}`,
 gMsg: a => `Здравствуйте! Хочу заказать подарочный сертификат на конную прогулку на ${a}.`,
 base: 'Здравствуйте! Пишу с вашего сайта. Хочу узнать про конные прогулки.',
 toast: 'Открываем WhatsApp…', noWa: 'Это демо: WhatsApp клуба подставится в настоящем сайте',
 routes: [
  { t: 'Знакомство', d: '30 мин', l: '2 км', p: 6000, v: 1, x: 'Спокойный круг у клуба с инструктором. Идеально для детей и тех, кто впервые в седле.', tags: ['для детей от 5 лет', 'инструктор ведёт лошадь', 'фото'] },
  { t: 'Предгорья', d: '1,5 часа', l: '7 км', p: 12000, v: 2, x: 'Шагом по холмам с видом на город и горы. Самый популярный маршрут для первой прогулки.', tags: ['вид на Алматы', 'привал', 'подходит новичкам'] },
  { t: 'Ущелье и водопад', d: '3 часа', l: '14 км', p: 20000, v: 3, x: 'Тропа вдоль горной реки через хвойный лес к водопаду. На привале — чай из самовара.', tags: ['лес и река', 'чай на привале', 'рысь по желанию'] },
  { t: 'Закат на хребте', d: '4–5 часов', l: '19 км', p: 30000, v: 4, x: 'Подъём на хребет к закату: под ногами весь город, над головой снежные вершины. Для уверенных всадников.', tags: ['закат', 'панорама 360°', 'опыт желателен'] }],
 revs: [
  ['Айгерим', 'Катались с дочкой 7 лет', 'Боялась за ребёнка, но инструктор всё время был рядом. Лошадь спокойная, дочь в восторге и уже просится снова.'],
  ['Daniel', 'Турист из Германии', 'The best thing I did in Almaty. Sunset on the ridge, warm tea and amazing views. Book in advance!'],
  ['Ерлан', 'День рождения жены', 'Подарил сертификат на «Закат на хребте». Жена сказала, что это лучший подарок за последние годы.'],
  ['Мария', 'Первый раз в седле', 'Ни разу не сидела на лошади. Всё объяснили за 10 минут, через полчаса уже ехала сама и не боялась.'],
  ['Асель', 'Корпоратив, 12 человек', 'Брали прогулку к водопаду всей командой. Организация на высоте, фото прислали в тот же вечер.']],
 faq: [
  ['Нужен ли опыт верховой езды?', 'Нет. Для новичков есть маршруты «Знакомство» и «Предгорья». Перед выездом проводим инструктаж, а на коротком круге инструктор ведёт лошадь сам.'],
  ['С какого возраста можно детям?', 'С 5 лет — с инструктором, который ведёт лошадь. С 10 лет дети могут ехать сами по спокойным маршрутам.'],
  ['Что надеть?', 'Удобные штаны (не короткие), закрытую обувь без широкого каблука, по погоде — ветровку. Шлем выдаём мы.'],
  ['Катаетесь ли зимой?', 'Да, круглый год. Зимой маршруты короче, а горы в снегу выглядят ещё красивее. Тёплый чай на привале обязателен.'],
  ['Можно ли отменить или перенести?', 'Да, напишите нам в WhatsApp заранее — перенесём на другой день без доплаты.']]
},
kz: {
 title: 'Алматы тауларында атпен серуендеу', tag: ['Алматы', 'тауларында', 'атпен', 'серуен'],
 nav1: 'Маршруттар', nav2: 'Брондау', nav3: 'Сертификаттар', nav4: 'Пікірлер', nav5: 'Байланыс', navcta: 'Брондау',
 chip: 'Қонақтарды жыл бойы қабылдаймыз',
 heroP: 'Алматы бөктерінде атпен серуендеу. Үйретілген жуас аттар, нұсқаушы әрдайым қасында, жаңадан бастаушыларға, балаларға және тәжірибелі шабандоздарға арналған маршруттар.',
 heroB1: 'Серуен таңдау', heroB2: 'Маршруттарды көру',
 mq: ['Атпен серуендеу', 'Таудағы күн батуы', 'Балалар мен жаңадан бастаушыларға', 'Ат үстінде фотосессия', 'Сыйлық сертификаттары', 'Атпен жорық'],
 iE: '01 — Клуб туралы', iH: 'Тауды ең әдемі көретін жер — <em>ер-тоқым үсті</em>',
 iP: 'Әр қонаққа бойы, салмағы және тәжірибесі бойынша ат таңдаймыз. Жолға шығар алдында қысқа нұсқаулық пен дулыға. Жолда нұсқаушы әрдайым қасыңызда, ал аялдамада — ыстық шай мен есте қалатын суреттер.',
 s1: 'маршрут — 30 минуттан 5 сағатқа дейін', s2: 'жастан бастап балаларды мінгіземіз', s3: 'әр топқа бір нұсқаушы', s4: 'күн жылына — қыста да серуендейміз', s4r: '2ГИС рейтингі',
 rE: '02 — Маршруттар', rH: '<em>Өз</em> соқпағыңызды таңдаңыз', mapL: 'Маршруттар картасы<br>Алатау бөктері', leg1: 'маршрут', leg2: 'шың',
 dur: 'Уақыты', len: 'Жол', lvl: 'Күрделілігі', per: 'бір шабандозға', pick: 'Осы маршрутты брондау', club: 'Клуб',
 bE: '03 — Брондау', bH: '<em>30 секундта</em> брондау', bP: 'Маршрутты, күнді және неше адам екеніңізді таңдаңыз. Өтінім бізге бірден WhatsApp-қа келеді, біз уақытты растап, картадағы нүктені жібереміз.',
 fR: 'Маршрут', fD: 'Күні', fT: 'Уақыты', fP: 'Шабандоздар', fK: 'Балалармен бірге', fF: 'Атқа алғаш мінемін', fN: 'Атыңыз', fSum: 'Барлығы, шамамен', fBtn: 'WhatsApp-қа жіберу',
 times: ['10:00', '12:00', '15:00', 'Күн батарда'], today: 'Бүгін', wd: ['жс', 'дс', 'сс', 'ср', 'бс', 'жм', 'сб'],
 consent: 'Батырманы басу арқылы сіз дербес деректерді өңдеуге келісім бересіз',
 gE: '04 — Сыйлық', gH: 'Зат емес, <em>әсер</em> сыйлаңыз', gT: 'Сыйлық сертификаты', gV: '12 ай<br>жарамды',
 gP: 'Атпен серуенге сертификат — Жаңа жылға, туған күнге немесе тойға тамаша сыйлық. Конверттегі әдемі карта немесе 5 минутта WhatsApp-қа PDF.', gBtn: 'Сертификатқа тапсырыс беру',
 wE: '05 — Неге біз', wH: '<em>Алғаш рет</em> болса да тыныш',
 w1h: 'Жуас аттар', w1p: 'Әр ат жаңадан бастаушылармен жұмыс істеуге үйретілген. Шабандоздың бойы мен тәжірибесіне қарай таңдаймыз.',
 w2h: 'Дулыға және нұсқаулық', w2p: 'Жолға шығар алдында қалай отыру және басқару керегін түсіндіреміз. Үлкендер мен балаларға дулыға тегін.',
 w3h: 'Сыйлыққа фото', w3p: 'Аялдамада тау аясында суретке түсіріп, бірден WhatsApp-қа жібереміз.',
 vE: '06 — Пікірлер', vH: '<em>Қонақтар</em> не дейді', vS: '2ГИС рейтингі', vRevs: n => '2ГИС-те ' + n + ' пікір',
 vNote: 'Безендіру үлгісі: сіздің сайтыңызда мұнда 2ГИС пен Instagram-дағы нақты пікірлеріңіз болады.', vBtn: '2ГИС-тегі барлық пікірлер',
 qE: '07 — Сұрақтар', qH: 'Жиі қойылатын <em>сұрақтар</em>',
 cE: '08 — Байланыс', cH: 'Ер-тоқым үстінде', cH2: 'кездескенше →', cA: 'Мекенжай', cAv: 'Алатау бөктері, Алматы облысы', cRoute: '2ГИС-те бағыт құру', cW: 'Жұмыс уақыты', cWv: 'Күн сайын, 9:00 — 19:00. Қыста серуен күн батқанға дейін.', fRights: 'Алматы · Атпен серуендеу', waW: 'WhatsApp-қа жазу',
 msg: (r, d, t, p, k, f, n, s) => `Сәлеметсіз бе! Атпен серуенге брондағым келеді.\n\nМаршрут: ${r}\nКүні: ${d}\nУақыты: ${t}\nШабандоздар: ${p}${k ? '\nБалалар бар' : ''}${f ? '\nАтқа алғаш мінемін' : ''}${n ? '\nАты: ' + n : ''}\nСайттағы сома: ${s}`,
 gMsg: a => `Сәлеметсіз бе! Атпен серуенге ${a} сыйлық сертификатына тапсырыс бергім келеді.`,
 base: 'Сәлеметсіз бе! Сайттан жазып отырмын. Атпен серуен туралы білгім келеді.',
 toast: 'WhatsApp ашылуда…', noWa: 'Бұл демо: нақты сайтта клубтың WhatsApp нөмірі қойылады',
 routes: [
  { t: 'Танысу', d: '30 мин', l: '2 км', p: 6000, v: 1, x: 'Нұсқаушымен клуб маңындағы тыныш шеңбер. Балаларға және атқа алғаш мінетіндерге өте қолайлы.', tags: ['5 жастан бастап', 'атты нұсқаушы жетектейді', 'фото'] },
  { t: 'Бөктер', d: '1,5 сағат', l: '7 км', p: 12000, v: 2, x: 'Қала мен тау көрінетін төбелермен аяңдап серуен. Алғашқы серуенге ең танымал маршрут.', tags: ['Алматы көрінісі', 'аялдама', 'жаңадан бастаушыларға'] },
  { t: 'Шатқал мен сарқырама', d: '3 сағат', l: '14 км', p: 20000, v: 3, x: 'Тау өзенінің бойымен қылқан жапырақты орман арқылы сарқырамаға дейінгі соқпақ. Аялдамада самаурын шайы.', tags: ['орман мен өзен', 'аялдамада шай', 'қалауыңызша желу'] },
  { t: 'Жотадағы күн батуы', d: '4–5 сағат', l: '19 км', p: 30000, v: 4, x: 'Күн батарда жотаға көтерілу: аяқ астында бүкіл қала, төбеде қарлы шыңдар. Сенімді шабандоздарға.', tags: ['күн батуы', '360° панорама', 'тәжірибе қажет'] }],
 revs: [
  ['Айгерім', '7 жасар қызыммен', 'Балама алаңдадым, бірақ нұсқаушы үнемі қасында болды. Ат жуас, қызым қуанышты, тағы барғысы келеді.'],
  ['Daniel', 'Германиядан келген турист', 'The best thing I did in Almaty. Sunset on the ridge, warm tea and amazing views. Book in advance!'],
  ['Ерлан', 'Әйелімнің туған күні', '«Жотадағы күн батуына» сертификат сыйладым. Әйелім соңғы жылдардағы ең жақсы сыйлық деді.'],
  ['Мария', 'Атқа алғаш міндім', 'Бұрын атқа мінбеген едім. 10 минутта бәрін түсіндірді, жарты сағаттан кейін өзім қорықпай жүрдім.'],
  ['Әсел', 'Корпоратив, 12 адам', 'Бүкіл командамен сарқырамаға бардық. Ұйымдастыру керемет, суреттерді сол кеште жіберді.']],
 faq: [
  ['Атқа міну тәжірибесі керек пе?', 'Жоқ. Жаңадан бастаушыларға «Танысу» және «Бөктер» маршруттары бар. Жолға шығар алдында нұсқаулық береміз, ал қысқа шеңберде атты нұсқаушы өзі жетектейді.'],
  ['Балалар неше жастан мінеді?', '5 жастан бастап — атты жетектейтін нұсқаушымен. 10 жастан бастап балалар тыныш маршруттарда өздері жүре алады.'],
  ['Не кию керек?', 'Ыңғайлы шалбар (қысқа емес), өкшесі кең емес жабық аяқ киім, ауа райына қарай желдеткіш күрте. Дулығаны біз береміз.'],
  ['Қыста серуендейсіздер ме?', 'Иә, жыл бойы. Қыста маршруттар қысқарақ, ал қарлы таулар одан да әдемі. Аялдамада жылы шай міндетті.'],
  ['Бас тартуға немесе ауыстыруға бола ма?', 'Иә, бізге WhatsApp-қа алдын ала жазыңыз — басқа күнге қосымша ақысыз ауыстырамыз.']]
},
en: {
 title: 'horseback riding in the mountains of Almaty', tag: ['horseback', 'rides', 'in the mountains', 'of Almaty'],
 nav1: 'Routes', nav2: 'Booking', nav3: 'Gift cards', nav4: 'Reviews', nav5: 'Contacts', navcta: 'Book a ride',
 chip: 'Open all year round',
 heroP: 'Horseback rides in the foothills of Almaty. Calm, well-trained horses, an instructor by your side, routes for beginners, kids and experienced riders.',
 heroB1: 'Choose a ride', heroB2: 'See the routes',
 mq: ['Horseback rides', 'Mountain sunsets', 'For beginners & kids', 'Photo sessions on horseback', 'Gift cards', 'Multi-day treks'],
 iE: '01 — About', iH: 'Mountains look best <em>from the saddle</em>',
 iP: 'We match every guest with the right horse by height, weight and experience. A short briefing and a helmet before we start. The instructor is always next to you, and at the stop — hot tea and photos to remember.',
 s1: 'routes from 30 minutes to 5 hours', s2: 'years — kids ride from this age', s3: 'instructor for every group', s4: 'days a year — we ride in winter too', s4r: 'rating on 2GIS',
 rE: '02 — Routes', rH: 'Choose <em>your</em> trail', mapL: 'Route map<br>Alatau foothills', leg1: 'route', leg2: 'peak',
 dur: 'Time', len: 'Distance', lvl: 'Level', per: 'per rider', pick: 'Book this route', club: 'Club',
 bE: '03 — Booking', bH: 'Book in <em>30 seconds</em>', bP: 'Pick a route, a date and how many riders. Your request goes straight to our WhatsApp — we confirm the time and send you a map pin.',
 fR: 'Route', fD: 'Date', fT: 'Time', fP: 'Riders', fK: 'Kids are coming', fF: 'First time riding', fN: 'Your name', fSum: 'Total, approx.', fBtn: 'Send via WhatsApp',
 times: ['10:00', '12:00', '15:00', 'Sunset'], today: 'Today', wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
 consent: 'By pressing the button you agree to the processing of personal data',
 gE: '04 — Gift', gH: 'Give an <em>experience</em>, not a thing', gT: 'Gift card', gV: 'valid for<br>12 months',
 gP: 'A horseback ride gift card for New Year, a birthday or a wedding. A beautiful card in an envelope, or a PDF in WhatsApp in 5 minutes.', gBtn: 'Order a gift card',
 wE: '05 — Why us', wH: 'Easy even <em>the first time</em>',
 w1h: 'Calm horses', w1p: 'Every horse is trained to work with beginners. We match them to each rider’s height and experience.',
 w2h: 'Helmet & briefing', w2p: 'Before the ride we show you how to sit and steer. Helmets for adults and kids are free.',
 w3h: 'Photos included', w3p: 'At the stop we take photos with the mountains behind you and send them to your WhatsApp.',
 vE: '06 — Reviews', vH: 'What <em>guests</em> say', vS: 'rating on 2GIS', vRevs: n => n + ' reviews on 2GIS',
 vNote: 'Layout example: your real reviews from 2GIS and Instagram will appear here on your website.', vBtn: 'All reviews on 2GIS',
 qE: '07 — FAQ', qH: 'Common <em>questions</em>',
 cE: '08 — Contacts', cH: 'See you', cH2: 'in the saddle →', cA: 'Address', cAv: 'Alatau foothills, Almaty region', cRoute: 'Get directions in 2GIS', cW: 'Hours', cWv: 'Daily, 9:00 — 19:00. In winter, rides until sunset.', fRights: 'Almaty · Horseback rides', waW: 'Message on WhatsApp',
 msg: (r, d, t, p, k, f, n, s) => `Hello! I'd like to book a horseback ride.\n\nRoute: ${r}\nDate: ${d}\nTime: ${t}\nRiders: ${p}${k ? '\nWith kids' : ''}${f ? '\nFirst time riding' : ''}${n ? '\nName: ' + n : ''}\nTotal on the website: ${s}`,
 gMsg: a => `Hello! I'd like to order a horseback ride gift card for ${a}.`,
 base: 'Hello! I found you on your website and would like to ask about horseback rides.',
 toast: 'Opening WhatsApp…', noWa: 'Demo: the club’s WhatsApp will be set on the real website',
 routes: [
  { t: 'First steps', d: '30 min', l: '2 km', p: 6000, v: 1, x: 'A calm loop near the club with an instructor. Perfect for kids and first-time riders.', tags: ['kids from 5', 'instructor leads the horse', 'photos'] },
  { t: 'Foothills', d: '1.5 hours', l: '7 km', p: 12000, v: 2, x: 'A walk over the hills with views of the city and the mountains. Our most popular first ride.', tags: ['Almaty views', 'rest stop', 'beginner-friendly'] },
  { t: 'Gorge & waterfall', d: '3 hours', l: '14 km', p: 20000, v: 3, x: 'A trail along a mountain river through a pine forest to a waterfall. Samovar tea at the stop.', tags: ['forest & river', 'tea stop', 'trot if you like'] },
  { t: 'Ridge at sunset', d: '4–5 hours', l: '19 km', p: 30000, v: 4, x: 'Climb the ridge for sunset: the whole city below, snowy peaks above. For confident riders.', tags: ['sunset', '360° panorama', 'experience preferred'] }],
 revs: [
  ['Aigerim', 'Rode with my 7-year-old', 'I was worried about my daughter, but the instructor was right next to her the whole time. Calm horse, happy kid — she wants to go again.'],
  ['Daniel', 'Tourist from Germany', 'The best thing I did in Almaty. Sunset on the ridge, warm tea and amazing views. Book in advance!'],
  ['Yerlan', 'My wife’s birthday', 'I gave her the “Ridge at sunset” gift card. She said it was the best present in years.'],
  ['Maria', 'First time on a horse', 'I had never ridden before. They explained everything in 10 minutes, and half an hour later I was riding on my own, no fear.'],
  ['Assel', 'Team outing, 12 people', 'We took the waterfall ride with the whole team. Perfect organisation, photos arrived the same evening.']],
 faq: [
  ['Do I need riding experience?', 'No. Beginners have the “First steps” and “Foothills” routes. We brief you before the ride, and on the short loop the instructor leads the horse.'],
  ['From what age can kids ride?', 'From 5 years old with an instructor leading the horse. From 10, kids can ride on their own on calm routes.'],
  ['What should I wear?', 'Comfortable long trousers, closed shoes without a wide heel and a windbreaker depending on the weather. We provide the helmet.'],
  ['Do you ride in winter?', 'Yes, all year round. Winter routes are shorter, and the snowy mountains look even better. Warm tea at the stop is a must.'],
  ['Can I cancel or reschedule?', 'Yes — just message us on WhatsApp in advance and we will move your ride to another day at no extra cost.']]
}};
function pl(n, a, b, c) { n = Math.abs(n) % 100; const m = n % 10; return n > 10 && n < 20 ? c : m > 1 && m < 5 ? b : m === 1 ? a : c; }

let L = 'ru';
try { const s = localStorage.getItem('koni-lang'); if (T[s]) L = s; } catch (e) {}
const t = k => T[L][k];

/* ---------- статичные места с названием и контактами ---------- */
$$('.nm,.nmx').forEach(e => e.textContent = NAME);
$('#yr').textContent = new Date().getFullYear();
$('#gis').href = 'https://2gis.kz/almaty/search/' + encodeURIComponent(NAME + (ADDR ? ' ' + ADDR : ''));
$('#gisRev').href = $('#gis').href;
if (WA) $('#waTxt').textContent = '+' + WA.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');

function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); }
function openWA(text, ev) {
  if (!WA) { ev && ev.preventDefault(); toast(t('noWa')); return false; }
  return true;
}

/* ---------- заголовок ---------- */
function buildH1() {
  const h = $('#h1'); h.textContent = '';
  const mk = (txt, cls) => { const w = document.createElement('span'); w.className = 'w'; const s = document.createElement('span'); if (cls) s.className = cls; s.textContent = txt; w.appendChild(s); return w; };
  const nameW = mk(NAME, 'gold');
  if (NAME.length > 12) h.style.fontSize = 'clamp(40px,' + Math.max(5.5, 10.5 - (NAME.length - 12) * .35) + 'vw,128px)';
  h.appendChild(nameW); h.appendChild(document.createElement('br'));
  const sub = document.createElement('span'); sub.style.cssText = 'font-size:.42em;letter-spacing:0;line-height:1.1;color:var(--bone)';
  t('tag').forEach((w, i) => { const x = mk(w); x.firstChild.style.transitionDelay = (.15 + i * .07) + 's'; sub.appendChild(x); sub.appendChild(document.createTextNode(' ')); });
  h.appendChild(sub);
}

/* ---------- применение языка ---------- */
function applyLang() {
  document.documentElement.lang = L === 'kz' ? 'kk' : L;
  document.title = NAME + ' — ' + t('title');
  $$('[data-i]').forEach(e => { const v = T[L][e.dataset.i]; if (typeof v === 'string') e.textContent = v; });
  $$('[data-ih]').forEach(e => { const v = T[L][e.dataset.ih]; if (typeof v === 'string') e.innerHTML = v; });
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  if (ADDR) $('#addr').textContent = ADDR;
  if (R) {
    $('#rate').textContent = '★ ' + R + (C ? ' · ' + t('vRevs')(+C) : ' · ' + t('vS'));
    $('#statR').innerHTML = R + '<small>★</small>'; $('#statRs').textContent = t('s4r');
    $('#scoreN').textContent = R; $('#scoreS').textContent = C ? t('vRevs')(+C) : t('vS');
  }
  if (!WA) $('#waTxt').textContent = t('waW');
  $$('.wa').forEach(a => { a.href = WA ? waLink(t('base')) : '#'; });
  $('#mq').innerHTML = '';
  for (let k = 0; k < 2; k++) t('mq').forEach(s => { const e = document.createElement('span'); e.textContent = s; $('#mq').appendChild(e); });
  buildH1(); renderRoutes(); renderBook(); renderGift(); renderRevs(); renderFaq(); drawMapLabels();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => { L = b.dataset.l; try { localStorage.setItem('koni-lang', L); } catch (e) {} applyLang(); document.documentElement.classList.add('ready'); }));
$$('.wa').forEach(a => a.addEventListener('click', e => openWA('', e)));

/* ---------- маршруты ---------- */
let cur = 1;
function lvl(v) { return '<span class="lvl">' + [1, 2, 3, 4].map(i => '<i class="' + (i <= v ? 'f' : '') + '"></i>').join('') + '</span>'; }
function renderRoutes() {
  const box = $('#routesList'); box.innerHTML = '';
  t('routes').forEach((r, i) => {
    const b = document.createElement('button'); b.className = 'rt' + (i === cur ? ' on' : ''); b.type = 'button';
    b.innerHTML = '<span class="n">0' + (i + 1) + '</span><h3></h3><span class="p">' + fmt(r.p) + '</span><span class="m"><span>' + t('dur') + ': <b></b></span><span>' + t('len') + ': <b></b></span><span>' + t('lvl') + lvl(r.v) + '</span></span>';
    b.querySelector('h3').textContent = r.t; const bs = b.querySelectorAll('.m b'); bs[0].textContent = r.d; bs[1].textContent = r.l;
    b.addEventListener('click', () => selectRoute(i));
    box.appendChild(b);
  });
  renderDetail();
}
function renderDetail() {
  const r = t('routes')[cur], d = $('#detail'); d.innerHTML = '';
  const p = document.createElement('p'); p.textContent = r.x; d.appendChild(p);
  const ul = document.createElement('ul'); r.tags.forEach(s => { const li = document.createElement('li'); li.textContent = s; ul.appendChild(li); }); d.appendChild(ul);
  const a = document.createElement('a'); a.href = '#book'; a.className = 'btn g'; a.textContent = t('pick') + ' · ' + fmt(r.p); a.style.width = '100%';
  a.addEventListener('click', () => { bRoute = cur; renderBook(); }); d.appendChild(a);
}
function selectRoute(i) {
  cur = i; $$('.rt').forEach((b, k) => b.classList.toggle('on', k === i)); renderDetail(); highlightRoute(true);
}

/* ---------- бронь ---------- */
let bRoute = 1, bDay = 0, bTime = 0, people = 2;
function renderBook() {
  const rs = $('#bRoute'); rs.innerHTML = '';
  t('routes').forEach((r, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = r.t; if (i === bRoute) b.className = 'on'; b.onclick = () => { bRoute = i; renderBook(); }; rs.appendChild(b); });
  const ds = $('#bDays'); ds.innerHTML = ''; const now = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const b = document.createElement('button'); b.type = 'button'; if (i === bDay) b.className = 'on';
    const sm = document.createElement('small'); sm.textContent = i === 0 ? t('today') : t('wd')[d.getDay()];
    const bb = document.createElement('b'); bb.textContent = d.getDate();
    b.append(sm, bb); b.onclick = () => { bDay = i; renderBook(); }; ds.appendChild(b);
  }
  const ts = $('#bTime'); ts.innerHTML = '';
  t('times').forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; if (i === bTime) b.className = 'on'; b.onclick = () => { bTime = i; renderBook(); }; ts.appendChild(b); });
  $('#pc').textContent = people;
  $('#sum').textContent = fmt(t('routes')[bRoute].p * people);
}
$('#pm').onclick = () => { people = Math.max(1, people - 1); renderBook(); };
$('#pp').onclick = () => { people = Math.min(20, people + 1); renderBook(); };
$('#bookForm').addEventListener('submit', e => {
  e.preventDefault();
  const r = t('routes')[bRoute], now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + bDay);
  const ds = d.toLocaleDateString(L === 'en' ? 'en-GB' : L === 'kz' ? 'kk-KZ' : 'ru-RU', { day: 'numeric', month: 'long', weekday: 'short' });
  const nm = clean($('#nameIn').value, 40);
  const text = t('msg')(r.t + ' (' + r.d + ')', ds, t('times')[bTime], people, $('#kids').checked, $('#first').checked, nm, fmt(r.p * people));
  if (!WA) { toast(t('noWa')); return; }
  toast(t('toast')); window.open(waLink(text), '_blank', 'noopener');
});

/* ---------- сертификат ---------- */
const AMTS = [10000, 20000, 30000, 50000]; let gA = 1;
function renderGift() {
  const box = $('#gAmts'); box.innerHTML = '';
  AMTS.forEach((a, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = fmt(a); if (i === gA) b.className = 'on'; b.onclick = () => { gA = i; renderGift(); }; box.appendChild(b); });
  $('#gAm').textContent = fmt(AMTS[gA]);
  $('#gBtn').href = WA ? waLink(t('gMsg')(fmt(AMTS[gA]))) : '#';
}
$('#gBtn').addEventListener('click', e => openWA('', e));
(function tilt() {
  const c = $('#gcard'), f = $('#foil'), st = c.parentElement; let hover = false, tx = 0, ty = 0, cx = 0, cy = 0;
  st.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; hover = true; });
  st.addEventListener('pointerleave', () => hover = false);
  const loop = tm => {
    if (!hover) { tx = Math.sin(tm / 1600) * .6; ty = Math.cos(tm / 2100) * .4; }
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    c.style.transform = 'rotateY(' + (cx * 14) + 'deg) rotateX(' + (-cy * 10) + 'deg)';
    f.style.backgroundPosition = (50 + cx * 40) + '% ' + (50 + cy * 40) + '%';
    if (!reduced) requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

/* ---------- отзывы и вопросы ---------- */
function renderRevs() {
  const rail = $('#rail'); rail.innerHTML = '';
  t('revs').forEach(([n, s, x]) => {
    const d = document.createElement('article'); d.className = 'rev';
    d.innerHTML = '<div class="stars">★★★★★</div><q></q><div class="who"><i></i><div><b></b><small></small></div></div>';
    d.querySelector('q').textContent = x; d.querySelector('.who i').textContent = n[0]; d.querySelector('.who b').textContent = n; d.querySelector('.who small').textContent = s;
    rail.appendChild(d);
  });
}
function renderFaq() {
  const f = $('#faq'); f.innerHTML = '';
  t('faq').forEach(([qq, a], i) => {
    const d = document.createElement('details'); if (i === 0) d.open = true;
    d.innerHTML = '<summary><span></span><i></i></summary><p></p>';
    d.querySelector('summary span').textContent = qq; d.querySelector('p').textContent = a; f.appendChild(d);
  });
}

/* ---------- шум для гор и карты ---------- */
function hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
}
function fbm(x, y, o = 5) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; }
function ridged(x, y, o = 6) { let s = 0, a = .55, f = 1, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(vnoise(x * f + i * 13.1, y * f - i * 7.7)); n *= n; n *= w; w = Math.min(1, Math.max(0, n * 1.6)); s += n * a; f *= 2.07; a *= .5; } return s; }
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------- 3D горы на первом экране ---------- */
function terrainH(x, z) {
  const far = sstep(10, -170, z);
  const valley = 1 - Math.exp(-Math.pow(x / 70, 2)) * .35;
  return far * 150 * ridged(x * .0085 + 3.1, z * .0085 - 1.7) * valley + 7 * fbm(x * .025, z * .025, 4) + far * 10 * fbm(x * .05, z * .05, 3) - 4;
}
let hero3d = null;
function initHero() {
  const canvas = $('#gl');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' }); } catch (e) { canvas.style.background = 'radial-gradient(120% 80% at 50% 70%,#7a4a24,#15120c 60%)'; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const fogC = new THREE.Color('#c98f5c');
  const cam = new THREE.PerspectiveCamera(mobile ? 62 : 48, 1, .5, 2000);
  const sunDir = new THREE.Vector3(.38, .07, -.92).normalize();

  // небо
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { sun: { value: sunDir } },
    vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vP;uniform vec3 sun;void main(){float h=vP.y;
      vec3 top=vec3(.07,.08,.13),mid=vec3(.36,.27,.3),hor=vec3(1.,.62,.34);
      vec3 c=mix(hor,mid,smoothstep(.0,.16,h));c=mix(c,top,smoothstep(.12,.55,h));
      float s=max(dot(normalize(vP),sun),0.);c+=vec3(1.,.6,.32)*pow(s,10.)*.5+vec3(1.,.82,.55)*pow(s,900.)*1.6;
      c=mix(c,vec3(.12,.1,.09),smoothstep(0.,-.2,h));gl_FragColor=vec4(c,1.);}`
  }));
  scene.add(sky);

  // рельеф
  const seg = mobile ? 200 : 260, size = 520;
  const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2); g.translate(0, 0, -150);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, terrainH(pos.getX(i), pos.getZ(i)));
  g.computeVertexNormals();
  const terr = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { sun: { value: sunDir }, fogC: { value: fogC }, camP: { value: cam.position } },
    vertexShader: 'varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 vW,vN;uniform vec3 sun,fogC,camP;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
      void main(){vec3 n=normalize(vN);float slope=1.-n.y;float y=vW.y;
        float nz=n2(vW.xz*.08)*.6+n2(vW.xz*.3)*.4;
        vec3 grass=vec3(.17,.16,.08),forest=vec3(.07,.09,.05),rock=vec3(.33,.28,.24),snow=vec3(.95,.93,.9);
        vec3 c=mix(grass,forest,smoothstep(4.,16.,y+nz*6.));
        c=mix(c,rock,smoothstep(.32,.55,slope+nz*.15)*smoothstep(8.,22.,y));
        c=mix(c,rock*1.1,smoothstep(34.,52.,y+nz*8.));
        float sn=smoothstep(62.,78.,y+nz*16.)*(1.-smoothstep(.55,.8,slope));c=mix(c,snow,sn);
        float dif=max(dot(n,sun),0.);
        vec3 l=vec3(1.,.72,.46)*dif*1.9+vec3(.28,.3,.42)*(.45+.55*n.y)*.75;
        vec3 col=c*l; col+=vec3(1.,.6,.3)*pow(max(dot(normalize(camP-vW),-sun),0.),6.)*.06*sn;
        float d=length(camP-vW);float fg=1.-exp(-pow(d*.0036,1.7));
        fg*=1.-smoothstep(40.,120.,y)*.35;
        col=mix(col,fogC,clamp(fg,0.,1.));
        gl_FragColor=vec4(col,1.);}`
  }));
  scene.add(terr);

  // светящаяся тропа
  const pts = [[-26, 46], [-14, 30], [-20, 12], [-4, -6], [10, -20], [4, -42], [20, -64], [16, -92], [30, -118]].map(([x, z]) => new THREE.Vector3(x, terrainH(x, z) + .9, z));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .5);
  // прижимаем к рельефу
  const dense = curve.getSpacedPoints(300).map(p => new THREE.Vector3(p.x, terrainH(p.x, p.z) + .55, p.z));
  const path = new THREE.CatmullRomCurve3(dense);
  const trailMat = (w, a) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { prog: { value: 0 }, a: { value: a }, tm: { value: 0 } },
    vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 vU;uniform float prog,a,tm;void main(){float x=vU.x;if(x>prog)discard;
      float head=smoothstep(prog-.08,prog,x);float dash=.75+.25*sin(x*420.-tm*3.);
      vec3 c=mix(vec3(1.,.62,.25),vec3(1.,.93,.75),head);gl_FragColor=vec4(c*dash,a*(.55+head*.9));}`
  });
  const m1 = trailMat(), m2 = trailMat();
  m1.uniforms.a.value = .9; m2.uniforms.a.value = .16;
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(path, 600, .16, 6), m1));
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(path, 300, .9, 8), m2));

  // всадник — светящаяся точка
  const sprTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,245,220,1)'); gr.addColorStop(.18, 'rgba(255,200,120,.9)'); gr.addColorStop(.5, 'rgba(255,140,60,.25)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx; })();
  const rider = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  rider.scale.set(5, 5, 1); rider.visible = false; scene.add(rider);
  // маркеры остановок
  [.32, .62, .97].forEach(u => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .7 })); const p = path.getPointAt(u); s.position.copy(p).add(new THREE.Vector3(0, .8, 0)); s.scale.set(3, 3, 1); scene.add(s); });

  // пыль в лучах
  const N = mobile ? 260 : 520, pg = new THREE.BufferGeometry(), pa = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) { pa[i * 3] = (Math.random() - .5) * 140; pa[i * 3 + 1] = Math.random() * 40 + 2; pa[i * 3 + 2] = 60 - Math.random() * 140; seed[i] = Math.random(); }
  pg.setAttribute('position', new THREE.BufferAttribute(pa, 3)); pg.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const dust = new THREE.Points(pg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tm: { value: 0 }, pr: { value: renderer.getPixelRatio() } },
    vertexShader: 'attribute float seed;uniform float tm,pr;varying float vA;void main(){vec3 p=position;p.y+=sin(tm*.3+seed*20.)*1.5;p.x+=cos(tm*.2+seed*12.)*2.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(2.+seed*3.)*pr*(60./-mv.z);vA=.25+.5*seed;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.8,.55,vA*smoothstep(.5,0.,d));}'
  }));
  scene.add(dust);

  // ---------- 3D-конь: главный герой ----------
  const hScene = new THREE.Scene();
  const hCam = new THREE.PerspectiveCamera(30, 1, .1, 1200);
  hScene.add(new THREE.HemisphereLight(0x8a90b0, 0x2a1a10, .35));
  const key = new THREE.DirectionalLight(0xffc27a, 5.2); key.position.set(-6, 4, -9); hScene.add(key);      // контровой закат
  const rimR = new THREE.DirectionalLight(0xff9a4a, 2.4); rimR.position.set(8, 3, -6); hScene.add(rimR);
  const fill = new THREE.DirectionalLight(0x6f7fa8, .55); fill.position.set(4, 2, 10); hScene.add(fill);
  // окружение для бликов — закатное небо
  const pm = new THREE.PMREMGenerator(renderer);
  const envS = new THREE.Scene(); envS.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;void main(){float h=v.y;vec3 c=mix(vec3(1.,.55,.25)*2.2,vec3(.25,.18,.2),smoothstep(-.05,.5,h));c=mix(c,vec3(.05,.04,.03),smoothstep(0.,-.3,h));c+=vec3(3.,1.8,.8)*pow(max(dot(v,normalize(vec3(-.6,.15,-.8))),0.),24.);gl_FragColor=vec4(c,1.);}' })));
  const envMap = pm.fromScene(envS, .02).texture;
  hScene.environment = envMap;
  const hRoot = new THREE.Group(); hScene.add(hRoot);
  let mixer = null, hMesh = null, wire = null, hLen = 8, hReady = 0, refl = null, mGeo = null;
  const uT = { value: 0 };
  // тень и свечение земли
  const gTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gTex, transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; hRoot.add(shadow);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sprTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55 })); glow.rotation.x = -Math.PI / 2; hRoot.add(glow);
  // золотая пыль из-под копыт
  const DN = mobile ? 380 : 700, dG = new THREE.BufferGeometry(), dP = new Float32Array(DN * 3), dS = new Float32Array(DN);
  for (let i = 0; i < DN; i++) dS[i] = Math.random();
  dG.setAttribute('position', new THREE.BufferAttribute(dP, 3)); dG.setAttribute('seed', new THREE.BufferAttribute(dS, 1));
  const dMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tm: { value: 0 }, L: { value: 8 }, pr: { value: renderer.getPixelRatio() }, op: { value: 0 } },
    vertexShader: `attribute float seed;uniform float tm,L,pr;varying float vA;
      void main(){float life=fract(tm*.35+seed*7.13);vec3 p;
        float lane=fract(seed*91.7);
        p.x=L*.3-life*L*2.4+ (lane-.5)*L*.3;           // летит назад
        p.y=life*life*L*.22*(.4+fract(seed*13.1))+.02;  // поднимается
        p.z=(fract(seed*37.3)-.5)*L*.5*(.3+life);
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.5+fract(seed*5.3)*3.5)*pr*(18./-mv.z);
        vA=(1.-life)*smoothstep(0.,.08,life);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: 'uniform float op;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.78,.48,vA*op*smoothstep(.5,0.,d));}' });
  const dPts = new THREE.Points(dG, dMat); dPts.frustumCulled = false; hRoot.add(dPts);
  // линии скорости
  const SN = 26, sG = new THREE.BufferGeometry(), sP = new Float32Array(SN * 6), sSeed = [];
  for (let i = 0; i < SN; i++) sSeed.push([Math.random(), Math.random(), Math.random()]);
  sG.setAttribute('position', new THREE.BufferAttribute(sP, 3));
  const speed = new THREE.LineSegments(sG, new THREE.LineBasicMaterial({ color: 0xffd39a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); speed.frustumCulled = false; hRoot.add(speed);
  // ---------- мир вокруг коня: небо, слои гор, степь, трава ----------
  const SPEED = 22;                    // скорость земли (единиц/с) под галоп
  const hFogC = new THREE.Color('#b9774a');
  hScene.fog = new THREE.Fog(hFogC, 60, 330);
  const hSun = new THREE.Vector3(.36, .035, -.93).normalize();
  hScene.add(new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: hSun } },
    vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vP;uniform vec3 sun;void main(){float h=vP.y;
      vec3 top=vec3(.06,.06,.11),mid=vec3(.34,.22,.26),hor=vec3(1.,.6,.32);
      vec3 c=mix(hor,mid,smoothstep(.0,.2,h));c=mix(c,top,smoothstep(.15,.6,h));
      float s=max(dot(vP,sun),0.);c+=vec3(1.,.6,.3)*pow(s,6.)*.5+vec3(1.,.85,.6)*pow(s,500.)*3.;
      gl_FragColor=vec4(c,1.);}` })));
  // слои гор (параллакс)
  const ridges = [];
  [[-260, 46, 1.2, '#8a5a48', '#d9a888', 1.1, 0], [-170, 26, 3.2, '#5a372a', '#b8754a', 1.8, 3], [-100, 11, 7, '#2e1d15', '#7d4828', 2.8, 7], [-55, 4.5, 14, '#170f0a', '#4a2a17', 4.5, 11]].forEach(([z, amp, spd, cBot, cTop, fr, sd]) => {
    const W = 520, N = 260, pos = [], col = [], idx = [];
    const cb = new THREE.Color(cBot), ct = new THREE.Color(cTop), cs = new THREE.Color('#f3e2d0');
    const hAt = x => { const u = x / W * Math.PI * 2; let y = 0; for (let k = 1; k <= 5; k++) y += Math.sin(u * k * fr + sd * k * 1.7) / k + Math.cos(u * (k * 2 + 1) * fr - sd) / (k * 3); const base = amp * (.55 + .45 * y / 1.6) + amp * .35 * ridged(x * .02 + sd, z * .01, 4);
      if (z < -150) { const r = ridged(x * .028 + sd * 3.1, sd, 6); return amp * (.25 + 1.05 * Math.pow(r, 1.6)) + base * .25; }
      return base; };
    for (let i = 0; i <= N; i++) { const x = -W / 2 + W * i / N, y = Math.max(2, hAt(x)); pos.push(x, y, 0, x, -10, 0);
      const snow = z < -200 && y > amp * .62 ? cs : (z < -150 && y > amp * .8 ? cs : ct); col.push(snow.r, snow.g, snow.b, cb.r, cb.g, cb.b);
      if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });
    const grp = new THREE.Group(); const a = new THREE.Mesh(g, mat), b = new THREE.Mesh(g, mat); b.position.x = W; grp.add(a, b); grp.position.z = z; grp.position.y = -1; hScene.add(grp);
    ridges.push({ grp, W, spd });
  });
  // степь — бесконечная земля
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 420, 1, 1), new THREE.ShaderMaterial({ fog: false,
    uniforms: { tm: { value: 0 }, fogC: { value: hFogC }, sp: { value: SPEED }, cam: { value: hCam.position } },
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 vW;uniform float tm,sp;uniform vec3 fogC,cam;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){vec2 p=vW.xz;p.x+=tm*sp;
        float g=n(p*vec2(.08,.35))*.6+n(p*vec2(.4,1.6))*.4;
        vec3 c=mix(vec3(.07,.05,.03),vec3(.2,.12,.06),g);
        float d=length(cam-vW);
        float glint=pow(max(0.,1.-abs(vW.x-cam.x*.2)/140.),3.)*smoothstep(10.,160.,-vW.z+20.);
        c+=vec3(1.,.55,.25)*glint*.35*(.5+g);
        c=mix(c,fogC,smoothstep(30.,230.,d));
        gl_FragColor=vec4(c,1.);}` }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -150); hScene.add(ground);
  // трава, пролетающая мимо
  const GN = mobile ? 1400 : 2800;
  const bladeG = new THREE.BufferGeometry();
  bladeG.setAttribute('position', new THREE.Float32BufferAttribute([-.03, 0, 0, .03, 0, 0, 0, 1, 0], 3));
  const off = new Float32Array(GN * 4);
  for (let i = 0; i < GN; i++) { const z = 14 - Math.pow(Math.random(), 1.4) * 60; off.set([Math.random() * 140 - 70, z, .3 + Math.random() * .75, Math.random()], i * 4); }
  const ig = new THREE.InstancedBufferGeometry(); ig.index = null; ig.setAttribute('position', bladeG.attributes.position); ig.setAttribute('off', new THREE.InstancedBufferAttribute(off, 4)); ig.instanceCount = GN;
  const grass = new THREE.Mesh(ig, new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, transparent: true,
    uniforms: { tm: { value: 0 }, sp: { value: SPEED }, fogC: { value: hFogC } },
    vertexShader: `attribute vec4 off;uniform float tm,sp;varying float vY,vD;
      void main(){vec3 p=position;float H=off.z;p.y*=H;p.x*=1.+off.w;
        float x=mod(off.x-tm*sp+70.,140.)-70.;
        p.x+=x+p.y*p.y*(.25+.25*sin(tm*3.+off.w*20.))-p.y*.35;p.z+=off.y;
        vY=position.y;vec4 mv=modelViewMatrix*vec4(p,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 fogC;varying float vY,vD;void main(){vec3 c=mix(vec3(.05,.035,.02),vec3(1.,.66,.32),pow(vY,2.2)*.9);
      c=mix(c,fogC,smoothstep(25.,80.,vD));gl_FragColor=vec4(c,1.);}` }));
  grass.frustumCulled = false; hScene.add(grass);

  // лучи солнца за конём
  const rayTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.translate(256, 256);
    for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + Math.random() * .08, w = .012 + Math.random() * .03, L = 160 + Math.random() * 96;
      const g = x.createLinearGradient(0, 0, Math.cos(a) * L, Math.sin(a) * L); g.addColorStop(0, 'rgba(255,214,150,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, L, a - w, a + w); x.closePath(); x.fill(); }
    const g2 = x.createRadialGradient(0, 0, 0, 0, 0, 256); g2.addColorStop(0, 'rgba(255,230,180,.9)'); g2.addColorStop(.15, 'rgba(255,190,110,.35)'); g2.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = g2; x.fillRect(-256, -256, 512, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: rayTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  rays.renderOrder = -1; rays.material.fog = false; hScene.add(rays);
  const sunD = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); sunD.renderOrder = -1; hScene.add(sunD);
  // золотая пыль, срывающаяся с коня
  const TN = mobile ? 700 : 1400, tPos = new Float32Array(TN * 3), tVel = new Float32Array(TN * 3), tLife = new Float32Array(TN), tSize = new Float32Array(TN);
  for (let i = 0; i < TN; i++) { tLife[i] = 0; tSize[i] = Math.random(); }
  const tGeo = new THREE.BufferGeometry(); tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute('life', new THREE.BufferAttribute(tLife, 1)); tGeo.setAttribute('sz', new THREE.BufferAttribute(tSize, 1));
  const tPts = new THREE.Points(tGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { pr: { value: renderer.getPixelRatio() } },
    vertexShader: 'attribute float life,sz;uniform float pr;varying float vL;void main(){vL=life;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(1.6+sz*3.4)*pr*(26./-mv.z)*(.5+life);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'varying float vL;void main(){float d=length(gl_PointCoord-.5);if(vL<=0.)discard;gl_FragColor=vec4(mix(vec3(1.,.55,.2),vec3(1.,.92,.7),vL),vL*smoothstep(.5,0.,d));}' }));
  tPts.frustumCulled = false; hScene.add(tPts);
  let tHead = 0; const mv = new THREE.Vector3(), mtv = new THREE.Vector3();
  function emitTrail(dt, e) {
    if (!mGeo || reduced) return;
    const base = mGeo.attributes.position, mts = mGeo.morphAttributes.position, inf = hMesh.morphTargetInfluences, n = base.count;
    const per = Math.floor((mobile ? 14 : 26) * e);
    for (let k = 0; k < per; k++) {
      const i = (Math.random() * n) | 0; mv.fromBufferAttribute(base, i);
      for (let t = 0; t < inf.length; t++) if (inf[t] > .001) { mtv.fromBufferAttribute(mts[t], i); mv.addScaledVector(mtv, inf[t]); }
      mv.applyMatrix4(hMesh.matrixWorld);
      // больше пыли с задней части (хвост, круп) и с верха (грива)
      if (mv.x > hLen * .1 && Math.random() < .7) continue;
      const p = tHead; tHead = (tHead + 1) % TN;
      tPos[p * 3] = mv.x; tPos[p * 3 + 1] = mv.y; tPos[p * 3 + 2] = mv.z;
      tVel[p * 3] = -(2.2 + Math.random() * 3.5); tVel[p * 3 + 1] = (Math.random() - .3) * .9; tVel[p * 3 + 2] = (Math.random() - .5) * 1.2;
      tLife[p] = 1;
    }
    for (let p = 0; p < TN; p++) { if (tLife[p] <= 0) continue; tLife[p] -= dt * (.45 + tSize[p] * .35);
      tPos[p * 3] += tVel[p * 3] * dt; tPos[p * 3 + 1] += tVel[p * 3 + 1] * dt; tPos[p * 3 + 2] += tVel[p * 3 + 2] * dt; tVel[p * 3 + 1] += .25 * dt; }
    tGeo.attributes.position.needsUpdate = true; tGeo.attributes.life.needsUpdate = true;
  }
  new GLTFLoader().load('models/horse.glb', gl => {
    const m = gl.scene.getObjectByProperty('type', 'Mesh');
    const geo = m.geometry;
    // габариты по реальной позе (база + первый кадр анимации)
    const base = geo.attributes.position, mt = geo.morphAttributes.position && geo.morphAttributes.position[0], rel = geo.morphTargetsRelative;
    const bb = new THREE.Box3(), tv = new THREE.Vector3();
    for (let i = 0; i < base.count; i++) { tv.fromBufferAttribute(base, i); if (mt) { if (rel) tv.add(new THREE.Vector3().fromBufferAttribute(mt, i)); else tv.fromBufferAttribute(mt, i); } bb.expandByPoint(tv); }
    const sz = new THREE.Vector3(); bb.getSize(sz);
    m.morphTargetInfluences[0] = 1;
    const s = 4.6 / sz.y;
    const mat = new THREE.MeshStandardMaterial({ color: 0x2b1b10, metalness: .82, roughness: .3, flatShading: true, envMapIntensity: 1.25 });
    mat.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
        vec3 nn=normalize(normal);float fr=pow(1.-clamp(dot(nn,normalize(vViewPosition)),0.,1.),2.4);
        gl_FragColor.rgb+=vec3(1.,.66,.32)*fr*1.35;
        float gid=fract(sin(dot(floor(nn*40.),vec3(12.9,78.2,37.7)))*43758.5);
        float tw=pow(max(0.,sin(uT*1.7+gid*40.)),40.);
        gl_FragColor.rgb+=vec3(1.,.85,.55)*tw*step(.82,gid)*1.4;`);
      sh.uniforms.uT = uT; sh.fragmentShader = 'uniform float uT;\n' + sh.fragmentShader;
    };
    m.material = mat; hMesh = m;
    wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffcf8a, wireframe: true, transparent: true, opacity: .11, blending: THREE.AdditiveBlending, depthWrite: false }));
    wire.morphTargetInfluences = m.morphTargetInfluences; wire.morphTargetDictionary = m.morphTargetDictionary; m.add(wire);
    const c = new THREE.Vector3(); bb.getCenter(c);
    const holder = new THREE.Group(); holder.add(gl.scene);
    gl.scene.scale.setScalar(s); gl.scene.position.set(-c.x * s, -bb.min.y * s, -c.z * s);
    const turn = new THREE.Group(); turn.add(holder); hRoot.add(turn);
    mGeo = geo;
    // отражение на глянцевой земле
    const rm = new THREE.MeshStandardMaterial({ color: 0x2b1b10, metalness: .9, roughness: .4, flatShading: true, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false });
    refl = new THREE.Mesh(geo, rm); refl.morphTargetInfluences = m.morphTargetInfluences; refl.morphTargetDictionary = m.morphTargetDictionary;
    const rg = new THREE.Group(); rg.scale.y = -1; const rh = new THREE.Group(); rh.scale.copy(gl.scene.scale); rh.position.copy(gl.scene.position); rh.add(refl); rg.add(rh);
    if (sz.z > sz.x) turn.rotation.y = Math.PI / 2;   // длинная ось → x
    turn.updateMatrixWorld(true);
    const pa = geo.attributes.position, v = new THREE.Vector3(); let hiX = 0, cnt = 0;
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (mt) { if (rel) v.add(tv.fromBufferAttribute(mt, i)); else v.fromBufferAttribute(mt, i); } if (v.y > bb.min.y + sz.y * .8) { v.applyMatrix4(m.matrixWorld); hiX += v.x; cnt++; } }
    if (cnt && hiX / cnt < 0) turn.rotation.y += Math.PI;   // голова → +x
    // реальная длина по x
    const box = new THREE.Box3().setFromObject(turn, true); hLen = box.max.x - box.min.x;
    shadow.scale.set(hLen * 1.1, hLen * .45, 1); glow.scale.set(hLen * 2.2, hLen * 1.1, 1); glow.position.y = .01;
    mixer = new THREE.AnimationMixer(gl.scene); mixer.clipAction(gl.animations[0]).play(); mixer.timeScale = reduced ? 0 : .62;
    hReady = performance.now(); hero3d.ok = true;
    console.log('horse', hLen.toFixed(2), (box.max.y - box.min.y).toFixed(2));
  });
  let hScroll = 0;
  function layoutHorse() {
    const w = canvas.clientWidth, h = canvas.clientHeight; hCam.aspect = w / h;
    // desktop: конь справа; mobile: конь в верхней половине
    if (portrait) hCam.setViewOffset(w, h, -w * .02, h * .19, w, h); else hCam.setViewOffset(w, h, -w * .27, h * .05, w, h);
    hCam.fov = portrait ? 34 : 26; hCam.updateProjectionMatrix();
  }
  hero3d = (tm, prog) => {
    if (!hMesh) return;
    const k = Math.min(1, (performance.now() - hReady) / 2200), e = 1 - Math.pow(1 - k, 3);
    const dt = Math.min(.05, (tm - (hero3d.last || tm))); hero3d.last = tm;
    mixer.update(dt); uT.value = tm;
    ground.material.uniforms.tm.value = tm; grass.material.uniforms.tm.value = tm;
    ridges.forEach(r => { r.grp.position.x = -((tm * r.spd) % r.W); });
    hMesh.updateMatrixWorld(); emitTrail(dt, e);
    // лучи всегда за конём, напротив камеры
    rays.position.copy(hSun).multiplyScalar(320); rays.scale.set(380, 380, 1); sunD.position.copy(hSun).multiplyScalar(318); sunD.scale.set(70, 70, 1); sunD.material.opacity = e; rays.material.opacity = (portrait ? .5 : .6) * e; rays.material.rotation = tm * .03;
    // камера облетает коня: медленно сама + от прокрутки
    const yaw = -.42 + Math.sin(tm * .18) * .07 + scrollK * .45 + sx * .12, R = portrait ? 31 : 28;
    hCam.position.set(Math.sin(yaw) * R, 2.6 + sy * -.6 + scrollK * 1.5 - (1 - e) * 1, Math.cos(yaw) * R + (1 - e) * 8);
    hCam.lookAt(0, 2.2, 0);
    hMesh.material.opacity = 1; hRoot.position.y = -(1 - e) * .4;
    dMat.uniforms.tm.value = tm; dMat.uniforms.L.value = hLen; dMat.uniforms.op.value = e;
    for (let i = 0; i < SN; i++) { const [a, b, c] = sSeed[i]; const life = (tm * (.6 + a * .5) + b * 7) % 1; const x = hLen * (1.6 - life * 4), y = .3 + c * 5, z = (a - .5) * hLen * 1.2 - 2, len = 1.5 + a * 3;
      sP.set([x, y, z, x + len, y, z], i * 6); }
    sG.attributes.position.needsUpdate = true; speed.material.opacity = .1 * e;
    renderer.render(hScene, hCam);
  };
  hero3d.layout = layoutHorse;

  // камера
  const base = new THREE.Vector3(0, 16, 84), look = new THREE.Vector3(0, 30, -120);
  let mx = 0, my = 0, sx = 0, sy = 0, scrollK = 0, running = true, portrait = false, t0 = performance.now();
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  addEventListener('scroll', () => { scrollK = Math.min(1, scrollY / innerHeight); }, { passive: true });
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; portrait = w / h < .8; cam.fov = portrait ? 46 : 48; cam.updateProjectionMatrix(); hero3d && hero3d.layout && hero3d.layout(); }
  addEventListener('resize', resize); resize();
  new IntersectionObserver(es => { running = es[0].isIntersecting; if (running) requestAnimationFrame(frame); }).observe(canvas);

  function frame(now) {
    if (!running) return;
    const tm = (now - t0) / 1000;
    const intro = reduced ? 1 : sstep(0, 4.2, tm);
    sx += (mx - sx) * .04; sy += (my - sy) * .04;
    const pz = portrait ? -34 : 0, py = portrait ? -3 : 0, ly = portrait ? -12 : 0;
    cam.position.set(base.x + sx * 10 + Math.sin(tm * .12) * 3, base.y + py - 8 * (1 - intro) + sy * -4 + scrollK * 16, base.z + pz + 40 * (1 - intro) - scrollK * 30);
    cam.lookAt(look.x + sx * 8 + (portrait ? 46 : 0), look.y + ly + scrollK * 4, look.z);
    const prog = reduced ? 1 : sstep(.8, 5.5, tm);
    m1.uniforms.prog.value = m2.uniforms.prog.value = prog;
    m1.uniforms.tm.value = tm;
    const u = prog < 1 ? prog : ((tm - 5.5) * .025) % 1;
    rider.position.copy(path.getPointAt(Math.max(.001, Math.min(.999, u)))).add(new THREE.Vector3(0, .9, 0));
    rider.material.opacity = .75 + .25 * Math.sin(tm * 6);
    dust.material.uniforms.tm.value = tm;
    if (!(hero3d && hero3d.ok)) renderer.render(scene, cam);
    hero3d && hero3d(tm, prog);
    if (!reduced || tm < .1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- топографическая карта маршрутов ---------- */
const MW = 800, MH = 640;
const field = (x, y) => { const nx = x / MW, ny = y / MH; return (1 - ny) * 1.15 + ridged(nx * 3.2 + 9, ny * 3.2 + 4, 5) * .9 + fbm(nx * 6, ny * 6, 3) * .12 - Math.exp(-Math.pow((nx - .66) / .05, 2)) * (1 - ny) * .35; };
const MROUTES = [
  [[150, 520], [120, 470], [175, 430], [235, 455], [230, 510], [150, 520]],
  [[150, 520], [215, 465], [270, 400], [320, 350], [300, 290], [345, 250]],
  [[150, 520], [260, 500], [380, 470], [470, 420], [520, 340], [540, 270], [585, 205]],
  [[150, 520], [230, 445], [300, 375], [395, 330], [455, 250], [470, 170], [560, 120], [650, 90]]];
const PEAKS = [[655, 82, '3 120'], [395, 140, '2 840'], [720, 230, '2 610']];
let mapEls = [];
function catmull(p) {
  let d = 'M' + p[0][0] + ' ' + p[0][1];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ',' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ',' + p2[0] + ' ' + p2[1];
  }
  return d;
}
function buildMap() {
  const svg = $('#topo'), NS = 'http://www.w3.org/2000/svg';
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const defs = el('defs', {});
  defs.innerHTML = '<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="vig" cx="40%" cy="45%" r="75%"><stop offset="60%" stop-color="#0f100d" stop-opacity="0"/><stop offset="100%" stop-color="#0c0d0b" stop-opacity=".9"/></radialGradient>';
  svg.appendChild(defs);
  // изолинии — marching squares
  const S = 10, cols = MW / S + 1, rows = MH / S + 1, F = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) F.push(field(i * S, j * S));
  const lev = []; for (let k = 0; k < 26; k++) lev.push(.2 + k * .075);
  lev.forEach((lv, k) => {
    let d = '';
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = F[j * cols + i], b = F[j * cols + i + 1], c = F[(j + 1) * cols + i + 1], e = F[(j + 1) * cols + i];
      const idx = (a > lv) | ((b > lv) << 1) | ((c > lv) << 2) | ((e > lv) << 3);
      if (idx === 0 || idx === 15) continue;
      const x = i * S, y = j * S, it = (p, q) => (lv - p) / (q - p);
      const T_ = [x + S * it(a, b), y], R_ = [x + S, y + S * it(b, c)], B_ = [x + S * it(e, c), y + S], L_ = [x, y + S * it(a, e)];
      const seg = { 1: [L_, T_], 2: [T_, R_], 3: [L_, R_], 4: [R_, B_], 5: [L_, T_, R_, B_], 6: [T_, B_], 7: [L_, B_], 8: [B_, L_], 9: [B_, T_], 10: [T_, R_, B_, L_], 11: [B_, R_], 12: [R_, L_], 13: [R_, T_], 14: [T_, L_] }[idx];
      for (let s = 0; s < seg.length; s += 2) d += 'M' + seg[s][0].toFixed(1) + ' ' + seg[s][1].toFixed(1) + 'L' + seg[s + 1][0].toFixed(1) + ' ' + seg[s + 1][1].toFixed(1);
    }
    svg.appendChild(el('path', { d, fill: 'none', stroke: '#efe6d6', 'stroke-opacity': k % 5 === 0 ? .26 : .1, 'stroke-width': k % 5 === 0 ? 1.1 : .7 }));
  });
  // река
  svg.appendChild(el('path', { d: catmull([[520, 640], [505, 560], [530, 480], [515, 400], [545, 320], [560, 250], [600, 180]]), fill: 'none', stroke: '#7fb4c9', 'stroke-opacity': .45, 'stroke-width': 2, 'stroke-dasharray': '1 0' }));
  svg.appendChild(el('rect', { width: MW, height: MH, fill: 'url(#vig)' }));
  // вершины
  PEAKS.forEach(([x, y, h]) => { svg.appendChild(el('path', { d: `M${x - 7} ${y + 6}L${x} ${y - 6}L${x + 7} ${y + 6}Z`, fill: '#efe6d6', 'fill-opacity': .75 })); const tx = el('text', { x: x + 12, y: y + 5, fill: '#cfc5b2', 'font-size': 13, 'font-family': 'JBM,monospace', 'letter-spacing': '1' }); tx.textContent = h + ' м'; svg.appendChild(tx); });
  // маршруты
  mapEls = MROUTES.map((p, i) => {
    const g = el('g', { style: 'cursor:pointer' });
    const hit = el('path', { d: catmull(p), fill: 'none', stroke: 'transparent', 'stroke-width': 26 });
    const base = el('path', { d: catmull(p), fill: 'none', stroke: '#d4a35b', 'stroke-opacity': .35, 'stroke-width': 1.6, 'stroke-dasharray': '3 6', 'stroke-linecap': 'round' });
    const hl = el('path', { d: catmull(p), fill: 'none', stroke: '#f1c987', 'stroke-width': 3.2, 'stroke-linecap': 'round', filter: 'url(#glow)', opacity: 0 });
    const end = p[p.length - 1], endC = el('circle', { cx: end[0], cy: end[1], r: 5, fill: '#0c0d0b', stroke: '#d4a35b', 'stroke-width': 1.6 });
    const num = el('text', { x: end[0] + 10, y: end[1] - 8, fill: '#d4a35b', 'font-size': 13, 'font-family': 'JBM,monospace' }); num.textContent = '0' + (i + 1);
    g.append(hit, base, hl, endC, num); g.addEventListener('click', () => selectRoute(i)); svg.appendChild(g);
    return { hl, base, endC, len: 0 };
  });
  // клуб
  const club = el('g', {});
  club.innerHTML = '<circle cx="150" cy="520" r="18" fill="#d4a35b" fill-opacity=".12"><animate attributeName="r" values="10;26;10" dur="2.6s" repeatCount="indefinite"/><animate attributeName="fill-opacity" values=".35;0;.35" dur="2.6s" repeatCount="indefinite"/></circle><circle cx="150" cy="520" r="7" fill="#f1c987"/>';
  const ct = el('text', { x: 172, y: 548, fill: '#efe6d6', 'font-size': 15, 'font-family': 'Prata,serif', id: 'clubLbl' }); club.appendChild(ct); svg.appendChild(club);
  const dot = el('circle', { r: 6, fill: '#fff3dc', filter: 'url(#glow)', id: 'mdot' }); svg.appendChild(dot);
  mapEls.forEach(m => { m.len = m.hl.getTotalLength(); m.hl.style.strokeDasharray = m.len; m.hl.style.strokeDashoffset = m.len; });
  highlightRoute(false);
  // бегущая точка
  let vis = false, t0 = 0;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(run); }).observe(svg);
  function run(tm) { if (!vis) return; const m = mapEls[cur]; const u = ((tm - hlT) / 1000 - 1.2) / 3.5; const k = u < 0 ? 0 : u % 1.15; const p = m.hl.getPointAtLength(Math.min(1, k) * m.len); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); dot.setAttribute('opacity', u < 0 ? 0 : k > 1 ? 0 : 1); if (!reduced) requestAnimationFrame(run); }
}
let hlT = 0;
function highlightRoute(anim) {
  hlT = performance.now();
  mapEls.forEach((m, i) => {
    const on = i === cur;
    m.hl.style.transition = 'none'; m.hl.style.strokeDashoffset = on && (!anim || reduced) ? 0 : m.len; m.hl.setAttribute('opacity', on ? 1 : 0);
    m.base.setAttribute('stroke-opacity', on ? .15 : .35); m.endC.setAttribute('fill', on ? '#d4a35b' : '#0c0d0b');
    if (on && anim && !reduced) { m.hl.getBoundingClientRect(); m.hl.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.2,.7,.1,1)'; m.hl.style.strokeDashoffset = 0; }
  });
}
function drawMapLabels() { const c = $('#clubLbl'); if (c) c.textContent = NAME.length > 16 ? t('club') : NAME; }

/* ---------- появление, счётчики, меню ---------- */
function counters(el) {
  const to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || ''; const s = performance.now();
  const step = n => { const k = Math.min(1, (n - s) / 1400); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.querySelectorAll('[data-count]').forEach(counters); io.unobserve(e.target); } }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
const nav = $('#nav'), mcta = $('#mcta');
addEventListener('scroll', () => { nav.classList.toggle('s', scrollY > 40); const b = $('#book').getBoundingClientRect(); mcta.classList.toggle('on', scrollY > innerHeight * .8 && !(b.top < innerHeight && b.bottom > 0)); }, { passive: true });

/* ---------- старт ---------- */
buildMap();
applyLang();
$$('.rv').forEach(e => io.observe(e));
if (!$('#statR').dataset.count && !R) $('#statR').dataset.count = '365';
initHero();
requestAnimationFrame(() => setTimeout(() => document.documentElement.classList.add('ready'), 120));
