from sA import *
NB=Night();NB.mk=(1.,.10,.22,.8)
MANH=People('hi',2);MANF=People('hf',2);CRW=[People('lo',40),People('lf',40),People('lm',40)]
PPL_K=('lo','lf','lm')
def city(seed=3,n=46,r0=9.5,r1=74,front=True):
    """monoliths scattered so that none hides the main one from the front"""
    g=np.random.default_rng(seed);P=[];tr=0
    names=[k for k in SITES if k not in('zoloto_0','magazin_0','dverium_0','spina_0','instrument_0','chasy_0','ayala_0','shuby_0')]
    while len(P)<n and tr<9000:
        tr+=1;a=g.uniform(-np.pi,np.pi);r=r0+(r1-r0)*g.random()**.8;x,z=math.sin(a)*r*.86,math.cos(a)*r
        if z>0 and abs(x)<5.5+z*.10:continue
        if z<0 and abs(x)<5.2 and z>-16:continue
        if z>16 and abs(x+z*.12)<17:continue
        if any(math.hypot(x-q[0],z-q[1])<8.6 for q in P):continue
        P.append((x,z))
    A=[]
    for i,(x,z) in enumerate(P):
        h=g.uniform(6.2,13.5)*(1+.012*max(-z,0));A.append(slab(x,z,h*.5556,h,-x*.012+g.uniform(-.10,.10),LAY[names[(i*7+3)%len(names)]],1.,seed=i*.37,gain=1.5))
    return np.array(A,'f4')
CITY=city();ME=np.array(slab(0,0,SLW,SLH,0,-1,0.,label=1,seed=.31),'f4')
def crowd(t,L):
    """L: list of (kind, x, z, yaw, phase, scale, clip)"""
    for k,p in enumerate(CRW):p.set([q[1:] for q in L if q[0]==k])
def dcrowd():
    for p in CRW:p.draw()
def paths(seed,n,t,sp=1.35,box_=(-30,30,-34,20),avoid=6.):
    g=np.random.default_rng(seed);o=[]
    for i in range(n):
        x,z=g.uniform(box_[0],box_[1]),g.uniform(box_[2],box_[3]);yw=g.uniform(-np.pi,np.pi);v=sp*g.uniform(.8,1.15);x+=math.sin(yw)*v*t;z+=math.cos(yw)*v*t
        if abs(x)<avoid*.5 and 0<z<avoid*2:continue
        o.append((i%3,x,z,yw,g.random()+t*v/1.45/.95,g.uniform(.95,1.05),'walk'))
    return o
def words(line,t,starts,times,y,x=540,rise=1.25,dur=.30,st=.012,a=1.,align=.5,clip=True,col=(1,1,1),cols=None):
    """letters rise word by word exactly when the voice says them"""
    def pr(i,n):
        q=max(j for j in range(len(starts)) if line.c[i]>=starts[j]);t0=times[q]+(line.c[i]-starts[q])*st;d=dict(dy=(1-expo((t-t0)/dur))*line.cap*rise,a=1. if t>t0 else 0.)
        if cols:d['col']=cols[q]
        return d
    glyphs(line,x,y,col,a=a,align=align,clip=(y-line.cap*1.32,y+line.cap*.24) if clip else None,per=pr)
def aim(S,O,Q,rad_,I,col,rim=.55):
    O=np.array(O,'f8');Q=np.array(Q,'f8');d=np.linalg.norm(Q-O);S.spO=O;S.spD=norm(Q-O);S.spa=rad_/d;S.spi=I;S.spc=col;S.sprim=rim;up=(0,1,0) if abs(S.spD[1])<.95 else (0,0,1);S.SM=persp(2*math.atan(S.spa*1.15),1,max(d-26,2.),d+14)@look(O,Q,up=up);return (O,Q,S.spa)
