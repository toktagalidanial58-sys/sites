import cv2,numpy as np,os
d=cv2.DISOpticalFlow_create(1);P='/home/claude/krov/site/out/r/'
N=len([x for x in os.listdir(P)])
I=[cv2.resize(cv2.imread(P+f'{n:03d}.webp',0),(270,480)) for n in range(N)]
v=[0]+[2*float(np.median(np.hypot(*np.moveaxis(d.calc(I[n-1],I[n],None),2,0)))) for n in range(1,N)]
for a,b in((1,100),(101,144),(145,188),(189,236),(237,279),(280,303)):
    s=v[a:b+1]
    if len(s)>3:print(a,b,'макс',round(max(s),1),'первые',[round(x,2) for x in s[:4]],'последние',[round(x,2) for x in s[-7:]],'сброс',round(max(s[i]-s[i+1] for i in range(len(s)-1)),1))
if N==304:print('шов дождя',np.abs(I[303].astype(int)-I[280]).mean(),'сосед',np.abs(I[281].astype(int)-I[280]).mean(),'вход',np.abs(I[279].astype(int)-I[280]).mean())
