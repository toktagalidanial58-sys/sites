import bpy,math,random,sys,time
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
mode,W,H,SPP,OUT=A[0],int(A[1]),int(A[2]),int(A[3]),A[4]
random.seed(7);bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;Co=S.collection;U=2.37;F=-3.55
def mat(n,c=(.5,.5,.5),r=.5,m=0,em=0,tr=0,ior=1.45,coat=0):
    M=bpy.data.materials.new(n);M.use_nodes=True;t=M.node_tree;b=[x for x in t.nodes if x.type=='BSDF_PRINCIPLED'][0]
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['IOR'].default_value=ior;b.inputs['Transmission Weight'].default_value=tr;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=em
    return M,t,b
def noise(t,sc,det=8,rough=.6,dist=0,vec=None):
    n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=rough;n.inputs['Distortion'].default_value=dist
    if vec is None:
        g=t.nodes.new('ShaderNodeNewGeometry');vec=g.outputs['Position']
    t.links.new(vec,n.inputs['Vector']);return n.outputs[0]
def ramp(t,src,stops):
    r=t.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for x,(p,c) in zip(e,stops):x.position=p;x.color=(*c,1) if len(c)==3 else (c[0],)*3+(1,)
    t.links.new(src,r.inputs[0]);return r.outputs[0]
def bump(t,b,src,s,d=.05):
    n=t.nodes.new('ShaderNodeBump');n.inputs['Strength'].default_value=s;n.inputs['Distance'].default_value=d;t.links.new(src,n.inputs['Height']);t.links.new(n.outputs[0],b.inputs['Normal'])
floor,t,b=mat('floor',(.2,.2,.2),.2);n1=noise(t,.55,10,.65,.6);n2=noise(t,5,10,.7);
c=ramp(t,n1,[(.30,(.075,.077,.078)),(.55,(.145,.146,.145)),(.75,(.21,.208,.20))]);t.links.new(c,b.inputs['Base Color']);t.links.new(ramp(t,n1,[(.32,(.07,)),(.52,(.16,)),(.72,(.38,))]),b.inputs['Roughness']);bump(t,b,n2,.06,.03);b.inputs['Coat Weight'].default_value=.35;b.inputs['Coat Roughness'].default_value=.06
wall,t,b=mat('wall',(.3,.31,.32),.75);n1=noise(t,.35,10,.6,.4);t.links.new(ramp(t,n1,[(.3,(.20,.205,.21)),(.7,(.33,.335,.335))]),b.inputs['Base Color']);bump(t,b,noise(t,9,8,.7),.18,.03)
conc,t,b=mat('conc',(.3,.3,.3),.8);t.links.new(ramp(t,noise(t,.9,12,.68,.3),[(.3,(.17,.17,.168)),(.7,(.34,.335,.325))]),b.inputs['Base Color']);bump(t,b,noise(t,14,8,.7),.25,.04)
steel=mat('steel',(.40,.42,.43),.28,1)[0];dark=mat('dark',(.030,.032,.034),.42,.3)[0];black=mat('blk',(.008,.008,.009),.16,0,coat=.6)[0];rub=mat('rub',(.015,.015,.015),.7)[0]
door,t,b=mat('door',(.42,.44,.45),.38);t.links.new(ramp(t,noise(t,2.2,8),[(.3,(.32,)),(.7,(.50,))]),b.inputs['Roughness'])
cab=mat('cab',(.16,.018,.014),.28,.1,coat=.7)[0];wood,t,b=mat('wood',(.30,.17,.085),.5);t.links.new(ramp(t,noise(t,3,8,.6,2.5),[(.3,(.19,.10,.05)),(.7,(.36,.21,.11))]),b.inputs['Base Color'])
glass=mat('glass',(.86,.965,.93),.0,0,tr=1,ior=1.5)[0];lamp=mat('lamp',(1,.965,.91),.5,0,em=24)[0];dusk=mat('dusk',(.16,.30,.62),.5,0,em=1.5)[0];exitm=mat('exit',(.05,.9,.35),.5,0,em=3)[0];orange=mat('or',(.55,.16,.02),.45)[0]
def add(n,v,f,m,smooth=False,bev=0):
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.update();me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    o=bpy.data.objects.new(n,me);Co.objects.link(o)
    if bev:x=o.modifiers.new('b','BEVEL');x.width=bev;x.segments=2;x.limit_method='ANGLE'
    return o
