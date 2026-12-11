import numpy as np, json, wave
from scipy.signal import butter, sosfilt
SR=44100; V=json.load(open('web/vo.json')); END=42.0; N=int(SR*END)
RM=json.load(open('el/remap.json'))
M=lambda t: float(np.interp(t,RM['old'],RM['new']))
Minv=lambda t: float(np.interp(t,RM['new'],RM['old']))
WD={}
for s,e,t,l in V['words']: WD.setdefault(l,[]).append(s)
ws=lambda l,k: WD[l][k]
rs=np.random.RandomState(3)
def f(x,typ,fr,o=2): return sosfilt(butter(o,fr,typ,fs=SR,output='sos'),x)
def tt(d): return np.arange(int(d*SR))/SR
mus=np.zeros((N,2)); sfx=np.zeros((N,2))
def add(buf,t,x,g=1.,pan=0.):
    if buf is sfx: t=M(t)
    i=int(t*SR)
    if i>=N or i+len(x)<=0: return
    if x.ndim==1: x=np.stack([x*(1-max(0,pan)),x*(1+min(0,pan))],1)
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i); buf[i:i+n]+=x[:n]*g
def nhz(m): return 440*2**((m-69)/12)
BPM=130; B=60/BPM
# instruments
def kick():
    t=tt(.45); fq=48+150*np.exp(-t*30); ph=2*np.pi*np.cumsum(fq)/SR
    x=np.sin(ph)*np.exp(-t*7); x[:150]+=rs.randn(150)*np.linspace(.5,0,150); return np.tanh(x*1.8)*.9
def b808(m,d):
    t=tt(d); fq=nhz(m)*(1+.6*np.exp(-t*40)); ph=2*np.pi*np.cumsum(fq)/SR
    e=np.minimum(1,t/.005)*np.exp(-t*1.2)*np.clip((d-t)/.04,0,1); return np.tanh(np.sin(ph)*2.6)*e*.55
def clap():
    t=tt(.3); n=rs.randn(len(t)); e=np.exp(-t*22)
    for k in (0.01,0.02): e+=np.exp(-np.maximum(t-k,0)*60)*(t>k)*.5
    return f(n*e,'band',[900,5000])*1.2
def hat(op=False):
    t=tt(.25 if op else .05); n=rs.randn(len(t)); return f(n*np.exp(-t*(14 if op else 90)),'high',7000)*.35
def bell(m,d=.35):
    t=tt(d); fq=nhz(m); x=np.sign(np.sin(2*np.pi*fq*1.0*t))+np.sign(np.sin(2*np.pi*fq*1.48*t))
    x=f(x,'band',[fq*.9,fq*4])*np.exp(-t*9); return x*.22
def pad(ms,d):
    t=tt(d); x=sum(np.sin(2*np.pi*nhz(m)*t*(1+dv))+.5*np.sin(4*np.pi*nhz(m)*t*(1+dv)) for m in ms for dv in (-.003,.003))
    e=np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4); return f(x,'low',2200)*e*.04
