(function(){
"use strict";
var PH="77773450069";
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var FINE=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
function wa(t){return"https://wa.me/"+PH+"?text="+encodeURIComponent(t)}

/* WhatsApp links */
$$(".wa").forEach(function(a){a.href=wa(a.getAttribute("data-msg")||"Здравствуйте!");a.target="_blank";a.rel="noopener noreferrer"});
$("#yr").textContent=new Date().getFullYear();

/* ---------- works data ---------- */
var W=[
 {i:"w-cafe-shelf",c:"loft",t:"Стеллаж для кафе с лазерной резкой надписи",k:"Лофт · кафе",s:"big"},
 {i:"w-paint-parts",c:"con",t:"Перфорированные детали после полимерной покраски",k:"Лазер · гибка · покраска",s:"big"},
 {i:"w-table",c:"loft",t:"Лофт-стол на Z-опорах",k:"Лофт-мебель"},
 {i:"w-paint-chamber",c:"con",t:"Детали в камере полимерной покраски",k:"Полимерная покраска"},
 {i:"w-stage",c:"biz",t:"Конструкция сценического декора для банкетного зала",k:"Банкетный зал",s:"big"},
 {i:"w-chairs",c:"loft",t:"Барные стулья — партия для заведения",k:"Лофт · партия"},
 {i:"w-ac-cover",c:"con",t:"Защитный короб с лазерной перфорацией",k:"Лазерная резка"},
 {i:"w-shop-rack",c:"biz",t:"Торговый стеллаж для развесного товара",k:"Торговое оборудование"},
 {i:"w-bar-tables",c:"loft",t:"Барные столы для зала",k:"Лофт · партия"},
 {i:"w-canopy",c:"con",t:"Козырёк с полимерной покраской",k:"Листогиб · покраска"},
 {i:"w-tandyr",c:"dec",t:"Печь и мангал",k:"Сварка"},
 {i:"w-railing",c:"con",t:"Ограждение с декоративными дугами",k:"Сварка · вальцовка"},
 {i:"w-safe",c:"con",t:"Металлический шкаф с замками",k:"Листогиб · покраска"},
 {i:"w-trolley",c:"biz",t:"Двухъярусная тележка",k:"Для бизнеса"},
 {i:"w-urn",c:"biz",t:"Урна с деревянной отделкой",k:"Для бизнеса"},
 {i:"w-rose",c:"dec",t:"Роза из металла — подарок",k:"Декор"},
 {i:"w-weld",c:"con",t:"Сварная конструкция",k:"Сварка"}
];
var grid=$("#grid");
W.forEach(function(w,n){
  var f=document.createElement("figure");
  f.className="it"+(w.s?" "+w.s:"");f.setAttribute("data-c",w.c);f.setAttribute("data-n",n);f.tabIndex=0;
  var img=document.createElement("img");img.src="img/"+w.i+".webp";img.alt=w.t;img.loading="lazy";img.decoding="async";
  var cap=document.createElement("figcaption");var sm=document.createElement("small");sm.textContent=w.k;cap.appendChild(sm);cap.appendChild(document.createTextNode(w.t));
  var z=document.createElement("span");z.className="zoom";z.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  var cv=document.createElement("span");cv.className="cover";
  f.appendChild(img);f.appendChild(cap);f.appendChild(z);f.appendChild(cv);grid.appendChild(f);
});

/* filters */
$$(".fl").forEach(function(b){b.addEventListener("click",function(){
  $$(".fl").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  var f=b.getAttribute("data-f");
  $$(".it").forEach(function(it){it.classList.toggle("hide",f!=="all"&&it.getAttribute("data-c")!==f)});
})});

/* lightbox */
var lb=$("#lb"),lbi=$("#lbi"),lbc=$("#lbc"),cur=0;
function vis(){return $$(".it").filter(function(x){return!x.classList.contains("hide")}).map(function(x){return+x.getAttribute("data-n")})}
function show(n){cur=n;lbi.src="img/"+W[n].i+".webp";lbi.alt=W[n].t;lbc.textContent=W[n].t}
function openLb(n){show(n);lb.classList.add("on");document.body.classList.add("lock")}
function closeLb(){lb.classList.remove("on");document.body.classList.remove("lock")}
function step(d){var v=vis(),i=v.indexOf(cur);show(v[(i+d+v.length)%v.length])}
grid.addEventListener("click",function(e){var it=e.target.closest(".it");if(it)openLb(+it.getAttribute("data-n"))});
grid.addEventListener("keydown",function(e){if(e.key==="Enter"){var it=e.target.closest(".it");if(it)openLb(+it.getAttribute("data-n"))}});
$("#lbx").onclick=closeLb;$("#lbp").onclick=function(){step(-1)};$("#lbn").onclick=function(){step(1)};
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
var tx=0;lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});

