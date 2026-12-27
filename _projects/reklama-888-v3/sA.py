from world import *
import pickle
SA,SAW=pickle.load(open('mesh/sait.pkl','rb'))
def zndc(cam,d):P=cam.P();return (P[2,2]*(-d)+P[2,3])/d
GL_FMT=('3f 3f 3f',('pos','nor','rest'))
def gmesh(polys,depth,b,m=4,ang=38):
    v,f=bevprism(polys,depth,b,m,ang);r=np.stack([v[:,0],v[:,1],np.where(np.abs(v[:,5])>.999,0.,np.clip(1.15-np.abs(v[:,5]),0,1))],1);return Mesh(np.concatenate([v[:,:6],r],1),f,*GL_FMT)
LET=gmesh(SA,.38,.05)
rng=np.random.default_rng(7)
def crack(poly_list,imp,n,R,seed,asp=2.2,lo=.10):
    """glass breaks in rays and rings: a Voronoi diagram in (angle, log radius) space, bent back"""
    g=np.random.default_rng(seed);u=so.unary_union(poly_list);A=2*np.pi*asp;L0,L1=math.log(lo),math.log(R);pts=np.stack([g.uniform(0,A,n),L0+(L1-L0)*g.random(n)**.62],1);al=np.vstack([pts,pts+[A,0],pts-[A,0]]);far=np.array([[-9*A,L0-60],[9*A,L0-60],[-9*A,L1+60],[9*A,L1+60]]);V=Voronoi(np.vstack([al,far]));out=[]
    for i in range(n):
        rg=V.regions[V.point_region[i]]
        if -1 in rg or len(rg)<3:continue
        q=V.vertices[rg];c=q.mean(0);o=np.argsort(np.arctan2(q[:,1]-c[1],q[:,0]-c[0]));q=q[o];q[:,1]=np.clip(q[:,1],L0-2.5,L1+1.5);w=[]
        for a,b in zip(q,np.roll(q,-1,0)):
            k=max(1,int(abs(a[0]-b[0])/asp/.22)+1)
            for h in range(k):p=a+(b-a)*h/k;r=math.exp(p[1]);th=p[0]/asp;w.append((imp[0]+r*math.cos(th),imp[1]+r*math.sin(th)))
        c=sg.Polygon(w).buffer(0)
        for q in poly_list:
            k=c.intersection(q)
            if k.is_empty:continue
            for h in(k.geoms if hasattr(k,'geoms') else [k]):
                if h.geom_type=='Polygon' and h.area>.0025:out.append(h)
    return out
class Shards:
    """pieces of glass: every piece carries its own rotation and path, computed on the processor each sub-frame"""
    def __init__(s,polys,z0,z1):
        V=[];F=[];I=[];C=[];n=0
        for i,p in enumerate(polys):
            v,f=prism(p,z0,z1)
            if not len(v):continue
            c=np.array([p.centroid.x,p.centroid.y,(z0+z1)/2]);C.append(c);V.append(np.concatenate([v[:,:3]-c,v[:,3:6],v[:,:2],v[:,6:7]],1));F.append(f+n);I.append(np.full(len(v),len(C)-1));n+=len(v)
        s.v=np.vstack(V).astype('f4');s.i=np.concatenate(I);s.c=np.array(C);s.n=len(C);s.m=Mesh(np.zeros((n,9),'f4'),np.vstack(F),*GL_FMT,dyn=True);s.buf=np.empty((n,9),'f4');s.buf[:,6:]=s.v[:,6:9];s.ar=np.array([p.area for p in polys][:s.n])
    def place(s,pos,R,sc=None):
        """pos n,3  R n,3,3"""
        Rv=R[s.i];l=s.v[:,:3]
        if sc is not None:l=l*sc[s.i][:,None]
        s.buf[:,:3]=np.einsum('nij,nj->ni',Rv,l)+pos[s.i];s.buf[:,3:6]=np.einsum('nij,nj->ni',Rv,s.v[:,3:6]);s.m.v.orphan();s.m.v.write(s.buf.astype('f4').tobytes())
def rotv(ax,an):
    """axis n,3 angle n -> n,3,3"""
    c,s=np.cos(an),np.sin(an);x,y,z=ax.T;C=1-c;return np.stack([np.stack([c+x*x*C,x*y*C-z*s,x*z*C+y*s],1),np.stack([y*x*C+z*s,c+y*y*C,y*z*C-x*s],1),np.stack([z*x*C-y*s,z*y*C+x*s,c+z*z*C],1)],1)
