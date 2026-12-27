#include <math.h>
#include <stdlib.h>
static unsigned s=1;static float R(){s^=s<<13;s^=s>>17;s^=s<<5;return (s&0xffffff)/16777216.f;}
void erode(float*h,int n,int drops,unsigned seed,float er){s=seed;const int rad=3;
 for(int d=0;d<drops;d++){float x=R()*(n-3)+1,y=R()*(n-3)+1,dx=0,dy=0,sp=1,w=1,sed=0;
  for(int l=0;l<48;l++){int ix=x,iy=y;float u=x-ix,v=y-iy;int k=iy*n+ix;float a=h[k],b=h[k+1],c=h[k+n],e=h[k+n+1];float gx=(b-a)*(1-v)+(e-c)*v,gy=(c-a)*(1-u)+(e-b)*u,hh=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+e*u*v;
   dx=dx*.06f-gx*.94f;dy=dy*.06f-gy*.94f;float L=sqrtf(dx*dx+dy*dy);if(L<1e-9f)break;dx/=L;dy/=L;float nx=x+dx,ny=y+dy;if(nx<2||ny<2||nx>=n-3||ny>=n-3)break;int jx=nx,jy=ny;float p=nx-jx,q=ny-jy;int m=jy*n+jx;float h2=h[m]*(1-p)*(1-q)+h[m+1]*p*(1-q)+h[m+n]*(1-p)*q+h[m+n+1]*p*q,dh=h2-hh;
   float cap=fmaxf(-dh,.0006f)*sp*w*5.f;if(sed>cap||dh>0){float dep=dh>0?fminf(dh,sed):(sed-cap)*.3f;sed-=dep;h[k]+=dep*(1-u)*(1-v);h[k+1]+=dep*u*(1-v);h[k+n]+=dep*(1-u)*v;h[k+n+1]+=dep*u*v;}
   else{float am=fminf((cap-sed)*er,-dh);float W=0;static float wt[64];int c2=0;for(int yy=-rad;yy<=rad;yy++)for(int xx=-rad;xx<=rad;xx++){float r=sqrtf((ix+xx-x)*(ix+xx-x)+(iy+yy-y)*(iy+yy-y));float t=fmaxf(0,rad-r);wt[c2++]=t;W+=t;}c2=0;for(int yy=-rad;yy<=rad;yy++)for(int xx=-rad;xx<=rad;xx++){int X=ix+xx,Y=iy+yy;float t=wt[c2++];if(X>=0&&Y>=0&&X<n&&Y<n)h[Y*n+X]-=am*t/W;}sed+=am;}
   sp=sqrtf(fmaxf(sp*sp-dh*4.f,0.f));w*=.988f;x=nx;y=ny;}}}
/* sun shadow (soft) and sky opening; cell size c in world units, L = unit vector to the sun (x,y up,z=row) */
void bake(const float*h,int n,float c,float lx,float ly,float lz,float*sh,float*ao){float H=sqrtf(lx*lx+lz*lz),dx=lx/H,dz=lz/H,sl=ly/H;
 #pragma omp parallel for schedule(dynamic,8)
 for(int y=0;y<n;y++)for(int x=0;x<n;x++){float h0=h[y*n+x]+.004f,m=9;for(float t=1.5f;t<n*.6f;t*=1.03f,t+=.5f){float X=x+dx*t,Y=y+dz*t;if(X<0||Y<0||X>=n-1||Y>=n-1)break;float hh=h[(int)Y*n+(int)X],r=h0+sl*t*c-hh;float k=r/(t*c)*14.f+.5f;if(k<m)m=k;if(m<0)break;}sh[y*n+x]=m<0?0:m>1?1:m*m*(3-2*m);
  float o=0;for(int a=0;a<12;a++){float A=a*.5236f,mx=0;for(float t=2;t<90;t*=1.45f){int X=x+cosf(A)*t,Y=y+sinf(A)*t;if(X<0||Y<0||X>=n||Y>=n)break;float q=(h[Y*n+X]-h0)/(t*c);if(q>mx)mx=q;}o+=1.f/(1.f+mx*mx);}ao[y*n+x]=o/12;}}
