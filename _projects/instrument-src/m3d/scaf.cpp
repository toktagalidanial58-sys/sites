// Вышка-тура: рамы, диагонали, настил, колёса; земля z=-1500
#include "util.hpp"
static const f X=760,Y=360,R=23;
static f tb(v3 p,v3 a,v3 b,f r){return caps(p,a,b,r);}
void build(){
  add("posts","zinc",V(-840,-440,-1360),V(840,440,1420),2.f,14000,90000,[](v3 p){v3 q=V(fabsf(p.x),fabsf(p.y),p.z);f d=smax(len(q.x-X,q.y-Y)-R,fabsf(p.z-25)-1375,3);for(int i=0;i<3;i++){f z=-1290+i*1300.f;d=smin(d,cyl(len(q.x-X,q.y-Y),p.z-z,R+5,34,2),2);}return d;});
  add("rungs","zinc",V(-840,-400,-1320),V(840,400,1420),2.f,18000,110000,[](v3 p){v3 q=V(fabsf(p.x)-X,p.y,p.z);f z=p.z+1240;f i=clampf(roundf(z/310.f),0,8);z-=310*i;f d=smax(len(q.x,z)-17,fabsf(p.y)-Y,2);return d;});
  add("diag","paint",V(-840,-440,-1300),V(840,440,600),2.f,18000,110000,[](v3 p){v3 q=V(p.x,fabsf(p.y),p.z);f y=Y+R+8;f d=tb(q,V(-X,y,-1220),V(X,y,-360),15);d=mn(d,tb(q,V(X,y+26,-1220),V(-X,y+26,-360),15));d=mn(d,tb(q,V(-X,y,-300),V(X,y,420),15));d=mn(d,tb(q,V(X,y+26,-300),V(-X,y+26,420),15));return d;});
  add("clips","dark",V(-840,-450,-1300),V(840,450,600),2.f,8000,50000,[](v3 p){v3 q=V(fabsf(p.x),fabsf(p.y),p.z);f d=1e3;static const f Z[4]={-1220,-360,-300,420};for(f z:Z)d=mn(d,cyl(len(q.x-X,p.z-z),q.y-(Y+R+22),24,30,5));return d;});
  add("deck","ply",V(-760,-350,480),V(760,350,560),2.f,8000,50000,[](v3 p){f d=box(p-V(0,0,534),716,316,10,3);f h=fabsf(rrect({p.x-430,p.y},210,240,12))-2.4f;return smax(d,-mx(h,530-p.z),1);});
  add("dframe","alu",V(-800,-380,470),V(800,380,556),2.f,10000,60000,[](v3 p){f d=fabsf(rrect({p.x,p.y},734,334,6))-13;d=smax(d,fabsf(p.z-524)-26,3);v3 q=V(fabsf(p.x),fabsf(p.y)-250,p.z);d=smin(d,box(q-V(748,0,528),26,38,20,8),6);return d;});
  add("rail","zinc",V(-840,-440,900),V(840,440,1420),2.f,10000,60000,[](v3 p){v3 q=V(p.x,fabsf(p.y)-Y,p.z);f d=smax(len(q.y,p.z-1330)-17,fabsf(p.x)-X,2);return mn(d,smax(len(q.y,p.z-960)-17,fabsf(p.x)-X,2));});
  add("toe","accent",V(-780,-400,540),V(780,400,680),2.f,6000,40000,[](v3 p){v3 q=V(p.x,fabsf(p.y)-(Y-34),p.z-608);f d=box(q,730,9,56,4);v3 e=V(fabsf(p.x)-(X-34),p.y,p.z-608);return mn(d,box(e,9,320,56,4));});
  add("casth","dark",V(-860,-460,-1420),V(860,460,-1260),1.6f,8000,60000,[](v3 p){v3 q=V(fabsf(p.x)-X,fabsf(p.y)-Y,p.z);f d=cyl(len(q.x,q.y),p.z+1320,34,26,6);f fk=box(q-V(18,0,-1382),40,34,46,8);fk=smax(fk,-box(q-V(22,0,-1400),60,26,50,6),2);return smin(d,fk,8);});
  add("tyres","tyre",V(-880,-460,-1510),V(880,460,-1330),1.6f,14000,90000,[](v3 p){v3 q=V(fabsf(p.x)-X-24,fabsf(p.y)-Y,p.z+1418);return tyre(q,84,22,18);});
  add("rims","shell",V(-880,-460,-1510),V(880,460,-1330),1.6f,12000,80000,[](v3 p){v3 q=V(fabsf(p.x)-X-24,fabsf(p.y)-Y,p.z+1418);return rim(q,84,22,5,18);});
  add("brake","red",V(-920,-420,-1440),V(920,420,-1290),1.6f,4000,30000,[](v3 p){v3 q=V(fabsf(p.x)-X-70,fabsf(p.y)-Y,p.z+1352);return box(ry(q,deg(24)),30,20,7,5);});
}
