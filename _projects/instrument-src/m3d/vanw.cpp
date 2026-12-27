// Колесо фургона
#include "util.hpp"
void build(){
  add("tyre","tyre",V(-37,-14,-37),V(37,14,37),.3f,12000,120000,[](v3 p){return tyre(p,35,11,40);});
  add("rim","alu",V(-28,-14,-28),V(28,14,28),.25f,14000,140000,[](v3 p){f r=len(p.x,p.z);f d=tube(r,p.y,25,22.6f,9,.8f);v2 a=arep({p.x,p.z},7);f sp=mx(mx(fabsf(a.y)-mixf(5.2f,2.6f,ss(5,22,a.x)),fabsf(p.y+3+.0f*r)-2.4f),mx(r-24,-a.x));d=smin(d,sp,2.4f);d=smin(d,cyl(r,p.y+3,8,4,1.4f),2);v2 b=arep({p.x,p.z},5);d=smax(d,-mx(len(b.x-5.2f,b.y)-1.1f,p.y+5.5f),.3f);d=mn(d,mx(r-23.5f,fabsf(p.y-5)-1.f));return d;});
}
