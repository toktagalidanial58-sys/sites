import numpy as np,soundfile as sf,subprocess,sys,json
from scipy.signal import butter,sosfilt,fftconvolve,lfilter,sosfiltfilt
import pyloudnorm as pyln
import os
S=float(os.environ.get('SPD','1'));SR=44100;LEN=round(float(os.environ.get('LEN','65.8')),4);N=int(SR*66.4/S);M=pyln.Meter(SR);Z=np.load(os.environ.get('BUSF','/tmp/bus.npz'));rs=np.random.RandomState(3)
db=lambda x:10**(x/20)
def F(x,ty,f,o=2):return sosfilt(butter(o,f,ty,fs=SR,output='sos'),x,axis=0)
def peq(x,f,g,q=1.):
    A=10**(g/40);w=2*np.pi*f/SR;a=np.sin(w)/2/q;c=np.cos(w);b=[1+a*A,-2*c,1-a*A];d=[1+a/A,-2*c,1-a/A];return lfilter(np.array(b)/d[0],np.array(d)/d[0],x,axis=0)
def shelf(x,f,g):
    A=10**(g/40);w=2*np.pi*f/SR;c=np.cos(w);al=np.sin(w)/2*np.sqrt(2);s=2*np.sqrt(A)*al;b=[A*((A+1)+(A-1)*c+s),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-s)];d=[(A+1)-(A-1)*c+s,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-s];return lfilter(np.array(b)/d[0],np.array(d)/d[0],x,axis=0)
def env(x,at,rel,hop=64):
    """level follower in blocks; attack and release in seconds"""
    p=np.abs(x) if x.ndim==1 else np.abs(x).max(1);n=len(p)//hop;e=np.sqrt((p[:n*hop].reshape(n,hop)**2).mean(1));a,r=np.exp(-hop/SR/at),np.exp(-hop/SR/rel);o=np.empty(n);v=0.
    for i,q in enumerate(e):k=a if q>v else r;v=k*v+(1-k)*q;o[i]=v
    return np.interp(np.arange(len(p)),np.arange(n)*hop+hop/2,o)
def comp(x,th,ra,at=.008,rel=.12,knee=6.):
    e=20*np.log10(env(x,at,rel)+1e-7);d=e-th;g=np.where(d<-knee/2,0,np.where(d>knee/2,d*(1-1/ra),(1-1/ra)*(d+knee/2)**2/2/knee));g=db(-g);return x*(g if x.ndim==1 else g[:,None])
# --------------------------------------------------------- voice
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3']+(['-af',f'rubberband=tempo={S}:pitchq=quality:transients=mixed:detector=compound:phase=laminar:window=standard:formant=preserved'] if S!=1 else [])+['-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'f4').astype('f8');v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=F(v,'high',85,4);v=peq(v,240,-2.,1.);v=peq(v,3400,3.2,.9);v=shelf(v,9000,2.);v*=db(-18-M.integrated_loudness(v));v=comp(v,-24,3.2,.006,.10);v=comp(v,-12,6,.002,.05);s=F(v,'band',[5600,9500]);v=v-s*(1-1/np.maximum(1,env(s,.001,.04)/db(-31)))*.75
# even out loud and quiet phrases, slowly
hp_=2205;n_=N//hp_;q=np.sqrt((v[:n_*hp_].reshape(n_,hp_)**2).mean(1));ql=20*np.log10(np.convolve(q**2,np.ones(9)/9,'same')**.5+1e-7);act=ql>-44;g=np.where(act,np.clip(-19.5-ql,-3,7.5),np.nan);ix=np.arange(n_);g=np.interp(ix,ix[act],g[act]);w=np.hanning(11);w/=w.sum();g=np.convolve(np.pad(g,5,'edge'),w,'valid');v=v*db(np.interp(np.arange(N),ix*hp_+hp_/2,g))
v=np.tanh(v*1.15)/1.15;v*=db(-16.2-M.integrated_loudness(v))
# --------------------------------------------------------- hall
def ir(d,dec,seed):
    r=np.random.RandomState(seed);t=np.arange(int(d*SR))/SR;x=r.randn(len(t),2);o=np.zeros_like(x)
    for lo,hi,k in((120,500,1.),(500,2000,1.12),(2000,5000,1.7),(5000,11000,3.)):o+=F(F(x,'high',lo),'low',hi)*np.exp(-t*dec*k)[:,None]
    o*=np.minimum(1,t/.02)[:,None];o=np.concatenate([np.zeros((int(.018*SR),2)),o]);return o/np.sqrt((o**2).sum(0))
