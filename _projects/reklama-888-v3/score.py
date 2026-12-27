from smp import *
S=float(os.environ.get('SPD','1'));END=66.4/S;N=int(SR*END);rs=np.random.RandomState(7)
BUS={k:np.zeros((N,2),'f4') for k in('str','brs','drm','low','bel','sfx','wet')}
def add(b,t,x,g=1.,pan=0.,al=0.):
    """al = seconds inside x that must land exactly on t"""
    x=np.asarray(x,'f4')
    if x.ndim==1:x=np.stack([x*math.cos((pan+1)*math.pi/4)*1.414,x*math.sin((pan+1)*math.pi/4)*1.414],1)
    elif pan:x=x*np.array([min(1,1-pan),min(1,1+pan)],'f4')
    i=int(round((t-al)/S*SR));j=max(0,-i);i=max(i,0);n=min(len(x)-j,N-i)
    if n>0:BUS[b][i:i+n]+=x[j:j+n]*g
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def flt(x,ty,f,o=2):return sosfilt(butter(o,f,ty,fs=SR,output='sos'),x,axis=0).astype('f4')
nz=lambda d,st=True:rs.randn(int(d*SR),2).astype('f4') if st else rs.randn(int(d*SR)).astype('f4')
def sweepf(x,f0,f1,q=.7,curve=1.,ty='band'):
    """filter that glides: done in short overlapping blocks"""
    n=len(x);B=1024;w=np.hanning(2*B)[:,None] if x.ndim==2 else np.hanning(2*B);o=np.zeros((n+4*B,)+x.shape[1:],'f4');fr=np.fft.rfftfreq(4*B,1/SR)
    for i in range(0,n,B):
        s=x[i:i+2*B];k=(i/n)**curve;f=f0*(f1/f0)**k;s=s*w[:len(s)];X=np.fft.rfft(s,4*B,axis=0);r=np.log2(np.maximum(fr,1)/f)
        H=np.exp(-(r/q)**2) if ty=='band' else 1/(1+np.exp((r)*6)) if ty=='low' else 1/(1+np.exp(-r*6));y=np.fft.irfft(X*(H[:,None] if x.ndim==2 else H),axis=0)[:4*B];m=min(len(y),len(o)-i);o[i:i+m]+=y[:m]
    return o[:n]
# ---------------------------------------------------------------- designed sounds
def boom(d=2.2,f0=95,f1=32,k=9,dr=1.6):t=tt(d);f=f1+(f0-f1)*np.exp(-t*k);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.1/d*1.6);x[:200]*=np.linspace(0,1,200);n=flt(rs.randn(len(t)),'low',900)*np.exp(-t*16)*.5;return np.tanh((x+n)*dr)*.9
def hitb(g=1.):# big hybrid impact
    a=boom(2.6,120,30,8,2.);n=nz(1.6);n=flt(n,'low',3800)*np.exp(-tt(1.6)*5.5)[:,None]*.35;x=np.stack([a,a],1);x[:len(n)]+=n;return x*g
def whoosh(d=.6,f0=300,f1=4200,pk=.75,q=.9,g=1.):
    d=d/S
    x=sweepf(nz(d),f0,f1,q);u=np.linspace(0,1,len(x));e=np.where(u<pk,(u/pk)**2.2,((1-u)/(1-pk))**1.4);return x*e[:,None]*g*1.6
def riser(d,f0=200,f1=7000,g=1.,tone=None):
    d=d/S
    x=sweepf(nz(d),f0,f1,.8,1.3);u=np.linspace(0,1,len(x));x=x*(u**2.4)[:,None]*1.3
    if tone:t=tt(d);f=hz(tone)*2**(u*1.0);p=2*np.pi*np.cumsum(f)/SR;s=(np.sin(p)+.5*np.sin(2.01*p)+.3*np.sin(3.02*p))*u**2*.22;x=x+s[:,None]
    x[-300:]*=np.linspace(1,0,300)[:,None];return x*g