def box(x,y,z,sx,sy,sz,m,bev=0,rz=0,rx=0):
    a,b2,c=sx/2,sy/2,sz/2;v=[(i*a,j*b2,k*c) for i in(-1,1) for j in(-1,1) for k in(-1,1)];o=add('b',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,bev=bev);o.location=(x,y,z);o.rotation_euler=(rx,0,rz);return o
def cyl(p,q,r,m,n=20):
    from mathutils import Vector as V
    p,q=V(p),V(q);d=(q-p);L=d.length;Q=d.to_track_quat('Z','Y');v=[(r*math.cos(6.2832*i/n),r*math.sin(6.2832*i/n),z) for z in(0,L) for i in range(n)];f=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n))[::-1],tuple(range(n,2*n))];o=add('c',v,f,m);[setattr(pp,'use_smooth',len(pp.vertices)==4) for pp in o.data.polygons];o.location=p;o.rotation_mode='QUATERNION';o.rotation_quaternion=Q;return o
X=15*U/2+3;Y0,Y1=-34,36;Z=F+4.6*U
add('floor',[(-X,Y0,F),(X,Y0,F),(X,Y1,F),(-X,Y1,F)],[(0,1,2,3)],floor);add('ceil',[(-X,Y0,Z),(X,Y0,Z),(X,Y1,Z),(-X,Y1,Z)],[(3,2,1,0)],dark)
for s in(-1,1):
    add('w',[(s*X,Y0,F),(s*X,Y1,F),(s*X,Y1,Z),(s*X,Y0,Z)],[(0,1,2,3)],wall);box(s*(X-.08),1,F+.28,.16,Y1-Y0,.56,dark)
    for i in range(9):
        y=Y0+4+i*8;box(s*(X-.35),y,(F+Z)/2,.8,.9,Z-F,conc,.04)
add('back',[(-X,Y1,F),(X,Y1,F),(X,Y1,Z),(-X,Y1,Z)],[(0,1,2,3)],wall);add('front',[(-X,Y0,F),(X,Y0,F),(X,Y0,Z),(-X,Y0,Z)],[(3,2,1,0)],wall)
for i in range(1,9):box(0,Y0+i*8,F+.002,2*X,.035,.008,dark)
for x in(-10,0,10):box(x,1,F+.002,.035,70,.008,dark)
for i in range(9):box(0,Y0+4+i*8,Z-.45,2*X,.5,.9,dark,.03)
for x in(-13,13):cyl((x,Y0,Z-1.3),(x,Y1,Z-1.3),.28,steel,28)
cyl((-15,Y0,Z-1.1),(-15,Y1,Z-1.1),.12,steel);cyl((8.6,Y0,Z-1.05),(8.6,Y1,Z-1.05),.10,orange)
# линии ламп
for x in(-8.2,0,8.2):
    for i in range(8):
        y=-30+i*8.6;box(x,y,Z-1.52,.62,6.4,.16,dark,.03);box(x,y,Z-1.62,.42,6.2,.06,lamp)
        for d in(-2.6,2.6):cyl((x,y+d,Z-1.5),(x,y+d,Z-.4),.018,steel,8)
