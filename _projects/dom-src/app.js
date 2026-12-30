const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const cut=(k,n)=>(Q.get(k)||'').replace(/[<>]/g,'').trim().slice(0,n);
const P={n:cut('n',38),wa:cut('wa',20).replace(/\D/g,''),r:parseFloat(cut('r',5).replace(',','.')),c:parseInt(cut('c',7).replace(/\D/g,'')),a:cut('a',90),ig:cut('ig',40).replace(/[^\w.]/g,'')};
if(!/^7\d{10}$/.test(P.wa))P.wa='';if(!(P.r>=1&&P.r<=5))P.r=0;if(!(P.c>0))P.c=0;
const RATE=[130,180,230]; /* тыс. ₸ за м², пример */
const X={ru:{
n:'Ваша компания',skip:'К расчёту дома',n1:'Расчёт',n2:'Что входит',n3:'Отзывы',n4:'Адрес',
h1:'Построим дом под ключ',lead:'Проект, фундамент, стены, крыша и отделка в одних руках. Вы въезжаете.',cta:'Рассчитать дом',cta2:'Как мы строим',
rate:(r,c)=>`${r} из 5 в 2ГИС`+(c?`, оценок: ${c}`:''),
pH:'Сколько будет стоить ваш дом?',pP:'Меняйте площадь и фасад: цена и дом изменятся сразу.',f2:'Площадь дома',f1:'Комплектация',f3:'Фасад',f4:'Участок',f5:'Как к вам обращаться',send:'Отправить в WhatsApp',ok:'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.',
pk:['Коробка','Предчистовая','Под ключ'],fc:['Светлый кирпич','Графит','Красный кирпич'],pl:['Есть','Пока ищу'],m2:a=>a+' м²',mln:x=>x+' млн ₸',ex:r=>`Пример: ${r} ₸ за м². На вашем сайте будут ваши цены.`,
msg:o=>`Здравствуйте! Хочу построить дом.\n\nПлощадь: ${o.a} м²\nКомплектация: ${o.p}\nФасад: ${o.f}\nУчасток: ${o.u}\nРасчёт на сайте: примерно ${o.s}`+(o.n?`\n\nМеня зовут ${o.n}.`:''),
st:[['Проект','Сначала видите, потом строим','Каждая комната, лестница и окно показаны до первого блока. Передумать на бумаге ничего не стоит.'],['Фундамент и стены','Показываем, что внутри','Бетон, утепление, блок, кирпич. Каждый слой вы видите до того, как его закроют.'],['Крыша, окна, инженерия','Дом закрыт, в нём тепло','Ставим кровлю и окна, разводим электрику, воду и отопление.'],['Сдача','Вы открываете дверь','Проходим весь дом вместе с вами, подписываем акт и отдаём ключи.']],
say:'Дом строят один раз. Поэтому спрашивайте о каждом слое.',
vH:'Пройдитесь по дому',vP:'Пример проекта: два этажа, гараж и терраса.',v:['Первый этаж','Второй этаж'],vr:[['Кухня-гостиная с выходом на террасу','Спальня для гостей или родителей','Санузел и лестница','Гараж с отдельным входом'],['Главная спальня с окном во всю стену','Детская','Ванная с окном','Кабинет или гардеробная']],
dH:'Что входит в цену',dP:'Выберите комплектацию.',dN:r=>`Пример цены: от ${r} ₸ за м². Точную смету даём после проекта.`,dB:'Уточнить в WhatsApp',
cs:[['Коробка',['Фундамент с утеплением','Стены, перекрытия, лестница','Крыша с водостоком','Дом готов к окнам и инженерии']],['Предчистовая',['Всё, что есть в коробке','Окна, входная дверь, фасад','Электрика, вода, отопление','Штукатурка стен и стяжка пола']],['Под ключ',['Всё, что есть в предчистовой','Полы, стены, потолки','Сантехника, двери, свет','Можно заносить мебель']]],dm:s=>`Здравствуйте! Интересует комплектация «${s}». Что в неё входит и сколько это стоит?`,
rH:'Что говорят те, кто уже живёт',rP:'Это примеры. На их место встанут ваши отзывы из 2ГИС.',rB:'Отзывы в 2ГИС',big:c=>c?`из 5, оценок: ${c}`:'из 5 в 2ГИС',
rv:[['Боялись, что цена вырастет по ходу стройки. Смету закрепили в договоре, и доплачивали мы только за то, что сами добавили.','Дом 160 м², Каскелен'],['Живём в другом городе. Каждую неделю присылали фото, и утепление с проводкой мы видели до штукатурки.','Дом 120 м², Талгар'],['Попросили перенести окно, когда стены уже стояли. Не спорили, сразу посчитали и сделали.','Дом 185 м², Алматы'],['Первую зиму прожили спокойно: в доме тепло, углы сухие.','Дом 140 м², Бесагаш']],
sH:'Документы компании',sP:'Здесь будут сканы ваших документов.',ct:[['Лицензия','на строительно-монтажные работы'],['Договор','со сметой и сроками'],['Гарантия','на дом после сдачи']],
oH:'Наши дома',oP:'Фото и видео с каждой стройки выкладываем в Instagram.',
qH:'Частые вопросы',qa:[['Цена может вырасти во время стройки?','Стоимость и состав работ фиксируем в договоре. Если вы захотите что-то добавить, сначала согласуем цену.'],['Сколько времени занимает дом?','Зависит от площади, проекта и сезона. Точный срок назовём после расчёта и впишем в договор.'],['Можно ли строить зимой?','Многие работы идут и зимой. Что лучше сделать до морозов, подскажем после осмотра участка.'],['Участка пока нет. С чего начать?','С бюджета и площади. Подскажем, на что смотреть при выборе: грунт, уклон, подъезд, свет и вода.'],['Есть свой проект. Возьмётесь?','Да. Проверим его, посчитаем смету и скажем, что можно упростить без потери качества.']],
aH:'Приезжайте, покажем дома',adr:'Алматы, адрес вашего офиса',hrs:'Время работы вашего офиса',aB:'Построить маршрут',
eH:'Начнём с вашего участка',eP:'Напишите, где он находится и какой дом хотите. Ответим в WhatsApp.',eB:'Написать строителям',em:'Здравствуйте! Хочу построить дом. Подскажите, с чего начать?',ft:'Строительство домов, Алматы',
gH:'Так к вам придёт заявка',gP:'На готовом сайте это сообщение сразу откроется в вашем WhatsApp.',gX:'Понятно',ti:'Строительство домов под ключ в Алматы'},
kz:{
n:'Сіздің компания',skip:'Үйді есептеуге өту',n1:'Есептеу',n2:'Не кіреді',n3:'Пікірлер',n4:'Мекенжай',
h1:'Дайын үй салып береміз',lead:'Жоба, іргетас, қабырға, шатыр және әрлеу бір қолда. Сіз көшіп кіресіз.',cta:'Үйді есептеу',cta2:'Қалай саламыз',
rate:(r,c)=>`2ГИС-те 5-тен ${r}`+(c?`, баға саны: ${c}`:''),
pH:'Үйіңіз қанша тұрады?',pP:'Ауданы мен қасбетін өзгертіңіз: бағасы да, үй де бірден өзгереді.',f2:'Үйдің ауданы',f1:'Жинақ',f3:'Қасбет',f4:'Жер телімі',f5:'Атыңыз кім',send:'WhatsApp-қа жіберу',ok:'Батырманы басу арқылы сіз жеке деректеріңізді өңдеуге келісесіз.',
pk:['Қара құрылыс','Әрлеуге дайын','Толық дайын'],fc:['Ашық кірпіш','Графит','Қызыл кірпіш'],pl:['Бар','Іздеп жүрмін'],m2:a=>a+' м²',mln:x=>x+' млн ₸',ex:r=>`Мысал: м² үшін ${r} ₸. Сайтыңызда өз бағаңыз тұрады.`,
msg:o=>`Сәлеметсіз бе! Үй салдырғым келеді.\n\nАуданы: ${o.a} м²\nЖинақ: ${o.p}\nҚасбет: ${o.f}\nЖер телімі: ${o.u}\nСайттағы есеп: шамамен ${o.s}`+(o.n?`\n\nМенің атым ${o.n}.`:''),
st:[['Жоба','Алдымен көресіз, сосын саламыз','Әр бөлме, баспалдақ пен терезе бірінші блокқа дейін көрсетіледі. Қағазда өзгерту тегін.'],['Іргетас пен қабырға','Ішінде не барын көрсетеміз','Бетон, жылытқыш, блок, кірпіш. Әр қабатты жабылғанға дейін көресіз.'],['Шатыр, терезе, инженерия','Үй жабық, іші жылы','Шатыр мен терезені орнатамыз, электр, су және жылу жүргіземіз.'],['Тапсыру','Есікті өзіңіз ашасыз','Үйді бірге аралап шығамыз, актіге қол қоямыз және кілтті береміз.']],
say:'Үй бір рет салынады. Сондықтан әр қабатын сұраңыз.',
vH:'Үйді аралап көріңіз',vP:'Жоба мысалы: екі қабат, гараж және терраса.',v:['Бірінші қабат','Екінші қабат'],vr:[['Террасаға шығатын ас үй мен қонақ бөлме','Қонақтарға немесе ата-анаға жатын бөлме','Санторап пен баспалдақ','Бөлек кіретін гараж'],['Терезесі қабырғаны алып тұрған басты жатын бөлме','Балалар бөлмесі','Терезесі бар жуынатын бөлме','Кабинет немесе киім бөлмесі']],
dH:'Бағаға не кіреді',dP:'Жинақты таңдаңыз.',dN:r=>`Баға мысалы: м² үшін ${r} ₸-ден. Нақты смета жобадан кейін беріледі.`,dB:'WhatsApp арқылы нақтылау',
cs:[['Қара құрылыс',['Жылытылған іргетас','Қабырға, жабын, баспалдақ','Су ағары бар шатыр','Үй терезе мен инженерияға дайын']],['Әрлеуге дайын',['Қара құрылысқа кіретіннің бәрі','Терезе, кіреберіс есік, қасбет','Электр, су, жылу','Қабырға сылағы мен еден стяжкасы']],['Толық дайын',['Әрлеуге дайын жинақтағының бәрі','Еден, қабырға, төбе','Сантехника, есіктер, жарық','Жиһаз кіргізуге болады']]],dm:s=>`Сәлеметсіз бе! «${s}» жинағы қызықтырады. Оған не кіреді және қанша тұрады?`,
rH:'Тұрып жатқандар не дейді',rP:'Бұл мысалдар. Орнына 2ГИС-тегі өз пікірлеріңіз қойылады.',rB:'2ГИС-тегі пікірлер',big:c=>c?`5-тен, баға саны: ${c}`:'5-тен, 2ГИС',
rv:[['Құрылыс кезінде баға өсе ме деп қорықтық. Сметаны шартта бекітті, тек өзіміз қосқанға ғана үстеме төледік.','160 м² үй, Қаскелең'],['Басқа қалада тұрамыз. Апта сайын фото жіберді, жылытқыш пен сымды сылаққа дейін көрдік.','120 м² үй, Талғар'],['Қабырға тұрғанда терезені жылжытуды сұрадық. Дауласпай, бірден есептеп, жасап берді.','185 м² үй, Алматы'],['Бірінші қысты тыныш өткіздік: үй жылы, бұрыштары құрғақ.','140 м² үй, Бесағаш']],
sH:'Компания құжаттары',sP:'Мұнда құжаттарыңыздың сканы болады.',ct:[['Лицензия','құрылыс-монтаж жұмыстарына'],['Шарт','смета мен мерзімі көрсетілген'],['Кепілдік','тапсырылған үйге']],
oH:'Біздің үйлер',oP:'Әр құрылыстың фотосы мен видеосын Instagram-ға саламыз.',
qH:'Жиі қойылатын сұрақтар',qa:[['Құрылыс кезінде баға өсе ме?','Баға мен жұмыс құрамын шартта бекітеміз. Бірдеңе қосқыңыз келсе, алдымен бағасын келісеміз.'],['Үй қанша уақытта салынады?','Ауданына, жобасына және маусымға байланысты. Нақты мерзімді есептен кейін айтып, шартқа жазамыз.'],['Қыста салуға бола ма?','Көп жұмыс қыста да жүреді. Аязға дейін не істеген дұрыс екенін телімді көрген соң айтамыз.'],['Жер телімі әлі жоқ. Неден бастау керек?','Бюджет пен ауданнан. Таңдағанда неге қарау керегін айтамыз: топырақ, еңіс, кіреберіс жол, жарық пен су.'],['Өз жобам бар. Аласыздар ма?','Иә. Тексеріп, сметасын есептейміз және сапасын жоғалтпай нені жеңілдетуге болатынын айтамыз.']],
aH:'Келіңіз, үйлерді көрсетеміз',adr:'Алматы, кеңсеңіздің мекенжайы',hrs:'Кеңсеңіздің жұмыс уақыты',aB:'Бағыт құру',
eH:'Жер теліміңізден бастайық',eP:'Қай жерде екенін және қандай үй керегін жазыңыз. WhatsApp-та жауап береміз.',eB:'Құрылысшыларға жазу',em:'Сәлеметсіз бе! Үй салдырғым келеді. Неден бастаймыз?',ft:'Үй құрылысы, Алматы',
gH:'Өтінім сізге осылай келеді',gP:'Дайын сайтта бұл хабарлама бірден WhatsApp-та ашылады.',gX:'Түсінікті',ti:'Алматыда дайын үй салу'}};
let L=cut('l',2)==='kz'?'kz':'ru',t=X[L],area=160,pk=2,fc=0,pl=0,cs=2,vi=0,sc=null;
const el=(g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;return e;},fill=(s,a)=>$(s).replaceChildren(...a);
const wl=m=>P.wa?`https://wa.me/${P.wa}?text=${encodeURIComponent(m)}`:'';
const send=m=>{if(P.wa)window.open(wl(m),'_blank','noopener');else{$('#dg .bub').textContent=m;$('#dg').showModal();}};
const link=(a,m)=>{a.dataset.m=m;a.href=wl(m)||'#price';};
for(const s of['#wa','.sheet .b'])$(s).addEventListener('click',e=>{if(!P.wa){e.preventDefault();send(e.currentTarget.dataset.m);}});
$('#dg button').onclick=()=>$('#dg').close();
const seal=i=>[`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#b4441a" stroke-width="3"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="33"/><path d="M30 62V46l20-15 20 15v16z M44 62V51h12v11"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#23503f" stroke-width="4" stroke-linecap="round"><path d="M10 70c14-44 24-46 24-22S22 82 34 66s14-30 20-22-6 28 8 18 12-20 28-16"/><path stroke="#cbd3ca" stroke-width="2" d="M8 86h84"/></g></svg>`,`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#b4441a" stroke-width="3"><path d="M34 60 26 94l24-12 24 12-8-34"/><path fill="#fffdf8" d="M50 6l9 9 13-2 2 13 11 7-6 12 6 12-11 7-2 13-13-2-9 9-9-9-13 2-2-13-11-7 6-12-6-12 11-7 2-13 13 2z"/><path d="M37 45l9 10 18-20"/></g></svg>`][i];
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0'),RT=i=>nf(RATE[i]*1000);
function sheet(flip){const[h,li]=t.cs[cs];$('.sheet h3').textContent=h;fill('.sheet ul',li.map(x=>el('li',x)));$('.sheet .nt').textContent=t.dN(RT(cs));link($('.sheet .b'),t.dm(h));$$('#cs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cs));if(flip){const s=$('.sheet');s.classList.remove('fl2');void s.offsetWidth;s.classList.add('fl2');}}
const seg=(id,a,cur,fn)=>fill(id,a.map((x,i)=>{const b=el('button',x);b.type='button';b.setAttribute('aria-pressed',i===cur);b.onclick=()=>{$$(id+' button').forEach((q,j)=>q.setAttribute('aria-pressed',j===i));fn(i);};return b;}));
/* цена докручивается до нового значения */
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sum=()=>area*RATE[pk]/1000,ft=v=>t.mln((Math.round(v*10)/10).toFixed(1).replace('.',','));let shp=sum(),pr=0;
function price(){$('#fo').textContent=t.m2(area);$('#fr').value=area;$('#fr').style.setProperty('--v',(area-80)/220*100+'%');$('#fr').setAttribute('aria-valuetext',t.m2(area));$('#ex').textContent=t.ex(RT(pk));
 cancelAnimationFrame(pr);if(red){shp=sum();$('#sm').textContent=ft(shp);return;}let l=performance.now();(function go(n){const d=sum()-shp;shp+=d*Math.min(1,(n-l)/90);l=n;if(Math.abs(d)<.05)shp=sum();$('#sm').textContent=ft(shp);if(shp!==sum())pr=requestAnimationFrame(go);})(l);}
/* новый фасад наезжает на старый */
function face(i){fc=i;const w=$('#fv'),n=w.querySelector(`[data-i="${i}"]`);w.append(n);n.classList.remove('wp');void n.offsetWidth;n.classList.add('wp');}
function plan(i,mv){vi=i;$$('#pls button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));fill('#vr',t.vr[i].map(x=>el('li',x)));$$('#pv img').forEach((e,j)=>e.classList.toggle('on',j===i));$('#pv').classList.toggle('up',i===1);}
function text(){t=X[L];document.documentElement.lang=L==='kz'?'kk':'ru';document.title=(P.n?P.n+'. ':'')+t.ti;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$$('[data-n]').forEach(e=>e.textContent=P.n||t.n);
 $$('#lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 if(P.r){$('#rate').hidden=false;$('#rate').textContent=t.rate(String(P.r).replace('.',','),P.c);const b=$('#big');b.hidden=false;b.replaceChildren(String(P.r).replace('.',','),el('small',t.big(P.c)));}
 seg('#pk',t.pk,pk,i=>{pk=i;price();});seg('#fc',t.fc,fc,face);seg('#pl',t.pl,pl,i=>{pl=i;});price();
 fill('#steps',t.st.map(([a,b,c])=>{const l=el('li');l.append(el('b',a),el('h2',b),el('p',c));return l;}));stp=-2;
 fill('#pls',t.v.map((x,i)=>{const b=el('button',x);b.type='button';b.onclick=()=>plan(i,1);return b;}));plan(vi);
 fill('#cs',t.cs.map(([h],i)=>{const b=el('button',h);b.type='button';b.onclick=()=>{cs=i;sheet(1);if(innerWidth<761)$('.sheet').scrollIntoView({behavior:red?'auto':'smooth',block:'center'});};return b;}));sheet();
 fill('#rv',t.rv.map(([a,b])=>{const l=el('li');l.append(el('p',a),el('span',b));return l;}));
 fill('#ct',t.ct.map(([a,b],i)=>{const l=el('li');l.innerHTML=seal(i);l.append(el('h3',a),el('p',b));return l;}));
 fill('#faq',t.qa.map(([a,b])=>{const e=el('details');e.append(el('summary',a),el('p',b));return e;}));
 $('#adr').textContent=P.a||t.adr;link($('#wa'),t.em);sc&&sc.name(P.n||t.n);}
$('#fr').oninput=e=>{area=+e.target.value;price();};
$$('#lg button').forEach(b=>b.onclick=()=>{L=b.dataset.l;text();});
$('#fm').onsubmit=e=>{e.preventDefault();send(t.msg({a:area,p:t.pk[pk],f:t.fc[fc],u:t.pl[pl],s:ft(sum()),n:$('#wn').value.trim()}));};
const g='https://2gis.kz/almaty/search/'+encodeURIComponent([P.n||(P.a?'':'строительство домов под ключ'),P.a].filter(Boolean).join(' '));$('#gis').href=$('#way').href=g;if(P.ig)$('#ig').href='https://www.instagram.com/'+P.ig+'/';
let stp=-2;
text();

/* фильм: кадры ведёт прокрутка, вступление идёт само */
const N=224,TG=__TAG__,cv=$('#cv'),g2=cv.getContext('2d',{alpha:false}),tg=$('#nt'),raw=new Map(),im=new Map(),FPS=30,IN=71,STOP=[105,141,181,223];
/* 224 отснятых кадров. В конце каждой сцены камера сама останавливается, плеер только листает. raw: сжатые, im: раскодированные */
let cur=0,aim=IN,path=[],last=0,acc=0,playing=false,busy=0,shown=-1;
const url=f=>`k/${String(f).padStart(3,'0')}.webp`;
function route(){path=[];const d=aim-cur;if(!d)return;const D=Math.abs(d),k=d>0?(D>140?3:D>80?2:1):(D>60?5:3);for(let f=aim;d>0?f>cur:f<cur;f-=Math.sign(d)*k)path.unshift(f);}
function size(){const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,innerWidth<761?1.7:1.25),w=Math.round(r.width*k),h=Math.round(r.height*k);if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;g2.imageSmoothingQuality='medium';shown=-1;}}
function box(){const w=cv.width,h=cv.height,k=Math.max(w/540,h/960);const q=Math.min(1,Math.max(0,(cur-186)/28)),e=.5-.46*q*q*(3-2*q);return[(w-540*k)*e,(h-960*k)*vy(),k];}
/* на широком экране кадр режется по высоте: у каждой сцены своя середина */
const VY=[[0,.6],[71,.6],[105,.06],[141,.35],[181,.6],[223,.42]];function vy(){let i=1;while(i<5&&cur>VY[i][0])i++;const[a,x]=VY[i-1],[b,y]=VY[i],q=Math.min(1,Math.max(0,(cur-a)/(b-a)));return x+(y-x)*q*q*(3-2*q);}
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
 const q=TG[cur],o=q?Math.min(1,Math.max(0,(cur-196)/12)):0;tg.style.opacity=o;if(o){const u=cv.width/cv.clientWidth;tg.style.transform=quad(q.map(([a,b])=>[(x+a*540*k)/u,(y+b*960*k)/u]),700,360);}}
/* ровный шаг 30 кадров в секунду: на экране 60 Гц каждый кадр живёт ровно два обновления */
function loop(t){if(!playing)return;const dt=t-last;last=t;acc=Math.min(acc+dt,1000/FPS*2);warm();
 if(acc>=1000/FPS-3){if(path.length&&got(path[0])){cur=path.shift();acc=Math.max(0,acc-1000/FPS);draw();}else acc=1000/FPS;}
 if(shown!==cur)draw();window.__p=[cur,im.size];requestAnimationFrame(loop);}
const go=on=>{if(V){on?vd.paused&&play():vd.pause();return;}if(on&&!playing&&raw.size){playing=true;last=performance.now();requestAnimationFrame(loop);}else if(!on)playing=false;};
/* основной плеер: один видеофайл, 60 кадров в секунду, раскодирует сам телефон. Сцена доигрывает до своей остановки и ждёт.
   Если телефон запретил автозапуск (режим экономии), включается покадровый плеер выше */
const vd=$('#vd'),VS=[IN,...STOP],HO=12,slot=j=>2*VS[j]+HO*j;let V=!red,at=0,vj=0,to_=0,fading=0,tries=0;
function lay(){const w=vd.parentNode.clientWidth,W=cv.clientWidth,h=cv.clientHeight,k=Math.max(W/540,h/960),q=Math.min(1,Math.max(0,(at-186)/28)),e=.5-.46*q*q*(3-2*q),x=w-W+(W-540*k)*e,o=cur;cur=at;const y=(h-960*k)*vy();cur=o;
 vd.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(k*540/504).toFixed(5)})`;
 const i=Math.min(222,Math.max(182,Math.floor(at))),f=Math.min(1,Math.max(0,at-i)),op=at<200?0:Math.min(1,(at-200)/12);tg.style.opacity=op;
 if(op){const A=TG[i],B=TG[i+1];tg.style.transform=quad(A.map(([a,b],n)=>[x-(w-W)+(a+(B[n][0]-a)*f)*540*k,y+(b+(B[n][1]-b)*f)*960*k]),700,360);}}
const idx=t=>{const n=t*60;let j=0;while(j<4&&n>slot(j)+HO)j++;const a=(n-HO*j)/2;return[Math.min(VS[j],Math.max(j?VS[j-1]:0,a)),j,n];};
function tick(t){const[a,j,n]=idx(t);at=a;vj=j;lay();window.__p=[a];if(n>=slot(to_)-.2&&j>=to_)vd.pause();}
const rv=!!vd.requestVideoFrameCallback;function watch(){if(!V)return;if(rv)vd.requestVideoFrameCallback((_,m)=>{tick(m.mediaTime);watch();});else{if(!vd.paused)tick(vd.currentTime);requestAnimationFrame(watch);}}
function play(){if(!vis||document.hidden||idx(vd.currentTime)[2]>=slot(to_)-.2)return;if(!enough()){vd.pause();clearTimeout(tries);tries=setTimeout(play,60);return;}
 const p=vd.play();p&&p.catch(e=>{if(e.name==='NotAllowedError'&&V)frames();});}
/* медленный интернет: сначала докачать сцену, потом играть без заиканий. Ждём не дольше 3 секунд */
let ws=0,wj=-1;function enough(){const c=vd.currentTime,e=slot(to_)/60,b=vd.buffered;let h=c;for(let i=0;i<b.length;i++)if(b.start(i)<=c+.05&&b.end(i)>h)h=b.end(i);if(wj!==to_){wj=to_;ws=performance.now();}return h>=e-.05||performance.now()-ws>3000;}
/* прыжок к сцене: старый кадр мягко растворяется */
function jump(n,run){const c=cv.getContext('2d');cv.width=cv.clientWidth*1.5;cv.height=cv.clientHeight*1.5;const m=vd.style.transform.match(/translate3d\(([-\d.]+)px, ?([-\d.]+)px.*scale\(([\d.]+)/),u=1.5;if(m)c.drawImage(vd,(+m[1]-(vd.parentNode.clientWidth-cv.clientWidth))*u,+m[2]*u,504*m[3]*u,896*m[3]*u);
 cv.style.transition='none';cv.style.opacity=1;const id=++fading;vd.pause();vd.currentTime=n/60+.004;vd.addEventListener('seeked',()=>{if(id!==fading)return;tick(vd.currentTime);if(run)play();setTimeout(()=>{if(id===fading){cv.style.transition='opacity .3s';cv.style.opacity=0;}},50);},{once:true});}
function vgo(){to_=VS.indexOf(aim);const[,j,n]=idx(vd.currentTime);if(to_<j||(to_===j&&n>slot(j)+.5&&0))jump(slot(to_),0);else if(to_>j+1||(to_===j+1&&n<slot(j)-40&&j))jump(slot(to_-1)+HO,1);else play();}
function name(n){const b=tg.firstElementChild;b.textContent=n;let z=120;do{z-=3;b.style.fontSize=z+'px';}while(z>26&&(b.scrollWidth>590||b.offsetHeight>250));}
sc={name};name(P.n||t.n);
const one=async i=>{for(let n=0;n<3;n++)try{const r=await fetch(url(i));if(!r.ok)throw 0;raw.set(i,await r.blob());return;}catch{await new Promise(r=>setTimeout(r,500*(n+1)));}};
async function pull(list){const q=list.filter(i=>!raw.has(i));await Promise.all(Array.from({length:8},async()=>{while(q.length)await one(q.shift());}));}
const how=$('#how'),prc=$('#price'),day=$('#day'),hd=$('#hd'),fab=$('#fab');let vis=true,ready=false,shb=false;
/* плавающая кнопка не закрывает кнопку в карточке */
new IntersectionObserver(a=>{shb=a[a.length-1].isIntersecting;scroll();}).observe($('.sheet .b'));
function scroll(){const y=scrollY,h=innerHeight,p0=prc.offsetTop,p1=how.offsetTop,len=how.offsetHeight-h;
 const s=Math.min(.999,Math.max(0,(y-p1)/len)),c=Math.floor(s*4),st=y<p1-h*.35?-1:c,k=y>p1+len+h*.2?-1:st;
 const to=st<0?IN:STOP[st];if(to!==aim){aim=to;V?vgo():route();}if(red){cur=aim;path=[];}
 if(k!==stp){stp=k;$$('#steps li').forEach((e,j)=>e.classList.toggle('on',j===k));}
 const on=y<day.offsetTop+10;if(on!==vis){vis=on;}if(ready)go(vis&&!document.hidden);
 hd.classList.toggle('on',y>day.offsetTop+h*.98);
 hd.style.visibility=innerWidth<761&&y<p1-h*.3&&y>p0+h*.35?'hidden':'visible';
 fab.classList.toggle('on',!shb&&y>day.offsetTop+h*.7&&y<document.documentElement.scrollHeight-h*1.6);}
addEventListener('scroll',scroll,{passive:true});document.addEventListener('visibilitychange',scroll);
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target);}}),{threshold:.14});
$$('#plans,#papers,.rh,#certs,.ob,.qa,.end').forEach(e=>{e.classList.add('rv');io.observe(e);});
$('#ct').addEventListener('pointermove',e=>{const l=e.target.closest('li');if(!l||e.pointerType!=='mouse'||red)return;const r=l.getBoundingClientRect();l.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*22}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*16}deg)`;});
$('#ct').addEventListener('pointerout',e=>{const l=e.target.closest('li');if(l)l.style.transform='';});
async function frames(){V=false;vd.pause();vd.hidden=true;cv.style.cssText='';document.documentElement.classList.remove('vid');size();const all=Array.from({length:N},(_,i)=>i),a=all.slice(0,IN+1);
 if(red){cur=IN;await pull([IN,...STOP]);setInterval(()=>{if(vis){warm();draw();}},120);document.documentElement.classList.add('rd');ready=false;scroll();window.__ok=1;return;}
 const first=pull(a);await new Promise(r=>{const t=setInterval(()=>{if(raw.size>=26||raw.size>=a.length){clearInterval(t);r();}},40);});
 route();warm();while(!got(0))await new Promise(r=>setTimeout(r,20));
 ready=true;draw();document.documentElement.classList.add('rd');scroll();
 await first;await pull(all);window.__ok=1;}

if(red)frames();else{
 const f=()=>{lay();document.documentElement.classList.add('rd','vid');ready=true;scroll();play();window.__ok=1;};
 vd.addEventListener('error',()=>V&&frames(),{once:true});
 let on=0;const g=()=>{if(!on&&V){on=1;f();}};vd.addEventListener('canplay',g,{once:true});watch();
 /* айфон начинает качать видео только после play() */
 const p=vd.play();p&&p.then(g,e=>{e.name==='NotAllowedError'&&V&&frames();});setTimeout(()=>{if(!on&&V&&vd.readyState<2&&navigator.onLine!==false)frames();},9000);
 addEventListener('resize',()=>V&&lay());
}
