// Сварочный инвертор: лицо к зрителю (-y), земля z=-150
#include "util.hpp"
static f bx(v3 p){return box(p,84,196,126,16);}
static const Path C1=spline({{-42,-206,-78},{-42,-250,-84},{-54,-300,-122},{-96,-352,-141},{-180,-372,-141},{-262,-318,-141},{-288,-226,-141},{-250,-150,-141},{-176,-150,-141},{-138,-222,-139},{-150,-330,-130},{-196,-420,-138},{-232,-452,-139}},12);
static const Path C2=spline({{42,-206,-78},{42,-250,-84},{58,-304,-122},{104,-366,-141},{190,-392,-141},{266,-344,-141},{286,-250,-141},{244,-170,-141},{172,-172,-141},{140,-250,-139},{160,-356,-130},{214,-440,-139},{250,-470,-139}},12);
static const Path HD=bend({{0,-130,118,0},{0,-130,176,38},{0,130,176,38},{0,130,118,0}});
void build(){
  add("box","paint",V(-92,-176,-136),V(92,176,136),.7f,14000,130000,[](v3 p){f o=bx(p);f d=inset(o,mx(rrect({p.y+118,p.z},26,96,6),70-fabsf(p.x)),1.2f,.6f);d=mx(d,fabsf(p.y)-166);d=mx(d,-(o+4));f s=slots({p.y-20,p.z-34},2.4f,11,9,34,deg(0));d=smax(d,-mx(s,74-fabsf(p.x)),1);f s2=slots({p.y-20,p.z+62},2.4f,11,9,20,0);d=smax(d,-mx(s2,74-fabsf(p.x)),1);return d;});
  add("bezel","plast2",V(-96,-216,-144),V(96,-150,140),.6f,18000,150000,[](v3 p){f d=smax(box(p-V(0,0,0),90,206,132,22),p.y+160,2);d=smax(d,-mx(rrect({p.x,p.z-34},72,76,9),p.y+197),2);d=smax(d,-mx(rrect({p.x,p.z-34},74,78,9),-(p.y+190)),1);for(int i=-1;i<=1;i+=2){f r=len(p.x-i*42.f,p.z+78);d=smin(d,cyl(r,p.y+206,27,6,2.5f),2);d=smax(d,-mx(r-17,p.y+190),1);}
     f s=slots({p.x,p.z+121},2.f,9,6,3,0);d=smax(d,-mx(s,p.y+196),.8f);return d;});
  add("rear","plast2",V(-96,150,-144),V(96,216,140),.8f,8000,60000,[](v3 p){return smax(box(p,90,206,132,22),160-p.y,2);});
  add("face","shell",V(-76,-204,-46),V(76,-188,114),.5f,6000,50000,[](v3 p){f d=box(V(p.x,p.y+194,p.z-34),71.5f,2.4f,75.5f,2);d=smax(d,-mx(rrect({p.x,p.z-76},46,20,4),p.y+195.6f),.4f);d=smax(d,-(cyl(len(p.x,p.z-10),p.y+196,31,2,.3f)),.4f);return d;});
  add("glass","glass",V(-50,-200,52),V(50,-190,100),.5f,1500,10000,[](v3 p){return box(V(p.x,p.y+195.2f,p.z-76),45,1.2f,19,2);});
  add("seg","led",V(-50,-199,54),V(50,-194,98),.35f,4000,30000,[](v3 p){ // 160
     f d=1e3;static const int G[3]={0b0000110,0b1111101,0b0111111};for(int i=0;i<3;i++){v2 q={p.x-(i-1)*25.f,p.z-76};q.x-=q.y*.1f;const f w=7.2f,h=11.5f,t=1.35f;auto hs=[&](f y){return rrect({q.x,q.y-y},w-2.2f,t,1.2f);};auto vs=[&](f x,f y){return rrect({q.x-x,q.y-y},t,h*.5f-1.6f,1.2f);};
       if(G[i]&1)d=mn(d,hs(h));if(G[i]&2)d=mn(d,vs(w,h*.5f));if(G[i]&4)d=mn(d,vs(w,-h*.5f));if(G[i]&8)d=mn(d,hs(-h));if(G[i]&16)d=mn(d,vs(-w,-h*.5f));if(G[i]&32)d=mn(d,vs(-w,h*.5f));if(G[i]&64)d=mn(d,hs(0));}return mx(d,fabsf(p.y+196.6f)-.5f);});
  add("knob","accent",V(-34,-232,-24),V(34,-190,44),.45f,7000,60000,[](v3 p){f r=len(p.x,p.z-10);f d=cone(r,-(p.y+210),15,25,22,3);v2 a=arep({p.x,p.z-10},20);d=smax(d,-(len(a.x-25.4f,a.y)-2.4f),1);f m=mx(rrect(rot({p.x,p.z-10},deg(-38))-v2{0,13},1.2f,7,1),p.y+223.4f);return smax(d,-m,.4f);});
  add("sock","brass",V(-64,-212,-100),V(64,-180,-56),.5f,3000,20000,[](v3 p){f r=len(fabsf(p.x)-42,p.z+78);return tube(r,p.y+198,17,11,12,1);});
  add("plugs","rubber",V(-70,-290,-120),V(70,-196,-54),.6f,9000,70000,[](v3 p){f s;v3 q=V(fabsf(p.x),p.y,p.z);f d=C2.d(q,&s);f R=mixf(17,10.5f,ss(18,64,s));f e=smax(d-R,s-66,1.5f);f k=s-14-7.f*clampf(roundf((s-14)/7.f),0,2);return smax(e,-mx(fabsf(k)-1.4f,(R-2)-d),.8f)*.95f;});
  add("cab","cable",V(-320,-500,-160),V(320,-130,-60),1.f,16000,120000,[](v3 p){return mn(C1.d(p),C2.d(p))-8.6f;});
  add("holder","accent",V(-360,-600,-168),V(-210,-420,-100),.7f,9000,70000,[](v3 p){v3 q=p-V(-232,-452,-139);q=rz(q,deg(-48));f ax=-q.x;f r=len(q.y,q.z);f R=14.5f+2.2f*cosf(ax*.05f)-3*ss(88,120,ax);f d=smax(r-R,fabsf(ax-62)-62,4);f k=ax-50-9.f*clampf(roundf((ax-50)/9.f),-3,3);d=smax(d,-mx(fabsf(k)-1.4f,R-1.6f-r),.8f);f j=box(q-V(-138,0,3),24,9,5,3);f lv=caps(q,V(-96,0,14),V(-52,0,25),6);return mn(smin(d,j,5),smin(lv,d,6));});
  add("hold2","brass",V(-380,-620,-160),V(-300,-540,-110),.6f,3000,20000,[](v3 p){v3 q=p-V(-232,-452,-139);q=rz(q,deg(-48));f d=box(q-V(-160,0,-3),20,7,4,1.5f);return smax(d,-(len(rep(q.x+158,9,-1,1),q.z-2)-2.2f),.6f);});
  add("clamp","steel",V(230,-600,-166),V(400,-440,-90),.7f,8000,60000,[](v3 p){v3 q=p-V(250,-470,-139);q=rz(q,deg(34));f a=caps2(q,V(0,0,4),V(58,0,14),9,7);a=smin(a,caps2(q,V(58,0,14),V(112,0,2),7,5),5);f b=caps2(q,V(0,0,34),V(58,0,18),8,7);b=smin(b,caps2(q,V(58,0,18),V(112,0,14),7,5),5);f d=mn(a,b);d=smax(d,fabsf(q.y)-13,2);f sp=torus(len(q.x-54,q.z-16),q.y-0*4,12,3.f);return mn(d,sp);});
  add("handle","plast2",V(-30,-150,104),V(30,150,204),.6f,10000,80000,[](v3 p){f s;f d=HD.d(p,&s);f w=ss(80,110,s)*(1-ss(HD.tot()-110,HD.tot()-80,s));f e=len(mx(fabsf(p.x)-8,0),0);(void)e;v3 q=V(p.x*.72f,p.y,p.z);f d2=HD.d(q)-(9+2.4f*w);(void)d;return d2;});
  add("hgrip","rubber",V(-30,-90,156),V(30,90,204),.5f,6000,50000,[](v3 p){v3 q=V(p.x*.72f,p.y,p.z);f d=len(q.x,q.z-176)-13.4f;d=smax(d,fabsf(p.y)-74,3);f g=rep(p.y,9,-7,7);return smax(d,-mx(fabsf(g)-1.2f,12-len(q.x,q.z-176)),.7f);});
  add("feet","rubber",V(-90,-190,-152),V(90,190,-122),.7f,2000,12000,[](v3 p){v3 q=V(fabsf(p.x)-60,fabsf(p.y)-150,p.z+138);return cyl(len(q.x,q.y),q.z,15,12,4);});
  add("ledg","green",V(40,-200,-36),V(70,-190,-14),.4f,600,4000,[](v3 p){return cyl(len(p.x-52,p.z+24),p.y+196,4.4f,3,1.4f);});
  add("scr","dark",V(-86,-216,-134),V(86,-196,130),.5f,2500,16000,[](v3 p){return screwHead(V(fabsf(p.x)-76,fabsf(p.z)-117,-(p.y+206.4f)),4.4f);});
}
