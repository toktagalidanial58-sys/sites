// Генератор: рама, бак, двигатель, альтернатор, щиток с розетками. Длина вдоль x, зритель -y
#include "util.hpp"
static const Path F1=bend({{-290,-205,-210,70},{290,-205,-210,70},{290,-205,215,70},{-290,-205,215,70}},12,true);
static const Path X1=bend({{-290,-205,120,0},{-290,205,120,0}}),X2=bend({{290,-205,120,0},{290,205,120,0}}),X3=bend({{-180,-205,-210,0},{-180,205,-210,0}}),X4=bend({{170,-205,-210,0},{170,205,-210,0}}),X5=bend({{-290,-205,-120,0},{-290,205,-120,0}}),X6=bend({{290,-205,-120,0},{290,205,-120,0}});
static f tank(v3 p){f d=box(p-V(0,0,158),232,186,46,34);f t=smax(d,-(p.z-116),1);(void)t;return smin(d,ell(p-V(0,0,178),215,170,44),30);}
void build(){
  add("frame","dark",V(-312,-228,-232),V(312,228,238),.9f,16000,130000,[](v3 p){v3 q=V(p.x,-fabsf(p.y),p.z);f d=F1.d(q)-14.5f;d=mn(d,mn(mn(X1.d(p),X2.d(p)),mn(mn(X3.d(p),X4.d(p)),mn(X5.d(p),X6.d(p))))-14.f);f pl=box(V(fabsf(p.x+5)-175,p.y,p.z+206),26,204,3,2);return mn(d,pl);});
  add("feet","rubber",V(-250,-230,-262),V(250,230,-222),.8f,2400,16000,[](v3 p){v3 q=V(fabsf(p.x)-200,fabsf(p.y)-205,p.z+240);return smin(cyl(len(q.x,q.y),q.z,21,15,4),cyl(len(q.x,q.y),q.z+10,25,5,3),4);});
  add("tank","paint",V(-248,-204,96),V(248,204,232),.8f,14000,140000,[](v3 p){f d=tank(p);d=smax(d,-(p.z-112),4);f se=smax(fabsf(p.z-152)-1.8f,box(p-V(0,0,158),241,195,60,42),1);d=smin(d,se,2.5f);f reg=mx(rrect({p.x,p.y},150,104,26),170-p.z);d=inset(d,reg,3,2.5f);d=smin(d,cyl(len(p.x-150,p.y),p.z-214,34,10,3),8);return d;});
  add("cap","plast2",V(110,-40,206),V(190,40,252),.6f,3500,30000,[](v3 p){f r=len(p.x-150,p.y);f d=cyl(r,p.z-232,30,10,4);v2 a=arep({p.x-150,p.y},18);d=smax(d,-(len(a.x-32.4f,a.y)-3.6f),1.f);return smin(d,box(p-V(150,0,243),6,22,5,3),4);});
  add("gauge","white",V(-190,-24,206),V(-110,24,232),.6f,1200,9000,[](v3 p){return cyl(len(p.x+150,p.y),p.z-216,17,6,2);});
  add("case","alu",V(-214,-150,-206),V(40,150,20),.9f,16000,130000,[](v3 p){f d=box(p-V(-96,0,-110),96,112,82,20);f c=cyl(len(p.y,p.z+100),p.x+110,98,92,10);d=smin(d,c,18);for(int i=-3;i<=3;i++){d=smin(d,mx(fabsf(p.y-i*30.f)-2.f,box(p-V(-96,0,-112),100,116,88,20)),3);}d=smin(d,box(p-V(-96,0,-196),108,120,8,3),4);return d;});
  add("cylh","alu",V(-190,-196,-110),V(0,-60,90),.9f,16000,130000,[](v3 p){v3 q=rx(p-V(-95,-96,-20),deg(-32));f d=box(q,44,58,44,10);f fz=rep(q.y,11.f,-5,5);f fin=smax(fabsf(fz)-1.7f,rrect({q.x,q.z},72,66,16),1);fin=mx(fin,fabsf(q.y)-60);d=smin(d,fin,2.5f);return d;});
  add("filter","plast2",V(-210,-214,-10),V(-70,-116,108),.8f,8000,70000,[](v3 p){v3 q=p-V(-140,-166,52);f d=box(q,60,40,46,14);d=smax(d,-(fabsf(q.y-6)-.8f)*1.f-0*1,.1f)>1e8?d:inset(d,fabsf(q.y-6)-.9f,1.4f,.6f);f s=slots({q.x,q.z+2},2.f,10,3,26);d=smax(d,-mx(s,q.y+34),1);return smin(d,cyl(len(q.x,q.z),q.y+42,9,5,2),1.5f);});
  add("recoil","paint",V(-262,-118,-216),V(-196,118,18),.8f,14000,120000,[](v3 p){v3 q=p-V(-226,0,-100);f r=len(q.y,q.z);f d=cyl(r,q.x,104,26,16);d=mx(d,-(d+4));v2 a=arep({q.y,q.z},24);f sl=rrect({a.x-74,a.y},18,3.4f,3.2f);d=smax(d,-mx(sl,q.x+8),1);f rg=mx(fabsf(r-46)-1.4f,q.x+10);d=smin(d,mx(rg,-(q.x+30)),1.5f);f c=cyl(r,q.x+20,40,10,5);return smin(d,c,3);});
  add("pull","plast2",V(-284,-70,-60),V(-240,40,20),.6f,3000,24000,[](v3 p){v3 q=p-V(-262,-20,-22);f d=caps(q,V(0,-34,-8),V(0,34,8),9);return smax(d,-(len(q.x+8,rep(q.y,9,-3,3))-2.f),1);});
  add("alt","alu2",V(20,-130,-226),V(262,130,34),.9f,16000,130000,[](v3 p){v3 q=p-V(130,0,-96);f r=len(q.y,q.z);f d=cyl(r,q.x,112,96,14);d=mx(d,-(d+6));v2 a=arep({q.y,q.z},20);f s=rrect({a.x-72,a.y},24,4.2f,4);d=smax(d,-mx(s,60-q.x),1.2f);d=smax(d,-mx(fabsf(a.y)-3.6f,mx(fabsf(q.x-10)-46,104-r)),1);d=smin(d,cyl(r,q.x-90,34,10,4),5);d=smin(d,box(q+V(0,0,108),80,70,12,3),6);return d;});
  add("altin","copper",V(60,-100,-190),V(222,100,0),.9f,6000,50000,[](v3 p){v3 q=p-V(140,0,-96);f r=len(q.y,q.z);f w=1.2f*cosf(atan2f(q.z,q.y)*60);return smax(tube(r,q.x,92+w,50,70,10),-1e3f,1)*.8f;});
  add("muff","steel",V(-196,60,-60),V(10,210,100),.9f,8000,60000,[](v3 p){v3 q=p-V(-94,140,30);f d=box(q,84,58,46,16);v2 g={rep(q.x,12.f,-6,6),rep(q.z,12.f,-3,3)};d=smax(d,-mx(len(g)-3.4f,50-q.y),.8f);return d;});
  add("panel","plast2",V(22,-226,-150),V(262,-140,84),.7f,14000,120000,[](v3 p){v3 q=p-V(142,-184,-34);f d=box(q,112,32,106,12);d=inset(d,mx(rrect({q.x,q.z},102,96,8),q.y+20),2.2f,1);
     for(int i=-1;i<=1;i+=2){f r=len(q.x-i*50.f,q.z+44);f ff=mx(r-35,q.y+20);d=mn(d,cyl(r,q.y+31,36,5,2));d=smax(d,-mx(r-27,q.y+18),1);(void)ff;f in=cyl(r,q.y+22,19.5f,5,1.5f);for(int k=-1;k<=1;k+=2)in=smax(in,-(len(q.x-i*50.f-k*9.5f,q.z+44)-2.9f),.4f);d=mn(d,in);}
     return d;});
  add("pface","shell",V(34,-222,40),V(250,-196,76),.5f,3000,24000,[](v3 p){v3 q=p-V(142,-184,-34);f d=box(V(q.x-34,q.y+31.6f,q.z-64),56,2,26,3);return d;});
  add("volt","white",V(60,-226,2),V(120,-200,62),.5f,3000,24000,[](v3 p){v3 q=p-V(92,-214,30);f r=len(q.x,q.z);return mn(cyl(r,q.y+1,22,2,1),1e3f);});
  add("bezel","dark",V(56,-232,-6),V(128,-200,66),.5f,3000,24000,[](v3 p){v3 q=p-V(92,-216,30);f r=len(q.x,q.z);f d=tube(r,q.y,28,22.6f,8,2);f nd=mx(rrect(rot({q.x,q.z},deg(-34))-v2{0,8},.8f,11,.6f),fabsf(q.y+0)-3.6f);return mn(d,nd);});
  add("brk","accent",V(150,-236,2),V(250,-200,60),.5f,3000,24000,[](v3 p){v3 q=p-V(196,-216,30);f d=box(q,20,7,14,3);d=mn(d,box(rx(q+V(0,8,0),deg(18)),15,5,9,2));return d;});
  add("bolts","steel",V(20,-240,-150),V(262,-200,80),.5f,2500,16000,[](v3 p){v3 q=V(fabsf(p.x-142)-102,fabsf(p.z+34)-96,-(p.y+217));return screwHead(V(q.x,q.y,q.z),5);});
  add("switchr","red",V(100,-236,-60),V(184,-200,-10),.5f,2000,14000,[](v3 p){v3 q=p-V(142,-214,-34);f d=box(rx(q,deg(10)),10,8,15,2.5f);return d;});
}