H=ir(2.6,3.0,1);RM=ir(.7,9.,2)
# --------------------------------------------------------- balance
TG=dict(str=-21.0,brs=-22.8,drm=-20.8,low=-24.5,bel=-26.5,sfx=-22.0);B={}
for k,t in TG.items():
    x=Z[k][:N].astype('f8')
    if k=='str':x=F(x,'high',45);x=peq(x,2600,-3.,.8);x=peq(x,350,-1.5,1.)
    if k=='brs':x=F(x,'high',50);x=peq(x,2200,-3.,.8)
    if k=='drm':x=peq(x,60,1.5,1.);x=shelf(x,7000,1.)
    if k=='low':x=F(x,'high',28,4)
    x*=db(t-M.integrated_loudness(x));B[k]=x
if len(sys.argv)>1 and sys.argv[1]:
    for q in sys.argv[1].split(','):k,g=q.split('=');B[k]*=db(float(g))
vn=np.clip(env(v,.012,.16)/db(-19),0,1)**.7
DU=dict(str=6.5,brs=6.0,drm=3.8,low=2.2,bel=4.0,sfx=4.0)
send=dict(str=.36,brs=.34,drm=.09,bel=.42,sfx=.20,low=0.);wet=Z['wet'][:N].astype('f8')*.2;mus=np.zeros((N,2));sfx=np.zeros((N,2))
for k,x in B.items():
    x=x*db(-DU[k]*vn)[:,None];wet+=x*send[k]
    if k=='sfx':sfx+=x
    else:mus+=x
# places where a word stands right on a big hit: the band steps back
DIP=[(13.60,14.28,2.5),(27.88,28.92,4.5),(32.42,32.78,3.5),(62.70,63.05,2.5)];tq=np.arange(N)/SR*S;dg=np.zeros(N)
for a_,b_,g_ in DIP:dg=np.maximum(dg,g_*np.clip((tq-a_+.05)/.05,0,1)*np.clip((b_+.12-tq)/.12,0,1))
mus*=db(-dg)[:,None];sfx*=db(-dg)[:,None];wet*=db(-dg*.7)[:,None]
R=np.stack([fftconvolve(wet[:,i],H[:,i])[:N] for i in(0,1)],1);R=F(R,'high',170);R=peq(R,2500,-2.,.8);R=R*db(-3.*vn)[:,None]
vr=np.stack([fftconvolve(v,RM[:,i])[:N] for i in(0,1)],1)*.085
mx=mus+sfx+R*.95;mx=comp(mx,-15,2.2,.012,.16)
out=mx+v[:,None]+vr
# last seconds fade
t=np.arange(N)/SR;out*=np.clip((LEN-.02-t)/.55,0,1)[:,None]**.8;out=out[:int(LEN*SR)]
def limit(x,c=db(-1.4)):
    from scipy.ndimage import maximum_filter1d,uniform_filter1d
    x4=np.abs(x).max(1);g=np.minimum(1,c/np.maximum(maximum_filter1d(x4,int(.006*SR)),1e-9));g=uniform_filter1d(g,int(.004*SR));return x*g[:,None]
for _ in range(4):
    out*=db(-14.0-M.integrated_loudness(out));out=limit(np.tanh(out*.92)/.92 if _==0 else out)
sf.write(os.environ.get('OUT','mix.wav'),out.astype('f4'),SR,subtype='PCM_24')
print('LUFS',round(M.integrated_loudness(out),2),'peak',round(float(20*np.log10(np.abs(out).max())),2))
def st(x,a,b):
    a,b=a/S,b/S
    y=x[int(a*SR):int(b*SR)];y=F(F(y,'high',300),'low',4500);return 20*np.log10(np.sqrt((y**2).mean())+1e-9)
SEC=[('стекло',2,3.9),('бесплатно',4.2,6),('город',6.4,8.4),('поиск',10.6,12.6),('другому',13.7,14.9),('не узнали',15.4,17),('сайт 0',18.98,20.3),('гугл',20.5,22),('защита',22.2,23.7),('ночь',24,27.6),('алматы',28,29.6),('съёмка',29.7,31.1),('чек',31.3,32.8),('переделаю',33.1,36.5),('скажете',37,39.2),('месяцы',39.8,42.6),('честно',44,47.4),('ворота',47.9,51.1),('хуже',51.3,53.3),('4 года',53.6,56.2),('ищет',56.4,59.8),('напишите',60.1,61.4),('найдёт',61.8,63.1)]
bg=mx
for n,a,b in SEC:print(f'{n:10s} голос {st(v[:,None],a,b):6.1f}  фон {st(bg,a,b):6.1f}  разница {st(v[:,None],a,b)-st(bg,a,b):5.1f}')
