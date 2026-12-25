import cv2,numpy as np
im=cv2.imread('hair.png').astype(np.float32)/255;H,W=im.shape[:2]
face=np.array([(236,180),(231,206),(243,251),(268,301),(284,351),(289,391),(301,433),(309,401),(326,381),(371,365),(381,343),(368,330),(373,318),(362,296),(356,276),(338,253),(323,231),(298,199),(271,179)])
fm=np.zeros((H,W),np.uint8);cv2.fillPoly(fm,[face],255)
b,g,r=im[...,0],im[...,1],im[...,2];L=.114*b+.587*g+.299*r
hull=np.array([(215,120),(150,165),(95,250),(70,350),(60,450),(35,560),(20,700),(10,845),(470,845),(405,800),(385,650),(345,520),(330,430),(335,385),(385,365),(385,320),(360,250),(320,190),(265,135)])
hm=np.zeros((H,W),np.uint8);cv2.fillPoly(hm,[hull],255);wide=cv2.dilate(hm,np.ones((41,41),np.uint8))
bgsure=(wide==0).astype(np.float32)
blueness=b-r;cand=((blueness>.10)&(L>.24)&(fm==0)).astype(np.float32);bgw=np.maximum(bgsure,cand*.9)
def nblur(x,w,s):return cv2.GaussianBlur(x*w[...,None],(0,0),s)/(cv2.GaussianBlur(w,(0,0),s)[...,None]+1e-4)
bg=nblur(im,bgw,18);w2=cv2.GaussianBlur(bgw,(0,0),18);far=nblur(im,bgw,70);k=np.clip(w2/.08,0,1)[...,None];bg=bg*k+far*(1-k);bg=cv2.GaussianBlur(bg,(0,0),6)
Lb=.114*bg[...,0]+.587*bg[...,1]+.299*bg[...,2]
dark=.10
a=np.clip((Lb-L)/(Lb-dark),0,1);a=np.clip((a-.10)/.75,0,1)
core=cv2.erode(hm,np.ones((35,35),np.uint8));core=(cv2.GaussianBlur(core,(0,0),6)/255)
a=np.maximum(a*(wide>0),core);f=cv2.GaussianBlur(fm,(0,0),1.0)/255.
person=np.maximum(a,f);person[(wide==0)]=0
hair=np.clip(a-f*1.0,0,1)
cv2.imwrite('person.png',(person*255).astype(np.uint8));cv2.imwrite('hairm.png',(hair*255).astype(np.uint8));cv2.imwrite('bg.png',(bg*255).astype(np.uint8))
def hx(h):return np.array([int(h[i:i+2],16)/255 for i in(5,3,1)],np.float32)
def dye(c,k=1.,g=.85,sp=.55):
    t=hx(c);l=np.clip((L-.045)/.30,0,3);base=t[None,None]*(np.power(l,g)[...,None])*k;spec=np.clip(l-1.05,0,1)[...,None]**1.4*sp;return 1-(1-np.clip(base,0,1))*(1-np.clip(spec,0,1))
outs=[im]
for c,k in(('#c4521c',1.25),('#8f1230',1.25),('#d8b27c',1.45),('#c77a92',1.35)):
    d=dye(c,k);m=hair[...,None]*.96;outs.append(im*(1-m)+d*m)
cv2.imwrite('dye.jpg',(np.hstack(outs)*255).clip(0,255).astype(np.uint8));cv2.imwrite('mm.jpg',np.hstack([(person*255).astype(np.uint8),(hair*255).astype(np.uint8)]))