# двое секционных ворот
for cx in(-8.6,8.6):
    w,h=12.4,8.0
    box(cx-w/2-.22,Y1-.3,F+h/2,.44,.6,h,dark,.03);box(cx+w/2+.22,Y1-.3,F+h/2,.44,.6,h,dark,.03);box(cx,Y1-.3,F+h+.25,w+.88,.6,.5,dark,.03)
    for r in range(6):
        z=F+(r+.5)*h/6
        if r in(2,3):
            for k in range(6):box(cx-w/2+(k+.5)*w/6,Y1-.12,z,w/6-.28,.04,h/6-.30,dusk);
            for k in range(7):box(cx-w/2+k*w/6,Y1-.2,z,.28,.16,h/6-.03,door,.02)
            for e in(-1,1):box(cx,Y1-.2,z+e*(h/12-.09),w,.16,.17,door,.02)
        else:
            box(cx,Y1-.2,z,w,.16,h/6-.04,door,.03);box(cx,Y1-.30,z,w-.3,.04,h/6-.42,door,.03)
box(0,Y1-.15,F+3.0,2.5,.2,6,door,.03);box(.85,Y1-.3,F+2.8,.1,.12,.5,steel,.02);box(0,Y1-.2,F+6.9,1.7,.12,.55,exitm,.02)
# лобовые стёкла
K=dict(c=[(-1.78,-.8),(1.78,-.8),(1.36,.8),(-1.36,.8)],p=7,b=.42,bow=.07)
def mp(s,t):
    m=max(abs(s),abs(t));x,y=s,t
    if m>1e-6:q=1/((abs(s/m)**7+abs(t/m)**7)**(1/7));x*=q;y*=q
    u,v=(x+1)/2,(y+1)/2;c=K['c'];XX=(1-v)*((1-u)*c[0][0]+u*c[1][0])+v*((1-u)*c[3][0]+u*c[2][0]);YY=(1-v)*((1-u)*c[0][1]+u*c[1][1])+v*((1-u)*c[3][1]+u*c[2][1])+K['bow']*(1-x*x)*(y if y>0 else y*.55);return XX,YY,.2-K['b']*(XX/1.78)**2-.07*(YY/.8)**2
def shield():
    n,mm=44,22;v=[];f=[];mi=[]
    for d in(0,-.045):
        for j in range(mm+1):
            for i in range(n+1):
                x,y,z=mp(i/n*2-1,j/mm*2-1);v.append((x,-(z+d),y))
    o=(n+1)*(mm+1)
    for j in range(mm):
        for i in range(n):
            a=j*(n+1)+i;k=1 if(i<1 or i>=n-1 or j<1 or j>=mm-1 or(j>mm-4 and abs(i-n/2+.5)<3)) else 0
            f.append((a,a+1,a+n+2,a+n+1));mi.append(k);f.append((o+a,o+a+n+1,o+a+n+2,o+a+1));mi.append(k)
    rim=[i for i in range(n+1)]+[(j+1)*(n+1)-1 for j in range(1,mm+1)]+[mm*(n+1)+i for i in range(n-1,-1,-1)]+[j*(n+1) for j in range(mm-1,0,-1)]
    for i,a in enumerate(rim):
        q=rim[(i+1)%len(rim)];f.append((a,o+a,o+q,q));mi.append(0)
    me=bpy.data.meshes.new('ws');me.from_pydata(v,[],f);me.materials.append(glass);me.materials.append(black)
    for p,k in zip(me.polygons,mi):p.material_index=k;p.use_smooth=True
    me.update();return me
WS=shield()
def ws(x,y,z,rz,rx,s=1):
    o=bpy.data.objects.new('g',WS);Co.objects.link(o);o.location=(x,y,z);o.rotation_euler=(rx,0,rz);o.scale=(s,s,s)
