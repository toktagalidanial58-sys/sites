import cv2,numpy as np
from PIL import Image
exec(open('wall.py').read().split("for n,a in")[0].replace("F=flat(1,2.06,4.2,1300);C=flat(-1.38,2.06,3.5,1100)",""))
k=1500/1200;kh=780/624;n=1500;c=lambda v:int(v*k);r=lambda v:int(v*kh)
def feather(A,B,x,w=6):  # A left of x, B right
    t=np.clip((np.arange(n)-x+w)/(2*w),0,1)[None,:,None];return (A*(1-t)+B*t)
Lm=L[:,::-1].astype('f4');Lf=L.astype('f4')
top=feather(Lf,Lm,c(1005),10);bot=feather(Lf,Lm,c(917),3);L2=np.vstack([top[:r(164)],bot[r(164):]])
Rf=R.astype('f4');yy,xx=np.mgrid[0:780,0:n].astype('f4')
e=np.clip((xx-c(850))/(n-c(850)),0,1);e=e*e*(3-2*e)
top=cv2.remap(R,xx,np.clip(yy-e*42*kh,0,None),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype('f4')
w=n-c(786);src=(n-1-xx)*(c(326)/w);mid=cv2.remap(R,src,yy,cv2.INTER_AREA).astype('f4');mid=feather(Rf,mid,c(786),3)
d=(n-1-xx);p=c(108);d=np.abs(((d+p)%(2*p))-p);low=cv2.remap(R,d,yy,cv2.INTER_LINEAR).astype('f4');low=feather(Rf,low,c(790),14)
R2=np.vstack([top[:r(172)],mid[r(172):r(368)],low[r(368):]])
def flat(Y,z0,P,n,hw,w=720):
    z=z0+(np.arange(n)+.5)/n*P;x=-hw+(np.arange(w)+.5)/w*2*hw;X,Z=np.meshgrid(x,z);return samp(vx+X*1000/Z,vy+Y*1000/Z).astype('f4')
F=flat(1,2.06,4.2,1300,.83);C=flat(-1.38,2.06,3.5,1100,.86)
g=cv2.GaussianBlur(F,(0,0),110);F=F/g*np.array(F.mean((0,1)))
# ceiling: make ends meet (cross-fade the wrap)
q=160;t=np.linspace(0,1,q)[:,None,None];C[-q:]=C[-q:]*(1-t*.5)+C[:q][::-1]*(t*.5);C[:q]=C[:q]*(1-(1-t)*.5)+C[-q:][::-1]*((1-t)*.5)
S=lambda a,f,ql=84:Image.fromarray(a.clip(0,255).astype('u1')[:,:,::-1]).save(f,quality=ql,method=6)
S(cv2.resize(L2,(1536,768)),'out/img/wall-l.webp');S(cv2.resize(R2,(1536,768)),'out/img/wall-r.webp');S(cv2.resize(F,(512,1024)),'out/img/floor.webp',80);S(cv2.resize(C,(512,1024)),'out/img/ceil.webp',80)
door=R[r(372):r(620),c(374):c(770)];S(cv2.resize(door,(900,820),interpolation=cv2.INTER_CUBIC),'out/img/door.webp',82)
cv2.imwrite('p.jpg',np.vstack([cv2.resize(np.hstack([L2,L2]),(1500,390)),cv2.resize(np.hstack([R2,R2]),(1500,390)),cv2.resize(cv2.rotate(np.vstack([C,C]).astype('f4'),0),(1500,250))]))