# ------------------------------------------------ 6.0-8.4  "Знаете, что самое обидное?"
Q1=Line(HEAD,'ЗНАЕТЕ, ЧТО',width=560,sy=1.36);Q2=Line(HEAD,'САМОЕ ОБИДНОЕ?',width=920,sy=1.5)
def sc_B1(S):
    t=S.t;u=sm5(t,6.02,8.9);k=eio(seg(t,6.05,8.75),2.2);d=mix(25.05,74.,k);h=mix(2.2,17.5,k);an=mix(.10,-.34,k);c=Cam((math.sin(an)*d,h,math.cos(an)*d),(0,mix(4.5,8.6,k),0),mix(35,37,k))
    A=CITY.copy();r=np.hypot(A[:,0],A[:,2]);g=np.random.default_rng(8).random(len(A));t0=6.42+g*1.05+r*.006
    A[:,9]=[flick(t,x)*(1+1.2*math.exp(-max(t-x,0)/.12)) if t>x else 0. for x in t0]
    al=np.vstack([ME[None],A]);SL.set(al,c.eye);SL.labE=(.8,.9,1.,.0);SL.lab=(.62,.62,0.,1.)
    S.L=lights_from(al,(0,2,10));S.amb=(.0025,.0035,.006);S.nS=2
    if S.k==0:crowd(t,paths(4,34,t,box_=(-34,34,-30,34)))
    def things(p):
        SL.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(.5,.6,.8),.5))
    NB.render(S,c,things)
    L=Look(glow=.0008,fog=(.0060,26.,.022,1.5),fogc=(.0036,.0056,.0110),bloom=.24,N=6,exp=1.25,sat=1.12,con=1.10)
    def ov(S):
        t=S.t;scrim(150,430,930,700,.40*sm(t,6.3,6.7)*(1-sm(t,8.28,8.42)),220.)
        words(Q1,t,[0,8],[6.31,6.79],430,a=1-sm(t,8.32,8.42));words(Q2,t,[0,6],[6.99,7.39],430+Q2.cap+58,a=1-sm(t,8.32,8.42))
    return c,L,ov
# ------------------------------------------------ 8.4-10.6  "Клиент уже хотел купить у вас."
K1=Line(HEAD,'КЛИЕНТ УЖЕ',width=600,sy=1.36);K2=Line(HEAD,'ХОТЕЛ КУПИТЬ',width=820,sy=1.46);K3=Line(HEAD,'У ВАС',width=440,sy=1.46)
def near(S,t,pz,extra=()):
    N_=[(-9.6,-4.5,10.5,'raihotel_0'),(9.4,-3.4,9.,'tri-a_0'),(-17,-15,13,'teplo_1'),(17,-14,12.5,'sapfir_0'),(7.4,-25,14.5,'karaoke_0'),(-8,-29,15.5,'tur_0'),(27,-25,15,'chasy_0'),(-28,-27,16,'viza_0'),(-22,3,9.,'parfum_0'),(22,4,9.5,'otel_0')]
    return np.array([ME]+[slab(x,z,h*.5556,h,-x*.017,LAY[n],1.,seed=i*.41,gain=1.45) for i,(x,z,h,n) in enumerate(N_)],'f4')
