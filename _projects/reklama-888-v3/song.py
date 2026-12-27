from score import *
import json
# ================================================================= ACT 1: darkness
add('low',0,drone(26,1.95,.34,420));add('low',0,sub(26,1.9,.55));add('drm',0.0,hitb(.55));add('sfx',0.0,whoosh(.18,900,300,.1),.5)
add('drm',.33,hitb(.42));add('sfx',.30,fade(rd(R+'Percussion/Anvil_Hit1_v1_Sum.wav'),.5),.10)
for q in(.955,1.005,1.045,1.115):add('sfx',q,buzz(.09,100,.32));add('sfx',q,click(1800),.6)
add('low',.955,hum(1.0,60,.10));chord(vnT,[62,63],.6,1.35,.7,.10,att=1.0)
# the glass breaks, time slows
add('drm',1.955,hitb(1.));add('sfx',1.955,glass(420,1.3,.85));add('sfx',1.96,fade(CR[0],1.6),.35);add('wet',1.955,glass(120,.8,.5));add('drm',1.955,GM[0],.6)
add('sfx',2.15,glass(170,1.7,.30,1200,5200,slow=.62));add('low',2.0,drone(26,1.95,.40,300));chord(vnT,[74,75,81],2.0,1.9,.6,.085,att=.5);chord(vcT,[38,45],2.0,1.9,.6,.20,att=.3)
add('drm',2.905,hitb(.85));add('sfx',2.905,whoosh(.25,2500,400,.08),.35)
# the pieces fly together
add('sfx',3.86,glass(330,1.25,.42,rev=True,span=1.0) if False else glass(330,1.05,.42,rev=True)[-int(1.29/S*SR):]);add('sfx',3.86,riser(1.29,250,6500,.42));add('low',3.9,powerup(1.25,38,150,.34));add('str',5.155,revc(1.2,.34),al=1.2)
for i in range(26):q=4.62+.50*(i/25)**.8;add('sfx',q,click(rs.uniform(1500,3800),.02),.32,rs.uniform(-.7,.7))
add('drm',5.155,hitb(.9));add('sfx',5.155,clank(150,.9,.32));add('sfx',5.17,ping(hz(86),1.8,2.6,g=.13));add('drm',5.195,thud(62,.5),.8)
chord(vcS,[38,50,57],5.15,.88,.8,.30,rel=.05);chord(vnS,[65,69,74],5.15,.88,.8,.17,rel=.05);chord(hnS,[53,57],5.15,.88,.7,.16,'brs',rel=.05)
add('bel',5.62,ping(hz(93),1.2,4,g=.13));add('bel',5.62,gl.note(93,.8,.7),.14)
add('sfx',6.03,click(900,.05),1.3);add('sfx',6.03,powerdown(.55,200,30,.42));add('drm',6.045,thud(48,.5),.7)
# ostinato of suspense; every part of the sentence has its own length
def ostin(ts,root,lvl,pat=(0,0,3,0,1,0,3,0),clock=.0,vi=0.,bass=1.):
    st=np.append(ts,2*ts[-1]-ts[-2])
    for i,q in enumerate(ts):
        h=(st[i+1]-q)/2;n=root+pat[i%len(pat)];ac=1. if i%8 in(0,3,6) else .62
        add('str',q,vc.note(n,.13,.55*ac+.3),.32*lvl*ac,-.25);add('str',q+h,vc.note(root+(0 if i%2 else 7-12),.10,.4),.19*lvl,-.25)
        if vi:add('str',q,vla.note(n+12,.11,.5*ac+.2),.20*vi*ac,.3);add('str',q+h,vla.note(root+12,.09,.35),.12*vi,.3)
        if clock:add('sfx',q,click(4200 if i%2 else 3100,.02),.24*clock,.4 if i%2 else -.4);add('str',q,pz.note(root+24,.12,.35),.10*clock,.35)
        if bass and i%8 in(0,3,6):add('str',q,cb.note(max(root-12,28),.2,.8),.34*lvl*bass);add('low',q,sub(max(root-24,26),.36,.55*bass))
