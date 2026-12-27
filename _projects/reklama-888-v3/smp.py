import numpy as np,soundfile as sf,re,glob,os,math
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve,resample_poly
SR=44100;R='/tmp/vsco/';PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
_c={}
def rd(p):
    if p not in _c:
        x,sr=sf.read(p,dtype='float32',always_2d=True)
        if sr!=SR:x=resample_poly(x,SR,sr,axis=0).astype('f4')
        if x.shape[1]==1:x=np.repeat(x,2,1)
        x=x[:,:2];e=np.abs(x).max(1);pk=e.max()+1e-9;i=int(np.argmax(e>pk*.04));i=max(0,i-40);x=x[i:].copy();n=min(40,len(x));x[:n]*=np.linspace(0,1,n)[:,None];_c[p]=x/pk
    return _c[p]
class Inst:
    def __init__(s,folder,oct=2,vr=r'_v(\d)',filt=None):
        s.m={}
        for p in sorted(glob.glob(R+folder+'/*.wav')):
            b=os.path.basename(p)
            if filt and not re.search(filt,b):continue
            q=re.search(r'_([A-G])(#?)(-?\d)(?=[_.])',b)
            if not q:continue
            n=12*(int(q[3])+oct)+PC[q[1]]+(1 if q[2] else 0);v=re.search(vr,b);v=int(v[1]) if v else 1;s.m.setdefault(n,{}).setdefault(v,[]).append(p)
        s.k=np.array(sorted(s.m));s.rr=0
    def note(s,n,d,vel=.8,rel=.12):
        k=int(s.k[np.argmin(np.abs(s.k-n))]);L=s.m[k];vs=sorted(L);v=vs[min(int(vel*len(vs)),len(vs)-1)];s.rr+=1;x=rd(L[v][s.rr%len(L[v])]);r=2**((n-k)/12)
        m=int(min(len(x)/r-2,(d+rel)*SR));t=np.arange(m)*r;i=t.astype(int);f=(t-i)[:,None].astype('f4');y=x[i]*(1-f)+x[i+1]*f;a=int(d*SR)
        if m>a:y[a:]*=(np.linspace(1,0,m-a)**2)[:,None]
        return y*(.35+.65*vel)
def pitch(p):
    x=rd(p).mean(1);x=x[int(.05*SR):int(.05*SR)+16384];X=np.abs(np.fft.rfft(x*np.hanning(len(x)),65536));f=np.fft.rfftfreq(65536,1/SR);H=np.zeros(3000);
    c=np.arange(25,2200,.5);s=np.array([sum(np.log1p(1e3*X[int(q*h/f[1])]/X.max())/h**.5 for h in range(1,7)) for q in c]);q=c[np.argmax(s)];return 69+12*math.log2(q/440)
