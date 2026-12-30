const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const cut=(k,n)=>(Q.get(k)||'').replace(/[<>]/g,'').trim().slice(0,n);
const P={n:cut('n',38),wa:cut('wa',20).replace(/\D/g,''),r:parseFloat(cut('r',5).replace(',','.')),c:parseInt(cut('c',7).replace(/\D/g,'')),a:cut('a',90),ig:cut('ig',40).replace(/[^\w.]/g,'')};
if(!/^7\d{10}$/.test(P.wa))P.wa='';if(!(P.r>=1&&P.r<=5))P.r=0;if(!(P.c>0))P.c=0;
const X={ru:{
n:'Ваше агентство',skip:'К оценке квартиры',n1:'Оценка',n2:'Документы',n3:'Отзывы',n4:'Адрес',
h1:'Продадим вашу квартиру',lead:'Берём на себя оценку, документы, показы и сделку. Вы передаёте ключи.',cta:'Узнать цену',cta2:'Как мы продаём',
rate:(r,c)=>`${r} из 5 в 2ГИС`+(c?`, оценок: ${c}`:''),tag:'Ваша квартира',
pH:'Сколько стоит ваша квартира?',pP:'Двигайте этаж: вид из окна поднимется вместе с вами.',f1:'Комнаты',f2:'Этаж',f3:'Район',f4:'Площадь, м²',f5:'Как к вам обращаться',send:'Отправить в WhatsApp',ok:'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.',
fl:f=>f>15?'16 и выше':f+' этаж',ds:['Алатауский','Алмалинский','Ауэзовский','Бостандыкский','Жетысуский','Медеуский','Наурызбайский','Турксибский'],pick:'Выберите',
msg:o=>`Здравствуйте! Хочу узнать цену своей квартиры.\n\nКомнаты: ${o.r}\nЭтаж: ${o.f}`+(o.d?`\nРайон: ${o.d}`:'')+(o.a?`\nПлощадь: ${o.a} м²`:'')+(o.n?`\n\nМеня зовут ${o.n}.`:''),
st:[['Шаг 1','Ставим верную цену','Сравниваем с реальными продажами в вашем доме и рядом. Завышенная цена держит квартиру месяцами, заниженная забирает ваши деньги.'],['Шаг 2','Готовим документы','Проверяем права, долги и обременения до первого показа, чтобы сделка не сорвалась на полпути.'],['Шаг 3','Показываем сами','Отвечаем на звонки, отсеиваем случайных людей и приводим тех, кто готов покупать.'],['Шаг 4','Вы передаёте ключи','Агент рядом на сделке до последней подписи и до момента, когда деньги у вас.']],
say:'Вам остаётся два дела: согласиться с ценой и отдать ключи.',
cH:'Продавать самому или с агентством',c1:'Сами',c2:'С нами',cmp:[['Цена','По объявлениям соседей','По реальным сделкам рядом'],['Звонки','Весь день, в том числе от перекупщиков','Принимаем мы'],['Показы','Подстраиваете работу и выходные','Проводит агент'],['Документы','Разбираетесь по ходу сделки','Проверены до первого показа'],['Торг','Один на один с покупателем','Ведёт агент, решаете вы']],
dH:'Что нужно именно вам',dP:'Выберите свою ситуацию.',dN:'Точный список агент назовёт после проверки квартиры.',dB:'Уточнить в WhatsApp',
cs:[['Обычная продажа',['Удостоверение личности собственника','Документ, по которому вы получили квартиру','Технический паспорт','Проверка: нет ли арестов и обременений']],['Купили в браке',['Документы на квартиру','Свидетельство о браке','Нотариальное согласие супруга или супруги']],['Квартира в ипотеке',['Документы на квартиру','Справка банка об остатке долга','Согласие банка на продажу или план закрытия долга']],['Получили в наследство',['Свидетельство о праве на наследство','Регистрация права на ваше имя','Согласие остальных наследников, если их несколько']],['Есть доля ребёнка',['Документы на квартиру','Свидетельство о рождении ребёнка','Разрешение органа опеки на сделку']]],dm:s=>`Здравствуйте! Хочу продать квартиру. Моя ситуация: ${s.toLowerCase()}. Какие документы нужны?`,
tH:'Кто продаст вашу квартиру',tP:'Здесь появятся фото и имена ваших агентов.',ppl:[['Имя агента','Продажа квартир'],['Имя агента','Новостройки и обмен'],['Имя юриста','Документы и сделка']],
rH:'Что говорят собственники',rP:'Это примеры. На их место встанут ваши отзывы из 2ГИС.',rB:'Отзывы в 2ГИС',big:c=>c?`из 5, оценок: ${c}`:'из 5 в 2ГИС',
rv:[['Сами продавали с весны, одни звонки от перекупщиков. Агент за день всё сфотографировал и сразу сказал честную цену.','Двухкомнатная, Ауэзовский район'],['Квартира была в ипотеке, я не знал, с чего начать. Всё решили с банком без меня, я приехал только подписать.','Однокомнатная, Бостандыкский район'],['Живём в другом городе. Показы шли без нас, после каждого присылали короткий отчёт.','Трёхкомнатная, Алмалинский район'],['Понравилось, что на сделке агент сам объяснил каждую бумагу маме, она пенсионерка.','Двухкомнатная, Медеуский район']],
sH:'Документы агентства',sP:'Здесь будут сканы ваших документов.',ct:[['Свидетельство','о регистрации агентства'],['Договор','на продажу квартиры'],['Сертификат','специалиста по недвижимости']],
oH:'Квартиры в продаже',oP:'Все объекты держим на Krisha и в Instagram. Там всегда свежие цены и фото.',
qH:'Частые вопросы',qa:[['Сколько стоят ваши услуги?','Комиссию фиксируем в договоре до начала работы. Условия вашего агентства будут здесь.'],['Сколько времени займёт продажа?','Зависит от района, состояния и цены. После оценки агент назовёт реальный срок для вашей квартиры.'],['Можно ли продать квартиру в ипотеке?','Да. Долг закрывают до сделки или во время неё по согласованию с банком. Порядок объясним заранее.'],['Я в другом городе. Это помеха?','Нет. Показы проведём без вас. Для подписания можно оформить нотариальную доверенность.'],['Нужно ли делать ремонт перед продажей?','Обычно хватает уборки и мелких исправлений. На осмотре скажем, на что стоит тратиться, а на что нет.']],
aH:'Приходите поговорить',adr:'Алматы, адрес вашего офиса',hrs:'Время работы вашего офиса',aB:'Построить маршрут',
eH:'Начнём с цены',eP:'Напишите адрес и количество комнат. Агент ответит в WhatsApp.',eB:'Написать агенту',em:'Здравствуйте! Хочу продать квартиру. Подскажите, с чего начать?',ft:'Агентство недвижимости, Алматы',
gH:'Так к вам придёт заявка',gP:'На готовом сайте это сообщение сразу откроется в вашем WhatsApp.',gX:'Понятно',ti:'Продать квартиру в Алматы'},
kz:{
n:'Сіздің агенттік',skip:'Пәтерді бағалауға өту',n1:'Бағалау',n2:'Құжаттар',n3:'Пікірлер',n4:'Мекенжай',
h1:'Пәтеріңізді сатып береміз',lead:'Бағалау, құжаттар, көрсету және мәміле бізден. Сіз тек кілтті тапсырасыз.',cta:'Бағасын білу',cta2:'Қалай сатамыз',
rate:(r,c)=>`2ГИС-те 5-тен ${r}`+(c?`, баға саны: ${c}`:''),tag:'Сіздің пәтеріңіз',
pH:'Пәтеріңіз қанша тұрады?',pP:'Қабатты жылжытыңыз: терезедегі көрініс сізбен бірге көтеріледі.',f1:'Бөлме саны',f2:'Қабат',f3:'Аудан',f4:'Көлемі, м²',f5:'Атыңыз кім',send:'WhatsApp-қа жіберу',ok:'Батырманы басу арқылы сіз жеке деректеріңізді өңдеуге келісесіз.',
fl:f=>f>15?'16 және жоғары':f+'-қабат',ds:['Алатау','Алмалы','Әуезов','Бостандық','Жетісу','Медеу','Наурызбай','Түрксіб'],pick:'Таңдаңыз',
msg:o=>`Сәлеметсіз бе! Пәтерімнің бағасын білгім келеді.\n\nБөлме саны: ${o.r}\nҚабаты: ${o.f}`+(o.d?`\nАуданы: ${o.d}`:'')+(o.a?`\nКөлемі: ${o.a} м²`:'')+(o.n?`\n\nМенің атым ${o.n}.`:''),
st:[['1-қадам','Дұрыс баға қоямыз','Үйіңіздегі және маңайдағы нақты сатылымдармен салыстырамыз. Тым жоғары баға пәтерді айлап ұстайды, төмен баға ақшаңызды алады.'],['2-қадам','Құжаттарды дайындаймыз','Мәміле жарты жолда тоқтамауы үшін құқықты, қарызды және ауыртпалықты алдын ала тексереміз.'],['3-қадам','Өзіміз көрсетеміз','Қоңырауларға жауап береміз, кездейсоқ адамдарды іріктейміз, сатып алуға дайын адамды әкелеміз.'],['4-қадам','Сіз кілтті тапсырасыз','Агент соңғы қолға дейін және ақша қолыңызға тигенше жаныңызда болады.']],
say:'Сізге екі-ақ іс қалады: бағаға келісу және кілтті беру.',
cH:'Өзіңіз сатасыз ба, әлде агенттікпен бе',c1:'Өзіңіз',c2:'Бізбен',cmp:[['Баға','Көршілердің хабарландыруы бойынша','Маңайдағы нақты мәмілелер бойынша'],['Қоңыраулар','Күні бойы, алыпсатарлар да бар','Біз қабылдаймыз'],['Көрсету','Жұмыс пен демалысты соған бейімдейсіз','Агент өткізеді'],['Құжаттар','Мәміле барысында анықтайсыз','Алғашқы көрсетуге дейін тексерілген'],['Саудаласу','Сатып алушымен жалғыз','Агент жүргізеді, шешім сізде']],
dH:'Сізге нақты не керек',dP:'Жағдайыңызды таңдаңыз.',dN:'Нақты тізімді агент пәтерді тексерген соң айтады.',dB:'WhatsApp арқылы нақтылау',
cs:[['Қарапайым сату',['Меншік иесінің жеке куәлігі','Пәтерге құқық беретін құжат','Техникалық паспорт','Тексеру: тыйым немесе ауыртпалық бар ма']],['Некеде сатып алынған',['Пәтер құжаттары','Неке туралы куәлік','Жұбайдың нотариус куәландырған келісімі']],['Пәтер ипотекада',['Пәтер құжаттары','Қарыз қалдығы туралы банк анықтамасы','Банктің сатуға келісімі немесе қарызды жабу жоспары']],['Мұраға қалған',['Мұраға құқық туралы куәлік','Құқықты өз атыңызға тіркеу','Мұрагер бірнешеу болса, қалғандарының келісімі']],['Баланың үлесі бар',['Пәтер құжаттары','Баланың туу туралы куәлігі','Қорғаншылық органының мәмілеге рұқсаты']]],dm:s=>`Сәлеметсіз бе! Пәтерімді сатқым келеді. Жағдайым: ${s.toLowerCase()}. Қандай құжаттар керек?`,
tH:'Пәтеріңізді кім сатады',tP:'Мұнда агенттеріңіздің фотосы мен аты болады.',ppl:[['Агенттің аты','Пәтер сату'],['Агенттің аты','Жаңа үйлер және айырбас'],['Заңгердің аты','Құжаттар және мәміле']],
rH:'Пәтер иелері не дейді',rP:'Бұл мысалдар. Орнына 2ГИС-тегі өз пікірлеріңіз қойылады.',rB:'2ГИС-тегі пікірлер',big:c=>c?`5-тен, баға саны: ${c}`:'5-тен, 2ГИС',
rv:[['Көктемнен бері өзіміз саттық, тек алыпсатарлар қоңырау шалды. Агент бір күнде суретке түсіріп, бірден әділ бағасын айтты.','Екі бөлмелі, Әуезов ауданы'],['Пәтер ипотекада еді, неден бастарымды білмедім. Банкпен өздері шешті, мен тек қол қоюға бардым.','Бір бөлмелі, Бостандық ауданы'],['Басқа қалада тұрамыз. Пәтерді бізсіз көрсетті, әр көрсетуден кейін қысқа есеп жіберіп отырды.','Үш бөлмелі, Алмалы ауданы'],['Мәміле кезінде агент зейнеткер анама әр қағазды өзі түсіндіріп берді.','Екі бөлмелі, Медеу ауданы']],
sH:'Агенттік құжаттары',sP:'Мұнда құжаттарыңыздың сканы болады.',ct:[['Куәлік','агенттікті тіркеу туралы'],['Шарт','пәтерді сатуға'],['Сертификат','жылжымайтын мүлік маманы']],
oH:'Сатылымдағы пәтерлер',oP:'Барлық пәтер Krisha мен Instagram-да. Онда баға мен фото әрқашан жаңа.',
qH:'Жиі қойылатын сұрақтар',qa:[['Қызметіңіз қанша тұрады?','Комиссияны жұмыс басталғанға дейін шартта бекітеміз. Агенттігіңіздің шарттары осында болады.'],['Сату қанша уақыт алады?','Ауданға, жағдайына және бағасына байланысты. Бағалаудан кейін агент нақты мерзімді айтады.'],['Ипотекадағы пәтерді сатуға бола ма?','Иә. Қарыз мәмілеге дейін немесе мәміле кезінде банкпен келісіп жабылады. Тәртібін алдын ала түсіндіреміз.'],['Басқа қаладамын. Бұл кедергі ме?','Жоқ. Пәтерді сізсіз көрсетеміз. Қол қою үшін нотариаттық сенімхат жасауға болады.'],['Сатар алдында жөндеу керек пе?','Көбіне тазалық пен ұсақ түзетулер жеткілікті. Қарап шыққан соң неге ақша жұмсау керегін айтамыз.']],
aH:'Келіңіз, сөйлесейік',adr:'Алматы, кеңсеңіздің мекенжайы',hrs:'Кеңсеңіздің жұмыс уақыты',aB:'Бағыт құру',
eH:'Бағадан бастайық',eP:'Мекенжай мен бөлме санын жазыңыз. Агент WhatsApp-та жауап береді.',eB:'Агентке жазу',em:'Сәлеметсіз бе! Пәтерімді сатқым келеді. Неден бастаймыз?',ft:'Жылжымайтын мүлік агенттігі, Алматы',
gH:'Өтінім сізге осылай келеді',gP:'Дайын сайтта бұл хабарлама бірден WhatsApp-та ашылады.',gX:'Түсінікті',ti:'Алматыда пәтер сату'}};
let L=cut('l',2)==='kz'?'kz':'ru',t=X[L],rooms=2,floor=9,cs=0,sc=null;
const el=(g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;return e;},fill=(s,a)=>$(s).replaceChildren(...a);
const wl=m=>P.wa?`https://wa.me/${P.wa}?text=${encodeURIComponent(m)}`:'';
const send=m=>{if(P.wa)window.open(wl(m),'_blank','noopener');else{$('#dg .bub').textContent=m;$('#dg').showModal();}};
const link=(a,m)=>{a.dataset.m=m;a.href=wl(m)||'#price';};
for(const s of['#wa','.sheet .b'])$(s).addEventListener('click',e=>{if(!P.wa){e.preventDefault();send(e.currentTarget.dataset.m);}});
$('#dg button').onclick=()=>$('#dg').close();
const agent=i=>`<img src="i/a${i}.webp" alt="" loading="lazy" width="600" height="600">`;
const seal=i=>[`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#a8502f" stroke-width="3"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="33"/><path d="M30 62V46l20-15 20 15v16z M44 62V51h12v11"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#27408f" stroke-width="4" stroke-linecap="round"><path d="M10 70c14-44 24-46 24-22S22 82 34 66s14-30 20-22-6 28 8 18 12-20 28-16"/><path stroke="#cdd4e2" stroke-width="2" d="M8 86h84"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#a8502f" stroke-width="3"><path d="M34 60 26 94l24-12 24 12-8-34"/><path fill="#fffdf8" d="M50 6l9 9 13-2 2 13 11 7-6 12 6 12-11 7-2 13-13-2-9 9-9-9-13 2-2-13-11-7 6-12-6-12 11-7 2-13 13 2z"/><path d="M37 45l9 10 18-20"/></g></svg>`][i];
function sheet(flip){const[h,li]=t.cs[cs];$('.sheet h3').textContent=h;fill('.sheet ul',li.map(x=>el('li',x)));link($('.sheet .b'),t.dm(h));$$('#cs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cs));if(flip){const s=$('.sheet');s.classList.remove('fl2');void s.offsetWidth;s.classList.add('fl2');}}
function text(){t=X[L];document.documentElement.lang=L==='kz'?'kk':'ru';document.title=(P.n?P.n+'. ':'')+t.ti;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$$('[data-n]').forEach(e=>e.textContent=P.n||t.n);
 $$('#lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 if(P.r){$('#rate').hidden=false;$('#rate').textContent=t.rate(String(P.r).replace('.',','),P.c);const b=$('#big');b.hidden=false;b.replaceChildren(String(P.r).replace('.',','),el('small',t.big(P.c)));}
 const d=$('#ds'),v=d.selectedIndex;d.replaceChildren(...[t.pick,...t.ds].map((x,i)=>{const o=el('option',x);o.value=i?x:'';return o;}));d.selectedIndex=Math.max(0,v);
 fill('#rooms',[1,2,3,4].map(n=>{const b=el('button',n===4?'4+':n);b.type='button';b.setAttribute('aria-pressed',n===rooms);b.onclick=()=>{rooms=n;$$('#rooms button').forEach((q,i)=>q.setAttribute('aria-pressed',i===n-1));};return b;}));
 fl();fill('#steps',t.st.map(([a,b,c])=>{const l=el('li');l.append(el('b',a),el('h2',b),el('p',c));return l;}));stp=-2;
 $$('.tb .tr:not(.th)').forEach(e=>e.remove());$('.tb').append(...t.cmp.map(r=>{const w=el('div',null,'tr');w.setAttribute('role','row');r.forEach((x,i)=>{const s=el('span',x);s.setAttribute('role',i?'cell':'rowheader');if(i)s.dataset.h=i===1?t.c1:t.c2;w.append(s);});return w;}));
 fill('#cs',t.cs.map(([h],i)=>{const b=el('button',h);b.type='button';b.onclick=()=>{cs=i;sheet(1);if(innerWidth<761)$('.sheet').scrollIntoView({behavior:'smooth',block:'center'});};return b;}));sheet();
 fill('#ppl',t.ppl.map(([a,b],i)=>{const l=el('li');l.innerHTML=agent(i);const w=el('div');w.append(el('h3',a),el('p',b));l.append(w);return l;}));
 fill('#rv',t.rv.map(([a,b])=>{const l=el('li');l.append(el('p',a),el('span',b));return l;}));
 fill('#ct',t.ct.map(([a,b],i)=>{const l=el('li');l.innerHTML=seal(i);l.append(el('h3',a),el('p',b));return l;}));
 fill('#faq',t.qa.map(([a,b])=>{const e=el('details');e.append(el('summary',a),el('p',b));return e;}));
 $('#adr').textContent=P.a||t.adr;link($('#wa'),t.em);sc&&sc.name(P.n||t.n);}
function fl(){$('#fo').textContent=t.fl(floor);$('#fr').value=floor;$('#fr').style.setProperty('--v',(floor-1)/15*100+'%');$('#fr').setAttribute('aria-valuetext',t.fl(floor));}
$('#fr').oninput=e=>{floor=+e.target.value;fl();lgo();};
$$('#lg button').forEach(b=>b.onclick=()=>{L=b.dataset.l;text();});
$('#fm').onsubmit=e=>{e.preventDefault();send(t.msg({r:rooms===4?'4+':rooms,f:floor>15?'16+':floor,d:$('#ds').value,a:$('#ar').value.replace(/[^\d.,]/g,''),n:$('#wn').value.trim()}));};
const g='https://2gis.kz/almaty/search/'+encodeURIComponent([P.n||(P.a?'':'агентство недвижимости'),P.a].filter(Boolean).join(' '));$('#gis').href=$('#way').href=g;if(P.ig)$('#ig').href='https://www.instagram.com/'+P.ig+'/';
let stp=-2;const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
text();

/* фильм: кадры ведёт прокрутка, вступление идёт само */
const N=239,TG=__TAG__,cv=$('#cv'),g2=cv.getContext('2d',{alpha:false}),tg=$('#nt'),raw=new Map(),im=new Map(),FPS=30,IN=74,STOP=[104,144,184,238];
/* 239 отснятых кадров. В конце каждой сцены камера сама останавливается, плеер только листает. raw: сжатые, im: раскодированные */
let cur=0,aim=IN,path=[],last=0,acc=0,playing=false,busy=0,shown=-1;
const url=f=>`f6/${String(f).padStart(3,'0')}.webp`;
function route(){path=[];const d=aim-cur;if(!d)return;const D=Math.abs(d),k=d>0?(D>140?3:D>80?2:1):(D>60?5:3);for(let f=aim;d>0?f>cur:f<cur;f-=Math.sign(d)*k)path.unshift(f);}
function size(){const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,innerWidth<761?1.7:1.25),w=Math.round(r.width*k),h=Math.round(r.height*k);if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;g2.imageSmoothingQuality='medium';shown=-1;}}
function box(){const w=cv.width,h=cv.height,k=Math.max(w/540,h/960);return[(w-540*k)/2,(h-960*k)*.42,k];}
const dec=b=>self.createImageBitmap?createImageBitmap(b):new Promise((r,x)=>{const i=new Image(),u=URL.createObjectURL(b);i.onload=()=>{URL.revokeObjectURL(u);r(i);};i.onerror=x;i.src=u;});
/* раскодируем заранее то, что сейчас покажем */
function warm(){const w=[cur,...path.slice(0,18)];if(path.length<18)for(let f=aim+1;f<Math.min(N,aim+9);f++)w.push(f);
 const keep=new Set(w);for(const[i,m]of im)if(m&&!keep.has(i)&&im.size>34){m.close&&m.close();im.delete(i);}
 for(const i of w){if(busy>=4)break;if(im.has(i)||!raw.has(i))continue;im.set(i,null);busy++;dec(raw.get(i)).then(m=>im.set(i,m),()=>im.delete(i)).finally(()=>{busy--;});}}
const got=i=>im.get(i)||null;
/* название агентства ложится на кожу брелка в перспективе */
function quad(q,w,h){const[a,b,c,d]=q,dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,i=(dx1*dy3-dx3*dy1)/D;
 return`matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+i*d[0])/h,(d[1]-a[1]+i*d[1])/h,0,i/h,0,0,1,0,a[0],a[1],0,1].map(x=>+x.toFixed(9)).join()})`;}
function draw(){const m=got(cur);if(!m||shown===cur)return;shown=cur;const[x,y,k]=box();g2.drawImage(m,x,y,540*k,960*k);
 const q=TG[cur],o=q?Math.min(1,Math.max(0,(cur-216)/8)):0;tg.style.opacity=o;if(o){const u=cv.width/cv.clientWidth;tg.style.transform=quad(q.map(([a,b])=>[(x+a*540*k)/u,(y+b*960*k)/u]),505,200);}}
/* ровный шаг 30 кадров в секунду: на экране 60 Гц каждый кадр живёт ровно два обновления */
function loop(t){if(!playing)return;const dt=t-last;last=t;acc=Math.min(acc+dt,1000/FPS*2);warm();
 if(acc>=1000/FPS-3){if(path.length&&got(path[0])){cur=path.shift();acc=Math.max(0,acc-1000/FPS);draw();}else acc=1000/FPS;}
 if(shown!==cur)draw();window.__p=[cur,im.size];requestAnimationFrame(loop);}
const go=on=>{if(on&&!playing&&raw.size){playing=true;last=performance.now();requestAnimationFrame(loop);}else if(!on)playing=false;};
function name(n){const b=tg.firstElementChild;b.textContent=n;let z=96;do{z-=3;b.style.fontSize=z+'px';}while(z>22&&(b.scrollWidth>481||b.offsetHeight>176));}
sc={name};name(P.n||t.n);
const one=async i=>{for(let n=0;n<3;n++)try{const r=await fetch(url(i));if(!r.ok)throw 0;raw.set(i,await r.blob());return;}catch{await new Promise(r=>setTimeout(r,500*(n+1)));}};
async function pull(list){const q=list.filter(i=>!raw.has(i));await Promise.all(Array.from({length:8},async()=>{while(q.length)await one(q.shift());}));}
const how=$('#how'),price=$('#price'),day=$('#day'),hd=$('#hd'),fab=$('#fab');let vis=true,ready=false;
function scroll(){const y=scrollY,h=innerHeight,p0=price.offsetTop,p1=how.offsetTop,len=how.offsetHeight-h;
 const s=Math.min(.999,Math.max(0,(y-p1)/len)),c=Math.floor(s*4),st=y<p1-h*.35?-1:c,k=y>p1+len+h*.2?-1:st;
 const to=st<0?IN:STOP[st];if(to!==aim){aim=to;route();}if(red){cur=aim;path=[];}
 if(k!==stp){stp=k;$$('#steps li').forEach((e,j)=>e.classList.toggle('on',j===k));}
 const on=y<day.offsetTop+10;if(on!==vis){vis=on;}if(ready)go(vis&&!document.hidden);
 hd.classList.toggle('on',y>day.offsetTop+h*.98);
 hd.style.visibility=innerWidth<761&&y<p1-h*.3&&y>p0+h*.35?'hidden':'visible';
 fab.classList.toggle('on',y>day.offsetTop+h*.7&&y<document.documentElement.scrollHeight-h*1.6);}
addEventListener('scroll',scroll,{passive:true});document.addEventListener('visibilitychange',scroll);
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target);}}),{threshold:.14});
$$('#cmp,#papers,#team,.rh,#certs,.ob,.qa,.end').forEach(e=>{e.classList.add('rv');io.observe(e);});
$('#ct').addEventListener('pointermove',e=>{const l=e.target.closest('li');if(!l||e.pointerType!=='mouse'||red)return;const r=l.getBoundingClientRect();l.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*22}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*16}deg)`;});
$('#ct').addEventListener('pointerout',e=>{const l=e.target.closest('li');if(l)l.style.transform='';});
(async()=>{size();const all=Array.from({length:N},(_,i)=>i),a=all.slice(0,IN+1);
 if(red){cur=IN;await pull([IN,...STOP]);setInterval(()=>{if(vis){warm();draw();}},120);document.documentElement.classList.add('rd');ready=false;scroll();window.__ok=1;return;}
 const first=pull(a);await new Promise(r=>{const t=setInterval(()=>{if(raw.size>=26||raw.size>=a.length){clearInterval(t);r();}},40);});
 route();warm();while(!got(0))await new Promise(r=>setTimeout(r,20));
 ready=true;draw();document.documentElement.classList.add('rd');scroll();
 await first;await pull(all);window.__ok=1;})();
/* вид из окна: лифт едет к выбранному этажу */
const vw=$('#vw'),v2=vw.getContext('2d',{alpha:false}),VR=[],lift={k:0,v:0,on:false,s:-1};
const vk=()=>(floor-1)*3;
function vdraw(){const k=Math.round(lift.k),m=VR[k];if(!m||k===lift.s)return;lift.s=k;const r=Math.min(devicePixelRatio||1,2),w=Math.round(vw.clientWidth*r),h=Math.round(vw.clientHeight*r);if(vw.width!==w||vw.height!==h){vw.width=w;vw.height=h;}
 const z=Math.max(w/640,h/360);v2.drawImage(m,(w-640*z)/2,(h-360*z)*.55,640*z,360*z);$('#vf').textContent=Math.floor(k/3)+1;}
let vl=0;function ride(t){const dt=Math.min(.034,(t-vl)/1e3);vl=t;const d=vk()-lift.k,want=Math.sign(d)*Math.min(30,Math.sqrt(Math.abs(d)*70));lift.v+=Math.max(-110*dt,Math.min(110*dt,want-lift.v));
 let n=lift.k+lift.v*dt;if((vk()-n)*d<=0||(Math.abs(d)<.25&&Math.abs(lift.v)<6)){n=vk();lift.v=0;}lift.k=n;vdraw();if(n!==vk())requestAnimationFrame(ride);else lift.on=false;}
function lgo(){if(!VR.length)return;if(red){lift.k=vk();vdraw();return;}if(!lift.on){lift.on=true;vl=performance.now();requestAnimationFrame(ride);}}
new IntersectionObserver((a,o)=>{if(!a.some(e=>e.isIntersecting))return;o.disconnect();
 Promise.all(Array.from({length:46},(_,k)=>new Promise(r=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>r(i));i.onerror=()=>r(null);i.src=`v/${String(k).padStart(2,'0')}.webp`;}))).then(l=>{VR.push(...l);if(red)lift.k=vk();vdraw();
  new IntersectionObserver((a,q)=>{if(a.some(e=>e.intersectionRatio>.6)){q.disconnect();lgo();}},{threshold:.61}).observe(vw);lift.ready=1;});
},{rootMargin:'900px'}).observe(vw);
let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ow||!matchMedia('(pointer:coarse)').matches){ow=innerWidth;size();draw();lift.s=-1;vdraw();}scroll();});scroll();