ostin(grid(6.42,8.42,9),50,.40,clock=1.,bass=.6);ostin(grid(8.42,10.55,10),46,.62,(0,0,4,0,7,0,4,0),clock=.8,vi=.45);ostin(grid(10.55,12.42,8),43,.72,(0,0,3,0,7,0,8,7),clock=.9,vi=.7)
for g_ in range(15):q=6.45+1.45*(g_/14)**.9;add('sfx',q,thud(rs.uniform(70,120),.18,.7),.24,rs.uniform(-.8,.8));add('sfx',q,buzz(.05,120,.16),.6,rs.uniform(-.8,.8))
add('drm',6.42,thud(50,.5),.5);add('drm',8.42,GM[1],.42);add('drm',8.42,thud(46,.6),.6);add('sfx',8.42,whoosh(.35,350,1800,.25),.32)
for i in range(4):add('sfx',8.50+i*.53,thud(105,.12,1.1),.20,.08*(-1)**i);add('sfx',8.505+i*.53,flt(nz(.05),'band',[900,4000])*np.exp(-tt(.05)*70)[:,None],.10)
add('drm',9.82,hitb(.36));chord(vnT,[74,75],10.6,1.75,.5,.075,att=.8)
add('sfx',10.55,clank(95,.5,.40));add('low',10.55,hum(3.0,55,.07));add('sfx',10.6,swish(1.5,420,.22,(-1,.1)));add('sfx',11.75,swish(1.1,600,.24,(-.4,1)))
QT=['г','д','е',' ','з','а','к','а','з','а','т','ь',' ','в',' ','А','л','м','а','т','ы']
for i in range(21):add('sfx',11.0+i/19.,key(),.34,.1)
add('sfx',12.08,swish(.7,2600,.30,(0,0)));add('bel',12.10,ping(hz(75),1.4,2.4,g=.10));add('bel',12.10,ping(hz(74),1.4,2.4,g=.08))
add('low',12.42,drone(31,1.25,.26,260));add('str',13.62,revc(.9,.30),al=.9)
add('sfx',13.62,whoosh(.42,300,3600,.35),.60,al=.12);add('drm',13.62,GM[0],.45);chord(vcT,[38,44],13.62,.72,.9,.24,att=.3)
stab(14.30,[34,38,41,44],1.0);add('drm',14.30,hitb(.95));add('low',14.30,sub(22,1.0,.9));add('sfx',14.30,fade(CR[1],1.1),.22)
for q,n in((14.42,88),(14.54,93)):add('bel',q,ping(hz(n),.9,5,((1,1),(2,.3),(3,.12)),.22))
add('sfx',15.30,whoosh(.4,900,200,.3),.34)
for q,n in((15.42,69),(15.90,67),(16.42,65),(16.95,64)):add('bel',q,hp.note(n,1.6,.8),.34);add('bel',q,ping(hz(n-12),1.6,2.2,((1,1),(2,.2)),.09))
chord(vcS,[38,45],15.38,1.95,.4,.22,att=.5,rel=.3);add('low',15.38,drone(26,2.0,.22,240));add('sfx',16.62,click(1500,.03),.5);add('drm',16.66,thud(44,.6),.5)
for q in(17.42,17.90):add('sfx',q,buzz(.10,100,.30));add('sfx',q,click(1500),.7);add('drm',q,thud(52,.45),.95)
add('sfx',17.40,riser(.73,300,9000,.62,50));add('low',17.42,powerup(.71,30,190,.36));add('str',18.13,revc(1.0,.42),al=1.0)
# ================================================================= ACT 2: light, and everything costs zero
RF=[0,None,0,3,None,0,5,None,0,None,7,5,None,3,0,-2] # riff, sixteenths, D minor
def groove(t0,t1,n,root,lvl=1.,riff=1.,drums=1.,bassp=(0,3,6),brass=0.,hats=1.,snare=(4,),third=3,pad=.0,kk=(0,3,6)):
    ts=np.linspace(t0,t1,n+1);h=(ts[1]-ts[0])/2
    for i in range(n):
        q=ts[i];k=i%8
        if riff:
            for s in(0,1):
                v=RF[(k*2+s)]
                if v is None:continue
                m=62+v;ac=1. if (k*2+s) in(0,3,6,10) else .7;add('str',q+s*h,vln.note(m,.10,.6*ac+.35),.21*riff*ac,.35);add('str',q+s*h,vla.note(m-12+12*(s and 0),.10,.6*ac+.35),.24*riff*ac,-.2);add('str',q+s*h,vc.note(m-12,.10,.6*ac+.3),.22*riff*ac,-.45)
        if k in bassp:add('low',q,sub(root-24 if root-24>=22 else root-12,2.6*h if k!=6 else 3.4*h,.95*lvl));add('str',q,cb.note(max(root-12,28),.2,.9),.36*lvl);add('brs',q,tu.note(max(root-12,34),.22,.8),.20*lvl)
        if drums:
            if k in kk:add('drm',q,kick(.80*drums if k==0 else .60*drums))
            if k in snare:add('drm',q,clap(.70*drums),1.,.05);add('drm',q,SN[i%len(SN)],.22*drums,-.05)
            if hats:add('drm',q,hat(.55*hats*(1.2 if k%2 else .8)),1.,.3);add('drm',q+h,hat(.34*hats,.035),1.,-.3)
        if brass and k in(0,3):
            for m in(root,root+7,root+12):add('brs',q,tb.note(m,.20,.85,.12),.17*brass,-.25)
    if pad:chord(vcS,[root,root+7],t0,t1-t0,.5,.20*pad,att=.25,rel=.15);chord(vnS,[root+12+third,root+19,root+24],t0,t1-t0,.5,.10*pad,att=.25,rel=.15)
