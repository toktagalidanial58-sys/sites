import numpy as np, struct, gzip, sys, time
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification as fs
def L(v): return np.sqrt((v**2).sum(-1))
def smin(a,b,k): h=np.clip(k-np.abs(a-b),0,None)/k; return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def cap(p,a,b,r1,r2,sq=(1,1,1)):
    a=np.array(a,float);b=np.array(b,float);s=np.array(sq,float);pa=(p-a)/s;ba=(b-a)/s
    t=np.clip((pa@ba)/(ba@ba),0,1);return (L(pa-t[...,None]*ba)-(r1+(r2-r1)*t))*min(sq)
def ell(p,c,r,rot=None):
    q=p-np.array(c,float)
    if rot is not None:q=q@rot
    r=np.array(r,float);k0=L(q/r);k1=L(q/r**2);return k0*(k0-1)/np.maximum(k1,1e-6)
def rx(a): c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def noise(p):
    n=0
    for f,a in((1.7,.030),(4.1,.014),(9.3,.0055)):
        n=n+a*(np.sin(p[...,0]*f+1.3*np.sin(p[...,1]*f*.9))*np.sin(p[...,1]*f*1.1+1.7*np.sin(p[...,2]*f*.8))*np.sin(p[...,2]*f+1.1*np.sin(p[...,0]*f)))
    return n
def body(p,a,b,h,con=.22,n=2.3,waist=.11,heart=0.):
    x,y,z=p[...,0],p[...,1],p[...,2]
    w=1-waist*np.clip(1-(y/h)**2,0,1); aa=a*w*(1-heart*np.clip(z/b,-1,1)*.35);bb=b*w
    r=(np.abs(x/aa)**n+np.abs(z/bb)**n)**(1/n)
    d=(r-1)*min(a,b)*.95
    R=a*1.15; hol=R-np.sqrt(x**2+(z+b+R-con)**2); d=smax(d,hol,.35*b)
    hh=h*(1-.09*np.exp(-(r/.62)**4))+.05*np.exp(-((r-.88)/.1)**2)
    return smax(d,np.abs(y)-hh,.22)
def vert(P):
    a,b,h=P['body']
    def f(p):
        q=p.copy();q[...,0]=np.abs(q[...,0])
        d=body(p,a,b,h,P.get('con',.22),waist=P.get('waist',.11),heart=P.get('heart',0))
        k=P.get('k',.35); zc=P['zc']; cr=P['cr']   # центр канала и радиус
        px=cr*1.22; py=P.get('py',.35)*h
        ped=cap(q,(px*.98,py,-b*.72),(px*1.08,py*.95,zc-cr*.45),P['ped'],P['ped']*.95,(.78,1.25,1)); d=smin(d,ped,k)
        zl=zc-cr*1.12
        lam=cap(q,(px*1.0,py*.6,zc-cr*.55),(0.0,P.get('ly',-.15)*h,zl-.18*cr),P['lam'],P['lam']*1.02,(1,1.75,.72)); post=lam
        for s in P['sp']: post=smin(post,cap(p if s.get('mid',1) else q,*s['c'],*s['r'],s['sq']),s.get('k',.3))
        for t in P['tp']: post=smin(post,cap(q,*t['c'],*t['r'],t['sq']),t.get('k',.32))
        sa=P['sap'];ia=P['iap']
        post=smin(post,ell(q,sa[0],sa[1],rx(sa[2])),.28);post=smin(post,cap(q,(px*.80,-.10*h,(zl+zc-cr*.55)/2),(ia[0][0],ia[0][1]*.80,ia[0][2]),P['lam']*.95,P['lam']*1.05,(1.15,1,.8)),.34);post=smin(post,ell(q,ia[0],ia[1],rx(ia[2])),.34)
        d=smin(d,post,k*.8)
        x,z=p[...,0],p[...,2]
        # треугольный канал
        ch=np.sqrt((x/1.18)**2+((z-zc)*(1+.0*x))**2)-cr
        d=smax(d,-ch,.14)
        for fo in P.get('hole',[]):
            d=smax(d,-(np.sqrt((q[...,0]-fo[0])**2+(z-fo[1])**2)-fo[2]),.1)
        for no in P.get('cut',[]): d=smax(d,-ell(q,*no),.18)
        return d+noise(p)*P.get('nz',1)
    return f
