from sD import *
from sB import NB3,SPT,path,WHT,CITY,paths,SL,MANH,QT,city,LAB_VY
# ------------------------------------------------ 53.50-56.36  "Четыре года этим занимаюсь. Знаю, что делаю."
_nm='raihotel_0 tri-a_0 parfum_0 talyat_0 karaoke_0 maestro_0 viza_0 sapfir_0 tur_0 otel_0 prokat_0 teplo_0 spa_0 mabdulkz_0 parfum_1 karaoke_1 sapfir_1 maestro_1 zoloto_1 teplo_1'.split()
COR=[]
for i in range(20):
    s_=-1 if i%2 else 1;j=i//2;z=26-j*7.4-(3.2 if s_<0 else 0);h=7.2+1.6*((i*7)%5)/4;COR.append(slab(s_*(3.55+.45*((i*3)%4)/3),z,h*.5556,h,-s_*.62,LAY[_nm[i]],1.,seed=i*.37,gain=1.55))
for x,z,h,yw,n in((0,-58.5,9.6,0,'talyat_0'),(-6.0,-57,9.,.30,'raihotel_0'),(6.0,-57,9.,-.30,'tri-a_0'),(-11.6,-53.5,9.4,.58,'karaoke_0'),(11.6,-53.5,9.4,-.58,'sapfir_0'),(-4.6,-68,14.,.1,'parfum_0'),(4.8,-69,14.5,-.1,'viza_0')):COR.append(slab(x,z,h*.5556,h,yw,LAY[n],1.,seed=z*.1,gain=1.55))
COR=np.array(COR,'f4')
H1=Line(HEAD,'ЧЕТЫРЕ ГОДА',width=900,sy=1.55);H2=Line(HEAD,'ЭТИМ ЗАНИМАЮСЬ.',width=880,sy=1.42);H3=Line(HEAD,'ЗНАЮ,',width=440,sy=1.5);H4=Line(HEAD,'ЧТО ДЕЛАЮ.',width=820,sy=1.6)
_st=np.random.default_rng(9);STK=np.stack([_st.uniform(-7,7,420),_st.uniform(.1,6.5,420),_st.uniform(-62,36,420)],1)
def sc_D5(S,nxt=True):
    t=S.t;a=t-53.50;u=seg(t,53.42,55.62);k=1-(1-u)**2.5;z=mix(38.,-41.2,k)-.9*max(t-55.2,0);v=max(1-u,0.)**1.5
    c=Cam((.55*math.sin(a*1.5)*(1-k)+.0,1.75+.55*k,z),(0,3.1+1.75*k,z-14.),mix(46,37,k),roll=.05*math.sin(a*1.9)*(1-k),near=.15);A=COR.copy();dz=z-A[:,2];A[:,9]=np.clip((52-dz)/16.,0,1)*1.05
    A=A[(A[:,2]<z-.6)];SL.set(A,c.eye);SL.lab=(.62,.62,0.,0.);S.L=lights_from(A,(0,2,z-8),gain=1.35);S.amb=(.003,.004,.007);S.nS=3
    p=STK[(STK[:,2]<z-1.2)&(STK[:,2]>z-32)];sp=np.zeros((len(p),10),'f4');sp[:,:3]=p;sp[:,3]=.014;sp[:,4:7]=(1.,.85,.65);sp[:,7]=.9*v+.10;sp[:,8]=1.
    def things(q):
        SL.draw()
        if q=='main':SPR.draw(sp)
    NB.render(S,c,things)
    L=Look(glow=.0015,fog=(.0085,16.,.022,1.1),fogc=(.0050,.0055,.0090),bloom=.27,N=14 if t<54.4 else 7,shutter=.62,exp=1.28,sat=1.12,con=1.10,flash=(1.,.96,.90,.75*math.exp(-a/.06)))
    def ov(S):
        t=S.t;y=420
        if t<55.24:f=1-sm(t,55.14,55.23);scrim(160,270,920,680,.42*f,210.);words(H1,t,[0,7],[53.54,54.02],y,a=f);words(H2,t,[0,5],[54.30,54.58],y+H2.cap+52,a=f)
        else:f=1-sm(t,56.28,56.36);scrim(160,270,920,700,.42*f,210.);words(H3,t,[0],[55.30],y,a=f);words(H4,t,[0,4],[55.66,55.86],y+H4.cap+52,a=f)
    return c,L,ov
