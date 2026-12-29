import bpy,bmesh,math,random,sys,os,time
from mathutils import Vector as V,Matrix as M,Quaternion as Qn,noise,Euler
G='/tmp/gltf/a/Models/';N=166;random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;C=S.collection
def lin(h):
    h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4))+(1,)
def cl(x,a=0,b=1):return max(a,min(b,x))
def ss(a,b,x):x=cl((x-a)/(b-a));return x*x*(3-2*x)
def mix(a,b,t):return a+(b-a)*t
# ---------- материалы
class Mat:
    def __init__(s,n,**k):
        s.m=bpy.data.materials.new(n);s.m.use_nodes=True;s.t=s.m.node_tree;s.b=[x for x in s.t.nodes if x.type=='BSDF_PRINCIPLED'][0]
        for a,v in k.items():s.b.inputs[a.replace('_',' ')].default_value=v
    def n(s,ty,**k):
        x=s.t.nodes.new('ShaderNode'+ty)
        for a,v in k.items():
            if a.startswith('i_'):x.inputs[a[2:].replace('_',' ')].default_value=v
            else:setattr(x,a,v)
        return x
    def l(s,a,b):s.t.links.new(a,b)
    def ramp(s,src,stops):
        r=s.n('ValToRGB');e=r.color_ramp.elements
        while len(e)<len(stops):e.new(.5)
        for q,(p,c) in zip(e,stops):q.position=p;q.color=c if len(c)==4 else(*c,1)
        s.l(src,r.inputs[0]);return r.outputs[0]
    def bump(s,h,st,d=.01):
        b=s.n('Bump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=d;s.l(h,b.inputs['Height']);s.l(b.outputs[0],s.b.inputs['Normal']);return b
def wood(name,a,b,c,ax=0,sc=1.,rough=.38,coat=.0,rnd=True,bump=.25):
    m=Mat(name);co=m.n('TexCoord').outputs['Object'];mp=m.n('Mapping');st=[1,1,1];st[ax]=.07;mp.inputs['Scale'].default_value=[x*sc for x in st];m.l(co,mp.inputs[0])
    oi=m.n('ObjectInfo').outputs['Random'];
    if rnd:
        mu=m.n('VectorMath',operation='SCALE');cx=m.n('CombineXYZ');m.l(oi,cx.inputs[0]);m.l(oi,cx.inputs[1]);m.l(oi,cx.inputs[2]);m.l(cx.outputs[0],mu.inputs[0]);mu.inputs['Scale'].default_value=57;m.l(mu.outputs[0],mp.inputs['Location'])
    n1=m.n('TexNoise',i_Scale=9,i_Detail=6,i_Roughness=.6,i_Distortion=1.1);m.l(mp.outputs[0],n1.inputs['Vector'])
    n2=m.n('TexNoise',i_Scale=95,i_Detail=4,i_Roughness=.7);m.l(mp.outputs[0],n2.inputs['Vector'])
    wv=m.n('TexWave',i_Scale=5.5,i_Distortion=7,i_Detail=3,i_Detail_Scale=1.3);wv.bands_direction='Y' if ax==0 else 'X';m.l(mp.outputs[0],wv.inputs['Vector'])
    c1=m.ramp(n1.outputs[0],[(.28,lin(a)),(.5,lin(b)),(.72,lin(c))])
    mx=m.n('MixRGB',blend_type='MULTIPLY');mx.inputs[0].default_value=.42;m.l(c1,mx.inputs[1]);m.l(m.ramp(wv.outputs[0],[(.0,(.45,.4,.36)),(.45,(1,1,1))]),mx.inputs[2])
    m2=m.n('MixRGB',blend_type='MULTIPLY');m2.inputs[0].default_value=.6;m.l(mx.outputs[0],m2.inputs[1]);m.l(m.ramp(n2.outputs[0],[(.36,(.35,.3,.26)),(.5,(1,1,1))]),m2.inputs[2])
    if rnd:
        hs=m.n('HueSaturation');mr=m.n('MapRange');mr.inputs['To Min'].default_value=.72;mr.inputs['To Max'].default_value=1.22;m.l(oi,mr.inputs[0]);m.l(mr.outputs[0],hs.inputs['Value']);m.l(m2.outputs[0],hs.inputs['Color']);m.l(hs.outputs[0],m.b.inputs['Base Color'])
    else:m.l(m2.outputs[0],m.b.inputs['Base Color'])
    m.l(m.ramp(n2.outputs[0],[(.3,(rough+.2,)*3),(.6,(rough,)*3)]),m.b.inputs['Roughness']);m.bump(n2.outputs[0],bump,.0012);m.b.inputs['Coat Weight'].default_value=coat;m.b.inputs['Coat Roughness'].default_value=.12
    return m.m
OAK=wood('oak','#8a6440','#b48a5c','#caa577',0,1,.36)
WAL=wood('walnut','#33241a','#59402e','#836249',0,2.6,.30,.25,False,.35)
def plaster(name,c,anim=None):
    m=Mat(name,Roughness=.85);co=m.n('TexCoord').outputs['Object']
    n=m.n('TexNoise',i_Scale=2.2,i_Detail=8,i_Roughness=.62);m.l(co,n.inputs['Vector']);f=m.n('TexNoise',i_Scale=60,i_Detail=5);m.l(co,f.inputs['Vector'])
    A=m.ramp(n.outputs[0],[(.3,tuple(x*.93 for x in lin(c)[:3])),(.7,lin(c))])
    if anim:
        # бетон -> штукатурка
        n3=m.n('TexNoise',i_Scale=1.1,i_Detail=12,i_Roughness=.72);m.l(co,n3.inputs['Vector'])
        B=m.ramp(n3.outputs[0],[(.3,lin('#5a5751')),(.52,lin('#87837b')),(.72,lin('#a5a198'))])
        vo=m.n('TexVoronoi',i_Scale=9);m.l(co,vo.inputs['Vector']);ho=m.ramp(vo.outputs[0],[(.035,(.25,.25,.25)),(.06,(1,1,1))]);mh=m.n('MixRGB',blend_type='MULTIPLY');mh.inputs[0].default_value=.6;m.l(B,mh.inputs[1]);m.l(ho,mh.inputs[2])
        sx=m.n('SeparateXYZ');m.l(m.n('NewGeometry').outputs['Position'],sx.inputs[0]);ad=m.n('Math',operation='MULTIPLY_ADD');m.l(n.outputs[0],ad.inputs[0]);ad.inputs[1].default_value=1.5;m.l(sx.outputs['Z'],ad.inputs[2])
        th=m.n('Math',operation='SUBTRACT');v=m.n('Value');v.name='WIPE';m.l(v.outputs[0],th.inputs[0]);m.l(ad.outputs[0],th.inputs[1]);k=m.ramp(th.outputs[0],[(.0,(0,0,0)),(.04,(1,1,1))])
        mx=m.n('MixRGB');m.l(k,mx.inputs[0]);m.l(mh.outputs[0],mx.inputs[1]);m.l(A,mx.inputs[2]);m.l(mx.outputs[0],m.b.inputs['Base Color'])
        for q in range(0,N+1):
            v.outputs[0].default_value=mix(-.2,4.6,ss(8,34,q));v.outputs[0].keyframe_insert('default_value',frame=q)
    else:m.l(A,m.b.inputs['Base Color'])
    m.bump(f.outputs[0],.12,.004);return m.m
WALL=plaster('wall','#dedad2',1);CEIL=plaster('ceil','#ece8e0');
def plain(n,c,**k):return Mat(n,Base_Color=lin(c),**k).m
SCR=plaster('screed','#8c8880');BLK=plain('blk','#17171a',Roughness=.38,Metallic=.7);WHT=plain('wht','#efece6',Roughness=.5);STONE=plain('stone','#77716a',Roughness=.9)
STEEL=Mat('steel',Base_Color=(.58,.57,.55,1),Metallic=1,Roughness=.24);_n=STEEL.n('TexNoise',i_Scale=400,i_Detail=3);_mp=STEEL.n('Mapping');_mp.inputs['Scale'].default_value=(1,.05,1);STEEL.l(STEEL.n('TexCoord').outputs['Object'],_mp.inputs[0]);STEEL.l(_mp.outputs[0],_n.inputs['Vector']);STEEL.bump(_n.outputs[0],.14,.0004)
BRASS=plain('brass','#d9a95a',Metallic=1,Roughness=.2)
LEA=Mat('leather',Base_Color=lin('#8e3c1c'),Roughness=.46);_v=LEA.n('TexVoronoi',i_Scale=1500);LEA.l(LEA.n('TexCoord').outputs['Object'],_v.inputs['Vector']);LEA.bump(_v.outputs[0],.35,.0004)
# ---------- геометрия
def obj(n,me,mat=None):
    o=bpy.data.objects.new(n,me);C.objects.link(o)
    if mat:me.materials.append(mat)
    return o
def box(n,x,y,z,mat,loc=(0,0,0),bev=.0,seg=3):
    b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=(x,y,z),verts=b.verts)
    if bev:bmesh.ops.bevel(b,geom=b.edges[:],offset=bev,segments=seg,affect='EDGES',profile=.5)
    me=bpy.data.meshes.new(n);b.to_mesh(me);b.free()
    if bev:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=obj(n,me,mat);o.location=loc;return o
