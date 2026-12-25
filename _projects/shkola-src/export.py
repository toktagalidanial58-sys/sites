import sys;sys.path.insert(0,'/tmp/mh')
import numpy as np,pickle,json,base64,cv2
from scipy.spatial import cKDTree
from loop import loop,hstart,nbr,V,body
from view import render
O=np.array([0,6.2,.4]);P=V-O
# уши ближе к голове, чтобы волосы их закрывали
x=np.abs(P[:,0]);m=(x>.585)&(P[:,1]>-.55)&(P[:,1]<.34)&(P[:,2]<.40)&(P[:,2]>-.60);P[m,0]=np.sign(P[m,0])*(.585+(x[m]-.585)*.35)
_s=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
P[:,0]*=1-.085*_s(-.12,-.58,P[:,1])*(1-_s(-.95,-1.25,P[:,1]))*_s(-.75,-.1,P[:,2])
def comps(fs):
    par={}
    def f(x):
        while par.setdefault(x,x)!=x:par[x]=par[par[x]];x=par[x]
        return x
    for q in fs:
        for i in q[1:]:par[f(q[0])]=f(i)
    r={}
    for q in fs:r.setdefault(f(q[0]),[]).append(q)
    return sorted(r.values(),key=len,reverse=True)
# --- голова и плечи
sel=[q for q in body if P[q][:,1].min()>-2.55 and abs(P[q][:,0]).max()<2.25]
C=comps(sel);print('comps',[len(c) for c in C][:8]);head=C[0]
# убрать внутренность рта: грани, чьи вершины внутри кольца 520 и глубже
L520,_=loop(520,hstart(520));Lset=set(L520)
seen=set();st=[588]
while st:
    v=st.pop()
    if v in seen or v in Lset:continue
    seen.add(v);st+=list(nbr(v))
    if len(seen)>1500:break
print('inside mouth',len(seen));
ins=seen if len(seen)<1200 else set()
deep=set()
head=[q for q in head if not any(i in deep for i in q)]
# поле губ
lip={}
for v,val in ((362,0),(455,.62),(466,1),(467,1),(509,1),(468,1),(474,1),(520,1)):
    for i in loop(v,hstart(v))[0]:lip[i]=max(lip.get(i,0),val)
for i in ins:lip[i]=1.0
def pack(fs,extra=None):
    ids=sorted({i for q in fs for i in q});mp={i:k for k,i in enumerate(ids)}
    return ids,np.array([[mp[i] for i in q] for q in fs],np.uint16)
ids,Q=pack(head);print('head verts',len(ids),'quads',len(Q),P[ids].min(0),P[ids].max(0))
# --- SDF сетка по внешней поверхности
rng=np.random.default_rng(3)
def sample(fs,n):
    T=np.array([[q[0],q[1],q[2]] for q in fs]+[[q[0],q[2],q[3]] for q in fs]);A,B,D=P[T[:,0]],P[T[:,1]],P[T[:,2]];N=np.cross(B-A,D-A);ar=np.linalg.norm(N,axis=1);N/=ar[:,None]+1e-12
    k=rng.choice(len(T),n,p=ar/ar.sum());u=rng.random((n,2));m=u.sum(1)>1;u[m]=1-u[m];return A[k]+(B-A)[k]*u[:,:1]+(D-A)[k]*u[:,1:],N[k]