# ------------------------------------------------ 56.36-59.98  "Пока вы это смотрите, кто-то снова ищет вас в Google."
J1=Line(HEAD,'ПОКА ВЫ ЭТО',width=700,sy=1.42);J2=Line(HEAD,'СМОТРИТЕ,',width=760,sy=1.5);J3=Line(HEAD,'КТО-ТО СНОВА',width=820,sy=1.45);J4=Line(HEAD,'ИЩЕТ ВАС В GOOGLE',width=930,sy=1.55)
SPE=[(56.36,-26.,-15.),(57.0,-14.,-9.),(57.7,-6.5,4.5),(58.2,-9.5,7.5),(58.62,-4.6,3.8),(59.0,.3,3.0),(59.35,.8,2.9),(59.75,7.5,1.5),(60.2,15.,-3.)]
SPX=[((-9,-14),(9.5,3.2),1.3,.3),((12,8),(8,5.),1.7,2.1)]
CTE=np.vstack([ME[None],CITY])
def sc_E1(S,nxt=True):
    t=S.t;a=t-56.36;k=eio(seg(t,56.2,59.6),1.9);q=path(t,SPE);an=mix(-.62,.12,k);d=mix(47.,33.,k);c=Cam((math.sin(an)*d,mix(30.,17.,k),math.cos(an)*d),(0,mix(2.2,4.1,k),0),37,roll=mix(-.03,0,k))
    A=CTE.copy();A[:,9]=.30;A[0,9]=0.;dd=np.hypot(A[:,0]-q[0],A[:,2]+1-q[1]);A[1:,9]+=1.15*np.clip((7.2-dd[1:])/5.,0,1)
    I=2.3*sm(t,56.4,56.9);vis=np.clip(1-math.hypot(q[0],q[1]-3)/4.2,0,1);SL.lab=(.62,.62,.04,2.6*vis+.05);SL.labE=(1,1,1,0.);SL.set(A,c.eye)
    O,Q,sp=aim(S,(q[0]*.7-20.,38.,q[1]+17.),(q[0],.6,q[1]-.6),4.3,I,WHT,.6);S.L=lights_from(A,(q[0],2,q[1]+3));S.amb=(.0040,.0055,.0095);S.nS=2
    if S.k==0:crowd(t,paths(11,26,t-50,box_=(-26,26,-22,20),avoid=5))
    bm=[(O,Q,sp,.0062*I)]
    for (x0,z0),(rx,rz),w,ph in SPX:
        x,z=x0+rx*math.sin(a*w+ph),z0+rz*math.cos(a*w*.8+ph);bm.append((np.array([x*.6+4.,40.,z-14.]),np.array([x,0,z]),.085,.0030))
    def things(p):
        SL.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(.6,.6,.6),.4))
    NB.render(S,c,things,lambda:(SL.depth(),[p.depth() for p in CRW]))
    L=Look(glow=.0010,fog=(.0045,34.,.020,1.4),fogc=(.0045,.0065,.0115),beams=bm,bloom=.24,N=6,exp=1.42,sat=1.10,con=1.10)
    def ov(S):
        t=S.t;y=390
        if t<57.72:f=1-sm(t,57.62,57.71);scrim(150,270,930,650,.45*f,220.);words(J1,t,[0,5,8],[56.38,56.70,56.86],y,a=f);words(J2,t,[0],[57.06],y+J2.cap+50,a=f)
        else:
            f=1-sm(t,59.88,59.97);scrim(150,270,930,800,.45*f,220.);words(J3,t,[0,7],[57.74,58.18],y,a=f);words(J4,t,[0,5,9,11],[58.62,58.98,59.22,59.34],y+J4.cap+50,a=f);pill(t,57.92,y+J4.cap+50+130,a=f,hot=math.exp(-max(t-59.35,0)/.3)*(t>59.35))
    return c,L,ov
# ------------------------------------------------ 59.98-61.66  "Напишите мне «сайт»."
N1=Line(HEAD,'НАПИШИТЕ МНЕ',width=900,sy=1.5);NS=Line(SUBB,'САЙТ',size=170)
def _arrow(c):
    p=skia.Paint(Color=skia.Color(255,255,255),AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=40,StrokeCap=skia.Paint.kRound_Cap,StrokeJoin=skia.Paint.kRound_Join);h=skia.Path();h.moveTo(256,384);h.lineTo(256,140);h.moveTo(150,240);h.lineTo(256,134);h.lineTo(362,240);c.drawPath(h,p)
