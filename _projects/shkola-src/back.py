from face import *
from scipy.ndimage import map_coordinates
SD=D['sdf'];g0,g1=D['g0'],D['g1'];dm=np.array(SD.shape)[::-1]
def sd(p):
    q=(p-g0)/(g1-g0)*(dm-1);return map_coordinates(SD,[q[:,2],q[:,1],q[:,0]],order=1,mode='nearest')
def grad(p,e=.05):
    return nz(np.stack([sd(p+np.eye(3)[i]*e)-sd(p-np.eye(3)[i]*e) for i in range(3)],-1))
K=88
def guides(L=2.95,vol=.23,seed=1):
    g=np.random.default_rng(seed);p=D['R'].astype(float).copy();nrm=nz(D['RN'].astype(float));n=len(p);C=np.array([.10,1.02,-.22]);r=p-C;sw=np.stack([p[:,0]*.45+.10,-.30-.0*p[:,1],-np.ones(n)],-1);d=sw-nrm*(sw*nrm).sum(1)[:,None];d=nz(d);d=nz(d+nrm*.03);lay=g.random(n);side=np.sign(p[:,0]);P=[p.copy()];ds=L/(K-1)
    for k in range(1,K):
        t=k/(K-1);y=p[:,1];back=ss(.35,-.75,y);a=.105
        G=np.stack([p[:,0]*.16*ss(.6,-.2,y)*(1-ss(-.5,-1.1,y)),-np.ones(n),-(ss(-.35,.6,p[:,2])*1.25)*(1-.4*back)],-1)
        zt=-.52-.34*lay-.05*(1-(p[:,0]/1.)**2)-.18*ss(-.75,-1.05,y);G[:,2]+=(zt-p[:,2])*(2.2+2.5*ss(-.6,-1.,y))*back
        d=nz(d*(1-a)+nz(G)*a*1.35);q=p+d*ds;m=.028+vol*(.20+.80*lay)*ss(0,.14,t)+.115*ss(-.95,-1.2,q[:,1]);s=sd(q);gr=grad(q)
        w=np.where(s<m,(m-s)*.85,np.where(q[:,1]>.15,-(s-m)*.16*ss(.15,.5,q[:,1]),0));q=q+gr*w[:,None];lim=1.02+.10*lay;ov=np.abs(q[:,0])-lim;q[:,0]-=np.sign(q[:,0])*np.maximum(ov,0)*.25*back
        d=nz(q-p);p=p+d*ds;P.append(p.copy())
    return np.stack(P,1),lay
def style(P,lay,wave=0.,mess=0.,cut=None,seed=2):
    g=np.random.default_rng(seed);P=P.copy();n=len(P);y=P[...,1];x=P[...,0];t=np.linspace(0,1,K)[None]
    if mess:
        cid=np.floor(P[:,0]*4.5);h=np.abs(np.sin(cid@np.array([12.98,78.23,37.71]))*43758.5453)%1;ph=h[:,None]*6.28*7;am=mess*ss(.04,.45,t)
        for f,a in((5,.6),(11,.35),(23,.16)):
            fr=f*(.7+.6*h[:,None]);P[...,0]+=am*a*np.sin(t*fr+ph)*1.0;P[...,2]+=am*a*np.cos(t*fr*.9+ph*1.7)*.8;P[...,1]+=am*a*.35*np.sin(t*fr*1.1+ph*2.1)
        P+=(g.normal(size=(n,1,3))*.05*mess/.1)*ss(.1,.9,t)[...,None]
    if wave:
        A=wave*ss(.30,-.25,y)*(1+.25*ss(-.6,-1.2,y));f=y*5.6+x*.75+.5*(lay[:,None]-.5)+.6;P[...,0]+=A*np.sin(f)*1.0;P[...,2]+=A*np.cos(f)*.75;P[...,1]+=A*.12
        P[...,0]*=1+.06*wave/.1*ss(-.4,-1.,y)
    if wave or mess: # не проваливаться в голову и ткань
        for _ in range(3):
            q=P.reshape(-1,3);s=sd(q);m=(.030+.05*np.repeat(lay,K)*np.tile(ss(0,.14,np.linspace(0,1,K)),n))+.115*ss(-.95,-1.2,q[:,1]);b=(s<m)&(np.tile(np.arange(K),n)>1);q[b]+=grad(q[b])*((m-s)[b]*.9)[:,None];P=q.reshape(n,K,3)
        for _ in range(2):P[:,1:-1]=P[:,1:-1]*.5+(P[:,:-2]+P[:,2:])*.25
    if cut is not None:
        yl=cut+.03*x*0;out=np.empty_like(P)
        for i in range(n):
            b=np.nonzero(P[i,:,1]<yl)[0];e=(b[0] if len(b) else K-1);u=np.linspace(0,e,K);j=np.minimum(K-2,u.astype(int));f=(u-j)[:,None];out[i]=P[i,j]*(1-f)+P[i,j+1]*f
        P=out
    return P[:,::2] if False else P