NEAR=near(None,0,0)
def sc_B2(S):
    t=S.t;a=t-8.42;pz=13.4-1.42*a;c=Cam((-1.7+.28*a,1.22+.03*a,pz+7.9-.25*a),(.05,3.25+.10*a,0),39,roll=-.008+.008*a);SL.set(NEAR,c.eye)
    gl_on=.0
    SL.labE=(.80,.90,1.,gl_on);SL.lab=(.62,.62,0.,0.)
    S.L=lights_from(NEAR,(0,2,8));S.amb=(.003,.004,.007);S.nS=3
    if S.k==0:MANH.set([(-.36+.05*a,pz,math.pi+.03,a*1.42/1.50+.12,1.,'walk')]);crowd(t,[(0,-6.8,-9+1.2*a,.2,a*.9,1.,'walk'),(1,8.6,-12-1.2*a,3.0,.4+a*.9,1.,'walk'),(2,5.6,-15,1.3,.3+a,1.,'idle'),(1,-9.,-12,-.2,.5,1.,'idle')])
    def things(p):
        SL.draw();MANH.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(.75,.72,.70),.5))
    NB.render(S,c,things)
    L=Look(glow=.0011,fog=(.0060,18.,.022,1.1),fogc=(.0040,.0060,.0110),bloom=.26,N=6,exp=1.25,sat=1.10,con=1.10)
    def ov(S):
        t=S.t;y=400;words(K1,t,[0,7],[8.42,8.90],y);words(K2,t,[0,6],[9.14,9.46],y+K2.cap+54)
        if t>9.80:
            k=expo((t-9.82)/.22);glyphs(K3,540,y+K2.cap+54+K3.cap+58,(1,1,1),sm(t,9.80,9.84),s=1+.7*(1-k)+.012*(t-9.82),align=.5)
    return c,L,ov
# ------------------------------------------------ 10.55-13.62  "Зашёл в Google, вас не нашёл..."
G1=Line(HEAD,'ЗАШЁЛ В GOOGLE',width=780,sy=1.36);G2=Line(HEAD,'ВАС',width=560,sy=1.45);G3=Line(HEAD,'НЕ НАШЁЛ',width=900,sy=1.45);QT=Line(SUB,'где заказать в Алматы',size=46)
def lens_icon():
    su=skia.Surface(128,128);c=su.getCanvas();c.clear(0);p=skia.Paint(Color=0xffffffff,AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=11,StrokeCap=skia.Paint.kRound_Cap);c.drawCircle(54,54,33,p);c.drawLine(79,79,106,106,p);return tex2(su.makeImageSnapshot().toarray()[:,:,[2,1,0,3]].copy())
ICO=lens_icon()
def pill(t,t0,y,q=QT,a=1.,cps=19.,hot=0.,w=800,shake=0.,fin=None):
    if t<t0 or a<=0:return
    k=back(seg(t,t0,t0+.30),1.3);x=540+shake;ww=mix(150,w,k);panel(x,y,ww,112,56,(.055,.062,.078,.86),(.030,.034,.044,.90),(1,1,1,.30+.35*hot),2.2,60.,a*sm(t,t0,t0+.06),glow=(.75,.85,1.,.10+.25*hot))
    if k>.6:
        b=sm(k,.6,.95)*a;panel(x-ww/2+62,y,46,46,2,(0,0,0,0),None,(0,0,0,0),0,0,b,tex=ICO,trect=(0,0,23,23))
        n=int(cl((t-t0-.10)*cps,0,len(q.text)));glyphs(q,x-ww/2+104,y+16,(1,1,1),a=b,per=lambda i,m:dict(a=1. if q.c[i]<n else 0.))
        ct=[b_[2] for b_,cc in zip(q.b,q.c) if cc<n];cx=(max(ct) if ct else 0)+8
        if (t*2.2)%1<.6 or n<len(q.text):panel(x-ww/2+106+cx,y,3.4,50,1.5,(.5,.75,1.,1.),None,(0,0,0,0),0,0,b)
