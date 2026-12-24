import numpy as np, wave
from scipy.signal import butter,sosfilt,lfilter,fftconvolve
SR=48000;N=SR*60;rs=np.random.RandomState(4);B=.625
mus=np.zeros((N,2));rev=np.zeros((N,2));fx=np.zeros((N,2));frev=np.zeros((N,2));dr=np.zeros((N,2))
def f(x,t,fr,o=2):return sosfilt(butter(o,fr,t,fs=SR,output='sos'),x,axis=0)
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def add(b,t,x,g=1.,pan=0.,r=None,rg=0):
    i=int(round(t*SR))
    if i<0:x=x[-i:];i=0
    if i>=N:return
    if x.ndim==1:x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    n=min(len(x),N-i);b[i:i+n]+=x[:n]*g
    if r is not None:r[i:i+n]+=x[:n]*g*rg
def dom(m,d=1.1,br=.5,v=1):   # домбра: щипок струны
    fr=hz(m);P=SR/fr;n=int(P);L=int(d*SR);ex=np.zeros(L);nz=f(rs.uniform(-1,1,n+8),'low',2500+6500*br,1)[:n];pk=max(1,int(n*.18));nz=nz-np.roll(nz,pk);ex[:n]=nz
    fr_=P-n-.5; a=np.zeros(n+2);g=.9965**(1 if m>60 else .8)
    if fr_<0:n-=1;fr_+=1
    a=np.zeros(n+3);a[0]=1;a[n]=-g*.5*(1-fr_);a[n+1]=-g*.5;a[n+2]=-g*.5*fr_
    y=lfilter([1],a,ex);y+=f(y,'band',[260,520])*.8+f(y,'band',[900,1500])*.35
    y[:240]+=rs.randn(240)*np.linspace(.12,0,240);y*=np.minimum(1,(d-tt(d))/.05)[:L];return y/np.max(np.abs(y))*v
def saw(fr,t):return 2*((fr*t+rs.rand())%1)-1
def pad(ms,d,cut=1400,at=.5):
    t=tt(d);o=[]
    for ch in range(2):
        x=sum(saw(hz(m)*(1+dv),t) for m in ms for dv in(-.005,.0,.0045));o.append(f(x,'low',cut))
    e=np.minimum(1,t/at)*np.minimum(1,(d-t)/.35);return np.stack(o,1)*e[:,None]/len(ms)*.16
def keys(m,d=1.6,v=1):
    t=tt(d);x=sum(a*np.sin(2*np.pi*hz(m)*k*t*(1+.0002*k*k))*np.exp(-t*(2.2+k*1.1)) for k,a in[(1,1),(2,.45),(3,.18),(4,.1)]);return x*np.minimum(1,t/.004)*.3*v*np.minimum(1,(d-t)/.1)
def kick(v=1):t=tt(.42);return np.tanh(np.sin(2*np.pi*np.cumsum(46+150*np.exp(-t*34))/SR)*np.exp(-t*7)*1.9)*.9*v
def clap():
    t=tt(.3);n=f(rs.randn(len(t)),'band',[900,5200]);e=sum(np.exp(-np.maximum(0,t-q)*(70 if q<.02 else 17))*(t>=q) for q in(0,.011,.022));return n*e*.35
def hat(o=0):t=tt(.3 if o else .06);return f(rs.randn(len(t)),'high',7500)*np.exp(-t*(14 if o else 75))*.3
def sub(m,d):t=tt(d);return np.tanh((np.sin(2*np.pi*hz(m)*t)+.3*np.sin(4*np.pi*hz(m)*t))*1.3)*np.minimum(1,t/.008)*np.exp(-t*.9)*np.minimum(1,(d-t)/.04)*.55
def tom(m):t=tt(.7);return np.tanh((np.sin(2*np.pi*np.cumsum(hz(m)*(1+.7*np.exp(-t*22)))/SR)*np.exp(-t*6)+f(rs.randn(len(t)),'band',[120,900])*np.exp(-t*20)*.4)*1.5)*.7
def whoosh(d=.5,hi=6000):
    t=tt(d);n=rs.randn(len(t));p=t/d;o=np.zeros(len(t));S=512;w=np.hanning(S*2)
    for i in range(0,len(t)-2*S,S):
        q=(i+S)/len(t);fc=300+hi*np.sin(np.pi*q*.85)**2;seg=f(n[i:i+2*S]*w,'band',[fc*.55,min(fc*1.6,22000)],1);o[i:i+2*S]+=seg
    return o*np.sin(np.pi*p)**1.5*.8