def zero(t,root=62,g=1.):
    """the sound of a zero: the same every time"""
    add('drm',t,hitb(.62*g));add('bel',t,ping(hz(root+24),2.2,2.1,g=.17*g));add('bel',t,gl.note(root+24,1.5,.9),.30*g);add('bel',t+.075,gl.note(root+31,1.5,.9),.26*g);add('bel',t,hp.note(root+12,1.4,.9),.26*g);add('bel',t,ping(520,1.6,3.,((1,1),(1.83,.6),(2.9,.5),(4.2,.4),(5.9,.25)),.12*g));add('sfx',t,fade(CR[2],.6),.15*g)
def tenge_(t):add('sfx',t,thud(150,.14,1.2),.42,.3);add('bel',t,ping(hz(81),.5,9,g=.10),1.,.3)
def fly(t,g=1.):add('sfx',t,whoosh(.46,220,5200,.80,.9),.85*g,al=.37);add('low',t,sub(38,.3,.5*g))
# 18.14 light
add('drm',18.13,hitb(1.15));add('sfx',18.13,fade(CR[0],2.2),.42);stab(18.13,[38,45,50],1.0);add('sfx',18.13,whoosh(.7,6000,400,.05),.55);chord(vnS,[74,81,86],18.13,1.1,.9,.15,rel=.5);chord(hnS,[50,57,62],18.13,.9,.95,.20,'brs',rel=.4)
add('sfx',18.70,sweepf(nz(.33),5200,900,.5)*.5,.35);add('sfx',19.02,clank(240,1.5,.46));add('bel',19.02,ping(415,1.8,2.4,((1,1),(1.83,.7),(2.9,.6),(4.2,.4)),.16));add('drm',19.02,thud(60,.5),.9)
add('sfx',19.14,swish(.48,1500,.34,(-.6,.6)));zero(19.60);tenge_(19.86);fly(20.46)
groove(18.14,20.46,11,50,.85,riff=.80,drums=.9,brass=.6)
for i in range(13):add('sfx',20.53+i/24.,key(),.40,-.1+.02*i)
add('sfx',21.02,swish(.34,1700,.36,(.5,0)));add('drm',21.36,thud(120,.2,1.),.55);add('sfx',21.42,swish(.42,1900,.34,(-.6,.6)));zero(21.80,58);tenge_(21.84);fly(22.16)
groove(20.46,22.16,8,46,.9,riff=.85,drums=.95,third=4,brass=.5)
for i in range(11):q=22.72+.68*(i/10)**.75;add('sfx',q,clank(620+20*i,.10,.34),.62,-.2)
for i in range(3):add('sfx',22.30+i*.42,flt(np.sin(2*np.pi*np.cumsum(np.where(tt(.36)%.18<.09,620,520))/SR),'low',2600)*np.hanning(int(.36*SR)),.075)
add('sfx',23.42,clank(92,1.5,.80));add('sfx',23.42,AN[-1],.20);add('drm',23.42,hitb(.75));zero(23.60,55,.9);tenge_(23.64);fly(23.96)
groove(22.16,23.40,6,43,.95,riff=.9,drums=1.,brass=.7)
# the night: soft, wide
add('low',23.96,drone(38,3.0,.16,420));chord(vcS,[50,57],23.96,1.8,.4,.17,att=.4);chord(vnS,[65,69,74],23.96,1.8,.35,.085,att=.5);chord(vcS,[48,55],25.76,1.7,.4,.17,att=.2);chord(vnS,[64,67,72],25.76,1.7,.35,.085,att=.3)
G4=grid(23.96,27.42,16);AR=[62,69,74,77,74,69,65,69,60,67,72,76,72,67,64,67]
for i,q in enumerate(G4):
    add('bel',q,hp.note(AR[i],1.0,.6),.20,.35*(-1)**i);
    if i%8 in(0,3,6):add('low',q,sub(26 if i<8 else 24,.5,.62));add('drm',q,kick(.36))
    if i%8==4:add('drm',q,clap(.26))
    if i%2:add('drm',q,hat(.22),1.,.3)
