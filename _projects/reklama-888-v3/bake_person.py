import numpy as np,sys
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
z=np.load('mesh/bones.npz');nm=[n.split(':')[-1] for n in z['names']];J={n:h for n,h in zip(nm,z['head'])};BI={n:i for i,n in enumerate(nm)}
def grid(h):
    x=np.arange(-.98,.98+h,h);y=np.arange(-.09,1.90,h);q=np.arange(-.30,.34,h);X,Y,Z=np.meshgrid(x,y,q,indexing='ij');return (x,y,q),np.stack([X,Y,Z],-1).astype('f4')
def cone(P,a,b,r1,r2,sz=1.,sx=1.):
    s=np.array([sx,1,sz],'f4');p=P*s;a=np.asarray(a,'f4')*s;b=np.asarray(b,'f4')*s;d=b-a;t=np.clip(((p-a)@d)/(d@d+1e-9),0,1);return np.linalg.norm(p-a-t[...,None]*d,axis=-1)-(r1+(r2-r1)*t)
def ell(P,c,r):
    q=(P-np.asarray(c,'f4'))/np.asarray(r,'f4');k=np.linalg.norm(q,axis=-1);return (k-1)*min(r)
def su(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def person(h,style=0):
    ax,P=grid(h);S=lambda s,n:np.array([s*abs(J['Left'+n][0]),J['Left'+n][1],J['Left'+n][2]]);D=None
    wig=.0016*(np.sin(P[...,1]*39+P[...,0]*31+np.sin(P[...,2]*19)*1.5)+np.sin(P[...,1]*83-P[...,2]*41+P[...,0]*29+1.3)*.7+np.sin(P[...,0]*63+P[...,1]*22)*.8)
    # torso: parka
    T=cone(P,(0,1.40,-.03),(0,1.12,-.005),.158,.160,1.42);T=su(T,cone(P,(0,1.14,0),(0,.88,.006),.160,.186 if style==0 else .20,1.32),.05)
    T=su(T,cone(P,(-.125,1.435,-.045),(.125,1.435,-.045),.078,.078),.05)
    T=T+wig*1.2
    D=T
    # hood down on the back, collar
    if style!=2:D=su(D,ell(P,(0,1.505,-.085),(.115,.060,.075)),.03)
    D=su(D,cone(P,(0,1.46,-.03),(0,1.53,-.018),.082,.070),.03)
    legs=None
    for s in(-1,1):
        A,F,Hd=S(s,'Arm'),S(s,'ForeArm'),S(s,'Hand')
        a=cone(P,A,F,.083,.066);a=su(a,cone(P,F,Hd-np.array([s*.03,0,0]),.066,.056),.03);a=a+wig*1.1;D=su(D,a,.045)
        D=np.minimum(D,su(ell(P,Hd+np.array([s*.055,-.004,.004]),(.058,.022,.042)),ell(P,Hd+np.array([s*.12,-.006,.006]),(.050,.015,.034)),.02))
        U,L,Fo=S(s,'UpLeg'),S(s,'Leg'),S(s,'Foot')
        l=cone(P,U+np.array([s*.006,.03,0]),L+np.array([s*.004,0,0]),.090,.064);l=su(l,cone(P,L+np.array([s*.004,0,0]),Fo+np.array([0,.05,0]),.064,.056),.02);l=l+wig*1.4;l=np.where(P[...,1]<.87,np.maximum(l,.007-s*P[...,0]),l);legs=l if legs is None else np.minimum(legs,l)
        b=cone(P,Fo+np.array([0,.03,.0]),Fo+np.array([0,-.035,-.012]),.050,.046);b=su(b,cone(P,(Fo[0],.034,-.040),(Fo[0]+s*.014,.026,.125),.042,.034,1.,.95),.03);b=np.maximum(b,.007-s*P[...,0]);legs=np.minimum(legs,b)
    D=np.where(P[...,1]>.80,su(D,legs,.03),np.minimum(D,legs))
    # head
    hd=ell(P,(0,1.690,.008),(.076,.108,.094));hd=su(hd,ell(P,(0,1.632,.030),(.056,.062,.066)),.03);hd=su(hd,cone(P,(0,1.50,-.02),(0,1.62,.0),.056,.052),.02)
    if style==0:cap=np.maximum(ell(P,(0,1.708,.0),(.089,.112,.106)),1.690-P[...,1]);hd=np.minimum(hd,cap)
    elif style==1:hr=ell(P,(0,1.700,-.012),(.092,.118,.108));hr=np.maximum(hr,-(P[...,2]-.055-.25*(P[...,1]-1.70)));hd=su(hd,su(hr,ell(P,(0,1.555,-.060),(.098,.15,.052)),.05),.012)
    else:hd=su(hd,ell(P,(0,1.712,-.004),(.082,.106,.100)),.01)
    D=np.minimum(D,hd) if style else su(D,hd,.012)
    D=np.maximum(D,-(P[...,1]+.012))
    v,f,n,_=marching_cubes(gaussian_filter(D,.7 if h<.012 else .35),0.,spacing=(h,h,h));v+=np.array([ax[0][0],ax[1][0],ax[2][0]]);return v.astype('f4'),f[:,::-1].astype('i4')
BONES=['Hips','Spine','Spine1','Spine2','Neck','Head']+[s+b for s in('Left','Right') for b in('Shoulder','Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase')]
NEXT=dict(Hips='Spine',Spine='Spine1',Spine1='Spine2',Spine2='Neck',Neck='Head',Head='HeadTop_End',Shoulder='Arm',Arm='ForeArm',ForeArm='Hand',Hand=None,UpLeg='Leg',Leg='Foot',Foot='ToeBase',ToeBase=None)
def weights(v,f):
    D=[]
    for b in BONES:
        a=J[b];side=b[:4] if b.startswith('Left') else b[:5] if b.startswith('Right') else '';k=b[len(side):];nx=NEXT[k];e=J[(side+nx) if (side and nx) else nx] if nx else a+np.array([.12*np.sign(a[0]),0,0] if k=='Hand' else [0,0,.09])
        d=e-a;t=np.clip(((v-a)@d)/(d@d),0,1);dd=np.linalg.norm(v-a-t[:,None]*d,axis=1)
        if side=='Left':dd=dd+np.where(v[:,0]<-.004,.12,0)
        if side=='Right':dd=dd+np.where(v[:,0]>.004,.12,0)
        if k in('Arm','ForeArm','Hand','Shoulder'):dd=dd+np.where(np.abs(v[:,0])<.10,.08,0)
        if k=='UpLeg':dd=dd+np.clip((v[:,1]-.93)*.6,0,.2)
        if k in('Neck','Head'):dd=dd+np.where(v[:,1]<1.50,.05,0)
        D.append(dd)
    D=np.array(D).T;w=np.exp(-(D-D.min(1,keepdims=True))/.022);w[w<.02]=0;w/=w.sum(1,keepdims=True)
    import scipy.sparse as sp
    n=len(v);e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);A=sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n)).tocsr();A=((A+A.T)>0).astype('f8');dg=np.asarray(A.sum(1)).ravel();A=sp.diags(1/dg)@A
    for _ in range(int(14*.008/STEP) if STEP<.02 else 2):w=.4*w+.6*(A@w)
    return w/w.sum(1,keepdims=True)