/* menu */
var burger=$("#burger");
burger.addEventListener("click",function(){var o=document.body.classList.toggle("open");document.body.classList.toggle("lock",o)});
$$("#menu a").forEach(function(a){a.addEventListener("click",function(){document.body.classList.remove("open","lock")})});

/* split headings into words */
$$(".split").forEach(function(h){
  var walk=function(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var frag=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(p){
          if(!p)return;if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p));return}
          var w=document.createElement("span");w.className="w";var s=document.createElement("span");s.textContent=p;w.appendChild(s);frag.appendChild(w)});
        c.parentNode.replaceChild(frag,c);
      }else if(c.nodeType===1&&c.tagName!=="BR")walk(c);
    });
  };walk(h);
  $$(".w>span",h).forEach(function(s,i){s.style.transitionDelay=(i*0.07)+"s"});
});

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15,rootMargin:"0px 0px -5% 0px"});
$$(".rv,.split,.it").forEach(function(el){io.observe(el)});
$$(".svc .card").forEach(function(c,i){c.style.transitionDelay=(i%3*0.08)+"s"});

/* tilt */
if(FINE&&!RM){$$(".tilt").forEach(function(c){
  c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.transform="perspective(900px) rotateX("+((.5-y)*7)+"deg) rotateY("+((x-.5)*9)+"deg) translateZ(0)";c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")});
  c.addEventListener("mouseleave",function(){c.style.transform=""});
})}

/* cursor */
var cu=$("#cur");
if(FINE){var cx=-100,cy=-100,px=-100,py=-100;
  document.addEventListener("mousemove",function(e){cx=e.clientX;cy=e.clientY});
  document.addEventListener("mouseover",function(e){cu.classList.toggle("big",!!e.target.closest("a,button,.it,input,textarea,select"))});
  (function loop(){px+=(cx-px)*.35;py+=(cy-py)*.35;cu.style.transform="translate("+px+"px,"+py+"px)";requestAnimationFrame(loop)})();
}

/* ---------- sparks ---------- */
var cv=$("#sparks"),ctx=cv.getContext("2d"),P=[],dpr=Math.min(window.devicePixelRatio||1,2),hero=$(".hero");
function rs(){cv.width=hero.clientWidth*dpr;cv.height=hero.clientHeight*dpr}
rs();window.addEventListener("resize",rs);
function emit(x,y,n,pow){for(var i=0;i<n;i++){var a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.5,v=(Math.random()*5+2)*(pow||1);
  P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1,d:.012+Math.random()*.02,s:Math.random()*1.6+.6})}}
var heroVis=true;
new IntersectionObserver(function(e){heroVis=e[0].isIntersecting}).observe(hero);
function frame(){
  if(heroVis){
    ctx.clearRect(0,0,cv.width,cv.height);ctx.globalCompositeOperation="lighter";
    for(var i=P.length-1;i>=0;i--){var p=P[i];p.vy+=.18;p.vx*=.985;var ox=p.x,oy=p.y;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;
      if(p.l<=0){P.splice(i,1);continue}
      var g=Math.floor(120+135*p.l);
      ctx.strokeStyle="rgba(255,"+g+","+Math.floor(60*p.l)+","+p.l+")";ctx.lineWidth=p.s*dpr;
      ctx.beginPath();ctx.moveTo(ox*dpr,oy*dpr);ctx.lineTo(p.x*dpr,p.y*dpr);ctx.stroke();}
  }
  requestAnimationFrame(frame);
}
if(!RM)requestAnimationFrame(frame);

/* hero laser reveal */
function heroPos(el){var r=el.getBoundingClientRect(),h=hero.getBoundingClientRect();return{x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height}}
function cutLine(i,done){
  var ln=$$("#h1 .ln")[i],cut=$(".cut",ln),beam=$(".beam",ln);
  if(RM){cut.style.clipPath="none";done();return}
  var dur=620,t0=null;beam.style.opacity=1;
  function tick(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,2.2);
    cut.style.clipPath="inset(0 "+(100-e*100)+"% 0 0)";
    var b=heroPos(cut);var x=b.w*e;beam.style.transform="translateX("+x+"px)";
    emit(b.x+x,b.y+b.h*(.25+Math.random()*.55),4,1);
    if(k<1)requestAnimationFrame(tick);else{beam.style.transition="opacity .5s";beam.style.opacity=0;cut.style.clipPath="none";done()}}
  requestAnimationFrame(tick);
}
function startHero(){document.body.classList.add("ready");
  cutLine(0,function(){cutLine(1,function(){cutLine(2,function(){
    /* ambient sparks from plate edge */
    if(!RM)setInterval(function(){if(!heroVis||document.hidden)return;var s=$("#stage");if(getComputedStyle(s).opacity<.5)return;var r=heroPos(s);emit(r.x+r.w*(.3+Math.random()*.4),r.y+r.h*(.35+Math.random()*.3),10,.8)},1400);
  })})});
}

