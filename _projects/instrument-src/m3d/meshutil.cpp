#include <cmath>
#include <vector>
#include <cstdint>
extern "C" void corners(int nf,const int*F,int nv,const float*c,float thr,float*o){std::vector<int> s(nv+1,0);for(int i=0;i<nf*3;i++)s[F[i]+1]++;for(int i=0;i<nv;i++)s[i+1]+=s[i];std::vector<int> l(nf*3),p(s.begin(),s.end()-1);for(int i=0;i<nf*3;i++)l[p[F[i]]++]=i;
 for(int v=0;v<nv;v++)for(int a=s[v];a<s[v+1];a++){int i=l[a];const float*n=c+3*i;float x=0,y=0,z=0;for(int b=s[v];b<s[v+1];b++){const float*m=c+3*l[b];if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]>thr){x+=m[0];y+=m[1];z+=m[2];}}float q=std::sqrt(x*x+y*y+z*z);if(q<1e-9f){x=n[0];y=n[1];z=n[2];q=1;}o[3*i]=x/q;o[3*i+1]=y/q;o[3*i+2]=z/q;}}
