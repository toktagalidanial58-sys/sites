from sC import *
from sB import NB,aim,crowd,dcrowd,CRW,words,pill,ICO,NEAR,ME
CRA=[People('lo',44),People('lf',44),People('lm',44)]
ND=Night(s0=(.0035,.0045,.0075),s1=(.0005,.0007,.0015),mk=(1.,.3,0.,.0),fl=(.92,.26,.10,.9))
AMB_=(1.,.45,.10)
# ------------------------------------------------ 42.86-43.92  "Где подвох?"
D1a=Line(HEAD,'ГДЕ ПОДВОХ?',width=900,sy=1.55)
def sc_D1(S,nxt=True):
    t=S.t;a=t-42.86;c=Cam((.35-.2*a,1.25,12.2-.5*a),(0,2.55,0),32);on=flick(t,42.90,(0,.05,.09,.16),(1.,.1,.7,1.));O,Q,sp=aim(S,(-1.2,13.,3.6),(0,1.0,0),2.05,1.8*on,(1.,.90,.76),.5)
    M=T(0,1.88+.04*math.sin(a*2),0)@Ry(.55*math.sin(a*1.3-.35))@Rx(.05)@Sc(2.75)@T(0,0,0);S.amb=(.002,.0025,.004);S.nS=0
    def things(q):
        P_std['M'].write(gl(M));setu(P_std,base=(.95,.30,.035,.35),mat_=(.20,0,0,1),emi=(.030*on,.008*on,.0),occ=1.);STAR.draw(P_std)
        if q=='main':SPR.draw(motes(t,c,(1.,.85,.6),1.1*on))
    ND.render(S,c,things,lambda:depth_mesh(STAR,M))
    L=Look(glow=0.,fog=(.004,18.,.018,1.),fogc=(.004,.005,.008),beams=[(O,Q,sp,.0095*on)],bloom=.26,N=6,exp=1.5,con=1.08,sat=1.12,vig=.40,grain=.036,hal=.03,flash=(0,0,0,1-sm(t,42.86,42.89)))
    def ov(S):words(D1a,S.t,[0,4],[42.88,43.11],470,a=1-sm(S.t,43.84,43.92))
    return c,L,ov
# ------------------------------------------------ 43.92-47.80  "Говорю честно: сайт бесплатный, если реклама в Google у меня."
RR=1.62
def _coin(c):
    c.save();c.clipRect(skia.Rect.MakeXYWH(0,0,800,1600));shot(c,'zoloto_0',110,60,690,1242);p=skia.Paint();p.setShader(skia.GradientShader.MakeLinear([(0,640),(0,940)],[skia.Color(8,6,4,0),skia.Color(8,6,4,245)]));c.drawRect(skia.Rect.MakeXYWH(0,640,800,960),p);c.restore()
    rr(c,800,0,800,1600,0,(246,248,252));p=skia.Paint();p.setShader(skia.GradientShader.MakeLinear([(800,0),(1600,1600)],[skia.Color(52,116,255),skia.Color(12,46,190)]));c.drawRect(skia.Rect.MakeXYWH(800,0,800,1600),p)
    rr(c,860,330,900,150,75,(255,255,255));q=skia.Paint(Color=skia.Color(40,60,110),AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=14,StrokeCap=skia.Paint.kRound_Cap);c.drawCircle(940,399,27,q);c.drawLine(960,420,982,442,q);sk(c,SUB,'ваша услуга',1016,427,74,(24,34,60))
    for i,(w1,w2) in enumerate(((430,560),)):
        y=530+i*250;rr(c,860,y,860,210,34,(255,255,255) if i==0 else (120,160,255),255 if i==0 else 90)
        if i==0:rr(c,896,y+34,176,54,14,(255,132,20));sk(c,SUBB,'Реклама',984,y+74,36,(255,255,255),al=.5);sk(c,SUBB,'Ваш сайт',896,y+162,78,(18,40,150))
        else:rr(c,896,y+50,w1,34,17,(255,255,255),150);rr(c,896,y+116,w2,28,14,(255,255,255),110)
    sk(c,HEAD,'САЙТ',428,1130,306,(255,255,255),al=.5,sy=1.2);sk(c,HEAD,'РЕКЛАМА',1166,1130,200,(255,255,255),al=.5,sy=1.5)