for q,n,g in((24.30,79,.8),(25.16,84,1.)):add('bel',q,ping(hz(n),.5,9,((1,1),(2,.35)),.22*g));add('bel',q+.06,ping(hz(n+5),.6,8,((1,1),(2,.3)),.20*g));add('sfx',q,thud(170,.12,.8),.34)
for i in range(3):add('sfx',24.86+i*.09,click(1900+200*i,.02),.35)
add('sfx',26.90,swish(.55,1300,.40,(.8,-.4)));zero(27.42,62);tenge_(27.46);fly(27.86)
# Almaty
add('drm',27.86,hitb(.7));groove(27.86,29.66,8,46,1.,riff=.7,drums=1.,third=4,pad=1.2,brass=.4);chord(hnS,[58,62,65],27.86,.86,.95,.24,'brs',rel=.15);chord(hnS,[60,65,69],28.74,.86,.95,.24,'brs',rel=.2)
add('drm',28.0,fade(TR,.55),.0);add('low',28.16,powerup(.36,28,70,.45));add('sfx',28.14,whoosh(.42,120,1500,.7),.50)
add('drm',28.50,hitb(.85));add('sfx',28.50,clank(130,.7,.34));add('drm',28.86,thud(80,.2),.4);add('sfx',28.72,whoosh(.32,1400,200,.3),.42);add('sfx',29.66,whoosh(1.0,180,5600,.93),.75,al=.93)
# lens
groove(29.66,31.24,7,48,.9,riff=.8,drums=.9,third=4)
for i in range(7):add('sfx',29.72+i*.045,click(1200+90*i,.02),.32)
add('sfx',30.115,click(2100,.05),2.0);add('sfx',30.12,thud(190,.10,1.6),.7);add('sfx',30.165,click(1500,.05),1.5);add('sfx',30.12,sweepf(nz(1.0),9000,2500,.5)*np.exp(-tt(1.0)*5)[:,None],.22);add('bel',30.2,(np.sin(2*np.pi*np.cumsum(3200+3600*np.linspace(0,1,int(.8*SR))**.6)/SR)*np.linspace(1,0,int(.8*SR))*.03))
for q in(30.62,30.70):add('bel',q,ping(1980,.10,20,((1,1),),.13))
fly(31.24,1.05)
# ha, yes, also zero: the band answers word by word
for q,ns,g in((31.24,[45,49,52],.9),(31.56,[45,49,52],.9),(32.05,[43,46,50],.75)):stab(q,ns,g);add('low',q,sub(33 if ns[0]==45 else 31,.28,.9))
for q in(31.16,31.32,31.50,31.66,31.84,32.03,32.38):
    d=.11 if q<32.3 else .13;x=flt(np.sign(np.sin(2*np.pi*(150)*tt(d)))*(.5+.5*np.sign(np.sin(2*np.pi*38*tt(d)))),'band',[500,5200])*.30+flt(rs.randn(int(d*SR)),'high',3000)*.12;add('sfx',q,x,.42)
