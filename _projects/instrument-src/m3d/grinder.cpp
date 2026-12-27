// Болгарка 230 мм. Корпус вдоль x, диск внизу (ось z)
#include "util.hpp"
static const Poly HP=fil({{208,38,4},{208,-38,4},{226,-36,14},{250,-20,26},{338,-19,30},{366,-34,16},{402,-34,14},{408,0,20},{392,24,20},{330,24,60},{262,26,60},{226,38,14}});
static const Poly TG=fil({{244,-10,2},{344,-10,2},{344,-24,8},{330,-31,14},{262,-33,16},{246,-26,8}});
static f mot(v3 p){f r=smax(len(p.y,p.z)-46.f,smax(fabsf(p.y),fabsf(p.z),14)-43.5f,12);f tp=ss(150,212,p.x)*4.f;return smax(r+tp,fabsf(p.x-125)-87,7);}
static f guardv(v3 p,f&out){f r=len(p.x,p.y);f o=cyl(r,p.z+50,123,16,5);f i=cyl(r,p.z+53,120.6f,16,4);out=smax(o,-i,.6f);v2 q=rot({p.x,p.y},deg(-24));out=smax(out,-(q.x+16),1.2f);return out;}
void build(){
  add("body","shell",V(34,-50,-50),V(216,50,50),.5f,16000,160000,[](v3 p){f o=mot(p);f d=mx(o,-(o+3));f reg=rrect({p.x-118,p.z},30,15,4);d=inset(d,mx(reg,30-fabsf(p.y)),.8f,.3f);
    v3 q=abs3y(p);f v=slots({p.x-186,p.z},1.5f,6.4f,2,15,deg(-16));d=smax(d,-mx(v,24-q.y),.6f);f v2_=slots({p.x-186,p.y},1.5f,6.4f,2,13,0);d=smax(d,-mx(v2_,24-fabsf(p.z)),.6f);
    d=inset(d,fabsf(p.x-58)-.8f,.9f,.4f);d=inset(d,mx(fabsf(p.z)-.4f,p.x-250),.7f,.3f);
    for(int i=0;i<2;i++){f sx=i?164:76;f r=len(p.x-sx,fabsf(p.z)-27);d=smax(d,-mx(r-4.6f,26-q.y),.5f);d=mn(d,mx(r-5.2f,q.y-34));}return d;});
  add("scr","dark",V(66,-42,-36),V(174,42,36),.3f,3000,20000,[](v3 p){f d=1e3;for(int i=0;i<2;i++)for(int j=-1;j<=1;j+=2)d=mn(d,torxHead(V(p.x-(i?164:76),p.z-j*27,fabsf(p.y)-36.f),4.2f));return d;});
  add("ringa","accent",V(202,-46,-46),V(226,46,46),.4f,4000,30000,[](v3 p){f r=len(p.y,p.z);f d=tube(r,p.x-214,41.5f,20,4.5f,1.4f);v2 a=arep({p.y,p.z},36);return smax(d,-(len(a.x-42.3f,a.y)-1.1f),.4f);});
  add("head","alu",V(-52,-60,-42),V(46,60,44),.5f,15000,130000,[](v3 p){f r=len(p.x,p.y);f a=cyl(r,p.z+3,43,31,9);f b=cone(len(p.y,p.z),p.x-14,24,34,46,6);f d=smin(a,b,20);f fl=smax(rrect({p.y,p.z},45,45,17),fabsf(p.x-35)-5,1.4f);d=smin(d,fl,5);
    for(int i=-2;i<=2;i++){f rb=mx(fabsf(p.y-i*11.f)-1.5f,mx(p.x-30,-(p.z-8)));d=smin(d,mx(rb,smin(cyl(r,p.z+1.5f,45,33,9),b-2,20)),2);}
    d=smin(d,mx(len(p.x,p.z-2)-15.f,fabsf(p.y)-54),6);d=smax(d,-mx(len(p.x,p.z-2)-5.5f,40-fabsf(p.y)),.5f);v3 q=abs3y(p);q.z=fabsf(q.z);d=smax(d,-mx(len(q.y-34,q.z-34)-5.4f,36-p.x>0?p.x-34:-1e3f),.5f);
    f nk=cyl(r,p.z+34,30,7,1);d=smin(d,nk,2);return d;});
  add("hbolts","steel",V(20,-44,-44),V(38,44,44),.35f,2500,16000,[](v3 p){v3 q=abs3y(p);q.z=fabsf(q.z);v3 s=V(q.y-34,q.z-34,-(p.x-30));f d=cyl(len(s.x,s.y),s.z+2,4.4f,3,.5f);v2 h=arep({s.x,s.y},6);return smax(d,-mx(h.x-2.2f,-(s.z-.2f)),.2f);});
  add("lock","accent",V(-14,-14,24),V(26,14,40),.35f,1500,10000,[](v3 p){return cyl(len(p.x-4,p.y),p.z-30,8.5f,6.5f,2);});
  add("spindle","steel",V(-26,-26,-72),V(26,26,-34),.35f,5000,40000,[](v3 p){f r=len(p.x,p.y);f d=cyl(r,p.z+52,7,16,.8f);d=mn(d,cyl(r,p.z+46.5f,22,2.6f,.6f));f n=cyl(r,p.z+57,21,3,.8f);v2 a=arep({p.x,p.y},4);n=smax(n,-(len(a.x-15.f,a.y)-2.4f),.3f);n=smin(n,cyl(r,p.z+60,11.5f,2.4f,.6f),.8f);return mn(d,n);});
  add("disc","stone2",V(-118,-118,-58),V(118,118,-46),.5f,9000,90000,[](v3 p){f r=len(p.x,p.y);f bend_=1.4f*(1-ss(24,60,r));f d=mx(fabsf(p.z+52-bend_)-1.45f,r-115);f g=(sinf(r*1.3f)*sinf(atan2f(p.y,p.x)*180))*.07f;return smax(d-g*ss(50,60,r),-(r-9),.3f)*.9f;});
  add("dlabel","label",V(-56,-56,-60),V(56,56,-48),.4f,3000,24000,[](v3 p){f r=len(p.x,p.y);f bend_=1.4f*(1-ss(24,60,r));return mx(fabsf(p.z+52-bend_)-1.75f,mx(r-50,24-r));});
  add("guard","plast2",V(-130,-130,-70),V(130,130,-30),.6f,12000,100000,[](v3 p){f o;guardv(p,o);f r=len(p.x,p.y);f c=tube(r,p.z+36,36,30.5f,5,1);f d=mn(o,c);v2 q=rot({p.x,p.y},deg(40));d=smax(d,-(r-30.4f),.4f);f rib=smax(torus(r,p.z+33.6f,84,2.2f),-(rot({p.x,p.y},deg(-24)).x+16),1);d=smin(d,rib,2);return d;});
  add("tail","plast2",V(204,-34,-44),V(416,34,46),.5f,14000,130000,[](v3 p){f w=17.5f+22*ss(250,214,p.x)+3*ss(350,400,p.x);f d=smax(HP.sd({p.x,p.z}),fabsf(p.y)-w,26);f o=d;d=smax(d,-mx(TG.sd({p.x,p.z})-1,fabsf(p.y)-12.6f),.5f);f reg=smax(fabsf(p.x-312)-62,-(p.z-3),6);d=smax(d,-(reg-.3f),.4f);d=mn(d,mx(o+2.4f,reg-2));d=inset(d,mx(fabsf(p.y)-.35f,-reg),.6f,.3f);return d;});
  add("tgrip","rubber",V(244,-30,-4),V(380,30,40),.45f,8000,70000,[](v3 p){f w=17.5f+22*ss(250,214,p.x)+3*ss(350,400,p.x);f d=smax(HP.sd({p.x,p.z}),fabsf(p.y)-w,26)-.4f;f reg=smax(fabsf(p.x-312)-62,-(p.z-3),6);d=smax(mx(d,-(d+2.6f)),reg+.35f,.6f);f g=rep(p.x-312,7.f,-7,7);f o=smax(HP.sd({p.x,p.z}),fabsf(p.y)-w,26)-.4f;d=smax(d,smin(o+1,-mx(fabsf(g)-1.1f,8-p.z),.7f),.6f);return d;});
  add("paddle","accent",V(240,-14,-36),V(350,14,-6),.4f,3500,30000,[](v3 p){return smax(TG.sd({p.x,p.z}),fabsf(p.y)-11.6f,6);});
  add("side","rubber",V(-26,-206,-24),V(26,-44,28),.45f,9000,80000,[](v3 p){f ax=-(p.y+46),r=len(p.x,p.z-2);static const Poly P=fil({{8,0,0},{8,21,2},{14,24,3},{20,22,4},{26,15.6f,8},{60,17.4f,60},{100,17.4f,60},{128,15.5f,20},{140,18.5f,8},{150,20,4},{156,14,4},{157,0,0}});f d=P.sd({ax,r});v2 a=arep({p.x,p.z-2},14);return smax(d,-mx(len(a.x-19,a.y)-1.7f,mx(32-ax,ax-126)),1.1f);});
  add("sidescr","steel",V(-10,-60,-10),V(10,-44,14),.35f,800,5000,[](v3 p){return cyl(len(p.x,p.z-2),p.y+50,6,7,.6f);});
  add("boot","rubber",V(400,-14,-24),V(478,14,14),.4f,5000,40000,[](v3 p){v3 q=p-V(404,0,-6);q=ry(q,deg(-8));f ax=q.x,r=len(q.y,q.z);f R=mixf(10.5f,6.4f,clampf(ax/66,0,1));f d=smax(r-R,fabsf(ax-32)-34,1.5f);f k=ax-14-6.f*clampf(roundf((ax-14)/6.f),0,7);return smax(d,-mx(fabsf(k)-1.3f,(R-2.6f)-r),.6f);});
}