B3=[(-13.2,4.6,9.2,'instrument_0'),(-6.6,-8.8,10.4,'parfum_0'),(8.6,-6.2,9.6,'raihotel_0'),(13.6,5.2,9.,'viza_0'),(1.6,-18,11,'prokat_0'),(-16.,-13,11,'spa_0'),(18.5,-14,11.5,'tur_0'),(-20.5,-1.,9.,'maestro_0'),(21,-3.5,9.,'spina_0'),(-11,16.5,8.6,'ayala_0'),(11.8,16,8.4,'mabdulkz_0'),(-8.,-28,12,'teplo_0'),(10,-28,12,'shuby_0')]
NB3=np.array([ME]+[slab(x,z,h*.5556,h,-x*.010,LAY[n],1.,seed=i*.41,gain=1.4) for i,(x,z,h,n) in enumerate(B3)],'f4')
SPT=[(10.55,-3.5,17.5),(10.95,-7.5,13.),(11.35,-9.8,7.2),(11.70,-4.6,3.6),(11.98,.4,3.1),(12.45,6.2,2.2),(12.95,9.8,-1.2),(13.35,7.6,-2.0),(13.7,8.0,-1.6)]
def path(t,P):
    if t<=P[0][0]:return np.array(P[0][1:])
    for i in range(len(P)-1):
        if t<=P[i+1][0]:
            p0=np.array(P[max(i-1,0)][1:]);p1=np.array(P[i][1:]);p2=np.array(P[i+1][1:]);p3=np.array(P[min(i+2,len(P)-1)][1:]);u=(t-P[i][0])/(P[i+1][0]-P[i][0]);return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u**3)
    return np.array(P[-1][1:])
WHT=(1.,.95,.86)
def sc_B3(S):
    t=S.t;a=t-10.55;q=path(t,SPT);k=sm(t,10.5,13.7);c=Cam((mix(-3.6,3.4,k),mix(20.,16.5,k),mix(33.,28.5,k)),(mix(-.8,1.6,k),mix(3.0,3.9,k),mix(1.2,-.6,k)),37,roll=mix(.02,-.012,k))
    A=NB3.copy();hist=[];
    for i in range(1,len(A)):
        on=.26
        for j in range(24):
            tt=t-j*.05
            if tt<10.55:break
            p=path(tt,SPT);dd=math.hypot(p[0]-A[i,0],p[1]-(A[i,2]+1.));on=max(on,(1.45*sm(6.4-dd,1.0,3.2))*math.exp(-j*.05/.45))
        A[i,9]=on
    vis=1-sm(t,12.10,12.55);SL.lab=(.62,.62,.04,2.6*vis+.05);SL.labE=(1,1,1,0.);SL.set(A,c.eye);I=2.3*sm(t,10.5,10.75)
    O,Q,sp=aim(S,(q[0]*.7-22.,36.,q[1]+17.),(q[0],.6,q[1]-.6),4.3,I,WHT,.6)
    S.L=lights_from(A,(q[0],2,q[1]+3));S.amb=(.0040,.0055,.0095);S.nS=2
    if S.k==0:MANH.set([(2.1,9.6,math.pi-.25,a*.5,1.,'shake' if t>12.55 else 'idle')]);crowd(t,paths(9,20,t,box_=(-22,22,-18,18),avoid=5))
    def things(p):
        SL.draw();MANH.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(.6,.6,.6),.4))
    NB.render(S,c,things,lambda:(SL.depth(),MANH.depth(),[p.depth() for p in CRW]))
    L=Look(glow=.0014,fog=(.0060,24.,.024,1.4),fogc=(.0050,.0070,.0120),beams=[(O,Q,sp,.0062*I)],bloom=.24,N=6,exp=1.42,sat=1.10,con=1.10)
    def ov(S):
        t=S.t;o1=1-sm(t,11.74,11.82);scrim(120,300,960,560,.42,240.)
        words(G1,t,[0,6,8],[10.62,10.98,11.14],420,a=o1);pill(t,10.80,520,a=1-sm(t,13.50,13.62),hot=sm(t,11.2,11.5)*(1-sm(t,11.8,12.0)),shake=22*math.sin((t-12.28)*62)*math.exp(-(t-12.28)*9) if t>12.28 else 0.)
        if t>11.76:
            f=1-sm(t,13.52,13.62);y=430
            # "ВАС" is there for a moment and dissolves like it never existed
            W3=Line(HEAD,'ВАС НЕ НАШЁЛ',width=930,sy=1.42) if not hasattr(sc_B3,'w') else sc_B3.w;sc_B3.w=W3
            def pr(i,n):
                cidx=W3.c[i];q=0 if cidx<4 else 1 if cidx<7 else 2;t0=[11.78,12.06,12.26][q]+(cidx-[0,4,7][q])*.012;d=dict(dy=(1-expo((t-t0)/.28))*W3.cap*1.25,a=1. if t>t0 else 0.)
                if q==0 and t>12.30:u=sm(t,12.30+cidx*.07,12.85+cidx*.07);d['a']=mix(1.,.10,u);d['lod']=3.2*u;d['dy']-=16*u
                return d
            glyphs(W3,540,y,a=f,align=.5,clip=(y-W3.cap*1.32,y+W3.cap*.24),per=pr)
    return c,L,ov