IMP=np.array([.3,2.7]);PL=[q for p in SA for q in(p.geoms if hasattr(p,'geoms') else [p])]
SH=Shards(crack(PL,IMP,250,6.2,3),-.19,.19)
SLW,SLH=5.0,9.0
_rr=sg.box(-SLW/2+.1,.1,SLW/2-.1,SLH-.1).buffer(.1)
SH2=Shards(crack([_rr],(.2,4.3),170,6.4,11),-.20,.20)
g=np.random.default_rng(5);n=SH.n;rel=SH.c[:,:2]-IMP;dst=np.linalg.norm(rel,axis=1)+.15;dr=rel/dst[:,None]
SV=np.zeros((n,3));SV[:,:2]=dr*(9+16*g.random(n))[:,None]*np.exp(-dst*.09)[:,None]+g.normal(0,1.6,(n,2));SV[:,2]=g.normal(16,15,n)*np.exp(-dst*.12);hero=np.argsort(-g.random(n))[:16];SV[hero,2]=g.uniform(52,96,16);SV[hero,:2]*=.55;SV[:,1]+=2.
AX=g.normal(size=(n,3));AX/=np.linalg.norm(AX,axis=1,keepdims=True);AW=g.uniform(3,15,n)*(1+1.2*np.exp(-SH.ar*2))
T0=1.955
def tau(t):
    if t<=T0:return 0.
    a=t-T0;x=.052*a+.95*.075*(1-math.exp(-a/.075))
    if t>2.93:x+=.45*.07*(1-math.exp(-(t-2.93)/.07))
    return x
def cloud(t):
    q=tau(t);k=1.5;d=(1-math.exp(-k*q))/k;p=SH.c+SV*d;p[:,1]-=4.9*q*q;p[:,1]=np.maximum(p[:,1],.12);return p,rotv(AX,AW*q*6.)
# transformation of the debris into the real site
m=SH2.n;src=g.integers(0,n,m);src[:min(n,m)]=g.permutation(n)[:min(n,m)];AR=4.62+.50*np.clip(SH2.c[:,1]/SLH*.75+.25*g.random(m),0,1);AR=np.minimum(AR,5.14);ST=3.94+.30*g.random(m)
HB1=Line(HEAD,'НЕ',size=400,sy=1.36);HB2=Line(HEAD,'ПОКУПАЙТЕ',width=940,sy=1.36);HB1=Line(HEAD,'НЕ',size=HB2.size,sy=1.36)
VO=Line(HEAD,'ВООБЩЕ.',width=930,sy=1.55);NK=Line(HEAD,'НИ У КОГО.',width=930,sy=1.5)
L1=Line(HEAD,'Я СДЕЛАЮ ВАМ ЕГО',width=900,sy=1.36);BF=Line(HEAD,'БЕСПЛАТНО',width=900,sy=1.6);STR=Line(HEAD,'*',size=BF.size*.92,sy=1.15);FN=Line(SUB,'* условие одно, расскажу честно в конце',size=33)
NA=Night();NA.mk=(1.,.35,.10,.5)
MO=np.random.default_rng(2).uniform([-9,0,-8],[9,12,24],(260,3))
def motes(t,cam,col,a=1.,size=.016):
    p=MO+np.array([.22*t,.10*t,.05*t]);p[:,0]=(p[:,0]+9)%18-9;p[:,1]=p[:,1]%12;d=np.linalg.norm(p-cam.eye,axis=1);r=np.random.default_rng(3).random(len(p));A=np.zeros((len(p),10));A[:,:3]=p;A[:,3]=size*(.5+r);A[:,4:7]=col;A[:,7]=a*(.25+.75*r**3)*np.clip((d-2)/4,0,1);A[:,8]=1;return A
def flick(t,t0,seq=(0,.05,.09,.16,.21),lv=(.0,.9,.25,1.,.55)):
    if t<t0:return 0.
    d=t-t0;v=1.
    for a,l in zip(seq,lv):
        if d>=a:v=l
    return 1. if d>=seq[-1]+.05 else v
