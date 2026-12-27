# Монолитная бетонная стена: альбедо и рельеф (мм), без фотографий
import numpy as np, cv2
def fbm(h,w,cell,oct,rng,per=.5,tile=False):
    o=np.zeros((h,w),np.float32); a=1; s=0
    for i in range(oct):
        c=max(1.2,cell/2**i); gh,gw=int(np.ceil(h/c))+3,int(np.ceil(w/c))+3; g=rng.standard_normal((gh,gw)).astype(np.float32)
        if tile: gh,gw=max(2,round(h/c)),max(2,round(w/c)); g=rng.standard_normal((gh,gw)).astype(np.float32); g=np.pad(g,2,mode='wrap'); u=cv2.resize(g,(round(w*(gw+4)/gw),round(h*(gh+4)/gh)),interpolation=cv2.INTER_CUBIC); y=round(2*h/gh); x=round(2*w/gw); u=u[y:y+h,x:x+w]
        else: u=cv2.resize(g,(int(gw*c),int(gh*c)),interpolation=cv2.INTER_CUBIC)[int(c):int(c)+h,int(c):int(c)+w]
        o+=a*u; s+=a*a; a*=per
    return o/np.sqrt(s)
def concrete(W,H,ppm=2.,seed=3,joints=None,holes=(),base=(.50,.505,.50)):
    """W,H в мм; возвращает альбедо (линейное RGB) и высоту в мм"""
    rng=np.random.default_rng(seed); w,h=int(W*ppm),int(H*ppm)
    big=fbm(h,w,520*ppm,3,rng); mid=fbm(h,w,90*ppm,4,rng); fine=fbm(h,w,7*ppm,4,rng,.62); streak=cv2.GaussianBlur(fbm(h,w,26*ppm,3,rng),(0,0),sigmaX=1,sigmaY=60*ppm/2)
    hgt=.10*mid+.045*fine; alb=1+.075*big+.05*mid+.035*fine+.05*streak/ (streak.std()+1e-6)*.6
    # поры
    por=np.zeros((h,w),np.float32); n=int(W*H/900); r=np.clip(rng.lognormal(-.55,.62,n),.25,3.4); ys=rng.random(n)*h; xs=rng.random(n)*w; dens=fbm(h,w,240*ppm,3,rng)
    for x,y,q in zip(xs,ys,r):
        if dens[int(y),int(x)]+rng.normal()*.8<0: continue
        cv2.ellipse(por,(int(x*8),int(y*8)),(max(4,int(q*ppm*8)),max(4,int(q*ppm*8*rng.uniform(.6,1)))),rng.uniform(0,180),0,360,float(min(1.6,q*.9)),-1,cv2.LINE_AA,3)
    por=cv2.GaussianBlur(por,(0,0),.55*ppm/2); hgt-=por; alb*=1-.33*np.clip(por,0,1)
    if joints:
        for (ax,pos,step) in joints:
            c=np.arange(w if ax=='x' else h)/ppm; d=np.abs(c-pos); ln=np.exp(-(d/1.1)**2); sd=(c>pos)*step; e=np.exp(-(d/9)**2)
            if ax=='x': hgt+=(-1.5*ln+sd)[None,:]; alb*=(1-.30*ln-.07*e)[None,:]
            else: hgt+=(-1.5*ln+sd)[:,None]; alb*=(1-.30*ln-.07*e)[:,None]
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32)/ppm
    for (hx,hy) in holes:
        d=np.hypot(xx-hx,yy-hy); k=np.clip((13-d)/1.2,0,1); hgt=hgt*(1-k)-9*k; alb*=1-.42*k; rim=np.exp(-((d-15)/2.2)**2); alb*=1-.10*rim; dr=np.exp(-((xx-hx)/6)**2)*np.clip((yy-hy)/8,0,1)*np.exp(-(yy-hy)/150*(yy>hy)); alb*=1-.10*dr*(yy>hy)
    A=np.stack([alb*c for c in base],-1); return np.clip(A,.02,.95).astype(np.float32),hgt.astype(np.float32)
def srgb(a): return np.where(a<=.0031308,a*12.92,1.055*np.clip(a,1e-6,None)**(1/2.4)-.055)
def mask_tris(vs,fs,R,ppm,W,H,ox,oz):
    """силуэт сетки (после поворота R) на плоскости x,z; начало слева сверху"""
    m=np.zeros((int(H*ppm),int(W*ppm)),np.uint8)
    for v,f in zip(vs,fs):
        p=v@R.T; q=np.stack([(p[:,0]+ox)*ppm,(oz-p[:,2])*ppm],1); t=(q[f]*16).astype(np.int32)
        for k in range(0,len(t),1): cv2.fillConvexPoly(m,t[k],255,cv2.LINE_8,4)
    return m
def soft(m,grow,ppm,rnd=6):
    d=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*(grow+rnd)*ppm)+1,)*2)); d=cv2.erode(d,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*rnd*ppm)+1,)*2)); d=cv2.GaussianBlur(d,(0,0),rnd*ppm*.35); return ((d>127)*255).astype(np.uint8)
