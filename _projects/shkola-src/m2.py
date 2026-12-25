import cv2,numpy as np
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def poly(sh,P,off=(0,0)):
    m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.array([(x-off[0],y-off[1]) for x,y in P],np.int32)],255,cv2.LINE_AA);return m
G=lambda x,s:cv2.GaussianBlur(x.astype(np.float32),(0,0),s)
# ---------- волосы
exec(open('m1.py').read().split("dark=.10")[0])
fmf=fm/255.;sk=ss(.04,.12,r-b)*ss(.26,.42,L);ker=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
faceM=np.maximum(cv2.erode(fm,ker(17))/255.,sk*(cv2.dilate(fm,ker(25))/255.));faceM=G(faceM,.8)
a=np.clip((Lb-L)/(Lb-.09),0,1);a=np.clip((a-.16)/.60,0,1)
hull2=np.array([(215,158),(160,178),(108,255),(85,350),(80,450),(62,560),(62,700),(78,845),(372,845),(366,780),(365,650),(332,540),(305,455),(296,430),(285,370),(262,290),(236,225),(232,180)])
c0=np.zeros((H,W),np.uint8);cv2.fillPoly(c0,[hull2],255);core=G(cv2.erode(c0,ker(13))/255.,4)
wm=G(cv2.dilate(hm,ker(21))/255.,8);a=np.maximum(a*wm,core)
# нижний левый угол фона темнее волос: ограничить
yy,xx=np.mgrid[0:H,0:W];a*=1-ss(60,20,xx)*ss(600,680,yy)*.9
# рукав и край стола справа внизу
a*=1-ss(392,408,xx)*ss(770,800,yy)
hair=np.clip(a*(1-faceM),0,1);person=np.maximum(a,faceM)
lipsH=poly(im.shape,[(343,318),(350,305),(357,297),(362,303),(367,310),(371,318),(368,325),(355,326),(345,324)]);lipsH=G(lipsH/255.,1.2)*ss(.15,.30,r-g)
out=np.stack([lipsH,person,hair],-1) # B,G,R => R=волосы, G=человек, B=губы
cv2.imwrite('mask_hair.png',(out*255).astype(np.uint8))
def hx(h):return np.array([int(h[i:i+2],16)/255 for i in(5,3,1)],np.float32)
def dye(L,c,k=1.,g=.85,sp=.55):
    t=hx(c);l=np.clip((L-.045)/.30,0,3);base=t[None,None]*(np.power(l,g)[...,None])*k;spec=np.clip(l-1.05,0,1)[...,None]**1.4*sp;return 1-(1-np.clip(base,0,1))*(1-np.clip(spec,0,1))
o=[im]
for c,k in(('#c4521c',1.25),('#8f1230',1.25),('#d8b27c',1.35)):
    d=dye(L,c,k);m=hair[...,None]*.97;o.append(im*(1-m)+d*m)