ICE=np.array([.72,.90,1.15]);AMB=np.array([1.,.66,.33])
def sc_A(S):
    t=S.t;kb=mix(30.,27.6,eo(t/1.9,2)) if t<T0 else 27.6+1.0*math.exp(-(t-T0)*9)*0+ .9*eo((t-T0)/.5,3)
    sh=0.
    if t>T0:sh+=.16*math.exp(-(t-T0)*7)
    if t>2.93:sh+=.08*math.exp(-(t-2.93)*8)
    if t>5.2:sh+=.05*math.exp(-(t-5.2)*8)
    ang=-.10+.035*t if t<T0 else -.10+.035*T0+.085*(t-T0)*(1-.4*sm(t,3.9,5.2))
    k3=sm5(t,3.95,5.25);d=mix(kb,25.6,k3)-.55*sm(t,5.2,6.3);ty=mix(2.55,4.5,k3);ey=mix(1.6,2.2,k3)
    tg=np.array([0+sh*vnoise(t*31,1),ty+sh*vnoise(t*29,2),0.]);c=Cam((math.sin(ang)*d,ey,math.cos(ang)*d),tg,35,roll=.02*sh*vnoise(t*23,5))
    on=.12+(1.45*flick(t,.955));fl=0.
    if t>=T0:a=t-T0;on=.42+2.4*math.exp(-a/.08);fl=.55*math.exp(-a/.045)
    if t>2.93:on+=.55*math.exp(-(t-2.93)/.10)
    conv=sm(t,3.94,5.1);col=ICE*(1-conv)+AMB*1.25*conv;on=on*(1-.55*conv)
    whole=t>=5.155;scr=0.
    S.envg=1.+.5*(t>T0);S.envr=.02*t+(.05*tau(t)*3 if t>T0 else 0)
    S.L=[];A=[]
    if t<5.155:S.L.append((np.array([0,3.2+1.2*conv,.8]),np.array([0,0,1.]),mix(4.9,2.4,conv),mix(2.6,4.2,conv),col*on*mix(1.05,.9,conv),-1))
    if whole:
        scr=1.+1.4*math.exp(-(t-5.155)/.10);off=1.-sm(t,6.02,6.07)*(1-.35*(1-sm(t,6.10,6.13)))*1.;scr*=max(off,0.)
        A=np.array([slab(0,0,SLW,SLH,0,LAY['zoloto_0'],scr,gain=1.75,label=0.)],'f4');SL.set(A,c.eye);S.L=lights_from(A,(0,4,6),gain=1.6)
    S.amb=(.003,.004,.006)
    p1=T0<=t<4.3;p2=3.93<t<5.155
    if p1:
        p,R=cloud(min(t,3.95));sc=np.ones(n)
        if t>3.94:
            tr=np.clip((t-3.94)/.34,0,1);sc=np.clip(1-tr*1.3+.3*np.random.default_rng(1).random(n),0,1)**.8;w=ei(tr,2)*.35;p=p*(1-w)+np.array([0,4.4,0])*w
        SH.place(p,R,sc)
    if p2:
        P0,R0=cloud(3.95);P0=P0[src];u=np.clip((t-ST)/(AR-ST),0,1);e=u*u*u*(u*(u*6-15)+10);e=np.where(u<1,e,1.);P1=SH2.c;an=(1-e)*2.1*np.sin(np.pi*np.minimum(e*1.,1));mid=P0*(1-e)[:,None]+P1*e[:,None];ca,sa_=np.cos(an),np.sin(an);q=mid.copy();q[:,0]=mid[:,0]*ca+mid[:,2]*sa_;q[:,2]=-mid[:,0]*sa_+mid[:,2]*ca;q[:,1]+=np.sin(np.pi*e)*1.0*(1-e)
        rr=rotv(AX[src],AW[src]*tau(3.95)*6.*(1-e)+(1-e)*e*7.);sc=np.clip((t-3.94)/.30,0,1)*np.ones(m);SH2.place(q,rr,sc)
    def things(pss):
        gb=(0,3.0+1.4*conv,-3.2,mix(5.6,6.4,conv))
        if t<T0:setu(P_glass,bl=gb,blc=(*col,on),tn=(1,1,1,0.),uvm=(1,1,0,0),lay=0.,dark=0.);P_glass['M'].write(gl(np.eye(4)));LET.draw(P_glass)
        if p1:setu(P_glass,bl=gb,blc=(*col,on),tn=(1,1,1,0.),uvm=(1,1,0,0),lay=0.,dark=0.);P_glass['M'].write(gl(np.eye(4)));SH.m.draw(P_glass)
        if p2:setu(P_glass,bl=gb,blc=(*col,on),tn=(1,1,1,1.),uvm=(1/SLW,1/SLH,.5,0.),lay=float(LAY['zoloto_0']),dark=0.);P_glass['M'].write(gl(np.eye(4)));SH2.m.draw(P_glass)
        if whole:SL.draw()
        if pss=='main':
            SPR.draw(motes(t,c,col*(.5+.7*on),.9))
    NA.render(S,c,things)
    fgc=np.array([.010,.015,.024])*(1-conv)+np.array([.020,.013,.008])*conv
    L=Look(glow=.0011,fog=(.005,18.,.022,1.0),fogc=fgc*.55,bloom=.24,N=16 if (1.93<t<2.12 or 3.9<t<4.7) else 10 if (t<.6 or 1.9<t<2.35 or 2.88<t<3.15 or 3.9<t<5.3) else 6,exp=1.2,flash=(.92,.96,1.,min(fl,.8)),sat=1.10,con=1.10)
    if t<2.6:L.dof=(d-1.,60.,7.)
    elif t<3.9:L.dof=(d-2.,90.,9.)
    def ov(S):
        t=S.t
        if 1.95<t<4.05:
            a=sm(t,1.955,1.985)*(1-sm(t,3.90,3.99));k=1+.55*(1-expo((t-1.955)/.20))+.02*(t-1.955);up=expo((t-2.90)/.22)*330;dm=1-.66*sm(t,2.90,3.0);z=zndc(c,d-7.5);fly=ei((t-3.86)/.14,2)
            glyphs(VO,540,925-up,(dm,dm,dm),a,s=k*(1+fly*.5),align=.5,z=z)
            if t>2.90:k2=1+.7*(1-expo((t-2.905)/.20))+.02*(t-2.9);glyphs(NK,540,1010,(1,1,1),sm(t,2.905,2.935)*(1-sm(t,3.90,3.99)),s=k2*(1+fly*.5),align=.5,z=z)
        if t<2.25:
            ex=max(0.,t-1.955);k0=1-expo((t-.02)/.30)
            # НЕ: huge, then takes its place
            s1=mix(1.,3.0,k0);y1=mix(462,900,k0)
            def bl(i,nn,L_,cx,cy,sd):
                r=np.random.default_rng(sd+i);a=ex/.26
                if a<=0:return {}
                an=r.uniform(-1,1);dx=(L_.b[i,0]+L_.b[i,2])/2-L_.w/2;return dict(dx=(dx*1.1+r.uniform(-90,90))*eo(a,2)*1.3,dy=(cy-560+r.uniform(-160,40))*eo(a,2)*1.7-120*a,rot=an*2.4*a,s=1+a*1.6,a=1-sm(a,.25,.95),lod=2.2*a)
            glyphs(HB1,540,y1,a=sm(t,-.01,.02),s=s1,align=.5,per=lambda i,nn:bl(i,nn,HB1,540,300,10))
            def pk(i,nn):
                q=bl(i,nn,HB2,540,600,40)
                if q:return q
                u=expo((t-.29-i*.012)/.26);return dict(dy=(1-u)*170,ry=(1-u)*-1.1,a=sm(t,.29+i*.012,.33+i*.012),s=1+.25*(1-u))
            glyphs(HB2,540,702,align=.5,per=pk)
        if 4.0<t<6.12:
            of=1-sm(t,6.02,6.06)
            WT=[4.08,4.28,4.72,4.96];ws=[0,2,9,13]
            def pr(i,nn):q=max(j for j in range(4) if L1.c[i]>=ws[j]);t0=WT[q]+(L1.c[i]-ws[q])*.014;return dict(dy=(1-expo((t-t0)/.32))*L1.cap*1.25,a=1. if t>t0 else 0.)
            glyphs(L1,540,372,a=of,align=.5,clip=(372-L1.cap-40,390),per=pr)
            u=t-5.195
            if u>-.03:
                k=1+.9*(1-expo((u+.03)/.20))-.0+.012*u;scrim(140,1130,940,1300,.62*sm(u,-.03,.10)*of,190.);glyphs(BF,512,1290,(1,1,1),sm(u,-.03,.005)*of,s=k,align=.5,sweep=((mix(-300,1500,seg(u,.05,.55)),110.,.9*(u<.6),.25),(.9,.55,.2)))
                a=sm(u,.42,.46)*of;glyphs(STR,1002,1210,(1.,.74,.36),a,s=1+1.2*(1-back(seg(u,.42,.66))),rot=1.6*(1-expo((u-.42)/.4)),align=.5,pivot=(0,-STR.cap*.86))
                glyphs(FN,540,1362,(.95,.93,.90),.86*sm(u,.50,.66)*of,align=.5)
    return c,L,ov
sc_A.shutter=.55
