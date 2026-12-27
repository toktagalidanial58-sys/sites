import cv2,numpy as np
from PIL import Image
D=np.array(Image.open('k3.png')).astype('f4');h,w=D.shape[:2]
m=np.zeros((h,w),'u1');cv2.fillPoly(m,[np.array([(1500,505),(1560,520),(1700,560),(1748,900),(1748,1300),(1668,1300),(1652,1200),(1640,1120),(1612,1040),(1590,985),(1566,955),(1546,925),(1540,880),(1560,800),(1575,700),(1560,600)])],255)
rng=np.random.default_rng(4);n=cv2.resize(rng.random((h//60+2,w//5+2)).astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC)  # vertical strands
dist=cv2.distanceTransform(m,cv2.DIST_L2,5);soft=np.clip((dist-26*n)/9,0,1)
T=D.copy();T[...,3]*=soft;x0,y0,x1,y1=1490,500,1748,1310;T=T[y0:y1,x0:x1]
def paste(i,dx,dy,sx,sy,rot,trim=None):
    K=np.array(Image.open(f'k{i}.png')).astype('f4');K=np.pad(K,((0,0),(0,70),(0,0)))
    H,W=K.shape[:2];A=T[...,3:]/255;P=np.dstack([T[...,:3]/255*A,A])
    # anchor: where the tail leaves the croup (donor 1580,560)
    ax,ay=1580-x0,560-y0;M=cv2.getRotationMatrix2D((ax,ay),rot,1.);M[0,:2]*=sx;M[1,:2]*=sy;M[0,2]=dx-(M[0,0]*ax+M[0,1]*ay);M[1,2]=dy-(M[1,0]*ax+M[1,1]*ay)
    L=cv2.warpAffine(P,M,(W,H),flags=cv2.INTER_AREA if sx<1 else cv2.INTER_CUBIC).clip(0,1)
    if trim is not None:
        yy,xx=np.mgrid[0:H,0:W];f=np.clip((yy-trim[1])/40.,0,1)*(xx>trim[0])*np.clip((1010-yy)/20.,0,1);K[...,3]*=1-f
    a=K[...,3:]/255;B=K[...,:3]/255*a;out=B+L[...,:3]*(1-a);oa=a+L[...,3:]*(1-a);rgb=np.where(oa>.003,out/np.maximum(oa,.003),0)
    Image.fromarray((np.dstack([rgb,oa]).clip(0,1)*255).astype('u1')).save(f't{i}.png')
paste(1,1620,588,1.12,1.0,2);paste(2,1500,595,1.12,.98,2);paste(6,1628,612,1.12,1.0,2,(1652,840))
paste(4,1652,600,1.12,1.0,2)
o=Image.new('RGB',(2100,1500),(226,233,230))
for n,i in enumerate([1,4,6]):
    im=Image.open(f't{i}.png');W,H=im.size;c=im.crop((W-800,330,W,H));q=Image.new('RGB',c.size,(226,233,230));q.paste(c,(0,0),c);o.paste(q.resize((700,int(c.size[1]*.875))),(n*700,0))
o.save('p.png')
