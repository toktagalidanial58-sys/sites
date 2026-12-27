// Алюминиевая стремянка: лицо к зрителю (-y), земля z=-830
#include "util.hpp"
static v3 A1=V(262,-430,-812),B1=V(190,-34,800),A2=V(262,400,-812),B2=V(206,20,740);
static f railF(v3 p){v3 q=V(fabsf(p.x),p.y,p.z);f a,s,n;f d=beam(q,A1,B1,V(1,0,0),34,12.5f,3,&a,&s,&n);d=smax(d,-(rrect({s,n-13},20,6,1)),.8f);return smax(d,-(rrect({s,n+13},27,9.5f,2)),.8f);}
static f railB(v3 p){v3 q=V(fabsf(p.x),p.y,p.z);f a,s,n;f d=beam(q,A2,B2,V(1,0,0),25,11,3,&a,&s,&n);return smax(d,-(rrect({s,n+12},18,8.f,2)),.8f);}
void build(){
  add("railsF","alu",V(-300,-480,-830),V(300,40,830),1.f,16000,130000,railF);
  add("railsB","alu",V(-300,-20,-830),V(300,450,780),1.f,14000,110000,railB);
  add("steps","alu",V(-270,-420,-600),V(270,0,640),1.f,26000,200000,[](v3 p){f d=1e3;for(int i=0;i<5;i++){f z=-545+i*276.f;f t=(z+812)/1612;f y=-430+t*396,w=262-t*72-6;v3 q=p-V(0,y+4,z);f b=box(q,w,42,14,3);b=smax(b,-box(q+V(0,0,5),w+20,38,12,2),.8f);f g=rep(q.y,8.4f,-4,4);b=smax(b,-(len(g,q.z-14.4f)-1.7f),.6f);d=mn(d,b);}return d;});
  add("barsB","alu",V(-270,0,-700),V(270,430,640),1.f,10000,70000,[](v3 p){f d=1e3;for(int i=0;i<4;i++){f z=-560+i*380.f;f t=(z+812)/1552;f y=400-t*380,w=262-t*56-4;f b=smax(rrect({p.y-y,p.z-z},15,15,5),fabsf(p.x)-w,1);b=smax(b,-(rrect({p.y-y,p.z-z},12.6f,12.6f,3)),.4f);d=mn(d,b);}return d;});
  add("top","plast2",V(-250,-110,770),V(250,90,850),.9f,14000,120000,[](v3 p){f d=box(p-V(0,-8,812),216,84,20,12);d=smax(d,-(box(p-V(0,-8,838),200,68,18,10)),2);d=smax(d,-(cz(p-V(120,-8,812),30,40,2)),2);f r=box(p-V(-70,-8,822),1.5f,60,8,1);d=mn(d,r);v3 q=V(fabsf(p.x),p.y,p.z);d=smin(d,box(q-V(196,-6,796),18,60,26,6),6);return d;});
  add("tray","accent",V(-250,-120,780),V(250,-60,840),.9f,4000,30000,[](v3 p){f d=box(p-V(0,-93,812),170,4,11,3);return d;});
  add("hinge","steel",V(-260,-70,700),V(260,70,800),.8f,6000,40000,[](v3 p){v3 q=V(fabsf(p.x)-214,p.y,p.z);f d=smax(smin(len(q.y+28,q.z-740)-22,smin(len(q.y-22,q.z-726)-20,mx(fabsf(q.z-734)-16,fabsf(q.y)-26),10),10),fabsf(q.x)-3,1);f b=mn(cyl(len(q.y+28,q.z-740),q.x-4,9,6,1.5f),cyl(len(q.y-22,q.z-726),q.x-4,9,6,1.5f));return mn(d,b);});
  add("strap","steel",V(-280,-300,-120),V(280,300,80),.8f,6000,40000,[](v3 p){v3 q=V(fabsf(p.x)-222,p.y,p.z);f d=beam(q,V(0,-242,-20),V(0,6,-44),V(1,0,0),11,2,1);d=mn(d,beam(q,V(4,0,-44),V(4,212,-20),V(1,0,0),11,2,1));f b=mn(cyl(len(q.y+236,q.z+20),q.x,8,7,1.5f),mn(cyl(len(q.y-3,q.z+44),q.x+2,8,7,1.5f),cyl(len(q.y-206,q.z+20),q.x,8,7,1.5f)));return mn(d,b);});
  add("feet","rubber",V(-310,-490,-850),V(310,460,-740),.9f,8000,60000,[](v3 p){v3 q=V(fabsf(p.x),p.y,p.z);f d=box(q-V(262,-428,-800),20,42,34,8);d=mn(d,box(q-V(262,398,-800),18,33,32,8));f g=rep(p.z+826,6,0,3);return smax(d,-mx(fabsf(g)-1.2f,-(d+1.6f)),.6f);});
  add("label","shell",V(-262,-440,-300),V(262,-200,0),.8f,3000,20000,[](v3 p){f a,s,n;v3 q=V(p.x,p.y,p.z);f d=beam(q,A1,B1,V(1,0,0),17,13.2f,.4f,&a,&s,&n);return mx(d,mx(fabsf(a-760)-120,n<0?1.f:-1e3f));});
}
