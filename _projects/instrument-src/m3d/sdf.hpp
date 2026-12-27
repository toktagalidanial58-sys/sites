// Маленькая библиотека твёрдотельного моделирования на полях расстояний (мм)
#pragma once
#include <cmath>
#include <vector>
#include <array>
#include <string>
#include <functional>
#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <thread>
#include <atomic>
#include <unordered_map>
typedef float f;
struct v2{f x,y;}; struct v3{f x,y,z;};
static inline v3 V(f x,f y,f z){return {x,y,z};}
static inline v2 V(f x,f y){return {x,y};}
static inline v3 operator+(v3 a,v3 b){return {a.x+b.x,a.y+b.y,a.z+b.z};}
static inline v3 operator-(v3 a,v3 b){return {a.x-b.x,a.y-b.y,a.z-b.z};}
static inline v3 operator*(v3 a,f s){return {a.x*s,a.y*s,a.z*s};}
static inline v2 operator+(v2 a,v2 b){return {a.x+b.x,a.y+b.y};}
static inline v2 operator-(v2 a,v2 b){return {a.x-b.x,a.y-b.y};}
static inline v2 operator*(v2 a,f s){return {a.x*s,a.y*s};}
static inline f dot(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline f dot(v2 a,v2 b){return a.x*b.x+a.y*b.y;}
static inline f len(v3 a){return sqrtf(dot(a,a));}
static inline f len(v2 a){return sqrtf(dot(a,a));}
static inline f len(f x,f y){return sqrtf(x*x+y*y);}
static inline f clampf(f a,f l,f h){return a<l?l:(a>h?h:a);}
static inline f mixf(f a,f b,f t){return a+(b-a)*t;}
static inline f ss(f a,f b,f x){f t=clampf((x-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline f mn(f a,f b){return a<b?a:b;}
static inline f mx(f a,f b){return a>b?a:b;}
static inline f mn(f a,f b,f c){return mn(mn(a,b),c);}
static inline f mx(f a,f b,f c){return mx(mx(a,b),c);}
static inline f smin(f a,f b,f k){f h=mx(k-fabsf(a-b),0.f)/k;return mn(a,b)-h*h*k*0.25f;}
static inline f smax(f a,f b,f k){return -smin(-a,-b,k);}
// вычитание b из a со скруглением
static inline f cut(f a,f b,f k=0.6f){return smax(a,-b,k);}
static const f PI=3.14159265358979f;
static inline v2 rot(v2 p,f a){f c=cosf(a),s=sinf(a);return {c*p.x-s*p.y,s*p.x+c*p.y};}
static inline v3 rx(v3 p,f a){v2 q=rot({p.y,p.z},a);return {p.x,q.x,q.y};}
static inline v3 ry(v3 p,f a){v2 q=rot({p.x,p.z},a);return {q.x,p.y,q.y};}
static inline v3 rz(v3 p,f a){v2 q=rot({p.x,p.y},a);return {q.x,q.y,p.z};}
static inline f deg(f a){return a*PI/180.f;}
static inline f rrect(v2 p,f a,f b,f r){f x=fabsf(p.x)-(a-r),y=fabsf(p.y)-(b-r);return len(mx(x,0),mx(y,0))+mn(mx(x,y),0)-r;}
static inline f box(v3 p,f a,f b,f c,f r){f x=fabsf(p.x)-(a-r),y=fabsf(p.y)-(b-r),z=fabsf(p.z)-(c-r);
  return sqrtf(mx(x,0)*mx(x,0)+mx(y,0)*mx(y,0)+mx(z,0)*mx(z,0))+mn(mx(x,y,z),0)-r;}
// цилиндр: rad расстояние до оси, ax вдоль оси, H полудлина
static inline f cyl(f rad,f ax,f R,f H,f r){f x=rad-(R-r),y=fabsf(ax)-(H-r);return len(mx(x,0),mx(y,0))+mn(mx(x,y),0)-r;}
static inline f cx(v3 p,f R,f H,f r){return cyl(len(p.y,p.z),p.x,R,H,r);}
static inline f cy(v3 p,f R,f H,f r){return cyl(len(p.x,p.z),p.y,R,H,r);}
static inline f cz(v3 p,f R,f H,f r){return cyl(len(p.x,p.y),p.z,R,H,r);}
static inline f tube(f rad,f ax,f R,f Ri,f H,f r){f w=(R-Ri)*.5f;f x=fabsf(rad-(R+Ri)*.5f)-(w-r),y=fabsf(ax)-(H-r);return len(mx(x,0),mx(y,0))+mn(mx(x,y),0)-r;}
static inline f caps(v3 p,v3 a,v3 b,f r){v3 pa=p-a,ba=b-a;f h=clampf(dot(pa,ba)/dot(ba,ba),0,1);return len(pa-ba*h)-r;}
static inline f caps2(v3 p,v3 a,v3 b,f r1,f r2){v3 pa=p-a,ba=b-a;f h=clampf(dot(pa,ba)/dot(ba,ba),0,1);return len(pa-ba*h)-mixf(r1,r2,h);}
static inline f torus(f rad,f ax,f R,f r){return len(rad-R,ax)-r;}
static inline f ell(v3 p,f a,f b,f c){f k0=len(V(p.x/a,p.y/b,p.z/c));f k1=len(V(p.x/(a*a),p.y/(b*b),p.z/(c*c)));return k0*(k0-1.f)/mx(k1,1e-6f);}
// усечённый конус вдоль оси: r1 при ax=-H, r2 при ax=+H
static inline f cone(f rad,f ax,f H,f r1,f r2,f rd){f t=clampf((ax+H)/(2*H),0,1);f R=mixf(r1,r2,t);f sl=1.f/sqrtf(1+(r2-r1)*(r2-r1)/(4*H*H));
  f x=(rad-R)*sl+rd,y=fabsf(ax)-H+rd;return len(mx(x,0),mx(y,0))+mn(mx(x,y),0)-rd;}
// многоугольник, углы можно скруглить (x,y,радиус)
struct Poly{std::vector<v2> v;v2 lo,hi;
  void fin(){lo={1e9,1e9};hi={-1e9,-1e9};for(auto&p:v){lo.x=mn(lo.x,p.x);lo.y=mn(lo.y,p.y);hi.x=mx(hi.x,p.x);hi.y=mx(hi.y,p.y);}}
  f sd(v2 p)const{int N=v.size();f d=1e18f;bool in=false;for(int i=0,j=N-1;i<N;j=i,i++){v2 e=v[j]-v[i],w=p-v[i];f t=clampf(dot(w,e)/dot(e,e),0,1);v2 b=w-e*t;f q=dot(b,b);if(q<d)d=q;
      if((v[i].y>p.y)!=(v[j].y>p.y)&&p.x<e.x*(p.y-v[i].y)/(e.y)+v[i].x)in=!in;}
    f r=sqrtf(d);return in?-r:r;}
};
static Poly fil(std::vector<std::array<f,3>> q,int seg=9){Poly P;int N=q.size();
  for(int i=0;i<N;i++){v2 a={q[(i+N-1)%N][0],q[(i+N-1)%N][1]},b={q[i][0],q[i][1]},c={q[(i+1)%N][0],q[(i+1)%N][1]};f r=q[i][2];
    v2 u=a-b,w=c-b;f lu=len(u),lw=len(w);u=u*(1/lu);w=w*(1/lw);f cs=clampf(dot(u,w),-1,1);f ang=acosf(cs);
    if(r<=0||ang>3.12f||ang<0.02f){P.v.push_back(b);continue;}
    f t=r/tanf(ang/2);f m=mn(lu,lw)*.499f;if(t>m){t=m;r=t*tanf(ang/2);}
    v2 s=b+u*t,e=b+w*t;v2 bi=u+w;f lb=len(bi);bi=bi*(1/lb);v2 o=b+bi*(r/sinf(ang/2));
    f a0=atan2f(s.y-o.y,s.x-o.x),a1=atan2f(e.y-o.y,e.x-o.x);f da=a1-a0;while(da>PI)da-=2*PI;while(da<-PI)da+=2*PI;
    int n=mx(2.f,ceilf(seg*fabsf(da)/1.2f));for(int k=0;k<=n;k++){f g=a0+da*k/n;P.v.push_back({o.x+cosf(g)*r,o.y+sinf(g)*r});}}
  P.fin();return P;}
static Poly pl(std::vector<v2> q){Poly P;P.v=q;P.fin();return P;}
// выдавливание плоского контура, кромка скруглена rd (контур остаётся по габариту)
static inline f extr(f d2,f ax,f H,f rd){f x=d2+rd,y=fabsf(ax)-H+rd;return len(mx(x,0),mx(y,0))+mn(mx(x,y),0)-rd;}
// повтор вокруг оси: возвращает точку в секторе 0
static inline v2 arep(v2 p,int n,f off=0){f a=atan2f(p.y,p.x)-off;f s=2*PI/n;a=a-s*roundf(a/s);f r=len(p);return {r*cosf(a),r*sinf(a)};}
static inline f rep(f x,f s,int lo,int hi){f i=clampf(roundf(x/s),lo,hi);return x-s*i;}
static inline v3 to(v3 p,v3 o){return p-o;}
// винт с крестовым шлицем: ось z, шляпка вверх при z=0
static inline f screwHead(v3 p,f R){f d=cyl(len(p.x,p.y),p.z+R*.35f,R,R*.35f,R*.18f);f c=mn(box(p,R*.62f,R*.13f,R*.45f,R*.05f),box(p,R*.13f,R*.62f,R*.45f,R*.05f));return cut(d,c,R*.06f);}
static inline f torxHead(v3 p,f R){f d=cyl(len(p.x,p.y),p.z+R*.5f,R,R*.5f,R*.14f);v2 q=arep({p.x,p.y},6);f s=mn(len(p.x,p.y)-R*.42f,len(q.x-R*.44f,q.y)-R*.13f);return cut(d,mx(s,-p.z-R*.62f),R*.05f);}
static inline f hexBolt(v3 p,f R,f H){v2 q=arep({p.x,p.y},6);f d=mx(q.x-R*.866f,fabsf(p.z-H*.5f)-H*.5f);return smax(d,len(V(p.x,p.y,p.z*.75f))-R*1.02f,R*.12f);}

struct Part{std::string name,mat;std::function<f(v3)> sd;v3 lo,hi;f h;int web,hq;};
extern std::vector<Part> parts;
static inline void add(std::string n,std::string m,v3 lo,v3 hi,f h,int web,int hq,std::function<f(v3)> s){parts.push_back({n,m,s,lo,hi,h,web,hq});}
void build();