def boom(v=1):t=tt(2.6);return np.tanh((np.sin(2*np.pi*np.cumsum(33+75*np.exp(-t*7))/SR)*np.exp(-t*1.9)+f(rs.randn(len(t)),'low',1800)*np.exp(-t*7)*.6)*1.6)*.8*v
def riser(d):
    t=tt(d);p=t/d;n=rs.randn(len(t));a=f(n,'band',[500,2500]);b=f(n,'band',[2500,11000]);return ((a*(1-p)+b*p)*.5+.18*np.sin(2*np.pi*np.cumsum(120*2**(2.5*p))/SR))*p**2.3
def popp(fr=700,v=1):t=tt(.13);return np.sin(2*np.pi*np.cumsum(fr*(1+1.6*np.exp(-t*55)))/SR)*np.exp(-t*32)*.5*v
def thud(v=1):t=tt(.22);return (np.sin(2*np.pi*np.cumsum(95+130*np.exp(-t*45))/SR)*np.exp(-t*19)+f(rs.randn(len(t)),'band',[300,1600])*np.exp(-t*45)*.4)*.6*v
def step():t=tt(.12);return f(rs.randn(len(t)),'band',[700,4200])*np.exp(-t*45)*np.minimum(1,t/.008)*.4
def bell(m,d=2.4):t=tt(d);return (np.sin(2*np.pi*hz(m)*t)+.5*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*3)+.25*np.sin(2*np.pi*hz(m)*5.4*t)*np.exp(-t*7))*np.exp(-t*2.2)*.22
def click():t=tt(.025);return f(rs.randn(len(t)),'band',[2000,7000])*np.exp(-t*220)*.6
# гармония по тактам (2.5 c): Dm Bb F C ; мечта: F C Dm Bb ; финал: Bb C Dm Dm
Dm,Bb,F_,C=(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])
H=[Dm,Bb, Dm,C, Dm,Bb,F_, Dm,Bb,C, F_,C, Dm,Bb,F_,C, F_,C,Dm,Bb, Bb,C,Dm,Dm]
# мотив домбры (восьмые): степени Dm-пентатоники, бас D открытой струной
R1=[62,69,65,67, 69,67,65,60];R2=[62,69,72,69, 74,72,69,67];R3=[65,69,72,69, 77,74,72,69];R4=[64,67,72,67, 76,72,67,64];RB=[62,65,70,65, 74,70,65,62]
rf=lambda c:{38:R2,34:RB,41:R3,36:R4}[c[0]]
for b in range(24):
    t=b*2.5;rt,ch=H[b];r=rf(H[b])
    full=b in(0,1,4,5,6,12,13,14,15,10,11);soft=b in(2,3);tens=b in(7,8,9);dream=16<=b<=19;fin=b>=20
    # пэды
    add(mus,t,pad([m-(0 if dream else 0) for m in ch]+[rt+12],2.75,{True:2600}.get(dream or b in(21,22),1200 if not tens else 800)),1.25 if dream or fin else .8,r=rev,rg=.35)
    if full:
        for i in range(8):
            v=[1,.55,.8,.6,.95,.55,.8,.65][i];add(mus,t+i*B/2+rs.uniform(-.004,.004),dom(r[i],1.0,.6),.34*v,-.18,rev,.16);
            if i in(0,3,6):add(mus,t+i*B/2+.012,dom(rt+12+(12 if rt<36 else 0),1.2,.4),.24,.1,rev,.1)
        for i in(3,7):add(mus,t+i*B/2+B/4,dom(r[(i+1)%8],.5,.8),.17,-.18,rev,.1)
        for k in(0,1.5,2.5 if b%2 else 2):add(dr,t+k*B,kick(),.85)
        for k in(1,3):add(dr,t+k*B,clap(),.8,.05,rev,.12)
        for i in range(16):
            if b>=12 or i%2==0:add(dr,t+i*B/4,hat(),(.5 if i%4 else .32)*(1 if i%2==0 else .5),.3*(-1)**i)
        add(dr,t+3.5*B,hat(1),.35,.25)
        for k,l in((0,1.4),(1.5,.9),(2.5,1.4)):add(mus,t+k*B,sub(rt,l*B),.8)
    if soft:
        for i in(0,3,6):add(mus,t+i*B/2,dom(r[i],1.6,.35),.36,-.1,rev,.3)
        add(mus,t,sub(rt,2.3),.45)
    if tens:
        for i in range(8 if b<9 else 16):
            st=B/2 if b<9 else B/4;add(mus,t+i*st,dom(r[i%8]-(12 if i%2 else 0),.45,.35),.2+.012*i,-.15,rev,.12)
        for k in range(4):add(dr,t+k*B,kick(),.35+.08*(b-7));add(mus,t+k*B,sub(rt,B*.8),.42)
    if dream:
        for i in range(8):add(mus,t+i*B/2,keys([ch[0],ch[1],ch[2],ch[1]+12][i%4]+12,1.8),.42*(1 if i%4==0 else .7),.25*np.sin(i),rev,.45)
        add(mus,t,sub(rt,2.4),.45)
        if b>=17:
            for i,m in enumerate({17:[72,76,79],18:[81,77,74],19:[77,74,70]}[b]):add(mus,t+i*B*1.25,dom(m,2.0,.45),.3,-.2,rev,.4)
        for i in range(8):add(dr,t+i*B/2,hat(),.1,.3)
    if b in(20,21):
        for i in range(8):add(mus,t+i*B/2,dom(r[i],1.1,.5),.2+.03*i*(b-19)/2,-.15,rev,.25)
        for i in range(4 if b==20 else 8):add(dr,t+i*(B if b==20 else B/2),tom(38 if i%2==0 else 45),.3+.05*i,(-.3 if i%2 else .3),rev,.2)
        add(mus,t,sub(rt,2.4),.55)
