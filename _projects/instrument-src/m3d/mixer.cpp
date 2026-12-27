// Бетономешалка: барабан наклонён, ось опрокидывания вдоль y, земля z=-640
#include "util.hpp"
static const f TA=deg(38);
static v3 L(v3 p){return ry(p,-TA);} // локально: x вдоль оси барабана к горловине
static const Poly DP=fil({{-330,0,0},{-330,180,26},{-300,215,20},{-62,322,14},{62,322,14},{318,196,8},{330,196,3},{330,0,0}});
static const Path YK=bend({{0,368,0,0},{-150,368,0,90},{-408,200,0,80},{-408,-200,0,80},{-150,-368,0,90},{0,-368,0,0}},12);
static const Path LG=bend({{-20,0,0,0},{-350,0,-640,0}}),LF=bend({{20,0,0,0},{330,0,-640,0}}),CR=bend({{-262,0,-470,0},{250,0,-470,0}});
static const Path HW=bend({{190,0,0,0},{0,0,190,0}});
void build(){
  add("drum","paint",V(-440,-350,-440),V(460,350,460),1.1f,20000,200000,[](v3 p){v3 q=L(p);f r=len(q.y,q.z);f d=DP.sd({q.x,r});f o=d;d=mx(d,-(d+4));d=smax(d,-mx(r-190,-(q.x-300)),1);
     f lip=torus(r,q.x-326,197,6.5f);d=smin(d,lip,3);f b=smin(fabsf(q.x-62)-3.f,fabsf(q.x+62)-3.f,.1f);d=smin(d,mx(b,fabsf(o)-5),2);
     for(int i=0;i<3;i++){v2 w=rot({q.y,q.z},i*2*PI/3+q.x*.0022f);f bl=mx(fabsf(w.y)-2.2f,mx(120-w.x,o+2));bl=mx(bl,fabsf(q.x-30)-220);d=mn(d,bl);}return d*.92f;});
  add("ring","iron",V(-300,-372,-372),V(300,372,372),1.f,20000,150000,[](v3 p){v3 q=L(p);f r=len(q.y,q.z);v3 g=V(q.y,q.z,q.x+30);f d=gear(g,356,15,96,15);d=smax(d,-(r-320),1);v2 a=arep({q.y,q.z},4,deg(45));f e=box(V(a.x-338,a.y,q.x+30),12,30,22,3);return smin(d,e,4);});
  add("yoke","dark",V(-420,-400,-300),V(120,400,420),1.1f,14000,100000,[](v3 p){v3 q=L(p);f d=YK.d(q)-22;f h=cyl(len(q.y,q.z),q.x+372,40,40,6);return smin(d,h,8);});
  add("stand","dark",V(-400,-450,-660),V(380,450,40),1.1f,16000,120000,[](v3 p){v3 q=V(p.x,fabsf(p.y)-405,p.z);f d=mn(LG.d(q),LF.d(q))-21;d=mn(d,CR.d(q)-15);f cr=caps(p,V(-262,-405,-470),V(-262,405,-470),17);cr=mn(cr,caps(p,V(250,-405,-470),V(250,405,-470),17));d=mn(d,cr);f hb=cyl(len(q.x,q.z),q.y,42,26,5);d=smin(d,hb,8);f ft=box(q-V(330,0,-632),44,30,6,3);return smin(d,ft,6);});
  add("axle","steel",V(-380,-520,-560),V(-300,520,-480),1.f,2500,16000,[](v3 p){return cyl(len(p.x+338,p.z+520),p.y,11,510,2);});
  add("tyres","tyre",V(-470,-520,-650),V(-206,520,-390),1.f,12000,90000,[](v3 p){return tyre(V(p.x+338,fabsf(p.y)-468,p.z+520),124,34,22);});
  add("rims","shell",V(-470,-520,-650),V(-206,520,-390),1.f,9000,70000,[](v3 p){return rim(V(p.x+338,fabsf(p.y)-468,p.z+520),124,34,5,26);});
  add("wheel","accent",V(-230,-520,-230),V(230,-430,230),1.f,12000,90000,[](v3 p){v3 q=V(p.x,p.y+478,p.z);f r=len(q.x,q.z);f d=torus(r,q.y,200,13);v2 a=arep({q.x,q.z},5,deg(18));f s=mx(len(a.y,q.y*(1.f))-9.f,mx(r-198,-a.x));d=smin(d,s,8);return smin(d,cyl(r,q.y,34,16,5),6);});
  add("lock","dark",V(-160,-470,-160),V(160,-440,160),1.f,8000,60000,[](v3 p){v3 q=V(p.x,p.y+452,p.z);f r=len(q.x,q.z);f d=cyl(r,q.y,128,6,1.5f);v2 a=arep({q.x,q.z},12);d=smax(d,-(len(a.x-126,a.y)-11),2);a=arep({q.x,q.z},6);return smax(d,-(len(a.x-76,a.y)-21),2);});
  add("motor","shell",V(-150,430,-210),V(150,600,190),1.f,16000,140000,[](v3 p){v3 q=p-V(0,512,-10);f d=box(q,118,72,164,30);d=mx(d,-(d+5));f s=slots({q.x,q.z-20},3.2f,15,5,60);d=smax(d,-mx(s,60-q.y),1.5f);f s2=slots({q.y,q.z-30},3.2f,15,2,56);d=smax(d,-mx(s2,106-fabsf(q.x)),1.5f);d=inset(d,fabsf(q.y+18)-1.2f,2,1);return d;});
  add("sw","red",V(-60,560,-160),V(60,612,-60),.8f,3000,20000,[](v3 p){return box(p-V(-18,588,-118),14,8,18,4);});
  add("sw2","green",V(-60,560,-160),V(60,612,-60),.8f,3000,20000,[](v3 p){return box(p-V(18,588,-118),14,8,18,4);});
}