def cyl(n,r,h,mat,loc=(0,0,0),bev=.0,seg=96):
    b=bmesh.new();bmesh.ops.create_cone(b,cap_ends=True,segments=seg,radius1=r,radius2=r,depth=h)
    if bev:bmesh.ops.bevel(b,geom=[e for e in b.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6],offset=bev,segments=4,affect='EDGES')
    me=bpy.data.meshes.new(n);b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[len(p.vertices)<9 for p in me.polygons]);o=obj(n,me,mat);o.location=loc;return o
def grid(n,nx,ny,fn,mat):
    vs=[fn(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)];fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
    me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));return obj(n,me,mat)
RW,YB,YF,RH=2.7,3.0,-4.2,3.1
box('floor',RW*2+.4,YB-YF+.4,.2,SCR,(0,(YB+YF)/2,-.125));box('ceil',RW*2+.4,YB-YF+.4,.2,CEIL,(0,(YB+YF)/2,RH+.1))
box('wr',.2,YB-YF+.4,RH,WALL,(RW+.1,(YB+YF)/2,RH/2));box('wl',.2,YB-YF+.4,RH,WALL,(-RW-.1,(YB+YF)/2,RH/2));box('wf',RW*2,.2,RH,WALL,(0,YF-.1,RH/2))
# окно во всю стену
box('hd',RW*2,.24,.26,WALL,(0,YB+.02,RH-.13));box('sill',RW*2,.24,.1,WHT,(0,YB+.02,.05))
for x in(-RW+.03,-.9,.9,RW-.03):box('mu',.06,.09,RH,BLK,(x,YB,RH/2),.006)
for z in(.12,RH-.28):box('mz',RW*2,.09,.06,BLK,(0,YB,z),.006)
for x in(-RW+.012,RW-.012):box('sk',.024,YB-YF,.09,WHT,(x,(YB+YF)/2,.045))
# карниз
ANI=[]  # (obj, f0, f1, fn(frame)->Matrix)
def bake(o,f0,f1,fn):
    o.rotation_mode='QUATERNION';last=None
    for f in range(f0,f1+1):
        l,q,s=fn(f).decompose()
        if last and last.dot(q)<0:q=-q
        last=q.copy();o.location=l;o.rotation_quaternion=q;o.scale=s
        for p in('location','rotation_quaternion','scale'):o.keyframe_insert(p,frame=f)