for i in range(4):add('drm',31.66+i*.09,hat(.4),1.,.2)
stab(32.44,[38,45,50],1.05);zero(32.44,62,1.1);add('bel',32.52,ping(hz(98),.9,5,((1,1),(1.5,.7),(2.7,.4)),.16));add('sfx',32.44,AN[0],.12)
# ================================================================= the wall of cubes
def flips(t0,d,sp,n=46,g=1.,pan=1):
    for i in range(n):
        k=(i+rs.rand())/n;q=t0+k*sp;add('sfx',q,click(rs.uniform(900,2400),.025),.20*g,(k*2-1)*.8*pan);add('sfx',q+d*.92,thud(rs.uniform(170,330),.07,1.4),.105*g,(k*2-1)*.8*pan)
    add('sfx',t0,swish(sp+d,900,.42*g,(-.8*pan,.8*pan)))
add('sfx',32.80,glass(40,.12,.16,3000,8000))
for a in((32.80,.36,.34),(33.80,.34,.40),(36.20,.30,.34),(36.86,.24,.26),(37.24,.22,.24),(37.58,.20,.22),(37.88,.18,.20),(38.14,.16,.16),(38.42,.30,.14)):flips(*a,n=int(24+40*a[2]),g=1. if a[0]<36.5 else .75)
W=np.linspace(32.80,38.47,27);gr=lambda a,b,*k,**q:groove(W[a],W[b],b-a,*k,**q)
gr(0,4,50,.8,riff=.55,drums=.6);gr(4,9,46,.95,riff=.95,drums=1.,third=4,brass=.7);gr(9,13,41,.75,riff=.5,drums=.55,third=4);gr(13,18,48,.95,riff=.95,drums=1.,third=4,brass=.7);gr(18,26,46,1.,riff=1.,drums=1.,third=4,brass=.8,kk=(0,2,4,6),snare=(4,6))
for q in(33.18,34.94):add('low',q,flt(np.sign(np.sin(2*np.pi*78*tt(.30))),'low',900)*np.exp(-tt(.30)*6),.30);add('drm',q,thud(58,.3),.5)
for i in range(22):q=37.0+1.42*(i/22)**.8;add('drm',q,SN[i%len(SN)],.08+.20*(i/22)**1.5)
add('sfx',38.46,riser(1.3,300,8000,.50,50),al=1.3)
stab(38.47,[46,50,53],1.);add('drm',38.47,hitb(.8));stab(38.87,[50,54,57] if False else [50,53,57],1.1);add('drm',38.87,hitb(1.));add('sfx',38.87,fade(CR[0],1.5),.32);chord(vnS,[74,77,81],38.87,.75,.95,.17);chord(hnS,[57,62,65],38.87,.72,.95,.22,'brs')
add('bel',38.87,gl.note(86,1.4,.9),.26);add('bel',38.95,gl.note(93,1.4,.9),.24)
# twelve months, twelve notes up
flips(39.70,.34,.40,40);groove(39.72,42.28,12,43,.9,riff=.85,drums=.9,brass=.5,kk=(0,3,6))
SCL=[62,65,67,69,72,74,77,79,81,84,86,89]
for i in range(12):q=40.98+i/11*1.22+.30;add('bel',q,gl.note(SCL[i]+12,.9,.8),.20,(i%3-1)*.5);add('bel',q,hp.note(SCL[i],.8,.8),.18,(i%3-1)*.5);add('sfx',q-.20,swish(.2,1500,.16,((i%3-1)*.6,(i%3-1)*.6)));add('drm',q,thud(140+8*i,.12,1.2),.24)
stab(42.29,[45,49,52],1.1);add('drm',42.29,hitb(.9));add('sfx',42.29,fade(CR[1],.55),.28)
BUS['bel'][int(42.86/S*SR):int(43.2/S*SR)]*=.15
# ================================================================= ACT 3: the honest part
add('sfx',42.90,clank(85,.9,.62));add('sfx',42.90,click(1300,.05),1.5);add('sfx',42.95,buzz(.06,100,.22));add('low',42.9,hum(1.1,55,.10));add('low',43.09,sub(26,.9,.7));add('drm',43.09,thud(44,.7),.8);chord(vnT,[81,82],42.95,.95,.4,.055,att=.3)
add('low',43.92,drone(26,3.4,.15,260));add('sfx',44.0,swish(.8,240,.45,(-1,-.1)));add('drm',44.82,thud(58,.4),.55);add('sfx',44.92,powerup(.16,60,240,.20));add('bel',44.95,ping(hz(74),1.6,2.5,g=.11));add('sfx',45.95,swish(.6,260,.45,(1,.1)));add('drm',46.5,thud(58,.4),.55);add('bel',46.34,ping(hz(81),1.6,2.5,g=.11))
for q,n in((43.95,50),(44.35,57),(44.95,62),(45.31,65),(46.03,58),(46.31,62),(46.87,65)):add('bel',q,hp.note(n,1.8,.8),.30);add('str',q,vcp.note(n-12,.3,.6),.22)
chord(vcS,[38,45],44.0,2.0,.4,.17,att=.7);chord(vcS,[34,46,53],46.0,1.34,.6,.22,att=.9,rel=.03);chord(vnS,[62,65,70],46.2,1.14,.5,.11,att=.9,rel=.03);add('sfx',47.33,riser(.95,250,7000,.48),al=.95);add('str',47.34,revc(.9,.36),al=.9)
add('drm',47.34,hitb(1.1));add('sfx',47.34,clank(128,2.2,.72));add('bel',47.34,ping(330,2.6,1.7,((1,1),(1.83,.6),(2.9,.5),(4.2,.35),(5.9,.2)),.20));add('sfx',47.34,fade(CR[0],1.6),.30);stab(47.34,[34,41,46],.9)
# the gate: a march, strings open up
M=np.linspace(47.34,51.42,19);CH=[(0,2,46,[62,65,70]),(2,7,46,[62,65,70]),(7,9,48,[64,67,72]),(9,14,48,[64,67,72]),(14,18,41,[65,69,72])]
for a,b,r,ns in CH:chord(vcS,[r-12 if r>46 else r,r+7-12 if r>46 else r+7],M[a],M[b]-M[a],.75,.24,att=.08,rel=.15);chord(vnS,[n+(12 if n<65 else 0) for n in ns],M[a],M[b]-M[a],.75,.13,att=.10,rel=.15);chord(hnS,[r,r+7,r+12],M[a],M[b]-M[a],.7,.13,'brs',att=.06,rel=.15)
for i in range(2,18):
    q=M[i];h=(M[1]-M[0])/2;r=[c[2] for c in CH if c[0]<=i<c[1]][0];k=(i-2)%8;up=.55+.45*min((i-2)/9,1)
    add('drm',q,SN[i%4],.20*up*(1.3 if k%2==0 else .8));add('drm',q+h,SN[(i+1)%4],.10*up);add('str',q,vln.note(74+[0,0,3,0,5,3,0,-2][k],.1,.8),.16*up,.3);add('str',q+h,vln.note(74,.1,.5),.10*up,.3);add('str',q,vc.note(r,.12,.85),.26*up,-.3);add('str',q+h,vla.note(r+12,.10,.6),.15*up,-.1)
    if k in(0,3,6):add('low',q,sub(r-24 if r>=46 else r-12,.4,.85*up));add('drm',q,kick(.65*up));add('str',q,cb.note(r-12 if r-12>=28 else r,.2,.9),.28*up)
    if k==4:add('drm',q,clap(.5*up));add('drm',q,GS[i%len(GS)],.24*up)
