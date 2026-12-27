# Сетки для браузера: упрощение, затенение по лучам, GLB
import sys,os,json,struct,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, tool as T
from embreex import rtcore_scene as rts
from embreex.mesh_construction import TriangleMesh
def uniq(v,f,n):
    """отдельная вершина на каждую пару точка-нормаль"""
    q=np.round(n*96).astype(np.int64)+128; k=f.reshape(-1).astype(np.int64)*(256**3)+q[:,0]*65536+q[:,1]*256+q[:,2]; u,i,inv=np.unique(k,return_index=True,return_inverse=True)
    vi=f.reshape(-1)[i]; nn=np.zeros((len(u),3)); np.add.at(nn,inv,n); nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9); return v[vi],inv.reshape(-1,3).astype(np.int32),nn.astype(np.float32)
RNG=np.random.default_rng(5)
def hemi(m):
    i=np.arange(m)+.5; r=np.sqrt(i/m); a=np.pi*(1+5**.5)*i; return np.stack([r*np.cos(a),r*np.sin(a),np.sqrt(1-r*r)],1)
def ao(scene,v,n,m=96,far=90.,eps=.12):
    H=hemi(m); o=np.zeros(len(v),np.float32); C=20000
    for s in range(0,len(v),C):
        V=v[s:s+C]; N=n[s:s+C]; k=len(V); up=np.where(np.abs(N[:,2:3])<.9,[[0,0,1.]],[[1.,0,0]]); t=np.cross(up,N); t/=np.linalg.norm(t,axis=1,keepdims=True); b=np.cross(N,t); ph=RNG.random(k)*6.283; c,sn=np.cos(ph)[:,None],np.sin(ph)[:,None]; t,b=t*c+b*sn,b*c-t*sn
        d=(H[None,:,0:1]*t[:,None]+H[None,:,1:2]*b[:,None]+H[None,:,2:3]*N[:,None]).reshape(-1,3).astype(np.float32); org=np.repeat(V+N*eps,m,0).astype(np.float32)
        r=scene.run(org,d,dists=np.full(len(org),far,np.float32),query='DISTANCE'); r=np.asarray(r); hit=r<far*.999; w=np.where(hit,(r/far)**.8,1.); o[s:s+C]=w.reshape(k,m).mean(1)
    return o
def build(t,k=1.,merge=False,only=None,far=90.,inner=(),m=96,sc=1.):
    P=[p for p in T.plist(t) if not only or p['name'] in only]; M=[]
    for p in P:
        v,f,n=T.process(t,p,max(300,int(p['web']*k)),sc,cos=.82,agg=6.); v,f,n=uniq(v,f,n); M.append(dict(name=p['name'],mat=p['mat'],v=v,f=f,n=n))
    S=rts.EmbreeScene()
    for q in M: TriangleMesh(S,q['v'][q['f']].astype(np.float32))
    for q in M:
        s=rts.EmbreeScene(); TriangleMesh(s,q['v'][q['f']].astype(np.float32)); q['a']=ao(S,q['v'],q['n'],m,far); q['s']=ao(s,q['v'],q['n'],m,far)
    if merge:
        G={}
        for q in M: G.setdefault(q['mat'],[]).append(q)
        R=[]
        for mt,l in G.items():
            o=0; fs=[]
            for q in l: fs.append(q['f']+o); o+=len(q['v'])
            R.append(dict(name=mt,mat=mt,f=np.concatenate(fs),**{c:np.concatenate([q[c] for q in l]) for c in 'vnas'}))
        M=R
    return M
def write(M,path):
    bufs=b''; views=[]; acc=[]; meshes=[]; nodes=[]; mats=[]; mi={}
    def add(a,ct,ty,target,norm=False,mm=False):
        nonlocal bufs
        while len(bufs)%4: bufs+=b'\0'
        b=a.tobytes(); views.append(dict(buffer=0,byteOffset=len(bufs),byteLength=len(b),target=target,**({'byteStride':a.strides[0]} if target==34962 else {}))); bufs+=b; d=dict(bufferView=len(views)-1,componentType=ct,count=len(a) if ty!='SCALAR' else a.size,type=ty)
        if norm: d['normalized']=True
        if mm: d['min']=a.min(0).tolist(); d['max']=a.max(0).tolist()
        acc.append(d); return len(acc)-1
    for q in M:
        if q['mat'] not in mi: mi[q['mat']]=len(mats); mats.append(dict(name=q['mat']))
        A=np.zeros((len(q['v']),4),np.uint8); A[:,0]=np.clip(q['s']*255,0,255); A[:,1]=np.clip(q['a']*255,0,255); A[:,3]=255
        pr=dict(attributes=dict(POSITION=add(q['v'].astype('<f4'),5126,'VEC3',34962,mm=True),NORMAL=add(q['n'].astype('<f4'),5126,'VEC3',34962),COLOR_0=add(A,5121,'VEC4',34962,True)),indices=add(q['f'].astype('<u4').reshape(-1),5125,'SCALAR',34963),material=mi[q['mat']])
        meshes.append(dict(name=q['name'],primitives=[pr])); nodes.append(dict(name=q['name'],mesh=len(meshes)-1))
    while len(bufs)%4: bufs+=b'\0'
    j=json.dumps(dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=list(range(len(nodes))))],nodes=nodes,meshes=meshes,materials=mats,accessors=acc,bufferViews=views,buffers=[dict(byteLength=len(bufs))]),separators=(',',':')).encode()
    while len(j)%4: j+=b' '
    open(path,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(bufs))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bufs),0x004E4942)+bufs)
if __name__=='__main__':
    t=sys.argv[1]; k=float(sys.argv[2]); mg=sys.argv[3]=='m'; far=float(sys.argv[4]) if len(sys.argv)>4 else 90; s=time.time(); M=build(t,k,mg,far=far,sc=float(sys.argv[5]) if len(sys.argv)>5 else 1.); os.makedirs('glb',exist_ok=True); write(M,f'glb/{t}.glb'); print(t,'частей',len(M),'треуг.',sum(len(q['f']) for q in M),'верш.',sum(len(q['v']) for q in M),'сек',round(time.time()-s,1),os.path.getsize(f'glb/{t}.glb')//1024,'КБ')
