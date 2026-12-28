"""Комната для демо бота «ремонт квартир». python3 room.py <state> <out> [w h samples]
state: rough | white | old | light | wood | dark.  Пишет out.png и out_d.png (глубина)."""
import bpy, bmesh, sys, math, random
from mathutils import Vector
S,OUT=sys.argv[1],sys.argv[2]; W,H,N=[int(x) for x in (sys.argv[3:6] or (1280,1080,110))]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
RX,RY,RZ=5.2,5.6,2.85     # комната: x 0..RX, y 0..RY (дальняя стена), z
fin=S in('light','wood','dark')

def hexc(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
class M:
    """Материал: цвет, шероховатость, рельеф; vec — плоскость текстуры"""
    def __init__(s,name,color='#888888',rough=.6,metal=0,spec=.5):
        s.m=bpy.data.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.b=s.t.nodes['Principled BSDF']
        s.b.inputs['Base Color'].default_value=hexc(color); s.b.inputs['Roughness'].default_value=rough
        s.b.inputs['Metallic'].default_value=metal; s.b.inputs['Specular IOR Level'].default_value=spec; s._v=None
    def n(s,t,**k):
        x=s.t.nodes.new(t)
        for a,b in k.items(): setattr(x,a,b)
        return x
    def l(s,a,b): s.t.links.new(a,b)
    def vec(s,plane='xy',scale=(1,1,1)):
        tc=s.n('ShaderNodeNewGeometry'); sp=s.n('ShaderNodeSeparateXYZ'); s.l(tc.outputs['Position'],sp.inputs[0])
        cb=s.n('ShaderNodeCombineXYZ'); o={'x':0,'y':1,'z':2}; r=[c for c in 'xyz' if c not in plane][0]
        for i,c in enumerate(plane+r): s.l(sp.outputs[o[c]],cb.inputs[i])
        mp=s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=scale; s.l(cb.outputs[0],mp.inputs[0]); return mp.outputs[0]
    def noise(s,v,scale=5,detail=6,rough=.55):
        x=s.n('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=scale; x.inputs['Detail'].default_value=detail; x.inputs['Roughness'].default_value=rough
        s.l(v,x.inputs['Vector']); return x.outputs[0]
    def ramp(s,f,stops):
        r=s.n('ShaderNodeValToRGB'); e=r.color_ramp.elements
        while len(e)<len(stops): e.new(.5)
        for i,(p,c) in enumerate(stops): e[i].position=p; e[i].color=hexc(c)
        s.l(f,r.inputs[0]); return r.outputs[0]
    def mix(s,a,b,f=.5,mode='MULTIPLY'):
        x=s.n('ShaderNodeMix',data_type='RGBA',blend_type=mode)
        cs=[i for i in x.inputs if i.type=='RGBA']
        if hasattr(f,'node'): s.l(f,x.inputs[0])
        else: x.inputs[0].default_value=f
        for q,i in((a,cs[0]),(b,cs[1])):
            if hasattr(q,'node'): s.l(q,i)
            else: i.default_value=hexc(q)
        return [o for o in x.outputs if o.type=='RGBA'][0]
    def color(s,c): s.l(c,s.b.inputs['Base Color']); return s
    def bump(s,h,st=.3,d=.01):
        x=s.n('ShaderNodeBump'); x.inputs['Strength'].default_value=st; x.inputs['Distance'].default_value=d; s.l(h,x.inputs['Height']); s.l(x.outputs[0],s.b.inputs['Normal']); return s
    def rough(s,f,a,b):
        x=s.n('ShaderNodeMapRange'); x.inputs[3].default_value=a; x.inputs[4].default_value=b; s.l(f,x.inputs[0]); s.l(x.outputs[0],s.b.inputs['Roughness']); return s
    def emit(s,c,p): s.b.inputs['Emission Color'].default_value=hexc(c); s.b.inputs['Emission Strength'].default_value=p; return s
def obj(name,me,mat,loc=(0,0,0),rot=(0,0,0),smooth=False):
    o=bpy.data.objects.new(name,me); col.objects.link(o); o.location=loc; o.rotation_euler=rot
    if mat: me.materials.append(mat.m)
    if smooth: me.shade_smooth()
    return o
def box(c,s,mat,bev=0,rot=(0,0,0),seg=3,sub=0,puff=0):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    if sub: bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=sub,use_grid_fill=True)
    if puff:
        for v in bm.verts:
            a,b,d=v.co.x/s[0]*2,v.co.y/s[1]*2,v.co.z/s[2]*2; k=min(s)
            i=k and s.index(k); q=[a,b,d]; r=[q[j] for j in range(3) if j!=i]
            f=(1-abs(r[0])**2.6)*(1-abs(r[1])**2.6); v.co[i]*=(.35 if puff<0 else .72)+abs(puff)*f
            for j in range(3):
                if j!=i: v.co[j]*=1-.035*(1-abs([q[t] for t in range(3) if t not in(i,j)][0])**2)
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free()
    o=obj('box',me,mat,c,rot,smooth=bool(bev or sub))
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=seg; m.limit_method='ANGLE'; w=o.modifiers.new('w','WEIGHTED_NORMAL')
    if sub: o.modifiers.new('s','SUBSURF').render_levels=2
    return o
def cyl(c,r,h,mat,r2=None,rot=(0,0,0),v=48,bev=0):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=h)
    me=bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); o=obj('cyl',me,mat,c,rot,True)
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=3
    o.modifiers.new('e','EDGE_SPLIT').split_angle=.7
    return o