def strands(G,n=46000,c=(.30,.05,.012),rad=.0019,jit=.046,seed=3,rough=.2,frizz=.010,fly=.04,tiplen=.03,name='hair',var=.3,clump=.40):
    g=np.random.default_rng(seed);k=44;idx=np.linspace(0,K-1,k);j=np.minimum(K-2,idx.astype(int));f=(idx-j)[None,:,None];G=G[:,j]*(1-f)+G[:,j+1]*f;u=np.linspace(0,1,k)
    tr=cKDTree(G[:,0]);i=g.integers(0,len(G),n);nb=tr.query(G[i,0],k=7)[1];j=nb[np.arange(n),g.integers(1,7,n)];td=np.linalg.norm(G[i,-1]-G[j,-1],axis=1);w=(g.random(n)*.5*(td<.4))[:,None,None]
    P=G[i]*(1-w)+G[j]*w+g.normal(size=(n,1,3))*jit*.55*(1-clump*ss(.15,.8,u))[None,:,None]
    ph=g.random((n,1))*6.28;fq=3+g.random((n,1))*5;fr=np.stack([np.sin(u[None]*fq+ph),np.cos(u[None]*fq*.8+ph*1.7)*.6,np.sin(u[None]*fq*1.2+ph*2.3)],-1);P=P+fr*(frizz*ss(0,.4,u))[None,:,None]*(1+(g.random((n,1,1))<fly)*5)
    Lk=1-g.random((n,1))**2*tiplen;a=u[None]*Lk*(k-1);ii=np.minimum(k-2,a.astype(int));f=(a-ii)[...,None];r=np.arange(n)[:,None];P=P[r,ii]*(1-f)+P[r,ii+1]*f
    return curves(name,P,rad*(.7+.6*g.random((n,1)))*(1-.5*ss(.7,1,u))[None],hairmat(c,rough,.3,var))
def cape(c=(.010,.075,.062)):
    o=mesh('cape',D['V'],D['Q']);P,_=subdiv(o,dict(lip=D['lip']),3);x,y,z=P.T;k=(-1.18-.10*z)-y+.0*x;n=np.zeros(len(P)*3,np.float32);o.data.vertices.foreach_get('normal',n);n=n.reshape(-1,3);n=np.stack([n[:,0],n[:,2],-n[:,1]],-1)
    an=np.arctan2(x,z+.10);fold=(np.cos(an*11+np.sin(k*2.6+an*2)*1.1)*.6+np.cos(an*23+k*3.)*.25+np.cos(an*5-k*2)*.5);dsp=.035+.05*ss(0,.5,k)+.030*fold*ss(.02,.7,k);P2=P+n*dsp[:,None];keep=k>0
    o.data.vertices.foreach_set('co',B(P2).astype(np.float32).ravel());
    import bmesh
    bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table();bmesh.ops.delete(bm,geom=[bm.verts[i] for i in np.nonzero(~keep)[0]],context='VERTS');bm.to_mesh(o.data);bm.free();o.data.update()
    md=o.modifiers.new('t','SOLIDIFY');md.thickness=.022;md.offset=1
    m=N('satin');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=.46;b.inputs['Sheen Weight'].default_value=.35;b.inputs['Specular IOR Level'].default_value=.45;m.l(b.outputs[0],m.out.inputs[0]);o.data.materials.clear();o.data.materials.append(m.m);return o
def blights(k=1.):
    area((-2.8,3.0,-4.2),(0,-.3,0),1.6,230*k);area((3.4,.9,-3.2),(0,-.4,0),1.8,48*k,(1,.95,.9));area((3.0,2.2,2.6),(0,-.2,0),1.0,210*k,(1,.96,.92),sy=3.);area((-3.2,1.2,2.4),(0,-.4,0),1.0,150*k,(1,.95,.9),sy=3.);area((0,4.4,-.6),(0,.4,0),1.4,60*k)
    w=bpy.context.scene.world;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.82,.80,1);w.node_tree.nodes['Background'].inputs[1].default_value=.15
BROWN=(.150,.060,.027);COP=(.36,.060,.012)
def scene(k,col=None,n=46000):
    reset();head(blush=0,lidk=0,lv=2);cape();G,lay=guides()
    if k==0:st=style(G,lay,mess=.075,seed=4);strands(st,n,col or BROWN,frizz=.045,fly=.16,rough=.42,tiplen=.25,clump=.1,jit=.05)
    if k==1:strands(style(G,lay,cut=-1.95),n,col or BROWN,tiplen=.10)
    if k==2:strands(style(G,lay,cut=-1.32),n,col or BROWN,tiplen=.015)
    if k==3:strands(style(G,lay,wave=.115,cut=-1.50),n,col or COP,tiplen=.02,rough=.17)
    blights();cam((1.2,.30,-9.0),(0,-.50,-.1),.415)
