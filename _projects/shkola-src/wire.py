import numpy as np,cv2
from scipy.interpolate import RBFInterpolator
D=np.load('/tmp/bl/head.npz');V,Q,lip=D['V'],D['Q'],D['lip'];lash,brow=D['lash'],D['brow'][:,:3]
P0=V;T=P0[Q];n=np.cross(T[:,2]-T[:,0],T[:,3]-T[:,1]);N=np.zeros_like(V)
for k in range(4):np.add.at(N,Q[:,k],n)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
E=np.array(sorted({tuple(sorted((int(q[i]),int(q[(i+1)%4])))) for q in Q for i in range(4)}))
mid=np.abs(V[:,0])<.012
def midat(y):c=V[mid&(np.abs(V[:,1]-y)<.05)];return c[np.argmax(c[:,2])]
m0=lambda p,s:np.array([p[0]*s,p[1],p[2]])
vis=(N[:,2]>.05)&(V[:,2]>.55)&(V[:,1]>-.76)&(V[:,1]<-.38)
Lp=V[vis&(lip>.4)];mc=Lp[np.argmax(Lp[:,0])];lm=V[vis&(np.abs(V[:,0])<.03)&(lip>.3)];ut=lm[np.argmax(lm[:,1])];lb=lm[np.argmin(lm[:,1])]
INN=(lip>.15)&~vis
nt=V[mid][np.argmax(V[mid][:,2])];ch=V[mid&(V[:,1]<-.8)&(V[:,1]>-1.08)];cb=ch[np.argmin(ch[:,1]*1-ch[:,2]*.35)];print('nose',nt,'chin',cb,'mouth',mc,ut,lb)
al=np.array([[v[0]] for v in V]);nos=V[(np.abs(V[:,1]-(nt[1]-.05))<.06)&(V[:,2]>.8)&(np.abs(V[:,0])<.22)];na=nos[np.argmax(nos[:,0])]
def rot(p,yaw,pitch=0,roll=0):
    c,s=np.cos(yaw),np.sin(yaw);p=np.atleast_2d(p);x=p[:,0]*c+p[:,2]*s;z=-p[:,0]*s+p[:,2]*c;y=p[:,1];c,s=np.cos(pitch),np.sin(pitch);y,z=y*c-z*s,y*s+z*c;d=9/(9-z);x,y=x*d,-y*d;c,s=np.cos(roll),np.sin(roll);return np.stack([x*c-y*s,x*s+y*c],1),z
def draw(size,src3,dst,yaw,pitch,roll,clip,scale,keep,name,extra=[],w=1.35):
    a,_=rot(np.array(src3),yaw,pitch,roll);b=np.array(dst,float)
    for f,g in extra:a=np.vstack([a,f]);b=np.vstack([b,g])
    R=RBFInterpolator(a,b,kernel='thin_plate_spline',smoothing=1e-3);q,z=rot(V,yaw,pitch,roll);nz=rot(N*1e-3+0,yaw,pitch,roll)[1]
    # нормаль к камере
    c,s=np.cos(yaw),np.sin(yaw);nx,ny,nz=N[:,0]*c+N[:,2]*s,N[:,1],-N[:,0]*s+N[:,2]*c;c,s=np.cos(pitch),np.sin(pitch);nz=ny*s+nz*c
    u=R(q)*scale;H,W=int(size[1]*scale),int(size[0]*scale);im=np.zeros((H,W),np.uint8);ok=keep(V)&(nz>.10)&~INN
    for i,j in E:
        if not(ok[i] and ok[j]):continue
        k=min(nz[i],nz[j]);g=int(255*np.clip((k-.08)/.35,.25,1));cv2.line(im,tuple(int(x) for x in np.round(u[i]*16)),tuple(int(x) for x in np.round(u[j]*16)),g,2 if w>1.5 else 1,cv2.LINE_AA,4)
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round(np.array(clip)*scale*16).astype(np.int32)],255,cv2.LINE_AA,4);m=cv2.GaussianBlur(m,(0,0),5*scale);im=(im.astype(float)*(m/255.)).astype(np.uint8);cv2.imwrite(name+'.png',im);return im
# ---- лицо анфас
o=np.array([358,8]);Y=-.10
eo,ei=lash[np.argmax(lash[:,0])],lash[np.argmin(lash[:,0])];bi,bo,bp=brow[0],brow[-1],brow[8]
src=[m0(eo,-1),m0(ei,-1),ei,eo,m0(bi,-1),m0(bp,-1),m0(bo,-1),bi,bp,bo,nt,m0(na,-1),na,m0(mc,-1),mc,ut,lb,cb,midat(.66)]
dst=np.array([(515,378),(608,380),(690,380),(790,376),(602,332),(548,310),(506,320),(668,335),(755,307),(808,326),(637,478),(596,490),(683,492),(587,567),(703,567),(645,538),(640,611),(650,679),(650,158)])-o
q,_=rot(V,Y);ye=rot(ei,Y)[0][0,1];yc=rot(cb,Y)[0][0,1];ex=[]
f=(V[:,2]>-.2)&(V[:,1]>-1.0)&(np.abs(V[:,0])<.60)
for h,xl,xr in((0,497,858),(.353,511,850),(.614,544,824),(.843,590,768)):
    y=ye+(yc-ye)*h;s=f&(np.abs(q[:,1]-y)<.05);ex.append((np.array([[q[s,0].min(),y],[q[s,0].max(),y]]),np.array([[xl,376+302*h],[xr,376+302*h]])-o))