# ------------------------------------------------ 13.62-15.38  "и заплатил другому."
U1=Line(HEAD,'И ЗАПЛАТИЛ',width=620,sy=1.36);U2=Line(HEAD,'ДРУГОМУ.',width=860,sy=1.55);PAID=Line(SUBB,'Оплачено',size=44)
def tick(col=(20,24,30)):
    su=skia.Surface(128,128);c=su.getCanvas();c.clear(0);p=skia.Paint(Color=skia.Color(*col),AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=15,StrokeCap=skia.Paint.kRound_Cap,StrokeJoin=skia.Paint.kRound_Join);h=skia.Path();h.moveTo(28,68);h.lineTo(54,94);h.lineTo(102,38);c.drawPath(h,p);return tex2(su.makeImageSnapshot().toarray()[:,:,[2,1,0,3]].copy())
TICK=tick()
R4=[(-10.5,-7.5,9.5,'parfum_0'),(11.,-9,10.5,'viza_0'),(-7.2,-22,13,'prokat_0'),(8.4,-24,13.5,'tri-a_0'),(20,-20,13,'sapfir_0'),(-21,-19,14,'karaoke_0')]
def sc_B4(S):
    t=S.t;a=t-13.62;w=1-expo(a/.42);c=Cam((1.7-.30*a+w*9.,1.30+.05*a,18.4-.55*a),(.05-w*9.,3.95,0),38,roll=.01-.01*a-.05*w)
    pu=1.6*math.exp(-max(t-14.36,0)/.22)*(t>14.36);on=1.05+.5*pu+1.0*math.exp(-a/.10)
    A=np.array([slab(0,0,5.6,10.08,0,LAY['raihotel_0'],on,seed=.3,gain=1.6)]+[slab(x,z,h*.5556,h,-x*.017,LAY[n],.55,seed=i*.41,gain=1.3) for i,(x,z,h,n) in enumerate(R4)],'f4');SL.set(A,c.eye)
    O,Q,sp=aim(S,(-3.,40.,12.),(0.,0,1.6),5.0,1.15,(1.,.86,.66),.8);S.L=lights_from(A,(0,2,9),gain=1.35);S.amb=(.004,.004,.006);S.nS=3
    rr=5.0+max(t-14.36,0)*16;NB.ring=(0.,1.6,rr,1.5*math.exp(-max(t-14.36,0)/.30) if t>14.36 else 0.);NB.rc=(1.,.62,.28)
    if S.k==0:MANH.set([(-.02,9.0-.10*a,math.pi+.04,.30+a*.42,1.,'idle')]);crowd(t,[(1,-4.4+.9*a,3.6,1.7,a*.8,1.,'walk'),(2,5.2-1.0*a,2.4,-1.6,.4+a*.8,1.,'walk'),(0,7.2-1.1*a,-1.,-1.7,.7+a*.8,1.,'walk')])
    def things(p):
        SL.draw();MANH.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(1.,.72,.46),.8))
    NB.render(S,c,things,lambda:(SL.depth(),MANH.depth()));NB.ring=(0,0,1,0)
    L=Look(glow=.0008,fog=(.0060,18.,.020,1.1),fogc=(.0055,.0045,.0050),beams=[(O,Q,sp,.0036)],bloom=.28,N=12 if a<.30 else 6,exp=1.25,sat=1.12,con=1.10,flash=(1.,.93,.82,.55*math.exp(-a/.05)))
    def ov(S):
        t=S.t;scrim(150,300,930,600,.42,230.);words(U1,t,[0,2],[13.62,13.75],395)
        if t>14.28:
            k=expo((t-14.30)/.22);y=395+U2.cap+60;glyphs(U2,540,y,(1.,.76,.40),sm(t,14.29,14.33),s=1+.8*(1-k)+.014*(t-14.3),align=.5)
        if t>14.40:
            k=back(seg(t,14.40,14.70),1.8);x,y=690,1300;w=330;panel(x,y,w,96,48,(.97,.98,.99,.97),(.90,.92,.95,.97),(1,1,1,.9),1.5,70.,sm(t,14.40,14.46),s=.6+.4*k,rot=-.02,glow=(1.,.75,.4,.35))
            if k>.4:panel(x-w/2+52,y,52,52,26,(.16,.78,.42,1.),None,(0,0,0,0),0,0,sm(k,.4,.8),s=.6+.4*k,rot=-.02);panel(x-w/2+52,y,36,36,2,(0,0,0,0),None,(0,0,0,0),0,0,sm(k,.4,.8),tex=TICKW,trect=(0,0,18,18));glyphs(PAID,x-w/2+92,y+15,(.07,.08,.10),sm(k,.4,.8),s=1.,rot=-.02)
    return c,L,ov
