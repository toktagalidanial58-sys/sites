// Перфоратор: корпус, рукоятки, патрон и вся начинка. x вперёд к буру, z вверх, зритель со стороны -y
#include "util.hpp"
static const Poly A=fil({{66,38,12},{66,-36,9},{-70,-44,10},{-108,-32,14},{-108,26,20},{-74,47,34},{16,47,40}});
static const Poly H=fil({{-114,42,5},{-160,42,40},{-203,20,36},{-211,-44,90},{-198,-120,50},{-164,-161,36},{-70,-161,5},{-70,-127,5},{-140,-127,24},{-161,-104,40},{-171,-46,60},{-160,-10,26},{-142,-2,14},{-114,-2,5}});
static const Poly TR=fil({{-176,-10,2},{-156,-13,6},{-146,-32,14},{-150,-52,12},{-158,-66,5},{-176,-66,2}});
static f shellO(v3 p){f g=smax(A.sd({p.x,p.z}),fabsf(p.y)-37.5f,24);f mo=cyl(len(p.x+21,p.y),p.z+95,43,58,8);return smin(g,mo,20);}
static f vents(v3 p){ // косые прорези внизу мотора и решётка на щеках
  v2 q={p.x+21,p.z+128};q=rot(q,deg(-20));f a=rrect({rep(q.x,7.4f,-3,3),q.y},1.55f,12.5f,1.5f);
  v2 w={p.x+2,p.z-20};w=rot(w,deg(-20));f b=rrect({rep(w.x,7.4f,-2,2),w.y},1.4f,8.5f,1.4f);return mn(a,b);}
static f shell(v3 p){f o=shellO(p);f d=mx(o,-(o+3.f));
  d=mx(d,p.z<-140?-(cz(p-V(-21,0,-154),38.5f,14,1)):-1e3f);
  d=smax(d,-(cyl(len(p.y,p.z),p.x-66,33.5f,10,1)),.6f); // нос редуктора
  f reg=rrect({p.x+21,p.z+82},21.5f,30,5);d=inset(d,mx(reg,28-fabsf(p.y)),.8f,.3f);           // место под шильдик
  f lin=fabsf(p.z-(-.18f*p.x-46.f))-.9f;d=inset(d,mx(lin,-(p.x+200)),1.0f,.5f);              // линия стыка корпусов
  if(fabsf(p.y)>12)d=cut(d,vents(p),.7f);
  // отверстия под винты
  static const v2 S[6]={{52,24},{52,-22},{-92,16},{-92,-20},{-52,-134},{10,-134}};
  for(auto s:S){f r=len(p.x-s.x,p.z-s.y);d=smax(d,-(mx(r-5.2f,27.5f-fabsf(p.y))),.5f);d=mn(d,mx(tube(r,p.y,7.4f,5.2f,26.f,.4f),o+.6f));d=mn(d,mx(r-6.f,fabsf(fabsf(p.y)-24.f)-2.f));}
  return d;}
static f handleO(v3 p){f w=17.8f+8.5f*ss(-158,-118,p.x);return smax(H.sd({p.x,p.z}),fabsf(p.y)-w,27);}
static f gripReg(v3 p){v2 q=rot({p.x+190,p.z+50},deg(6));return smax(smax(fabsf(q.y)-66,q.x-22,10),-1e3f,1);}
static f rubberRibs(v3 p){v2 q=rot({p.x+190,p.z+50},deg(6));f r=rep(q.y,8.f,-7,7);return mx(fabsf(r)-1.1f,p.x+196);}
static f sideT(v3 p,f&ax,f&rad){ // ось боковой рукоятки
  v3 q=p-V(94,0,0);f c=cosf(deg(38)),s=sinf(deg(38));v3 e=V(0,-s,-c);ax=dot(q,e);v3 r=q-e*ax;rad=len(r);return 0;}
