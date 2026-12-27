// Тепловая пушка: цилиндр на трубчатой опоре, решётка к зрителю (-y)
#include "util.hpp"
static const Path ST=bend({{-170,150,-196,40},{-170,-150,-196,40},{-150,-150,-196,0}});
static const Path S1=bend({{-176,-170,-214,30},{-176,170,-214,30},{-150,170,-60,60},{-150,-120,40,60}});
static const Path S2=bend({{-172,-190,-214,40},{172,-190,-214,40},{172,190,-214,40},{-172,190,-214,40}},12,true);
static const Path TP=bend({{0,-130,150,0},{0,-130,214,44},{0,130,214,44},{0,130,150,0}},12);
static f coil(v3 p){f r=len(p.x,p.z),d=1e3;for(int i=0;i<4;i++)d=mn(d,len(r-(40+i*27.f),p.y+96-(i&1)*9)-5.6f);return d;}
void build(){
  add("shell","shell",V(-176,-216,-176),V(176,216,176),.9f,20000,190000,[](v3 p){f r=len(p.x,p.z);f d=tube(r,p.y,164,160.4f,204,1.2f);d=smin(d,torus(r,p.y+203,163,4.2f),2);d=smin(d,torus(r,p.y-203,163,4.2f),2);d=smin(d,torus(r,p.y+120,163.4f,2.2f),2);d=smin(d,torus(r,p.y-130,163.4f,2.2f),2);
     f a=atan2f(p.z,p.x)*164;f s=1e3;for(int k=-1;k<=1;k+=2){v2 q={fabsf(a-(k>0?0:0))-0,p.y-60};(void)q;}v2 q={rep(p.y-54,15,-3,3),fabsf(p.z)<999?p.z-10.f:0};s=rrect(q,3.4f,44,3.4f);d=smax(d,-mx(s,120-fabsf(p.x)),1);return d;});
  add("inner","zinc",V(-160,-190,-160),V(160,190,160),1.f,10000,80000,[](v3 p){f r=len(p.x,p.z);return tube(r,p.y+20,146,143.6f,160,1);});
  add("grill","dark",V(-166,-220,-166),V(166,-180,166),.7f,20000,160000,[](v3 p){f r=len(p.x,p.z);f d=1e3;for(int i=0;i<9;i++)d=mn(d,len(r-(24+i*16.6f),p.y+204)-2.1f);v2 a=arep({p.x,p.z},6,deg(30));d=smin(d,mx(len(a.y,p.y+200)-2.6f,mx(-a.x,r-160)),1);return smin(d,cyl(r,p.y+204,15,4,2),1.5f);});
  add("coils","hot",V(-150,-124,-150),V(150,-60,150),.7f,14000,100000,coil);
  add("spoke","white",V(-150,-110,-150),V(150,-60,150),.8f,6000,40000,[](v3 p){v2 a=arep({p.x,p.z},3,deg(90));return mx(mx(fabsf(a.y)-7,fabsf(p.y+76)-6),mx(a.x-142,12-a.x));});
  add("refl","zinc",V(-60,-70,-60),V(60,40,60),.8f,3000,20000,[](v3 p){f r=len(p.x,p.z);return smin(cyl(r,p.y-10,44,40,8),ell(p-V(0,-30,0),42,30,42),6);});
  add("fan","plast2",V(-146,40,-146),V(146,130,146),.9f,10000,80000,[](v3 p){f r=len(p.x,p.z);v2 e=rot({p.x,p.z},p.y*.009f);v2 a=arep(e,5);f bl=mx(mx(fabsf(a.y)-3.f,fabsf(p.y-86)-34),mx(r-138,20-r));return smin(bl*.8f,cyl(r,p.y-86,36,36,6),8);});
  add("rgrill","dark",V(-166,180,-166),V(166,220,166),.8f,10000,80000,[](v3 p){f r=len(p.x,p.z);f d=1e3;for(int i=0;i<9;i++)d=mn(d,len(r-(24+i*16.6f),p.y-204)-2.1f);v2 a=arep({p.x,p.z},4,deg(45));return smin(d,mx(len(a.y,p.y-200)-2.6f,mx(-a.x,r-160)),1);});
  add("stand","dark",V(-200,-216,-240),V(200,216,40),1.f,14000,110000,[](v3 p){f d=S2.d(p)-12;v3 q=V(fabsf(p.x),p.y,p.z);f l=caps(q,V(172,-60,-214),V(172,-60,-10),11);l=mn(l,caps(q,V(172,60,-214),V(172,60,-10),11));d=smin(d,l,6);return smin(d,mx(len(p.y,p.z+4)-20,fabsf(q.x-171)-6),4);});
  add("knobs","accent",V(-214,-40,-30),V(214,40,40),.8f,6000,50000,[](v3 p){v3 q=V(fabsf(p.x)-190,p.y,p.z+4);f r=len(q.y,q.z);f d=cyl(r,q.x,22,10,4);v2 a=arep({q.y,q.z},6);return smax(d,-(len(a.x-27,a.y)-9),3);});
  add("handle","plast2",V(-24,-150,140),V(24,150,234),.8f,6000,50000,[](v3 p){v3 q=V(p.x*.7f,p.y,p.z);return TP.d(q)-11;});
  add("hgrip","rubber",V(-26,-86,194),V(26,86,236),.6f,5000,40000,[](v3 p){v3 q=V(p.x*.7f,p.y,p.z-214);f r=len(q.x,q.z);f d=smax(r-14.6f,fabsf(p.y)-72,3);f g=rep(p.y,9,-7,7);return smax(d,-mx(fabsf(g)-1.2f,13.2f-r),.7f);});
  add("boxc","plast2",V(-110,-196,-230),V(110,-40,-140),.7f,8000,70000,[](v3 p){v3 q=rx(p-V(0,-126,-186),deg(-14));f d=box(q,84,54,30,9);return d;});
  add("bface","shell",V(-80,-200,-226),V(80,-160,-150),.5f,3000,24000,[](v3 p){v3 q=rx(p-V(0,-126,-186),deg(-14));return box(q+V(0,54.4f,0),76,1.6f,23,3);});
  add("bknob","accent",V(-70,-222,-226),V(70,-170,-150),.5f,8000,60000,[](v3 p){v3 q=rx(p-V(0,-126,-186),deg(-14));f x=fabsf(q.x)-38;f r=len(x,q.z);f d=cone(r,-(q.y+66),11,18,16,2.5f);v2 a=arep({x,q.z},16);d=smax(d,-(len(a.x-18.6f,a.y)-2.f),.8f);return smin(d,mx(rrect(rot({x,q.z},deg(30)),2.6f,14,2),fabsf(q.y+76)-4),2);});
  add("feet","rubber",V(-200,-216,-246),V(200,216,-196),.8f,3000,20000,[](v3 p){v3 q=V(fabsf(p.x)-110,fabsf(p.y)-190,p.z+216);return smax(len(q.y,q.z)-17,fabsf(q.x)-26,4);});
}