def sph(c,r,mat,sc3=(1,1,1)):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=24,radius=r); me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); o=obj('sph',me,mat,c,smooth=True); o.scale=sc3; return o
def tube(pts,r,mat):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for p,q in zip(sp.bezier_points,pts): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',cu); col.objects.link(o); cu.materials.append(mat.m); return o
def area(c,rot,sx,sy,p,color='#ffffff',cam=False):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=p; l.color=hexc(color)[:3]
    o=bpy.data.objects.new('a',l); col.objects.link(o); o.location=c; o.rotation_euler=rot; o.visible_camera=cam; o.visible_glossy=False; return o
def spot(c,to,p,color,ang):
    l=bpy.data.lights.new('s','SPOT'); l.energy=p; l.color=hexc(color)[:3]; l.spot_size=math.radians(ang); l.spot_blend=.7; l.shadow_soft_size=.05
    o=bpy.data.objects.new('s',l); col.objects.link(o); o.location=c; o.rotation_euler=(Vector(to)-Vector(c)).to_track_quat('-Z','Y').to_euler(); o.visible_glossy=False; return o
def curtain(y0,y1,x,mat,z=RZ-.06,amp=.045,wave=.13):
    n=int((y1-y0)/.012); vs=[];fs=[]
    for i in range(n+1):
        y=y0+(y1-y0)*i/n
        for j in range(9):
            t=j/8; a=amp*(.75+.35*t)
            vs.append((x+a*math.sin(y/wave*6.283+.5*math.sin(y*9))+.012*math.sin(y*31+t*5),y,z*(1-t)+.015*t))
    for i in range(n):
        for j in range(8): a=i*9+j; fs.append((a,a+1,a+10,a+9))
    me=bpy.data.meshes.new('cu'); me.from_pydata(vs,[],fs); return obj('curtain',me,mat,smooth=True)
def wood(name,plane,c1,c2,plank=(1.5,.17),rough=.42,grain=.5):
    m=M(name,rough=rough); v=m.vec(plane); b=m.n('ShaderNodeTexBrick',offset=.37,offset_frequency=2)
    for k,q in(('Scale',1),('Mortar Size',.0012),('Mortar Smooth',.1),('Brick Width',plank[0]),('Row Height',plank[1])): b.inputs[k].default_value=q
    b.inputs['Color1'].default_value=hexc(c1); b.inputs['Color2'].default_value=hexc(c2); b.inputs['Mortar'].default_value=hexc('#1b130c'); m.l(v,b.inputs['Vector'])
    g=m.noise(m.vec(plane,(1.3,26,1)),2.4,9,.62); g2=m.noise(m.vec(plane,(.5,5,1)),2,3)
    c=m.mix(b.outputs[0],m.ramp(g,[(.3,'#8a6f58'),(.62,'#ffffff')]),grain); c=m.mix(c,m.ramp(g2,[(.3,'#b9a48f'),(.7,'#ffffff')]),.45)
    return m.color(c).bump(g,.12,.004).rough(g,rough-.08,rough+.14)
def fabric(name,c,rough=.92,sc_=260,st=.35):
    m=M(name,c,rough,spec=.2); tc=m.n('ShaderNodeTexCoord'); n=m.noise(tc.outputs['Object'],sc_,2); n2=m.noise(tc.outputs['Object'],3.5,4)
    m.color(m.mix(c,m.ramp(n2,[(.3,'#c9c4bd'),(.7,'#ffffff')]),.5)).bump(n,st,.004); m.b.inputs['Sheen Weight'].default_value=.25; return m
def plaster(name,c,plane,st=.08):
    m=M(name,c,.88,spec=.25); n=m.noise(m.vec(plane),1.6,8,.6); return m.color(m.mix(c,m.ramp(n,[(.3,'#e2ddd6'),(.7,'#ffffff')]),.4)).bump(n,st,.02)
def concrete(name,plane,a='#6f6d69',b='#a5a29c'):
    m=M(name,rough=.9,spec=.3); v=m.vec(plane); n=m.noise(v,1.1,10,.62); f=m.noise(v,22,8,.7)
    m.color(m.mix(m.ramp(n,[(.28,a),(.72,b)]),m.ramp(f,[(.3,'#aaa7a1'),(.65,'#ffffff')]),.4)).bump(f,.16,.006); return m
black=M('black','#141414',.35); steel=M('steel','#b9bcc0',.28,1); white=M('white','#f1efea',.45); glass=M('gl','#ffffff',.0); glass.b.inputs['Transmission Weight'].default_value=1

