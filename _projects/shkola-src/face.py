import sys;sys.path.insert(0,'/tmp/bl')
from lib import *
from scipy.spatial import cKDTree
D=np.load('/tmp/bl/head.npz');rg=np.random.default_rng(5)
def crv(P,t):
    a=np.clip(t,0,1)*(len(P)-1);i=np.minimum(len(P)-2,a.astype(int));f=(a-i)[:,None];return P[i]*(1-f)+P[i+1]*f
def nz(a):return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-9)
def BW(t):return (.021+(.005-.021)*ss(.38,1,t))*(.72+.28*ss(0,.16,t))
def head(lipcol=(.36,.012,.022),lid=(.30,.10,.09),lidk=.6,blush=.6,lv=3):
    o=mesh('head',D['V'],D['Q']);P,A=subdiv(o,dict(lip=D['lip']),lv);lip=A['lip'];ax=abs(P[:,0]);y=P[:,1];z=P[:,2];q=np.stack([ax,y,z],-1)
    base=np.array([.83,.545,.41]);c=np.tile(base,(len(P),1))
    def mixc(m,t):
        nonlocal c;m=np.clip(m,0,1)[:,None];c=c*(1-m)+np.asarray(t)*m
    d=lambda p,s:np.linalg.norm((q-np.array(p))*np.array(s),axis=1)
    mixc(ss(.40,0,d((.45,-.27,.70),(1,1.25,1)))*.55*blush,(.80,.32,.26));mixc(ss(.16,0,d((0,-.22,1.04),(1,1.1,.8)))*.28,(.80,.42,.32))
    mixc(ss(.30,0,d((.30,-.10,.85),(.9,1.7,.6)))*.25,(.92,.70,.56))
    e=np.hypot(ax-.285,(y-.075)*1.55);up=ss(-.012,.03,y+.02*np.cos((ax-.28)*9)-.004)*(z>.4)
    mixc(ss(.27,.05,e)*up*lidk,lid)
    b=D['brow'];bt=np.linspace(0,1,60);bp=crv(b[:,:3],bt);dd,ii=cKDTree(bp[:,:2]).query(np.stack([ax,y],-1));tt=bt[ii];br=ss(.012,-.010,dd-BW(tt))*ss(-.04,.2,tt)*(z>.3);mixc(br*.55,(.10,.055,.035))
    col(o,'skin',c);val(o,'lipm',lip);val(o,'lidm',ss(.24,.05,e)*up);val(o,'tz',ss(.55,.1,ax)*ss(-.9,.6,y))
    m=N('skin');bs=m.n('BsdfPrincipled');m.l(bs.outputs[0],m.out.inputs[0]);i=bs.inputs
    sk=m.attr('skin');lm=m.attr('lipm','Fac');ms=m.n('MapRange',_interpolation_type='SMOOTHSTEP');ms.inputs[1].default_value=.44;ms.inputs[2].default_value=.60;m.l(lm,ms.inputs[0]);L=ms.outputs[0]
    tc=m.n('TexCoord');no=m.n('TexNoise');no.inputs['Scale'].default_value=9;no.inputs['Detail'].default_value=6;m.l(tc.outputs['Object'],no.inputs['Vector'])
    hs=m.n('HueSaturation');hv=m.n('MapRange');hv.inputs[3].default_value=.88;hv.inputs[4].default_value=1.10;m.l(no.outputs[0],hv.inputs[0]);m.l(hv.outputs[0],hs.inputs['Value']);m.l(sk,hs.inputs['Color'])
    mx=m.n('Mix',_data_type='RGBA');m.l(L,mx.inputs['Factor']);m.l(hs.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(*lipcol,1);m.l(mx.outputs[2],i['Base Color'])
    i['Subsurface Weight'].default_value=1;bs.subsurface_method='BURLEY';i['Subsurface Radius'].default_value=(1,.42,.26);i['Subsurface Scale'].default_value=.022;sw=m.math('SUBTRACT',1.,m.math('MULTIPLY',L,.92));m.l(sw,i['Subsurface Weight'])
    rn=m.n('TexNoise');rn.inputs['Scale'].default_value=26;rn.inputs['Detail'].default_value=4;m.l(tc.outputs['Object'],rn.inputs['Vector']);rr=m.n('MapRange');rr.inputs[1].default_value=.3;rr.inputs[2].default_value=.7;rr.inputs[3].default_value=.40;rr.inputs[4].default_value=.54;m.l(rn.outputs[0],rr.inputs[0])
    rx=m.n('Mix');m.l(L,rx.inputs['Factor']);m.l(rr.outputs[0],rx.inputs[2]);rx.inputs[3].default_value=.30;m.l(rx.outputs[0],i['Roughness']);i['Specular IOR Level'].default_value=.45
    cw=m.math('MULTIPLY',L,.55);m.l(cw,i['Coat Weight']);i['Coat Roughness'].default_value=.10
    # поры и складки губ
    vo=m.n('TexVoronoi');vo.inputs['Scale'].default_value=70;m.l(tc.outputs['Object'],vo.inputs['Vector']);fn=m.n('TexNoise');fn.inputs['Scale'].default_value=150;fn.inputs['Detail'].default_value=3;m.l(tc.outputs['Object'],fn.inputs['Vector'])
    ph=m.math('ADD',m.math('MULTIPLY',m.math('POWER',vo.outputs[0],.5),.6),m.math('MULTIPLY',fn.outputs[0],.5))
    mp=m.n('Mapping');mp.inputs['Scale'].default_value=(46,3,5);m.l(tc.outputs['Object'],mp.inputs['Vector']);wn=m.n('TexNoise');wn.inputs['Scale'].default_value=1;wn.inputs['Detail'].default_value=2;m.l(mp.outputs[0],wn.inputs['Vector'])
    hx=m.n('Mix');m.l(L,hx.inputs['Factor']);m.l(m.math('MULTIPLY',ph,.0035),hx.inputs[2]);m.l(m.math('MULTIPLY',wn.outputs[0],.022),hx.inputs[3])
    bm=m.n('Bump');bm.inputs['Distance'].default_value=1.;bm.inputs['Strength'].default_value=.55;m.l(hx.outputs[0],bm.inputs['Height']);m.l(bm.outputs[0],i['Normal'])
    o.data.materials.clear();o.data.materials.append(m.m);return o,P
def hairmat(c=(.35,.10,.03),rough=.22,rad=.30,var=.35,name='hair'):
    m=N(name);h=m.n('BsdfHairPrincipled');h.parametrization='COLOR';hi=m.n('HairInfo');hv=m.n('HueSaturation');r=m.n('MapRange');r.inputs[3].default_value=1-var;r.inputs[4].default_value=1+var;m.l(hi.outputs['Random'],r.inputs[0]);m.l(r.outputs[0],hv.inputs['Value']);hv.inputs['Color'].default_value=(*c,1);m.l(hv.outputs[0],h.inputs['Color']);h.inputs['Roughness'].default_value=rough;h.inputs['Radial Roughness'].default_value=rad;m.l(h.outputs[0],m.out.inputs[0]);return m.m
def lashes(n=130,L0=.085,L1=.085,vol=1,rad=.0024):
    la=D['lash'];out=[];rr=[]
    for s in(1,-1):
        t=np.sort(rg.random(n));c=crv(la,t)
        for k in range(vol):
            L=(L0+L1*np.sin(np.pi*np.clip(.06+.74*t,0,1)))*(.82+.26*rg.random(n));fan=(rg.normal(size=n))*.12;ox=(t-.36)*1.25+fan;d=nz(np.stack([ox,-.80+.10*rg.normal(size=n),np.full(n,.56)],-1));U=nz(np.stack([ox*.4,np.full(n,.62),np.full(n,.78)],-1));u=np.linspace(0,1,10)[None,:,None]
            p=c[:,None]+np.array([0,.002,.003])+rg.normal(size=(n,1,3))*.0025+d[:,None]*L[:,None,None]*u*(1-.16*u)+U[:,None]*L[:,None,None]*(.46+.10*rg.random((n,1,1)))*u*u;p[...,0]*=s;out.append(p);rr.append(rad*(1-np.linspace(0,1,10)**1.5*.92)*np.ones((n,1)))
    m=N('lash');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(.006,.005,.005,1);b.inputs['Roughness'].default_value=.35;m.l(b.outputs[0],m.out.inputs[0]);curves('lash',np.concatenate(out),np.concatenate(rr),m.m)
def brows(n=520,c=(.06,.03,.018)):
    b=D['brow'];out=[];rr=[]
    for s in(1,-1):
        t=rg.random(n);ro=rg.random(n)*2-1;h=BW(t);q=crv(b,t);nn=nz(q[:,3:]);e=nz(crv(b[:,:3],np.minimum(1,t+.05))-crv(b[:,:3],np.maximum(0,t-.05)));U=nz(np.cross(nn,e));U*=np.sign(U[:,1:2])
        lean=1.25+(.22-1.25)*ss(0,.30,t)-np.where(ro>0,.55*ss(.12,.6,t)*ro,0)+rg.normal(size=n)*.10;L=(.055-.012*t)*(.75+.5*rg.random(n));d=nz(e+U*lean[:,None]);p=q[:,:3]+U*(ro*h)[:,None]+nn*.002;P=[p]
        for k in range(7):p=p+d*(L/7)[:,None]+nn*(L*.12*(1-k/5))[:,None]/7*2;P.append(p);d=nz(d+e*.13-U*.03)
        P=np.stack(P,1);P[...,0]*=s;out.append(P);rr.append(.0017*(1-np.linspace(0,1,8)**2*.85)*np.ones((n,1)))
    curves('brow',np.concatenate(out),np.concatenate(rr),hairmat(c,.35,.4,.3,'browm'))
def fuzz(P,n=14000):
    pass
def hair(kind='W',n=42000,c=(.35,.10,.03),rad=.0017,jit=.030,cut=True,seed=3,rough=.22):
    G=np.fromfile(f'/tmp/bl/h_{kind}.bin',np.float32).reshape(-1,24,4)[...,:3].astype(float);M=np.fromfile('/tmp/bl/h_M.bin',np.float32).reshape(-1,4);g=np.random.default_rng(seed);k=24;u=np.linspace(0,1,k)
    if kind=='L' and cut: # до линии стрижки
        a=u[None]*M[:,0:1]*(k-1);i=np.minimum(k-2,a.astype(int));f=(a-i)[...,None];r=np.arange(len(G))[:,None];G=G[r,i]*(1-f)+G[r,i+1]*f
    tr=cKDTree(G[:,0]);i=g.integers(0,len(G),n);nb=tr.query(G[i,0],k=6)[1];j=nb[np.arange(n),g.integers(1,6,n)];tipd=np.linalg.norm(G[i,-1]-G[j,-1],axis=1);w=(g.random(n)*.5*(tipd<.45))[:,None,None]
    P=G[i]*(1-w)+G[j]*w;o=g.normal(size=(n,1,3))*jit*.5;clump=(1-.45*ss(.2,.9,u))[None,:,None];ph=g.random((n,1))*6.28;fq=3+g.random((n,1))*4;fr=np.stack([np.sin(u[None]*fq+ph),np.cos(u[None]*fq*.8+ph*1.7),np.sin(u[None]*fq*1.2+ph*2.3)],-1)*(.010*u[None,:,None]);fl=(g.random((n,1,1))<.05)*fr*2.2
    P=P+o*clump+fr+fl;Lk=1-g.random((n,1))*.05;a=u[None]*Lk*(k-1);ii=np.minimum(k-2,a.astype(int));f=(a-ii)[...,None];r=np.arange(n)[:,None];P=P[r,ii]*(1-f)+P[r,ii+1]*f
    R=rad*(.75+.5*g.random((n,1)))*(1-.55*ss(.75,1,u))[None];return curves('hair',P,R,hairmat(c,rough))
def lights(k=1.):
    area((-1.6,2.6,4.2),(0,-.1,.4),2.2,130*k);area((2.6,.6,3.4),(0,-.1,.4),2.4,26*k,(1,.94,.90));area((-3.0,1.4,-2.2),(0,.2,0),1.0,150*k,(1,.97,.94),sy=2.6);area((3.0,1.8,-2.0),(0,.2,0),1.0,170*k,(1,.97,.94),sy=2.6);area((0,-3.2,2.4),(0,-.3,.3),2.4,16*k,(1,.92,.88))
    w=bpy.context.scene.world;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.82,.80,1);w.node_tree.nodes['Background'].inputs[1].default_value=.16