# текст за спиной
t=np.zeros(im.shape,np.uint8);cv2.putText(t,'MASTER',(-10,330),cv2.FONT_HERSHEY_SIMPLEX,4.6,(240,240,240),22,cv2.LINE_AA);t=t.astype(np.float32)/255;tm=t[...,:1];x=o[1]*(1-tm*(1-person[...,None]))+t*(1-person[...,None]);o.append(x)
cv2.imwrite('dye.jpg',(np.hstack(o)*255).clip(0,255).astype(np.uint8))
# ---------- лицо
f=cv2.imread('face.png').astype(np.float32)/255;of=(358,8)
lo=poly(f.shape,[(586,567),(607,551),(622,540),(634,536),(645,539),(658,536),(675,545),(692,556),(705,567),(696,581),(683,595),(668,606),(650,612),(632,612),(615,604),(601,590)],of);ho=poly(f.shape,[(603,565),(625,559),(645,561),(668,559),(693,565),(672,573),(645,576),(620,573)],of)
lips=G(lo/255.,1.6)*(1-G(ho/255.,1.2))
hsv=cv2.cvtColor(f,cv2.COLOR_BGR2HSV);hh,sa=hsv[...,0],hsv[...,1]
ez=G(np.maximum(poly(f.shape,[(496,330),(560,328),(612,348),(620,395),(575,412),(515,400),(496,360)],of),poly(f.shape,[(672,340),(730,326),(828,330),(826,370),(790,402),(735,412),(676,400)],of))/255.,5)
sh=ez*ss(.10,.26,sa)*((hh>165)&(hh<356));sh=G(cv2.dilate(sh.astype(np.float32),np.ones((3,3))),1.4)
ir=np.maximum(poly(f.shape,[(551,373),(570,356),(589,373),(570,390)],of),poly(f.shape,[(717,373),(737,356),(757,373),(737,390)],of));sh*=1-G(ir/255.,2)
skf=ss(.05,.14,f[...,2]-f[...,0])
pf=np.ones(f.shape[:2]);bgk=ss(.02,.07,f[...,0]-f[...,2])*ss(.2,.3,f.max(2));pf=1-G(bgk,1.5)*(1-ez)
cv2.imwrite('mask_face.png',(np.stack([pf,sh,lips],-1)*255).clip(0,255).astype(np.uint8)) # R губы, G тени, B человек
# ---------- ногти
n=cv2.imread('nail.png');on=(463,14)
N=[[(690,206),(700,206),(725,215),(745,222),(762,236),(767,248),(750,250),(735,246),(715,232),(700,222)],[(697,285),(703,276),(715,273),(728,278),(742,290),(755,303),(767,322),(768,338),(758,347),(745,346),(733,338),(718,324),(704,308),(697,297)],[(698,370),(704,359),(716,355),(730,358),(745,368),(760,383),(775,400),(784,415),(782,428),(770,431),(752,425),(735,412),(715,398),(702,384)],[(668,420),(674,408),(686,404),(700,407),(718,416),(735,430),(750,442),(756,455),(750,464),(735,463),(715,456),(695,445),(678,434)],[(608,442),(614,433),(626,431),(642,435),(660,443),(676,450),(684,458),(678,466),(662,467),(640,462),(620,455)]]

