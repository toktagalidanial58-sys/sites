// Виброплита: плита, вибратор, двигатель, рукоять. Вперёд -x
#include "util.hpp"
static const Poly BP=fil({{-292,40,6},{-268,-6,40},{-214,-34,60},{170,-34,60},{226,0,40},{246,42,6},{234,46,4},{208,8,40},{166,-18,50},{-210,-18,50},{-258,8,40},{-280,44,4}});
static const Path HB=bend({{150,-168,60,0},{182,-168,190,60},{470,-168,720,60},{520,-168,790,50},{520,168,790,50},{470,168,720,60},{182,168,190,60},{150,168,60,0}},12);
static const Path LB=bend({{-206,-96,60,0},{-206,-96,420,60},{-206,96,420,60},{-206,96,60,0}},12);
static f D;
void build(){
  add("base","iron",V(-310,-222,-50),V(260,222,130),.9f,14000,120000,[](v3 p){f d=smax(BP.sd({p.x,p.z}),fabsf(p.y)-210,6);v3 q=abs3y(p);f r=smax(fabsf(q.y-150)-7,mx(fabsf(p.x+16)-190,mx(p.z-20-26*ss(200,0,fabsf(p.x+16)),-p.z-24)),3);d=smin(d,r,8);f b=box(p-V(-20,0,8),150,120,24,8);d=smin(d,b,10);return smin(d,cy(V(p.x+150,p.y,p.z-26),44,96,6),14);});
  add("vibe","alu",V(-220,-140,-20),V(-80,140,100),.9f,6000,50000,[](v3 p){v3 q=V(p.x+150,p.y,p.z-34);f r=len(q.x,q.z);f d=cyl(r,q.y,52,104,6);v2 a=arep({q.x,q.z},6);d=smin(d,cyl(len(a.x-42,a.y),fabsf(q.y)-104,7,5,1),2);return d;});
  add("deck","dark",V(-250,-170,60),V(220,170,110),.9f,6000,50000,[](v3 p){f d=box(p-V(-10,0,84),190,132,8,5);v3 q=V(fabsf(p.x+10)-160,fabsf(p.y)-104,p.z-60);return smin(d,cyl(len(q.x,q.y),q.z,20,24,4),4);});
  add("case","alu",V(-130,-130,84),V(150,130,300),.9f,14000,120000,[](v3 p){f d=box(p-V(10,0,160),92,88,72,18);d=smin(d,cy(p-V(10,0,160),78,104,8),14);for(int i=-3;i<=3;i++)d=smin(d,mx(fabsf(p.x-10-i*26.f)-1.8f,box(p-V(10,0,160),96,92,76,18)),3);return smin(d,box(p-V(10,0,98),112,104,9,3),5);});
  add("fins","alu",V(-190,-80,130),V(-20,80,320),.9f,14000,120000,[](v3 p){v3 q=ry(p-V(-86,0,232),deg(24));f d=box(q,40,40,44,10);f fz=rep(q.x,10.5f,-4,4);f fin=smax(fabsf(fz)-1.6f,rrect({q.y,q.z},62,58,14),1);return smin(d,fin,2.5f);});
  add("tank","paint",V(-60,-130,280),V(200,130,410),.9f,12000,110000,[](v3 p){v3 q=p-V(72,0,340);f d=box(q,112,104,42,30);d=smin(d,ell(q-V(0,0,14),104,96,46),26);f se=smax(fabsf(q.z+4)-1.8f,box(q,120,112,60,38),1);return smin(d,se,2.5f);});
  add("cap","plast2",V(40,-50,384),V(140,50,430),.7f,3500,30000,[](v3 p){f r=len(p.x-88,p.y);f d=cyl(r,p.z-404,30,11,4);v2 a=arep({p.x-88,p.y},16);return smax(d,-(len(a.x-32.4f,a.y)-4.f),1);});
  add("filter","plast2",V(-60,-190,200),V(130,-84,330),.8f,8000,70000,[](v3 p){v3 q=p-V(30,-138,266);f d=box(q,70,40,48,16);d=inset(d,fabsf(q.y-6)-1.f,1.6f,.7f);f s=slots({q.x,q.z},2.2f,11,3,26);d=smax(d,-mx(s,q.y+34),1);return smin(d,cyl(len(q.x,q.z),q.y+42,10,5,2),1.5f);});
  add("muff","steel",V(-80,90,200),V(150,200,330),.9f,6000,50000,[](v3 p){return box(p-V(30,146,262),84,40,46,18);});
  add("recoil","paint",V(-80,-160,70),V(110,-96,250),.8f,12000,110000,[](v3 p){v3 q=p-V(10,-122,160);f r=len(q.x,q.z);f d=cyl(r,q.y,84,24,14);d=mx(d,-(d+4));v2 a=arep({q.x,q.z},22);f sl=rrect({a.x-60,a.y},14,3.f,2.8f);d=smax(d,-mx(sl,q.y+6),1);return smin(d,cyl(r,q.y+18,32,9,5),3);});
  add("pull","plast2",V(-30,-200,170),V(70,-140,250),.6f,3000,22000,[](v3 p){v3 q=p-V(20,-166,206);return caps(q,V(-32,0,-10),V(32,0,12),9);});
  add("belt","accent",V(-240,96,-10),V(90,170,230),.8f,8000,70000,[](v3 p){v3 a=V(-150,132,34),b=V(10,132,160);f d=caps2(V(p.x,132,p.z),a,b,58,66);d=smax(d,fabsf(p.y-132)-24,8);f r=caps2(V(p.x,132,p.z),a,b,38,46);return inset(d,mx(fabsf(r)-2,128-p.y),1.8f,1);});
  add("bar","dark",V(120,-200,40),V(560,200,830),1.f,12000,90000,[](v3 p){v3 q=p;f d=HB.d(q)-13.5f;f br=caps(p,V(250,-168,322),V(250,168,322),10);d=mn(d,br);f pv=cyl(len(p.x-160,p.z-86),fabsf(p.y)-160,30,12,4);return smin(d,pv,6);});
  add("grips","rubber",V(480,-160,760),V(560,160,820),.7f,6000,50000,[](v3 p){f r=len(p.x-520,p.z-790);f d=smax(r-20-1.2f*cosf(p.y*.1f),fabsf(fabsf(p.y)-62)-46,4);f k=fabsf(p.y)-62;k=k-10.f*clampf(roundf(k/10.f),-3,3);return smax(d,-mx(fabsf(k)-1.4f,18.6f-r),.8f);});
  add("throt","accent",V(360,-220,500),V(480,-150,640),.7f,3000,22000,[](v3 p){v3 q=p-V(415,-182,612);f d=cyl(len(q.x,q.z),q.y,17,9,3);return smin(d,caps(q,V(0,-6,0),V(10,-16,-66),7),6);});
  add("lift","dark",V(-240,-130,40),V(-170,130,440),1.f,6000,40000,[](v3 p){return LB.d(p)-12;});
  add("damp","rubber",V(-250,-170,20),V(220,170,86),.8f,5000,40000,[](v3 p){v3 q=V(fabsf(p.x+10)-160,fabsf(p.y)-104,p.z-46);f r=len(q.x,q.y);return smax(r-25-2.f*cosf(q.z*.5f),fabsf(q.z)-20,3)*.85f;});
  add("bolts","steel",V(-250,-170,80),V(230,170,116),.7f,3000,20000,[](v3 p){v3 q=V(fabsf(p.x+10)-160,fabsf(p.y)-104,p.z-90);return hexBolt(q,12,9);});
}
