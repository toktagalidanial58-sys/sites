import os;os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,math,json
from PIL import Image
rng=np.random.default_rng(3)
def rd(f):
    import bpy;i=bpy.data.images.load(os.path.abspath(f));w,h=i.size;a=np.empty(w*h*4,'f4');i.pixels.foreach_get(a);return a.reshape(h,w,4)[::-1,:,:3].copy()
def noise(u,v,o=6):
    T=rng_t;s=0;a=.5
    for k in range(o):
        s=s+a*cv2.remap(T,((u*2**k+7.3*k)*32%1024).astype('f4'),((v*2**k+3.1*k)*32%1024).astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP);a*=.5
    return s
t=np.random.default_rng(3).random((32,32)).astype('f4');b=np.random.default_rng(4).random((1024,1024)).astype('f4');b=cv2.GaussianBlur(np.tile(b,(3,3)),(0,0),13)[1024:2048,1024:2048];b=(b-b.mean())/b.std()*.22+.5;rng_t=b
def clouds(d):      # d: unit dirs x right,y fwd,z up -> density
    z=np.maximum(d[...,2],.004);u=d[...,0]/(z+.05);v=d[...,1]/(z+.05)
    a,b_=math.cos(.5),math.sin(.5);p=u*a-v*b_;q=u*b_+v*a
    w=noise(p*.10,q*.10,4);c=noise(p*.16+w*1.1,q*.55+w*1.6,7);g=noise(p*.07+3,q*.07+5,3)
    return np.clip((c+.55*(g-.5)-.40)/.34,0,1)**1.25*np.clip(d[...,2]/.05,0,1)
def tint(C,d,land,sun):
    k=(clouds(d)*.80)[...,None];mu=(d@sun).clip(-1,1);lum=.95+2.2*np.exp((mu-1)*3.)+.6*np.exp(-d[...,2]*7)
    col=lum[...,None]*np.array([1.32,.86,.62])*lvl;return np.where(land[...,None],C,C*(1-k)+col*k)
az=math.radians(250);el=math.radians(4);sun=np.array([math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el)])
import sys;P=rd('mt/plate.exr');Q=rd('mt/pos.exr');H,W=P.shape[:2];land=(np.hypot(Q[...,0],Q[...,1])>5)
YAW=math.radians(13);T=math.tan(math.radians(22));x=np.linspace(-T,T,W);y=(np.arange(H)[::-1]+.5)/W*2*T;y0=.12*2*T-H/W*T;y=y+y0
X,Y=np.meshgrid(x,y);n=np.sqrt(1+X*X+Y*Y);dx,dz,f=X/n,Y/n,1/n;d=np.dstack([dx*math.cos(YAW)-f*math.sin(YAW),dx*math.sin(YAW)+f*math.cos(YAW),dz])
hor=int(np.argmin(abs(y)));lvl=float(np.median(P[:hor//2].mean(2)));print('plate',P.shape,'hor',hor,'lvl',lvl)
base=np.median(P[int(hor*.45):int(hor*.62)],0);base=cv2.GaussianBlur(base[None].astype('f4'),(0,0),W*.06)[0]*np.array([1.10,.98,.88])
D=np.hypot(Q[...,0],Q[...,1]);z=np.maximum(Q[...,2],0);tt=1-np.exp(-np.maximum(D-8,0)/60.*np.exp(-z/1.7)*1.2);tt=np.where(land,tt,0)[...,None]
C=tint(P*(1-tt)+base[None]*tt,d,land,sun);C=C[:hor]
# golden hour: peach towards the horizon, deep teal overhead, warm light on the snow
el_=Y[:hor];g1=np.exp(-np.maximum(el_,0)/.085)[...,None];g2=np.clip(el_/.30,0,1)[...,None];sk_=(~land[:hor])[...,None]
C=np.where(sk_,C*(1+g1*np.array([.62,.10,-.30]))*(1-g2*np.array([.50,.36,.26])),C)
l_=C.mean(2,keepdims=True);sn=np.clip((l_/lvl-.55)/.6,0,1);C=np.where(sk_,C,C*(1+sn*np.array([.42,.06,-.20]))*(1-(1-sn)*np.array([.22,.20,.24])))
EX=.42/lvl
C=(C*EX).astype('f4');C=cv2.GaussianBlur(C,(0,0),1.6)     # a long lens focused on the emblem
R=float(np.percentile(C,99.95));enc=lambda c,R:(np.clip(c/R,0,1)**(1/2.2)*255+rng.uniform(-.5,.5,c.shape)).clip(0,255).round().astype('u1')
im=Image.fromarray(enc(C,R));im=im.resize((2048,int(round(hor*2048/W))),Image.LANCZOS);im.save('out/img/sky.webp',quality=88,method=6);im.save('p.jpg',quality=90)
E=rd('mt/env.exr');h,w=E.shape[:2];E=E[:h//2];ph=np.linspace(-math.pi,math.pi,w,endpoint=False);th=(np.arange(h//2)[::-1]+.5)/(h//2)*math.pi/2
A,B=np.meshgrid(ph,th);de=np.dstack([np.sin(A)*np.cos(B),np.cos(A)*np.cos(B),np.sin(B)])
landE=E.mean(2)<0
Ec=tint(E,de,B<.03,sun)*EX;Re=4.;Image.fromarray(enc(Ec,Re)).save('out/img/env.webp',quality=90,method=6);Image.fromarray(enc(Ec,Re)).save('p2.jpg')
print(R,Ec.max());c=dict(SKR=f'{R:.4f}',PX=f'{1/(2*T):.5f}',PY0='0.',PYS=f'{1/(y[0]):.5f}',ENR=f'{Re/R:.5f}',EOFF=f'{.5-YAW/2/math.pi:.5f}',HM='.0790');json.dump(c,open('mt/c.json','w'));print(c)