COIN=ctex(1600,1600,_coin);_cr=sg.Point(0,0).buffer(RR-.06,quad_segs=64);HLF=[mesh7(*bevprism([_cr.intersection(b)],.16,.03,3,40)) for b in(sg.box(-9,-9,-.004,9),sg.box(.004,-9,9,9))];CAPM=cylz(1.,.02,.005,40)
def halves(q,ML,MR_,on,sc=1.,emi=0.,mr=(.035,0.,1.,0.),fr=(0,0,0,0),R=RR,rx=.15,rz=.20):
    for i,M in enumerate((ML,MR_)):
        draw_ring(M,a=R+rx*.7,b=R+rx*.7,n=2.,rx=rx,rz=rz,m=2.6,arc=.5,arc0=math.pi/2 if i==0 else -math.pi/2,mt=mr,emi=tuple(x*emi for x in AMB_),flr=fr)
        for s_ in(-1,1):met(CAPM,M@T(0,s_*(R+rx*.7),0)@Ry(math.pi/2)@Sc(rz,rx,1),(.9,.6,.3,1.),(.1,0,1.,0),tuple(x*(.6+emi) for x in AMB_))
        if on is not None:card(HLF[i],M,(RR,RR),COIN,(.1,.1,.11),(.10,.45,1.,on[i]))
D2a=Line(HEAD,'ГОВОРЮ ЧЕСТНО:',width=880,sy=1.5);D2b=Line(HEAD,'САЙТ БЕСПЛАТНЫЙ,',width=880,sy=1.5);D2c=Line(HEAD,'ЕСЛИ РЕКЛАМА',width=700,sy=1.42);D2d=Line(HEAD,'В GOOGLE У МЕНЯ.',width=880,sy=1.5)
def sc_D2(S,nxt=True):
    t=S.t;a=t-43.92;c=Cam((-.55+.28*a,2.0,14.8-.42*a),(0,3.08,0),32,roll=.010*settle(t,47.36,7,7));g1=eo(seg(t,44.0,44.9),3);g2=eo(seg(t,45.96,46.6),3);j=ei(seg(t,46.95,47.34),3.2);w=max(t-47.34,0);hit=math.exp(-w/.14)*(t>47.34)
    xl=mix(-5.6,.62,g1);xl=mix(xl,-.34,eio(seg(t,45.86,46.5),2.4));xl=mix(xl,0,j)-.05*hit;xr=mix(6.2,.38,g2);xr=mix(xr,0,j)+.05*hit;y0=1.86+.02*math.sin(a*2)*(1-j);ML=T(xl,y0,0)@Ry(mix(1.1,.30,g1)*(1-j))@Rz(.05*(1-j));MR_=T(xr,y0,0)@Ry(mix(-1.3,-.34,g2)*(1-j))@Rz(-.05*(1-j))
    o1=1.05*sm(t,44.86,45.05)*(1+1.2*math.exp(-max(t-44.95,0)/.12)*(t>44.95))+.05;o2=1.0*sm(t,46.24,46.40)*(1+1.2*math.exp(-max(t-46.34,0)/.12)*(t>46.34))+.05;o1+=1.6*hit;o2+=1.6*hit
    O,Q,sp=aim(S,(-1.5,13.,5.),(0,1.0,0),3.6,.55,(1.,.92,.82),.4);S.amb=(.003,.0035,.006);S.nS=0
    S.L=[(ML[:3,3]+[-.6,0,.25],np.array([-.25,0,.97]),.75,1.3,np.array([.42,.27,.12])*o1,-1),(MR_[:3,3]+[.6,0,.25],np.array([.25,0,.97]),.75,1.3,np.array([.10,.22,.95])*o2,-1)]
    def things(q):halves(q,ML,MR_,(o1,o2),emi=1.6*hit+.12*(t>47.34))
    ND.ring=(0,0,.4+w*9,2.2*math.exp(-w/.20) if t>47.34 else 0.);ND.rc=AMB_
    ND.render(S,c,things,lambda:(depth_mesh(HLF[0],ML),depth_mesh(HLF[1],MR_)))
    L=Look(glow=.0005,fog=(.004,18.,.018,1.),fogc=(.004,.005,.009),beams=[(O,Q,sp,.0035)],bloom=.24,N=12 if (t<44.3 or 46.95<t<47.5) else 6,exp=1.4,con=1.08,sat=1.10,vig=.36,grain=.034,hal=.03,ca=.010+.02*hit)
    def ov(S):
        t=S.t;y=400
        if t<44.92:words(D2a,t,[0,7],[43.91,44.31],y,a=1-sm(t,44.84,44.91))
        else:
            f=1-sm(t,47.72,47.80);words(D2b,t,[0,5],[44.91,45.27],y,a=f);y+=D2c.cap+46;words(D2c,t,[0,5],[45.99,46.27],y,a=f);y+=D2d.cap+46;words(D2d,t,[0,2,9,11],[46.71,46.83,47.15,47.31],y,a=f,cols=[(1,1,1),(1,1,1),(1.,.66,.26),(1.,.66,.26)])
    return c,L,ov