noear=[q for q in head if not any(i in ins for i in q) and not (abs(P[q][:,0]).min()>.60 and P[q][:,1].mean()>-.35 and P[q][:,1].mean()<.35 and P[q][:,2].mean()<.42)]
S,N=sample(noear,260000);tr=cKDTree(S)
g0=np.array([-2.3,-2.5,-1.55]);g1=np.array([2.3,1.35,1.45]);dim=(50,42,34)
ax=[np.linspace(g0[i],g1[i],dim[i]) for i in range(3)];gz,gy,gx=np.meshgrid(ax[2],ax[1],ax[0],indexing='ij');gp=np.stack([gx,gy,gz],-1).reshape(-1,3)
d,i=tr.query(gp,k=9);w=((gp[:,None]-S[i])*N[i]).sum(-1);sg=np.sign(np.median(w,1));sdf=sg*d[:,0]
low=gp[:,1]<-2.2  # под срезом плеч считаем внутренностью
S3=sdf.reshape(dim[2],dim[1],dim[0]);yy=ax[1];j0=int(np.searchsorted(yy,-.46));j1=int(np.searchsorted(yy,.44));B=S3.copy()
for j in range(j0+1,j1):
    t=(yy[j]-yy[j0])/(yy[j1]-yy[j0]);B[:,j,:]=S3[:,j0,:]*(1-t)+S3[:,j1,:]*t
X3,Z3=np.meshgrid(ax[0],ax[2]);wz=np.clip((.42-Z3)/.14,0,1)*np.clip((Z3+.62)/.14,0,1)*np.clip((abs(X3)-.40)/.10,0,1)
for j in range(j0+1,j1):S3[:,j,:]=S3[:,j,:]*(1-wz)+(B[:,j,:]+.02)*wz
from scipy.ndimage import gaussian_filter
S3=gaussian_filter(S3,.6);sdf=S3.reshape(-1)
sdf8=np.clip(np.round(sdf/1.2*127),-127,127).astype(np.int8);print('sdf',sdf.min(),sdf.max())
# --- корни волос
S2,N2=sample(noear,90000);phi=np.degrees(np.arctan2(abs(S2[:,0]),S2[:,2]-(-.05)))
hl=np.interp(phi,[0,18,38,55,66,78,90,108,130,180],[.70,.70,.64,.50,.36,.16,.17,-.10,-.42,-.52])
rad=np.linalg.norm(S2-np.array([0,.3,-.05]),axis=1)
ok=(S2[:,1]>hl)&(rad<1.4)&(N2@np.array([0,0,0])>-1);S2,N2=S2[ok],N2[ok];print('scalp cand',len(S2))
# равномерно: жадный пуассон
def poisson(S,r,n):
    keep=[];cell={}
    for k,p in enumerate(S):
        c=tuple(np.floor(p/r).astype(int));bad=False
        for a in(-1,0,1):
            for b in(-1,0,1):
                for e in(-1,0,1):
                    for q in cell.get((c[0]+a,c[1]+b,c[2]+e),()):
                        if ((S[q]-p)**2).sum()<r*r:bad=True
        if not bad:keep.append(k);cell.setdefault(c,[]).append(k)
    return keep
lo,hi=.01,.12
for _ in range(9):
    r=(lo+hi)/2;n=len(poisson(S2,r,0));lo,hi=(r,hi) if n>4200 else (lo,r)
k=poisson(S2,r,0);print('roots',len(k),r);R,RN=S2[k],N2[k]
# --- брови и ресницы: корни на лице
F2,FN=sample([q for q in head if not any(i in ins for i in q)],400000);fr=FN[:,2]>.15;F2,FN=F2[fr],FN[fr];t2=cKDTree(F2[:,:2])
def onface(x,y):
    j=t2.query([x,y],k=14)[1];j=j[np.argmax(F2[j][:,2])];return F2[j],FN[j]
bx=np.array([.115,.20,.30,.385,.49]);by=np.array([.180,.216,.247,.247,.192])
import json
brow=[];
for t in np.linspace(0,1,15):
    x=np.interp(t,np.linspace(0,1,5),bx);y=np.interp(t,np.linspace(0,1,5),by);p,n=onface(x,y);brow.append([round(float(a),4) for a in (*p,*n)])