# progression (Am - F - C - G style minor): roots
prog=[45,41,48,43]; chords=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]]
riff=[69,72,69,76,74,72,69,67]  # cowbell 8th line over 2 bars
nb=int(END/B)+1
sect=lambda t: 'hook' if t<2.32 else ('drop' if t<13.4 else ('lift' if t<20.3 else ('night' if t<25.6 else ('lift' if t<33.8 else ('price' if t<37.4 else 'cta')))))
for b in range(nb):
    t=b*B; 
    if t>=END-0.6: break
    s=sect(Minv(t)); bar=b//4; beat=b%4; ch=bar%4
    if s=='hook':
        if beat==0: add(mus,t,kick(),1.0)
        if beat in(0,): add(mus,t,b808(prog[ch]-12+12,B*4),1.)
        add(mus,t,hat(),.5)
    elif s=='night':
        if beat==0: add(mus,t,b808(prog[ch],B*3.5),.6); add(mus,t,pad(chords[ch],B*4),1.6)
        if beat==2: add(mus,t,kick(),.35)
        add(mus,t+B/2,hat(),.18)
    else:
        if beat in (0,) or (beat==2 and s!='lift') or (s=='lift'): add(mus,t,kick(),.95 if s!='lift' else .8)
        if beat in (1,3): add(mus,t,clap(),.55)
        for h in range(2): add(mus,t+h*B/2,hat(),.45 if h else .3,pan=.2)
        if beat==3 and bar%2==1:
            for r in range(4): add(mus,t+B/2+r*B/8,hat(),.3)
        if beat==0: add(mus,t,b808(prog[ch],B*2.8),1.)
        if beat==2: add(mus,t+B/2,b808(prog[ch]+(7 if s=='lift' else 0),B*1.3),.8)
        if s in('lift','price','cta') and beat==0: add(mus,t,pad(chords[ch],B*4),1.)
    # cowbell riff on 8ths
    for h in range(2):
        idx=(b*2+h)%16
        if idx%2==0 or s!='hook':
            m=riff[(idx//2)%8]+(0 if s!='lift' else 0)
            if s=='hook' and h: continue
            if s=='night' and (h or beat%2): continue
            add(mus,t+h*B/2,bell(m-12 if s=='hook' else m),.55 if s!='hook' else .4,pan=(-.25 if h else .25))
# ---------- SFX ----------
def whoosh(d=.45,up=True):
    t=tt(d); n=rs.randn(len(t)); x=np.zeros(len(t)); seg=512
    for i in range(0,len(t),seg):
        p=i/len(t); fc=300+(p if up else 1-p)**2*7000; x[i:i+seg]=f(n[i:i+seg+0],'band',[fc*.7,fc*1.3],1)[:len(x[i:i+seg])]
    e=np.sin(np.pi*np.clip(t/d,0,1))**2; return x*e*.9
def impact(g=1):
    t=tt(1.4); fq=35+70*np.exp(-t*6); x=np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*2.6)*.9
    n=f(rs.randn(len(t)),'low',3000)*np.exp(-t*9)*.6; return np.tanh((x+n)*1.5)*g
def zap(d=.18):
    t=tt(d); fq=2400*np.exp(-t*18)+200; x=np.sign(np.sin(2*np.pi*np.cumsum(fq)/SR))*np.exp(-t*14)*.25; return x+f(rs.randn(len(t)),'high',3000)*np.exp(-t*30)*.3
def click(): t=tt(.03); return f(rs.randn(len(t)),'band',[2000,6000])*np.exp(-t*220)*.5
def pop(m=84):
    t=tt(.18); fq=nhz(m)*(1+.5*np.exp(-t*60)); return np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*24)*.45
def ding():
    t=tt(1.2); x=sum(a*np.sin(2*np.pi*nhz(88)*k*t)*np.exp(-t*(3+k*2)) for k,a in [(1,1),(2.01,.4),(3.02,.2)]); return x*.35
def riser(d):
    t=tt(d); n=rs.randn(len(t)); x=np.zeros(len(t)); seg=1024
    for i in range(0,len(t),seg): p=i/len(t); x[i:i+seg]=f(n[i:i+seg],'band',[400+p*6000,800+p*9000],1)
    tone=np.sin(2*np.pi*np.cumsum(200+600*(t/d)**2)/SR)*.15
    return (x*.6+tone)*(t/d)**2
def slash(): t=tt(.35); n=rs.randn(len(t)); return (f(n,'high',2500)*np.exp(-t*10)*.6)
def shatter():
    t=tt(.9); x=np.zeros(len(t))
    for k in range(40):
        st=rs.rand()*.35; tt2=tt(.25); fq=3000+rs.rand()*6000; s=np.sin(2*np.pi*fq*tt2)*np.exp(-tt2*(30+rs.rand()*30))
        i=int(st*SR); x[i:i+len(s)]+=s[:len(x)-i]*rs.rand()*.25
    return x+f(rs.randn(len(t)),'high',4000)*np.exp(-t*8)*.4
