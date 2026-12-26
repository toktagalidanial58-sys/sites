import bpy,numpy as np,math,sys,time
from mathutils import Vector
R=np.random.default_rng(3);C=bpy.context
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.world=bpy.data.worlds.new('w');return s
def link(o):bpy.context.scene.collection.objects.link(o);return o
def mesh(name,V,F,mat=None,smooth=False):
    m=bpy.data.meshes.new(name);m.from_pydata([tuple(v) for v in V],[],F)
    if smooth:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    if mat:m.materials.append(mat)
    return link(bpy.data.objects.new(name,m))
def box(name,c,s,mat,bev=0):
    x,y,z=[a/2 for a in s];V=[(i*x+c[0],j*y+c[1],k*z+c[2]) for i in(-1,1) for j in(-1,1) for k in(-1,1)]
    o=mesh(name,V,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],mat)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    return o
def tubes(name,lines,r,mat,res=3,cyc=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res
    for L in lines:
        s=c.splines.new('POLY');s.points.add(len(L)-1);s.points.foreach_set('co',np.c_[np.asarray(L,float),np.ones(len(L))].ravel());s.use_cyclic_u=cyc
    c.materials.append(mat);return link(bpy.data.objects.new(name,c))
def pbr(name,col,rough=.5,metal=0,spec=.5,**k):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def noise_bump(m,scale,strength,dist=.002,detail=6):
    t=m.node_tree;b=t.nodes['Principled BSDF'];n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;q=t.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=strength;q.inputs['Distance'].default_value=dist
    g=t.nodes.new('ShaderNodeTexCoord');t.links.new(g.outputs['Object'],n.inputs['Vector']);t.links.new(n.outputs['Fac'],q.inputs['Height']);t.links.new(q.outputs['Normal'],b.inputs['Normal']);return n
def emit(name,col,e):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial');x=t.nodes.new('ShaderNodeEmission');x.inputs[0].default_value=(*col,1);x.inputs[1].default_value=e;t.links.new(x.outputs[0],o.inputs[0]);return m
HL,HW=21.,11.
def lines_img():
    s=100;W,H=int(2*HW*s)+400,int(2*HL*s)+400;im=np.zeros((H,W),np.float32)
    yy,xx=np.mgrid[0:H,0:W];X=(xx-W/2)/s;Y=(yy-H/2)/s;w=.045
    def on(d):np.maximum(im,(np.abs(d)<w)*1.,out=im)
    a=np.maximum(np.abs(X)-HW,np.abs(Y)-HL);on(a);im[(np.abs(Y)<w)&(np.abs(X)<HW)]=1;on(np.hypot(X,Y)-3);im[np.hypot(X,Y)<.1]=1
    for s_ in(-1,1):
        Yg=HL-s_*Y;d=np.hypot(np.maximum(np.abs(X)-1.5,0),Yg)-6;im[(np.abs(d)<w)&(Yg>0)]=1;im[np.hypot(X,Yg-6)<.1]=1
    b=bpy.data.images.new('lines',W,H,float_buffer=False);b.colorspace_settings.name='Non-Color';b.pixels.foreach_set(np.repeat(im[:,:,None],4,2).ravel());b.pack();return b,W/s,H/s
def turfmat(im,W,H,blade=True):
    m=bpy.data.materials.new('turf');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];N=t.nodes.new;L=t.links.new
    g=N('ShaderNodeNewGeometry');mp=N('ShaderNodeVectorMath');mp.operation='MULTIPLY_ADD';mp.inputs[1].default_value=(1/W,1/H,0);mp.inputs[2].default_value=(.5,.5,0);L(g.outputs['Position'],mp.inputs[0])
    ti=N('ShaderNodeTexImage');ti.image=im;ti.extension='CLIP';L(mp.outputs[0],ti.inputs[0])
    if blade:
        h=N('ShaderNodeHairInfo');cr=N('ShaderNodeValToRGB');L(h.outputs['Random'],cr.inputs[0]);e=cr.color_ramp.elements;e[0].color=(.024,.074,.016,1);e[1].color=(.070,.170,.042,1);x=e.new(.55);x.color=(.042,.122,.022,1);x=e.new(.93);x.color=(.13,.17,.045,1)
        n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.35;L(g.outputs['Position'],n.inputs[0]);hv=N('ShaderNodeHueSaturation');ma=N('ShaderNodeMapRange');ma.inputs[1].default_value=.3;ma.inputs[2].default_value=.7;ma.inputs[3].default_value=.52;ma.inputs[4].default_value=.80;L(n.outputs[0],ma.inputs[0]);L(ma.outputs[0],hv.inputs['Value']);L(cr.outputs[0],hv.inputs['Color'])
        mx=N('ShaderNodeMix');mx.data_type='RGBA';L(ti.outputs[0],mx.inputs[0]);L(hv.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.72,.73,.70,1);L(mx.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.42;b.inputs['Specular IOR Level'].default_value=.35
        b.inputs['Subsurface Weight'].default_value=0
    else:
        mx=N('ShaderNodeMix');mx.data_type='RGBA';L(ti.outputs[0],mx.inputs[0]);mx.inputs[6].default_value=(.016,.035,.012,1);mx.inputs[7].default_value=(.30,.30,.28,1);L(mx.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.95
    return m
def turf(density=17000):
    im,W,H=lines_img();mb=turfmat(im,W,H);mg=turfmat(im,W,H,False);mesh('ground',[(-16,-26,0),(16,-26,0),(16,26,0),(-16,26,0)],[(0,1,2,3)],mg)
    P=[]
    for v in range(2):
        n=density;k=4;nt=n//6;c=R.random((nt,2))-.5;b=np.repeat(c,6,0)+R.normal(0,.0035,(nt*6,2));n=len(b);a=R.random(n)*6.28;lean=np.abs(R.normal(0,.013,n))+.003;hh=R.uniform(.030,.043,n)+0.
        t=np.linspace(0,1,k);p=np.zeros((n,k,3));p[:,:,0]=b[:,:1]+np.cos(a)[:,None]*lean[:,None]*t**1.8;p[:,:,1]=b[:,1:]+np.sin(a)[:,None]*lean[:,None]*t**1.8;p[:,:,2]=hh[:,None]*t*(1-.25*(lean[:,None]/.05)*t)
        h=bpy.data.hair_curves.new('g%d'%v);h.add_curves([k]*n);h.position_data.foreach_set('vector',p.astype(np.float32).ravel());r=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');r.data.foreach_set('value',(np.ones((n,1))*np.array([.00085,.0008,.00065,.00022])).astype(np.float32).ravel());h.materials.append(mb);P.append(h)
    for i in range(-14,14):
        for j in range(-25,25):
            o=bpy.data.objects.new('p',P[R.integers(2)]);o.location=(i+.5,j+.5,0);o.rotation_euler[2]=R.integers(4)*math.pi/2;link(o)
def ball(loc=(0,14.,.109),rot=(.5,.35,.2),rad=.109,lv=7):
    ph=(1+5**.5)/2;v=[]
    for a in(-1,1):
        for b in(-1,1):v+=[(0,a,b*ph),(a,b*ph,0),(b*ph,0,a)]
    v=np.array(v,float);v/=np.linalg.norm(v[0]);D=v@v.T;e=np.sort(np.unique(D.round(5)))[-2];H=[]
    for i in range(12):
        for j in range(i):
            for k in range(j):
                if min(D[i,j],D[j,k],D[i,k])>e-.01:c=v[i]+v[j]+v[k];H.append(c/np.linalg.norm(c))
    H=np.array(H);hp=.9393;hh=.9149;n=np.r_[v/hp,H/hh]
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv,radius=1);o=bpy.context.object;m=o.data;q=np.zeros(len(m.vertices)*3);m.vertices.foreach_get('co',q);q=q.reshape(-1,3);q/=np.linalg.norm(q,axis=1)[:,None]
    s=q@n.T;top=np.sort(s,1);gap=top[:,-1]-top[:,-2];idx=s.argmax(1);f=1-np.exp(-(gap/.012)**1.3);puff=1-np.exp(-gap/.09)
    r_=1-.021*(1-f)+.008*puff;m.vertices.foreach_set('co',(q*r_[:,None]*rad).ravel())
    a=m.attributes.new('pent','FLOAT','POINT');a.data.foreach_set('value',(idx<12).astype(np.float32));a=m.attributes.new('seam','FLOAT','POINT');a.data.foreach_set('value',f.astype(np.float32))
    m.polygons.foreach_set('use_smooth',[True]*len(m.polygons));mt=pbr('ball',(.8,.8,.78),.34,0,.5,Coat_Weight=.25,Coat_Roughness=.18);noise_bump(mt,900,.12,.0006,3);t=mt.node_tree;b=t.nodes['Principled BSDF']
    at=t.nodes.new('ShaderNodeAttribute');at.attribute_name='pent';x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(.79,.785,.76,1);x.inputs[7].default_value=(.012,.045,.030,1);t.links.new(at.outputs['Fac'],x.inputs[0])
    as_=t.nodes.new('ShaderNodeAttribute');as_.attribute_name='seam';y=t.nodes.new('ShaderNodeMix');y.data_type='RGBA';y.inputs[6].default_value=(.10,.10,.09,1);t.links.new(as_.outputs['Fac'],y.inputs[0]);t.links.new(x.outputs[2],y.inputs[7]);t.links.new(y.outputs[2],b.inputs['Base Color'])
    m.materials.clear();m.materials.append(mt);o.location=loc;o.rotation_euler=rot;return o
def goal(y,s,mats):
    w,h,d=1.5,2.,1.;mp,mn=mats;q=lambda x,dy,z:(x,y+s*dy,z);r=.04
    tubes('posts',[[q(-w,0,0),q(-w,0,h),q(w,0,h),q(w,0,0)]],r,mp,6);tubes('frame',[[q(a,0,h),q(a,.55,h-.05),q(a,d,.03),q(a,0,.03)] for a in(-w,w)]+[[q(-w,d,.03),q(w,d,.03)]],.018,mp)
    st=.1;L=[]
    prof=[(0,h),(.55,h-.05),(d,.03)];ln=np.cumsum([0]+[math.dist(prof[i],prof[i+1]) for i in range(2)])
    def pr(t):
        i=0 if t<ln[1] else 1;u=(t-ln[i])/(ln[i+1]-ln[i]);a,b=prof[i],prof[i+1];return a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u
    T=np.linspace(0,ln[2],28)
    def P(x,t):
        a,b=pr(t);sg=.07*math.sin(math.pi*(x+w)/(2*w))*math.sin(math.pi*t/ln[2]);return q(x,a+sg*.6,b-sg*.7)
    for x in np.linspace(-w,w,31):L.append([P(x,t) for t in T])
    for t in T:L.append([P(x,t) for x in np.linspace(-w,w,31)])
    for a in(-w,w):
        for z in np.arange(.1,h,.1):
            m=.55+(d-.55)*(h-.05-z)/(h-.08);L.append([q(a,u,z) for u in np.linspace(0,m,8)])
        for u in np.arange(.1,d,.1):
            top=h-.05*u/.55 if u<.55 else h-.05-(u-.55)/(d-.55)*(h-.08);L.append([q(a,u,z) for z in np.linspace(0,top,8)])
    tubes('net',L,.0016,mn,1)
def hall():
    steel=pbr('steel',(.55,.56,.55),.42,.25);dark=pbr('dark',(.018,.026,.022),.5);mem=pbr('mem',(.80,.80,.77),.75);noise_bump(mem,.8,.25,.05,2);wall=pbr('wall',(.030,.052,.042),.6);wood=pbr('wood',(.32,.19,.10),.55)
    W=15.;E=4.2;top=9.6
    def arc(r=0):
        a=np.linspace(-1,1,33);x=a*W;z=E+(top-E)*(1-np.abs(a)**2.1);return np.c_[x*(1-r/W),z-r*np.ones(33)]
    A=arc();V=[];F=[];ys=np.linspace(-27,25.5,60)
    for y in ys:V+=[(x,y,z) for x,z in A]
    for j in range(59):
        for i in range(32):F.append((j*33+i,j*33+i+1,(j+1)*33+i+1,(j+1)*33+i))
    mesh('mem',V,F,mem,True)
    t1,t2=[],[];B_=arc(.55)
    for y in np.arange(-26,26,5.1):
        t1.append([(x,y,z-.12) for x,z in A]);t1.append([(x,y,z) for x,z in B_])
        for i in range(0,32):p=A[i] if i%2 else B_[i];q=B_[i+1] if i%2 else A[i+1];t2.append([(p[0],y,p[1]-.12),(q[0],y,q[1])])
        for s in(-1,1):t1.append([(s*W,y,0),(s*W,y,E)])
    tubes('ch',t1,.055,steel);tubes('dg',t2,.024,steel);tubes('pu',[[(A[i][0],-27,A[i][1]-.05),(A[i][0],25.5,A[i][1]-.05)] for i in range(2,32,3)],.03,steel)
    for s in(-1,1):
        box('sw',(s*(W+.1),-.75,2.1),(.12,52.5,4.4),wall);box('bd',(s*(HW+1.6),-.5,.55),(.06,46,1.1),dark,.01);box('cap',(s*(HW+1.6),-.5,1.13),(.12,46,.05),wood,.01)
    # торец: остекление
    y=25.5
    M=[[(x,y,0),(x,y,E+(top-E)*(1-abs(x/W)**2.1))] for x in np.arange(-15,15.1,2.5)];M+=[[(-W*(max(0,1-(max(z-E,0)/(top-E))))**(1/2.1),y,z),(W*(max(0,1-(max(z-E,0)/(top-E))))**(1/2.1),y,z)] for z in(1.15,3.4,5.6,7.8)]
    tubes('mul',M,.045,dark,2);box('ew',(0,y,.55),(30,.12,1.1),wall)
    box('back',(0,-27,5),(32,.1,12),wall)
    lp=emit('lamp',(1,.90,.76),26)
    for x in(-7.2,0,7.2):
        for y in np.arange(-22,24,6.4):
            z=E+(top-E)*(1-abs(x/W)**2.1)-1.05;box('hl',(x,y,z+.05),(.34,1.5,.07),dark,.01);mesh('le',[(x-.14,y-.7,z),(x+.14,y-.7,z),(x+.14,y+.7,z),(x-.14,y+.7,z)],[(0,1,2,3)],lp)
            l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=.5;l.size_y=1.6;l.energy=520;l.color=(1,.90,.76);o=bpy.data.objects.new('a',l);o.location=(x,y,z-.03);link(o);o.visible_camera=False
def uplight():
    for y in (-18,-6,6,18):
        for x in (-11.5,11.5):
            l=bpy.data.lights.new('u','AREA');l.size=2.5;l.energy=190;l.color=(1,.90,.76);l.spread=2.6;o=bpy.data.objects.new('u',l);o.location=(x,y,3.2);o.rotation_euler=(math.pi,0.25*(1 if x>0 else -1),0);link(o);o.visible_camera=False
def outside():
    w=bpy.context.scene.world;w.use_nodes=True;t=w.node_tree;b=t.nodes.get('Background') or t.nodes.new('ShaderNodeBackground');N=t.nodes.new
    g=N('ShaderNodeTexCoord');s=N('ShaderNodeSeparateXYZ');r=N('ShaderNodeValToRGB');t.links.new(g.outputs['Generated'],s.inputs[0]);t.links.new(s.outputs[2],r.inputs[0]);e=r.color_ramp.elements;e[0].color=(.62,.36,.27,1);e[1].position=.5;e[1].color=(.030,.062,.15,1);x=e.new(.09);x.color=(.40,.34,.40,1);x=e.new(.22);x.color=(.13,.19,.34,1);t.links.new(r.outputs[0],b.inputs[0]);b.inputs[1].default_value=.75
    o=t.nodes.get('World Output') or N('ShaderNodeOutputWorld');t.links.new(b.outputs[0],o.inputs[0])
    n=260;X=np.linspace(-900,900,n);Y=np.linspace(500,1300,90);V=[];rg=np.random.default_rng(5);oc=[(rg.uniform(.6,1.4,3),rg.uniform(0,6.28,3)) for _ in range(7)]
    for y in Y:
        for x in X:
            h=0;f=1/420.;a=1.
            for (fr,p) in oc:h+=a*(1-abs(math.sin(x*f*fr[0]*3+p[0]+math.sin(y*f*2+p[1]))));f*=2.02;a*=.5
            k=(y-500)/800;V.append((x,y,-30+k*(52+h*66)))
    F=[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(89) for i in range(n-1)]
    m=pbr('mt',(.5,.55,.66),.9);t=m.node_tree;b=t.nodes['Principled BSDF'];g=t.nodes.new('ShaderNodeNewGeometry');s=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(g.outputs['Position'],s.inputs[0]);q=t.nodes.new('ShaderNodeMapRange');q.inputs[1].default_value=28;q.inputs[2].default_value=95;t.links.new(s.outputs[2],q.inputs[0]);x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[7].default_value=(.75,.78,.88,1);t.links.new(q.outputs[0],x.inputs[0]);hz=t.nodes.new('ShaderNodeValToRGB');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-30;mr.inputs[2].default_value=60;t.links.new(s.outputs[2],mr.inputs[0]);t.links.new(mr.outputs[0],hz.inputs[0]);he=hz.color_ramp.elements;he[0].color=(.34,.33,.42,1);he[1].color=(.075,.09,.14,1);t.links.new(hz.outputs[0],x.inputs[6]);t.links.new(x.outputs[2],b.inputs['Base Color']);mesh('mts',V,F,m,False)
    mesh('snow',[(-900,26,-.3),(900,26,-.3),(900,520,-31),(-900,520,-31)],[(0,1,2,3)],pbr('sn',(.35,.40,.52),.9))
def city():
    rg=np.random.default_rng(9);V=[];F=[]
    for i in range(1100):
        y=rg.uniform(150,480);x=rg.uniform(-1,1)*y*.95;z=-.3-31*(y-26)/494+rg.uniform(1,9)*(y/300);r=rg.uniform(.07,.2)*y/260;k=len(V);V+=[(x-r,y,z),(x,y,z-r),(x+r,y,z),(x,y,z+r)];F.append((k,k+1,k+2,k+3))
    mesh('city',V,F,emit('cl',(1,.62,.28),12))
def cam(e,a,fov,w,h,f=0,focus=None):
    c=bpy.data.cameras.get('c') or bpy.data.cameras.new('c');o=bpy.data.objects.get('c') or link(bpy.data.objects.new('c',c));c.sensor_fit='VERTICAL';c.angle_y=math.radians(fov);c.clip_end=5000;c.clip_start=.01;o.location=e;o.rotation_euler=(Vector(a)-Vector(e)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o;c.dof.use_dof=bool(f)
    if f:c.dof.aperture_fstop=f;c.dof.focus_distance=math.dist(e,focus or a)
def render(path,w,h,spp,ex=0.,look='AgX - Medium High Contrast'):
    s=bpy.context.scene;s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=spp;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.04;s.cycles.use_denoising=True;s.view_settings.view_transform='AgX';s.view_settings.look=look;s.view_settings.exposure=ex
    s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=2;s.cycles.transparent_max_bounces=6;s.cycles.caustics_reflective=False;s.cycles.sample_clamp_indirect=3;s.render.use_persistent_data=True;s.cycles.use_light_tree=True
    s.render.image_settings.file_format='PNG';s.render.filepath=path;t=time.time();bpy.ops.render.render(write_still=True);print('render',path,round(time.time()-t,1),flush=True)
def build(b=True):
    reset();turf();hall();uplight();outside();city();w=pbr('post',(.82,.82,.80),.3,0,.5,Coat_Weight=.3);n=pbr('net',(.78,.78,.76),.7);goal(HL,1,(w,n));goal(-HL,-1,(w,n))
    if b:ball()
