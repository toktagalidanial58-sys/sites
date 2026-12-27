// Рулетка: корпус, вид спереди (-y), лента выходит слева внизу
#include "util.hpp"
static const Poly B=fil({{-37,-34,7},{37,-34,12},{40,16,34},{10,41,40},{-30,38,24},{-40,0,30}});
static f bd(v3 p){return smax(B.sd({p.x,p.z}),fabsf(p.y)-19.5f,13);}
static f rubr(v3 p){static const Poly Q=fil({{8,-60,1},{60,-60,1},{60,60,1},{-60,60,1},{-60,22,1},{-14,24,30},{14,6,30}});return Q.sd({p.x,p.z});}
void build(){
  add("body","shell",V(-44,-24,-38),V(44,24,46),.2f,14000,140000,[](v3 p){f o=bd(p);f d=smax(o,-(rubr(p)-.25f),.3f);d=inset(d,fabsf(p.y)-.25f,.5f,.2f);f c=len(p.x+7,p.z+3);d=inset(d,mx(fabsf(c-23)-.6f,-p.y>0?-1e3f:1e3f),.6f,.3f);d=smax(d,-box(p-V(-40,0,-30.4f),9,14,1.7f,.4f),.3f);return d;});
  add("rub","rubber",V(-44,-24,-38),V(44,24,46),.2f,14000,140000,[](v3 p){f o=bd(p)-.5f;f d=smax(o,rubr(p)+.25f,.4f);v2 q=rot({p.x,p.z},deg(40));f g=rep(q.x-30,3.2f,-6,6);d=smax(d,smin(o+.8f,-mx(fabsf(g)-.7f,16-fabsf(p.y))*1.f,.4f),.3f);return d;});
  add("disc","label",V(-34,-24,-30),V(20,-10,24),.2f,5000,40000,[](v3 p){f c=len(p.x+7,p.z+3);return cyl(c,p.y+18.4f,21.5f,1.7f,.6f);});
  add("lock","accent",V(-44,-12,14),V(-14,12,46),.2f,5000,40000,[](v3 p){v3 q=V(p.x+30,p.y,p.z-32);q=ry(q,deg(38));f d=box(q,9,7.4f,4.4f,2.2f);f g=rep(q.x,2.6f,-2,2);return smax(d,-(len(g,q.z-4.7f)-.8f),.4f);});
  add("scr","steel",V(-14,-24,-10),V(2,-18,6),.15f,2500,16000,[](v3 p){return torxHead(V(p.x+7,p.z+3,-(p.y+20.6f)),4.f);});
}
