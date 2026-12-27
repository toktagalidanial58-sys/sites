# бесшовная бетонная плитка для фона страницы
import sys; sys.path.insert(0,'/home/claude/inst/m3d'); import numpy as np,cv2,wall as W; from PIL import Image
rng=np.random.default_rng(11); n=960
a=W.fbm(n,n,420,3,rng,tile=True)*.55+W.fbm(n,n,90,4,rng,tile=True)*.35+W.fbm(n,n,9,3,rng,tile=True)*.18
b=1+.030*a; por=np.zeros((n,n),np.float32)
for i in range(330):
    x,y=rng.random(2)*n; r=np.clip(rng.lognormal(-.35,.6),.5,3.6)
    for ox in (-n,0,n):
        for oy in (-n,0,n): cv2.circle(por,(int((x+ox)*8),int((y+oy)*8)),int(r*8),float(min(1,.35+r*.3)),-1,cv2.LINE_AA,3)
por=cv2.GaussianBlur(por,(0,0),.7); hl=np.roll(por,(2,2),(0,1)); b*=1-.26*por; b+=.035*np.clip(hl-por,0,1)
c=np.array([205,209,206],np.float32); im=np.clip(b[...,None]*c,0,255).astype(np.uint8); Image.fromarray(im).save('/home/claude/inst/web/i/bet.webp',quality=84,method=6); import os; print(os.path.getsize('/home/claude/inst/web/i/bet.webp')//1024,'КБ')
