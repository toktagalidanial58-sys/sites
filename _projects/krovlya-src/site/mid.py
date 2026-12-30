# половинка обязана лежать ровно между соседями: иначе будет дрожь
import cv2,numpy as np
K='/home/claude/krov/';d=cv2.DISOpticalFlow_create(1);g=lambda p:cv2.resize(cv2.imread(p,0),(270,480));bad=[]
for n in range(303):
    if n in(100,144,188,236,279):continue
    a,b,c=g(K+f'fr/{n:03d}.png'),g(K+f'fh/{n:03d}h.png'),g(K+f'fr/{n+1:03d}.png')
    f=lambda x,y:np.median(d.calc(x,y,None).reshape(-1,2),0)*2
    u,v=f(a,b),f(b,c);e=np.hypot(*(u-v));w=np.hypot(*(u+v));br=abs(b.mean()-(a.mean()+c.mean())/2)
    if e>max(1.2,.25*w) or br>2:bad.append((n,round(float(w),1),round(float(e),1),round(float(br),1)))
print('подозрительные',bad)
