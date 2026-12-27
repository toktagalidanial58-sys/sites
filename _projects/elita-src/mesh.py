import json,struct,numpy as np,sys
b=open('/home/claude/sites/koni/models/horse.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+n]);B=b[20+n+8:]
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);T={5126:'f4',5123:'u2',5125:'u4',5121:'u1'}[a['componentType']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];st=v.get('byteStride')
    if st and st!=k*np.dtype(T).itemsize:return np.stack([np.frombuffer(B,T,k,o+st*j) for j in range(a['count'])])
    return np.frombuffer(B,T,a['count']*k,o).reshape(-1,k)
p=J['meshes'][0]['primitives'][0];print(p['attributes'].keys(),len(p.get('targets',[])),J['nodes'][:2],[len(a['channels']) for a in J.get('animations',[])])
P=acc(p['attributes']['POSITION']).astype('f8');F=acc(p['indices']).reshape(-1,3).astype(int);T=[acc(t['POSITION']).astype('f8') for t in p['targets']]
a=J['animations'][0];s=a['samplers'][a['channels'][0]['sampler']];print('times',acc(s['input']).ravel()[:20]);w=acc(s['output']).ravel().reshape(-1,len(T));print(w[:4].round(2))
A=np.stack([P+t for t in T],1) # V,frames,3
key=np.round(A.reshape(len(A),-1),2);u,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();V=A[ix];F=inv[F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])];F=np.unique(np.sort(F,1),axis=0,return_index=True)[1].astype(int);F=inv[acc(p['indices']).reshape(-1,3).astype(int)][:] if 0 else inv[acc(p['indices']).reshape(-1,3).astype(int)][F] if False else None
F=inv[acc(p['indices']).reshape(-1,3).astype(int)];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
print('V',V.shape,'F',F.shape,V.min((0,1)),V.max((0,1)))
from collections import Counter
e=Counter(tuple(sorted((f[i],f[(i+1)%3]))) for f in F for i in range(3));print('edges use',Counter(e.values()))
# components
par=list(range(len(V)))
def fd(x):
    while par[x]!=x:par[x]=par[par[x]];x=par[x]
    return x
for f in F:par[fd(f[0])]=fd(f[1]);par[fd(f[1])]=fd(f[2])
c=Counter(fd(i) for i in range(len(V)));print('comps',len(c),c.most_common(12))
for k,_ in c.most_common(12):
    q=V[[i for i in range(len(V)) if fd(i)==k]];print(len(q),q[:,0].min(0).round(0),q[:,0].max(0).round(0))
np.savez('mesh.npz',V=V,F=F)