keep=lambda v:(np.abs(v[:,0])<.60)&(v[:,1]>-.99)&(v[:,1]<.80)&(v[:,2]>.0)
clipF=np.array([(530,175),(600,152),(700,150),(790,185),(838,250),(855,330),(858,400),(850,480),(824,560),(768,630),(700,672),(650,682),(605,655),(560,590),(528,530),(508,470),(497,400),(496,320),(500,250)])-o
W1=draw((680,848),src,dst,Y,0,0,clipF,1.9,keep,'w_face',ex)
# ---- профиль
o=np.array([419,9]);Y=1.13
eoL,eiL=m0(eo,-1),m0(ei,-1)
src=[midat(.10),nt,midat(-.37),ut,lb,midat(-.84),cb,eoL,eiL,m0(mc,-1),m0(brow[-1],-1),m0(brow[6],-1),midat(.60)]
dst=np.array([(744,243),(775,276),(766,294),(777,304),(786,334),(798,352),(784,376),(692,274),(722,262),(761,332),(676,254),(700,236),(700,192)])-o
jaw=V[(np.abs(V[:,1]+.60)<.05)&(V[:,0]<-.45)&(np.abs(V[:,2]-.10)<.12)].mean(0);tmp=V[(np.abs(V[:,1]-.30)<.05)&(V[:,0]<-.5)&(np.abs(V[:,2]-.45)<.12)].mean(0);ck=V[(np.abs(V[:,1]+.25)<.05)&(V[:,0]<-.45)&(np.abs(V[:,2]-.50)<.12)].mean(0);print(jaw,tmp,ck)
src+=[jaw,tmp,ck];dst=np.vstack([dst,np.array([(700,372),(664,232),(698,312)])-o])
keep2=lambda v:(v[:,0]<.30)&(v[:,1]>-1.3)&(v[:,1]<.78)&(v[:,2]>-.05)&(v[:,0]>-.62)
clipP=np.array([(655,196),(672,190),(700,193),(724,214),(744,242),(756,262),(775,274),(774,290),(770,300),(784,308),(789,326),(785,334),(798,348),(796,366),(784,378),(750,388),(730,398),(728,412),(722,436),(712,400),(706,370),(694,318),(668,264),(654,220)])-o
W2=draw((558,845),src,dst,Y,0,0,clipP,2.4,keep2,'w_hair')
a=cv2.resize(cv2.imread('face.png'),(W1.shape[1],W1.shape[0]));b=cv2.resize(cv2.imread('hair.png'),(W2.shape[1],W2.shape[0]))
a=np.clip(a*.55+W1[...,None]*np.array([.95,.98,.9]),0,255).astype(np.uint8);b=np.clip(b*.6+W2[...,None]*np.array([.95,.98,.9]),0,255).astype(np.uint8)
a=a[200:1400,150:1050];b=b[380:1080,480:960];cv2.imwrite('wv.jpg',np.hstack([cv2.resize(a,(900,1200)),cv2.resize(b,(823,1200))]))
