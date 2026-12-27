#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define W 2048
#define H 1024
static float h[W*H],h0[W*H];
static unsigned rs=12345;static float rf(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs&0xffffff)/16777216.f;}
static float ha(int x,int y){unsigned n=x*374761393u+y*668265263u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777216.f;}
static float vn(float x,float y){int i=floorf(x),j=floorf(y);float f=x-i,g=y-j;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);float a=ha(i,j),b=ha(i+1,j),c=ha(i,j+1),d=ha(i+1,j+1);return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g;}
static float rid(float x,float y,int o){float s=0,a=.5,w=1;for(int k=0;k<o;k++){float n=1-fabsf(vn(x,y)*2-1);n*=n;n*=w;w=n*1.9f;if(w>1)w=1;s+=n*a;a*=.52f;float t=x*.8f-y*.6f;y=(x*.6f+y*.8f)*2.05f+3.1f;x=t*2.05f+1.7f;}return s;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int k=0;k<o;k++){s+=vn(x,y)*a;a*=.5;x=x*2.03+5.2;y=y*2.03+1.3;}return s;}
static float smo(float a,float b,float x){x=(x-a)/(b-a);if(x<0)x=0;if(x>1)x=1;return x*x*(3-2*x);}
int main(){ // y grows away from the viewer
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){float x=i/(float)H,y=j/(float)H;float wx=x+.18f*fb(x*3,y*3,4),wy=y+.18f*fb(x*3+9,y*3+4,4);
  float env=smo(.12,.62,y+.10f*(fb(x*2.1f,2,3)-.5f))*(1-.30f*smo(.8,1.,y));float pk=.86f+.42f*fb(x*1.9f+3.3f,7.7f,3);
  float r=rid(wx*3.1f,wy*3.1f,9);float foot=.10f*fb(x*7,y*7,6)*smo(.0,.25,y);float hill=.20f*smo(.0,.22,y)*rid(wx*6.5f+4,wy*6.5f+2,7);h[j*W+i]=env*pk*(.34f+.92f*r)+foot+hill*(1-.6f*env);}
 for(int i=0;i<W*H;i++)h0[i]=h[i];
 // droplets
 int N=4200000;for(int n=0;n<N;n++){float x=rf()*(W-3)+1,y=rf()*(H-3)+1,dx=0,dy=0,v=1,w=1,s=0;for(int l=0;l<70;l++){int i=x,j=y;float f=x-i,g=y-j;int k=j*W+i;float a=h[k],b=h[k+1],c=h[k+W],d=h[k+W+1];float gx=(b-a)*(1-g)+(d-c)*g,gy=(c-a)*(1-f)+(d-b)*f,hh=a*(1-f)*(1-g)+b*f*(1-g)+c*(1-f)*g+d*f*g;dx=dx*.08f-gx*.92f;dy=dy*.08f-gy*.92f;float L=sqrtf(dx*dx+dy*dy);if(L<1e-9)break;dx/=L;dy/=L;float nx=x+dx,ny=y+dy;if(nx<1||ny<1||nx>=W-2||ny>=H-2)break;int I=nx,J=ny;float F=nx-I,G=ny-J;int K=J*W+I;float nh=h[K]*(1-F)*(1-G)+h[K+1]*F*(1-G)+h[K+W]*(1-F)*G+h[K+W+1]*F*G;float dh=nh-hh;float cap=fmaxf(-dh,.00002f)*v*w*5.f;
   if(dh>0||s>cap){float dep=dh>0?fminf(dh,s):(s-cap)*.28f;s-=dep;h[k]+=dep*(1-f)*(1-g);h[k+1]+=dep*f*(1-g);h[k+W]+=dep*(1-f)*g;h[k+W+1]+=dep*f*g;}
   else{float er=fminf((cap-s)*.34f,-dh);s+=er;for(int q=-1;q<=2;q++)for(int p=-1;p<=2;p++){int X=i+p,Y=j+q;if(X<0||Y<0||X>=W||Y>=H)continue;h[Y*W+X]-=er/16.f;}}
   v=sqrtf(fmaxf(v*v-dh*60.f,0));w*=.985f;x=nx;y=ny;}}
 fwrite(h,4,W*H,stdout);return 0;}
