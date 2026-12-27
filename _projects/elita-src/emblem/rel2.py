import cv2,numpy as np,sys
from scipy import ndimage as nd
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
z=np.load('rel0.npz');line,let=z['line'].clip(0,1),z['let'].clip(0,1);Hh,W=line.shape;S=2.9
def close(L,r):
    P=80;k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*int(r)+1,)*2);return nd.binary_fill_holes(cv2.morphologyEx(np.pad(L,P).astype('u1'),cv2.MORPH_CLOSE,k))[P:-P,P:-P]
L=line>.34
big=close(L,9*S);sm=close(L,3.2*S)
hair=np.zeros((Hh,W),bool);hair[:700,520:1200]=1;hair[480:960,1500:]=1   # mane tips, tail
yy,xx=np.mgrid[:Hh,:W];back=(yy>960-(xx-1500)*0)&(xx>1500);
sm=close(L,5*S);er=cv2.erode(big.astype('u1'),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(15*S)|1,)*2))>0
body=np.where(hair,sm|er,big)
k2=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2.2*S)|1,)*2)
f=cv2.morphologyEx(body.astype('u1'),cv2.MORPH_OPEN,k2)|L
lab,n=nd.label(f);sz=nd.sum(f,lab,range(1,n+1));f=np.isin(lab,1+np.where(np.array(sz)>4000)[0])
sil=cv2.GaussianBlur(f.astype('f4'),(0,0),2.0);sil=np.maximum(sil,line*.0)
K=4;cv=np.zeros((Hh*K,W*K),'u1')
def P(*p):cv2.fillPoly(cv,[np.round(np.array(p,'f8')/.6*K).astype('i4')],255,cv2.LINE_AA)
def B(a,b,c,d):P((a,b),(c,b),(c,d),(a,d))
t,bt=1022,1231
B(283,t,307,bt);B(283,t,398,t+22);B(283,1112,392,1134);B(283,bt-22,398,bt)
B(445,t,469,bt);B(445,bt-22,561,bt);B(598,t,622,bt);B(655,t,809,t+22);B(720,t,744,bt)
P((816,bt),(894,t),(918,t),(996,bt),(970,bt),(906,1056),(842,bt));P((862,1146),(950,1146),(958,1167),(854,1167))
letm=cv2.resize(cv,(W,Hh),interpolation=cv2.INTER_AREA).astype('f4')/255
M=sil
# screened poisson on 1/3 grid
q=2;w2,h2=W//q,Hh//q;ms=cv2.resize(sil,(w2,h2),interpolation=cv2.INTER_AREA)>.5;ls=cv2.resize(line,(w2,h2),interpolation=cv2.INTER_AREA)
idx=-np.ones((h2,w2),int);idx[ms]=np.arange(ms.sum());N=ms.sum();ys,xs=np.where(ms)
lam=ls[ms]**1.3*.045
R=[np.arange(N)];C=[np.arange(N)];V=[4+lam]
for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
    a=ys+dy;b=xs+dx;ok=(a>=0)&(b>=0)&(a<h2)&(b<w2);j=np.where(ok,idx[a.clip(0,h2-1),b.clip(0,w2-1)],-1);o=j>=0;R.append(np.where(o)[0]);C.append(j[o]);V.append(-np.ones(o.sum()))
A=sp.csc_matrix((np.concatenate(V),(np.concatenate(R),np.concatenate(C))),shape=(N,N));u=spsolve(A,np.ones(N))
h=np.zeros((h2,w2),'f4');h[ms]=np.sqrt(u);print('max',h.max());h=h/h.max();h=h/(.55+.45*h)*1.
h=cv2.GaussianBlur(h,(0,0),2.0);h=cv2.resize(h,(W,Hh),interpolation=cv2.INTER_CUBIC).clip(0)
hp=h*165.                                     # px units (map px)
ln=cv2.GaussianBlur(line,(0,0),1.6).clip(0,1);hp=hp+ln*11.*np.clip((sil-.5)*2.4,0,1)
d=nd.distance_transform_edt(letm>.5);lh=np.where(d>0,34+16*np.sqrt(1-(1-np.minimum(d/16.,1))**2),0)
lh=cv2.GaussianBlur(lh.astype('f4'),(0,0),1.2)
Hm=np.maximum(hp,0*lh)
gx=cv2.Sobel(Hm,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(Hm,cv2.CV_32F,0,1,ksize=3)/8
n=np.dstack([-gx,gy,np.ones_like(gx)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
ao=np.ones_like(Hm)
for s,k in((6,.030),(18,.016),(45,.006)):ao*=np.exp(-k*np.maximum(cv2.GaussianBlur(Hm,(0,0),s)-Hm,0)*1.)
np.savez('rel.npz',H=Hm,M=M,ln=ln,ao=ao,n=n)
# quick look
Lg=np.array([-.55,.6,.58]);Lg/=np.linalg.norm(Lg);R=2*n[...,2:]*n-np.array([0,0,1.]);e=.5+.5*R[...,1];env=np.clip(e*.9,0,1)+1.8*np.clip((R@Lg),0,1)**20
c=np.dstack([env*1.,env*.735,env*.3])*ao[...,None];c=1-np.exp(-c*1.2);c=c**(1/1.8);c=c*(M[...,None]>.5)+.12*(M[...,None]<=.5)
cv2.imwrite('p.jpg',cv2.resize((c[:,:,::-1]*255).astype('u1'),None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA))