ARW=ctex(512,512,_arrow);BTN=lathe([(0,.10),(.40,.10)]+arcp(.40,.04,.06,math.pi/2,0,6)+[(.46,-.10)],80);FLD=cardmesh(3.42,.98,.46,.12,.04);BBL=cardmesh(1.7,.82,.30,.14,.05)
def sc_E2(S,nxt=True):
    t=S.t;a=t-59.98;c=Cam((mix(.9,-.25,eo(seg(t,59.9,61.7),2)),2.5,14.2-.55*a),(0,2.75,0),32,roll=.012*settle(t,61.47,7,8));ent=1-expo((t-59.94)/.40);pr=math.exp(-abs(t-61.46)/.05);sent=t>61.50;fly=ei(seg(t,61.50,61.72),2.2)
    y0=2.05+.03*math.sin(a*2.2);M=T(0,y0+ent*5,.3)@Rx(-.06+ent*1.1)@Ry(.05*math.sin(a*1.4));q_=dict(a=1.80,b=.58,n=5.5,rx=.105,rz=.20,m=3.);MB=M@T(1.24,0,.16-.10*pr)@Sc(.92-.10*pr);MF=M@T(mix(-.55,1.6,fly),mix(0,3.6,fly),mix(.25,1.2,fly))@Rz(-.35*fly)@Sc(1-.35*fly)
    fr=(.86,.150,.010,.8);w=max(t-61.46,0)
    def things(q):
        draw_ring(M,**q_,flr=fr);card(FLD,M@T(0,0,-.05),None,None,(.022,.022,.026),(.30,.9,1.,0.));met(BTN,MB,(1.,.36,.03,0.),(.18,0,1.,0),emi=(.30+1.2*pr,.09+.4*pr,.01),clr=(0,0,0,1.));card(ARWM,MB@T(0,0,.115),(.36,.36),ARW,(1.,.36,.03),(.4,.5,.3,.9),1.,(0,0,0,0),-9.)
        if q=='main' and not sent:
            n=int(cl((t-61.03)/.075,0,4)) if t>61.03 else 0;wtext(NS,M@T(-1.45,-.215,.03),(1.5,1.5,1.55),1-ent,per=lambda i,m:dict(a=1. if NS.c[i]<n else 0.),align=0.,scale=1/300.,S=S,cam=c)
            if (t*2.2)%1<.6 or 0<n<4:
                x=[b[2] for b,cc in zip(NS.b,NS.c) if cc<n];cx=(max(x) if x else 0)/300.+.05;card(CURM,M@T(-1.45+cx,0,.04),None,None,(1.,.42,.06),(.4,.2,.2,1.2*(1-ent)))
        if sent and fly<1:card(BBL,MF,None,None,(1.,.42,.05),(.25,.5,.8,1.));q=='main' and wtext(NS,MF@T(0,-.12,.085),(.02,.02,.03),1.,align=.5,scale=1/520.,S=S,cam=c)
    def sh():depth_ring(M,**q_);depth_mesh(FLD,M);sent and depth_mesh(BBL,MF)
    ORW.rg=(1.24,.3,.4+w*9,.6*math.exp(-w/.18) if w>0 else 0.);ORW.rgc=(1.,.9,.7)
    ORW.render(S,c,things,sh,focus=(0,1.8,0),size=4.0)
    L=Look(bloom=.12,th=.9,N=12 if (t<60.3 or t>61.40) else 7,exp=1.15,con=1.08,sat=1.12,vig=.24,grain=.028,ca=.006,hal=.01)
    def ov(S):t=S.t;words(N1,t,[0,9],[59.98,60.62],440,a=1-sm(t,61.56,61.65),col=BLKT)
    return c,L,ov