LU=dict(body=(2.42,1.72,1.36),zc=-2.55,cr=.98,ped=.50,lam=.40,k=.42,
 sp=[dict(c=[(0,-.28,-3.7),(0,-.55,-5.55)],r=(.44,.62),sq=(.52,1.45,1)),dict(c=[(0,.1,-5.6),(0,-1.15,-5.75)],r=(.40,.46),sq=(.72,1,1))],
 tp=[dict(c=[(1.5,.42,-2.55),(4.15,.72,-3.15)],r=(.46,.33),sq=(1,1.25,.62))],
 sap=[(1.60,1.10,-3.0),(.42,.92,.66),.10],iap=[(1.06,-1.55,-3.42),(.40,.80,.50),-.05])
T1=dict(body=(1.62,1.42,1.12),zc=-2.05,cr=.80,ped=.36,lam=.33,k=.32,heart=.35,con=.16,
 sp=[dict(c=[(0,-.2,-2.95),(0,-2.35,-4.75)],r=(.44,.27),sq=(.62,1.35,1)),dict(c=[(0,-2.2,-4.6),(0,-2.55,-4.85)],r=(.3,.3),sq=(.9,1,1))],
 tp=[dict(c=[(1.15,.30,-2.25),(2.95,.55,-3.65)],r=(.44,.33),sq=(1,1.1,.85)),dict(c=[(2.8,.53,-3.5),(3.0,.6,-3.62)],r=(.38,.37),sq=(1,1.15,1),k=.2)],
 sap=[(.98,1.05,-2.62),(.42,.68,.27),.18],iap=[(.78,-.98,-2.80),(.44,.70,.27),.18])
CE=dict(body=(1.02,.82,.68),zc=-1.62,cr=.80,ped=.22,lam=.23,k=.22,con=.10,waist=.07,py=.1,ly=-.35,
 sp=[dict(c=[(0,-.28,-2.55),(0,-.62,-3.35)],r=(.25,.20),sq=(.8,1.2,1),k=.2),dict(mid=0,c=[(.05,-.6,-3.25),(.30,-.78,-3.75)],r=(.20,.17),sq=(1,1,1),k=.18)],
 tp=[dict(c=[(1.0,-.02,-.28),(1.88,-.22,-.42)],r=(.22,.20),sq=(1,1,1),k=.18),dict(c=[(1.15,-.02,-1.18),(1.92,-.28,-1.05)],r=(.22,.21),sq=(1,1,1),k=.18),dict(c=[(1.9,-.22,-.42),(1.94,-.28,-1.05)],r=(.19,.19),sq=(1,.8,1),k=.15)],
 sap=[(1.22,.42,-1.72),(.44,.42,.38),.75],iap=[(1.20,-.50,-2.0),(.44,.42,.38),.75],hole=[(1.46,-.74,.27)],nz=.7)
C7=dict(CE,body=(1.22,.92,.74),sp=[dict(c=[(0,-.25,-2.6),(0,-.85,-4.35)],r=(.30,.30),sq=(.75,1.15,1),k=.25)],
 tp=[dict(c=[(1.1,.05,-.9),(2.3,.0,-1.45)],r=(.30,.28),sq=(1,1,1),k=.25)],hole=[(1.5,-.85,.16)])
def c2():
    P=dict(CE,body=(1.0,.80,.80),sp=[dict(c=[(0,-.25,-2.5),(0,-.6,-3.45)],r=(.36,.32),sq=(.9,1.2,1),k=.25),dict(mid=0,c=[(.08,-.6,-3.3),(.40,-.85,-3.8)],r=(.26,.2),sq=(1,1,1),k=.2)],sap=[(1.05,.62,-.35),(.62,.26,.58),0.])
    P=dict(P);P['sap']=[(1.02,.55,-.45),(.66,.28,.60),.0];f=vert(P)
    return lambda p: smin(f(p),smin(cap(p,(0,.5,-.02),(0,1.95,-.10),.40,.40,(1,1,.95)),ell(p,(0,1.9,-.08),(.44,.5,.44)),.1)+noise(p)*.6,.25)
def c1():
    def f(p):
        q=p.copy();q[...,0]=np.abs(q[...,0]);x,y,z=q[...,0],q[...,1],q[...,2]
        rr=np.sqrt((x/1.12)**2+(z+1.05)**2);ring=np.sqrt(((rr-1.42))**2+(y*.72)**2)-.27
        d=smin(ring,ell(q,(1.42,0,-.55),(.60,.50,.88)),.25)
        d=smin(d,cap(q,(1.7,-.02,-.62),(2.75,-.08,-.85),.32,.24,(1,.9,1)),.25);d=smin(d,ell(q,(0,0,.45),(.4,.34,.3)),.15);d=smin(d,ell(q,(0,0,-2.6),(.4,.32,.3)),.15)
        d=smax(d,-(np.sqrt((x-2.05)**2+(z+.68)**2)-.22),.1);d=smax(d,-ell(q,(1.38,.72,-.5),(.52,.42,.85)),.12)
        return d+noise(p)*.6
    return f
