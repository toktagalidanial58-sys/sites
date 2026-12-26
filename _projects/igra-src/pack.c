// drops spheres into a box with a sloped heap, position based; writes x y z
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define H 65536
int main(int c,char**v){int N=atoi(v[1]);float W=atof(v[2]),D=atof(v[3]),R=atof(v[4]);int S=atoi(v[5]);
 float*p=malloc(12*N),*o=malloc(12*N);int*head=malloc(4*H),*nx=malloc(4*N);srand(7);
 #define F ((float)rand()/RAND_MAX)
 for(int i=0;i<N;i++){p[i*3]=(F-.5)*(W-2*R);p[i*3+1]=(F-.5)*(D-2*R);p[i*3+2]=R+F*N*8.4*R*R*R/(W*D)*1.0;memcpy(o+i*3,p+i*3,12);}
 float C=2*R;
 #define K(a,b,d) (((a)*73856093^(b)*19349663^(d)*83492791)&(H-1))
 for(int s=0;s<S;s++){for(int i=0;i<N;i++)for(int k=0;k<3;k++){int j=i*3+k;float q=(p[j]-o[j])*.97;float m=R*.4;if(q>m)q=m;if(q<-m)q=-m;o[j]=p[j];p[j]+=q-(k==2?9.8f/14400*1.0f:0);}
  for(int it=0;it<6;it++){memset(head,-1,4*H);for(int i=0;i<N;i++){int h=K((int)floorf(p[i*3]/C),(int)floorf(p[i*3+1]/C),(int)floorf(p[i*3+2]/C));nx[i]=head[h];head[h]=i;}
   for(int i=0;i<N;i++){float*a=p+i*3;int x=floorf(a[0]/C),y=floorf(a[1]/C),z=floorf(a[2]/C);
    for(int e=-1;e<2;e++)for(int f=-1;f<2;f++)for(int g=-1;g<2;g++)for(int j=head[K(x+e,y+f,z+g)];j>=0;j=nx[j])if(j>i){float*b=p+j*3;float X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],q=X*X+Y*Y+Z*Z;if(q<C*C&&q>1e-10){float d=sqrtf(q),t=(C-d)/d*.5;a[0]-=X*t;a[1]-=Y*t;a[2]-=Z*t;b[0]+=X*t;b[1]+=Y*t;b[2]+=Z*t;}}
    if(a[0]<-W/2+R)a[0]=-W/2+R;if(a[0]>W/2-R)a[0]=W/2-R;if(a[1]<-D/2+R)a[1]=-D/2+R;if(a[1]>D/2-R)a[1]=D/2-R;if(a[2]<R)a[2]=R;}}}
 for(int i=0;i<N;i++)printf("%.4f %.4f %.4f\n",p[i*3],p[i*3+1],p[i*3+2]);}
