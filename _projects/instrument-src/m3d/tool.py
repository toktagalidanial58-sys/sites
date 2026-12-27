import numpy as np, subprocess, os, sys, ctypes, fast_simplification as fs
D=os.path.dirname(os.path.abspath(__file__))
L=ctypes.CDLL(D+'/meshutil.so')
def sh(*a): subprocess.run(a,check=True,stderr=subprocess.DEVNULL)
def compile(t):
    src=f'{D}/{t}.cpp'; exe=f'{D}/{t}'
    if not os.path.exists(exe) or os.path.getmtime(exe)<max(os.path.getmtime(f'{D}/{x}') for x in (f'{t}.cpp','sdf.hpp','util.hpp','mesher.cpp')):
        subprocess.run(['g++','-O3','-march=native','-ffast-math','-std=c++17','-pthread',D+'/mesher.cpp',src,'-o',exe],check=True)
    return exe
def plist(t):
    exe=compile(t); r=[]
    for l in subprocess.run([exe,'list','.'],capture_output=True,text=True).stdout.strip().split('\n'):
        n,m,w,h,hh=l.split('\t'); r.append(dict(name=n,mat=m,web=int(w),hq=int(h),h=float(hh)))
    return r
def raw(d,n):
    b=open(f'{d}/{n}.raw','rb').read(); nv,nf=np.frombuffer(b,np.int32,2); v=np.frombuffer(b,np.float32,nv*3,8).reshape(-1,3); f=np.frombuffer(b,np.int32,nf*3,8+nv*12).reshape(-1,3); return v.copy(),f.copy()
def fcall(exe,mode,d,n,x):
    e='.pv' if mode=='proj' else '.nv'
    with open(f'{d}/{n}{e}','wb') as o: o.write(np.int32(len(x)).tobytes()); o.write(x.astype(np.float32).tobytes())
    sh(exe,mode,d,n); r=np.fromfile(f'{d}/{n}{e}o',np.float32).reshape(-1,3); os.remove(f'{d}/{n}{e}'); os.remove(f'{d}/{n}{e}o'); return r
def process(t,p,target,scale=1,cos=.86,agg=4.):
    """сетка детали: упрощение, возврат на поверхность, нормали по углам граней"""
    exe=compile(t); d=f'{D}/raw/{t}'; os.makedirs(d,exist_ok=True); n=p['name']; c=f'{d}/{n}.{target}.{scale}.npz'
    if os.path.exists(c) and os.path.getmtime(c)>os.path.getmtime(exe): z=np.load(c); return z['v'],z['f'],z['n']
    sh(exe,'mesh',d,n,str(scale)); v,f=raw(d,n)
    if len(f)>target: v,f=fs.simplify(v,f,target_count=int(target),agg=agg); v=v.astype(np.float32); f=f.astype(np.int32); v=fcall(exe,'proj',d,n,v)
    a,b,cc=v[f[:,0]],v[f[:,1]],v[f[:,2]]; g=np.cross(b-a,cc-a); ar=np.linalg.norm(g,axis=1); k=ar>1e-7; f=f[k]
    a,b,cc=v[f[:,0]],v[f[:,1]],v[f[:,2]]; g=np.cross(b-a,cc-a); g/=np.linalg.norm(g,axis=1,keepdims=True); m=(a+b+cc)/3; P=v[f].reshape(-1,3); M=np.repeat(m,3,0); w=M-P; l=np.linalg.norm(w,axis=1,keepdims=True)
    s=P+w*np.minimum(.3,1.5/np.maximum(l,1e-6)); N=fcall(exe,'norm',d,n,s); G=np.repeat(g,3,0); bad=(N*G).sum(1)<.35; N[bad]=G[bad]
    o=np.empty_like(N); F=f.astype(np.int32).copy(); L.corners(len(F),F.ctypes.data_as(ctypes.c_void_p),len(v),N.ctypes.data_as(ctypes.c_void_p),ctypes.c_float(cos),o.ctypes.data_as(ctypes.c_void_p))
    used=np.unique(f); r=np.full(len(v),-1); r[used]=np.arange(len(used)); v=v[used]; f=r[f].astype(np.int32)
    np.savez(c,v=v,f=f,n=o); os.remove(f'{d}/{n}.raw'); return v,f,o
