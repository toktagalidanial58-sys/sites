# промежуточные кадры по оптическому потоку; имя файла = номер*4
import cv2,numpy as np,os,sys,subprocess
R='/home/claude/kino/fr/';O='/home/claude/ned/out/f4/';os.makedirs(O,exist_ok=True)
F=sorted(int(f[:4]) for f in os.listdir(R));dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def save(i,m):
    p=O+f'{i:03d}.webp'
    b=cv2.GaussianBlur(m,(0,0),1.1);cv2.imwrite(p,cv2.addWeighted(m,1.45,b,-.45,0),[cv2.IMWRITE_WEBP_QUALITY,78])
g=lambda m:cv2.cvtColor(m,cv2.COLOR_BGR2GRAY)
Y,X=np.mgrid[0:960,0:540].astype(np.float32)
def slow(a):return 54<=a<80 or 104<=a<126 or a>=146
prev=None
for a,b in zip(F,F[1:]+[None]):
    A=cv2.imread(R+f'{a:04d}.png');save(a*4,A)
    if b is None or not slow(a):continue
    B=cv2.imread(R+f'{b:04d}.png');f=dis.calc(g(A),g(B),None);k=dis.calc(g(B),g(A),None);n=(b-a)*2
    for j in range(1,n):
        t=j/n;ft=cv2.GaussianBlur(f,(0,0),2)*t;bt=cv2.GaussianBlur(k,(0,0),2)*(1-t)
        wa=cv2.remap(A,X-ft[...,0],Y-ft[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);wb=cv2.remap(B,X-bt[...,0],Y-bt[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        save(round((a+(b-a)*t)*4),cv2.addWeighted(wa,1-t,wb,t,0))
print(len(os.listdir(O)))