# такт 23 начинается в 55: пауза и удар 56.25
add(mus,56.25,pad([50,57,62,65,69,74],3.7,3800,.02),2.0,r=rev,rg=.5);add(mus,56.25,sub(38,3.2),1.0);add(dr,56.25,kick(),1.1)
for i,m in enumerate([62,69,74,77,81,86]):add(mus,56.25+i*.055,dom(m,2.8,.6),.4,-.2+.08*i,rev,.4)
for i,m in enumerate([81,77,74]):add(mus,57.5+i*B,dom(m,2.0,.5),.26,-.1,rev,.5)
mus[int(55.75*SR):int(56.2*SR)]*=np.linspace(1,.12,int(56.2*SR)-int(55.75*SR))[:,None]
def thin(a,z,g):
    i,j=int(a*SR),int(z*SR);e=np.ones(j-i);k=int(.03*SR);e[:]=g;e[:k]=np.linspace(1,g,k);
    for q in(mus,dr):q[i:j]*=e[:,None]
thin(24.55,24.98,.05)   # тишина перед «БЕРУ»
# ---- эффекты
W=lambda t,g=.5,d=.5,p=0,hi=6000:add(fx,t-d*.55,whoosh(d,hi),g,p,frev,.15)
add(fx,0,boom(),.6,0,frev,.2);W(.3,.45,.8);W(2.6,.25)
for i in range(16):
    q=(np.pi*i+np.pi/2)/5.4
    if q<5:add(fx,q,step(),.22,.15*(-1)**i)
add(fx,5,boom(.6),.35);W(5,.5)
for t0 in(5.1,6.3):add(fx,t0,popp(620),.45,0,frev,.2);add(fx,t0+.06,bell(84,.6),.18,0,frev,.3)
for t0 in(6.04,7.32):add(fx,t0,f(rs.randn(int(.5*SR)),'band',[600,6000])*np.exp(-tt(.5)*11),.28,0,frev,.3);add(fx,t0,popp(300),.4)
add(fx,7.62,bell(86),.45,0,frev,.5);add(fx,7.62,bell(93),.3,0,frev,.5);W(7.7,.4)
add(fx,9.0,riser(1.0),.35);add(fx,10,boom(.8),.6,0,frev,.2);W(10,.6)
for i in range(1,4):W(10+i*1.875+.12,.75,.55,(-1)**i*.3);add(fx,10+i*1.875+.3,thud(),.5)
for i in range(4):add(fx,10.62+i*1.875,click(),1.0,.1,frev,.2);add(fx,10.68+i*1.875,click(),.6,.1)
for i in range(6):add(fx,15.75+i*.3125,thud(1.1),.4,.2)
W(17.5,.6);add(fx,17.5,boom(.5),.4)
for i in range(26):add(fx,17.75+i*.125,popp(760+(i*137)%520),.26,((i*7)%9-4)/6,frev,.2)
for i in range(22):add(fx,17.8+i*.11,click(),.3,.1)
for i in range(16):add(fx,17.5+3.35+i*.2+.42,thud(1.2),.55,((i*5)%7-3)/6,frev,.15);add(fx,17.5+3.35+i*.2+.42,popp(210),.35)
for i in range(18):add(fx,22.9+i*.095,click(),.32)
add(fx,24.75,riser(1.5),.55);
for i,m in enumerate([74,81]):add(fx,25.0+i*.12,bell(m+12,1.6),.55,0,frev,.5)
add(fx,26.25,boom(),1.0,0,frev,.35);W(26.4,.8,.7)
for i in range(6):add(fx,26.3+i*.05,bell(74+[0,4,7,12,16,19][i],1.8),.24,(i-2.5)/4,frev,.5)
for i in range(1,6):add(fx,26.25+i*.625,thud(),.4)
add(fx,29.0,riser(1.0),.4);add(fx,30,boom(),.8,0,frev,.2);W(30,.6)
for i in range(10):
    q=30.3+i*.78;s=1 if i%2 else -1;W(q-.05,.55,.45,s*.6);add(fx,q+.1,thud(1.3),.6,s*.5,frev,.2);add(fx,q+.12,popp(520+i*45),.22,s*.4)
