import cv2,numpy as np,json
from PIL import Image
info=[]
for i in range(1,9):
    im=cv2.imread(f'h{i}.png');a=cv2.imread(f'c{i}.png',0);H,W=a.shape;z=np.load(f'z{i}.npy')
    k=np.zeros_like(a)
    if i==2:
        cv2.fillPoly(k,[np.array([(700,870),(794,886),(804,887),(815,896),(824,910),(828,930),(831,955),(831,1000),(941,1000),(941,870)][:7]+[(700,955)])],255)
        r=np.zeros_like(a);r[872:954,796:]=255;k=cv2.GaussianBlur(k,(0,0),.8)
        a=np.where(r>0,k,a); 
    if i==7:
        cv2.fillPoly(k,[np.array([(0,690),(70,716),(62,725),(50,737),(43,750),(41,762),(44,775),(45,785),(56,797),(0,830)])],255);k=cv2.GaussianBlur(k,(0,0),.8);a=np.minimum(a,255-k)
    if i==8:
        q=cv2.morphologyEx((a>110).astype('u1'),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(17,17)));q=cv2.erode(q,np.ones((5,5)));yy=np.where(a>128)[0].min()-6;xx=max(np.where(a>128)[1].min()-6,0);q[yy+580:]=0;a=np.maximum(a,q*255);a=cv2.circle(a.copy(),(xx+769,yy+525),24,255,-1)
    ys,xs=np.where(a>128);x0,x1,y0,y1=max(xs.min()-6,0),min(xs.max()+7,W),ys.min()-6,min(ys.max()+7,H)
    # colour decontaminate: push fg colour outwards
    hard=(a>225).astype('u1');f=im.astype('f4');w=hard.astype('f4');b=f*w[...,None]
    for _ in range(3):
        bb=cv2.GaussianBlur(b,(0,0),2.);ww=cv2.GaussianBlur(w,(0,0),2.)[...,None];g=bb/np.maximum(ww,1e-4);f=np.where(hard[...,None]>0,im,np.where(ww>.004,g,f)).astype('f4');b=f*np.minimum(1,w+(ww[...,0]>.01))[...,None];w=np.minimum(1,w+(ww[...,0]>.01))
    im2=f.clip(0,255).astype('u1')[y0:y1,x0:x1];A=a[y0:y1,x0:x1]
    # gentle lift of shadows so dark coats read on screen
    lut=np.array([255*((v/255)**.86) for v in range(256)]).astype('u1')
    if i!=8: im2=cv2.LUT(im2,lut)
    Image.fromarray(np.dstack([im2[:,:,::-1],A])).save(f'out/img/horse{i}.webp',quality=86,method=6,alpha_quality=92)
    m=a>128;lo,hi=np.percentile(z[m],[1,99]);d=((z-lo)/(hi-lo)).clip(0,1);M=m.astype('f4')
    dd=cv2.GaussianBlur((d*M).astype('f4'),(0,0),9)/np.maximum(cv2.GaussianBlur(M,(0,0),9),.02);dd=np.where(m,.6*cv2.GaussianBlur(d.astype('f4'),(0,0),4)+.4*dd,dd)
    dd=cv2.resize(dd[y0:y1,x0:x1].astype('f4'),None,fx=.4,fy=.4,interpolation=cv2.INTER_AREA).clip(0,1);Image.fromarray((dd*255).astype('u1')).save(f'out/img/depth{i}.webp',quality=88)
    info.append([int(x1-x0),int(y1-y0)])
print(info)
# logo mask -> polygons
L=cv2.imread('logo.jpg').astype('f4');bg=L[5,5];fg=np.array([120,222,240.]);v=fg-bg;t=((L-bg)@v/(v@v)).clip(0,1);print(L.shape,bg)
y0,y1,x0,x1=250,835,310,1010
T=cv2.resize(t[y0:y1,x0:x1].astype('f4'),None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC);T=cv2.GaussianBlur(T,(0,0),1.6);B=(T>.45).astype('u1')
c,h=cv2.findContours(B,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);P=[]
d='';HH,WW=B.shape
for j,k in enumerate(c):
    if cv2.contourArea(k)<60: continue
    k=k[:,0].astype('f4');n=len(k);
    # smooth closed
    ker=cv2.getGaussianKernel(9,2)[:,0];q=sum(ker[m]*np.roll(k,m-4,0) for m in range(9));q=cv2.approxPolyDP(q.reshape(-1,1,2).astype('f4'),.75,True)[:,0]
    if len(q)<4: continue
    P.append({'h':int(h[0][j][3]),'p':[[round(float(a)/3,1),round(float(b)/3,1)] for a,b in q]})
    d+='M'+'L'.join(f'{a/3:.1f} {b/3:.1f}' for a,b in q)+'Z'
print(len(P),sum(len(p['p']) for p in P),len(d));open('logo.path','w').write(d)
open('logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x1-x0} {y1-y0}"><path fill-rule="evenodd" fill="#f1dc80" d="{d}"/></svg>')