def rack(x,y,n,rz,levels=2):
    from mathutils import Matrix as M,Vector as V
    R=M.Rotation(rz,4,'Z');T=lambda p:tuple(V((x,y,0))+(R@V(p)));L=n*.30+.5
    for lv in range(levels):
        z=F+.55+lv*2.75
        for sx in(-1.5,-.5,.5,1.5):a=T((sx,-L/2,z));b2=T((sx,L/2,z));cyl(a,b2,.055,steel);
        for i in range(n):
            q=T((0,-L/2+.35+i*.30,0));ws(q[0],q[1],z+.88+.04,rz+random.uniform(-.015,.015),-.13+random.uniform(-.012,.012),random.uniform(.96,1.03))
        for i in range(n+1):
            for sx in(-1.05,1.05):p=T((sx,-L/2+.2+i*.30,z));cyl(p,(p[0],p[1],z+.42),.028,rub,10)
    for sx in(-2.0,2.0):
        for sy in(-L/2,L/2):p=T((sx,sy,0));box(p[0],p[1],F+levels*1.45,.16,.16,levels*2.9,dark,.015,rz)
    for lv in range(levels+1):
        z=F+.5+lv*2.75 if lv<levels else F+levels*2.9
        for sy in(-L/2,L/2):p=T((0,sy,z));box(p[0],p[1],z,4.1,.12,.12,dark,.012,rz)
        for sx in(-2,2):p=T((sx,0,z));box(p[0],p[1],z,.12,L,.12,dark,.012,rz)
for y,n in((6,13),(14.5,13),(23,13),(31,9)):rack(-13.6,y,n,.62)
for y,n in((11,13),(19.5,13),(28,13)):rack(13.6,y,n,-.62)
for y,n in((-10,10),(-19,10),(-27,10)):rack(-15.8,y,n,2.5);rack(15.8,y,n,-2.5)
# верстак и шкаф с инструментом
box(16.6,3.2,F+2.15,2.4,6.4,.18,wood,.03)
for y in(.3,6.1):
    for x in(16.0,18.0):box(x,y,F+1.03,.14,.14,2.06,dark,.01)
for k in range(5):box(16.0-.02,1.9,F+.35+k*.36,.05,2.2,.32,cab,.02);cyl((15.9,1.1,F+.45+k*.36),(15.9,2.7,F+.45+k*.36),.022,steel,8)
box(17.1,1.9,F+1.05,2.0,2.3,1.95,cab,.03)
for i in range(7):cyl((16.6+random.random()*.9,2.5+i*.45,F+2.24),(16.6+random.random()*.05+.2,2.5+i*.45,F+2.24+.62),.10,orange if i%3 else rub,18)
box(X-.12,3.2,F+4.3,.08,6.2,2.3,dark,.02)
for i in range(11):cyl((X-.2,.5+i*.55,F+4.9),(X-.2,.5+i*.55,F+4.9-.6-.7*random.random()),.05,steel,8)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.012,.015,.02,1)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);Co.objects.link(co);S.camera=co;S.render.engine='CYCLES';cy=S.cycles
if mode=='env':
    cam.type='PANO'
    try:cam.panorama_type='EQUIRECTANGULAR'
    except Exception:cam.cycles.panorama_type='EQUIRECTANGULAR'
    co.location=(0,-.2,0);co.rotation_euler=(math.pi/2,0,0)
else:
    cam.sensor_fit='VERTICAL';cam.angle_y=math.radians(46 if mode=='desk' else 58);co.location=(0 if mode=='desk' else 4.2,-13,-.2 if mode=='desk' else .2);co.rotation_euler=(math.radians(89.5 if mode=='desk' else 86.5),0,0 if mode=='desk' else math.radians(17))
    cam.dof.use_dof=True;cam.dof.focus_distance=17;cam.dof.aperture_fstop=.16 if mode=='desk' else .15
    cam.lens_unit='FOV'
cam.clip_end=300;S.render.resolution_x,S.render.resolution_y=W,H;S.render.resolution_percentage=100
cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=9;cy.transmission_bounces=9;cy.glossy_bounces=4;cy.diffuse_bounces=3;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.sample_clamp_indirect=6
S.render.threads_mode='AUTO';S.view_settings.view_transform='AgX' if mode!='env' else 'Raw'
if mode!='env':
    try:S.view_settings.look='AgX - Medium High Contrast'
    except Exception as e:print(e)
    S.view_settings.exposure=float(A[5]) if len(A)>5 else -.4
S.render.image_settings.file_format='HDR' if mode=='env' else 'PNG';S.render.filepath=OUT;t0=time.time();bpy.ops.render.render(write_still=True);print('DONE',round(time.time()-t0))
