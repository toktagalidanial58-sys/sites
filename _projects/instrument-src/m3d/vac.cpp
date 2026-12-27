// Строительный пылесос: лицо к зрителю (-y), земля z=-250
#include "util.hpp"
static const Path HS=spline({{0,-196,-70},{0,-262,-78},{-34,-330,-170},{-130,-352,-224},{-262,-268,-226},{-318,-60,-226},{-262,150,-226},{-90,282,-226},{120,290,-222},{272,200,-196},{322,30,-120},{306,-86,20},{262,-60,150},{180,40,216},{40,112,226},{-90,96,222},{-150,10,214},{-152,-40,214}},12);
static f tankf(v3 p){f t=ss(-200,60,p.z);return box(p-V(0,0,-70),168+10*t,166+10*t,140,44);}
void build(){
  add("tank","plast2",V(-190,-190,-220),V(190,190,80),.8f,16000,150000,[](v3 p){f d=tankf(p);d=smax(d,p.z-52,3);v3 q=abs3y(p);for(int i=-2;i<=2;i++){f g=len(p.x-i*44.f,q.y-181)-5;d=smax(d,-mx(g,fabsf(p.z+92)-70),4);}for(int i=-1;i<=1;i++){f g=len(p.y-i*54.f,fabsf(p.x)-183)-5;d=smax(d,-mx(g,fabsf(p.z+92)-70),4);}f po=cyl(len(p.x,p.z+70),p.y+176,44,20,6);d=smin(d,po,10);return d;});
  add("seal","rubber",V(-190,-190,44),V(190,190,66),.7f,5000,40000,[](v3 p){return smax(box(p-V(0,0,55),180,178,60,46),fabsf(p.z-55)-4,2);});
  add("head","shell",V(-196,-196,54),V(196,196,206),.8f,18000,170000,[](v3 p){f d=smax(box(p-V(0,0,60),184,182,112,46),-(p.z-60),2);f tp=smax(rrect({p.x,p.y-10},140,128,24),163-p.z,3);d=inset(d,tp,7,4);v3 q=abs3y(p);f s=slots({p.x,p.z-104},2.4f,11,8,22);d=smax(d,-mx(s,166-(p.y)),1);f s2=slots({p.y-40,p.z-112},2.4f,11,6,18);d=smax(d,-mx(s2,170-fabsf(p.x)),1);f pn=mx(rrect({p.x,p.z-112},96,30,12),p.y+150);d=inset(d,pn,2,1.f);d=smin(d,mx(rrect({p.x,p.y-10},150,138,30),fabsf(p.z-170)-3)-1,2);return d;});
  add("hand","plast2",V(-140,-60,150),V(140,80,214),.7f,8000,60000,[](v3 p){static const Path H=bend({{-112,10,150,0},{-112,10,196,26},{112,10,196,26},{112,10,150,0}});v3 q=V(p.x,(p.y-10)*.62f+10,p.z);return H.d(q)-10.5f;});
  add("latch","accent",V(-204,-60,10),V(204,60,112),.7f,6000,50000,[](v3 p){v3 q=V(fabsf(p.x)-184,p.y,p.z-58);f d=box(q,10,30,40,7);f g=rep(q.z+14,9,-1,1);return smax(d,-(len(g,q.x-11)-2.6f),1);});
  add("knob","accent",V(-70,-210,84),V(-10,-166,144),.5f,6000,50000,[](v3 p){f r=len(p.x+42,p.z-114);f d=cone(r,-(p.y+190),14,23,20,3);v2 a=arep({p.x+42,p.z-114},16);d=smax(d,-(len(a.x-23.4f,a.y)-2.6f),1);return smin(d,box(ry(p-V(-42,-206,114),deg(40)),3,4,18,1.5f),1.5f);});
  add("sock","dark",V(6,-204,80),V(82,-166,150),.5f,5000,40000,[](v3 p){f r=len(p.x-42,p.z-114);f d=cyl(r,p.y+186,29,8,2.5f);d=smax(d,-cyl(r,p.y+190,22,10,1),1);f i=cyl(r,p.y+180,18,6,1);for(int k=-1;k<=1;k+=2)i=smax(i,-(len(p.x-42-k*8.5f,p.z-114)-2.6f),.4f);return mn(d,i);});
  add("cuff","accent",V(-50,-300,-120),V(50,-176,-20),.6f,6000,50000,[](v3 p){f r=len(p.x,p.z+70);f d=cone(r,-(p.y+222),30,38,30,4);v2 a=arep({p.x,p.z+70},22);return smax(d,-mx(len(a.x-37,a.y)-2.4f,fabsf(p.y+214)-14),1);});
  add("hose","hose",V(-380,-380,-256),V(380,370,250),1.1f,60000,420000,[](v3 p){f s;f d=HS.d(p,&s);f w=1.7f*cosf(s*2*PI/9.5f);return smax(d-21-w,46-s,2)*.72f;});
  add("nozz","plast2",V(-190,-150,186),V(-110,-20,244),.6f,6000,50000,[](v3 p){f ax=-(p.y+30);f r=len(p.x+150,p.z-214);f R=mixf(26,20,ss(14,60,ax));f d=smax(r-R,fabsf(ax-50)-54,3);return smax(d,-smax(r-R+4,40-ax,1),1);});
  add("tyres","tyre",V(-214,20,-262),V(214,200,-80),.9f,9000,70000,[](v3 p){return tyre(V(p.y-108,fabsf(p.x)-190,p.z+166),84,17,26);});
  add("rims","shell",V(-222,20,-262),V(222,200,-80),.9f,8000,60000,[](v3 p){return rim(V(p.y-108,fabsf(p.x)-190,p.z+166),84,17,5,20);});
  add("cast","rubber",V(-150,-170,-256),V(150,-70,-190),.8f,4000,30000,[](v3 p){v3 q=V(fabsf(p.x)-108,p.y+118,p.z+226);return cyl(len(q.y,q.z),q.x,24,12,4);});
  add("castf","dark",V(-150,-170,-232),V(150,-70,-190),.8f,3000,20000,[](v3 p){v3 q=V(fabsf(p.x)-108,p.y+118,p.z+212);f d=box(q,17,17,14,4);return smax(d,-box(q+V(0,0,8),13.5f,30,16,3),.6f);});
}