static f flute(v3 p,f R,f pit){v2 q=rot({p.y,p.z},p.x*2*PI/pit);f d=len(q)-R;f c=len(fabsf(q.x)-R*1.12f,q.y)-R*.80f;d=smax(d,-c,1.2f);d=mn(d,mx(len(q)-R*.56f,-1e3f));return d*.72f;}
void build(){
  // бур
  add("bit","steel",V(150,-14,-14),V(332,14,14),.45f,9000,60000,[](v3 p){f a=smax(flute(p,10.5f,42),fabsf(p.x-262)-58,1.5f);f n=cx(p-V(186,0,0),9.f,30,1.5f);
    f neck=cone(len(p.y,p.z),p.x-207,8,9,10.4f,.5f);f d=mn(a,n,neck);
    f tip=mx(len(p.y,p.z)-12.4f,fabsf(p.x-321)-7.f);tip=smax(tip,p.x+len(p.y,p.z)*.62f-329.5f,.6f);v2 q=arep({p.y,p.z},4);f arm=mx(tip,fabsf(q.y)-2.6f-.0f);f core=mx(tip,len(p.y,p.z)-7.5f);return mn(d,smin(arm,core,.8f));});
  // резиновый колпачок
  add("cap","rubber",V(152,-25,-25),V(186,25,25),.4f,5000,40000,[](v3 p){f r=len(p.y,p.z);static const Poly P=fil({{154,8,0},{154,21,1},{160,22.5f,2},{166,21,3},{172,15.5f,4},{180,14.2f,2},{182,12,1},{182,10.2f,.5f},{170,10.2f,1},{166,8,0}});f d=P.sd({p.x,r});
    d=smax(d,-(torus(r,p.x-163.2f,23.4f,1.1f)),.5f);return d;});
  // муфта патрона
  add("sleeve","plast2",V(104,-30,-30),V(160,30,30),.4f,12000,90000,[](v3 p){f r=len(p.y,p.z);static const Poly P=fil({{112,17.4f,0},{112,26,1.2f},{119,27.5f,3},{128,25.2f,10},{144,23.6f,8},{150,25.5f,3},{154.5f,24.5f,2},{154.5f,17.4f,0}});
    f d=P.sd({p.x,r});v2 q=arep({p.y,p.z},22);f rib=mx(len(q.x-25.4f,q.y)-2.0f,fabsf(p.x-135)-11.5f);d=smax(d,-rib,.8f);return d;});
  add("ring","chrome",V(104,-30,-30),V(114,30,30),.35f,3000,20000,[](v3 p){f r=len(p.y,p.z);f d=tube(r,p.x-109,26.6f,17.4f,2.3f,.8f);return smax(d,-torus(r,p.x-109,27.2f,.8f),.3f);});
  // алюминиевый нос
  add("nose","alu",V(56,-42,-42),V(110,42,42),.45f,9000,80000,[](v3 p){f r=len(p.y,p.z);f fl=smax(rrect({p.y,p.z},34,34,15),fabsf(p.x-70)-5.f,1.2f);static const Poly P=fil({{66,0,0},{66,32,0},{79,31,5},{84,26.4f,5},{105,26,1.4f},{105,0,0}});f d=smin(fl,P.sd({p.x,r}),4);
    v3 q=abs3y(p);q.z=fabsf(q.z);for(int i=0;i<1;i++){f b=len(q.y-26.5f,q.z-26.5f);d=smin(d,cyl(b,p.x-70,7.2f,6.2f,1),3);d=smax(d,-cyl(b,p.x-78,5.2f,4.2f,.3f),.4f);}
    v2 a=arep({p.y,p.z},8,deg(22.5f));f rib=mx(fabsf(a.y)-1.4f,mx(a.x-30.5f,fabsf(p.x-80)-6));d=smin(d,rib,3);
    d=smax(d,-(r-17.6f),.6f);d=smax(d,-torus(r,p.x-87.f,26.6f,1.f),.5f);return d;});
  add("bolts","steel",V(66,-36,-36),V(84,36,36),.35f,4000,30000,[](v3 p){v3 q=abs3y(p);q.z=fabsf(q.z);v3 s=V(q.y-26.5f,q.z-26.5f,p.x-80.2f);f d=cyl(len(s.x,s.y),s.z+2.4f,4.4f,2.6f,.5f);v2 h=arep({s.x,s.y},6);d=smax(d,-mx(h.x-2.2f,-(s.z+2.6f)),.2f);return d;});
  // корпус: две половины
  auto sh=[](v3 p){return shell(p);};
  add("shellF","shell",V(-112,-46,-156),V(70,0,50),.5f,26000,260000,[sh](v3 p){return smax(sh(p),p.y+.18f,.5f);});
  add("shellB","shell",V(-112,0,-156),V(70,46,50),.5f,22000,200000,[sh](v3 p){return smax(sh(p),-p.y+.18f,.5f);});
  add("screwsF","dark",V(-100,-30,-142),V(60,-20,32),.3f,5000,40000,[](v3 p){static const v2 S[6]={{52,24},{52,-22},{-92,16},{-92,-20},{-52,-134},{10,-134}};f d=1e3;for(auto s:S)d=mn(d,torxHead(V(p.x-s.x,p.z-s.y,-(p.y+26.4f)),4.6f));return d;});
  // спинка корпуса: мягкая накладка
  add("spine","rubber",V(-104,-24,30),V(60,24,56),.45f,6000,50000,[](v3 p){f o=shellO(p);f reg=smax(fabsf(p.y)-13.f-2.f*ss(-20,-90,p.x),mx(p.x-44,-(p.x+88)),8);f d=smax(smax(o-1.3f,reg,1.f),-(o+.1f),.3f);f g=rep(p.x+22,9,-6,6);d=smax(d,-mx(len(g,(o-1.7f))-1.2f,fabsf(p.y)-10),.5f);return d;});
  // донышко мотора
  add("cap2","plast2",V(-66,-46,-168),V(24,46,-146),.45f,9000,70000,[](v3 p){v3 q=p-V(-21,0,-155);f r=len(q.x,q.y);f d=cyl(r,q.z,41.5f,6.f,4);d=smin(d,cyl(r,q.z-6,38,5,.6f),1);v2 a=arep({q.x,q.y},28);f sl=mx(rrect({a.x-27,a.y},8,1.25f,1.2f),-1e3f);d=smax(d,-sl,.5f);d=smax(d,-(torus(r,q.z+6.6f,14.5f,1.3f)),.5f);v2 b=arep({q.x,q.y},3,deg(30));d=smax(d,-cyl(len(b.x-34,b.y),q.z+6,4.4f,3,.3f),.4f);return d;});
  // рукоятка
  add("handle","shell",V(-216,-30,-166),V(-66,30,46),.5f,20000,180000,[](v3 p){f d=handleO(p);d=smax(d,-(gripReg(p)-.35f),.5f);d=inset(d,fabsf(p.y)-.35f,.7f,.3f);f tr=mx(TR.sd({p.x,p.z})-.9f,fabsf(p.y)-9.f);d=smax(d,-tr,.4f);
    static const v2 S[3]={{-134,22},{-104,-144},{-86,-144}};for(int i=0;i<2;i++)d=smax(d,-cyl(len(p.x-S[i].x,p.z-S[i].y),fabsf(p.y)-26,5.f,8.5f,.4f),.5f);return d;});
  add("grip","rubber",V(-218,-24,-124),V(-150,24,22),.45f,16000,140000,[](v3 p){f d=handleO(p)-.5f;f core=d;d=smax(d,gripReg(p)+.35f,.8f);d=smax(d,smin(core+1.1f,-rubberRibs(p),.8f),.8f);f tr=mx(TR.sd({p.x,p.z})-.9f,fabsf(p.y)-9.f);d=smax(d,-tr,.4f);
    v2 q=rot({p.x+184,p.z+74},deg(8));return d;});
  add("trigger","accent",V(-178,-10,-68),V(-142,10,-8),.35f,4000,40000,[](v3 p){f d=smax(TR.sd({p.x,p.z}),fabsf(p.y)-8.f,7);f g=rep(p.z+38,6.f,-2,2);return smax(d,-(len(g,p.x+145.4f-.0f*p.z)-1.6f),1.f);});
  add("bellows","rubber",V(-124,-30,-168),V(-56,30,46),.45f,14000,90000,[](v3 p){f a=rep(p.x+110,5.2f,-1,1);f w=1.9f*cosf(a*PI/2.6f);f d=smax(rrect({p.y,p.z-20},21.5f+w,18.f+w,12),fabsf(p.x+110)-9.f,1)*.8f;
    f b=rep(p.x+66,5.2f,-1,1);f v=1.6f*cosf(b*PI/2.6f);f e=smax(rrect({p.y,p.z+144},19.f+v,13.f+v,9),fabsf(p.x+66)-8.f,1)*.8f;return mn(d,e);});
  // переключатель режимов
  add("selbase","dark",V(-62,-46,-22),V(-14,-32,30),.35f,4000,30000,[](v3 p){v3 q=V(p.x+38,p.z-4,-(p.y+38.6f));f r=len(q.x,q.y);f d=cyl(r,q.z+2,21.5f,3.4f,.8f);d=smax(d,-cyl(r,q.z-3,17.6f,3.4f,.3f),.4f);v2 a=arep({q.x,q.y},4,deg(45));d=smax(d,-(len(len(a.x-19.6f,a.y),q.z-1.4f)-.7f),.2f);return d;});
  add("selector","accent",V(-60,-60,-20),V(-16,-34,28),.35f,7000,50000,[](v3 p){v3 q=V(p.x+38,p.z-4,-(p.y+38.6f));v2 k=rot({q.x,q.y},deg(28));f r=len(k);f d=cyl(r,q.z,17.f,3.f,1.f);f bar=smax(rrect({k.x,k.y},4.6f,15.8f,3.6f),fabsf(q.z-5.5f)-7.f,3);d=smin(d,bar,3.f);v2 a=arep(k,40);d=smax(d,-(len(a.x-17.4f,a.y)-.7f),.3f);f ar=mx(rrect({k.x,k.y-11},.8f,3.4f,.7f),11.7f-q.z);d=smax(d,-ar,.2f);return d;});
  // боковая рукоятка
  add("clamp","plast2",V(80,-40,-40),V(108,40,40),.4f,8000,60000,[](v3 p){f r=len(p.y,p.z);f ax,rad;sideT(p,ax,rad);f d=tube(r,p.x-94,31.f,26.3f,9.5f,1.4f);f n=smax(box(V(p.x-94,0,0)+V(0,rad<1e9?0:0,0),9.f,50,50,1),1e-3f-1,1);(void)n;
    v3 q=p-V(94,0,0);f c=cosf(deg(38)),s=sinf(deg(38));f u=q.y*c-q.z*s;f h=box(V(q.x,u,ax-33),9.f,11.f,7.f,2);d=smin(d,h,5);f top=box(V(q.x,u,ax+32),8.f,7.f,4.f,1.6f);d=smin(d,top,4);d=smax(d,-(r-26.2f),.4f);f rib=rep(q.x,5,-1,1);d=smax(d,-mx(len(rib,r-31.6f)-1.1f,-1e3f),.4f);return d;});
  add("side","rubber",V(74,-140,-180),V(114,0,-28),.45f,14000,110000,[](v3 p){f ax,rad;sideT(p,ax,rad);static const Poly P=fil({{40,0,0},{40,20,2},{46,22,3},{52,20,4},{58,14.6f,8},{80,16.6f,60},{112,17.6f,60},{140,16,30},{150,17.6f,8},{160,21.5f,4},{167,20,4},{170,14,4},{171,0,0}});f d=P.sd({ax,rad});
    v3 q=p-V(94,0,0);f c=cosf(deg(38)),s=sinf(deg(38));f u=q.y*c-q.z*s;v2 a=arep({q.x,u},14);f rib=mx(len(a.x-18.4f,a.y)-1.7f,mx(66-ax,ax-140));d=smax(d,-rib,1.2f);return d;});
  add("sideend","accent",V(74,-146,-184),V(114,-90,-120),.4f,2500,16000,[](v3 p){f ax,rad;sideT(p,ax,rad);f d=cyl(rad,ax-171,12.f,2.2f,1.2f);return smax(d,-cyl(rad,ax-173.6f,8.5f,1.f,.2f),.3f);});
  add("rod","steel",V(20,-20,30),V(252,6,46),.35f,4000,30000,[](v3 p){v3 q=p-V(136,-8,38);v2 a=arep({q.y,q.z},6);f d=smax(a.x-3.6f,fabsf(q.x)-112,.6f);f n=rep(q.x,10,-10,8);d=smax(d,-mx(fabsf(n)-.6f,-q.z+2.7f),.2f);return d;});
  add("rodclip","plast2",V(80,-22,20),V(108,8,50),.4f,2500,20000,[](v3 p){v3 q=p-V(94,-8,36);f d=box(q,9.f,8.f,8.f,2.2f);d=smax(d,-(len(q.y,q.z-2)-3.9f),.3f);return smax(d,-(len(p.y,p.z)-30.f),.4f);});
  // хвост кабеля
  add("boot","rubber",V(-214,-14,-232),V(-150,14,-150),.4f,7000,50000,[](v3 p){v3 a=V(-172,0,-152),e=V(-.30f,0,-.954f);v3 q=p-a;f ax=dot(q,e);v3 r=q-e*ax;f rad=len(r);f R=mixf(10.5f,6.4f,clampf(ax/66,0,1));f d=smax(rad-R,fabsf(ax-34)-34,1.5f);f k=ax-18-6.f*clampf(roundf((ax-18)/6.f),0,6);d=smax(d,-mx(fabsf(k)-1.3f,(R-2.6f)-rad),.6f);f fl=cyl(rad,ax-4,12.5f,4,1.4f);return smin(d,fl,2);});
  // ——— начинка ———
  add("gearcase","alu2",V(-100,-40,-46),V(66,40,42),.5f,16000,110000,[](v3 p){f r=len(p.y,p.z);f b=cyl(r,p.x+16,30,78,4);f c=cyl(len(p.x+56,p.y),p.z+4,33,31,5);f d=smin(b,c,12);f t=cyl(len(p.x+21,p.y),p.z+36,34,7,2);d=smin(d,t,8);
    for(int i=-3;i<=3;i++){f rb=mx(fabsf(p.x-16.f-i*11.f)-1.4f,r-34.f);d=smin(d,rb,2.4f);}f l=mx(fabsf(p.y)-1.6f,mx(r-34.f,fabsf(p.x+10)-66));d=smin(d,l,2.4f);
    f fl=smax(rrect({p.y,p.z},33,33,15),fabsf(p.x-60)-3.4f,1);d=smin(d,fl,3);d=smax(d,-mx(r-22.f,-(p.x+30)),.6f);v3 q=abs3y(p);q.z=fabsf(q.z);d=smax(d,-mx(len(q.y-26.5f,q.z-26.5f)-3.f,-1e3f),.3f);
    v2 w={p.x+56,p.y};f o=mx(len(w)-24.f,-(p.z-14));d=smax(d,-o,.8f);return d;});
  add("spindle","steel",V(48,-36,-36),V(176,36,36),.4f,14000,100000,[](v3 p){f r=len(p.y,p.z);static const Poly P=fil({{52,0,0},{52,24,.8f},{70,24,.8f},{70,20.5f,1.5f},{84,20.5f,.8f},{84,17.2f,1.2f},{150,17.2f,1},{150,15.5f,1},{168,15.5f,1.2f},{168,0,0}});f d=P.sd({p.x,r});
    f g=gear(V(p.y,p.z,p.x-61),32,6.f,34,4.4f);d=mn(d,g);d=smax(d,-(r-10.6f),.5f);d=smax(d,-mx(r-14.5f,p.x-96),.5f);v3 q=abs3y(p);d=smax(d,-(caps(q,V(126,17,0),V(140,17,0),3.6f)),.6f);d=smax(d,-(caps(V(p.x,p.z,p.y),V(126,17,0),V(140,17,0),3.6f)),.6f);
    d=smax(d,-torus(r,p.x-114,17.6f,1.2f),.4f);d=smax(d,-torus(r,p.x-156,15.9f,1.2f),.4f);return d;});
  add("spring","steel",V(108,-26,-26),V(136,26,26),.3f,9000,60000,[](v3 p){f r=len(p.y,p.z),a=atan2f(p.z,p.y);f pit=6.f;f x=p.x-111-pit*a/(2*PI);f k=clampf(roundf(x/pit),0,3);x-=pit*k;return smax(len(r-21.2f,x)-1.25f,fabsf(p.x-121.5f)-11.5f,.3f)*.9f;});
  add("cylinder","chrome",V(-42,-24,-24),V(64,24,24),.4f,12000,80000,[](v3 p){f r=len(p.y,p.z);f d=tube(r,p.x-10,20.f,16.2f,48,.8f);v2 a=arep({p.y,p.z},8);d=smax(d,-mx(len(p.x-26,a.y)-2.4f,-a.x),.4f);v2 b=arep({p.y,p.z},6,deg(30));d=smax(d,-mx(len(p.x-42,b.y)-1.8f,-b.x),.4f);d=smax(d,-torus(r,p.x-54,20.6f,1.2f),.4f);d=smin(d,tube(r,p.x+34,22.6f,16.2f,3,.8f),.8f);return d;});
  add("piston","steel",V(-76,-18,-18),V(12,18,18),.35f,9000,60000,[](v3 p){f r=len(p.y,p.z);f d=cyl(r,p.x+8,15.9f,17,.8f);d=smax(d,-cyl(r,p.x-8,13.f,14,1),.6f);d=smax(d,-cyl(r,p.x+26,12.f,10,1),.6f);d=smax(d,-torus(r,p.x-1,16.5f,1.3f),.3f);
    f rod=smax(fabsf(p.z)-4.f,smin(rrect({p.x+40,p.y},24,5.4f,2),len(p.x+62,p.y)-11.5f,4),1);rod=smax(rod,-(len(p.x+62,p.y)-6.4f),.5f);rod=smax(rod,-mx(rrect({p.x+38,p.y},13,2.4f,2.2f),2.6f-fabsf(p.z)),.5f);return mn(d,rod);});
  add("oring","rubber",V(-6,-20,-20),V(6,20,20),.3f,2200,14000,[](v3 p){return torus(len(p.y,p.z),p.x-1,15.0f,1.55f);});
  add("striker","steel",V(8,-17,-17),V(58,17,17),.35f,6000,40000,[](v3 p){f r=len(p.y,p.z);static const Poly P=fil({{14,0,0},{14,15.8f,1},{40,15.8f,1.4f},{42,10.5f,1},{54,10.5f,1.6f},{54,0,0}});f d=P.sd({p.x,r});d=smax(d,-torus(r,p.x-20,16.6f,1.4f),.3f);d=smax(d,-cyl(r,p.x-12,8,7,1.5f),.8f);return smax(d,-torus(r,p.x-32,16.4f,.8f),.3f);});
  add("anvil","dark",V(56,-16,-16),V(112,16,16),.35f,6000,40000,[](v3 p){f r=len(p.y,p.z);static const Poly P=fil({{60,0,0},{60,9.5f,1.4f},{72,9.5f,.6f},{74,14.f,1},{86,14.f,1},{90,10.2f,1.2f},{108,10.2f,1.8f},{108,0,0}});f d=P.sd({p.x,r});d=smax(d,-torus(r,p.x-80,14.6f,1.3f),.3f);return smax(d,-torus(r,p.x-98,10.7f,1.f),.3f);});
  add("crank","steel",V(-92,-36,-40),V(-24,36,14),.4f,14000,90000,[](v3 p){v3 q=p-V(-57,0,0);f g=gear(q-V(0,0,-20),31.5f,5.5f,38,4.f);v2 h=arep({q.x,q.y},5);g=smax(g,-(len(h.x-19,h.y)-4.6f),.6f);f d=smin(g,cyl(len(q.x,q.y),q.z+10,15,6,1),1.5f);d=mn(d,cyl(len(q.x,q.y),q.z+28,7.5f,10,1));d=mn(d,cyl(len(q.x+5,q.y),q.z+1,6.2f,8,1));return d;});
  add("armshaft","steel",V(-36,-16,-154),V(-6,16,-14),.35f,8000,50000,[](v3 p){v3 q=p-V(-21,0,0);f r=len(q.x,q.y);f d=cyl(r,q.z+86,4.6f,66,.8f);f a=q.z+27;v2 s=rot({q.x,q.y},a*.06f);d=mn(d,gear(V(s.x,s.y,a),8.6f,9.f,9,3.2f)*.85f);f b=tube(r,q.z+145,14.f,4.8f,4.f,.8f);b=smax(b,-(fabsf(r-9.6f)-1.7f+.0f*(fabsf(q.z+145)))-0*1.f,.3f)*1.f;b=mn(b,mx(tube(r,q.z+145,11.4f,7.8f,3.2f,.2f),-1e3f));return mn(d,b);});
  add("armcore","lam",V(-46,-25,-104),V(4,25,-54),.35f,12000,80000,[](v3 p){v3 q=p-V(-21,0,-79);f r=len(q.x,q.y);f d=cyl(r,q.z,22.4f,20.5f,.5f);v2 a=arep({q.x,q.y},14);d=smax(d,-mx(fabsf(a.y)-1.1f,17.f-a.x),.3f);d=smax(d,-(len(a.x-16.6f,a.y)-2.3f),.3f);return d;});
  add("armwind","copper",V(-46,-25,-118),V(4,25,-46),.35f,16000,110000,[](v3 p){v3 q=p-V(-21,0,-79);f r=len(q.x,q.y);f th=atan2f(q.y,q.x);f z=fabsf(q.z)-20;f w=.55f*cosf(th*42+z*1.6f*(q.z>0?1:-1));f d=smax(len(mx(fabsf(r-12.6f)-3.2f,0),mx(z-1.f,0))-5.2f-w*.6f,-z-1.5f,1)*.8f;v2 a=arep({q.x,q.y},14);f sl=mx(len(a.x-17.2f,a.y)-1.9f,fabsf(q.z)-21);return mn(d,sl);});
  add("commut","copper",V(-36,-15,-140),V(-6,15,-114),.3f,9000,60000,[](v3 p){v3 q=p-V(-21,0,-127);f r=len(q.x,q.y);f d=cyl(r,q.z,12.4f,8.5f,.4f);d=smin(d,tube(r,q.z-8.8f,14.f,8,1.6f,.4f),.4f);v2 a=arep({q.x,q.y},24);d=smax(d,-mx(fabsf(a.y)-.38f,9.5f-a.x),.15f);return d;});
  add("fan","nylon",V(-56,-36,-58),V(14,36,-40),.4f,14000,90000,[](v3 p){v3 q=p-V(-21,0,-49);f r=len(q.x,q.y);f d=cyl(r,q.z-4.6f,33.f,1.1f,.6f);d=smin(d,cyl(r,q.z,9.5f,6,1),1.5f);v2 e=rot({q.x,q.y},r*.026f);v2 a=arep(e,18);f bl=mx(mx(fabsf(a.y)-.8f,fabsf(a.x-22.5f)-10.f),fabsf(q.z+.4f)-5.f);d=smin(d,bl*.85f,1.f);return smax(d,-(r-4.7f),.3f);});
  add("stator","lam",V(-62,-41,-106),V(20,41,-52),.4f,12000,80000,[](v3 p){v3 q=p-V(-21,0,-79);f r=len(q.x,q.y);f d=cyl(r,q.z,38.6f,20.5f,.5f);d=smax(d,-mx(r-23.6f,-1e3f),.4f);v2 a={fabsf(q.x),fabsf(q.y)};f sl=rrect({a.x-0.f,a.y-27.f},19.f,5.6f,3);d=smax(d,-sl,.5f);d=smax(d,-(mx(fabsf(a.x)-13.f,mx(24.f-a.y-3.f,a.y-30))),.5f);d=smax(d,-(len(a.x-38.6f,a.y)-3.f),.5f);return d;});
  add("statwind","copper",V(-62,-41,-122),V(20,41,-36),.4f,14000,90000,[](v3 p){v3 q=p-V(-21,0,-79);f ay=fabsf(q.y);f x=fabsf(q.x),z=fabsf(q.z);f path=rrect({q.x,q.z},16.5f,26.f,8.f);f w=.5f*cosf((q.x+q.z)*2.1f);f d=len(mx(fabsf(path)-2.6f,0),mx(fabsf(ay-27.f)-2.4f,0))-2.4f-w*.35f;(void)x;(void)z;return d*.8f;});
  add("brushes","brass",V(-36,-40,-138),V(-6,40,-116),.3f,7000,50000,[](v3 p){v3 q=V(p.x+21,fabsf(p.y),p.z+127);f d=box(q-V(0,24.5f,0),5.4f,9.f,6.4f,.6f);d=smax(d,-box(q-V(0,24,0),4.2f,14,5.2f,.3f),.2f);f t=box(q-V(0,33,0),6.6f,1.f,7.8f,.4f);t=smax(t,-box(q-V(0,33,0),4.2f,14,5.2f,.3f),.2f);f sl=box(q-V(0,24,0),1.f,5.5f,20,.8f);d=smax(d,-sl,.2f);return mn(d,t);});
  add("carbon","carbon",V(-30,-34,-136),V(-12,34,-118),.3f,2500,16000,[](v3 p){v3 q=V(p.x+21,fabsf(p.y),p.z+127);f d=box(q-V(0,18.5f,0),3.9f,6.2f,4.9f,.4f);return smax(d,-(len(q.x,q.y)-12.5f),.2f);});
}
