(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.remove('nojs');
/* язык */
const ru={};$$('[data-k]').forEach(n=>ru[n.dataset.k]=n.innerHTML);let L='ru';
const tr=k=>(L=='kz'?KZ:ru)[k];
const TXT={l0:['Скол','Жарықшақ'],l1:['Трещина растёт','Жарық өсіп барады'],l2:['Старое стекло сняли','Ескі әйнекті алдық'],l3:['Клей по всему краю','Жиегіне желім'],l4:['Новое стекло','Жаңа әйнек'],l6:['Нажмите и разбейте','Басып, сындырып көріңіз'],l5:['Сразу в крошку','Бірден үгіледі']};window.TX=k=>(TXT[k]||['',''])[L=='kz'?1:0];
function lang(l){L=l;document.documentElement.lang=l=='kz'?'kk':'ru';$$('[data-k]').forEach(n=>n.innerHTML=tr(n.dataset.k));$$('.lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));
$$('.wa').forEach(a=>a.href=wa(l=='kz'?'Сәлеметсіз бе! Автоәйнек бойынша жазып тұрмын. Суретін жіберемін.':'Здравствуйте! Пишу по автостеклу. Сейчас пришлю фото.'));window.CAR&&CAR.relabel();gi=-1;gset(gr.value/100);try{localStorage.gl=l}catch(e){}}
const wa=t=>'https://wa.me/77054932343?text='+encodeURIComponent(t);
$$('.lg button').forEach(b=>b.onclick=()=>lang(b.dataset.l));
/* выбор стекла */
const pick=i=>{$$('[name=g]')[i].checked=true;go('pick',i)};
$$('[name=g]').forEach((r,i)=>r.onchange=()=>pick(i));
$('#tap').onclick=()=>window.CAR&&CAR.replay();
$('#fm').onsubmit=e=>{e.preventDefault();const g=tr('g'+$('[name=g]:checked').value),k=$('[name=k]:checked').value,c=$('#car').value.trim();
const m=L=='kz'?`Сәлеметсіз бе! Автоәйнек ауыстыру керек.\nӘйнек: ${g}${c?'\nКөлік: '+c:''}${k!='0'?'\nТүрі: '+tr('v'+k):'\nТүпнұсқа мен дубликат бағасын айтыңызшы.'}\nБағасы қанша және қашан келуге болады?`:`Здравствуйте! Нужно заменить автостекло.\nСтекло: ${g}${c?'\nМашина: '+c:''}${k!='0'?'\nВариант: '+tr('v'+k):'\nПодскажите цену оригинала и дубликата.'}\nСколько стоит и когда можно приехать?`;
open(wa(m),'_blank','noopener')};
/* разбей сам и мороз */
$('#hero').addEventListener('click',e=>{if(!e.target.closest('a,button')&&window.CAR)CAR.strike(e.clientX,e.clientY)});
const GT=[['Пока только скол','Әзірге тек жарықшақ'],['Трещина пошла','Жарық кете бастады'],['Стекло под замену','Әйнекті ауыстыру керек']],gr=$('#gr');let gi=-1;
function gset(v){gr.style.setProperty('--v',v*100+'%');const i=v<.25?0:v<.72?1:2;if(i!=gi){gi=i;$('#gs').textContent=GT[i][L=='kz'?1:0]}}window.GROW=v=>{gr.value=v*100;gset(v)};gr.oninput=()=>{gset(gr.value/100);window.CAR&&CAR.grow(gr.value/100)};
/* этапы */
let S=0,s0=0;const D=[4600,3800,4600,6200],li=$$('#st button'),go=(s,g)=>window.CAR&&CAR.go(s,g);
function step(i){S=i;s0=performance.now();li.forEach((b,j)=>{b.classList.toggle('on',j==i);b.setAttribute('aria-pressed',j==i);b.firstChild.style.transform='scaleX('+(j<i?1:j==i&&R?1:0)+')'});window.CAR&&CAR.step(i)}
li.forEach((b,i)=>b.onclick=()=>step(i));
/* часы Алматы */
let ot='';function clk(){const p=new Intl.DateTimeFormat('ru',{timeZone:'Asia/Almaty',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());if(p==ot)return;const c=$('#clk');c.innerHTML=[...p].map((d,i)=>d==':'?'<em>:</em>':`<span class="${d!=ot[i]?'n':''}"><b>${d}</b></span>`).join('');c.setAttribute('aria-label',p);ot=p;const[h,m]=p.split(':');$('#dn').style.left=(+h+m/60)/24*100+'%'}clk();setInterval(clk,1000);
/* появление и смена сцены */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.rv').forEach(n=>n.classList.add('in'));io.unobserve(e.target)}}),{rootMargin:'0px 0px -22% 0px'});$$('section').forEach(n=>io.observe(n));
const sc=$$('[data-s]');let cs='';function pickScene(){const y=innerHeight*.5;let f='';for(const n of sc){const r=n.getBoundingClientRect();if(r.top<=y&&r.bottom>y)f=n.dataset.s}const vis=sc.some(n=>{const r=n.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});window.CAR&&CAR.on(vis);if(f&&f!=cs&&window.CAR){cs=f;go(f);if(f=='how')step(0)}$('#fab').classList.toggle('on',scrollY>innerHeight*.7&&f!='pick'&&f!='grow');$('#lab').style.visibility=f=='hero'||f=='pick'?'visible':'hidden'}
addEventListener('scroll',pickScene,{passive:true});addEventListener('load',pickScene);setTimeout(pickScene,300);
const dg=$('#dg');$$('#wk button').forEach(b=>b.onclick=()=>{const i=b.firstChild;dg.firstChild.src=i.getAttribute('src');dg.firstChild.alt=i.alt;dg.showModal()});dg.onclick=()=>dg.close();
/* стеклянные отзывы: поворот в 3D */
const rl=$('#rl');function tilt(){const c=rl.scrollLeft+rl.clientWidth/2;[...rl.children].forEach(n=>{const d=Math.max(-1.2,Math.min(1.2,(n.offsetLeft+n.offsetWidth/2-c)/n.offsetWidth));n.style.transform=`perspective(1100px) rotateY(${-d*26}deg) translateZ(${-Math.abs(d)*90}px)`;n.style.opacity=1-Math.abs(d)*.35})}rl.addEventListener('scroll',tilt,{passive:true});addEventListener('resize',tilt);tilt();
$$('.pn').forEach(n=>n.onpointermove=e=>{if(e.pointerType!='mouse'||R)return;const r=n.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;n.style.transform=`perspective(1000px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`;n.style.setProperty('--x',(x+.5)*100+'%')});$$('.pn').forEach(n=>n.onpointerleave=()=>n.style.transform='');
function tick(){if(cs=='how'&&!R&&!window.__hold){const z=(performance.now()-s0)/D[S];if(z>=1)step((S+1)%4);else li[S].firstChild.style.transform=`scaleX(${z})`}requestAnimationFrame(tick)}requestAnimationFrame(tick);
const hs=()=>$('header').classList.toggle('s',scrollY>30);addEventListener('scroll',hs,{passive:true});hs();
let l0;try{l0=localStorage.gl}catch(e){}const ql=new URLSearchParams(location.search).get('l');step(0);lang(ql=='kz'||(!ql&&l0=='kz')?'kz':'ru');
})();