def normals(v,f):
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]];n=np.cross(b-a,c-a);N=np.zeros_like(v)
    for i in range(3):np.add.at(N,f[:,i],n)
    return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9)
out={}
for tag,h,st in(('hi',.0085,0),('hf',.0085,1),('lo',.030,0),('lf',.030,1),('lm',.030,2)):
    STEP=h;v,f=person(h,st);w=weights(v,f);nr=normals(v,f)
    # orientation check
    c=v.mean(0);
    if ((v-c)*nr).sum()<0:f=f[:,::-1];nr=-nr
    print(tag,v.shape,f.shape,v.min(0),v.max(0));inv=np.linalg.inv(z['rest']);ids=[BI[b] for b in BONES];vh=np.concatenate([v,np.ones((len(v),1))],1)
    for act in('walk','idle','headShake','agree','sad_pose'):
        PP=[];NN=[]
        for M in z['a_'+act]:
            B=np.array([M[i]@inv[i] for i in ids]);X=np.einsum('nb,bij->nij',w,B);p=np.einsum('nij,nj->ni',X,vh)[:,:3];n=np.einsum('nij,nj->ni',X[:,:3,:3],nr);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;PP.append(p);NN.append(n)
        k={'headShake':'shake','sad_pose':'sad'}.get(act,act);out[f'{k}_{tag}_p']=np.array(PP,'f4');out[f'{k}_{tag}_n']=np.array(NN,'f4')
    out[f'{tag}_f']=f
for a,k in(('walk','walk'),('idle','idle'),('headShake','shake'),('agree','agree')):out['len_'+k]=np.float32(z['l_'+a])
np.savez('mesh/man.npz',**out)