# ------------------------------------------------ 47.80-53.50  "Реклама приводит людей, сайт превращает их в клиентов. По отдельности это работает хуже."
GR=2.75
P_mem=prog('''in vec2 p;uniform mat4 M;uniform float R;out vec2 q;out vec3 P;void main(){q=p;vec4 w=M*vec4(p*R,0.,1.);P=w.xyz;w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}''','''in vec2 q;in vec3 P;out vec4 o;uniform vec4 c;uniform float half_;void main(){float r=length(q);if(r>1.||q.x*half_<0.)discard;float n=vn(q*3.+vec2(cam.w*.4,-cam.w*.7))*.6+vn(q*9.-vec2(cam.w*.9,cam.w*.3))*.4;float e=exp(-(1.-r)*7.);float w=.5+.5*sin(r*26.-cam.w*9.);o=vec4(c.rgb*c.w*(.05+.20*n*n+.75*e+.04*w),0.);}''')
_mv=ctx.vertex_array(P_mem,[(ctx.buffer(np.array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],'f4').tobytes()),'2f','p')])
def memb(M,col,k,half=0.):
    if k<=0:return
    fb=ctx.fbo;fb.depth_mask=False;ctx.enable(mgl.BLEND);ctx.blend_func=mgl.ONE,mgl.ONE;P_mem['M'].write(gl(M));setu(P_mem,R=GR,c=(*col,k),half_=half);_mv.render(mgl.TRIANGLES);fb.depth_mask=True;ctx.disable(mgl.BLEND)
_gp=np.random.default_rng(14);PPL=[]
for i in range(86):
    # people walk along +z through the gate at z=0 ; q0 = distance from the gate at t=48
    lane=_gp.uniform(-1.55,1.55);z0=-_gp.uniform(1.2,24.);PPL.append((i%3,lane,z0,_gp.uniform(1.75,2.15),_gp.random(),_gp.uniform(.97,1.06),_gp.uniform(-6.5,6.5)))
STOPT=51.30
def walk(t):
    """grey crowd before the gate, amber people after it; when the halves split everybody stops"""
    G=[];A=[];ts=min(t,STOPT)+(.35*(1-math.exp(-(t-STOPT)/.35)) if t>STOPT else 0.);run=sm(t,47.9,48.5)
    for (k,ln,z0,v,ph,sc,fx) in PPL:
        d=v*(ts-47.95);z=z0+d*1.35
        if z>8.0:continue
        # they come from all sides and gather into the stream
        sp=sm(-z,2.,15.);x=ln*(1-sp)+(ln+fx)*sp;if_=z>0
        if if_:x=ln*(1+.16*z)
        x2=ln*(1-sm(-(z+.1),2.,15.))+(ln+fx)*sm(-(z+.1),2.,15.);yaw=math.atan2((x2-x) if not if_ else .02*ln,.1) if not if_ else .16*ln*.5
        L=(A if if_ else G);cl_='walk' if t<STOPT+.25 else ('sad' if (ph*7)%1<.5 else 'idle');L.append((k,x,z,yaw,ph+d*1.35/1.42 if cl_=='walk' else ph+t*.4,sc,cl_))
    return G,A
