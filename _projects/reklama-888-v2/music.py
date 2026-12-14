import numpy as np, subprocess
from scipy.signal import butter, sosfilt
SR=44100; END=44.6; N=int(SR*END)
rs=np.random.RandomState(7)
def f(x,typ,fr,o=2): return sosfilt(butter(o,fr,typ,fs=SR,output='sos'),x,axis=0)
def tt(d): return np.arange(int(d*SR))/SR
mus=np.zeros((N,2)); sfx=np.zeros((N,2))
def add(buf,t,x,g=1.,pan=0.):
    i=int(t*SR)
    if i>=N: return
    if x.ndim==1: x=np.stack([x*(1-max(0,pan)),x*(1+min(0,pan))],1)
    n=min(len(x),N-i); buf[i:i+n]+=x[:n]*g
hz=lambda m:440*2**((m-69)/12)
BPM=100; B=60/BPM
# ---- instruments
def kick(g=1):
    t=tt(.5); fq=45+120*np.exp(-t*28); x=np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*6)
    x[:120]+=rs.randn(120)*np.linspace(.4,0,120); return np.tanh(x*1.6)*.8*g
def tom(m=38):
    t=tt(.9); fq=hz(m)*(1+.5*np.exp(-t*20)); x=np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*5)
    n=f(rs.randn(len(t)),'band',[150,900])*np.exp(-t*14)*.5; return np.tanh((x+n)*1.4)*.7
def sub(m,d):
    t=tt(d); x=np.sin(2*np.pi*hz(m)*t)+.25*np.sin(4*np.pi*hz(m)*t)
    e=np.minimum(1,t/.01)*np.exp(-t*2.5)*np.clip((d-t)/.03,0,1); return x*e*.5
def saw(fq,t): return 2*((fq*t)%1)-1
def pad(ms,d,cut=1600):
    t=tt(d); x=np.zeros(len(t))
    for m in ms:
        for dv in (-.004,0,.004): x+=saw(hz(m)*(1+dv),t)
    e=np.minimum(1,t/.8)*np.minimum(1,(d-t)/.6); x=f(x,'low',cut)*e*.035
    return np.stack([x,np.roll(x,400)],1)
def pluck(m,d=.5):
    t=tt(d); x=saw(hz(m),t)*np.exp(-t*7); return f(x,'low',3500)*.12
def bell(m,d=1.2):
    t=tt(d); x=np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*4); return x*np.exp(-t*3)*.12
def hat():
    t=tt(.05); return f(rs.randn(len(t))*np.exp(-t*90),'high',8000)*.18
# Dm Bb F C
roots=[38,34,41,36]; chords=[[62,65,69],[58,62,65],[57,60,65],[55,60,64]]
arp=[0,1,2,1]
def sec(t):
    if t<2.48: return 'hook'
    if t<12.44: return 'tense'
    if t<39.56: return 'main'
    if t<43.15: return 'lift'
    return 'end'
nb=int(END/B)
for b in range(nb):
    t=b*B; s=sec(t); bar=b//4; beat=b%4; ch=bar%4
    if t>END-1.2 and s=='end': break
    if s=='tense':
        if beat==0: add(mus,t,pad(chords[ch],B*4,900),1.)
        for h in range(2): add(mus,t+h*B/2,sub(roots[ch]+12,B/2*.9),.45)
        if beat==0: add(mus,t,kick(),.45)
        if t>9.5: add(mus,t+B/2,hat(),.6)
    elif s in('main','lift'):
        if beat==0: add(mus,t,pad(chords[ch],B*4,2200 if s=='lift' else 1700),1.)
        for h in range(2): add(mus,t+h*B/2,sub(roots[ch]+12,B/2*.9),.5)
        if beat in(0,2): add(mus,t,kick(),.75)
        if beat==3 and bar%2==1: add(mus,t+B/2,tom(40),.45,pan=-.3); add(mus,t+B*.75,tom(36),.45,pan=.3)
        for h in range(4): add(mus,t+h*B/4,hat(),.35 if h%2 else .55,pan=.25)
        for h in range(2):
            m=chords[ch][arp[(beat*2+h)%4]]+12
            add(mus,t+h*B/2,pluck(m),.6,pan=(-.3 if h else .3))
        if s=='lift': add(mus,t,bell(chords[ch][beat%3]+24),.8,pan=.2)
# hook drone
add(mus,0,pad([50,57,62],2.6,700),1.6)
# end chord
add(mus,43.15,pad([50,57,62,69],1.45,2500),1.8)
# ---- SFX
def whoosh(d=.45,g=1):
    t=tt(d); n=rs.randn(len(t)); x=np.zeros(len(t)); seg=1024
    for i in range(0,len(t),seg):
        p=i/len(t); fc=250+p**2*5500; x[i:i+seg]=f(n[i:i+seg],'band',[fc*.6,fc*1.4],1)
    e=np.sin(np.pi*np.clip(t/d,0,1))**2; return x*e*.5*g