def coin():
    t=tt(.5); fq=nhz(96+rs.randint(-2,5)); return (np.sin(2*np.pi*fq*t)+.6*np.sin(2*np.pi*fq*2.76*t))*np.exp(-t*11)*.2
SC=[0,2.32,5.45,9.45,13.55,16.15,20.4,25.75,29.4,33.85,37.4]
for c in SC[1:]: add(sfx,c-.4,whoosh(.45),.55)
add(sfx,0,impact(),.9); add(sfx,0,zap(),.7); add(sfx,1.2,zap(.22),.6)
add(sfx,12.95,riser(.6),.6); add(sfx,13.55,impact(),.8)
add(sfx,SC[1],impact(.6),.5)
# S2 client swooshes
for i in range(13): add(sfx,2.55+i*.2+.9,pop(79+(i%4)*2),.35,pan=.3)
# typing
for k in range(16): add(sfx,5.5+k*.047,click(),.5)
# results pops
for i in range(4): add(sfx,6.3+i*.13,pop(76),.35)
add(sfx,ws(2,7),pop(88),.4); add(sfx,ws(2,9)+.05,zap(.15),.35)
# chat notifs
ARR=[9.6+3.75*np.sqrt(k/25) for k in range(26)]
for k,a in enumerate(ARR): add(sfx,a,pop(86 if k%2 else 83),.32,pan=(-.3 if k%2 else .3))
# tiles
for i in range(32): add(sfx,13.65+i*.042+.7,click(),.35)
add(sfx,15.9,ding(),.6)
# callouts + whatsapp
for k in range(3): add(sfx,ws(5,k),pop(81),.35)
add(sfx,ws(5,6)+.05,click(),.8); add(sfx,ws(5,6)+.25,ding(),.8)
# cards
for tc in [29.4,ws(8,3)-.1,ws(8,5)-.1]: add(sfx,tc,whoosh(.3,False),.4); add(sfx,tc+.35,pop(91),.4)
# price
add(sfx,ws(9,1)-.05,impact(.5),.5); add(sfx,ws(9,4)-.05,slash(),.8); add(sfx,ws(9,4)+.1,shatter(),.8)
add(sfx,ws(9,6)-.3,riser(.25),.5); add(sfx,ws(9,6)-.05,impact(),1.0)
for k in range(22): add(sfx,ws(9,6)+.05+rs.rand()*.9,coin(),.6,pan=rs.rand()-.5)
# night
for k in (7,8,9,11): add(sfx,ws(6,k)-.1,ding(),.45,pan=(.2 if k%2 else -.2))
add(sfx,25.15,riser(.6),.5)
# CTA
add(sfx,ws(10,0)-.08,impact(.5),.5); add(sfx,ws(10,1)-.08,pop(88),.5)
for k in [ws(10,2)-.1,ws(10,3)+.15,ws(10,4)-.05,ws(10,5)-.05]: add(sfx,k,pop(84),.45)
# duck music under VO
vo=np.frombuffer(wave.open('el/src.wav').readframes(10**9),'<i2').astype(float)/32768; vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
env=np.abs(vo); k=int(.05*SR); env=np.convolve(env,np.ones(k)/k,'same'); env=np.minimum(1,env/0.05)
env=np.convolve(env,np.ones(int(.15*SR))/int(.15*SR),'same')
duck=1-.45*env
mus*=duck[:,None]
# end fade
fe=np.ones(N); fe[-int(1.2*SR):]=np.linspace(1,0,int(1.2*SR)); mus*=fe[:,None]
mus=np.tanh(mus*1.1)*.5
mix=mus*.75+sfx*.55+np.stack([vo,vo],1)*1.0
mix/=np.abs(mix).max()/0.95
w=wave.open('el/mix.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
print('ok')