def sac():
    # единый изогнутый клин + копчик
    n=9;ax=[]
    pos=np.array([0,0,0.]);ang=.62
    for i in range(n):
        ax.append((pos.copy(),ang));st=[1.75,1.6,1.45,1.3,1.05,.72,.6,.5,.4][i];ang+=[-.10,-.16,-.24,-.28,-.36,-.20,-.16,-.12,0][i]
        pos=pos+st*np.array([0,-np.cos(ang),-np.sin(ang)])
    W=[2.45,2.05,1.7,1.4,1.05,.62,.46,.34,.24];D=[1.45,1.08,.85,.66,.5,.42,.34,.28,.22];H=[1.15,.98,.9,.8,.62,.40,.34,.28,.22]
    def f(p):
        d=None
        for i,(c,an) in enumerate(ax):
            q=(p-c)@rx(-an)      # локально
            q2=q.copy();q2[...,0]=np.abs(q[...,0])
            if i<5:
                e=body(q,W[i],D[i],H[i],.1,n=2.3,waist=.12)
                wing=[2.55,2.35,2.0,1.6,1.15][i]
                e=smin(e,ell(q2,(wing,.12,-.55),([2.35,1.75,1.25,.9,.6][i],[1.12,.95,.85,.75,.55][i],[1.05,.85,.68,.5,.4][i])),.8)
                e=smin(e,cap(q,(0,-.3,-D[i]-.75),(0,.35,-D[i]-.75),[.62,.55,.46,.36,.25][i],[.62,.55,.46,.36,.25][i],(.55,1,1)),.45)
                e=smin(e,ell(q2,(1.0-.08*i,0,-D[i]-.35),(.9-.1*i,.75,.42)),.4)
                if i==0:e=smin(e,ell(q2,(1.75,1.05,-2.35),(.5,.75,.5)),.3)
            else: e=ell(q,(0,0,0),(W[i],H[i]*1.05,D[i]))
            d=e if d is None else smin(d,e,.42 if i<5 else .16)
        for i in range(4):
            c=(ax[i][0]+ax[i+1][0])/2;an=(ax[i][1]+ax[i+1][1])/2;q=(p-c)@rx(-an);q[...,0]=np.abs(q[...,0])
            d=smax(d,-cap(q,([1.95,1.72,1.45,1.2][i],0,3),([1.75,1.5,1.28,1.05][i],0,-4),[.42,.36,.30,.25][i],[.34,.3,.26,.2][i]),.22)
            d=d+.05*np.exp(-(q[...,1]/.12)**2)*(np.abs(q[...,0])<1.4)   # линии сращения
        return d+noise(p)*1.1
    return f
def disc():
    a,b,h=2.42,1.72,.5
    def f(p):
        x,y,z=p[...,0],p[...,1],p[...,2];r=(np.abs(x/a)**2.3+np.abs(z/b)**2.3)**(1/2.3);d=(r-1)*b*.95
        R=a*1.15;d=smax(d,R-np.sqrt(x**2+(z+b+R-.22)**2),.6)
        d=d+.10*(y/h)**2
        return smax(d,np.abs(y)-h,.22)
    return f