/* preloader */
var pre=$("#pre"),started=false;
function go(){if(started)return;started=true;pre.classList.add("out");setTimeout(startHero,250)}
window.addEventListener("load",function(){setTimeout(go,RM?0:900)});
setTimeout(go,3200);

/* 3D plate */
var plate=$("#plate"),rx=18,ry=-24,trx=18,try_=-24,auto=0;
if(FINE)document.addEventListener("mousemove",function(e){trx=18-(e.clientY/innerHeight-.5)*24;try_=-24+(e.clientX/innerWidth-.5)*40});
(function pl(){auto+=.006;var arx=trx+(FINE?0:Math.sin(auto)*8),ary=try_+(FINE?0:Math.cos(auto*.8)*14);
  rx+=(arx-rx)*.06;ry+=(ary-ry)*.06;var sy=window.scrollY;
  if(heroVis&&!RM)plate.style.transform="translateY("+(sy*.15)+"px) rotateX("+(rx+sy*.03)+"deg) rotateY("+(ry+sy*.05)+"deg)";
  requestAnimationFrame(pl)})();

/* scroll: progress, nav, process, kinetic */
var prog=$("#prog"),nav=$("#nav"),fwa=$("#fwa"),proc=$("#process"),steps=$$(".step"),draw=$$("#draw path"),dims=$("#dims"),bph=$("#bph"),scan=$("#scan"),bpl=$("#bpl"),kin=$$(".kin-row");
draw.forEach(function(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p._L=L});
var ticking=false;
function onScroll(){
  var y=window.scrollY,H=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform="scaleX("+(H>0?y/H:0)+")";
  nav.classList.toggle("s",y>30);fwa.classList.toggle("on",y>innerHeight*.7);
  /* process */
  var s0=steps[0].getBoundingClientRect(),s3=steps[steps.length-1].getBoundingClientRect(),c0=s0.top+s0.height/2,c3=s3.top+s3.height/2,k=Math.max(0,Math.min(1,(innerHeight*.55-c0)/Math.max(c3-c0,1)));
  var d=Math.min(1,(k+.12)/0.5);
  draw.forEach(function(p,i){var s=Math.max(0,Math.min(1,d*draw.length-i*.7));p.style.strokeDashoffset=p._L*(1-s)});
  dims.style.opacity=Math.max(0,Math.min(1,(k-.2)/.2));
  var ph=Math.max(0,Math.min(1,(k-.58)/.3));
  bph.style.clipPath="inset(0 0 "+(100-ph*100)+"% 0)";bph.style.opacity=ph>0?1:0;
  scan.style.top=(ph*100)+"%";scan.style.opacity=ph>0&&ph<1?1:0;
  bpl.textContent=ph>=1?"Готовое изделие":(ph>0?"Изготовление…":"Чертёж · лист 1");bpl.style.color=ph>=1?"#ff3b30":"";
  steps.forEach(function(s){var b=s.getBoundingClientRect();s.classList.toggle("on",b.top<innerHeight*.68&&b.bottom>innerHeight*.32)});
  /* kinetic */
  kin.forEach(function(row){var rr=row.getBoundingClientRect();if(rr.bottom<0||rr.top>innerHeight)return;var o=(rr.top-innerHeight/2)*.35*(+row.getAttribute("data-dir"));row.style.transform="translateX("+(o-(row.getAttribute("data-dir")==="1"?row.scrollWidth*.25:0))+"px)"});
  ticking=false;
}
window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener("resize",onScroll);onScroll();

/* map on demand */
$("#mapbtn").addEventListener("click",function(){
  var f=document.createElement("iframe");f.src="https://maps.google.com/maps?q="+encodeURIComponent("Алматы, улица Магистральная 17/2")+"&z=16&output=embed";
  f.loading="lazy";f.title="Карта: Алматы, Магистральная 17/2";f.referrerPolicy="no-referrer-when-downgrade";$("#map").appendChild(f);this.parentNode.style.display="none";
});

/* form -> WhatsApp */
$("#form").addEventListener("submit",function(e){
  e.preventDefault();var fm=this;
  if(fm.company.value)return; /* bot */
  var ph=fm.phone.value.replace(/[^\d+]/g,"");
  if(ph.replace(/\D/g,"").length<10){$("#fpw").classList.add("err");fm.phone.focus();return}
  $("#fpw").classList.remove("err");
  var clean=function(s){return String(s||"").replace(/[<>]/g,"").trim().slice(0,600)};
  var t="Здравствуйте! Заявка с сайта mabdulkz.com\n\n"+
    (clean(fm.name.value)?"Имя: "+clean(fm.name.value)+"\n":"")+
    "Телефон: "+ph+"\nУслуга: "+clean(fm.service.value)+
    (clean(fm.msg.value)?"\nЗадача: "+clean(fm.msg.value):"")+
    "\n\n(Чертёж/фото прикреплю ниже)";
  window.open(wa(t),"_blank","noopener");
});
})();
