# logo -> cast relief: height, normals, occlusion
import cv2,numpy as np
from scipy import ndimage as nd
from scipy.sparse.linalg import cg
im=cv2.imread('logo.jpg').astype('f4');g=cv2.cvtColor(im.astype('u1'),cv2.COLOR_BGR2RGB).astype('f4')
m=(g[...,0]-41)/(240-41);m=m.clip(0,1)
S=2.9
def up(a):
    a=cv2.resize(a,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC);a=cv2.GaussianBlur(a,(0,0),2.0);return a
hx0,hx1,hy0,hy1=300,1020,240,836
ho=up(m[hy0:hy1,hx0:hx1]);le=up(m[850:996,hx0:hx1])
H0=ho.shape[0];ov=int(22*S)        # letters pushed up so the hoof stands on them
Hh=H0-ov+le.shape[0];W=ho.shape[1]
line=np.zeros((Hh,W),'f4');line[:H0]=ho;let=np.zeros((Hh,W),'f4');let[H0-ov:]=le
np.savez('rel0.npz',line=line,let=let)
L=line>.42
r=int(9*S);k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2)
P=80;q=np.pad(L,P).astype('u1');cl=cv2.morphologyEx(q,cv2.MORPH_CLOSE,k);cl=nd.binary_fill_holes(cl)[P:-P,P:-P]
k2=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(3*S)|1,)*2)
f=cv2.erode(cl.astype('u1'),k2)|L;sil=cv2.GaussianBlur(f.astype('f4'),(0,0),1.6)>.5
v=np.stack([let*255,line*255,sil*150.],-1).clip(0,255);cv2.imwrite('p.jpg',cv2.resize(v,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA));np.save('sil.npy',sil);print(W,Hh)