# ---------- паркет «ёлочка», доски летят волной
PL,PW=.72,.12;me=box('plank',PL-.0016,PW-.0016,.016,OAK,(0,0,0),.0014,2).data;bpy.data.objects.remove(bpy.data.objects['plank'])
k=0;c45=math.cos(math.pi/4)
for q in range(-60,61):
    for m_ in range(-6,7):
        for h in(0,1):
            X=q*PW+m_*PL;Y=q*PW-m_*PL
            if h==0:X+=PL/2;Y+=PW/2
            else:X+=PW/2;Y+=PW+PL/2
            x=(X-Y)*c45;y=(X+Y)*c45;a=math.radians(45 if h==0 else 135)
            if not(-RW-.3<x<RW+.3 and YF-.3<y<YB+.15):continue
            o=bpy.data.objects.new(f'p{k}',me);C.objects.link(o);k+=1
            R0=M.Rotation(a,4,'Z');P=V((x,y,-.008))
            t0=2+(YB-y)/(YB-YF)*20+abs(x)*1.6+random.random()*3;dr=11
            sd=random.choice((-1,1));ax=V((random.uniform(-1,1),random.uniform(-1,1),random.uniform(-.4,.4))).normalized();an=random.uniform(2.2,5)*sd;st0=P+V((random.uniform(-1.2,1.2),random.uniform(-2.6,-.6),random.uniform(1.6,3.2)))
            def fn(f,P=P,R0=R0,t0=t0,ax=ax,an=an,st0=st0):
                t=cl((f-t0)/dr);e=1-(1-t)**3;p=st0.lerp(P,e)+V((0,0,math.sin(math.pi*t)*.25))
                return M.Translation(p if t>0 else V((0,-9,1)))@M.Rotation(an*(1-e),4,ax)@R0
            bake(o,int(t0)-1,int(t0+dr)+2,fn)
print('planks',k)
# ---------- мебель
def load(m,keep=None):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f'{G}{m}/glTF-Binary/{m}.glb');n=[o for o in bpy.data.objects if o not in b]
    for o in n:
        if o.type in('LIGHT','CAMERA') or 'fire' in o.name or 'path' in o.name:
            o.hide_render=True
        o.animation_data_clear()
    r=bpy.data.objects.new(m+'_root',None);C.objects.link(r)
    for o in n:
        if o.parent is None:o.parent=r
    return r,n
def drop(P,rz,f0,h=3.2,sc=1,tilt=(0,0),dur=9,spin=0,b=.13):
    def fn(f):
        t=(f-f0)/dur
        if t<0:return M.Translation((0,-9,2))@M.Scale(sc,4)
        if t<1:z=h*(1-t*t);k=1-t;sq=1
        else:
            u=(t-1)*dur/6;z=abs(math.sin(math.pi*min(u,3)))*b*math.exp(-1.7*u) if u<3 else 0;k=0;sq=1-.10*math.exp(-1.6*u)*math.cos(u*4.4)*(u<3.2)
            if z>.012:sq=1+(sq-1)*.3
        tl=k+(.18*math.exp(-1.5*(t-1)*dur/6)*math.sin((t-1)*dur/6*5) if t>=1 else 0)
        return M.Translation(V(P)+V((0,0,z)))@M.Rotation(tilt[0]*tl,4,'X')@M.Rotation(tilt[1]*tl,4,'Y')@M.Rotation(rz+spin*k,4,'Z')@M.Diagonal((sc/math.sqrt(sq),sc/math.sqrt(sq),sc*sq,1))
    return fn
LEAN=.0
sofa,no=load('GlamVelvetSofa')
nv=bpy.data.materials['GlamVelvetSofa_fabric_champagne']
for o in no:
    if o.type=='MESH' and 'fabric' in o.name:
        for s in o.material_slots:s.material=bpy.data.materials['GlamVelvetSofa_fabric_navy']
bake(sofa,24,60,drop((-.35,1.55,0),0,26,3.4,1.12,(.35,.12)))
ch,_=load('SheenChair');bake(ch,32,68,drop((1.62,.42,0),math.radians(-62),34,3.2,1.18,(.2,-.5),9,-2.6))
for o in _:
    if o.type=='MESH' and 'fabric' in o.name:
        for s in o.material_slots:s.material=bpy.data.materials['fabric Mystere Mango Velvet']
