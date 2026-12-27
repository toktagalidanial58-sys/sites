import numpy as np,cv2
from PIL import Image
z=np.load('rel.npz');H,M,ln,ao,n=[z[k] for k in('H','M','ln','ao','n')];h,w=H.shape;T=1024
r=lambda a:cv2.resize(a.astype('f4'),(T,T),interpolation=cv2.INTER_AREA)
d=cv2.GaussianBlur(M.astype('f4'),(0,0),1.)
# normals bleed past the edge so filtering stays clean
A=np.vstack([np.hstack([r(n[...,0])*.5+.5,r(n[...,1])*.5+.5]),np.hstack([np.clip(r(ao)*.62+r(ln)*.38,0,1),r(d)])]).clip(0,1)
A=np.round(A*255+np.random.default_rng(1).uniform(-.3,.3,A.shape)).clip(0,255).astype('u1')
Image.fromarray(A).convert('RGB').save('out/img/relief.webp',quality=90,method=6)
G=256;yy,xx=np.mgrid[:G,:G]/(G-1.);px=(xx*(w-1)).astype('f4');py=(yy*(h-1)).astype('f4');hb=cv2.GaussianBlur(H,(0,0),2.5)*np.clip((cv2.GaussianBlur(M.astype('f4'),(0,0),5)-.5)*2.6,0,1)
g=cv2.remap(hb,px,py,cv2.INTER_LINEAR);k=cv2.remap(cv2.dilate((M>.4).astype('f4'),np.ones((19,19))),px,py,cv2.INTER_LINEAR)>0
print(H.max(),k.sum());b=np.where(k,1+np.round(g/H.max()*254),0).clip(0,255).astype('u1');b.tofile('out/img/relief.bin')
