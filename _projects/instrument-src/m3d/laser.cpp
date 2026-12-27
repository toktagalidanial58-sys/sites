// Лазерный нивелир на мини-штативе, лицо к зрителю (-y)
#include "util.hpp"
static f core(v3 p){return box(p,37,54,50,11);}
void build(){
  add("body","shell",V(-42,-60,-56),V(42,60,56),.3f,16000,150000,[](v3 p){f d=core(p);f w=mx(rrect({p.x,p.z-13},20,26,8),p.y+46);d=smax(d,-w,1);f t=mx(rrect({p.x,p.y+20},20,27,8),42-p.z);d=smax(d,-t,1);v3 q=abs3y(p);d=inset(d,mx(rrect({p.y-6,p.z-2},26,24,6),33-fabsf(p.x)),.8f,.3f);d=inset(d,fabsf(p.z+31)-.35f,.7f,.3f);(void)q;return d;});
  add("bump","rubber",V(-46,-62,-60),V(46,62,60),.3f,20000,180000,[](v3 p){f o=core(p);f e=smax(smax(o-3.2f,-(o+.2f),.4f),-mx(fabsf(p.x)-23.f,-1e3f),1.5f);f win=mx(fabsf(p.z-3)-25,fabsf(p.y-4)-33);e=smax(e,-win,3);f g=rep(p.z+2,5.f,-9,9);e=smax(e,-mx(fabsf(g)-.7f,mx(2.3f-o,fabsf(p.y)-60)*1.f),.5f);return e;});
  add("glassf","glass",V(-24,-54,-20),V(24,-40,46),.3f,2500,18000,[](v3 p){return smax(rrect({p.x,p.z-13},19.4f,25.4f,7.6f),fabsf(p.y+48.4f)-2,1);});
  add("glasst","glass",V(-24,-54,36),V(24,14,52),.3f,2500,18000,[](v3 p){return smax(rrect({p.x,p.y+20},19.4f,26.4f,7.6f),fabsf(p.z-44.4f)-2,1);});
  add("lens","chrome",V(-14,-60,-10),V(14,-44,40),.25f,5000,36000,[](v3 p){f d=1e3;for(int i=0;i<2;i++){f r=len(p.x,p.z-(i?24:2));d=mn(d,tube(r,p.y+50.6f,7.2f,4.6f,2,.5f));}return d;});
  add("beam","laser",V(-8,-58,-8),V(8,-46,34),.25f,1200,8000,[](v3 p){f d=1e3;for(int i=0;i<2;i++)d=mn(d,len(V(p.x,p.y+50.f,p.z-(i?24:2)))-3.4f);return d;});
  add("pad","plast2",V(-26,18,44),V(26,52,56),.25f,3000,24000,[](v3 p){return box(p-V(0,34,49.6f),20,13,2.4f,2);});
  add("keys","accent",V(-20,22,46),V(20,46,58),.25f,3000,24000,[](v3 p){return cyl(len(fabsf(p.x)-9,p.y-34),p.z-52,6,1.8f,.8f);});
  add("slab","accent",V(-42,-60,-46),V(42,60,-30),.3f,3000,24000,[](v3 p){f o=core(p);return smax(smax(o-.6f,-(o+1.6f),.3f),fabsf(p.z+38.5f)-3.4f,.6f);});
  add("neck","dark",V(-30,-30,-104),V(30,30,-48),.35f,7000,60000,[](v3 p){f r=len(p.x,p.y);f d=cyl(r,p.z+54,24,5,1.4f);v2 a=arep({p.x,p.y},30);d=smax(d,-(len(a.x-24.8f,a.y)-1.3f),.4f);d=smin(d,cyl(r,p.z+68,13,14,2),4);d=smin(d,cyl(r,p.z+88,19,9,3),3);return d;});
  add("legs","dark",V(-160,-160,-226),V(160,160,-72),.45f,14000,110000,[](v3 p){v2 a=arep({p.x,p.y},3,deg(-90));v3 q=V(a.x,a.y,p.z+88);f d=caps2(q,V(18,0,0),V(134,0,-116),8.5f,6.5f);f o=smax(d,fabsf(q.y)-6.4f,2);f sl=smax(fabsf(q.y)-3.f,-(d+2.6f)-0,.6f);(void)sl;return smin(o,smax(len(q.x-17,q.z)-12,fabsf(q.y)-8.5f,2),3);});
  add("shoes","rubber",V(-170,-170,-236),V(170,170,-180),.45f,4000,30000,[](v3 p){v2 a=arep({p.x,p.y},3,deg(-90));v3 q=V(a.x,a.y,p.z+88);return smin(caps(q,V(116,0,-98),V(136,0,-118),9.4f),len(q-V(138,0,-120))-12,4);});
}
