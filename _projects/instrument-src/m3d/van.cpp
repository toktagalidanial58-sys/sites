// Фургон доставки, единица = 1 см, едет вправо (+x), зритель -y, земля z=0
#include "util.hpp"
static const Poly B=fil({{-264,32,10},{-267,224,18},{-244,238,40},{100,238,44},{166,200,90},{207,148,26},{254,121,26},{271,86,26},{268,32,12}});
static const Poly WN=fil({{84,150,7},{84,214,9},{118,214,26},{158,184,40},{186,150,7}});
static const Poly WS=fil({{128,226,8},{172,198,60},{212,151,8},{240,170,4},{200,240,4}});
static f hw(f z,f x){return 99-9*ss(130,238,z)-7*ss(150,268,x)*1.f;}
static f body(v3 p){return smax(B.sd({p.x,p.z}),fabsf(p.y)-hw(p.z,p.x),17);}
static f arch(v3 p,f R){return mn(len(p.x+160,p.z-35)-R,len(p.x-184,p.z-35)-R);}
static f win(v3 p,f g){return mx(WN.sd({p.x,p.z})-g,60-fabsf(p.y));}
static f wsh(v3 p,f g){return mx(WS.sd({p.x,p.z})-g,fabsf(p.y)-80-g);}
void build(){
  add("body","vanw",V(-272,-102,28),V(276,102,242),.75f,30000,330000,[](v3 p){f o=body(p);f d=smax(o,-(arch(p,45)),2);d=inset(d,win(p,.6f),1.3f,.5f);d=inset(d,wsh(p,.6f),1.3f,.5f);
     f y=60-fabsf(p.y);f g=mx(mn(fabsf(p.x-72),fabsf(p.x+66)),mx(p.z-226,52-p.z));g=mn(g,mx(fabsf(p.z-224),mx(p.x-72,-66-p.x)));g=mn(g,mx(fabsf(p.z-50),mx(p.x-190,-66-p.x)));f dr=mx(fabsf(p.x-190-(p.z-150)*-.02f),mx(p.z-150,60-p.z));g=mn(g,dr);d=inset(d,mx(g-.42f,y),.9f,.3f);
     d=inset(d,mx(mx(fabsf(p.z-152)-1.5f,mx(p.x+70,-240-p.x)),y),1.1f,.6f);d=inset(d,mx(rrect({p.x+152,p.z-124},76,20,5),y),0.f,.1f);
     f hd=mx(fabsf(p.x-256+(p.z-121)*1.3f)-.5f,1e3f);(void)hd;d=inset(d,mx(rrect({p.x-90,p.z-128},8,2.4f,2.2f),y),1.6f,.8f);d=inset(d,mx(rrect({p.x-54,p.z-128},8,2.4f,2.2f),y),1.6f,.8f);
     return d;});
  add("stripe","paint",V(-274,-104,50),V(276,104,92),.7f,9000,90000,[](v3 p){f o=body(p)-.35f;f s=mx(o,-(o+1.4f));f z=fabsf(p.z-80)-6.f;f d=smax(s,z,.4f);d=smax(d,-(arch(p,46.5f)),.5f);f g=mx(mn(fabsf(p.x-72),fabsf(p.x+66))-.42f,60-fabsf(p.y));return smax(d,-g,.3f);});
  add("sill","plast2",V(-276,-106,26),V(278,106,74),.75f,14000,120000,[](v3 p){f o=body(p)-1.1f;f s=mx(o,-(o+5));f d=smax(s,p.z-56,1.5f);d=smax(d,-(arch(p,43)),1);f a=mx(mx(arch(p,49),-arch(p,43)),mx(o,-(o+5)));d=mn(d,a);f bf=mx(mx(o,-(o+6)),mx(p.z-72,236-p.x));d=smin(d,bf,3);f br=mx(mx(o,-(o+6)),mx(p.z-66,p.x+246));return smin(d,br,3);});
  add("glass","glass",V(70,-102,140),V(250,102,242),.7f,9000,80000,[](v3 p){f o=body(p)+.7f;f s=mx(o,-(o+3));f a=mx(s,win(p,-.3f));a=mx(a,-(fabsf(p.x-122)-.9f));return mn(a,mx(s,wsh(p,-.3f)));});
  add("lamp","lampw",V(218,-104,84),V(276,104,126),.6f,6000,50000,[](v3 p){f o=body(p)-.3f;f s=mx(o,-(o+3));static const Poly Q=fil({{226,112,3},{250,113,4},{266,96,4},{258,92,3},{238,100,4}});return mx(s,mx(Q.sd({p.x,p.z}),62-fabsf(p.y)));});
  add("tail","red",V(-272,-104,90),V(-250,104,180),.6f,4000,30000,[](v3 p){f o=body(p)-.3f;f s=mx(o,-(o+3));return mx(s,mx(rrect({p.x+262,p.z-136},7,30,3),62-fabsf(p.y)));});
  add("mirror","plast2",V(160,-128,136),V(200,128,186),.6f,5000,40000,[](v3 p){v3 q=V(p.x-176,fabsf(p.y)-110,p.z-164);f d=box(q,7,9,16,5);return smin(d,caps(q,V(0,-14,-15),V(0,-2,-13),3.4f),3);});
  add("hand","plast2",V(40,-106,120),V(110,106,136),.5f,3000,20000,[](v3 p){v3 q=V(p.x,fabsf(p.y)-98.6f,p.z-128.6f);return mn(box(V(q.x-90,q.y,q.z),6.6f,1.4f,1.3f,1),box(V(q.x-54,q.y,q.z),6.6f,1.4f,1.3f,1));});
  add("inner","rubber",V(-240,-90,24),V(250,90,80),1.6f,4000,20000,[](v3 p){return box(p-V(4,0,52),236,86,24,8);});
}