from scipy.interpolate import splprep,splev
S=2.3;nh,nw=int(n.shape[0]*S),int(n.shape[1]*S);nb=cv2.resize(n,(nw,nh),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
M=np.zeros((nh,nw),np.float32);U=np.full((nh,nw),.5,np.float32);V_=np.full((nh,nw),.5,np.float32);Y,X=np.mgrid[0:nh,0:nw].astype(np.float32);meta=[]
for k,p in enumerate(N):
    q=np.array([(x-on[0],y-on[1]) for x,y in p],float)*S;cc=q.mean(0);t,_=splprep(np.vstack([q,q[:1]]).T,s=S*S*7,per=True);cv=np.stack(splev(np.linspace(0,1,120),t),1);cv=cc+(cv-cc)*.985
    m=np.zeros((nh,nw),np.uint8);cv2.fillPoly(m,[np.round(cv*16).astype(np.int32)],255,cv2.LINE_AA,4);m=G(m/255.,1.3)
    u,s_,vt=np.linalg.svd(cv-cv.mean(0));ax=vt[0]*(1 if vt[0][0]>0 else -1)
    if k==0:ax=-ax
    pr=np.array([-ax[1],ax[0]]);c=cv.mean(0);al=(cv-c)@ax;ac=(cv-c)@pr;dx,dy=X-c[0],Y-c[1];a_=((dx*ax[0]+dy*ax[1])-al.min())/(al.max()-al.min())
    # ширина ногтя вдоль длины
    bins=np.linspace(0,1,24);up=[ac[(np.abs((al-al.min())/(np.ptp(al))-b)<.07)&(ac>0)].max(initial=1) for b in bins];lo_=[ac[(np.abs((al-al.min())/(np.ptp(al))-b)<.07)&(ac<0)].min(initial=-1) for b in bins]
    d=dx*pr[0]+dy*pr[1];hi=np.interp(a_,bins,up);lw=np.interp(a_,bins,lo_);v_=(d-lw)/(hi-lw+1e-3)
    sel=m>.004;M=np.maximum(M,m);U=np.where(sel,np.clip(a_,0,1),U);V_=np.where(sel,np.clip(v_,0,1),V_);meta.append((round(float(c[0]/nw),4),round(float(c[1]/nh),4)))
cv2.imwrite('mask_nail.png',(np.stack([V_,U,M],-1)*255).clip(0,255).astype(np.uint8)) # R маска, G вдоль, B поперёк
print(nw,nh,meta)
def lac(l0,l1,off=.0,cat=1):
    v=V_*2-1;Lm=nb.mean(2);cyl=np.sqrt(np.clip(1-v*v*.92,0,1));base=hx(l0)[None,None]*(.35+.85*cyl)[...,None];d=v-off-.35*(U-.5);r=np.random.default_rng(1).random(v.shape).astype(np.float32);st=(np.exp(-d*d*16)+.12*np.exp(-d*d*2.5))*(.75+.5*r)*cat;c=base+hx(l1)[None,None]*(st*(.4+.6*cyl))[...,None]
    hl=G(ss(.82,.97,Lm)*(1-ss(.30,.52,U)),1.2);s2=np.exp(-((v+.52)/.10)**2)*ss(.10,.25,U)*(1-ss(.62,.9,U))*.55;c=c+(hl*.75+s2*(1-hl))[...,None]*np.array([.97,.98,1.]);c+=(.12*(1-cyl)**1.5)[...,None]
    return c.clip(0,1)
rs=[nb]
for l0,l1,o_,ct in(('#06402f','#7dffc8',.1,1),('#7a0a1e','#ff5a6e',-.2,.25),('#1a1030','#a98bff',.3,1)):
    c=lac(l0,l1,o_,ct);m=M[...,None];rs.append(nb*(1-m)+c*m)
cv2.imwrite('nl.jpg',cv2.resize((np.hstack([z[int(170*S):int(480*S),int(30*S):int(420*S)] for z in rs])*255).astype(np.uint8),None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA))
def lipc(c,g=1.):
    l=f@np.array([.114,.587,.299],np.float32);t=hx(c);b=t[None,None]*np.power(np.clip(l/.52,0,2),1.15)[...,None]*g;sp=np.clip(l-.60,0,1)[...,None]*1.3;return (b+sp).clip(0,1)
def shc(c):
    v=f.max(2);l=f@np.array([.114,.587,.299],np.float32);k=(v*.55+l*.9);t=hx(c);return (t[None,None]*(k*1.55)[...,None]+np.clip(l-.45,0,1)[...,None]*.9).clip(0,1)
fr=[f]
for a_,b_ in(('#c4142c','#a8562a'),('#6d1026','#1f7a5c'),('#d9665a','#c9a04a')):
    x=f*(1-sh[...,None])+shc(b_)*sh[...,None];x=x*(1-lips[...,None]*.92)+lipc(a_)*lips[...,None]*.92;fr.append(x)
cv2.imwrite('fl.jpg',(np.hstack([z[250:680,120:520] for z in fr])*255).astype(np.uint8))

cv2.imwrite('A.png',(o[1]*255).clip(0,255).astype(np.uint8));cv2.imwrite('B.png',(o[2]*255).clip(0,255).astype(np.uint8));cv2.imwrite('C.png',(fr[1]*255).astype(np.uint8));cv2.imwrite('D.png',(rs[1]*255).astype(np.uint8))
def cr(p,cx,cy,w):
    z=cv2.imread(p);h_=z.shape[0];x0=int(z.shape[1]*cx-z.shape[1]*w/2);ww=int(z.shape[1]*w);hh_=int(ww*1.1);y0=int(h_*cy-hh_/2);x0=max(0,min(x0,z.shape[1]-ww));y0=max(0,min(y0,h_-hh_));return cv2.resize(z[y0:y0+hh_,x0:x0+ww],(700,770),interpolation=cv2.INTER_CUBIC)
cv2.imwrite('prev.jpg',np.vstack([np.hstack([cr('A.png',.5,.36,1.),cr('B.png',.5,.36,1.)]),np.hstack([cr('C.png',.45,.52,.66),cr('D.png',.5,.40,.86)])]),[1,93])