F1=Line(HEAD,'РЕКЛАМА ПРИВОДИТ',width=930,sy=1.5);F2=Line(HEAD,'ЛЮДЕЙ,',width=440,sy=1.5);F3=Line(HEAD,'САЙТ ПРЕВРАЩАЕТ',width=880,sy=1.5);F4=Line(HEAD,'ИХ В КЛИЕНТОВ.',width=880,sy=1.6);F5=Line(HEAD,'ПО ОТДЕЛЬНОСТИ',width=880,sy=1.5);F6=Line(HEAD,'ЭТО РАБОТАЕТ ХУЖЕ.',width=930,sy=1.55)
def sc_D3(S,nxt=True):
    t=S.t;a=t-47.80;w=eio(seg(t,47.80,48.75),2.4);sp=t-51.42;br=sp>0
    c=Cam((mix(-.4,mix(4.2,1.8,sm(t,48.2,53.5)),w),mix(2.3,2.35+.05*a,w),mix(22.,18.6-.40*a,w)),(mix(0,.0,w),mix(4.9,4.25,w),0),mix(32,34,w),roll=.012*settle(t,51.92,6,6))
    # halves: joined ring -> a gate; later they part and fall outwards
    op=0.
    if br:
        op=.30*eo(seg(sp,0,.50),2.6)+.05*settle(sp,.34,2.2,4.)
    rx,rz=.20,.28;R=GR;yy=R+rx*.7-.02
    piv=lambda s_:T(s_*.0,0,0)@Rz(-s_*op)@T(s_*(.10*sm(t,51.42,51.6)),yy,0);ML,MR_=piv(-1),piv(1);al=(1-sm(t,51.36,51.50)) if t>51.3 else 1.;al*=(1.+.25*math.sin(t*3));fl=flick(t,51.36,(0,.05,.08,.13,.18),(1.,.2,.9,.15,0.)) if t>51.36 else 1.
    conv=sm(t,49.30,49.85);mcol=tuple(mixv((.55,.70,1.),AMB_,conv));mk_=(1.5*conv+.30)*(.25+.75*w)*fl
    if S.k==0:
        G,A=walk(t)
        for k,p in enumerate(CRW):p.set([q[1:] for q in G if q[0]==k])
        for k,p in enumerate(CRA):p.set([q[1:] for q in A if q[0]==k])
    gold=max(sm(t,49.1,49.6),0.)*(1-sm(t,51.40,52.1));O,Q,sp_=aim(S,(-7.,15.,-15.),(-.2,0.,-3.4),3.6,1.9*fl*w+.0,(.72,.84,1.),.4)
    S.L=[(np.array([0,2.6,.15]),np.array([0,0,1.]),1.8,2.2,np.array(mcol)*2.2*mk_,-1),(np.array([0,2.6,-.15]),np.array([0,0,-1.]),1.8,2.2,np.array(mcol)*1.3*mk_,-1)];S.amb=(.010,.012,.018);S.nS=0
    em=(1.4*conv+.12)*fl+(.02 if t>51.6 else 0.)
    def things(q):
        rs=[(ML,.5,math.pi/2),(MR_,.5,-math.pi/2)]
        for i,(M,ar,a0) in enumerate(rs):
            draw_ring(M,a=R+rx*.7,b=R+rx*.7,n=2.,rx=rx,rz=rz,m=2.6,arc=ar,arc0=a0,emi=tuple(x*em for x in AMB_),mt=(.06,0,1.6-1.15*sm(t,51.45,51.75),0))
            for s_ in(-1,1):met(CAPM,M@T(0,s_*(R+rx*.7),0)@Ry(math.pi/2)@Sc(rz,rx,1),(.5,.5,.52,1.),(.2,0,1.,0))
        for p in CRW:p.draw((.30,.40,.65,.06))
        for p in CRA:p.draw((.66,.205,.022,.66*gold+.05))
        if q=='main':memb(T(0,yy,0),mcol,mk_*.85*(1-sm(t,51.34,51.46)));SPR.draw(motes(t,c,(1.,.7,.4),.8*fl))
        else:memb(T(0,yy,0),mcol,mk_*.85*(1-sm(t,51.34,51.46)))
    ND.ring=(0,0,.3+max(sp-.52,0)*8,.5*math.exp(-max(sp-.52,0)/.25) if sp>.52 else 0.);ND.rc=(.6,.7,1.)
    ND.render(S,c,things,lambda:[p.depth() for p in CRW])
    L=Look(glow=.0009,fog=(.010,20.,.020,1.0),fogc=(.0042,.0055,.0100),beams=[(O,Q,sp_,.0024*fl)],bloom=.26,N=12 if t<48.1 or 51.4<t<51.8 else 6,exp=1.35,con=1.10,sat=1.10-.45*sm(t,51.5,52.1),vig=.36,grain=.034,hal=.03,ca=.010)
    def ov(S):
        t=S.t;y=400
        if t<49.40:f=1-sm(t,49.24,49.33);scrim(160,260,920,650,.35*f,200.);words(F1,t,[0,8],[47.82,48.30],y,a=f);words(F2,t,[0],[48.82],y+F2.cap+50,a=f)
        elif t<51.24:f=1-sm(t,51.15,51.23);scrim(160,260,920,680,.35*f,200.);words(F3,t,[0,5],[49.34,49.74],y,a=f);words(F4,t,[0,3,5],[50.30,50.46,50.58],y+F4.cap+50,a=f,cols=[(1,1,1),(1,1,1),(1.,.66,.26)])
        else:f=1-sm(t,53.40,53.49);scrim(160,260,920,680,.35*f,200.);words(F5,t,[0,3],[51.22,51.42],y,a=f);words(F6,t,[0,4,13],[52.18,52.42,52.90],y+F6.cap+50,a=f,cols=[(1,1,1),(1,1,1),(1.,.42,.36)])
    return c,L,ov