_b=np.array(brow);_t=np.linspace(0,1,15)
for c in range(6):_b[:,c]=np.polyval(np.polyfit(_t,_b[:,c],3 if c<3 else 2),_t)
brow=[[round(float(x),4) for x in r] for r in _b]
Fv,Gv=pickle.load(open('/tmp/mh/out/m.pkl','rb'))['F'],pickle.load(open('/tmp/mh/out/m.pkl','rb'))['G']
el=sorted({i for f,kk in zip(Fv,Gv) if kk=='helper-l-eyelashes-1' for i in f});lash=[[round(float(a),4) for a in P[el[j]]] for j in(9,8,7,6,5,4,3,2,1,0)]
# --- кисть
hd,J,VH,JK=pickle.load(open('/tmp/mh/out/hand.pkl','rb'));HC=comps(hd);print('hand comps',[len(c) for c in HC])
hc=np.array([4.25,.75,2.1]);H=VH-hc
out=[]
Ts=np.array([[q[0],q[1],q[2]] for q in HC[0]]+[[q[0],q[2],q[3]] for q in HC[0]]);A,B,D=H[Ts[:,0]],H[Ts[:,1]],H[Ts[:,2]];Nn=np.cross(B-A,D-A);ar=np.linalg.norm(Nn,axis=1);Nn/=ar[:,None]+1e-12
k=rng.choice(len(Ts),200000,p=ar/ar.sum());uu=rng.random((200000,2));mm=uu.sum(1)>1;uu[mm]=1-uu[mm];HS=A[k]+(B-A)[k]*uu[:,:1]+(D-A)[k]*uu[:,1:];HN=Nn[k]
pal=np.cross(J['l-finger-5-1']-J['l-finger-2-1'],J['l-finger-3-1']-J['l-hand']);pal/=np.linalg.norm(pal);
if pal@np.array([.8,.5,.3])<0:pal=-pal
print('dorsal',pal.round(2))
for f in range(1,6):
    tip=J[f'l-finger-{f}-4']-hc;pre=J[f'l-finger-{f}-3']-hc;dr=(tip-pre)/np.linalg.norm(tip-pre);n=pal if f>1 else np.array([.10,.62,.78]);near=np.linalg.norm(HS-tip,axis=1)<.17
    X,Y=HS[near],HN[near]
    for _ in range(4):
        n=n-dr*(n@dr);n/=np.linalg.norm(n);w=np.cross(n,dr);u=(X-tip)@dr;v=(X-tip)@w;h=(X-tip)@n;um=np.percentile(u,99.8)
        g=(abs(v)<.02)&(u>um-.125)&(u<um-.03)&(Y@n>.6);c1,c0=np.polyfit(u[g],h[g],1);dr=dr+n*c1;dr/=np.linalg.norm(dr);m2=Y[g].mean(0);n=n+.5*m2
    n=n-dr*(n@dr);n/=np.linalg.norm(n);w=np.cross(n,dr);u=(X-tip)@dr;v=(X-tip)@w;h=(X-tip)@n;um=np.percentile(u,99.8);g=(abs(v)<.015)&(u>um-.13)&(u<um-.09)&(Y@n>.5);hh=h[g].mean();sl=(u>um-.12)&(u<um-.05);wd=np.percentile(v[sl],98)-np.percentile(v[sl],2);vc=(np.percentile(v[sl],98)+np.percentile(v[sl],2))/2
    c=tip+dr*(um-.128)+n*hh+w*vc;out.append(dict(c=[round(float(x),4) for x in c],d=[round(float(x),4) for x in dr],n=[round(float(x),4) for x in n],w=round(float(wd),4),l=.128));print(f,out[-1])