TICKW=tick((255,255,255))
# ------------------------------------------------ 15.38-17.36  "А вы об этом даже не узнали."
V1=Line(HEAD,'А ВЫ ОБ ЭТОМ',width=640,sy=1.36);V2=Line(HEAD,'ДАЖЕ НЕ УЗНАЛИ',width=900,sy=1.5);ZN=Line(SUB,'Новых заявок сегодня:',size=36);Z0=Line(SUBB,'0',size=44)
def sc_B5(S):
    t=S.t;a=t-15.38;k=eio(seg(t,15.38,17.75),2.4);c=Cam((mix(-6.4,-.3,k),mix(1.9,4.35,k),mix(18.6,12.2,k)),(mix(1.7,0.,k),mix(4.0,4.5,k),mix(-1.,0.,k)),mix(38,37,k),roll=mix(-.015,0,k))
    B=np.array([ME]+[slab(10.6,-9.0,5.8,10.4,-.42,LAY['raihotel_0'],1.2,seed=.3,gain=1.6),slab(-11,-16,6.,11,.1,LAY['viza_0'],.8,seed=.7,gain=1.3),slab(4.6,-27,7.,13,-.08,LAY['tri-a_0'],.8,seed=.9,gain=1.3),slab(18.5,-24,7,13,-.2,LAY['parfum_0'],.8,seed=.4,gain=1.3)],'f4');SL.set(B,c.eye);SL.lab=(.62,.62,0.,.45);SL.labE=(1,1,1,0.)
    S.L=lights_from(B,(4,2,2),gain=1.35);S.amb=(.0035,.0045,.0075);S.nS=3
    if S.k==0:
        P=[];g=np.random.default_rng(6)
        for i in range(17):
            x0,z0=g.uniform(-9,16),g.uniform(-12,4);tx,tz=9.2+g.uniform(-2.4,2.4),-5.6+g.uniform(-.5,1.6);d=math.hypot(tx-x0,tz-z0);yw=math.atan2(tx-x0,tz-z0);q=min(1.4*a*g.uniform(.85,1.1),max(d-.4,0))
            if abs(x0+(tx-x0)*q/d)<3.0 and -1.5<z0<3.5:continue
            P.append((i%3,x0+(tx-x0)*q/d,z0+(tz-z0)*q/d,yw,g.random()+q/1.45,g.uniform(.95,1.05),'walk' if q<d-.5 else 'idle'))
        crowd(t,P)
    def things(p):
        SL.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(.6,.6,.7),.4))
    NB.render(S,c,things)
    L=Look(glow=.0012,fog=(.0060,18.,.022,1.2),fogc=(.0045,.0055,.0090),bloom=.26,N=6,exp=1.25*(1-.35*sm(t,16.9,17.36)),sat=1.08,con=1.10)
    def ov(S):
        t=S.t;f=1-sm(t,17.24,17.36);scrim(130,320,950,640,.5,220.,(0,0,0));words(V1,t,[0,2,5,8],[15.36,15.52,15.68,15.84],405,a=f);words(V2,t,[0,5,8],[16.08,16.36,16.52],405+V2.cap+56,a=f,col=(.93,.95,1.))
        k=sm(t,16.62,16.80)*f
        if k>0:y=1010;w=ZN.w+Z0.w+18;panel(540,y,w+76,86,43,(.09,.10,.12,.82),(.06,.065,.08,.88),(1,1,1,.16),1.5,40.,k);glyphs(ZN,540-w/2,y+13,(.82,.86,.92),k);glyphs(Z0,540-w/2+ZN.w+18,y+15,(1.,.42,.36),k)
    return c,L,ov
