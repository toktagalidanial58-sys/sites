import numpy as np, subprocess
from scipy.signal import butter, sosfilt
SR=44100; END=37.6; N=int(SR*END)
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
    if t<3.72: return 'hook'
    if t<7.89: return 'tense'
    if t<25.3: return 'main'
    if t<27.08: return 'break'
    if t<31.4: return 'lift'
    return 'end'
nb=int(END/B)
for b in range(nb):
    t=b*B; s=sec(t); bar=b//4; beat=b%4; ch=bar%4
    if s=='end': break
    if s=='tense':
        if beat==0: add(mus,t,pad(chords[ch],B*4,900),1.)
        for h in range(2): add(mus,t+h*B/2,sub(roots[ch]+12,B/2*.9),.45)
        if beat==0: add(mus,t,kick(),.5)
        if t>6.1: add(mus,t+B/2,hat(),.6)
    elif s=='break':
        if beat==0: add(mus,t,pad(chords[ch],B*4,600),.9)
    elif s in('main','lift'):
        if beat==0: add(mus,t,pad(chords[ch],B*4,2200 if s=='lift' else 1700),1.)
        for h in range(2): add(mus,t+h*B/2,sub(roots[ch]+12,B/2*.9),.5)
        if beat in(0,2): add(mus,t,kick(),.75)
        if beat==3 and bar%2==1: add(mus,t+B/2,tom(40),.45,pan=-.3); add(mus,t+B*.75,tom(36),.45,pan=.3)
        for h in range(4): add(mus,t+h*B/4,hat(),.35 if h%2 else .55,pan=.25)
        for h in range(2):
            mm=chords[ch][arp[(beat*2+h)%4]]+12
            add(mus,t+h*B/2,pluck(mm),.6,pan=(-.3 if h else .3))
        if s=='lift': add(mus,t,bell(chords[ch][beat%3]+24),.7,pan=.2)
add(mus,0,pad([50,57,62],3.9,700),1.6)
add(mus,31.4,pad([50,57,62,69],2.2,2500),1.8)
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
def tick():
    t=tt(.05); return f(rs.randn(len(t))*np.exp(-t*160),'band',[2500,7000])*.6
for t,g in [(1.75,.8),(6.15,.9),(7.9,.8),(19.85,1.),(27.08,1.),(31.4,1.)]: add(sfx,t-.02,impact(g),1.)
for t in [3.65,6.05,7.85,8.95,10.75,11.35,11.95,14.5,18.9,21.15,21.2,22.52,24.02,25.3,28.15,30.33]: add(sfx,t-.15,whoosh(.45,.8),1.,pan=rs.uniform(-.3,.3))
add(sfx,0.0,whoosh(.9,.8),1.)
for t0,d in [(0.85,.9),(18.95,.9),(26.2,.85),(30.62,.75)]: add(sfx,t0,riser(d),.9)
for i in range(7): add(sfx,3.85+i*.12,pop(700+i*90),.7,pan=rs.uniform(-.4,.4))
for t in [9.7,17.75,29.2]: add(sfx,t,pop(1000),1.)
for i in range(8): add(sfx,30.42+i*.05,click(),.8)
for i in range(16): add(sfx,15.9+i*1.3/16*(1+i/30),click(),1.)
add(sfx,29.86,click(),2.); add(sfx,29.88,pop(1400),.8)
for i in range(4): add(sfx,25.45+i*.42,tick(),1.)
add(sfx,7.95,glitch(),1.); add(sfx,8.2,glitch(),1.)
add(sfx,31.4,bell(86,2),1.5); add(sfx,31.55,bell(93,2),1.2)
add(sfx,32.5,whoosh(.5,1.),1.)
add(sfx,32.15,riser(.8),1.)
add(sfx,32.93,impact(1.),1.3); add(sfx,32.93,kick(1.),1.)
for k,(mm,g) in enumerate([(74,1.4),(81,1.2),(86,1.1),(93,.9)]): add(sfx,32.95+k*.02,bell(mm,3.2),g,pan=(-.3+k*.2))
add(sfx,33.5,whoosh(.9,.6),1.)
for i in range(8): add(sfx,33.85+i*.06,click(),.9)
add(sfx,34.5,pop(1100),1.)
add(sfx,35.55,whoosh(1.,.45),1.)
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
mix=sfx+np.stack([vo2,vo2],1)
mix=np.tanh(mix*1.1)/np.tanh(1.1)
fade=np.ones(N); fl=int(.6*SR); fade[-fl:]=np.linspace(1,0,fl); mix*=fade[:,None]
wav('mix.wav',mix)
print('ok')