def ping(f,d=1.4,dec=4.,par=((1,1),(2.76,.45),(5.4,.22),(8.9,.10)),g=.3):t=tt(d);x=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*dec*(1+.55*i)) for i,(r,a) in enumerate(par));x[:60]*=np.linspace(0,1,60);return x*g
def click(f=2600,d=.03,g=.5):t=tt(d);x=(np.sin(2*np.pi*f*t)*.6+rs.randn(len(t))*.6)*np.exp(-t*220);return flt(x,'high',700)*g
def key():t=tt(.06);x=rs.randn(len(t))*np.exp(-t*150)+.6*np.sin(2*np.pi*rs.uniform(1500,2300)*t)*np.exp(-t*170)+.5*np.sin(2*np.pi*210*t)*np.exp(-t*90);return flt(x,'band',[180,7000])*.55
def thud(f=70,d=.35,n=.4):t=tt(d);x=np.sin(2*np.pi*np.cumsum(f*(1+.8*np.exp(-t*40)))/SR)*np.exp(-t*13)+flt(rs.randn(len(t)),'low',1400)*np.exp(-t*45)*n;return np.tanh(x*1.5)*.8
def clank(f=180,d=1.2,g=.7):
    t=tt(d);x=sum(a*np.sin(2*np.pi*f*r*t+i)*np.exp(-t*(3+i*1.6)) for i,(r,a) in enumerate(((1,1),(1.51,.8),(2.32,.7),(3.17,.6),(4.63,.5),(6.71,.35),(9.2,.25))));n=flt(rs.randn(len(t)),'high',1500)*np.exp(-t*60);return np.tanh((x*.5+n*.9))*g
def buzz(d=.12,f=100,g=.4):t=tt(d);x=np.sign(np.sin(2*np.pi*f*t))*.5+rs.randn(len(t))*.5;return flt(x,'band',[900,6500])*np.exp(-t*6)*g
def glass(n=240,span=1.1,g=.5,lo=2200,hi=9500,rev=False,slow=1.):
    L=int((span+1.2)*SR);o=np.zeros((L,2),'f4')
    for i in range(n):
        t0=span*rs.rand()**2.6;f=np.exp(rs.uniform(math.log(lo),math.log(hi)))*slow;d=rs.uniform(.05,.42)/slow;t=tt(min(d*3,1.1));x=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*rs.uniform(1.4,2.9)*t))*np.exp(-t/d*4.5);x[:20]*=np.linspace(0,1,20);p=rs.uniform(-1,1);a=rs.uniform(.15,1)**2*(1-.5*t0/span);k=int(t0*SR);m=min(len(x),L-k);o[k:k+m,0]+=x[:m]*a*(1-max(p,0));o[k:k+m,1]+=x[:m]*a*(1+min(p,0))
    c=nz(.22);c=flt(c,'high',2600)*np.exp(-tt(.22)*26)[:,None]*2.2;o[:len(c)]+=c;o*=g/np.abs(o).max();return o[::-1].copy() if rev else o
def powerdown(d=1.1,f0=220,f1=28,g=.5):d=d/S;t=tt(d);u=t/d;f=f0*(f1/f0)**(u**.7);p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(p*k)/k for k in range(1,9))*(1-u)**1.2;return flt(x,'low',2400)*g
def powerup(d=.5,f0=40,f1=420,g=.4):d=d/S;t=tt(d);u=t/d;f=f0*(f1/f0)**(u**1.6);p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(p*k)/k for k in range(1,7))*u**1.5;return flt(x,'low',3000)*g
def hum(d,f=55,g=.12):d=d/S;t=tt(d);x=sum(a*np.sin(2*np.pi*f*k*t+k) for k,a in((1,1),(2,.7),(3,.35),(5,.2),(7,.12)))*(1+.25*np.sin(2*np.pi*.7*t));e=np.minimum(1,t/.08)*np.minimum(1,(d-t)/.15);return x*e*g
def swish(d=.35,f=1200,g=.5,pan=(-1,1)):d=d/S;x=sweepf(nz(d,False),f*1.6,f*.45,.8);u=np.linspace(0,1,len(x));e=np.sin(np.pi*u)**2.2;p=pan[0]+(pan[1]-pan[0])*u;return np.stack([x*e*np.cos((p+1)*np.pi/4),x*e*np.sin((p+1)*np.pi/4)],1)*g*2.4
def kick(g=1.):t=tt(.42);f=44+130*np.exp(-t*34);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7.5);x[:90]+=rs.randn(90)*np.linspace(.5,0,90);return np.tanh(x*2.)*.85*g
def clap(g=1.):
    t=tt(.24);x=np.zeros(len(t))
    for o in(0,.011,.021):i=int(o*SR);x[i:]+=rs.randn(len(t)-i)*np.exp(-t[:len(t)-i]*(90 if o<.02 else 17))
    return flt(x,'band',[750,6800])*.55*g
