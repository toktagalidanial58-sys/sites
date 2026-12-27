#include "sdf.hpp"
std::vector<Part> parts;
static inline v3 grad(const Part&P,v3 p,f e){f a=P.sd(V(p.x+e,p.y-e,p.z-e)),b=P.sd(V(p.x-e,p.y-e,p.z+e)),c=P.sd(V(p.x-e,p.y+e,p.z-e)),d=P.sd(V(p.x+e,p.y+e,p.z+e));
  return V(a-b-c+d,-a-b+c+d,-a+b-c+d)*(1.f/(4*e));}
static int NT=2;
template<class F> void par(size_t n,size_t g,F fn){std::atomic<size_t> it(0);std::vector<std::thread> t;for(int i=0;i<NT;i++)t.emplace_back([&,i]{size_t s;while((s=it.fetch_add(g))<n)fn(i,s,std::min(n,s+g));});for(auto&x:t)x.join();}
static void project(const Part&P,v3*v,size_t n,int its,f e,f lim){par(n,2048,[&](int,size_t a,size_t b){for(size_t i=a;i<b;i++)for(int k=0;k<its;k++){f d=P.sd(v[i]);if(fabsf(d)<1e-4f)break;v3 g=grad(P,v[i],e);f l=dot(g,g);if(l<1e-3f)break;f s=clampf(d/l,-lim,lim);v[i]=v[i]-g*s;}});}
int main(int ac,char**av){build();std::string mode=av[1];std::string dir=av[2];
  if(mode=="list"){for(auto&p:parts)printf("%s\t%s\t%d\t%d\t%g\n",p.name.c_str(),p.mat.c_str(),p.web,p.hq,p.h);return 0;}
  f scale=ac>4?atof(av[4]):1;std::string only=ac>3?av[3]:"";
  for(auto&P:parts){if(only.size()&&only!="*"&&only!=P.name)continue;
    if(mode=="mesh"){f h=P.h*scale;int nx=ceilf((P.hi.x-P.lo.x)/h),ny=ceilf((P.hi.y-P.lo.y)/h),nz=ceilf((P.hi.z-P.lo.z)/h);const int B=16;
      int bx=(nx+B-1)/B,by=(ny+B-1)/B,bz=(nz+B-1)/B;size_t nb=(size_t)bx*by*bz;
      typedef long long L;struct Vx{L k;v3 p;};struct Qd{L a,b,c,d;};std::vector<std::vector<Vx>> VV(NT);std::vector<std::vector<Qd>> QQ(NT);
      auto key=[&](L i,L j,L k){return i+(L)(nx+B+2)*(j+(L)(ny+B+2)*k);};f hd=B*h*.8661f;
      par(nb,8,[&](int t,size_t s0,size_t s1){std::vector<f> F((B+1)*(B+1)*(B+1));auto id=[&](int i,int j,int k){return i+(B+1)*(j+(B+1)*k);};
        for(size_t s=s0;s<s1;s++){int I=s%bx,J=(s/bx)%by,K=s/((size_t)bx*by);v3 c=V(P.lo.x+(I+.5f)*B*h,P.lo.y+(J+.5f)*B*h,P.lo.z+(K+.5f)*B*h);
          if(fabsf(P.sd(c))>hd*1.35f+h)continue;int i0=I*B,j0=J*B,k0=K*B;
          for(int k=0;k<=B;k++)for(int j=0;j<=B;j++)for(int i=0;i<=B;i++)F[id(i,j,k)]=P.sd(V(P.lo.x+(i0+i)*h,P.lo.y+(j0+j)*h,P.lo.z+(k0+k)*h));
          static const int E[12][6]={{0,0,0,1,0,0},{0,1,0,1,1,0},{0,0,1,1,0,1},{0,1,1,1,1,1},{0,0,0,0,1,0},{1,0,0,1,1,0},{0,0,1,0,1,1},{1,0,1,1,1,1},{0,0,0,0,0,1},{1,0,0,1,0,1},{0,1,0,0,1,1},{1,1,0,1,1,1}};
          for(int k=0;k<B;k++)for(int j=0;j<B;j++)for(int i=0;i<B;i++){int m=0;for(int q=0;q<8;q++)if(F[id(i+(q&1),j+((q>>1)&1),k+(q>>2))]<0)m|=1<<q;if(m!=0&&m!=255){v3 S=V(0,0,0);int n=0;for(auto&e:E){f a=F[id(i+e[0],j+e[1],k+e[2])],b=F[id(i+e[3],j+e[4],k+e[5])];if((a<0)!=(b<0)){f u=a/(a-b);S=S+V(e[0]+(e[3]-e[0])*u,e[1]+(e[4]-e[1])*u,e[2]+(e[5]-e[2])*u);n++;}}
              S=S*(1.f/n);VV[t].push_back({key(i0+i,j0+j,k0+k),V(P.lo.x+(i0+i+S.x)*h,P.lo.y+(j0+j+S.y)*h,P.lo.z+(k0+k+S.z)*h)});}
            bool a=F[id(i,j,k)]<0;L x=i0+i,y=j0+j,z=k0+k;
            if(y>0&&z>0&&a!=(F[id(i+1,j,k)]<0)){Qd q={key(x,y-1,z-1),key(x,y,z-1),key(x,y,z),key(x,y-1,z)};if(!a)std::swap(q.b,q.d);QQ[t].push_back(q);}
            if(x>0&&z>0&&a!=(F[id(i,j+1,k)]<0)){Qd q={key(x-1,y,z-1),key(x-1,y,z),key(x,y,z),key(x,y,z-1)};if(!a)std::swap(q.b,q.d);QQ[t].push_back(q);}
            if(x>0&&y>0&&a!=(F[id(i,j,k+1)]<0)){Qd q={key(x-1,y-1,z),key(x,y-1,z),key(x,y,z),key(x-1,y,z)};if(!a)std::swap(q.b,q.d);QQ[t].push_back(q);}}
        }});
      std::vector<Vx> A;for(auto&v:VV)A.insert(A.end(),v.begin(),v.end());std::unordered_map<L,int> M;M.reserve(A.size()*2);std::vector<v3> X(A.size());for(size_t i=0;i<A.size();i++){M[A[i].k]=i;X[i]=A[i].p;}
      project(P,X.data(),X.size(),3,h*.2f,h*.6f);
      std::vector<int> T;for(auto&q:QQ)for(auto&e:q){auto a=M.find(e.a),b=M.find(e.b),c=M.find(e.c),d=M.find(e.d);if(a==M.end()||b==M.end()||c==M.end()||d==M.end())continue;int i=a->second,j=b->second,k=c->second,l=d->second;
          v3 u=X[i]-X[k],w=X[j]-X[l];if(dot(u,u)<dot(w,w)){int t[]={i,j,k,i,k,l};T.insert(T.end(),t,t+6);}else{int t[]={j,k,l,j,l,i};T.insert(T.end(),t,t+6);}}
      std::string fn=dir+"/"+P.name+".raw";FILE*o=fopen(fn.c_str(),"wb");int nv=X.size(),nf=T.size()/3;fwrite(&nv,4,1,o);fwrite(&nf,4,1,o);fwrite(X.data(),12,nv,o);fwrite(T.data(),12,nf,o);fclose(o);
      fprintf(stderr,"%s %d %d\n",P.name.c_str(),nv,nf);
    }else{ // proj: вернуть вершины на поверхность; norm: нормали в точках
      std::string fn=dir+"/"+P.name+(mode=="proj"?".pv":".nv");FILE*i=fopen(fn.c_str(),"rb");if(!i)continue;int n;if(fread(&n,4,1,i)!=1)return 1;std::vector<v3> X(n);if(fread(X.data(),12,n,i)!=(size_t)n)return 1;fclose(i);
      if(mode=="proj")project(P,X.data(),n,4,P.h*.2f,P.h*1.5f);else{f e=P.h*.25f;par(n,2048,[&](int,size_t a,size_t b){for(size_t k=a;k<b;k++){v3 g=grad(P,X[k],e);f l=len(g);X[k]=l>1e-6f?g*(1/l):V(0,0,1);}});}
      FILE*o=fopen((fn+"o").c_str(),"wb");fwrite(X.data(),12,n,o);fclose(o);}
  }return 0;}
