import bpy,bmesh,math,random,sys,os,time
from mathutils import Vector as V,Matrix as M,Quaternion as Qn,noise,Euler
G='/tmp/gltf/a/Models/';random.seed(7)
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
def bake(o,f0,f1,fn):
    o.rotation_mode='QUATERNION';last=None
    for f in range(f0,f1+1):
        l,q,s=fn(f).decompose()
        if last and last.dot(q)<0:q=-q
        last=q.copy();o.location=l;o.rotation_quaternion=q;o.scale=s
        for p in('location','rotation_quaternion','scale'):o.keyframe_insert(p,frame=f)
