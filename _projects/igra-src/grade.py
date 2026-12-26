import cv2,numpy as np,os
D='/home/claude/sites/igra/img/'; rs=np.random.default_rng(1)
def load(n): return cv2.imread(n).astype(np.float32)/255
def day(x):
    x=x*np.array([1.075,1.0,.955],np.float32); x=np.clip(x*1.06,0,1); return x+(x*x*(3-2*x)-x)*.38
def warmtop(x,src,t=.86,c=(.66,.9,1.0)):
    k=np.clip((src.min(2,keepdims=True)-t)/(1-t),0,1)**1.2; return x*(1-k)+np.array(c,np.float32)*k
def bloom(x,src,t,r):
    m=np.clip((src.min(2)-t)/(1-t),0,1); q=m.shape[0]/1410; return x+(1-x)*(cv2.GaussianBlur(m,(0,0),r*q)[...,None]*.3+cv2.GaussianBlur(m,(0,0),r*3*q)[...,None]*.22)*np.array([.45,.74,1],np.float32)*(1-m[...,None]*.6)
def eve(x):
    b=np.clip((x[...,:1]-x[...,2:])*4,0,1)*.5; x=x*(1-b)+x.mean(2,keepdims=True)*b*np.array([1.12,.98,.86],np.float32); s=x.copy(); l=x.max(2,keepdims=True); x=np.clip(x,0,1); g=x**1.7*np.array([1.2,1.03,.95],np.float32); h=np.clip((l-.8)/.2,0,1); g=g*(1-h*.35)+x*h*.35; return bloom(warmtop(g,s,.86,(.76,.92,1.0)),s,.8,30)
def party(x): s=x.copy(); x=np.clip(x*np.array([1.1,1.0,.95],np.float32),0,1)**1.2; return bloom(warmtop(x,s,.93,(.6,.88,1.0)),s,.93,9)
def fit(x,W,H):
    h,w=x.shape[:2]; r=W/H
    if abs(w/h-r)>.004:
        if w/h>r: n=int(h*r); a=(w-n)//2; x=x[:,a:a+n]
        else: n=int(w/r); a=(h-n)//2; x=x[a:a+n]
    return cv2.resize(x,(W,H),interpolation=cv2.INTER_LANCZOS4)
def save(x,n,W,H,q=84,grain=.008):
    x=fit(x,W,H); b=cv2.GaussianBlur(x,(0,0),1.3); x=x+(x-b)*.45; x=x+rs.normal(0,grain,x.shape[:2]).astype(np.float32)[...,None]; cv2.imwrite(D+n,(np.clip(x,0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q]); print(n,os.path.getsize(D+n)//1024)
def go(src,fn,dst,W,H,q=84):
    if os.path.exists(src): save(fn(load(src)),dst,W,H,q)
go('final_herop.png',day,'day-p.webp',1080,1692); go('heroep.png',eve,'eve-p.webp',1080,1692); go('party.png',party,'party.webp',1080,1440)
def dep(s,d,W,H): x=load(s); H0=x.shape[0]; sky=np.zeros(x.shape[:2],bool); sky[int(H0*.2):int(H0*.6)]=x[int(H0*.2):int(H0*.6),:,0]>.985; x[cv2.dilate(sky.astype(np.uint8),np.ones((7,7)))>0]=.2; x=cv2.GaussianBlur(cv2.dilate(x,np.ones((5,5))),(0,0),5); x=cv2.resize(x,(W,H)); cv2.imwrite(D+d,(x*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
dep('depth_herop.png','depth-p.webp',450,705); dep('depth_hero.png','depth-l.webp',768,480)
go('party_off.png',party,'party-off.webp',1080,1440)
def soft(x): x=np.clip(x*1.05,0,1); return x+(x*x*(3-2*x)-x)*.3
go('model.png',soft,'model.webp',1200,1200,84); go('table.png',lambda x:np.clip(x*np.array([1.06,1,.95],np.float32),0,1),'table.webp',1200,1560,80)
import sys
if 'all' in sys.argv:
    go('hero.png',day,'day-l.webp',1920,1200,82); go('heroe.png',eve,'eve-l.webp',1920,1200,82)
    for n,W,H in(('balls',1080,1350),('slide',1080,1350),('coffee',1600,1200)): go(n+'.png',day,n+'.webp',W,H)