# ------------------------------------------------ 17.36-18.66  "Давайте это исправим!"
E1=Line(HEAD,'ДАВАЙТЕ ЭТО',width=640,sy=1.36);E2=Line(HEAD,'ИСПРАВИМ!',width=900,sy=1.6)
def sc_B6(S):
    t=S.t;a=t-17.36;h=max(t-18.11,0.);r=ei(h/.40,2.2);c=Cam((-.3*(1-r),mix(4.35,4.5,r),mix(12.2-.45*a,2.2,r)),(0,4.5,0),37)
    e=.0
    for q,v in((17.42,.55),(17.90,.95)):
        if t>q:e=max(e,v*flick(t,q,(0,.04,.08,.13,.17),(1.,.15,.8,.3,1.))*(.35+.65*math.exp(-(t-q)/.25)))
    bl=0.
    if h>0:bl=1.2*eo(h/.07,2)+16*ei(h/.34,3);e=3.
    M=ME.copy();M[9]=-bl if h>0 else 0.;M[12:15]=(1.,.93,.80);B=np.array([M],'f4');SL.set(B,c.eye);SL.lab=(.62,.62,0.,.45);SL.labE=(1.,.90,.74,e*1.5)
    S.L=[(np.array([0,4.5,.4]),np.array([0,0,1.]),2.4,4.4,np.array([1.,.9,.75])*(bl*.8+e*.10),-1)];S.amb=(.003,.004,.006)
    def things(p):
        SL.draw()
        if p=='main':SPR.draw(motes(t,c,(1.,.8,.55),.3+e*.5))
    NB.render(S,c,things)
    L=Look(glow=.0012+.004*min(bl,1.),fog=(.006,18.,.02,1.2),fogc=(.004,.005,.008),bloom=.28+.25*min(bl,1.),N=8,exp=1.0+.4*sm(t,17.36,17.6),con=1.08,flash=(1.,.985,.955,sm(t,18.30,18.47)))
    def ov(S):
        t=S.t;k=sm(t,18.125,18.185);co=(1-k*.94,1-k*.94,1-k*.93);f=1-sm(t,18.66,18.74);words(E1,t,[0,8],[17.36,17.84],405,a=f,col=co)
        if t>18.08:
            z=expo((t-18.09)/.20);glyphs(E2,540,405+E2.cap+58,co,sm(t,18.08,18.12)*f,s=1+.9*(1-z)+.02*(t-18.09),align=.5)
    return c,L,ov