ARWM=cardmesh(.72,.72,.30,.01,.002);CURM=cardmesh(.035,.56,.016,.03,.005)
# ------------------------------------------------ 61.66-63.42  "Пусть в этот раз найдёт."
Y1=Line(HEAD,'ПУСТЬ В ЭТОТ РАЗ',width=880,sy=1.45);Y2=Line(HEAD,'НАЙДЁТ.',width=760,sy=1.65)
SPF=[(61.6,-13.,9.),(61.95,-8.,7.),(62.35,-3.2,4.),(62.68,0.,2.3),(63.0,0.,2.2),(66.,0.,2.2)];ZLAY=LAY['zoloto_0'];TON=62.72
_gf=np.random.default_rng(31);PFL=[]
while len(PFL)<46:
    an=_gf.uniform(-1.9,1.9);r=_gf.uniform(6.5,21);x,z=math.sin(an)*r,math.cos(an)*r*.9+1.5
    if abs(x)<1.5+z*.02 and z>3:continue
    PFL.append((len(PFL)%3,x,z,_gf.uniform(1.5,2.0),_gf.random(),_gf.uniform(.96,1.05)))
def sc_E3(S,nxt=True):
    t=S.t;a=t-61.66;q=path(t,SPF);on=0.
    if t>TON:on=1.2*flick(t,TON,(0,.03,.06,.09),(1.,.4,1.1,1.))*(1+1.7*math.exp(-(t-TON)/.10))
    u=eio(seg(t,62.60,63.9),2.2);c=Cam((mix(1.3,0.,sm(t,61.6,62.9)),mix(1.35,2.6,u),mix(23.6,21.5,sm(t,61.6,62.7))+u*4.5),(0,mix(3.5,4.35,u),0),37,roll=.010*settle(t,TON,7,8))
    A=NEAR.copy();A[1:,9]=.16;A[0,8]=ZLAY;A[0,9]=on;A[0,15]=1.6;SL.lab=(.62,.62,.04,1.6*(on<=0));SL.labE=(1,1,1,0.);SL.set(A,c.eye);I=2.1*sm(t,61.6,61.8)*(1-.65*sm(t,62.8,63.2))
    O,Q,sp=aim(S,(q[0]*.5-13.,30.,q[1]+15.),(q[0],.8,q[1]-.6),mix(3.4,4.1,sm(t,62.3,62.7)),I,WHT,.6);S.L=lights_from(A,(0,2,6),gain=1.4);S.amb=(.0035,.0045,.0085);S.nS=3
    if S.k==0:
        MANH.set([(-1.9,8.6-max(t-62.9,0)*1.3,math.pi+(-.22 if t>62.3 else .55),(max(t-62.9,0)*1.3/1.5+.1) if t>62.95 else a*.4,1.,'walk' if t>62.95 else 'idle')]);P=[]
        for k,x,z,v,ph,sc in PFL:
            d=math.hypot(x,z-1.6);g=max(t-62.95-.35*ph,0)*v;g=min(g,max(d-2.6,0));yw=math.atan2(-x,1.6-z);P.append((k,x*(1-g/d),z+(1.6-z)*g/d,yw if t>62.8 else yw+1.2*(ph-.5)*2,ph+g/1.42 if g>0 else ph+t*.3,sc,'walk' if 0<g<d-2.7 else 'idle'))
        crowd(t,P)
    w=max(t-TON,0);NB.ring=(0,.3,2.2+w*15,2.6*math.exp(-w/.34) if t>TON else 0.);NB.rc=(1.,.62,.24)
    def things(p):
        SL.draw();MANH.draw();dcrowd()
        if p=='main':SPR.draw(motes(t,c,(1.,.8,.5),.7))
    NB.render(S,c,things,lambda:(SL.depth(),MANH.depth()));NB.ring=(0,0,1,0)
    L=Look(glow=.0014,fog=(.0060,22.,.022,1.2),fogc=(.0045,.0060,.0105),beams=[(O,Q,sp,.0058*I)],bloom=.27,N=12 if abs(t-TON)<.12 or t<61.8 else 6,exp=1.32*(1-.0*u),sat=1.12,con=1.10,flash=(1.,.94,.82,.50*math.exp(-w/.05)*(t>TON)))
    def ov(S):
        t=S.t;f=1-sm(t,63.32,63.42);scrim(150,280,930,680,.46*f,220.);words(Y1,t,[0,6,8,13],[61.70,62.10,62.22,62.46],400,a=f)
        if t>62.69:z=expo((t-62.70)/.22);glyphs(Y2,540,400+Y2.cap+92,(1.,.74,.36),sm(t,62.69,62.73)*f,s=1+.8*(1-z)+.02*(t-62.7),align=.5)
    return c,L,ov
