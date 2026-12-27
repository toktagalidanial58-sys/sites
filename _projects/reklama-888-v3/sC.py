from studio import *
from studio import _J
WARM=(1.0,.985,.955)
EB=env_bright();ST1=Studio(EB,(.80,.775,.735),(.90,.885,.855),(.97,.955,.93),.46,.55)
def settle(t,t0,f=3.2,d=7.):return math.exp(-d*(t-t0))*math.sin(2*math.pi*f*(t-t0)) if t>t0 else 0.
R0=dict(a=.78,b=1.22,n=2.5,rx=.235,rz=.27,m=3.2)
def ringp(k,A,B):return {q:A[q]+(B[q]-A[q])*k for q in A}
def head(L,t,t0,y,col,x=540,a=1.,z=0.,dur=.24,amp=.7):
    if t>t0-.01:k=expo((t-t0)/dur);glyphs(L,x,y,col,sm(t,t0-.01,t0+.03)*a,s=1+amp*(1-k)+z,align=.5)
def tenge(t,t0,x,y,z,s,ry=0.):k=back(seg(t,t0,t0+.30),1.5);return T(x,y,z)@Ry((1-k)*-2.6+ry)@Sc(max(k,.001)*s)
# ------------------------------------------------ 18.6-20.46  "Сайт: ноль тенге."
C1=Line(HEAD,'САЙТ',width=500,sy=1.5)
def sc_C1(S,nxt=True):
    t=S.t;a=t-18.62;out=ei(seg(t,20.20,20.47),2.8);c=Cam((mix(-.75,.45,seg(t,18.6,20.5))*(1-out),1.95,14.3-.45*a),(0,2.02,0),32)
    fall=1-expo((t-18.70)/.42);y=fall*7.+.10*abs(settle(t,19.02,2.4,6.));fl=expio(seg(t,19.16,19.62));sp=(1-fl)*math.pi*2.0+settle(t,19.60,2.6,6.)*.16
    zx=mix(0.,-.84,eio(seg(t,19.62,19.94),3));zz=out*13.6;MR=T(zx*(1-out),1.50+y+out*.45,zz)@Ry(sp)@Rz(fall*.5);MT_=tenge(t,19.80,.98,.30,-.02,2.05);fr=(.80,.775,.735,.75)
    pt=nxt and t>20.20;k2=1.
    if pt:k2=other(S,lambda q:sc_C2(q,False)).exp/1.02
    def things(p):
        if pt and p=='main':portal(S,c,MR,.62,1.06,2.5,k2)
        draw_ring(MR,flr=fr)
        if t>19.80 and out<.35:met(TEN,MT_,(*ORG,.0),(.22,0,1.,0),flr=fr,clr=(0,0,0,1.))
    def sh():
        depth_ring(MR)
        if t>19.80:depth_mesh(TEN,MT_)
    ST1.rg=(zx,0.,.6+max(t-19.60,0)*9,-.30*math.exp(-max(t-19.60,0)/.16) if t>19.60 else 0.)
    ST1.render(S,c,things,sh)
    L=Look(bloom=.10,th=.9,N=30 if t>20.36 else 14 if (t<19.1 or 19.2<t<19.66 or t>20.2) else 7,exp=1.02,con=1.10,sat=1.12,vig=.22,grain=.028,ca=.006,hal=.01,flash=(*WARM,1-sm(t,18.62,18.84)))
    def ov(S):head(C1,S.t,18.93,560,BLKT,a=1-sm(S.t,20.28,20.38),z=out*.9)
    return c,L,ov
# ------------------------------------------------ 20.46-22.16  "Добавлю в Google: ноль."
BLU=Studio(env_col((.010,.045,.26),(.03,.13,.62),(3.4,3.5,3.7),(3.6,1.7,.55)),(.010,.055,.40),(.020,.090,.55),(.006,.026,.21),.62,.8)
C2a=Line(HEAD,'ДОБАВЛЮ',width=640,sy=1.42);C2b=Line(HEAD,'В GOOGLE',width=640,sy=1.42);C2q=Line(SUB,'ваша компания',size=100)
PIL=dict(a=1.72,b=.40,n=5.5,rx=.085,rz=.15,m=3.)
def _res(c):
    rr(c,0,0,1600,820,90,(250,251,253));shot(c,'magazin_0',70,70,420,680,44);sk(c,SUB,'вашсайт.kz',560,150,52,(70,84,104));sk(c,SUBB,'Ваша компания',560,262,98,(18,40,150));sk(c,SUB,'Алматы. Открыто сейчас',560,356,56,(60,68,80))
    for i,(w,q,col) in enumerate(((400,'Позвонить',(18,40,150)),(440,'Написать',(16,150,84)))):x=560+i*430;rr(c,x,480,w,140,70,col);sk(c,SUB,q,x+w/2,570,60,(255,255,255),al=.5)