add('sfx',47.80,whoosh(.8,2500,250,.10),.40)
for i in range(44):q=48.0+3.35*rs.rand();add('sfx',q,thud(rs.uniform(90,150),.09,1.6),.055,rs.uniform(-.9,.9))
add('sfx',49.28,powerup(.55,50,300,.22));add('sfx',49.85,fade(BT[0],1.6),.16);add('bel',50.58,gl.note(89,1.2,.9),.22);add('bel',50.64,gl.note(96,1.2,.9),.18);add('drm',50.58,hitb(.55))
for b in('str','brs','bel'):BUS[b][int(51.44/S*SR):]*=0
# it breaks apart
for q in(51.36,51.41,51.44,51.49):add('sfx',q,buzz(.07,100,.42));add('sfx',q,click(1700),.8)
add('drm',51.42,hitb(1.));add('sfx',51.42,clank(74,1.9,.66));add('sfx',51.44,powerdown(1.5,350,24,.55));add('sfx',51.46,glass(60,.7,.20))
x=np.zeros((int(1.5*SR),2),'f4')
for n in(53,60,65,69,77):t=tt(1.5);p=2*np.pi*np.cumsum(hz(n)*2**(-1.6*(t/1.5)**1.3))/SR;s=sum(np.sin(p*k)/k for k in range(1,8))*np.exp(-t*2.1);x+=np.stack([s,np.roll(s,300)],1).astype('f4')
add('str',51.42,flt(x,'low',1600),.045)
add('low',51.95,drone(26,1.6,.20,230));chord(vcS,[41,44],52.10,1.35,.35,.21,att=.35,rel=.05);add('drm',51.95,thud(66,.4),.4);add('drm',52.90,thud(40,.7),.8)
for i in range(6):add('sfx',52.2+i*.21,click(3300,.02),.20,(-1)**i*.4)
add('sfx',53.49,riser(.55,400,9000,.52),al=.55)
# four years: full speed
add('drm',53.50,hitb(1.1));add('sfx',53.50,fade(CR[0],1.8),.36)
groove(53.50,55.27,8,50,1.,riff=1.,drums=1.1,brass=.9,kk=(0,2,4,6));chord(hnS,[62,65,69],53.50,.8,.95,.20,'brs');chord(hnS,[60,64,67],54.38,.8,.95,.20,'brs')
for i in range(10):add('sfx',53.52+1.75*(i/10)**1.35,swish(.20+.03*i,rs.uniform(700,1700),.40-.02*i,((1,-1) if i%2 else (-1,1))))
for q,ns in((55.28,[38,45,50]),(55.64,[41,45,50]),(55.84,[46,50,53])):stab(q,ns,1.05);add('drm',q,hitb(.7));add('low',q,sub(ns[0]-12,.35,.9))
add('drm',55.84,fade(CR[1],.6),.22)
# ================================================================= ACT 4: someone is searching again
add('drm',56.36,thud(46,.7),.9);add('sfx',56.36,clank(95,.5,.32));add('low',56.4,hum(3.5,55,.06));Q=np.linspace(56.36,59.98,17)
ostin(Q[:6],50,.62,clock=1.,vi=.35);ostin(Q[6:12],46,.75,(0,0,4,0,7,0,4,0),clock=1.,vi=.65);ostin(Q[12:16],43,.9,(0,0,3,0,7,0,8,7),clock=1.,vi=.9);chord(vnT,[74,77],58.2,1.75,.6,.10,att=1.2,rel=.03)
add('sfx',56.7,swish(1.4,430,.24,(-1,0)));add('sfx',58.5,swish(1.3,560,.26,(-.4,1)))
for i in range(21):add('sfx',58.02+i/19.,key(),.34,.1)
add('bel',59.02,ping(hz(75),1.5,2.4,g=.10));add('bel',59.02,ping(hz(74),1.5,2.4,g=.09));add('drm',59.35,thud(50,.5),.7);add('sfx',59.97,whoosh(.5,250,5000,.85),.62,al=.44)
# write to me
add('drm',59.98,hitb(.85));groove(59.98,61.45,7,43,.95,riff=.85,drums=1.,brass=.6);add('sfx',59.98,swish(.4,900,.4,(0,.4)));add('drm',60.30,thud(90,.25),.6)
for i in range(4):add('sfx',61.03+i*.075,key(),.70);add('bel',61.03+i*.075,ping(hz(74+[0,3,7,12][i]),.35,12,((1,1),(2,.3)),.12))
add('sfx',61.46,click(1200,.05),1.8);add('drm',61.46,hitb(.8));add('bel',61.46,ping(hz(86),1.,5,g=.14));add('sfx',61.52,swish(.34,1500,.65,(0,.8)))
# the riser and the light
D=62.72-61.66;add('sfx',62.71,riser(1.10,200,9500,.70,57),al=1.10);add('str',62.72,SW[:int(2.6*SR)]*0+0,0);add('str',62.72,revc(1.05,.46),al=1.05);chord(vnT,[69,73,76,81],61.66,1.05,.9,.15,att=.95,rel=.02);chord(vcT,[45,52],61.66,1.05,.9,.24,att=.9,rel=.02);add('low',61.66,drone(33,1.05,.26,500))
for i in range(20):q=61.66+1.03*(i/20)**.85;add('drm',q,SN[i%4],.06+.26*(i/20)**1.6);
for i in range(5):add('drm',61.66+i*.212,TI[4],.20+.07*i)
add('sfx',61.7,swish(1.0,500,.3,(-1,0)))
add('drm',62.72,hitb(1.25));add('drm',62.72,GM[0],.7);add('drm',62.72,TI[2],.55);add('sfx',62.72,fade(CR[0],3.2),.50);stab(62.72,[38,45,50],1.15);add('low',62.72,sub(26,1.4,1.))
chord(vcS,[38,50,57],62.72,2.9,.95,.30,rel=.6);chord(vnS,[74,78,81,86],62.72,2.9,.95,.145,rel=.7);chord(hnS,[50,57,62,66],62.72,2.7,.95,.19,'brs',rel=.6);add('low',62.72,drone(26,2.7,.20,600))
for i,n in enumerate((74,78,81,86)):add('bel',62.78+i*.09,hp.note(n,1.6,.9),.22);
add('drm',63.42,hitb(1.));add('sfx',63.42,fade(CR[1],2.2),.30);add('low',63.42,sub(26,1.8,.9));add('sfx',63.42,whoosh(.6,5000,500,.06),.40)
for q,n in((63.50,81),(63.72,86),(63.94,90),(64.16,93)):add('bel',q,gl.note(n,2.0,.95),.30);add('bel',q,hp.note(n-12,1.8,.9),.22);add('bel',q,ping(hz(n),2.,2.2,g=.07))
add('sfx',63.58,thud(130,.2,1.),.55);add('sfx',63.6,fade(BT[1],1.8),.10)