# ------------------------------------------------ 63.42-65.80  the end card
TEND=65.8;CT1=Line(HEAD,'НАПИШИТЕ «САЙТ»',width=690,sy=1.42);CT2=Line(SUB,'Сайт бесплатно при заказе',size=43);CT3=Line(SUB,'рекламы в Google',size=43)
NE=Night(s0=(.0028,.0034,.0055),s1=(.0004,.0005,.0010),mk=(1.,.3,0.,.35),fl=(1.,.16,.06,1.))
def _e8():
    E=np.zeros((512,1024,3),'f4');y=DR[...,1:2];E+=np.array([.012,.014,.020])*(.6+.8*np.clip(y+.2,0,1));box(E,0,20,1.5,.30,(1.15,1.15,1.22),.5,.6);box(E,0,-14,1.5,.10,(.34,.35,.40),.6);box(E,-38,4,.10,1.2,(2.6,2.6,2.7),.4);box(E,44,6,.06,1.2,(2.2,1.9,1.6),.4);box(E,0,80,1.4,.3,(2.,2.,2.1),.3);box(E,100,10,.3,1.,(2.4,1.5,.8),.4);box(E,-100,10,.3,1.,(2.2,2.3,2.5),.4);return envtex(E.astype('f4'))
E8=_e8()
def sc_E4(S,nxt=True):
    t=S.t;a=t-63.42;w=expo(a/.55);c=Cam((mix(2.6,.18*math.sin(a*.8)+.10,w),mix(3.6,2.75,w),mix(9.5,15.6-.30*a,w)),(0,2.05,0),32);S.envr=.02*a;S.envg=1.25
    ML=T(0,3.62,0)@Ry(mix(-1.5,.10*math.sin(a*1.1),w))@Sc(.80);MO=T(0,3.62,0)@Rz(.36)@Ry(-.18)@Rx(math.pi/2-.30+.03*math.sin(a))@Rz(a*.6+w*2.);S.amb=(.002,.0025,.004);S.nS=0
    S.L=[(np.array([0,3.6,1.2]),np.array([0,-.35,.94]),1.8,.5,np.array([.55,.55,.60])*w,-1)];gl_=.10+1.2*math.exp(-a/.18)
    def things(q):
        met(L888,ML,(.90,.90,.93,1.),(.14,0.,1.25,0.));draw_ring(MO,a=2.28,b=2.28,n=2.,rx=.014,rz=.026,m=2.,base=(.95,.92,.88,1.),mt=(.04,0,1.6,0),emi=(.55+gl_,.40+gl_*.6,.24+gl_*.25))
        if q=='main':SPR.draw(motes(t,c,(1.,.85,.65),.5))
    NE.env=E8;NE.ring=(0,0,1.2+a*7.,1.6*math.exp(-a/.30));NE.rc=(1.,.62,.24);NE.render(S,c,things)
    L=Look(glow=.0009,fog=(.004,20.,.012,.9),fogc=(.003,.0035,.0055),bloom=.30,N=12 if a<.4 else 6,exp=1.35*(1-sm(t,65.55,65.79)),con=1.08,sat=1.05,vig=.36,grain=.034,hal=.03,flash=(1.,.9,.74,.40*math.exp(-a/.05)))
    def ov(S):
        t=S.t;a=t-63.42;f=1-sm(t,65.55,65.78);k=back(seg(a,.10,.42),1.4);pu=1+.018*math.sin(max(a-.6,0)*6.5)*sm(a,.6,.9)
        if a>.10:panel(540,1010,860,196,98,(1.,.56,.12,1.),(.98,.40,.03,1.),(1.,.86,.55,.75),2.4,60.,sm(a,.10,.16)*f,s=(.7+.3*k)*pu,glow=(1.,.45,.08,.55));glyphs(CT1,540,1010+CT1.cap/2,(.045,.035,.03),sm(a,.16,.24)*f,s=(.7+.3*k)*pu,align=.5)
        for i,L_ in enumerate((CT2,CT3)):words(L_,t,[0],[63.42+.34+i*.10],1190+i*62,a=f*.94,st=.004)
    return c,L,ov