# ---------- коробка ----------
if S=='rough':
    wb=concrete('wb','xz'); wf=concrete('wf','xy','#5d5b57','#96938d'); wc=concrete('wc','xy','#7c7a76','#aeaba5')
    bl=M('blocks',rough=.93); v=bl.vec('yz'); b=bl.n('ShaderNodeTexBrick',offset=.5)
    for k,q in(('Scale',1),('Mortar Size',.006),('Brick Width',.6),('Row Height',.25)): b.inputs[k].default_value=q
    for k,q in(('Color1','#a9a59d'),('Color2','#c3bfb6'),('Mortar','#77736c')): b.inputs[k].default_value=hexc(q)
    bl.l(v,b.inputs['Vector']); n=bl.noise(v,18,9,.7); bl.color(bl.mix(b.outputs[0],bl.ramp(n,[(.3,'#9b978f'),(.65,'#ffffff')]),.5)); iv=bl.n('ShaderNodeMath',operation='SUBTRACT'); bl.l(n,iv.inputs[0]); bl.l(b.outputs[1],iv.inputs[1]); bl.bump(iv.outputs[0],.6,.012); ws=bl; wl=wb
elif S=='white':
    wb=plaster('wb','#d9d6d0','xz',.12); ws=wl=plaster('ws','#d6d3cd','yz',.12); wc=plaster('wc','#dedbd5','xy'); wf=concrete('wf','xy','#8b8883','#b1aea8')