def impact(g=1):
    t=tt(2.2); fq=32+60*np.exp(-t*5); x=np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*2.2)
    n=f(rs.randn(len(t)),'low',2500)*np.exp(-t*8)*.5
    tail=f(rs.randn(len(t)),'band',[200,1800])*np.exp(-t*2.5)*.12
    return np.tanh((x+n+tail)*1.4)*.8*g
def riser(d):
    t=tt(d); n=rs.randn(len(t)); x=np.zeros(len(t)); seg=1024
    for i in range(0,len(t),seg):
        p=i/len(t); fc=300+p**3*7000; x[i:i+seg]=f(n[i:i+seg],'band',[fc*.7,fc*1.3],1)
    tone=np.sin(2*np.pi*np.cumsum(110*2**(2*t/d))/SR)*.15
    return (x*.45+tone)*(t/d)**2
def pop(fr=900):
    t=tt(.12); fq=fr*(1+2*np.exp(-t*60)); return np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*35)*.35
def click():
    t=tt(.03); return f(rs.randn(len(t))*np.exp(-t*250),'band',[1500,6000])*.5
def coin():
    t=tt(.4); fr=2400+rs.rand()*800; return (np.sin(2*np.pi*fr*t)+.6*np.sin(2*np.pi*fr*1.5*t))*np.exp(-t*12)*.08
def glitch():
    t=tt(.18); return f(np.sign(np.sin(2*np.pi*(80+rs.rand()*300)*t))*rs.rand(len(t))*.5,'high',400)*np.exp(-t*8)*.4
def buzz(d):
    t=tt(d); return np.sin(2*np.pi*170*t)*(np.sin(2*np.pi*14*t)>0)*.12
for t,g in [(1.18,1.),(12.44,1.),(17.55,.75),(25.5,.9),(38.35,.6),(39.56,.8),(43.15,1.)]: add(sfx,t-.02,impact(g),1.)
for t in [2.46,3.7,6.8,9.43,13.74,16.29,18.85,22.81,24.03,26.55,28.34,29.35,30.25,30.85,31.95,33.26,35.2,41.45]: add(sfx,t-.15,whoosh(.45,.8),1.,pan=rs.uniform(-.3,.3))
add(sfx,0.0,whoosh(.9,.9),1.)
for t0,d in [(10.9,1.5),(37.75,.6),(38.75,.8),(42.2,.9)]: add(sfx,t0,riser(d),.9)
for t in [4.5,4.95,5.4,6.95,7.23,7.51,19.3,19.65,20.0,21.4,21.8,22.2,23.6,34.62,36.35,40.0]: add(sfx,t,pop(900+rs.rand()*500),1.,pan=rs.uniform(-.4,.4))
for i in range(18): add(sfx,4.3+i*1.1/18,click(),1.)
for i in range(4): add(sfx,33.9+i*.125,click(),1.)
add(sfx,14.85,click(),2.); add(sfx,14.87,pop(1400),.8)
for i in range(6): add(sfx,15.1+i*.12,pop(600+i*120),.5)
for i in range(0,26,2): add(sfx,9.7+i*.085,coin(),1.,pan=rs.uniform(-.5,.5))
add(sfx,2.5,glitch(),1.); add(sfx,3.0,glitch(),1.)
add(sfx,8.3,buzz(.7),1.)
add(sfx,39.56,bell(86,2),1.5); add(sfx,39.7,bell(93,2),1.2)
for i in range(4): add(sfx,26.6+i*.22,pop(500+i*200),.6)
# ---- mix
import wave
def wav(path,x):
    x=np.clip(x,-1,1); w=wave.open(path,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo.mp3','-ar',str(SR),'-ac','1','-f','f32le','vo.raw'])
vo=np.fromfile('vo.raw',dtype='<f4'); vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
env=np.sqrt(np.convolve(vo**2,np.ones(2205)/2205,'same')); env=np.convolve(env,np.ones(4410)/4410,'same')
duck=1-np.clip(env/0.05,0,1)*.45
mus*=duck[:,None]
mus=f(mus,'high',35)
pk=np.max(np.abs(mus)); mus=mus/pk*0.28
sfx=sfx/np.max(np.abs(sfx))*0.42
vo2=vo/np.max(np.abs(vo))*0.92
mix=mus+sfx+np.stack([vo2,vo2],1)
mix=np.tanh(mix*1.1)/np.tanh(1.1)
fade=np.ones(N); fl=int(.6*SR); fade[-fl:]=np.linspace(1,0,fl); mix*=fade[:,None]
wav('mix.wav',mix)
print('ok')