hand=HC[0]
hid,HQ=pack(hand);print('hand',len(hid),len(HQ))
def q16(a,s):return base64.b64encode(np.clip(np.round(a*s),-32767,32767).astype('<i2').tobytes()).decode()
def b8(a):return base64.b64encode(a.astype(np.uint8).tobytes() if a.dtype!=np.int8 else a.tobytes()).decode()
js=dict(hv=q16(P[ids],12000),hq=base64.b64encode(Q.astype('<u2').tobytes()).decode(),lip=b8(np.array([round(lip.get(i,0)*255) for i in ids])),
 sdf=b8(sdf8),g0=g0.tolist(),g1=g1.tolist(),dim=dim,rv=q16(R,12000),rn=b8(np.round(RN*127).astype(np.int8)),brow=brow,lash=lash,
 av=q16(H[hid],12000),jk=[[round(float(x),4) for x in (*(p-hc),*d)] for p,d in JK],aq=base64.b64encode(HQ.astype('<u2').tobytes()).decode(),nails=out)
s='/* Форма головы и кисти: MakeHuman, лицензия CC0 1.0 */\nexport default '+json.dumps(js,separators=(',',':'))+';\n'
import os;os.makedirs('/home/claude/sites/shkola/js',exist_ok=True);open('/home/claude/sites/shkola/js/form.js','w').write(s);print('size',len(s))
# взгляд на корни
img=render(P,head,[-2.2,.6,3.8],[0,.2,.1],.5,800,800)
im2=render(P,head,[2.4,.3,-3.2],[0,.2,.0],.5,800,800)
def pj(p,eye,at,fov,W,H):
    eye=np.array(eye,float);at=np.array(at,float);z=eye-at;z/=np.linalg.norm(z);x=np.cross([0,1,0],z);x/=np.linalg.norm(x);y=np.cross(z,x);q=p-eye;d=-(q@z);f=H/2/np.tan(fov/2);return np.stack([W/2+q@x/d*f,H/2-q@y/d*f],1)
for im,e,a in((img,[-2.2,.6,3.8],[0,.2,.1]),(im2,[2.4,.3,-3.2],[0,.2,0])):
    vis=(RN*(np.array(e)-R)).sum(1)>0
    for x,y in pj(R[vis],e,a,.5,800,800):cv2.circle(im,(int(x),int(y)),1,(30,60,200),-1)
    if e[2]>0:
        for x,y in pj(np.array(brow)[:,:3],e,a,.5,800,800):cv2.circle(im,(int(x),int(y)),2,(0,0,0),-1)
        for x,y in pj(np.array(lash),e,a,.5,800,800):cv2.circle(im,(int(x),int(y)),2,(200,0,0),-1)
im3=render(P,head,[.25,.2,2.6],[.2,.1,.7],.5,800,800)
for x,y in pj(np.array(brow)[:,:3],[.25,.2,2.6],[.2,.1,.7],.5,800,800):cv2.circle(im3,(int(x),int(y)),3,(0,0,0),-1)
for x,y in pj(np.array(lash),[.25,.2,2.6],[.2,.1,.7],.5,800,800):cv2.circle(im3,(int(x),int(y)),3,(200,0,0),-1)

im4=render(H,hand,[2.6,1.9,2.6],[.05,-.1,.1],.62,800,800)
for q in out:
    c,d,n=map(np.array,(q['c'],q['d'],q['n']));
    pp=pj(np.array([c,c+d*q['l'],c+n*.12]),[2.6,1.9,2.6],[.05,-.1,.1],.62,800,800).astype(int);cv2.line(im4,tuple(int(x) for x in pp[0]),tuple(int(x) for x in pp[1]),(0,0,255),2);cv2.line(im4,tuple(int(x) for x in pp[0]),tuple(int(x) for x in pp[2]),(255,0,0),2)
img=np.hstack([img,im4]);cv2.imwrite('/tmp/mh/out/roots.jpg',np.hstack([img,im2,im3]))
# для Blender
np.savez('/tmp/bl/head.npz',sdf=S3,g0=g0,g1=g1,V=P[ids],Q=Q.astype(np.int32),lip=np.array([lip.get(i,0) for i in ids]),brow=np.array(brow),lash=np.array(lash),R=R,RN=RN,HV=H[hid],HQ=HQ.astype(np.int32),nails=json.dumps(out),jk=np.array([[*(p-hc),*d] for p,d in JK]))
