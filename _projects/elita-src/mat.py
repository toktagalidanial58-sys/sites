import cv2,numpy as np,sys,time
from pymatting import estimate_alpha_cf,estimate_foreground_ml
from PIL import Image
def E(k): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))
ADD={1:[[(222,597),(233,589),(242,580),(247,573),(251,571),(253,575),(251,592),(247,606)]],5:[[(212,608),(217,592),(222,577),(225,575),(231,583),(234,598),(235,612)]],
4:[[(95,725),(99,744),(122,740),(150,735),(172,729),(186,722),(184,700),(120,700)]],6:[[(736,1286),(731,1296),(723,1305),(721,1312),(728,1317),(745,1319),(762,1317),(770,1303),(773,1295)],[(182,631),(182,605),(185,595),(190,599),(197,611),(202,626)]],7:[[(171,626),(173,613),(176,603),(183,612),(193,626)],[(42,752),(44,747),(51,738),(65,724),(77,717),(82,732),(66,742),(54,756)]],3:[[(148,637),(147.5,624),(150,614),(156,624),(163,634)]]}
CUT={4:[[(83,750),(99,745),(125,741),(125,800),(83,800)]],5:[[(48,778),(59,780),(67,787),(80,790.5),(100,791),(108,786),(116,777),(125,805),(48,805)]],3:[[(10,730),(64,738),(66,745),(61,757),(50,769),(38,782),(10,790)]],2:[[(829,940),(829.5,1000),(826,1030),(866,1030),(866,940)]]}
def poly(L,sh,x0,y0):
    k=np.zeros((sh[0],sh[1]),'u1')
    for p in L: cv2.fillPoly(k,[np.round((np.array(p,'f8')-[x0,y0])*2*16).astype('i4')],255,cv2.LINE_AA,4)
    return cv2.GaussianBlur(k,(0,0),1.).astype('f4')/255
def run(i):
    im=cv2.imread(f'h{i}.png');a=cv2.imread(f'c{i}.png',0);H,W=a.shape
    if i==7:
        k=np.zeros_like(a);cv2.fillPoly(k,[np.array([(0,690),(70,716),(62,725),(50,737),(43,750),(41,762),(44,775),(45,785),(56,797),(0,830)])],255);a=np.minimum(a,255-k)
    m=(a>128).astype('u1')
    if i==8: 
        q=cv2.morphologyEx(m,cv2.MORPH_CLOSE,E(17));ys,xs=np.where(m);y0=ys.min()-6;x0=max(xs.min()-6,0);q[y0+580:]=0;m=np.maximum(m,q);cv2.circle(m,(x0+769,y0+525),24,1,-1)
    if i==2: cv2.fillPoly(m,[np.array([(700,870),(794,886),(804,887),(815,896),(824,910),(828,930),(829,955),(700,955)])],1)
    # drop slivers and pinholes
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,E(5));n,l,s,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(s[1:,4])).astype('u1')
    n,l,s,_=cv2.connectedComponentsWithStats(1-m)
    for j in range(1,n):
        if s[j,4]<260:m[l==j]=1
    ys,xs=np.where(m);p=26;x0,x1,y0,y1=max(xs.min()-p,0),min(xs.max()+p,W),ys.min()-p,min(ys.max()+p,H)
    c=im[y0:y1,x0:x1];M=m[y0:y1,x0:x1];fg=cv2.erode(M,E(9));
    if x0==0: fg[:,:2]=np.minimum(fg[:,:2],M[:,:2])
    bg=cv2.dilate(M,E(11));tr=np.where(fg>0,1.,np.where(bg==0,0.,.5))
    f=c.astype('f4');blue=(f[...,0]>f[...,2]*1.5)&(f[...,0]-f[...,2]>45)&(M==0);tr[blue]=0
    al=estimate_alpha_cf(c[:,:,::-1]/255.,tr)
    # 2x: guided refinement on the enlarged photo
    U=cv2.imread(f'u{i}.png')[(y0-240)*2:(y1-240)*2,x0*2:x1*2];A=cv2.resize(al.astype('f4'),(U.shape[1],U.shape[0]),interpolation=cv2.INTER_CUBIC).clip(0,1)
    G=cv2.ximgproc.guidedFilter(U,A,5,40.) if hasattr(cv2,'ximgproc') else A
    A=np.where((A>.02)&(A<.98),.5*A+.5*G,A);A=((A-.09)/.86).clip(0,1);A=A*A*(3-2*A)*.5+A*.5
    n,l,s,_=cv2.connectedComponentsWithStats((A>.12).astype('u1'));A=A*(l==1+np.argmax(s[1:,4]))
    if i in ADD:A=np.maximum(A,poly(ADD[i],A.shape,x0,y0))
    if i in CUT:A=A*(1-poly(CUT[i],A.shape,x0,y0))
    F=estimate_foreground_ml(U[:,:,::-1]/255.,A.astype('f8'));F=np.asarray(F)
    return (F.clip(0,1)*255).astype('u1'),(A*255).astype('u1'),(x0,y0)
if __name__=='__main__':
    for i in map(int,sys.argv[1:]):
        t=time.time();F,A,o=run(i);Image.fromarray(np.dstack([F,A])).save(f'k{i}.png');print(i,F.shape,o,round(time.time()-t,1),flush=True)