elif S=='old':
    def wp(plane):
        m=M('wp'+plane,rough=.8,spec=.2); v=m.vec(plane); w=m.n('ShaderNodeTexWave',bands_direction='X'); w.inputs['Scale'].default_value=1.55; w.inputs['Distortion'].default_value=0; m.l(v,w.inputs['Vector'])
        vo=m.n('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=7; vo.inputs['Randomness'].default_value=0; m.l(v,vo.inputs['Vector'])
        c=m.mix(m.ramp(w.outputs[0],[(.42,'#b99f6d'),(.5,'#cdb888')]),m.ramp(vo.outputs[0],[(.16,'#8f7a4d'),(.24,'#ffffff')]),.55); n=m.noise(v,.9,6); return m.color(m.mix(c,m.ramp(n,[(.3,'#a48f69'),(.65,'#ffffff')]),.6))
    wb=wp('xz'); ws=wl=wp('yz'); wc=plaster('wc','#cfc6b2','xy'); wf=wood('fl','xy','#7d4a22','#9c6231',(.42,.07),.38,.6)
elif S=='light':
    wb=plaster('wb','#efece6','xz',.02); ws=wl=plaster('ws','#eeebe5','yz',.02); wc=plaster('wc','#f5f3ef','xy',.01); wf=wood('fl','xy','#c9a981','#d8bc96',(1.6,.19),.4,.35)
elif S=='wood':
    wb=plaster('wb','#d8cab6','xz',.05); ws=wl=plaster('ws','#d6c8b4','yz',.1); wc=plaster('wc','#eee6da','xy',.02); wf=wood('fl','xy','#8f6a49','#a37d58',(1.6,.19),.38,.45)
else:
    wb=plaster('wb','#34363a','xz',.05); ws=wl=plaster('ws','#3a3c40','yz',.06); wc=plaster('wc','#4a4b4e','xy',.02); wf=wood('fl','xy','#4b3526','#5d4330',(1.6,.19),.3,.5)
T=.2; YF=-2.2; ym=(RY+YF)/2; yl=RY-YF
box((RX/2,ym,-T/2),(RX+2*T,yl+2*T,T),wf); box((RX/2,ym,RZ+T/2),(RX+2*T,yl+2*T,T),wc)
box((RX/2,RY+T/2,RZ/2),(RX+2*T,T,RZ),wb); box((RX/2,YF-T/2,RZ/2),(RX+2*T,T,RZ),wb); box((RX+T/2,ym,RZ/2),(T,yl,RZ),ws)
# левая стена с окном
WY0,WY1,WZ0,WZ1=2.0,4.7,(.18 if S!='old' else .82),2.55
box((-T/2,(YF+WY0)/2,RZ/2),(T,WY0-YF,RZ),wl); box((-T/2,(WY1+RY)/2,RZ/2),(T,RY-WY1,RZ),wl)
box((-T/2,(WY0+WY1)/2,WZ0/2),(T,WY1-WY0,WZ0),wl); box((-T/2,(WY0+WY1)/2,(WZ1+RZ)/2),(T,WY1-WY0,RZ-WZ1),wl)
fr=black if S in('dark','wood') else white; X=-.13
for y in(WY0+.03,(2*WY0+WY1)/3,(WY0+2*WY1)/3,WY1-.03): box((X,y,(WZ0+WZ1)/2),(.07,.06,WZ1-WZ0),fr,.006)
for z in(WZ0+.03,WZ1-.03): box((X,(WY0+WY1)/2,z),(.07,WY1-WY0,.06),fr,.006)
box((.06,(WY0+WY1)/2,WZ0-.015),(.34,WY1-WY0+.1,.035),wl if S=='rough' else(black if S=='dark' else white),.008)
# город за окном
sky=M('sky','#000000'); g=sky.vec('zy'); s_=sky.n('ShaderNodeSeparateXYZ'); sky.l(g,s_.inputs[0]); mr=sky.n('ShaderNodeMapRange'); mr.inputs[1].default_value=-6; mr.inputs[2].default_value=14; sky.l(s_.outputs[0],mr.inputs[0])
dk=S=='dark'; r=sky.ramp(mr.outputs[0],[(.2,'#f0b98e' if dk else '#dfe8ee'),(.5,'#8f86a8' if dk else '#b7d0e4'),(.9,'#3b4a74' if dk else '#7fa9d2')]); sky.l(r,sky.b.inputs['Emission Color']); sky.b.inputs['Emission Strength'].default_value=1.1 if dk else 2.6
_k=box((-34,5,4),(.1,120,50),sky); _k.visible_shadow=False; _k.visible_diffuse=False
mt=M('mt','#5d6a86' if dk else '#93a6bb',1).emit('#6b7393' if dk else '#a9bccd',.35 if dk else 1.0)
bm=[(-33.5,-40,-14)]; 
for i in range(26): bm.append((-33.5,-40+i*4,-1+2.6*math.sin(i*.9)+1.7*math.sin(i*2.3+1)+random.random()))
bm.append((-33.5,62,-14)); me=bpy.data.meshes.new('mt'); me.from_pydata(bm,[],[list(range(len(bm)))]); obj('mt',me,mt).visible_shadow=False
for i in range(16):
    h=random.uniform(3,8.5); c=random.choice(['#c9c4bb','#b5a797','#d9d4cb','#a7adb3']); b=M('h%d'%i,c,.9)
    if dk: b.b.inputs['Base Color'].default_value=hexc('#4a4a58')
    y=-14+i*2.6+random.random(); box((-24-random.random()*6,y,-8+h/2),(3,random.uniform(1.5,2.6),h),b)

# ---------- наполнение ----------
def socketbox(p,ax):
    d=(.004,.07,.07) if ax=='x' else(.07,.004,.07); box(p,d,black)
def ladder(x,y,a):
    al=M('al','#c4c7ca',.35,1); ye=M('ye','#e2a713',.5); p=bpy.data.objects.new('L',None); col.objects.link(p); p.location=(x,y,0); p.rotation_euler=(0,0,a); t=.27
    k=[]
    for sx in(-1,1):
        k.append(box((sx*.24,-.32,.85),(.028,.06,1.78),al,.004,(-t*.62,0,0))); k.append(box((sx*.22,.34,.85),(.025,.04,1.76),al,.004,(t*.72,0,0)))
    for i in range(6): z=.22+i*.26; k.append(box((0,-.60+z*.33,z),(.47,.1,.022),al,.004))
    k.append(box((0,-.02,1.72),(.5,.27,.035),ye,.01))
    for o in k:o.parent=p
def bucket(x,y,c='#23262b'):
    m=M('bk',c,.5); cyl((x,y,.15),.115,.3,m,.145); cyl((x,y,.285),.136,.02,concrete('mix','xy','#8f8c86','#b8b5ae')); tube([(x-.145,y,.29),(x-.12,y-.13,.2),(x+.12,y-.13,.2),(x+.145,y,.29)],.004,steel)
def bag(x,y,z,a,c,c2):
    m=M('bag',rough=.85); tc=m.n('ShaderNodeTexCoord'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(tc.outputs['Object'],sp.inputs[0]); ab=m.n('ShaderNodeMath',operation='ABSOLUTE'); m.l(sp.outputs[0],ab.inputs[0]); rr=m.ramp(ab.outputs[0],[(.12,c2),(.125,c)]); m.color(rr); n=m.noise(tc.outputs['Object'],9,5); m.bump(n,.5,.03)
    box((x,y,z),(.62,.4,.15),m,rot=(0,0,a),sub=6,puff=.32)
def bulb():
    tube([(2.6,3.1,RZ),(2.61,3.1,2.5),(2.6,3.12,2.18)],.004,black); cyl((2.6,3.12,2.15),.018,.06,black); sph((2.6,3.12,2.075),.035,M('b').emit('#ffd9a0',18))
def rods():
    pass
if S=='rough':
    bulb(); ladder(4.0,4.2,.5)
    for i,(x,y,a) in enumerate([(.98,4.95,.05),(1.02,4.97,-.06),(.99,4.94,.03)]): bag(x,y,.085+i*.135,a,'#cfc7b6','#b5452c')
    bag(1.72,5.0,.085,.2,'#cfc7b6','#b5452c'); bucket(1.95,4.25); bucket(3.05,4.75,'#c8c5bf')
    pw=M('pw','#d8d8d4',.5)
    for x in(2.35,2.42,3.3): tube([(x,RY-.012,RZ),(x,RY-.012,1.8),(x+.01,RY-.014,.35 if x!=3.3 else 1.15)],.011,M('gf','#3a3b3d',.6))
    for x,z in((2.35,.32),(2.42,.32),(3.31,1.1)): cyl((x,RY-.004,z),.036,.012,black,rot=(1.5708,0,0)); tube([(x,RY-.01,z),(x+.03,RY-.09,z-.05),(x+.01,RY-.11,z-.12)],.004,M('w','#c23b22' if x>3 else '#2b6cb0',.5))
    for x in(.45,.62): tube([(x,RY-.05,0),(x,RY-.05,RZ)],.017,pw)
    for i in range(5): box((4.93-i*.018,3.2+i*.02,1.22),(.0125,1.15,2.4),M('gk','#cfd3d2',.9),.002,(0,-.09,0))
    box((3.2,3.3,.011),(1.5,.09,.02),M('lv','#e0a800',.4,.2),.003,(0,0,.5))
    for i in range(70):
        s=random.uniform(.008,.045); box((random.uniform(1,4.6),random.uniform(2.4,5.4),s*.4),(s,s*1.2,s*.8),wb,s*.2,(random.random(),random.random(),random.random()))
elif S=='white':
    bulb(); ladder(3.95,4.1,.5); bucket(3.1,4.6,'#f0f0ee'); bucket(2.75,4.8,'#f0f0ee'); bucket(3.45,4.95)
    for x,z in((1.6,.32),(1.69,.32),(4.3,.32),(4.55,1.1)): cyl((x,RY-.004,z),.034,.01,M('sb','#e08a1e',.6),rot=(1.5708,0,0))
    for i in range(3): bag(1.02,4.95,.085+i*.135,.04*(-1)**i,'#efeee9','#2f6f9f')
    ro=M('ro','#e7e5df',.95)
    for i in range(5): cyl((1.65+.125*i,5.42,.27),.055,.53,ro)
    box((4.98,2.9,.95),(.03,.9,1.9),M('dr','#e9e6df',.5),.004,(0,-.1,0)); tube([(2.3,4.1,.03),(2.6,3.8,.02),(3.1,3.9,.02),(3.3,3.5,.02)],.012,M('cb','#d9731a',.5))
elif S=='old':
    br=wood('br','xz','#5a2f16','#6b3a1d',(3,.9),.22,.6); gd=M('gd','#b08a3e',.35,1)
    for i in range(3):
        x=2.02+i*.86
        box((x,5.32,1.12),(.85,.5,2.2),br,.008)
        for k in(-1,1):
            box((x+k*.21,5.055,.42),(.405,.022,.72),br,.006); sph((x+k*.04,5.035,.5),.014,gd)
            if i!=1: box((x+k*.21,5.055,1.52),(.405,.022,1.3),br,.006); sph((x+k*.04,5.035,1.4),.014,gd)
    box((2.88,5.1,1.52),(.8,.1,1.28),M('in','#2a1509',.5)); 
    for z in(1.2,1.6):
        box((2.88,5.045,z),(.78,.02,.02),br)
        for j in range(14): h=random.uniform(.2,.29); box((2.55+j*.05,5.03,z+.01+h/2),(.035,.03,h),M('bk','#'+random.choice(['7a2e22','2f4a5e','8a6a2f','3f5a3a','6b5744','a08a6a'])))
    vv=fabric('vv','#6b2f25',.95,200)
    box((4.55,3.6,.3),(.95,1.9,.32),vv,.05); box((4.95,3.6,.68),(.24,1.9,.66),vv,.09)
    for y in(2.75,4.45): box((4.55,y,.42),(.95,.22,.5),vv,.08)
    rg=M('rg',rough=1,spec=.1); v=rg.vec('xy'); vo=rg.n('ShaderNodeTexVoronoi',distance='MANHATTAN'); vo.inputs['Scale'].default_value=3.4; vo.inputs['Randomness'].default_value=0; rg.l(v,vo.inputs['Vector']); rg.color(rg.ramp(vo.outputs[0],[(.12,'#c9a55c'),(.2,'#1f2a44'),(.34,'#7d1f1c'),(.52,'#8f2a22'),(.6,'#d0b078')])); rg.bump(rg.noise(v,320,2),.5,.01); box((2.7,3.4,.008),(2.5,1.7,.015),rg,.004)
    ci=M('ci','#d8d0bd',.5)
    for i in range(11): box((.13,2.55+i*.1,.45),(.13,.075,.56),ci,.03)
    tl=M('tl','#efe8d8',.9); tl.b.inputs['Alpha'].default_value=.72; curtain(1.9,4.8,.3,tl,wave=.1)
    cyl((2.6,3.3,2.72),.012,.26,gd)
    for i in range(5): a=i*1.2566; c=(2.6+.24*math.cos(a),3.3+.24*math.sin(a),2.56); tube([(2.6,3.3,2.62),(2.6+.13*math.cos(a),3.3+.13*math.sin(a),2.5),c],.008,gd); cyl((c[0],c[1],c[2]-.05),.075,.1,M('sh','#ffe9c4',.4).emit('#ffce8a',2.2),.035)
else:
    L={'light':dict(sofa=fabric('sf','#ddd5c8',.95,140,.6),cu=['#b9a791','#efe9df','#8f9a86'],rug='#e6dfd3',cur='#f1ede5',met=steel,tb='#d9bd97',tb2='#c4a47b',art=['#e9e2d6','#c9ad8b','#8d9b8a','#ece6db'],pot='#e8e4dc',lamp='#fff1dc',led='#ffe6c4'),
       'wood':dict(sofa=fabric('sf','#8c8a6c',.95,160,.5),cu=['#c98f56','#e6d9c3','#6c5a45'],rug='#cdbba0',cur='#dccdb6',met=black,tb='#70472a',tb2='#84573a',art=['#d9c6a7','#a65f36','#4e5743','#e7dac3'],pot='#a5684a',lamp='#ffdcae',led='#ffc98a'),
       'dark':dict(sofa=None,cu=['#23262b','#c7b8a3','#6b4a33'],rug='#5b5a5b',cur='#2e3036',met=M('br','#b98b4e',.25,1),tb='#1d1c1c',tb2='#262423',art=['#1b1d20','#b98b4e','#6e7278','#d8cdbd'],pot='#1b1c1e',lamp='#ffc98d',led='#ffb871')}[S]
    if S=='dark':
        lt=M('lt','#8d4f2b',.42,spec=.5); tc=lt.n('ShaderNodeTexCoord'); n=lt.noise(tc.outputs['Object'],70,6,.6); n2=lt.noise(tc.outputs['Object'],4,5); lt.color(lt.mix('#7d4a30',lt.ramp(n2,[(.3,'#9b7f6c'),(.7,'#ffffff')]),.7)).bump(n,.18,.004); L['sofa']=lt
    led=M('led').emit(L['led'],9 if S!='light' else 6)
    # дальняя стена
    if S=='light':
        for x0,x1 in((.55,1.55),(1.75,3.75),(3.95,4.85)):
            for z in(.95,2.35): box(((x0+x1)/2,RY-.012,z),(x1-x0,.022,.035),white,.008)
            for x in(x0,x1): box((x,RY-.012,1.65),(.035,.022,1.435),white,.008)
            box(((x0+x1)/2,RY-.012,.72),(x1-x0,.02,.03),white,.008)
    elif S=='wood':
        ow=wood('ow','zx','#9a653b','#b0794a',(4,.4),.45,.55); box((3.0,RY-.012,RZ/2),(3.5,.02,RZ),M('bk','#1f150e',.9))
        x=1.27
        while x<4.74: box((x,RY-.036,RZ/2),(.034,.032,RZ-.01),ow,.003); x+=.056
        box((1.235,RY-.02,RZ/2),(.02,.03,RZ),led)
    else:
        mb=M('mb',rough=.12); v=mb.vec('xz'); n=mb.noise(v,.9,12,.66); dv=mb.n('ShaderNodeVectorMath',operation='ADD'); mb.l(v,dv.inputs[0]); mb.l(n,dv.inputs[1]); w=mb.n('ShaderNodeTexWave',bands_direction='DIAGONAL'); w.inputs['Scale'].default_value=.55; w.inputs['Distortion'].default_value=9; w.inputs['Detail'].default_value=6; w.inputs['Detail Scale'].default_value=1.3; mb.l(dv.outputs[0],w.inputs['Vector']); mb.color(mb.mix(mb.ramp(w.outputs[0],[(0,'#d9d2c6'),(.018,'#8d8478'),(.06,'#2b2a2a'),(1,'#1d1d1f')]),mb.ramp(n,[(.3,'#a8a29a'),(.7,'#ffffff')]),.5))
        for i in range(3): box((1.9+i*1.155,RY-.025,RZ/2),(1.15,.04,RZ-.12),mb,.003)
        for x in(1.3,4.81): box((x,RY-.02,RZ/2),(.022,.03,RZ-.1),led)
    # плинтус, подсветка потолка
    pl=white if S=='light' else (M('p','#cbbda8',.5) if S=='wood' else black)
    if S=='light': box((RX/2,RY-.01,.06),(RX,.02,.12),pl,.004)
    box((RX-.01,ym,.05),(.02,yl,.1),pl,.004); box((.01,(YF+WY0)/2,.05),(.02,WY0-YF,.1),pl,.004)
    cg=plaster('cg','#f5f3ef' if S=='light' else('#eee6da' if S=='wood' else '#2c2d30'),'xy',.01)
    box((RX/2,3.0,RZ-.06),(3.5,3.6,.1),cg,.004)
    for c,s in(((RX/2,4.83,RZ-.03),(3.5,.02,.03)),((RX/2-1.78,3,RZ-.03),(.02,3.6,.03)),((RX/2+1.78,3,RZ-.03),(.02,3.6,.03))): box(c,s,led)
    # диван
    sf=L['sofa']; cx=3.0; y0=4.98; wd=2.7
    box((cx,y0-.02,.235),(wd,.96,.2),sf,.045)
    for i in(-1,0,1): box((cx+i*.78,y0-.1,.42),(.785,.8,.2),sf,sub=7,puff=.36); box((cx+i*.78,y0+.27,.72),(.775,.24,.5),sf,rot=(-.16,0,0),sub=7,puff=.42)
    for i in(-1,1): box((cx+i*(wd/2-.09),y0-.03,.4),(.2,.98,.5),sf,.07,seg=5)
    box((cx,y0+.4,.46),(wd,.14,.62),sf,.05)
    for x in(-1.2,1.2):
        for y in(-.38,.32): cyl((cx+x,y0+y,.07),.018,.14,L['met'])
    for (x,a,b),c in zip(((-.98,.2,.24),(-.62,-.14,.1),(.98,-.22,-.2)),L['cu']): box((cx+x,y0-.02,.72),(.47,.17,.47),fabric('cu'+c,c,.95,180,.5),rot=(-.3,b,a),sub=7,puff=.75)
    th=fabric('th',L['cu'][1],.98,90,.8); box((cx+.55,y0-.12,.545),(.5,.86,.02),th,.008,(0,0,.05)); box((cx+.53,y0-.545,.4),(.5,.02,.3),th,.008,(.06,0,.05))
    # ковёр, столики
    ru=fabric('ru',L['rug'],1,60,1.0); box((2.9,3.65,.012),(3.1,2.1,.022),ru,.008)
    if S=='light':
        t=wood('tt','xy',L['tb'],L['tb2'],(3,.5),.35,.4); cyl((2.6,3.75,.36),.42,.035,t,bev=.01,v=96); cyl((2.6,3.75,.18),.17,.33,t,v=64); cyl((3.25,3.5,.27),.27,.03,white,bev=.008,v=96); cyl((3.25,3.5,.13),.1,.26,white)
    elif S=='wood':
        t=wood('tt','xy',L['tb'],L['tb2'],(3,.5),.3,.5); box((2.8,3.7,.34),(1.15,.62,.045),t,.02,seg=5); 
        for x in(-.48,.48):
            for y in(-.23,.23): cyl((2.8+x,3.7+y,.16),.02,.32,t,.026)
    else:
        cyl((2.6,3.75,.35),.44,.025,mb,bev=.006,v=96); cyl((3.3,3.45,.26),.28,.02,M('sm','#2b2624',.05),bev=.005,v=96)
        for c,r,h in(((2.6,3.75),.4,.34),((3.3,3.45),.25,.25)):
            for i in range(20): a=i*.31416; cyl((c[0]+r*math.cos(a),c[1]+r*math.sin(a),h/2),.006,h,L['met'],v=12)
    for i,(c,s) in enumerate((('#d8cfc1',(.27,.2)),('#7d8a7a' if S!='dark' else '#8a6a45',(.24,.18)))): box((2.52,3.72,.395+i*.032),(s[0],s[1],.028),M('bo%d'%i,c,.6),.003,(0,0,.3-.25*i))
    cr=M('cr',L['pot'] if S!='light' else '#cfc6b8',.45); cyl((2.82,3.86,.43),.045,.1,cr,.06); sph((2.82,3.86,.47),.062,cr,(1,1,.8))
    # торшер / подвес
    me_=L['met']; sh=M('sh',L['lamp'],.8).emit(L['lamp'],5 if S!='light' else 3.2)
    if S=='light':
        cyl((1.2,5.1,.01),.15,.02,white,bev=.006); cyl((1.2,5.1,.75),.011,1.5,me_); cyl((1.2,5.1,1.55),.2,.28,sh,.155,v=96)
        cyl((2.75,3.6,2.45),.004,.7,black,v=8); sph((2.75,3.6,2.1),.24,M('pa','#fbf7ef',.7).emit('#fff0da',1.9),(1,1,.72))
    elif S=='wood':
        cyl((1.02,5.1,.01),.15,.02,black,bev=.006); tube([(1.02,5.1,.02),(1.02,5.1,1.3),(1.08,5.04,1.72),(1.3,4.85,1.8)],.011,black); sph((1.33,4.83,1.7),.12,sh)
        for x,z in((2.45,1.98),(2.8,2.16),(3.12,2.04)): cyl((x,3.6,(RZ+z)/2),.004,RZ-z,black,v=8); cyl((x,3.6,z),.13,.17,M('rt','#b98955',.7),.05,v=64); sph((x,3.6,z-.06),.05,sh)
    else:
        cyl((1.02,5.05,.01),.15,.02,me_,bev=.006); cyl((1.02,5.05,.8),.01,1.6,me_); sph((1.02,5.05,1.68),.13,sh)
        box((RX/2,3.4,RZ-.125),(2.9,.035,.03),black)
        for x in(1.5,2.3,3.1,3.8): cyl((x,3.4,RZ-.23),.032,.15,black); cyl((x,3.4,RZ-.306),.024,.004,M('sp').emit('#ffd6a3',30)); spot((x,3.4,RZ-.32),(x+(x-2.65)*.25,5.45,.9),300,'#ffd9ae',62)
        spot((2.9,3.0,RZ-.15),(2.8,3.7,0),190,'#ffdcb4',80); spot((4.3,3.2,RZ-.15),(5,4.6,1.1),170,'#ffd9ae',70); spot((1.2,3.6,RZ-.15),(.7,5.1,.8),90,'#ffd9ae',70)
    # картина
    if S!='wood':
        ax,aw,ah=(3.0 if S=='light' else 3.05),1.25,.82; q=RY-(.03 if S=='light' else .07)
        if S=='light':
            box((2.75,q,1.68),(aw,.03,ah),wood('fr','xz','#b88f62','#c49d70',(3,1),.4,.4),.004); box((2.75,q-.012,1.68),(aw-.06,.02,ah-.06),M('pp',L['art'][0],.9))
            for (x,z,r1,r2),c in zip(((-.22,-.02,.27,.27),(.2,.06,.2,.3),(.02,-.24,.42,.07)),L['art'][1:3]+['#6f5b48']): sph((2.75+x,q-.022,1.68+z),1,M('ar',c,.95),(r1,.003,r2))
    # стеллаж справа
    kw=wood('kw','xz',L['tb'],L['tb2'],(3,.6),.42,.4)
    for z in(.42,.86,1.3,1.74,2.18): box((5.02,4.55,z),(.32,1.5,.03),kw,.004)
    for y in(3.8,5.3): box((5.02,y,1.1),(.32,.03,2.2),kw,.004)
    for z in(.435,.875,1.315,1.755):
        y=3.86
        while y<5.2:
            if random.random()<.3: 
                if random.random()<.6: r=random.uniform(.05,.08); sph((5.0,y+.1,z+r),r,cr,(1,1,1.15))
                y+=.24; continue
            h=random.uniform(.2,.31); t=random.uniform(.022,.045); box((5.03,y+t/2,z+h/2),(.2,t,h),M('k',random.choice(L['art']+L['cu']+['#d9d2c5']),.7),.002); y+=t+.002
    # растение
    px,py=.72,3.0+2.05; pt=M('pt',L['pot'],.6); cyl((px-.15,py+.1,.2),.15,.4,pt,.2,v=64,bev=.01); lf=M('lf','#3f6236',.42); lf2=M('lf2','#587a45',.45)
    stem=M('st','#5b4632',.8); bx,by=px-.15,py+.1
    for k in range(5):
        a=k*1.26; top=(bx+.24*math.cos(a),by+.2*math.sin(a),1.15+.14*k); tube([(bx,by,.38),(bx+.06*math.cos(a),by+.06*math.sin(a),.8),top],.008,stem)
        for j in range(13):
            t=.35+.65*j/12; p=Vector((bx,by,.38)).lerp(Vector(top),t); an=a+j*2.4; ln=random.uniform(.17,.26); wd_=ln*.36; vs=[];fs=[]; el=random.uniform(.1,.9)
            for u in range(7):
                q=u/6; w=wd_*math.sin(math.pi*min(1,q*.93+.05))**.8; r=ln*q; z=r*el-.9*r*r/ln
                for s in(-1,0,1): vs.append((p.x+r*math.cos(an)-s*w*.5*math.sin(an),p.y+r*math.sin(an)+s*w*.5*math.cos(an),p.z+z+abs(s)*w*.12))
            for u in range(6):
                for s in range(2): b=u*3+s; fs.append((b,b+1,b+4,b+3))
            me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); o=obj('leaf',me,random.choice((lf,lf2)),smooth=True); o.modifiers.new('s','SUBSURF').render_levels=1
    # шторы
    cm=fabric('cur',L['cur'],.95,300,.2); curtain(1.45,2.12,.16,cm); curtain(4.55,5.12,.16,cm); box((.16,3.3,RZ-.035),(.05,3.8,.03),pl)
    if S=='light':
        tl=M('tl','#ffffff',.9); tl.b.inputs['Alpha'].default_value=.38; curtain(2.0,4.7,.09,tl,amp=.025,wave=.11)

# ---------- свет ----------
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes['Background']; bg.inputs[0].default_value=hexc('#c9d9ea' if not dk else '#6f6a8a'); bg.inputs[1].default_value=.7 if not dk else .35
P={'rough':200,'white':170,'old':210,'light':190,'wood':170,'dark':120}[S]
area((-.02,(WY0+WY1)/2,(WZ0+WZ1)/2),(0,-1.5708,0),WZ1-WZ0,WY1-WY0,P,'#dbe8f6' if not dk else '#a9a3c8')
su=bpy.data.lights.new('sun','SUN'); su.energy={'rough':5,'white':4.5,'old':3.5,'light':4.2,'wood':5.5,'dark':1.4}[S]; su.angle=.02; su.color=hexc('#ffe3bf' if not dk else '#ff9f6b')[:3]; o=bpy.data.objects.new('sun',su); col.objects.link(o); o.rotation_euler=(math.radians(26),math.radians(-58 if not dk else -76),0)
area((RX/2,-1.6,2.2),(math.radians(62),0,0),3.5,1.6,{'rough':40,'white':34,'old':46,'light':42,'wood':48,'dark':42}[S],'#fff3e4')
# ---------- камера ----------
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); col.objects.link(cam); sc.camera=cam; cd.lens=23; cd.sensor_width=36; cam.location=(2.35,-.35,1.38)
d=Vector((2.72,5.2,1.18))-cam.location; cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
r=sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=H; r.film_transparent=False
c=sc.cycles; c.samples=N; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=7; c.diffuse_bounces=4; c.glossy_bounces=3; c.transmission_bounces=3; c.sample_clamp_indirect=4; c.caustics_reflective=c.caustics_refractive=False
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure={'rough':.45,'white':.0,'old':.75,'light':-.1,'wood':.3,'dark':1.15}[S]
r.image_settings.file_format='PNG'; r.filepath=OUT+'.png'; bpy.ops.render.render(write_still=True)
# глубина
m=bpy.data.materials.new('dep'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); ca=t.nodes.new('ShaderNodeCameraData'); mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=1.2; mr.inputs[2].default_value=6.6; e=t.nodes.new('ShaderNodeEmission'); ou=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(ca.outputs['View Z Depth'],mr.inputs[0]); t.links.new(mr.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],ou.inputs[0])
sc.view_layers[0].material_override=m; sc.view_settings.view_transform='Raw'; sc.view_settings.look='None'; sc.view_settings.exposure=0; c.samples=8; c.use_denoising=False; r.resolution_x=W//2; r.resolution_y=H//2; r.filepath=OUT+'_d.png'; bpy.ops.render.render(write_still=True)