RES=ctex(1600,820,_res);RESM=cardmesh(3.5,3.5*820/1600,.19,.12,.03)
def _sk(c):
    rr(c,0,0,1600,820,90,(150,170,215))
    for y,w,h in((120,560,40),(220,900,74),(350,1180,40),(430,1060,40),(510,1120,40),(590,700,40)):rr(c,90,y,w,h,h//2,(90,112,170))
SKL=ctex(1600,820,_sk)
def sc_C2(S,nxt=True):
    t=S.t;a=t-20.46;out=ei(seg(t,21.96,22.18),2.8);c=Cam((.55-.35*a,2.15,14.6-.5*a),(0,2.05,0),32)
    k=expio(seg(t,21.44,21.84));p=ringp(k,PIL,R0);ent=1-expo((t-20.36)/.34);sp=k*2*math.pi+settle(t,21.80,2.6,6.)*.14;zx=mix(0,-.84,eio(seg(t,21.62,21.94),3))
    MR=T(zx*(1-out),mix(2.66,1.62,eio(seg(t,21.44,21.74),2.2))+out*.4,mix(.35,1.6,k)*(1-out)+out*13.8-ent*6)@Ry(sp)@Rx(-ent*1.2)
    h=back(seg(t,21.06,21.40),1.2);rb=expo((t-21.46)/.4);MC=T(0,1.16+rb*.55,-.2-rb*1.5)@Rx((1-h)*1.5+.02)@T(0,0,0);fr=(.010,.055,.40,.8);MT_=tenge(t,21.76,.98,.42,1.55,2.05)
    pt=nxt and t>21.96;k2=1.
    if pt:k2=other(S,lambda q:sc_C3(q,False)).exp/1.15
    def things(q):
        if pt and q=='main':portal(S,c,MR,.62,1.06,2.5,k2)
        draw_ring(MR,**p,flr=fr)
        if t>21.04:card(RESM,MC,(1.75,1.75*820/1600),RES,(.93,.94,.97),(.16,.95,1.,.10+.25*math.exp(-max(t-21.38,0)/.15)*(t>21.38)))
        if t>21.76 and out<.35:met(TEN,MT_,(*ORG,.0),(.22,0,1.,0),flr=fr,clr=(0,0,0,1.))
        for i,(x,y,z,r) in enumerate(((-3.2,2.6,-3.6,.30),(3.3,1.4,-4.2,-.34),(-3.5,.7,-5.,.26),(3.6,3.5,-5.4,-.3))):
            q_=expo((t-20.9-i*.07)/.5);card(RESM,T(x*(1.5-.5*q_),y,z)@Ry(r)@Sc(.92),(1.75,1.75*820/1600),SKL,(.25,.30,.45),(.3,.55,.6,0.))
        if q=='main' and k<.25:n=int(cl((t-20.50)*24,0,13));wtext(C2q,MR@T(0,-.12,.0),(1.5,1.6,1.9),1-k*4,per=lambda i,m:dict(a=1. if C2q.c[i]<n else 0.),S=S,cam=c,scale=1/300.)
    def sh():
        depth_ring(MR,**p)
        if t>21.04:depth_mesh(RESM,MC)
        if t>21.76:depth_mesh(TEN,MT_)
    BLU.rg=(zx,1.6,.6+max(t-21.80,0)*9,.9*math.exp(-max(t-21.80,0)/.16) if t>21.80 else 0.);BLU.rgc=(.4,.7,1.6)
    BLU.render(S,c,things,sh,focus=(0,1.6,0),size=3.8)
    L=Look(bloom=.14,th=.7,N=30 if t>22.05 else 14 if (t<20.7 or 21.42<t<21.88 or t>21.95) else 7,exp=1.15,con=1.10,sat=1.10,vig=.30,grain=.03,ca=.006,hal=.012)
    def ov(S):
        t=S.t;f=1-sm(t,22.04,22.12);words(C2a,t,[0],[20.46],420,a=f);words(C2b,t,[0,2],[20.90,21.06],420+C2b.cap+46,a=f)
    return c,L,ov
# ------------------------------------------------ 22.16-23.96  "Защита от взлома: ноль."
VRED=Studio(env_col((.030,.004,.004),(.10,.010,.010),(4.2,.55,.35),(1.6,1.7,2.0),1.),(.020,.012,.012),(.05,.006,.006),(.012,.003,.003),.7,.6)
VGRN=Studio(env_col((.006,.022,.024),(.02,.07,.075),(3.6,3.9,3.9),(.8,2.9,2.0),1.),(.012,.020,.020),(.012,.040,.040),(.004,.012,.013),.7,.6)
def _vault():
    p=[(0,.42),(.30,.42)]+arcp(.30,.37,.05,math.pi/2,0,4)+[(.35,.24),(.40,.20),(.86,.20)]+[(.90,.16),(.90,.12),(1.62,.12),(1.66,.16),(1.66,.26)]+arcp(1.71,.26,.05,math.pi,math.pi/2,4)+[(2.04,.31)]+arcp(2.04,.26,.05,math.pi/2,0,4)+[(2.09,.10),(2.14,.06),(2.40,.06)]+arcp(2.40,.02,.04,math.pi/2,0,4)+[(2.44,-.4)]
    return lathe(p,128)
DOOR=_vault();WALL=mesh7(*bevprism([sg.box(-7,-6,7,9).difference(sg.Point(0,0).buffer(2.52,quad_segs=48))],.7,.09,4,40));FRM=lathe([(2.50,-.2),(2.50,.40)]+arcp(2.56,.40,.06,math.pi,math.pi/2,4)+[(2.86,.46)]+arcp(2.86,.40,.06,math.pi/2,0,4)+[(2.92,.1)],128)
BOLT=cylz(.155,.95,.04,40);RIV=cylz(.085,.14,.03,24);SPK=cylz(.075,1.0,.02,24)
C3a=Line(HEAD,'ЗАЩИТА',width=600,sy=1.42);C3b=Line(HEAD,'ОТ ВЗЛОМА',width=760,sy=1.42);WHL=dict(a=1.02,b=1.02,n=2.,rx=.115,rz=.12,m=2.2)
def sc_C3(S,nxt=True):
    t=S.t;a=t-22.16;hit=23.42;gone=t>hit;out=ei(seg(t,23.76,23.98),2.8);c=Cam((-1.7+.55*a,2.35,14.6-.55*a),(0,2.18,0),32);cy=1.62
    turn=eio(seg(t,22.72,23.40),2.4)*math.pi*1.5;k=expio(seg(t,23.36,23.62));p=ringp(k,WHL,R0);sp=k*2*math.pi+settle(t,23.60,2.6,6.)*.14;zx=mix(0,-.84,eio(seg(t,23.48,23.74),3))
    MR=T(zx*(1-out),cy+out*.5,mix(.62,1.5,k)*(1-out)+out*13.2)@Ry(sp)@Rz(turn*(1-k));bo=back(seg(t,hit-.05,hit+.16),2.2);MD_=T(0,cy,0);MT_=tenge(t,23.56,.98,.42,1.5,2.05)
    al=.62+.38*math.sin((t-22.2)*14.);st=VGRN if gone else VRED;S.envg=(1.+1.1*math.exp(-max(t-hit,0)/.10)) if gone else mix(1.,al*1.5,sm(t,22.76,22.9))
    pt=nxt and t>23.76;k2=1.
    if pt:k2=other(S,lambda q:sc_C4(q,False)).exp/1.2
    stl=(.42,.43,.45,1.);led=(.15,1.6,.75) if gone else (2.2*al,.10,.05)
    def things(q):
        if pt and q=='main':portal(S,c,MR,.62,1.06,2.5,k2)
        draw_ring(MR,**p)
        if k<.5:
            for i in range(3):met(SPK,MR@Rz(i*2.0944+.5)@T(.60,0,-.02)@Ry(math.pi/2)@Sc(1,1,.78*(1-k*2)+.001),(.7,.71,.73,1.),(.12,0,1.,0))
        met(DOOR,MD_@Rz(turn*.0),stl,(.26,.9,1.,0));met(FRM,MD_,(.50,.51,.53,1.),(.22,.6,1.,0));met(WALL,MD_@T(0,0,-.35),(.115,.118,.125,1.),(.42,0,1.,0))
        for i in range(12):
            an=i*math.pi/6+.26;met(BOLT,MD_@Rz(an)@T(1.96+.30*bo,0,.40)@Ry(math.pi/2),(.86,.87,.89,1.),(.09,0,1.,0));met(RIV,MD_@Rz(an+.26)@T(2.71,0,.46),(.62,.63,.65,1.),(.16,0,1.,0))
        for i in range(24):an=i*math.pi/12;met(RIV,MD_@Rz(an)@T(1.28,0,.13)@Sc(.42),(.1,.1,.1,1.),(.3,0,1.,0),tuple(x*(1.4 if ((i/24-t*1.3)%1<.3 or gone) else .12) for x in led))
        if t>23.56 and out<.35:met(TEN,MT_,(*ORG,.0),(.22,0,1.,0),clr=(0,0,0,1.))
    def sh():
        depth_ring(MR,**p);depth_mesh(DOOR,MD_)
        if t>23.56:depth_mesh(TEN,MT_)
        for i in range(12):depth_mesh(BOLT,MD_@Rz(i*math.pi/6+.26)@T(1.96+.30*bo,0,.40)@Ry(math.pi/2))
    st.k[1]=.9;st.pool=(0,2.5,3.2,.05+.05*(al if not gone else 1));st.pc=(.2,1.6,1.1) if gone else (2.2,.10,.06);st.render(S,c,things,sh,key=(-5.,7.,8.),focus=(0,1.7,0),size=3.9)
    sk_=settle(t,hit,9.,9.)*.02
    L=Look(bloom=.20,th=.6,N=30 if t>23.86 else 14 if (t<22.3 or 23.32<t<23.66 or t>23.75) else 7,exp=1.2,con=1.10,sat=1.12,vig=.36,grain=.032,ca=.008+abs(sk_)*.6,hal=.02)
    def ov(S):
        t=S.t;f=1-sm(t,23.84,23.92);scrim(160,250,920,640,.45*f,200.);words(C3a,t,[0],[22.14],420,a=f);words(C3b,t,[0,3],[22.62,22.78],420+C3b.cap+46,a=f)
    return c,L,ov

# ------------------------------------------------ 23.96-27.86  "Автоответчик, который отвечает даже когда вы спите, тоже ноль."
NM=Night(s0=(.014,.026,.070),s1=(.0025,.006,.022),mt=(.9,1.05,1.45),mk=(.40,.62,.75,1.6));NM.env=ENV_D
PHW,PHH=2.86,6.0
def _lock(c):
    p=skia.Paint(AntiAlias=True);p.setShader(skia.GradientShader.MakeLinear([(0,0),(0,1680)],[skia.Color(18,26,60),skia.Color(6,8,20)]));c.drawRoundRect(skia.Rect.MakeWH(800,1680),104,104,p)
    p=skia.Paint(AntiAlias=True);p.setShader(skia.GradientShader.MakeRadial((640,300),620,[skia.Color(66,84,170,150),skia.Color(66,84,170,0)]));c.drawRoundRect(skia.Rect.MakeWH(800,1680),104,104,p)
    rr(c,300,34,200,46,23,(2,2,5));sk(c,SUBB,'03:14',400,560,236,(236,240,255),al=.5,tr=-.01);sk(c,SUB,'Не беспокоить',428,650,46,(150,162,214),al=.5)
    m=skia.Path();m.addCircle(212,634,20);q=skia.Path();q.addCircle(222,627,17);c.drawPath(skia.Op(m,q,skia.PathOp.kDifference_PathOp),skia.Paint(Color=skia.Color(150,162,214),AntiAlias=True))
LOCK=ctex(800,1680,_lock);PHM=cardmesh(PHW+.10,PHH+.10,.42,.30,.05)
def bub(txt,w,h,col,tc,tm,tail,chk=False,sz=92):
    def d(c):
        rr(c,0,0,w,h,84,col)
        for i,l in enumerate(txt):sk(c,SUB,l,74,128+i*sz*1.22,sz,tc)
        sk(c,SUB,tm,w-(150 if chk else 70),h-46,52,tc,150,al=1.)
        if chk:
            p=skia.Paint(Color=skia.Color(90,210,255),AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=7,StrokeCap=skia.Paint.kRound_Cap,StrokeJoin=skia.Paint.kRound_Join)
            for o in(0,24):
                q=skia.Path();q.moveTo(w-128+o,h-62);q.lineTo(w-114+o,h-48);q.lineTo(w-86+o,h-80);c.drawPath(q,p)
    return ctex(w,h,d),cardmesh(w/440,h/440,84/440,.16,.045),(w/880,h/880)
B1T=bub(['Здравствуйте!','Сколько стоит','доставка?'],1000,470,(226,230,240),(8,10,18),'03:14',0)
B2T=bub(['Здравствуйте!','Вот цены и адрес.','Чем ещё помочь?'],1120,470,(20,150,88),(255,255,255),'03:14',1,True)
C4a=Line(HEAD,'АВТООТВЕТЧИК',width=880,sy=1.5);C4b=Line(HEAD,'ОТВЕЧАЕТ, ДАЖЕ',width=830,sy=1.45);C4c=Line(HEAD,'КОГДА ВЫ СПИТЕ',width=880,sy=1.5);DOTM=cardmesh(.19,.19,.09,.06,.02);TYPM=cardmesh(1.05,.50,.22,.16,.045)
def sc_C4(S,nxt=True):
    t=S.t;a=t-23.96;out=ei(seg(t,27.62,27.88),2.8);c=Cam((mix(1.35,-.75,sm(t,23.9,27.9)),1.75+.06*a,14.6-.22*a),(0,3.10,0),32,roll=.004*math.sin(a))
    k=expio(seg(t,26.92,27.44));p=dict(R0);p['rx']=mix(.075,.235,k);p['rz']=mix(.09,.27,k);p['a']=mix(1.05,.78,k);p['b']=mix(1.05,1.22,k);p['n']=mix(2.,2.5,k);sp=k*2*math.pi+settle(t,27.42,2.6,6.)*.14;zx=mix(0,-.84,eio(seg(t,27.36,27.64),3))
    MM=T(mix(1.95,zx,k)*(1-out)*(1 if k<1 else 1),mix(6.75-.10*a,1.62,k)+out*1.5,mix(-9.5,1.5,k)*(1-out)+out*13.6)@Ry(sp)@Sc(mix(1.25,1.,k));me_=(1-k);emi=(2.6*me_,2.75*me_,3.1*me_)
    b1=back(seg(t,24.30,24.62),1.5);b2=back(seg(t,25.16,25.48),1.5);up=eio(seg(t,25.08,25.44),2.6);bk=expo((t-26.94)/.5);ty=sm(t,24.80,24.92)*(1-sm(t,25.12,25.18))
    M1=T(-.62,2.34+.58*up+.03*math.sin(a*1.7),.95-bk*.7)@Ry(.20)@Rz(-.02)@Sc(max(b1,.001));M2=T(.52,1.78+.03*math.sin(a*1.6+2),1.35-bk*.9)@Ry(-.17)@Rz(.015)@Sc(max(b2,.001));M3=T(.95,1.80,1.35)@Ry(-.17)@Sc(max(ty,.001));MP_=T(0,PHH/2+.05,-.9)@Rx(-.02)
    S.SM=T(9,9,9);S.amb=(.006,.009,.020);S.nS=2;sc=.9
    S.L=[(np.array([0,3.,-.7]),np.array([0,0,1.]),1.35,2.8,np.array([.10,.13,.34])*sc,-1)]
    if t>24.3:S.L.append((M1[:3,3]+[0,0,.12],np.array([.2,-.1,.97]),1.1,.5,np.array([.55,.57,.62])*b1*.7,-1))
    if t>25.16:S.L.append((M2[:3,3]+[0,0,.12],np.array([-.17,-.1,.98]),1.2,.5,np.array([.05,.55,.28])*b2*1.5,-1))
    MT_=tenge(t,27.42,.98,.42,1.45,2.05);pt=nxt and t>27.62;k2=1.
    if pt:k2=other(S,lambda q:sc_C5(q,False)).exp/1.35;S.SM=T(9,9,9)
    def things(q):
        if pt and q=='main':portal(S,c,MM,.62,1.06,2.5,k2)
        card(PHM,MP_,(PHW/2,PHH/2),LOCK,(.05,.05,.06),(.12,.5,1.,1.35))
        if t>24.30:card(B1T[1],M1,B1T[2],B1T[0],(.75,.77,.82),(.35,.05,.35,.80))
        if ty>0:
            card(TYPM,M3,None,None,(.02,.30,.13),(.35,.12,.6,.9))
            for i in range(3):card(DOTM,M3@T(-.26+i*.26,.05*max(math.sin(t*16-i*.9),0),.12),None,None,(1,1,1),(.4,.1,.5,.9))
        if t>25.16:card(B2T[1],M2,B2T[2],B2T[0],(.02,.33,.15),(.35,.12,.6,1.15+1.2*math.exp(-max(t-25.4,0)/.12)*(t>25.4)))
        draw_ring(MM,**p,emi=emi,mt=(.035,0,1.+k*2.2,0))
        if t>27.42 and out<.35:met(TEN,MT_,(*ORG,.0),(.22,0,1.,0),emi=(.42,.15,.02),clr=(0,0,0,1.))
    NM.ring=(zx,2.4,.6+max(t-27.42,0)*9,1.5*math.exp(-max(t-27.42,0)/.16) if t>27.42 else 0.);NM.rc=(.6,.8,1.6)
    NM.render(S,c,things)
    L=Look(bloom=.20,glow=.0004,fog=(.006,22.,.05,1.1),fogc=(.010,.016,.040),N=30 if t>27.76 else 14 if (26.95<t<27.5 or t>27.6 or t<24.1) else 6,exp=1.35,con=1.08,sat=1.10,vig=.34,grain=.032,hal=.02)
    def ov(S):
        t=S.t;scrim(150,300,930,560,.30,200.,(0,.01,.04));words(C4a,t,[0],[23.94],430,a=1-sm(t,25.02,25.12),st=.018)
        f=1-sm(t,27.68,27.78);words(C4b,t,[0,10],[25.12,25.62],400,a=f);words(C4c,t,[0,6,9],[25.86,26.14,26.30],400+C4c.cap+48,a=f)
    return c,L,ov
from land import *
# ------------------------------------------------ 27.86-29.68  "Вы в Алматы? Сам приеду,"
C5a=Line(HEAD,'ВЫ В',width=230,sy=1.36);C5b=Line(HEAD,'САМ',width=470,sy=1.45);C5c=Line(HEAD,'ПРИЕДУ',width=760,sy=1.5)
PX,PZ=0.,1.6;PY=float(hgt(PX,PZ)[0])
def sc_C5(S,nxt=True):
    t=S.t;a=t-27.86;k=ei(seg(t,28.62,29.675),2.5);u=eo(seg(t,27.6,29.2),2.2)
    e0=np.array([mix(1.5,.40,u),mix(5.6,4.2,u),mix(15.6,13.0,u)]);t0=np.array([0,mix(2.6,1.9,u),-25.]);e1=np.array([.0,PY+.99,PZ+.42]);t1=np.array([0,PY+.98,PZ-5.]);c=Cam(mixv(e0,e1,k),mixv(t0,t1,eio(seg(t,28.70,29.50),2.4)),mix(38,33,k),near=.03)
    pd=ei(seg(t,28.26,28.50),2.2);by=(1-pd)*9+.32*abs(math.sin((t-28.50)*9))*math.exp(-(t-28.50)*5)*(t>28.5);big=mix(1.0,.62,k);sp=(1-eo(seg(t,28.3,29.3),2.5))*7.;MP_=T(PX,PY+1.62*big+by-.02,PZ)@Ry(sp)@Sc(big)
    pt=nxt and t>29.40;k2=1.
    if pt:k2=other(S,lambda q:sc_C5l(q,False)).exp/1.0
    def ex():
        if pt:portal(S,c,MP_@T(0,0,0),.40,.40,2.,k2);landu(P_lobj,(1.,.0085,0,S.t))
        if t>28.2:lobj(PINM,MP_,(1.,.30,.02),(1.,0,.10,0))
    w=max(t-28.50,0);rise=lambda i:-(1-back(seg(t,28.16+i*.035,28.52+i*.035),1.1))*13.-13.*ei(seg(t,28.70+abs(i-2.5)*.02,28.94+abs(i-2.5)*.02),2.2)
    land(S,c,rise,ex,rg=(PX,PZ,.3+w*7,1.6*math.exp(-w/.28) if t>28.5 else 0.))
    L=Look(bloom=.16,th=.8,N=24 if t>29.54 else 10 if (t<28. or t>28.75) else 7,exp=1.0,con=1.12,sat=1.12,vig=.30,grain=.028,hal=.02)
    def ov(S):
        t=S.t;words(C5a,t,[0,3],[27.90,28.06],385,a=1-sm(t,28.80,28.90),dur=.24)
        f=1-sm(t,29.50,29.60);scrim(200,260,880,640,.42*sm(t,28.8,29.0)*f,200.,(.05,.01,.03));words(C5b,t,[0],[28.88],430,a=f);words(C5c,t,[0],[29.16],430+C5c.cap+54,a=f)
    return c,L,ov

# ------------------------------------------------ 29.68-31.24  "сниму фото и видео."
C5d=Line(HEAD,'СНИМУ ФОТО',width=840,sy=1.48);C5e=Line(HEAD,'И ВИДЕО',width=640,sy=1.48);REC=Line(SUBB,'REC',size=46)
GRF=Studio(env_col((.014,.013,.016),(.05,.045,.06),(5.2,4.9,4.6),(3.8,1.5,.5),1.),(.020,.019,.022),(.040,.036,.044),(.010,.009,.012),.6,.6)
_br=[(1.86,-3.2)]
for i in range(26):z=-1.55+i*.052;_br+=[(1.86,z),(1.90,z+.012),(1.90,z+.034),(1.86,z+.046)]
BARL=lathe(_br+[(1.86,-.12),(1.86,.34)]+arcp(1.80,.34,.06,0,math.pi/2,5)+[(1.66,.40),(1.62,.36),(1.62,.30)],160);BARL2=lathe([(1.62,.34),(1.60,.30),(1.44,.29)],128)
_fn=[(1.44,.30)]
for i in range(9):r=1.44-i*.036;z=.30-i*.085;_fn+=[(r,z),(r,z-.055),(r-.036,z-.062)]
FUN=lathe(_fn+[(1.08,-.50),(1.04,-.62)],128)
def _dome(R,h,n=26):
    rs=(R*R+h*h)/(2*h);A=math.asin(R/rs);return lathe([(rs*math.sin(a),rs*math.cos(a)-rs+h) for a in np.linspace(1e-3,A,n)],96)
DOM=_dome(1.40,.34);DOM2=_dome(1.05,.26);PLT=mesh7(*bevprism([sg.Point(0,0).buffer(1.60,quad_segs=48).difference(sg.Point(0,0).buffer(1.44,quad_segs=48))],.03,.006,2,40))
def _etch(c):
    F=skia.Font(SUB.tf,58);F.setEdging(skia.Font.Edging.kAntiAlias);tx='ФОТО И ВИДЕО  •  888  •  АЛМАТЫ  •  ВЫЕЗД 0 ₸  •  '*2;w=[F.measureText(ch) for ch in tx];tot=sum(w);an=-math.pi/2
    for ch,q in zip(tx,w):
        a_=an+q/2/tot*2*math.pi;c.save();c.translate(1024+math.cos(a_)*952,1024+math.sin(a_)*952);c.rotate(math.degrees(a_)+90);c.drawString(ch,-q/2,20,F,skia.Paint(Color=skia.Color(226,226,232),AntiAlias=True));c.restore();an+=q/tot*2*math.pi
ETCH=ctex(2048,2048,_etch)
_bl=sg.Polygon([(0,-2.3),(1.6,-2.3),(1.6,2.3),(0,2.3)]);BLD=mesh7(*bevprism([_bl],.02,.006,1,40))
P_glz=prog('''in vec3 pos;in vec3 nor;in vec2 uv;uniform mat4 M;out vec3 P;out vec3 N;out vec3 L;void main(){vec4 w=M*vec4(pos,1.);P=w.xyz;N=mat3(M)*nor;L=pos;w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}''','''in vec3 P;in vec3 N;in vec3 L;out vec4 o;uniform vec4 ct;/*coating rgb, gain*/uniform float inv;
void main(){vec3 V=normalize(cam.xyz-P),n=normalize(N);if(dot(n,V)<0.)n=-n;vec3 R=reflect(-V,n);R.xy*=mix(1.,-1.,inv);float nv=max(dot(n,V),0.);float F=.05+.95*pow(1.-nv,5.);vec3 c=envm(R,.01)*(ct.rgb*ct.w*.16+F*.9);c+=ct.rgb*ct.w*.05*pow(1.-nv,1.5);o=vec4(c,0.);}''')
def glz(m,M,ct,inv=0.):
    fb=ctx.fbo;fb.depth_mask=False;ctx.enable(mgl.BLEND);ctx.blend_func=mgl.ONE,mgl.ONE;P_glz['M'].write(gl(M));setu(P_glz,ct=ct,inv=inv);m.draw(P_glz);fb.depth_mask=True;ctx.disable(mgl.BLEND)
def sc_C5l(S,nxt=True):
    t=S.t;a=t-29.68;out=ei(seg(t,30.98,31.24),2.6);snap=30.12
    c=Cam((mix(1.9,.35,eo(seg(t,29.5,30.9),2.2))*(1-out),2.10,mix(11.6,10.4,seg(t,29.5,31.2))-out*9.9),(0,2.02,0),32,near=.04,roll=.012*settle(t,snap,8,9))
    ap=mix(.30,.86,sm(t,29.62,29.95));ap=mix(ap,.02,seg(t,30.03,snap)) if t<snap else mix(.02,.62,eo(seg(t,snap+.03,30.34),2));ap=mix(ap,.90,eio(seg(t,30.86,31.10),2));ML_=T(0,2.0,0)@Ry(mix(-.42,0.,eo(seg(t,29.5,30.8),2.2))*(1-out))@Rx(.03*math.sin(a*2)*(1-out));zoomr=sm(t,30.45,30.95)*1.2
    pt=nxt and t>30.98;k2=1.;re=(.5+.5*math.cos((t-30.62)*9)) if t>30.60 else 0.
    if pt:k2=other(S,lambda q:sc_C6(q,False)).exp/1.15
    def things(q):
        if pt and q=='main':portal(S,c,ML_@T(0,0,-.66),ap+.06,ap+.06,2.,k2)
        draw_ring(ML_@T(0,0,.30),a=1.53,b=1.53,n=2.,rx=.10,rz=.13,m=2.4,base=(.96,.96,.97,1.),mt=(.03,0,1.15,0))
        met(BARL,ML_@Rz(zoomr),(.055,.055,.06,1.),(.30,0,1.,0));met(BARL2,ML_,(.02,.02,.022,0.),(.4,0,1.,0));met(FUN,ML_,(.035,.034,.038,.6),(.34,0,.9,0))
        draw_ring(ML_@T(0,0,-.05),a=1.885,b=1.885,n=2.,rx=.03,rz=.07,m=3,base=(*ORG,.0),mt=(.2,0,1.,0),emi=(.35,.12,.01),clr=(0,0,0,1))
        for i in range(9):met(BLD,ML_@Rz(i*2*math.pi/9+ap*.9)@T(ap,0,-.64-.004*i)@Ry(-.035)@Sc((1.17-ap)/1.6,math.sqrt(1.34-ap*ap)/2.3,1.),(.10,.10,.108,.9),(.30,0,1.,0))
        card(PLT,ML_@T(0,0,.335),(1.60+.0,1.60),ETCH,(.02,.02,.022),(.45,1.,.6,.55),1.)
        if q=='main':
            if not pt:glz(DOM2,ML_@T(0,0,-.55),(.25,1.,.55,1.6),1.);glz(DOM2,ML_@T(0,0,-.28)@Sc(.8,.8,-1.),(1.,.35,.75,1.2),0.)
            glz(DOM,ML_@T(0,0,-.02),(.62,.45,1.,1.5*(1-out)),0.)
    def sh():depth_mesh(BARL,ML_)
    GRF.pool=(0,1.5,4.,.10);GRF.pc=(1.,.5,.2);GRF.k[1]=.8;GRF.render(S,c,things,sh,key=(-4.,7.,8.),focus=(0,1.7,0),size=3.6)
    fl=math.exp(-max(t-snap,0)/.085)*(t>snap-.004)
    L=Look(bloom=.20,th=.6,N=26 if t>31.12 else 12 if (t<29.9 or abs(t-snap)<.12 or t>30.95) else 7,exp=1.25,con=1.10,sat=1.10,vig=.36,grain=.032,ca=.010,hal=.02,flash=(1.,.985,.96,.96*fl))
    def ov(S):
        t=S.t;f=1-sm(t,31.06,31.14);scrim(200,250,880,650,.45*f*(1-fl),160.);co=mixv((1,1,1),(.05,.05,.06),fl);words(C5d,t,[0,6],[29.66,30.10],425,a=f,col=co);words(C5e,t,[0,2],[30.48,30.62],425+C5e.cap+50,a=f)
        if t>30.60:
            k=eo(seg(t,30.60,30.85),3)*f;q=1.12-.12*k
            for sx in(-1,1):
                for sy in(-1,1):x=540+sx*430*q;y=1130+sy*400*q;panel(x-sx*36,y,78,7,3,(1,1,1,.95),None,(0,0,0,0),0,0,k);panel(x,y-sy*36,7,78,3,(1,1,1,.95),None,(0,0,0,0),0,0,k)
            panel(178,1482,30,30,15,(1.,.12,.10,1.),None,(0,0,0,0),0,0,k*(.35+.65*re),glow=(1.,.1,.08,.7));glyphs(REC,206,1498,(1,1,1),k)
    return c,L,ov
# ------------------------------------------------ 31.24-32.84  "Ха, да, тоже ноль."
ORW=Studio(env_bright((.95,.55,.32),(.90,.26,.05),(3.,3.,3.),1.),(.86,.150,.010),(.94,.190,.016),(.66,.085,.006),.50,.55)
C6a=Line(HEAD,'ХА,',width=300,sy=1.5);C6b=Line(HEAD,'ДА.',width=310,sy=1.5);C6c=Line(HEAD,'ТОЖЕ',width=400,sy=1.5);C6d=Line(HEAD,'НОЛЬ',width=430,sy=1.5)
def tpath(x,y,s,sy=1.):
    """tenge sign as a path: x left, y baseline, s height"""
    p=skia.Path()
    for P in _J['tenge'][0]:
        for G in(P.geoms if hasattr(P,'geoms') else [P]):
            for r in [G.exterior]+list(G.interiors):
                q=np.array(r.coords);p.moveTo(x+q[0,0]*s,y-q[0,1]*s*sy)
                for a,b in q[1:]:p.lineTo(x+a*s,y-b*s*sy)
                p.close()
    p.setFillType(skia.PathFillType.kEvenOdd);return p
_tb_=so.unary_union([p for p in _J['tenge'][0]]).bounds;TKW=_tb_[2]-_tb_[0];TKX=_tb_[0];TKY=_tb_[1];TKH=_tb_[3]-_tb_[1]
def zten(c,x,y,h,col,al=1.,star=False):
    """0 + tenge, right edge at x, baseline y, cap height h"""
    sz=h/(HEAD.cap*1.35);pt=skia.Paint(Color=skia.Color(*col),AntiAlias=True);w=HEAD.shape('0')[1]*sz;tw=TKW*h/TKH;sw=HEAD.shape('*')[1]*sz if star else 0;x0=x-(w+tw+h*.16+sw)*al;sk(c,HEAD,'0',x0,y,sz,col,sy=1.35);s=h/TKH;c.drawPath(tpath(x0+w+h*.16-TKX*s,y+TKY*s,s),pt)
    if star:sk(c,HEAD,'*',x0+w+tw+h*.18,y,sz,col,sy=1.35)
ITM=['САЙТ','GOOGLE','ЗАЩИТА','АВТООТВЕТЧИК','ФОТО И ВИДЕО'];RLEN=1660;IY,IP=372,140;TY=IY+5*IP-62
def _rcp(c):
    ink=(24,24,30);p=skia.Path();p.moveTo(0,26)
    for i in range(26):p.lineTo((i+.5)*1000/26,2);p.lineTo((i+1)*1000/26,26)
    p.lineTo(1000,RLEN);p.lineTo(0,RLEN);p.close();c.drawPath(p,skia.Paint(Color=skia.Color(250,249,245),AntiAlias=True))
    sk(c,HEAD,'ВАШ ЧЕК',500,184,140,ink,al=.5,sy=1.2);dash=skia.Paint(Color=skia.Color(*ink),AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=5,PathEffect=skia.DashPathEffect.Make([18,16],0))
    c.drawLine(64,226,936,226,dash)
    for i,n in enumerate(ITM):
        y=IY+i*IP;w=sk(c,HEAD,n,64,y,128,ink,sy=1.18);zten(c,936,y,100,ink);x=64+w+28
        while x<936-232:c.drawCircle(x,y-6,4.5,skia.Paint(Color=skia.Color(150,150,152),AntiAlias=True));x+=24
    rr(c,40,TY,920,300,34,ink);sk(c,HEAD,'ИТОГО',84,TY+226,212,(250,249,245),sy=1.18);zten(c,934,TY+226,176,(255,132,20),star=True)
RCP=ctex(1000,RLEN,_rcp);RW_=2.72;RH_=RW_*RLEN/1000
class Paper:
    def __init__(s,n=90):s.n=n;i=np.arange(n-1)*2;s.m=Mesh(np.zeros((2*n,8)),np.concatenate([np.stack([i,i+1,i+3],1),np.stack([i,i+3,i+2],1)]),dyn=True)
    def set(s,p,t,x0,y0,z0):
        """p = printed length; the strip climbs out of the slot, leans back and waves"""
        u=np.linspace(0,1,s.n)*p;f=.10*np.sin(u*1.25-t*5.2)*np.clip(u/1.6,0,1)+.035*u**1.7*.9;z=z0-f*.75;y=y0+u*.985;dz=np.gradient(z,u+1e-9*np.arange(s.n));N=np.stack([0*u,-dz,np.ones_like(u)],1);N/=np.linalg.norm(N,axis=1,keepdims=True);A=np.zeros((2*s.n,8));A[0::2,0]=x0-RW_/2;A[1::2,0]=x0+RW_/2;A[0::2,1]=A[1::2,1]=y;A[0::2,2]=A[1::2,2]=z;A[0::2,3:6]=A[1::2,3:6]=N;v=(p-u)/RH_;A[1::2,6]=1;A[0::2,7]=A[1::2,7]=v;s.m.v.orphan();s.m.v.write(A.astype('f4').tobytes())
PAP=Paper()
P_pap=prog('''in vec3 pos;in vec3 nor;in vec2 uv;out vec3 P;out vec3 N;out vec2 U;void main(){P=pos;N=nor;U=uv;vec3 q=P;q.y*=env.w;gl_Position=VP*vec4(q,1.);gl_ClipDistance[0]=P.y+.003;}''','''in vec3 P;in vec3 N;in vec2 U;out vec4 o;layout(binding=7) uniform sampler2D T;void main(){vec4 t=texture(T,U);if(t.a<.5||U.y>1.)discard;vec3 n=normalize(N),kl=normalize(vec3(-.45,.75,.55));float D=length(cam.xyz-P);vec3 c=lin(t.rgb)*(envm(n,.95)*.62+max(dot(n,kl),0.)*shad(P)*1.05)*(1.+.9*n.y);o=vec4(c,env.w<0.?P.y:D);}''')
def feed(t):
    """how much of the receipt is out: one jerk per line"""
    st=[(31.16,.32),(31.32,.42),(31.50,.51),(31.66,.60),(31.84,.69),(32.03,.775),(32.38,1.0)];v=0.;pv=.0
    for q,p in st:v+=(p-pv)*eo(seg(t,q,q+.12),2.2);pv=p
    return v
def sc_C6(S,nxt=True):
    t=S.t;a=t-31.24;c=Cam((mix(-.9,.55,eo(seg(t,31.0,32.8),2)),2.75,14.4-.5*a),(0,2.74,0),32,roll=.010*settle(t,32.44,7,8));p=feed(t)*(TY+300+318)/1000*RW_;kick=settle(t,32.44,5,8)*.10
    MR=T(0,.60-kick*.6,.9)@Rx(-.10);q_=dict(a=1.62,b=.40,n=5.,rx=.16,rz=.42,m=3.)
    PAP.set(max(p,.02),t,0.,.26,.80)
    def things(q):draw_ring(MR,**q_,flr=(.86,.150,.010,.8));card(SLOTM,MR@T(0,0,.03),None,None,(.02,.02,.022),(.4,.8,1.,0.));RCP.use(7);PAP.m.draw(P_pap)
    def sh():depth_ring(MR,**q_);P_dep['M'].write(gl(np.eye(4)));PAP.m.draw(P_dep)
    ORW.render(S,c,things,sh,focus=(0,1.8,0),size=4.2)
    L=Look(bloom=.10,th=.9,N=10 if t<31.4 or 32.3<t<32.6 else 7,exp=1.15,con=1.08,sat=1.12,vig=.22,grain=.028,ca=.006,hal=.01)
    def ov(S):
        t=S.t;y=440;s1=1-sm(t,31.96,32.03)
        head(C6a,t,31.22,y,BLKT,x=352,a=s1);head(C6b,t,31.54,y,BLKT,x=716,a=s1);head(C6c,t,32.03,y,BLKT,x=300);head(C6d,t,32.39,y,(1,1,1),x=744,amp=1.0)
    return c,L,ov
SLOTM=cardmesh(3.1,.64,.30,.16,.04)

# ================================================================ a wall of cubes: every face is another design
WN='chasy_0 maestro_0 sapfir_0 talyat_0 teplo_0 tur_0 parfum_0 prokat_0 raihotel_0 spa_0 zoloto_0'.split();WL={n:i for i,n in enumerate(WN)}
MON='ЯНВ ФЕВ МАР АПР МАЙ ИЮН ИЮЛ АВГ СЕН ОКТ НОЯ ДЕК'.split()
def _cal(b):
    su=skia.Surface(1080,1920);c=su.getCanvas();c.clear(skia.Color(20,20,24) if not b else skia.Color(255,122,14));ln=skia.Paint(Color=skia.Color(52,52,60) if not b else skia.Color(214,92,2),StrokeWidth=5)
    for i in range(12):
        x,y=(i%3)*360,(i//3)*480
        if b:sk(c,HEAD,MON[i],x+180,y+128,96,(120,44,0),al=.5,sy=1.2);zten(c,x+180,y+376,196,(18,14,12),al=.5)
        else:sk(c,HEAD,MON[i],x+180,y+306,186,(236,236,240),al=.5,sy=1.25)
    for i in(1,2):c.drawLine(i*360,0,i*360,1920,ln)
    for i in(1,2,3):c.drawLine(0,i*480,1080,i*480,ln)
    return cv2.cvtColor(su.makeImageSnapshot().toarray(),cv2.COLOR_BGRA2RGB)
def _wall():
    a=[cv2.resize(cv2.imread(f'shots/{n}.jpg')[:1387,:,::-1],(1080,1920),interpolation=cv2.INTER_LANCZOS4) for n in WN]+[_cal(0),_cal(1)];t=ctx.texture_array((1080,1920,len(a)),3,np.ascontiguousarray(np.stack(a)).tobytes(),alignment=1);t.build_mipmaps();t.filter=(mgl.LINEAR_MIPMAP_LINEAR,mgl.LINEAR);t.repeat_x=t.repeat_y=False;t.anisotropy=8.;return t
WLT=_wall();WCA,WCB=len(WN),len(WN)+1;CQ=.40 # cube size in the world: 9 x 16 cubes = 3.6 x 6.4
P_cub=prog('''in vec3 s;in vec3 n;in vec4 i0;/*col,row,turn,push*/in vec4 i1;/*layA,layB,grey,twist*/uniform mat4 M;uniform float q;uniform float rd;out vec3 P;out vec3 N;out vec3 L;out vec3 ln;flat out vec4 I0;flat out vec4 I1;
void main(){vec3 lp=s*(.5-rd)+n*rd;L=lp;ln=n;float a=i0.z*1.5707963,c=cos(a),k=sin(a);mat3 X=mat3(1,0,0,0,c,k,0,-k,c);float b=i1.w;mat3 Y=mat3(cos(b),0,-sin(b),0,1,0,sin(b),0,cos(b));vec3 v=Y*(X*lp);v+=vec3(i0.x-4.,7.5-i0.y,i0.w);vec4 w=M*vec4(v*q,1.);P=w.xyz;N=mat3(M)*(Y*(X*n));I0=i0;I1=i1;w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}''','''in vec3 P;in vec3 N;in vec3 L;in vec3 ln;flat in vec4 I0;flat in vec4 I1;out vec4 o;layout(binding=5) uniform sampler2DArray W;layout(binding=7) uniform sampler2D pT;uniform vec4 fx;/*screen glow, edge, warm flash, env*/uniform mat4 M0;
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);float D=length(eye-P);vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);float la=-9.;vec2 u=vec2(0.);if(ln.z>.9){la=I1.x;u=L.xy;}else if(ln.y>.9){la=I1.y;u=vec2(L.x,-L.z);}
 vec3 a=vec3(.030,.031,.035);float e=0.;if(la>-1.5){vec2 uv=vec2(I0.x+.5+u.x,I0.y+.5-u.y)/vec2(9.,16.);if(la>=0.)a=lin(texture(W,vec3(uv,la)).rgb);else{vec4 q=M0*vec4(vec3(I0.x-4.+u.x,7.5-I0.y+u.y,.5)*.4,1.);a=textureLod(pT,q.xy/q.w*.5+.5,0.).rgb;}e=1.;float g=dot(a,vec3(.25,.6,.15));a=mix(a,vec3(g)*vec3(1.05,.55,.50)*.55,I1.z);}
 vec3 kl=normalize(vec3(-.40,.55,.73));float d=max(dot(n,kl),0.);vec3 c=a*(e>0.?fx.x*(.16+1.15*pow(max(n.z,0.),2.)):0.)+a*(1.-e*.86)*(envm(n,.9)*.7+d*shad(P))*fx.w;c+=envm(R,.10)*fx.w*(.04+.96*pow(1.-nv,5.))*(e>0.?.55:1.);c+=vec3(1.,.42,.08)*fx.z*(e>0.?.5:1.);o=vec4(c,env.w<0.?P.y:D);}''')
P_cubd=prog('''in vec3 s;in vec3 n;in vec4 i0;in vec4 i1;uniform mat4 M;uniform float q;void main(){vec3 lp=s*.5;float a=i0.z*1.5707963,c=cos(a),k=sin(a);mat3 X=mat3(1,0,0,0,c,k,0,-k,c);vec3 v=X*lp+vec3(i0.x-4.,7.5-i0.y,i0.w);gl_Position=SM*M*vec4(v*q,1.);}''','out vec4 o;void main(){o=vec4(1.);}',False)
_cb2=ctx.buffer(reserve=144*32,dynamic=True);_cva=ctx.vertex_array(P_cub,[(RBV,'3f 3f','s','n'),(_cb2,'4f 4f/i','i0','i1')],RBI,index_element_size=4);_cvd=ctx.vertex_array(P_cubd,[(RBV,'3f 12x','s'),(_cb2,'4f 16x/i','i0')],RBI,index_element_size=4)
_I,_R=np.meshgrid(np.arange(9),np.arange(16));CCOL,CROW=_I.ravel().astype('f8'),_R.ravel().astype('f8');_g=np.random.default_rng(2);CRN=_g.random(144);CR2=_g.random(144)
def turnf(x):x=np.clip(x,0,1);return np.where(x<.5,4*x**3,1-np.power(-2*x+2,3)/2)+.10*np.sin(np.clip((x-.62)/.38,0,1)*np.pi*2)*np.clip((x-.62)/.38,0,1)*(x<1)
def waves(t,W):
    """W: list of (start, seconds per cube, spread, mode, layer) -> turns and the two pictures of every cube"""
    n=144;A=np.full(n,float(W[0]));B=A.copy();T_=np.zeros(n);P=np.zeros(n)
    for (t0,d,sp,mode,lay) in W[1:]:
        if mode=='diag':q=(CCOL/8+CROW/15)/2
        elif mode=='up':q=1-CROW/15
        elif mode=='down':q=CROW/15
        elif mode=='mid':q=np.hypot((CCOL-4)/4.2,(CROW-7.5)/8.5)/1.38
        elif mode=='rnd':q=CRN
        elif mode=='mon':q=((CROW//4)*3+CCOL//3)/11.
        else:q=CCOL/8
        x=(t-t0-(q+.06*CR2*(mode!='mon'))*sp)/d;on=x>0;fin=x>=1
        A=np.where(on&~fin,B,np.where(fin,lay,A));Bn=np.where(on,lay,B);T_=np.where(on,np.where(fin,0.,turnf(x)),T_);P=np.where(on,np.where(fin,0.,np.sin(np.clip(x,0,1)*np.pi)*.55),P);B=Bn
    return T_,A,B,P
def cubes(M,q=CQ,rd=.045,fx=(1.05,1,0,1.),M0=None):
    P_cub['M'].write(gl(M));'M0' in P_cub and P_cub['M0'].write(gl(M if M0 is None else M0));setu(P_cub,q=q,rd=rd,fx=fx);WLT.use(5);ptT.use(7);_cva.render(mgl.TRIANGLES,instances=144)
def cubesd(M,q=CQ):P_cubd['M'].write(gl(M));setu(P_cubd,q=q);_cvd.render(mgl.TRIANGLES,instances=144)
W1_=[-1,(32.80,.36,.34,'diag',WL['chasy_0']),(33.80,.34,.40,'diag',WL['maestro_0']),(36.20,.30,.34,'mid',WL['sapfir_0']),(36.86,.24,.26,'side',WL['talyat_0']),(37.24,.22,.24,'up',WL['teplo_0']),(37.58,.20,.22,'diag',WL['tur_0']),(37.88,.18,.20,'down',WL['parfum_0']),(38.14,.16,.16,'side',WL['prokat_0']),(38.42,.30,.14,'mid',WL['zoloto_0'])]
NOPE=Line(HEAD,'НЕ ПОНРАВИТСЯ?',width=900,sy=1.5);REDO=Line(HEAD,'ПЕРЕДЕЛАЮ.',width=860,sy=1.55);NOPE2=Line(HEAD,'ОПЯТЬ НЕ ТО?',width=880,sy=1.5);REDO2=Line(HEAD,'ЕЩЁ РАЗ ПЕРЕДЕЛАЮ',width=930,sy=1.55);TILL=Line(HEAD,'ПОКА САМИ НЕ СКАЖЕТЕ:',width=930,sy=1.55);MINE=Line(HEAD,'«ВОТ ЭТО МОЁ!»',width=930,sy=1.6)
def wallcam(t,y=3.35):
    k=eo(seg(t,32.86,33.7),2.4);an=.26*math.sin((t-32.9)*.62)*k;d=mix(11.17,16.4,k);c=Cam((math.sin(an)*d,mix(3.2,y+.1,k),math.cos(an)*d+.2),(0,mix(3.2,y,k),.2),32);return c,k
def sc_C7(S,nxt=True):
    t=S.t;c,k=wallcam(t,3.95);fst=t<33.62
    if fst:other(S,lambda q:sc_C6(q,False))
    T_,A,B,Pu=waves(t,W1_);gy=np.zeros(144);tw=np.zeros(144)
    for t0,t1 in((33.16,33.80),(34.92,36.20)):
        s_=sm(t,t0,t0+.12)*(1-sm(t,t1-.02,t1+.10));gy=np.maximum(gy,s_*(.62+.38*(CRN>.3)));j=s_*np.exp(-np.maximum(t-t0,0)/.22);Pu=Pu+j*(.9*CR2*(CRN>.45))*np.abs(np.sin((t-t0)*11));tw+=j*.35*np.sin((t-t0)*46+CRN*6)
        Pu=Pu-s_*.55*(CR2>.80)
    hit=max(t-38.62,0);w=math.exp(-hit/.16)*(t>38.62);Pu=Pu+w*.5*np.exp(-((np.hypot(CCOL-4,CROW-7.5)-hit*34)/1.8)**2)
    _cb2.orphan();_cb2.write(np.stack([CCOL,CROW,T_,Pu,A,B,gy,tw],1).astype('f4').tobytes());sc=1+.03*w;M=T(0,3.2,0)@Sc(sc)
    c0,_=wallcam(32.,3.95);M0=c0.P()@c0.V()@T(0,3.2,0);ST1.rg=(0,0,.5+hit*10,-.5*w)
    def things(q):cubes(M,fx=(1.04,1,.35*w,1.),M0=M0)
    ST1.render(S,c,things,lambda:cubesd(M),focus=(0,2.6,0),size=5.2)
    L=Look(bloom=.10+.12*w,th=.9,N=7,exp=1.02,con=1.10,sat=1.12,vig=.22,grain=.028,ca=.006+.01*w,hal=.01)
    def ov(S):
        t=S.t;y=428
        def ln(L,st,ti,t1,col=BLKT,**k):words(L,t,st,ti,y,a=1-sm(t,t1-.07,t1),col=col,dur=.26,**k)
        if t<33.86:ln(NOPE,[0,3],[32.90,33.04],33.82)
        elif t<34.70:ln(REDO,[0],[33.80],34.68)
        elif t<35.70:ln(NOPE2,[0,6,9],[34.68,34.99,35.15],35.68)
        elif t<36.96:ln(REDO2,[0,4,8],[35.68,36.03,36.23],36.95)
        elif t<38.46:ln(TILL,[0,5,10,13],[36.95,37.31,37.59,37.79],38.44)
        else:
            f=1-sm(t,39.66,39.76);k=expo((t-38.47)/.24);glyphs(MINE,540,y,BLKT,sm(t,38.46,38.50)*f,s=1+.5*(1-k)+.05*math.exp(-max(t-38.87,0)/.10)*(t>38.87),align=.5,per=lambda i,n:dict(col=(.96,.34,.0)) if 9<=MINE.c[i]<=12 else {})
    return c,L,ov

# ------------------------------------------------ 39.76-42.86  "И за сайт ничего не платите каждый месяц."
W2_=[WL['zoloto_0'],(39.70,.34,.40,'diag',WCA),(40.98,.34,1.22,'mon',WCB)]
P1L=Line(HEAD,'И ЗА САЙТ',width=700,sy=1.5);P2L=Line(HEAD,'НИЧЕГО НЕ ПЛАТИТЕ',width=930,sy=1.6);P3L=Line(HEAD,'КАЖДЫЙ МЕСЯЦ',width=900,sy=1.5)
def sc_C8(S,nxt=True):
    t=S.t;c,k=wallcam(t,3.95);T_,A,B,Pu=waves(t,W2_);pu=0*Pu
    for m in range(12):
        t0=40.98+m/11*1.22+.30;w=math.exp(-max(t-t0,0)/.10)*(t>t0);pu+=((CROW//4)*3+CCOL//3==m)*w*.35
    _cb2.orphan();_cb2.write(np.stack([CCOL,CROW,T_,Pu+pu,A,B,0*T_,0*T_],1).astype('f4').tobytes());M=T(0,3.2,0);ST1.rg=(0,0,1,0)
    def things(q):cubes(M,fx=(1.04,1,.0,1.))
    ST1.render(S,c,things,lambda:cubesd(M),focus=(0,2.6,0),size=5.2)
    L=Look(bloom=.10,th=.9,N=7,exp=1.02,con=1.10,sat=1.12,vig=.22,grain=.028,ca=.006,hal=.01)
    def ov(S):
        t=S.t;y=424
        for L_,st,ti,t1 in((P1L,[0,2,5],[39.79,39.95,40.15],40.62),(P2L,[0,7,10],[40.63,41.11,41.31],41.84),(P3L,[0,7],[41.86,42.27],99.)):
            if ti[0]-.02<t<t1:words(L_,t,st,ti,y,a=1-sm(t,t1-.07,t1),col=BLKT,dur=.26)
    return c,L,ov
