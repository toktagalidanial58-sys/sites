#pragma once
#include "sdf.hpp"
static inline f inset(f d,f reg,f dep,f k=.4f){return smax(d,smin(d+dep,-reg,k),k);}
static inline f raisef(f d,f reg,f h,f k=.4f){return smin(d,smax(d-h,reg,k),k);}
static inline f hollow(f d,f t){return mx(d,-(d+t));}
static inline v3 abs3y(v3 p){return V(p.x,fabsf(p.y),p.z);}
static inline f gear(v3 p,f R,f H,int n,f th){v2 q=arep({p.x,p.y},n);f base=len(p.x,p.y)-(R-th);f w=PI*R/n*.52f;f t=mx(fabsf(q.y)-mixf(w,w*.45f,clampf((q.x-(R-th))/th,0,1)),q.x-R);return smax(smin(base,t,th*.35f),fabsf(p.z)-H,.5f);}
// ломаная труба: точки x,y,z,радиус гиба
struct Path{std::vector<v3> p;std::vector<f> s;v3 lo,hi;
  void fin(){s.assign(p.size(),0);lo=V(1e9,1e9,1e9);hi=V(-1e9,-1e9,-1e9);for(size_t i=0;i<p.size();i++){if(i)s[i]=s[i-1]+len(p[i]-p[i-1]);lo=V(mn(lo.x,p[i].x),mn(lo.y,p[i].y),mn(lo.z,p[i].z));hi=V(mx(hi.x,p[i].x),mx(hi.y,p[i].y),mx(hi.z,p[i].z));}}
  f d(v3 q,f*as=nullptr)const{ // грубая граница
    f bx=mx(lo.x-q.x,q.x-hi.x,0),by=mx(lo.y-q.y,q.y-hi.y,0),bz=mx(lo.z-q.z,q.z-hi.z,0);f b=sqrtf(bx*bx+by*by+bz*bz);if(b>60&&!as)return b;
    f D=1e18f,S=0;for(size_t i=1;i<p.size();i++){v3 a=p[i-1],e=p[i]-a,w=q-a;f t=clampf(dot(w,e)/dot(e,e),0,1);v3 r=w-e*t;f z=dot(r,r);if(z<D){D=z;S=s[i-1]+(s[i]-s[i-1])*t;}}if(as)*as=S;return sqrtf(D);}
  f tot()const{return s.back();}};
static Path bend(std::vector<std::array<f,4>> q,int seg=10,bool closed=false){Path P;int N=q.size();auto g=[&](int i){i=(i+N)%N;return V(q[i][0],q[i][1],q[i][2]);};
  for(int i=0;i<N;i++){v3 b=g(i);f r=q[i][3];if((!closed&&(i==0||i==N-1))||r<=0){P.p.push_back(b);continue;}v3 u=g(i-1)-b,w=g(i+1)-b;f lu=len(u),lw=len(w);u=u*(1/lu);w=w*(1/lw);f cs=clampf(dot(u,w),-1,1),ang=acosf(cs);if(ang>3.12f){P.p.push_back(b);continue;}
    f t=r/tanf(ang/2),m=mn(lu,lw)*.5f;if(t>m){t=m;r=t*tanf(ang/2);}v3 bi=u+w;bi=bi*(1/len(bi));v3 o=b+bi*(r/sinf(ang/2));v3 A=b+u*t-o,B=b+w*t-o;f th=acosf(clampf(dot(A,B)/(r*r),-1,1));int n=mx(2.f,ceilf(seg*th/1.2f));for(int k=0;k<=n;k++){f x=(f)k/n;P.p.push_back(o+(A*(sinf((1-x)*th))+B*(sinf(x*th)))*(1/sinf(th)));}}
  if(closed)P.p.push_back(P.p[0]);P.fin();return P;}
static inline f pipe(const Path&P,v3 p,f r,f cap=0){f s;f d=P.d(p,&s)-r;(void)cap;return d;}
// колесо: ось y
static inline f tyre(v3 p,f R,f w,int n){f r=len(p.x,p.z);f d=rrect({r-R*.80f,p.y},R*.20f,w,mn(R*.16f,w*.7f));v2 a=arep({p.x,p.z},n);f g=mx(fabsf(a.y)-R*.018f,R*.955f-a.x);g=mx(g,-(fabsf(fabsf(p.y)-w*.62f)-w*.42f)*-1.f);d=smax(d,-g,R*.012f);return smax(d,-(len(r-R*1.002f,p.y)-w*.07f),R*.01f);}
static inline f rim(v3 p,f R,f w,int n,f hub){f r=len(p.x,p.z);f d=tube(r,p.y,R*.68f,R*.56f,w*.72f,R*.02f);v2 a=arep({p.x,p.z},n);f sp=mx(mx(fabsf(a.y)-R*.085f,fabsf(p.y)-w*.30f),mx(r-R*.6f,-a.x));d=smin(d,sp,R*.05f);d=smin(d,mx(r-R*.6f,fabsf(p.y)-w*.12f),R*.03f);d=smin(d,cyl(r,p.y,hub,w*.85f,R*.02f),R*.05f);return d;}
// решётка прорезей в плоскости: ширина щели a, шаг s, число ±n, полудлина l, наклон
static inline f slots(v2 q,f a,f s,int n,f l,f an=0){if(an!=0)q=rot(q,an);return rrect({rep(q.x,s,-n,n),q.y},a,l,a);}
// гладкая кривая через точки (центростремительный Катмулл — Ром)
static Path spline(std::vector<v3> q,int seg=10){Path P;int N=q.size();auto g=[&](int i){if(i<0)return q[0]*2.f-q[1];if(i>=N)return q[N-1]*2.f-q[N-2];return q[i];};
  for(int i=0;i<N-1;i++){v3 a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);f t0=0,t1=t0+sqrtf(mx(len(b-a),1e-3f)),t2=t1+sqrtf(mx(len(c-b),1e-3f)),t3=t2+sqrtf(mx(len(d-c),1e-3f));for(int k=0;k<seg;k++){f t=t1+(t2-t1)*k/seg;v3 A1=a*((t1-t)/(t1-t0))+b*((t-t0)/(t1-t0)),A2=b*((t2-t)/(t2-t1))+c*((t-t1)/(t2-t1)),A3=c*((t3-t)/(t3-t2))+d*((t-t2)/(t3-t2));v3 B1=A1*((t2-t)/(t2-t0))+A2*((t-t0)/(t2-t0)),B2=A2*((t3-t)/(t3-t1))+A3*((t-t1)/(t3-t1));P.p.push_back(B1*((t2-t)/(t2-t1))+B2*((t-t1)/(t2-t1)));}}
  P.p.push_back(q[N-1]);P.fin();return P;}
// брус между точками a и b, n задаёт ориентацию (ширина hw поперёк n, толщина ht вдоль n)
static inline f beam(v3 p,v3 a,v3 b,v3 n,f hw,f ht,f r,f*ax=nullptr,f*sx=nullptr,f*nx=nullptr){v3 e=b-a;f L=len(e);e=e*(1/L);v3 m=n-e*dot(n,e);m=m*(1/len(m));v3 s=V(e.y*m.z-e.z*m.y,e.z*m.x-e.x*m.z,e.x*m.y-e.y*m.x);v3 q=p-(a+b)*.5f;f x=dot(q,e),y=dot(q,s),z=dot(q,m);if(ax)*ax=x+L*.5f;if(sx)*sx=y;if(nx)*nx=z;return box(V(x,y,z),L*.5f,hw,ht,r);}
