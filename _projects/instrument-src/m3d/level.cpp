// Строительный уровень 600 мм, лицо к зрителю
#include "util.hpp"
static f prof(v3 p){return smax(rrect({p.y,p.z},11,27,2.4f),fabsf(p.x)-292,1);}
void build(){
  add("bar","paint",V(-296,-14,-30),V(296,14,30),.5f,20000,160000,[](v3 p){f d=prof(p);d=inset(d,mx(fabsf(p.z)-20,fabsf(fabsf(p.x)-150)-300),2.2f,1.f);d=smax(d,-(rrect({p.x,p.z-6},42,18,6)),.8f);d=smax(d,-(len(fabsf(p.x)-226,p.z)-19),.8f);d=smax(d,-(rrect({fabsf(p.x)-120,p.z},38,12,12)),.8f);return d;});
  add("ends","rubber",V(-306,-16,-32),V(306,16,32),.5f,5000,40000,[](v3 p){return box(V(fabsf(p.x)-295,p.y,p.z),9,12.6f,28.6f,3.4f);});
  add("mach","steel",V(-296,-14,-32),V(296,14,-26),.5f,2500,16000,[](v3 p){return box(p-V(0,0,-27.4f),291,9.6f,.8f,.3f);});
  add("hold","plast2",V(-250,-14,-26),V(250,14,30),.4f,12000,100000,[](v3 p){f a=smax(rrect({p.x,p.z-6},41,17,6),fabsf(p.y)-9.6f,1);a=smax(a,-(rrect({p.x,p.z-7},29,12,5)),.8f);f r=len(fabsf(p.x)-226,p.z);f b=smax(tube(r,p.y,18.6f,13.2f,9.6f,1),-1e3f,1);return mn(a,b);});
  add("vial","vial",V(-240,-10,-16),V(240,10,26),.3f,9000,70000,[](v3 p){f a=smax(len(p.y,p.z-7)-7,fabsf(p.x)-27,2);f b=1e3;for(int s=-1;s<=1;s+=2){v3 q=V(p.x-s*226.f,p.y,p.z);if(s>0)q=ry(q,deg(90));else q=ry(q,deg(45));b=mn(b,smax(len(q.y,q.z)-5.6f,fabsf(q.x)-12,2));}return mn(a,b);});
  add("bub","bub",V(-10,-9,0),V(10,9,16),.2f,3000,20000,[](v3 p){return ell(p-V(0,-1.6f,8.6f),7.4f,4.6f,3.8f);});
  add("marks","dark",V(-240,-10,-16),V(240,10,26),.25f,3000,20000,[](v3 p){return mx(fabsf(len(p.y,p.z-7)-7.15f)-.25f,fabsf(fabsf(p.x)-9.4f)-.5f);});
}
