// Компрессор: ресивер вдоль x, голова и мотор сверху
#include "util.hpp"
static const Path HB=bend({{250,-90,40,0},{300,-90,150,50},{352,-90,232,40},{352,90,232,40},{300,90,150,50},{250,90,40,0}},12);
static const Path PP=spline({{-64,-70,250},{-84,-120,240},{-110,-138,190},{-116,-130,120},{-110,-96,70}},12);
void build(){
  add("tank","paint",V(-330,-150,-150),V(330,150,150),1.f,16000,160000,[](v3 p){f r=len(p.y,p.z);f d=cyl(r,p.x,126,250,1);f x=fabsf(p.x)-250;f e=ell(V(mx(x,0),p.y,p.z),58,126,126);d=x>0?e:mx(r-126,x-1);d=smin(d,torus(r,fabsf(p.x)-246,125.4f,2.6f),2.5f);d=smin(d,mx(len(p.y+126.f,p.z)-2.2f,fabsf(p.x)-246),2);return d*.92f;});
  add("saddle","dark",V(-190,-110,96),V(200,110,166),.9f,8000,60000,[](v3 p){f d=box(p-V(0,0,146),170,84,6,3);v3 q=V(fabsf(p.x)-130,fabsf(p.y),p.z-128);return smin(d,box(q,9,70,24,3),4);});
  add("motor","shell",V(-10,-100,146),V(220,100,330),.9f,16000,150000,[](v3 p){v3 q=p-V(108,0,236);f r=len(q.y,q.z);f d=smax(cyl(r,q.x,86,92,16),-(q.z+82),6);d=mx(d,-(d+4));v2 a=arep({q.y,q.z},26);d=smax(d,-mx(rrect({a.x-52,a.y},20,3.f,2.8f),84-q.x),1);f s=slots({q.x-20,atan2f(q.y,q.z)*86},2.8f,13,2,46);d=smax(d,-mx(s,60-r),1);return d;});
  add("block","alu",V(-130,-80,146),V(10,80,240),.8f,10000,90000,[](v3 p){f d=box(p-V(-62,0,190),52,58,46,14);d=smin(d,cx(p-V(-62,0,190),50,62,8),8);v2 a=arep({p.y,p.z-190},6);return smin(d,cyl(len(a.x-42,a.y),fabsf(p.x+62)-62,6,5,1),2);});
  add("fins","alu",V(-140,-90,226),V(20,90,370),.8f,16000,140000,[](v3 p){v3 q=p-V(-62,0,292);f d=box(q,34,38,62,10);f z=rep(q.z,11.5f,-5,5);d=smin(d,smax(fabsf(z)-1.8f,rrect({q.x,q.y},58,64,16),1),2.5f);d=smin(d,box(q-V(0,0,64),50,58,8,3),3);return d;});
  add("hbolt","steel",V(-120,-60,350),V(0,60,374),.6f,2500,18000,[](v3 p){v3 q=V(fabsf(p.x+62)-36,fabsf(p.y)-42,p.z-362);return hexBolt(q,8.6f,7);});
  add("airf","plast2",V(-150,-130,290),V(-10,-50,370),.7f,6000,50000,[](v3 p){v3 q=p-V(-62,-94,326);f r=len(q.x,q.z);f d=cyl(r,q.y,32,24,6);v2 a=arep({q.x,q.z},16);d=smax(d,-mx(rrect({a.x-32,a.y},5,2.4f,2),fabsf(q.y+4)-14),.8f);return d;});
  add("pipe","copper",V(-140,-160,50),V(-40,-50,270),.6f,6000,40000,[](v3 p){return PP.d(p)-7;});
  add("press","plast2",V(-290,-60,126),V(-190,60,270),.7f,8000,70000,[](v3 p){f d=box(p-V(-236,0,216),34,42,38,9);d=smin(d,cz(p-V(-236,0,156),12,28,2),4);return d;});
  add("pbtn","red",V(-260,-20,246),V(-212,20,280),.5f,2500,18000,[](v3 p){return smin(cz(p-V(-236,0,262),15,8,4),cz(p-V(-236,0,252),9,8,1),2);});
  add("gauge","dark",V(-300,-110,150),V(-170,-30,260),.5f,8000,60000,[](v3 p){f d=1e3;for(int i=0;i<2;i++){v3 q=p-V(i?-204:-264,-72,196+i*4.f);f r=len(q.x,q.z);d=mn(d,tube(r,q.y,24,20.4f,9,2));d=mn(d,mx(rrect(rot({q.x,q.z},deg(i?-50:30))-v2{0,7},.8f,9,.6f),fabsf(q.y+2.6f)-1));d=mn(d,cyl(r,q.y+2.6f,3,1.6f,.5f));d=mn(d,caps(q,V(0,8,0),V(0,34,0),6));}return d;});
  add("gface","white",V(-300,-90,150),V(-170,-50,260),.5f,3000,20000,[](v3 p){f d=1e3;for(int i=0;i<2;i++){v3 q=p-V(i?-204:-264,-72,196+i*4.f);d=mn(d,cyl(len(q.x,q.z),q.y-2,20.6f,3,.5f));}return d;});
  add("brass","brass",V(-330,-120,110),V(-180,-20,190),.5f,5000,40000,[](v3 p){f d=caps(p,V(-292,-50,166),V(-292,-88,166),8);d=smin(d,cyl(len(p.x+292,p.z-166),p.y+92,12,7,2),2);d=smin(d,caps(p,V(-292,-50,166),V(-236,-20,166),8),3);return d;});
  add("bar","dark",V(230,-120,20),V(380,120,256),.9f,8000,60000,[](v3 p){return HB.d(p)-11.5f;});
  add("grip","rubber",V(330,-84,210),V(376,84,254),.6f,5000,40000,[](v3 p){f r=len(p.x-352,p.z-232);f d=smax(r-16,fabsf(p.y)-70,3);f g=rep(p.y,10,-6,6);return smax(d,-mx(fabsf(g)-1.3f,14.6f-r),.7f);});
  add("tyres","tyre",V(110,-190,-250),V(310,190,-50),.9f,12000,90000,[](v3 p){return tyre(V(p.x-210,fabsf(p.y)-158,p.z+148),92,20,20);});
  add("rims","shell",V(110,-190,-250),V(310,190,-50),.9f,9000,70000,[](v3 p){return rim(V(p.x-210,fabsf(p.y)-158,p.z+148),92,20,5,20);});
  add("axle","steel",V(180,-170,-180),V(240,170,-90),.9f,3000,20000,[](v3 p){f d=cyl(len(p.x-210,p.z+148),p.y,9,160,2);return smin(d,box(V(p.x-210,fabsf(p.y)-60,p.z+126),16,5,30,2),3);});
  add("foot","dark",V(-250,-110,-250),V(-150,110,-90),.9f,5000,40000,[](v3 p){v3 q=V(p.x+200,fabsf(p.y),p.z);f d=caps(q,V(0,40,-110),V(0,76,-218),11);return smin(d,box(q-V(0,0,-116),20,60,8,3),6);});
  add("shoe","rubber",V(-250,-120,-250),V(-150,120,-196),.8f,3000,20000,[](v3 p){v3 q=V(p.x+200,fabsf(p.y)-77,p.z+226);return cyl(len(q.x,q.y),q.z,22,14,5);});
}