pl,_=load('DiffuseTransmissionPlant');bake(pl,38,74,drop((-2.05,2.1,0),.6,40,3,1.75,(.3,.3),9,1.5,.09))
lamp=bpy.data.objects.new('lamp',None);C.objects.link(lamp)
SH=Mat('shade',Base_Color=lin('#efe3cd'),Roughness=.95);_t=SH.n('BsdfTranslucent');_t.inputs[0].default_value=lin('#f4dfbe');_m=SH.n('MixShader');_m.inputs[0].default_value=.6;_o=[x for x in SH.t.nodes if x.type=='OUTPUT_MATERIAL'][0];SH.l(SH.b.outputs[0],_m.inputs[1]);SH.l(_t.outputs[0],_m.inputs[2]);SH.l(_m.outputs[0],_o.inputs[0]);_w=SH.n('TexWave',i_Scale=60);SH.l(SH.n('TexCoord').outputs['Object'],_w.inputs['Vector']);SH.bump(_w.outputs[0],.3,.002)
for q in(cyl('b1',.15,.025,BRASS,(0,0,.0125),.006),cyl('b2',.011,1.45,BRASS,(0,0,.74),0,32)):q.parent=lamp
sh_=grid('shade',96,8,lambda u,v:((.20+.035*v)*math.cos(u*6.28319),(.20+.035*v)*math.sin(u*6.28319),1.72-.34*v),SH.m);sh_.parent=lamp
AR=[]
def ar_(loc,e,sx,sy,c,tgt):
    l=bpy.data.lights.new('ka','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.color=lin(c)[:3];o=bpy.data.objects.new('ka',l);C.objects.link(o);o.location=loc;o.rotation_mode='QUATERNION';o.rotation_quaternion=(V(tgt)-V(loc)).to_track_quat('-Z','Y');o.visible_camera=False;AR.append((l,e))
LL=[]
for z in(1.52,1.60):
    l=bpy.data.lights.new('bulb','POINT');l.shadow_soft_size=.045;l.color=lin('#ffc081')[:3];q=bpy.data.objects.new('bulb',l);C.objects.link(q);q.location=(0,0,z);q.parent=lamp;LL.append(q)
bake(lamp,34,70,drop((1.55,2.3,0),0,36,3.2,1,(.25,.3),9,.8,.07))
# ковёр: раскатывается
RG=Mat('rug',Roughness=1,Sheen_Weight=.6);tc=RG.n('TexCoord').outputs['UV'];nn=RG.n('TexNoise',i_Scale=260,i_Detail=3);RG.l(RG.n('TexCoord').outputs['Object'],nn.inputs['Vector']);RG.l(RG.ramp(nn.outputs[0],[(.3,lin('#a89c8a')),(.7,lin('#e4dccd'))]),RG.b.inputs['Base Color']);RG.bump(nn.outputs[0],1,.02)
RL,RWD=2.5,3.2
def rugk(e):
    L=RL*e;rest=RL-L
    def fn(u,v):
        s=v*RL;x=(u-.5)*RWD-.1
        if s<=L:return(x,1.55-s,.016+.003*noise.noise(V((x*2,s*2,3))))
        a=0;r=.055+.018*rest;th=(s-L)/r;r2=max(.03,r-.004*th)
        return(x,1.55-L-math.sin(th)*r2,.018+r-math.cos(th)*r2)
    return fn
rug=grid('rug',40,240,rugk(1),RG.m);rug.shape_key_add(name='B');KS=14
for i in range(KS):
    e=i/(KS-1);sk=rug.shape_key_add(name=f'k{i}');fn=rugk(max(.02,e))
    for j,vv in enumerate((fn(a/40,b/240) for b in range(241) for a in range(41))):sk.data[j].co=vv
    for f in range(18,42):
        w=ss(20,38,f)*(KS-1);sk.value=max(0,1-abs(w-i));sk.keyframe_insert('value',frame=f)
rug.hide_render=True;rug.keyframe_insert('hide_render',frame=0);rug.hide_render=False;rug.keyframe_insert('hide_render',frame=20)
so=rug.modifiers.new('s','SOLIDIFY');so.thickness=.012
# стол
TB=bpy.data.objects.new('table',None);C.objects.link(TB)
TZ=.40;top=cyl('top',.52,.045,WAL,(0,0,TZ-.0225),.012,160);top.parent=TB
b=cyl('leg',.17,TZ-.05,WAL,(0,0,(TZ-.045)/2),.01);b.parent=TB
TP=V((.12,.05,.028));bake(TB,28,64,drop(TP,.35,30,3.3,1,(.4,.2),9,2))
TT=TP+V((0,0,TZ))
# шторы
CU=Mat('sheer',Base_Color=lin('#f3eee4'),Roughness=.9);tr=CU.n('BsdfTranslucent');tr.inputs[0].default_value=lin('#f6efe2');tp=CU.n('BsdfTransparent');m1=CU.n('MixShader');m1.inputs[0].default_value=.55;m2=CU.n('MixShader');m2.inputs[0].default_value=.30
out=[x for x in CU.t.nodes if x.type=='OUTPUT_MATERIAL'][0];CU.l(CU.b.outputs[0],m1.inputs[1]);CU.l(tr.outputs[0],m1.inputs[2]);CU.l(m1.outputs[0],m2.inputs[1]);CU.l(tp.outputs[0],m2.inputs[2]);CU.l(m2.outputs[0],out.inputs[0])
for sg in(-1,1):
    def cf(op,ph,sg=sg):
        def fn(u,v):
            z=(RH-.05)*(1-v)+.02;w=mix(.08,.95,op);x=sg*(RW-.05-u*w);am=mix(.05,.075,op)*(.55+.45*v)
            y=YB-.24+math.sin(u*math.pi*2*9+.6*math.sin(v*3))*am+.03*math.sin(u*31+v*2)+ph*v*v*.16*math.sin(u*5+1)
            return(x+ph*.10*v*v*math.sin(u*3),y-ph*.10*v*v,z)
        return fn
    cu=grid('cur',220,24,cf(0,0),CU.m);cu.shape_key_add(name='B')
    pts=lambda fn:[fn(a/220,b/24) for b in range(25) for a in range(221)]
    for nm,op,ph in(('o',1,0),('w',1,1)):
        sk=cu.shape_key_add(name=nm)
        for j,vv in enumerate(pts(cf(op,ph))):sk.data[j].co=vv
        for f in range(0,N+1):
            o_=ss(40,56,f);w=(.5+.5*math.sin(f*.13+sg))*o_*(1+1.6*math.exp(-((f-54)/9)**2));sk.value=w if nm=='w' else o_-w if False else (o_ if nm=='o' else w);
            if nm=='o':sk.value=cl(o_-w)
            sk.slider_min=-2;sk.slider_max=3;sk.keyframe_insert('value',frame=f)
    cu.hide_render=True;cu.keyframe_insert('hide_render',frame=0);cu.hide_render=False;cu.keyframe_insert('hide_render',frame=39)
# картины на правой стене
for i,(y,z,w,h,c1,c2) in enumerate(((.9,1.75,.95,1.25,'#d8cdbb','#a4502c'),(-.35,1.75,.95,1.25,'#1f2f4d','#d9a35f'))):
    A=Mat(f'art{i}',Roughness=.8);co=A.n('TexCoord').outputs['Object'];q=A.n('TexNoise',i_Scale=1.6,i_Detail=1.5,i_Distortion=.8);A.l(co,q.inputs['Vector']);r=A.ramp(q.outputs[0],[(.42,lin(c1)),(.44,lin(c2)),(.56,lin(c2)),(.575,lin('#e9e2d4'))]);A.l(r,A.b.inputs['Base Color']);w2=A.n('TexNoise',i_Scale=300);A.l(co,w2.inputs['Vector']);A.bump(w2.outputs[0],.3,.002)
    E=bpy.data.objects.new('fr',None);C.objects.link(E)
    a=box('ar',.012,w-.03,h-.03,A.m,(-.012,0,0));a.parent=E;fr=[box('f',.045,w+.03,.03,OAK,(-.02,0,s*h/2),.003) for s in(-1,1)]+[box('f',.045,.03,h,OAK,(-.02,s*w/2,0),.003) for s in(-1,1)]
    for q in fr:q.parent=E
    f0=42+i*4
    def fn(f,y=y,z=z,f0=f0):
        t=cl((f-f0)/12);e=1-(1-t)**3;u=max(0,f-f0-10);wob=.10*math.exp(-u*.16)*math.sin(u*.8)
        return M.Translation(V((RW-.002-(1-e)*2.2,y-(1-e)*3.4,z+(1-e)*.9 if t>0 else -5)))@M.Rotation((1-e)*7+wob,4,'X')
    bake(E,f0-1,f0+44,fn)
# бумаги на столе
for i in range(6):
    P_=Mat(f'pap{i}',Roughness=.7);im=P_.n('TexImage');im.image=bpy.data.images.load(f'/home/claude/kino/doc{[1,2,1,2,1,0][i]}.png');P_.l(im.outputs[0],P_.b.inputs['Base Color'])
    def pf(u,v,k=0.):
        x=(u-.5)*.21;y=(v-.5)*.297;return(x,y,k*(.035*math.sin(u*4+v*3)+.05*(v-.5)**2*4)+.0012*math.sin(v*9+u*4)+.004*max(0,abs(u-.5)-.42)*8)
    o=grid('paper',14,20,pf,P_.m);uv=o.data.uv_layers.new()
    for lp in o.data.loops:
        q=lp.vertex_index;uv.data[lp.index].uv=((q%15)/14,(q//15)/20)
    o.shape_key_add(name='B');sk=o.shape_key_add(name='c')
    for j in range(21*15):sk.data[j].co=pf((j%15)/14,(j//15)/20,1)
    f0=80+i*2.4;ze=.0016+i*.0011;rz=math.radians([14,-9,22,-16,6,-7][i])-.0;px,py=[(-.03,.05),(.02,.09),(-.06,.08),(-.01,.03),(.01,.06),(-.085,.055)][i]
    ph=i*2.1
    def fn(f,f0=f0,ze=ze,rz=rz,px=px,py=py,ph=ph):
        t=cl((f-f0)/19);e=1-(1-t)**2.2;k=1-e
        sp=V((math.cos(ph+k*5)*1.1*k,math.sin(ph+k*5)*1.0*k,1.5*k**1.2+.05*math.sin(t*9)*k))
        return M.Translation((TT+V((px,py,ze))+sp) if t>0 else V((0,-9,1)))@M.Rotation(k*2.6*math.sin(ph+t*4),4,'X')@M.Rotation(k*2*math.cos(ph+t*5),4,'Y')@M.Rotation(rz+k*4,4,'Z')
    bake(o,int(f0)-1,int(f0)+22,fn)
    for f in range(int(f0)-1,int(f0)+23):sk.value=1-ss(f0+8,f0+19,f);sk.keyframe_insert('value',frame=f)
# ручка
PN=bpy.data.objects.new('pen',None);C.objects.link(PN)
for r,h,z,mt in((.0055,.085,0,plain('pn','#14161c',Roughness=.12,Coat_Weight=1)),(.0056,.05,.0675,BRASS),(.003,.012,-.048,BRASS)):
    q=cyl('pq',r,h,mt,(0,0,z),.001,48);q.parent=PN
pp=TT+V((.085,.0,.0125));bake(PN,94,126,lambda f:M.Translation((0,-9,1)) if f<96 else M.Translation(pp+V((0,0,1.6*(1-cl((f-96)/9)**2)+(abs(math.sin((f-105)*.75))*.03*math.exp(-(f-105)*.3) if f>105 else 0))))@M.Rotation(.5+(1-cl((f-96)/11))*5+(.5*math.exp(-(f-105)*.14)*math.sin((f-105)*.5) if f>105 else 0),4,'Z')@M.Rotation(math.pi/2+(1-cl((f-96)/9))*4,4,'X'))
# ---------- ключи
def key(n,cuts,head):
    pts=[]
    L=.034;hw=.0042
    for i in range(33):a=math.radians(20+i*10);pts.append((math.cos(a)*head*1.0,math.sin(a)*head*(.92)))
    # тело вниз по +X
    body=[(head*.93,-hw)]
    x=head*.93+.004
    for c in cuts:body+=[(x,-hw),(x+.0012,-hw+c),(x+.0026,-hw+c),(x+.0036,-hw)];x+=.0044
    body+=[(x+.002,-hw),(x+.005,-hw*.2),(x+.004,hw*.6),(x+.0015,hw),(head*.93,hw)]
    poly=[p for p in pts if not(p[0]>head*.9 and abs(p[1])<hw)]+body[0:]
    poly=[V((p[0],p[1],0)) for p in pts]+[V((p[0],p[1],0)) for p in body]
    b=bmesh.new();vs=[b.verts.new(p) for p in poly];f=b.faces.new(vs);r=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=(0,0,.0021),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces)
    me=bpy.data.meshes.new(n);b.to_mesh(me);b.free();o=obj(n,me,STEEL.m)
    cu=cyl('cut',.0042,.02,None,(-head*.45,0,0),0,48);cu.hide_render=True;cu.display_type='WIRE';md=o.modifiers.new('b','BOOLEAN');md.object=cu;md.operation='DIFFERENCE';cu.parent=o
    g=box('gr',.03,.0011,.004,None,(head+.012,.0006,.0024));g.hide_render=True;g.parent=o;m3=o.modifiers.new('g','BOOLEAN');m3.object=g
    bv=o.modifiers.new('v','BEVEL');bv.width=.00035;bv.segments=3;bv.limit_method='ANGLE'
    return o
KEYS=[key('k1',(.0021,.0032,.0016,.0036,.0024),.0125),key('k2',(.0032,.0018,.0036,.0014,.003),.0118),key('k3',(.0015,.0034,.0022,.003,.0018),.0105)]
b=bmesh.new()
def torus(n,R,r,mat):
    def fn(u,v):a,b=u*2*math.pi,v*2*math.pi;return((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))
    return grid(n,120,20,fn,mat)
RING=bpy.data.objects.new('ring',None);C.objects.link(RING);t1=torus('t1',.0135,.00095,STEEL.m);t1.parent=RING;t1.location.z=.0009;t2=torus('t2',.0135,.00095,STEEL.m);t2.parent=RING;t2.location.z=-.0009
# брелок
TG=bpy.data.objects.new('tag',None);C.objects.link(TG);TL,TW=.066,.028
tb=box('tb',TL,TW,.0036,LEA.m,(TL/2+.004,0,0),.0014,4);tb.parent=TG
hl=cyl('th',.0038,.0046,BRASS,(.0095,0,0),.0006,48);hl.parent=TG;h2=cyl('th2',.0022,.0050,BLK,(.0095,0,0),0,32);h2.parent=TG
ST=plain('stt','#e8c9a0',Roughness=.8)
for sx in range(18):
    for sg in(-1,1):
        q=box('s',.0023,.0005,.0005,ST,(.0085+sx*.0034,sg*(TW/2-.0024),.0018),.0002,2);q.parent=TG
for sy in range(-3,4):
    q=box('s',.0005,.0021,.0005,ST,(TL+.0016,sy*.0033,.0018),.0002,2);q.parent=TG
KP=TT+V((.215,-.185,0));FK=126;HK=140   # падение
def kb(f):   # высота общая
    if f<HK:return 0.5*(1-((f-FK)/(HK-FK))**2)
    u=(f-HK)/6.5;return abs(math.sin(math.pi*u))*.045*math.exp(-1.35*u) if u<3 else 0
def part(P,rz,tilt,ax,lag,flat):
    def fn(f):
        if f<FK:return M.Translation((0,-9,1))
        k=cl(1-(f-FK)/(HK-FK));u=max(0,(f-HK-lag)/6.5);z=kb(f-lag if f>HK else f);w=k*tilt+(.55*math.exp(-1.5*u)*math.sin(u*3.6)*(1 if f>HK else 0))
        sw=.5*math.exp(-1.0*u)*math.cos(u*2.6)*(1 if f>HK else 0)+k*1.2
        c=KP+V((.0,.0,.02+z*0))
        T=M.Translation(KP+V((0,0,z+.0015)))@M.Rotation(w,4,ax)@M.Rotation(k*2.4+sw*.35-.62,4,'Z')
        return T@M.Translation(V(P)*1)@M.Rotation(rz+sw*.25*(1+lag),4,'Z')@M.Rotation(flat,4,'Y')
    return fn
R_=.0135
bake(RING,FK-1,N,part((0,0,.0035),0,1.6,V((1,.3,0)).normalized(),0,.12))
for o,a,l,z in zip(KEYS,(112,158,206),(.6,1.2,.2),(.0002,.0026,.0050)):
    a=math.radians(a);P=(math.cos(a)*(R_+.0052),math.sin(a)*(R_+.0052),z);bake(o,FK-1,N,part(P,a,1.9+l,V((.4,1,0)).normalized(),l,.0 if z<.001 else .055))
ta=math.radians(-14);bake(TG,FK-1,N,part((math.cos(ta)*(R_-.0095),math.sin(ta)*(R_-.0095),.0030),ta,-1.7,V((.7,1,0)).normalized(),.9,.018))
# ---------- город и горы
def hz(m,emi,dist=1):pass
MT=Mat('mount',Roughness=1);ge=MT.n('NewGeometry');sp=MT.n('SeparateXYZ');MT.l(ge.outputs['Normal'],sp.inputs[0]);nz=MT.n('TexNoise',i_Scale=.02,i_Detail=8);MT.l(ge.outputs['Position'],nz.inputs['Vector']);ad=MT.n('Math',operation='MULTIPLY_ADD');MT.l(nz.outputs[0],ad.inputs[0]);ad.inputs[1].default_value=.5;MT.l(sp.outputs['Z'],ad.inputs[2]);MT.l(MT.ramp(ad.outputs[0],[(.72,lin('#4a4650')),(.86,lin('#e9e8ee'))]),MT.b.inputs['Base Color'])
def mh(u,v):
    x=(u-.5)*5200;y=1500+v*2200;h=0;a=1;p=V((x*.0011+3.1,y*.0011,1.7))
    for i in range(6):h+=a*(1-abs(noise.noise(p))*2)**2;a*=.48;p=p*2.05+V((1.7,9.2,3))
    e=ss(0,.75,v)*(.75+.35*math.sin(x*.0016+1));return(x,y,-64+h*300*e)
grid('mt',420,150,mh,MT.m)
CM=[Mat(f'c{i}',Base_Color=lin(c),Roughness=.8) for i,c in enumerate(('#b9a893','#8f8a86','#c9c1b2','#a07a62'))]
WN=[]
for m in CM:
    ge=m.n('NewGeometry');mp=m.n('Mapping');mp.inputs['Scale'].default_value=(.34,.34,.33);m.l(ge.outputs['Position'],mp.inputs[0]);
    vm=m.n('VectorMath',operation='FLOOR');m.l(mp.outputs[0],vm.inputs[0]);fr=m.n('VectorMath',operation='FRACTION');m.l(mp.outputs[0],fr.inputs[0]);wn=m.n('TexWhiteNoise');m.l(vm.outputs[0],wn.inputs[0]);s=m.n('SeparateXYZ');m.l(fr.outputs[0],s.inputs[0])
    a=m.ramp(s.outputs['X'],[(.42,(0,0,0)),(.45,(1,1,1))]);z=m.ramp(s.outputs['Z'],[(.46,(0,0,0)),(.49,(1,1,1))]);k_=m.n('MixRGB',blend_type='MULTIPLY');k_.inputs[0].default_value=1;m.l(a,k_.inputs[1]);m.l(z,k_.inputs[2])
    bc=m.n('MixRGB');bc.inputs[1].default_value=m.b.inputs['Base Color'].default_value;bc.inputs[2].default_value=(.03,.035,.05,1);m.l(k_.outputs[0],bc.inputs[0]);m.l(bc.outputs[0],m.b.inputs['Base Color'])
    lt=m.ramp(wn.outputs[0],[(.70,(0,0,0)),(.72,(1,.45,.15)),(.92,(1,.72,.42))]);e2=m.n('MixRGB',blend_type='MULTIPLY');e2.inputs[0].default_value=1;m.l(k_.outputs[0],e2.inputs[1]);m.l(lt,e2.inputs[2]);m.l(e2.outputs[0],m.b.inputs['Emission Color']);WN.append(m.b.inputs['Emission Strength'])
cb=[box('cb',1,1,1,m.m).data for m in CM]
for o in[o for o in bpy.data.objects if o.name.startswith('cb')]:bpy.data.objects.remove(o)
for i in range(1500):
    y=random.uniform(170,1500);x=random.uniform(-1,1)*(80+y*.62);h=random.choice((14,16,16,22,28,28,34,42));o=bpy.data.objects.new('cb',random.choice(cb));C.objects.link(o);o.scale=(random.uniform(14,46),random.uniform(13,18),h);o.location=(x,y,-62+h/2);o.rotation_euler.z=random.choice((0,0,math.pi/2))+.12
gr=grid('gr',2,2,lambda u,v:((u-.5)*6000,20+v*3000,-62.5),plain('grd','#5d5a5c',Roughness=1))
def haze(m,d0):
    o=[x for x in m.t.nodes if x.type=='OUTPUT_MATERIAL'][0];src=o.inputs[0].links[0].from_socket;c=m.n('CameraData');mr=m.n('MapRange');mr.inputs['From Max'].default_value=d0;mr.inputs['To Max'].default_value=.72;m.l(c.outputs['View Distance'],mr.inputs[0]);e=m.n('Emission');mm=m.n('MixShader');m.l(mr.outputs[0],mm.inputs[0]);m.l(src,mm.inputs[1]);m.l(e.outputs[0],mm.inputs[2]);m.l(mm.outputs[0],o.inputs[0]);HZ.append(e)
HZ=[]
for m in CM+[MT]:haze(m,3600)
# ---------- свет: солнце заходит, наступает вечер
def day(f):return 1-ss(96,124,f)      # 1 золотой час, 0 синие сумерки
sun=bpy.data.lights.new('sun','SUN');sun.angle=.012;so_=bpy.data.objects.new('sun',sun);C.objects.link(so_)
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;wt=W.node_tree;bg=[n for n in wt.nodes if n.type=='BACKGROUND'][0]
tcw=wt.nodes.new('ShaderNodeTexCoord');sz=wt.nodes.new('ShaderNodeSeparateXYZ');wt.links.new(tcw.outputs['Generated'],sz.inputs[0])
def wr(st):
    r=wt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for q,(p,c) in zip(e,st):q.position=p;q.color=lin(c)
    wt.links.new(sz.outputs['Z'],r.inputs[0]);return r
GD=wr([(0,'#ffd9b0'),(.08,'#f3cfb4'),(.2,'#bccbe2'),(.42,'#86a9d8'),(1,'#4f80c6')]);DU=wr([(0,'#e08a5c'),(.05,'#c4727a'),(.15,'#6a5c94'),(.35,'#2e3f78'),(1,'#141d45')])
mxw=wt.nodes.new('ShaderNodeMixRGB');wt.links.new(GD.outputs[0],mxw.inputs[1]);wt.links.new(DU.outputs[0],mxw.inputs[2])
# облака
wn=wt.nodes.new('ShaderNodeTexNoise');wm=wt.nodes.new('ShaderNodeMapping');wm.inputs['Scale'].default_value=(2.2,2.2,11);wt.links.new(tcw.outputs['Generated'],wm.inputs[0]);wt.links.new(wm.outputs[0],wn.inputs['Vector']);wn.inputs['Detail'].default_value=9;wn.inputs['Roughness'].default_value=.62
cr=wt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.5;cr.color_ramp.elements[1].position=.72;cr.color_ramp.elements[1].color=(.55,.55,.55,1);wt.links.new(wn.outputs[0],cr.inputs[0]);cm=wt.nodes.new('ShaderNodeMixRGB');wt.links.new(cr.outputs[0],cm.inputs[0]);wt.links.new(mxw.outputs[0],cm.inputs[1]);cm.inputs[2].default_value=(1,.62,.42,1);wt.links.new(cm.outputs[0],bg.inputs[0])
pt=bpy.data.lights.new('portal','AREA');pt.shape='RECTANGLE';pt.size=RW*2;pt.size_y=RH;pt.cycles.is_portal=True;po=bpy.data.objects.new('portal',pt);C.objects.link(po);po.location=(0,YB+.2,RH/2);po.rotation_euler=(-math.pi/2,0,0)
L_=[]
def pl_(n,loc,e,r,c):
    l=bpy.data.lights.new(n,'POINT');l.shadow_soft_size=r;l.color=lin(c)[:3];o=bpy.data.objects.new(n,l);C.objects.link(o);o.location=loc;L_.append((l,e));return o
pl_('tl',(-1.9,-1.6,2.5),38,.12,'#ffc48a');pl_('t2',(2.0,-2.6,2.2),22,.12,'#ffb87a')
ar_(KP+V((.25,.75,.55)),3.6,.5,.35,'#ffd9b0',KP);ar_(KP+V((-.9,.35,.6)),4,.5,.9,'#a9c4ff',KP)
for f in range(0,N+1):
    for l,e in AR:l.energy=e*ss(122,134,f)+.0001;l.keyframe_insert('energy',frame=f)
    d=day(f);el=math.radians(mix(2,13+4*ss(60,0,f),d));az=math.radians(mix(-36,-23,ss(0,80,f)))
    di=V((math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el)));so_.rotation_mode='QUATERNION';so_.rotation_quaternion=di.to_track_quat('Z','Y');so_.keyframe_insert('rotation_quaternion',frame=f)
    sun.energy=11*d**1.5;sun.color=(1,.72,.45);sun.keyframe_insert('energy',frame=f)
    bg.inputs[1].default_value=mix(.42,2.3,d);bg.inputs[1].keyframe_insert('default_value',frame=f);mxw.inputs[0].default_value=1-d;mxw.inputs[0].keyframe_insert('default_value',frame=f)
    for l,e in L_:l.energy=e*ss(100,112,f)+.001;l.keyframe_insert('energy',frame=f)
    for i,o in enumerate(LL):o.data.energy=26*ss(105,107,f)+.0005;o.data.keyframe_insert('energy',frame=f)
    for e in HZ:
        e.inputs[0].default_value=[mix(a,b,1-d) for a,b in zip(lin('#e9cdbb'),lin('#8a6a94'))];e.inputs[1].default_value=mix(.34,1.9,d);e.inputs[0].keyframe_insert('default_value',frame=f);e.inputs[1].keyframe_insert('default_value',frame=f)
    for w in WN:w.default_value=mix(.42,0,cl(d*1.4));w.keyframe_insert('default_value',frame=f)
# ---------- камера
cam=bpy.data.cameras.new('c');cam.clip_end=9000;cam.clip_start=.02;co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co;cam.sensor_fit='VERTICAL';cam.sensor_height=36;cam.dof.use_dof=True
PT=TT
#   кадр, позиция, цель, фокусное, фокус, диафрагма
CK=[(0,(.55,-3.9,.62),(-.05,2.2,1.72),26,4.6,4),(30,(.35,-3.65,.95),(-.05,2.2,1.55),26.5,4.6,4),(58,(-.35,-3.2,1.32),(.05,1.6,1.12),28,4.4,4),(76,(-.75,-2.3,1.38),(.10,1.0,.72),30,2.9,2.8),
(92,(-.22,-.95,1.22),(.10,.04,.42),34,1.25,1.8),(100,(-.12,-.88,1.12),(.10,.06,.43),35,1.12,1.6),(117,(-1.1,-2.75,1.45),(.30,1.7,1.12),26,4.0,2.8),(127,(-.1,-1.25,1.12),(.27,-.05,.50),34,1.3,2),(139,tuple(KP+V((-.03,-.30,.27))),tuple(KP+V((.008,-.040,.0))),48,.45,3.6),(166,tuple(KP+V((.035,-.235,.235))),tuple(KP+V((.010,-.034,.0))),50,.42,4.2)]
def cat(f):
    i=max(j for j in range(len(CK)) if CK[j][0]<=f);i=min(i,len(CK)-2);a,b=CK[i],CK[i+1];t=(f-a[0])/(b[0]-a[0]);p,q=CK[max(0,i-1)],CK[min(len(CK)-1,i+2)]
    def h(g):
        A,B=g(a),g(b);d=(b[0]-a[0]);m0=(B-g(p))/(b[0]-p[0])*d if i>0 else (B-A);m1=(g(q)-A)/(q[0]-a[0])*d if i+2<len(CK) else (B-A)*.2
        return(2*t**3-3*t*t+1)*A+(t**3-2*t*t+t)*m0+(-2*t**3+3*t*t)*B+(t**3-t*t)*m1
    return V([h(lambda k,c=c:k[1][c]) for c in range(3)]),V([h(lambda k,c=c:k[2][c]) for c in range(3)]),h(lambda k:k[3]),h(lambda k:math.log(k[4])),h(lambda k:k[5])
WIDE='wide' in sys.argv
co.rotation_mode='QUATERNION'
for f in range(0,N+1):
    p,t,fl,fd,fs=cat(f);sh=.012*math.exp(-abs(f-36)*.25)*math.sin(f*3)+(.0025*math.exp(-(f-HK)*.5)*math.sin((f-HK)*3) if f>=HK else 0)
    co.location=p+V((0,0,sh));co.rotation_quaternion=(t-p).to_track_quat('-Z','Y');cam.lens=fl;cam.dof.focus_distance=math.exp(fd);cam.dof.aperture_fstop=fs
    if f>=131:cam.dof.focus_distance=(KP+V((.0,-.008,0))-p).length
    for a in('location','rotation_quaternion'):co.keyframe_insert(a,frame=f)
    cam.keyframe_insert('lens',frame=f);cam.dof.keyframe_insert('focus_distance',frame=f);cam.dof.keyframe_insert('aperture_fstop',frame=f)
# ---------- рендер
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.04
cy.max_bounces=4;cy.diffuse_bounces=3;cy.glossy_bounces=2;cy.transmission_bounces=2;cy.transparent_max_bounces=6;cy.sample_clamp_indirect=4;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.blur_glossy=1
S.render.use_persistent_data=True;S.render.use_motion_blur=True;S.render.motion_blur_shutter=.28
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
S.render.image_settings.file_format='PNG'
S.frame_start=0;S.frame_end=N
if __name__=='__main__':
    a=sys.argv;w,h=map(int,a[1].split('x'));cy.samples=int(a[2]);out=a[4]
    S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100
    os.makedirs(out,exist_ok=True)
    if a[3]=='tag':
        import json;from bpy_extras.object_utils import world_to_camera_view as w2;D={}
        for f in range(HK-14,N+1):
            S.frame_set(f);mw=TG.matrix_world;D[f]=[[round(q[0],5),round(1-q[1],5)] for q in(w2(S,co,mw@V(p)) for p in((.016,TW/2-.004,.0019),(TL+.0005,TW/2-.004,.0019),(TL+.0005,-TW/2+.004,.0019),(.016,-TW/2+.004,.0019)))]
        json.dump(D,open('/home/claude/kino/tag.json','w'));sys.exit()
    fr=[int(x) for x in a[3].split(',')] if '-' not in a[3] else list(range(*[int(x) for x in a[3].split('-')]))
    for f in fr:
        p=f'{out}/{f:04d}.png'
        if os.path.exists(p) and 'skip' in a:continue
        t=time.time();S.frame_set(f);
        ex=mix(1.25,.75,ss(4,46,f))+ .55*ss(104,122,f)
        S.view_settings.exposure=ex
        S.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',f,round(time.time()-t,1),flush=True)