for i in range(22):
    q=30+(np.pi*i+np.pi/2)/7.6
    if q<39.7:add(fx,q,step(),.16,.15*(-1)**i)
add(fx,39,riser(1.0),.35);add(fx,40,bell(89,3),.5,0,frev,.7);add(fx,40.06,bell(84,3),.4,.2,frev,.7)
for i in range(6):add(fx,41.0+i*.07,bell(96+[0,3,7][i%3],.5),.14,.2,frev,.5)
for i in range(4):add(fx,42.05+i*.06,bell(98+i,.35),.2,-.2,frev,.4)
add(fx,42.2,popp(900),.35);W(45,.35,.6);add(fx,45,bell(86,2.5),.4,0,frev,.6)
for i in range(8):add(fx,45.9+i*.42,popp(980+60*(i%4)),.16,.3*np.sin(i*2),frev,.4)
wd=f(rs.randn(int(10*SR)),'band',[250,900])*(.5+.5*np.sin(2*np.pi*.23*tt(10)))*np.minimum(1,tt(10)/1)*np.minimum(1,(10-tt(10))/1.5);add(fx,50,wd,.14)
W(50,.5,.8);add(fx,51.0,riser(1.6),.25);add(fx,52.4,boom(.7),.6,0,frev,.4)
for i in range(4):add(fx,52.6+i*.952,whoosh(.6,2200),.4,.3*(-1)**i,frev,.3)
cr=rs.randn(int(4.6*SR))*(rs.rand(int(4.6*SR))>.9993)*3;add(fx,51.2,f(cr,'band',[1200,7000]),.5,0,frev,.2)
add(fx,55.0,riser(1.22),.75);add(fx,56.25,boom(1.1),1.15,0,frev,.45);W(56.3,.8,.7)
for i,m in enumerate([86,93,98]):add(fx,56.3+i*.05,bell(m,3),.35,(i-1)*.3,frev,.7)
# ---- реверб + сведение
ir=rs.randn(int(2.2*SR),2)*np.exp(-np.arange(int(2.2*SR))/SR*3.0)[:,None];ir=f(f(ir,'high',300),'low',6500);ir/=np.sqrt((ir**2).sum(0))
cv=lambda x:np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
k=np.zeros(N)
for b in range(24):
    if b in(0,1,4,5,6,10,11,12,13,14,15):
        for q in(0,1.5,2.5 if b%2 else 2):
            i=int((b*2.5+q*B)*SR);L=int(.22*SR);k[i:i+L]=np.maximum(k[i:i+L],np.linspace(1,0,L)[:len(k[i:i+L])])
m=f(mus,'high',30)*(1-.38*k)[:,None]+dr*.75+cv(rev)*.55
e=np.abs(f(fx.sum(1),'low',12,1));e=np.clip(e/.35,0,1)
mix=m*.62*(1-.18*e)[:,None]+fx*.62+cv(frev)*.42
mix=f(mix,'high',28);mix=mix/np.percentile(np.abs(mix),99.9)*.8;mix=np.tanh(mix*1.15)
fo=np.ones(N);L=int(.75*SR);fo[-L:]=np.cos(np.linspace(0,np.pi/2,L));mix*=fo[:,None]
w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix,-1,1)*32000).astype('<i2').tobytes());w.close()
for b in range(24):
    s=mix[int(b*2.5*SR):int((b+1)*2.5*SR)];print(b,round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1),end=' | ')
# проверка строя домбры
for q in(62,69,74):
    x=dom(q,1.0);x=x[4000:36000]*np.hanning(32000);S=np.abs(np.fft.rfft(x,2**19));fr=np.fft.rfftfreq(2**19,1/SR);z=(fr>hz(q)*.94)&(fr<hz(q)*1.06);print(q,round(1200*np.log2(fr[z][S[z].argmax()]/hz(q)),1),'cents')