def mesh(f,lo,hi,step,target,shift=None,name=''):
    t=time.time();lo=np.array(lo,float);hi=np.array(hi,float);n=np.ceil((hi-lo)/step).astype(int)+1
    ax=[lo[i]+np.arange(n[i])*step for i in range(3)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
    V=f(G).astype(np.float32);v,fa,_,_=marching_cubes(V,0);print(name,n,len(v),end=' ')
    fa=fa[:,::-1].copy()
    if len(fa)>target: v,fa=fs.simplify(v.astype(np.float32),fa.astype(np.int32),target_count=target)
    S=lambda q: map_coordinates(V,q.T,order=1,mode='nearest')
    g=np.gradient(V)
    Gn=lambda q: np.stack([map_coordinates(c,q.T,order=1,mode='nearest') for c in g],-1)
    for _ in range(2):
        k=Gn(v);l2=(k**2).sum(-1,keepdims=True)+1e-9;v=v-np.clip(S(v)[:,None]*k/l2,-1,1)
    N=Gn(v);N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9
    # согласовать обход
    e=np.cross(v[fa[:,1]]-v[fa[:,0]],v[fa[:,2]]-v[fa[:,0]]);s=(e*N[fa].mean(1)).sum(-1)
    if np.median(s)<0: fa=fa[:,::-1].copy()
    # AO лучами с соседями сверху и снизу
    rng=np.random.default_rng(1);R=44;u=rng.random((R,2));ph=2*np.pi*u[:,0];ct=np.sqrt(1-u[:,1]);sn=np.sqrt(u[:,1])
    T=np.cross(N,np.where(np.abs(N[:,:1])>.9,[[0,1,0]],[[1,0,0]]));T/=np.linalg.norm(T,axis=-1,keepdims=True);B=np.cross(N,T)
    occ=np.zeros(len(v));far=2.6/step
    offs=[np.zeros(3)]+([np.array([0,shift/step,0]),np.array([0,-shift/step,0])] if shift else [])
    for i in range(R):
        d=T*(np.cos(ph[i])*sn[i])+B*(np.sin(ph[i])*sn[i])+N*ct[i];tt=np.full(len(v),.09/step);hit=np.zeros(len(v),bool)
        for _ in range(22):
            q=v+d*tt[:,None];m=np.full(len(v),9.)
            for o in offs:
                qq=q-o;ins=((qq>=0)&(qq<=n-1)).all(-1);m=np.minimum(m,np.where(ins,S(qq),1.))
            hit|=(m<.012)&(tt<far);tt+=np.maximum(m/step*.85,.35)
        occ+=hit*np.exp(-tt/far*.7)
    ao=1-occ/R
    v=v*step+lo;print('->',len(v),len(fa),'ao',ao.min().round(2),ao.mean().round(2),round(time.time()-t,1),'s')
    return v,N,ao,fa
Q=float(sys.argv[1]) if len(sys.argv)>1 else 1
S=dict(
 lum=(vert(LU),(-4.9,-3.3,-6.9),(4.9,2.6,2.2),.075,15000,3.55),
 tho=(vert(T1),(-3.8,-3.4,-5.6),(3.8,2.1,1.9),.062,10000,2.72),
 cer=(vert(CE),(-2.5,-1.5,-4.3),(2.5,1.2,1.3),.045,8000,1.72),
 cv7=(vert(C7),(-2.9,-1.7,-5.0),(2.9,1.3,1.4),.05,7000,1.85),
 ax2=(c2(),(-2.5,-1.6,-4.4),(2.5,2.8,1.3),.05,8000,None),
 at1=(c1(),(-3.4,-.9,-3.4),(3.4,.9,1.1),.05,6500,None),
 sac=(sac(),(-5.4,-10.5,-7.5),(5.4,2.8,3),.085,15000,None),
 dis=(disc(),(-2.9,-.8,-2.2),(2.9,.8,2.2),.05,5000,None))
import json
head={};blob=b''
for k,(f,lo,hi,st,tg,sh) in S.items():
    v,N,ao,fa=mesh(f,lo,hi,st/Q**.0,int(tg*Q),sh,k)
    assert len(v)<65536
    mn=v.min(0);sc=(v.max(0)-mn)
    # порядок вершин по обходу индексов: лучше сжимается
    _,first=np.unique(fa.ravel(),return_index=True);order=fa.ravel()[np.sort(first)];inv=np.empty(len(v),int);inv[order]=np.arange(len(order));v,N,ao,fa=v[order],N[order],ao[order],inv[fa]
    p=np.round((v-mn)/sc*65535).astype('<u2');nn=np.round(N*127).astype('i1');a=np.round(np.clip(ao,0,1)*255).astype('u1')
    dp=np.diff(p.astype(int),axis=0,prepend=0).astype('<u2')
    di=np.diff(fa.ravel(),prepend=0);zz=((di<<1)^(di>>31)).astype('<u4')
    parts=[dp[:,i].tobytes() for i in range(3)];parts=[bytes(np.frombuffer(x,'u1').reshape(-1,2).T.ravel()) for x in parts]
    zb=bytes(zz.astype('<u2').view('u1').reshape(-1,2).T.ravel()) if zz.max()<65536 else None; assert zb,zz.max()
    head[k]=dict(n=len(v),t=len(fa),o=len(blob),mn=mn.round(4).tolist(),sc=sc.round(4).tolist())
    blob+=b''.join(parts)+nn.T.tobytes()+a.tobytes()+zb
h=json.dumps(head).encode();raw=struct.pack('<I',len(h))+h+blob
open('img/spine.bin','wb').write(gzip.compress(raw,9));print(len(raw),len(gzip.compress(raw,9)))
