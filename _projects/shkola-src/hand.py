import sys;sys.path.insert(0,'/tmp/mh')
import numpy as np,pickle,cv2
from view import render
m=pickle.load(open('/tmp/mh/out/m.pkl','rb'));V=m['V'];body=m['body'];F=m['F'];G=m['G']
J={}
for k in set(G):
    if k.startswith('joint-l-') or k in('joint-head-2',):
        J[k[6:]]=V[sorted({i for f,g in zip(F,G) if g==k for i in f})].mean(0)
print({k:v.round(2).tolist() for k,v in J.items() if 'elbow' in k or 'hand' in k or 'finger' in k})
print('top',V[[i for f in body for i in f]][:,1].max())

# --- поза: пальцы мягко собраны и чуть согнуты
import json
W=json.load(open('/tmp/mh/b/w.mhw'))['weights'];SK=json.load(open('/tmp/mh/b/sk.mhskel'))['joints'];jn=lambda n:V[SK[n]].mean(0)
V0=V.copy();nz=lambda a:a/np.linalg.norm(a)
pal=nz(np.cross(jn('finger5-1.L____head')-jn('finger2-1.L____head'),jn('finger3-1.L____head')-J['l-hand']));pal=pal if pal@np.array([.8,.5,.3])>0 else -pal
def Rm(ax,a):
    x,y,z=nz(ax);c,s=np.cos(a),np.sin(a);t=1-c;return np.array([[t*x*x+c,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+c,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+c]])
def about(p,R):M=np.eye(4);M[:3,:3]=R;M[:3,3]=p-R@p;return M
mid=nz(jn('finger3-3.L____tail')-jn('finger3-1.L____head'));mid=nz(mid-pal*(mid@pal))
POSE={2:(3,7,4,.50),3:(9,13,6,0),4:(15,17,8,.62),5:(9,13,7,.45),1:(4,3,0,.0)}
import sys as _s
TT={}
for f,(a1,a2,a3,cl) in POSE.items():
    j=[jn(f'finger{f}-{k}.L____head') for k in(1,2,3)];tip=jn(f'finger{f}-3.L____tail');d=nz(tip-j[0]);dn=pal if f>1 else nz(np.array([-.25,.45,.85]));lat=nz(np.cross(d,dn));dp=nz(d-pal*(d@pal));an=np.arctan2(np.cross(dp,mid)@pal,dp@mid)*cl
    sg=1 if (Rm(lat,.1)@d-d)@dn<0 else -1
    RL=np.eye(3)
    if f==1:
        s2=1 if (Rm(d,.1)@dn)@pal>dn@pal else -1;RL=Rm(d,s2*np.radians(38))
    M1=about(j[0],Rm(pal,an)@RL@Rm(lat,sg*np.radians(a1)));M2=M1@about(j[1],Rm(lat,sg*np.radians(a2)));M3=M2@about(j[2],Rm(lat,sg*np.radians(a3)))
    for k,M in((1,M1),(2,M2),(3,M3)):TT[f'finger{f}-{k}.L']=M
acc=np.zeros_like(V);tot=np.zeros(len(V))
for b,M in TT.items():
    for i,w in W[b]:acc[int(i)]+=w*(M@np.append(V[int(i)],1))[:3];tot[int(i)]+=w
m_=tot>0;V=V.copy();V[m_]=acc[m_]+V0[m_]*(1-np.minimum(tot[m_],1))[:,None]
JK=[]
for f in(2,3,4,5):
    for k in(2,3):
        p=jn(f'finger{f}-{k}.L____head') # до позы
        M=TT[f'finger{f}-{k-1}.L'];q=V0[SK[f'finger{f}-{k}.L____head']].mean(0);JK.append(((M@np.append(q,1))[:3],nz(M[:3,:3]@nz(V0[SK[f'finger{f}-{k}.L____tail']].mean(0)-q))))
# суставы-маркеры
for f in range(1,6):
    for k in(1,2,3,4):
        n=f'l-finger-{f}-{k}'
        if n in J:
            b=f'finger{f}-{min(3,max(1,k-1 if k<4 else 3)) if k>1 else 1}.L';J[n]=(TT[b]@np.append(J[n],1))[:3]
w=J['l-hand'];e=J['l-elbow'];d=(w-e)/np.linalg.norm(w-e)
hand=[f for f in body if ((V[f]-w)@d).min()>-1.75 and V[f][:,0].min()>2.2]
pickle.dump((hand,J,V,JK),open('/tmp/mh/out/hand.pkl','wb'));print(len(hand))
c=np.array([4.2,.7,2.1])
ims=[render(V,hand,(c+np.array(o)*4.2).tolist(),c.tolist(),.62,620,620,edges=False) for o in([.9,.35,.3],[.6,.75,.35],[0,.2,1],[-.5,.6,.7])]
t=J['l-finger-3-4'];ims.append(render(V,hand,(t+np.array([1.3,1.1,.5])).tolist(),t.tolist(),.32,620,620,edges=True));t=J['l-finger-1-4'];ims.append(render(V,hand,(t+np.array([.2,1.5,.9])).tolist(),t.tolist(),.32,620,620,edges=True))
cv2.imwrite('/tmp/mh/out/hand.jpg',np.vstack([np.hstack(ims[:3]),np.hstack(ims[3:])]))