def hat(g=1.,d=.05):t=tt(d);return flt(rs.randn(len(t))*np.exp(-t*(4.5/d)),'high',7500)*.30*g
def sub(m,d,g=1.):d=d/S;t=tt(d);x=np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t)+.12*np.sin(6*np.pi*hz(m)*t);e=np.minimum(1,t/.006)*np.minimum(1,np.maximum(d-t,0)/.04)*np.exp(-t*1.4);return np.tanh(x*e*1.3)*.55*g
def drone(m,d,g=.3,cut=500):
    d=d/S;t=tt(d);x=np.zeros((len(t),2))
    for dv,p in((-.006,-.8),(-.002,-.2),(.003,.3),(.007,.8)):s=2*((hz(m)*(1+dv)*t+rs.rand())%1)-1;x+=np.stack([s*(1-p)/2,s*(1+p)/2],1)
    x=flt(x,'low',cut);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.3);return x*e[:,None]*g
# ---------------------------------------------------------------- orchestra
vln=Inst('Strings/Violin Section/Spic');vla=Inst('Strings/Viola Section/spic');vc=Inst('Strings/Cello Section/spic');cb=Inst('Strings/Solo Contrabass/Spic');vcS=Inst('Strings/Cello Section/susvib');vnS=Inst('Strings/Violin Section/susVib');cbS=Inst('Strings/Solo Contrabass/SusVib');vnT=Inst('Strings/Violin Section/Trem');vcT=Inst('Strings/Cello Section/trem');hnS=Inst('Brass/F Horn/sus');hn=Inst('Brass/F Horn/stac');tb=Inst('Brass/Tenor Trombone/stac');tp=Inst('Brass/Trumpet/stac');tu=Inst('Brass/Tuba/stac');hp=Inst('Strings/Harp',oct=1);pz=Inst('Strings/Violin Section/Pizz');vcp=Inst('Strings/Cello Section/pizzT');gl=Inst('Percussion/Glock')
TI=[rd(p) for p in sorted(glob.glob(R+'Percussion/Timpani/Timpani*_Hit_v[34]_rr1_Sum.wav'))];TR=rd(R+'Percussion/Timpani/Rolls/Timpani3_Roll_v5_rr1_Sum.wav')
GM=[rd(p) for p in sorted(glob.glob(R+'VSCO 1 Percussion/drums/other/ethnic/giant/mallet/*ff*.wav'))];GS=[rd(p) for p in sorted(glob.glob(R+'VSCO 1 Percussion/drums/other/ethnic/giant/sticks/*_[fm]*f*.wav'))]
BD=[rd(p) for p in sorted(glob.glob(R+'Percussion/BDrumNewhit_v[67]_*.wav'))];CR=[rd(R+'VSCO 1 Percussion/varMetal/Cymbals/clash/crash_hit_'+k+'.wav') for k in('fff_loose','ff_loose','ff_tight')]
SW=rd([p for p in sorted(glob.glob(R+'VSCO 1 Percussion/varMetal/Cymbals/susp/*roll*cresc*.wav'))][0]);SN=[rd(p) for p in sorted(glob.glob(R+'Percussion/Snare2-HitSN_v[79]_*.wav'))];AN=[rd(p) for p in sorted(glob.glob(R+'Percussion/Anvil*.wav'))];BT=[rd(p) for p in sorted(glob.glob(R+'Percussion/BellTree*.wav'))]
def fade(x,d):n=int(d*SR);x=x[:n].copy();m=int(min(n*.6,SR*.5));m=min(m,len(x));x[-m:]*=np.linspace(1,0,m)[:,None]**1.5;return x
def revc(d,g=.5,pk=True):d=d/S;x=CR[0][:int(d*SR)][::-1].copy();x[:int(.3*len(x))]*=np.linspace(0,1,int(.3*len(x)))[:,None];return x*g
def chord(inst,ns,t,d,v=.8,g=.3,b='str',rel=.25,sp=.6,att=0.):
    d=d/S;att=att/S
    for i,n in enumerate(ns):
        x=inst.note(n,d,v,rel)
        if att:k=min(int(att*SR),len(x));x[:k]*=(np.linspace(0,1,k)**1.5)[:,None]
        add(b,t,x,g,pan=sp*(i/(max(len(ns)-1,1))-.5))
def stab(t,ns,g=1.,big=True):
    """brass and low strings together"""
    lo=min(ns)
    for n in ns:
        add('brs',t,tb.note(n,.28,.95,.18),.34*g,-.2);add('brs',t,hn.note(n+12,.26,.95,.2),.22*g,.25)
    add('brs',t,tu.note(lo-12 if lo>45 else lo,.30,.95,.2),.42*g);add('str',t,cb.note(max(lo-12,28),.25,.95),.40*g);add('str',t,vc.note(lo,.25,.95),.34*g)
    if big:add('drm',t,BD[int(t*7)%len(BD)],.55*g);add('drm',t,GM[int(t*5)%len(GM)],.40*g)
def grid(t0,t1,n):return np.linspace(t0,t1,n+1)[:-1]
