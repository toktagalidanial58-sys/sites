import bpy, bmesh, math, sys, random, numpy as np
from mathutils import Vector, Matrix
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; COL=S.collection
def link(o): COL.objects.link(o); return o
# ---------- materials ----------
def mat(name,color=(.8,.8,.8),rough=.5,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items():
        if a in n.inputs: n.inputs[a].default_value=v
        else: setattr(n,a,v)
    return n
def L(m,a,b): m.node_tree.links.new(a,b)
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def srgb(h): h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def bump(m,h,strength=.2,dist=.002):
    b=N(m,'ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=dist; L(m,h,b.inputs['Height']); L(m,b.outputs['Normal'],bsdf(m).inputs['Normal'])
def wood(name,c1,c2,rough=.42,scale=(1,1,1),axis=0,coat=.15):
    m=mat(name,srgb(c1),rough,Coat_Weight=coat,Coat_Roughness=.3); tc=N(m,'ShaderNodeTexCoord'); mp=N(m,'ShaderNodeMapping'); s=[14,14,14]; s[axis]=.9; mp.inputs['Scale'].default_value=[a*b for a,b in zip(s,scale)]
    L(m,tc.outputs['Object'],mp.inputs['Vector']); oi=N(m,'ShaderNodeObjectInfo'); ad=N(m,'ShaderNodeVectorMath',operation='ADD'); mu=N(m,'ShaderNodeVectorMath',operation='SCALE'); mu.inputs['Scale'].default_value=31; cx=N(m,'ShaderNodeCombineXYZ')
    for i in range(3): L(m,oi.outputs['Random'],cx.inputs[i])
    L(m,cx.outputs[0],mu.inputs[0]); L(m,mp.outputs[0],ad.inputs[0]); L(m,mu.outputs[0],ad.inputs[1])
    n=N(m,'ShaderNodeTexNoise',Scale=1.0,Detail=8.0,Roughness=.62,Distortion=.6); L(m,ad.outputs[0],n.inputs['Vector'])
    f=N(m,'ShaderNodeTexNoise',Scale=6.0,Detail=4.0,Roughness=.7); L(m,ad.outputs[0],f.inputs['Vector'])
    mx=N(m,'ShaderNodeMath',operation='ADD'); m2=N(m,'ShaderNodeMath',operation='MULTIPLY'); m2.inputs[1].default_value=.35; L(m,f.outputs['Fac'],m2.inputs[0]); L(m,n.outputs['Fac'],mx.inputs[0]); L(m,m2.outputs[0],mx.inputs[1])
    r=N(m,'ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.42; r.color_ramp.elements[1].position=.86; r.color_ramp.elements[0].color=(*srgb(c2),1); r.color_ramp.elements[1].color=(*srgb(c1),1); L(m,mx.outputs[0],r.inputs[0])
    hs=N(m,'ShaderNodeHueSaturation'); mr=N(m,'ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.86; mr.inputs['To Max'].default_value=1.08; L(m,oi.outputs['Random'],mr.inputs[0]); L(m,mr.outputs[0],hs.inputs['Value']); L(m,r.outputs[0],hs.inputs['Color']); L(m,hs.outputs[0],bsdf(m).inputs['Base Color']); bump(m,mx.outputs[0],.12,.001); return m
def fabric(name,c,scale=420,rough=.95,strength=.5):
    m=mat(name,srgb(c),rough,Sheen_Weight=.35,Sheen_Roughness=.5); tc=N(m,'ShaderNodeTexCoord'); n=N(m,'ShaderNodeTexNoise',Scale=scale,Detail=3.0,Roughness=.7); L(m,tc.outputs['Object'],n.inputs['Vector']); w=N(m,'ShaderNodeTexNoise',Scale=5.0,Detail=4.0); L(m,tc.outputs['Object'],w.inputs['Vector'])
    r=N(m,'ShaderNodeMixRGB',blend_type='MULTIPLY'); r.inputs[0].default_value=.22; r.inputs[1].default_value=(*srgb(c),1); L(m,n.outputs['Color'],r.inputs[2]); L(m,r.outputs[0],bsdf(m).inputs['Base Color']); bump(m,n.outputs['Fac'],strength,.004); return m
def plaster(name,c,s=.1):
    m=mat(name,srgb(c),.88); tc=N(m,'ShaderNodeTexCoord'); n=N(m,'ShaderNodeTexNoise',Scale=1.3,Detail=9.0,Roughness=.6); L(m,tc.outputs['Object'],n.inputs['Vector']); r=N(m,'ShaderNodeMapRange'); r.inputs['To Min'].default_value=.9; r.inputs['To Max'].default_value=1.05; L(m,n.outputs['Fac'],r.inputs[0]); h=N(m,'ShaderNodeHueSaturation'); h.inputs['Color'].default_value=(*srgb(c),1); L(m,r.outputs[0],h.inputs['Value']); L(m,h.outputs[0],bsdf(m).inputs['Base Color']); k=N(m,'ShaderNodeTexNoise',Scale=26.0,Detail=8.0); L(m,tc.outputs['Object'],k.inputs['Vector']); bump(m,k.outputs['Fac'],s,.006); return m
WALL=plaster('wall','#f1efe9'); FLOOR=wood('oakf','#d8c3a2','#b99d77',.4,(1,.55,1),1,.1); BIRCH=wood('birch','#ead8ba','#d6bd96',.42,(.8,.5,.5),0); BIRCHZ=wood('birchz','#ead8ba','#d6bd96',.42,(.5,.5,.7),2); OAK=wood('oak','#a97f52','#75512f',.38,(1,1,1),0)
EDGE=mat('edge',srgb('#d3b286'),.55)
WHITE=mat('white',srgb('#f3f0ea'),.32,Coat_Weight=.2); LINEN=fabric('linen','#d9d1c2',300); BOUCLE=fabric('boucle','#cfc8ba',95,.98,1); GREEN=fabric('felt','#2f463c',260); CLAY=fabric('clayf','#b9785a',260)
BRASS=mat('brass',srgb('#b08d57'),.28,Metallic=1.0); STEEL=mat('steel',srgb('#c9c9c6'),.22,Metallic=1.0); ROPE=fabric('rope','#d8c7a6',200)
def sheer():
    m=bpy.data.materials.new('sheer'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); a=t.nodes.new('ShaderNodeBsdfTranslucent'); a.inputs[0].default_value=(.93,.91,.87,1); d=t.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.93,.91,.87,1); tr=t.nodes.new('ShaderNodeBsdfTransparent'); x=t.nodes.new('ShaderNodeMixShader'); x.inputs[0].default_value=.4; y=t.nodes.new('ShaderNodeMixShader'); y.inputs[0].default_value=.38
    t.links.new(a.outputs[0],x.inputs[1]); t.links.new(d.outputs[0],x.inputs[2]); t.links.new(x.outputs[0],y.inputs[1]); t.links.new(tr.outputs[0],y.inputs[2]); t.links.new(y.outputs[0],o.inputs[0]); return m
SHEER=sheer()
def emit(name,c,s):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=bsdf(m); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=s; return m
# ---------- geometry ----------
def finish(o,m,bevel=0,seg=3,smooth=True):
    if m: o.data.materials.append(m)
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=.6
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
        w=o.modifiers.new('w','WEIGHTED_NORMAL'); w.keep_sharp=True
    return o
def box(x0,x1,y0,y1,z0,z1,m,bevel=.004):
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.to_mesh(me); o=link(bpy.data.objects.new('b',me)); 
    me.transform(Matrix.Diagonal((x1-x0,y1-y0,z1-z0,1))); o.location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2); return finish(o,m,bevel)
def cyl(p,q,r,m,seg=32,r2=None,bevel=0):
    p,q=Vector(p),Vector(q); me=bpy.data.meshes.new('c'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=(q-p).length); bm.to_mesh(me); o=link(bpy.data.objects.new('c',me)); o.location=(p+q)/2; o.rotation_mode='QUATERNION'; o.rotation_quaternion=(q-p).to_track_quat('Z','Y'); return finish(o,m,bevel)
def sphere(p,r,m,sc=(1,1,1),seg=48):
    me=bpy.data.meshes.new('s'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); bm.to_mesh(me); o=link(bpy.data.objects.new('s',me)); o.location=p; o.scale=sc
    for f in me.polygons: f.use_smooth=True
    me.materials.append(m); return o
def lathe(pts,p,m,seg=64,subsurf=0):
    me=bpy.data.meshes.new('l'); bm=bmesh.new(); vs=[bm.verts.new((r,0,z)) for r,z in pts]; ed=[bm.edges.new((a,b)) for a,b in zip(vs,vs[1:])]
    bmesh.ops.spin(bm,geom=vs+ed,cent=(0,0,0),axis=(0,0,1),angle=2*math.pi,steps=seg); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); o=link(bpy.data.objects.new('l',me)); o.location=p
    for f in me.polygons: f.use_smooth=True
    me.materials.append(m); 
    if subsurf: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=subsurf
    return o
def panel(outer,holes,plane,at,th,m,edge=None,bevel=.003):
    """flat board with cut-outs: 2D outline(s) extruded; plane 'xz' at y or 'yz' at x"""
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=th/2; cu.bevel_depth=bevel; cu.bevel_resolution=2
    for pts in [outer]+holes:
        sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u=True
        for i,(a,b) in enumerate(pts): sp.points[i].co=(a,b,0,1)
    o=link(bpy.data.objects.new('p',cu)); 
    if plane=='xz': o.rotation_euler=(math.pi/2,0,0); o.location=(0,at,0)
    elif plane=='yz': o.rotation_euler=(math.pi/2,0,math.pi/2); o.location=(at,0,0)
    else: o.location=(0,0,at)
    cu.materials.append(m); return o
def arch(cx,z0,w,h,n=20):
    r=w/2; return [(cx-r,z0),(cx+r,z0)]+[(cx+r*math.cos(a),z0+h-r+r*math.sin(a)) for a in [math.pi*i/n for i in range(n+1)]]
def rrect(x0,x1,y0,y1,r,n=8):
    P=[]; 
    for cx,cy,a0 in((x1-r,y0+r,-math.pi/2),(x1-r,y1-r,0),(x0+r,y1-r,math.pi/2),(x0+r,y0+r,math.pi)): P+=[(cx+r*math.cos(a0+math.pi/2*i/n),cy+r*math.sin(a0+math.pi/2*i/n)) for i in range(n+1)]
    return P
def circle(cx,cz,r,n=48): return [(cx+r*math.cos(2*math.pi*i/n),cz+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def tube(pts,r,m,cyclic=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; sp=cu.splines.new('NURBS'); sp.points.add(len(pts)-1); sp.use_endpoint_u=True; sp.order_u=4; sp.use_cyclic_u=cyclic
    for i,p in enumerate(pts): sp.points[i].co=(*p,1)
    cu.materials.append(m); return link(bpy.data.objects.new('t',cu))
# ---------- the hall ----------
X0,X1,Y0,Y1,H=-6.6,6.6,-6.2,5.6,4.4
w=.19; ln=2.4
for i in range(int((X1-X0)/w)+1):
    y=Y0-random.random()*ln
    while y<Y1:
        a=max(y,Y0); b=min(y+ln,Y1)
        if b-a>.05: box(X0+i*w+.0012,X0+(i+1)*w-.0012,a+.001,b-.001,-.03,0,FLOOR,.0018)
        y+=ln
def wallx(x,th,holes): panel([(Y0-.3,-.1),(Y1+.3,-.1),(Y1+.3,H),(Y0-.3,H)],holes,'yz',x,th,WALL,bevel=.012)
wins=[(-4.4,1.9),(-1.75,1.9),(.9,1.9),(3.55,1.9)]
wallx(X0-.2,.4,[arch(c,.35,wd,3.5) for c,wd in wins]); wallx(X1+.1,.2,[])
box(X0-.4,X1+.2,Y1,Y1+.2,-.1,H,WALL); box(X0-.4,X1+.2,Y0-.2,Y0,-.1,H,WALL); box(X0-.4,X1+.2,Y0-.2,Y1+.2,H,H+.2,WALL)
for c,wd in wins:
    fr=arch(c,.36,wd-.01,3.49); inn=arch(c,.44,wd-.17,3.33); panel(fr,[inn],'yz',X0-.33,.07,OAK)
    box(X0-.36,X0-.3,c-.025,c+.025,.4,3.8,OAK); 
    for z in(1.25,2.1,2.92): box(X0-.35,X0-.31,c-wd/2+.05,c+wd/2-.05,z-.016,z+.016,OAK)
box(X0,X1,Y1-.02,Y1,0,.12,WHITE,.004); box(X1-.02,X1,Y0,Y1,0,.12,WHITE,.004)
box(X0-.4,X1+.2,Y0-.2,Y1+.2,-.2,-.035,OAK,0)
# linen sheers, gathered
def curtain(y0,y1,x,z1,seed):
    me=bpy.data.meshes.new('cu'); n=170; k=16; rs=random.Random(seed); ph=[rs.random()*6.28 for _ in range(4)]; V=[];F=[]
    for j in range(k+1):
        v=j/k
        for i in range(n+1):
            u=i/n; amp=.045*(.55+.6*(1-v)); d=amp*math.sin(u*62+ph[0]+.6*math.sin(v*3+u*9))+.4*amp*math.sin(u*117+ph[1]+v)+.02*math.sin(u*7+ph[2])*(1-v); V.append((x+d,y0+(y1-y0)*u+.015*math.sin(u*40+v*4),.015+z1*v))
    for j in range(k):
        for i in range(n): a=j*(n+1)+i; F.append((a,a+1,a+n+2,a+n+1))
    me.from_pydata(V,[],F); o=link(bpy.data.objects.new('cu',me)); me.materials.append(SHEER)
    for p in me.polygons: p.use_smooth=True
    s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=1
for i,(a,b) in enumerate([(-5.9,-5.2),(-3.55,-2.6),(-.93,.05),(1.75,2.72),(4.4,5.4)]): curtain(a,b,X0+.17,4.08,i)
cyl((X0+.17,Y0+.1,4.12),(X0+.17,Y1-.1,4.12),.014,BRASS)
# ---------- ball pool ----------
PX0,PX1,PY0,PY1=-2.6,2.0,-1.7,1.3; T=.34
def soft(a,b,c,d,z,m,r=.09): o=box(a,b,c,d,.0,z,m,r); o.modifiers['b'].segments=8; return o
seg=[(-2.94,-1.42),(-1.41,.11),(.12,2.34)]
for a,b in [(-2.94,-1.18),(-1.17,.58),(.59,2.34)]: soft(a,b,PY0-T,PY0-.005,.6,BOUCLE)
for a,b in [(-2.94,-1.18),(-1.17,.58),(.59,2.34)]: soft(a,b,PY1+.005,PY1+T,.6,BOUCLE)
for a,b in [(PY0,-.21),(-.2,PY1)]: soft(PX0-T,PX0-.005,a,b,.6,BOUCLE); soft(PX1+.005,PX1+T,a,b,.6,BOUCLE)
pts=np.loadtxt('balls.txt'); pts=pts[pts[:,2]>.16]
def balls(P,off,R,cols):
    rs=np.random.RandomState(3); me=bpy.data.meshes.new('ball'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=22,radius=R); bm.to_mesh(me)
    for f in me.polygons: f.use_smooth=True
    pick=rs.choice(len(cols),len(P),p=[c[2] for c in cols]); 
    for ci,(n,c,_) in enumerate(cols):
        m=mat('ball_'+n,srgb(c),.33,Coat_Weight=.12,Coat_Roughness=.25); pass
        n2=N(m,'ShaderNodeTexNoise',Scale=60.0,Detail=3.0); r=N(m,'ShaderNodeMapRange'); r.inputs['To Min'].default_value=.24; r.inputs['To Max'].default_value=.44; L(m,n2.outputs['Fac'],r.inputs[0]); L(m,r.outputs[0],bsdf(m).inputs['Roughness'])
        mm=me.copy(); mm.materials.append(m)
        for i in np.where(pick==ci)[0]:
            o=bpy.data.objects.new('B',mm); o.location=P[i]+off; o.rotation_euler=rs.rand(3)*6; COL.objects.link(o)
COLS=[('pearl','#f1ede4',.44),('stone','#cfc7b8',.2),('blue','#8fa6b2',.16),('green','#2f4a40',.12),('sand','#d9b48c',.08)]
balls(pts,np.array([(PX0+PX1)/2,(PY0+PY1)/2,0]),.042,COLS)
box(PX0,PX1,PY0,PY1,0,.13,WHITE,.0)
strays=np.array([[-3.5,-2.75,.042],[-.9,-2.9,.042],[2.9,-2.45,.042],[3.02,-2.38,.042],[-4.1,.3,.042],[1.5,-3.4,.042]]); balls(strays,np.zeros(3),.042,COLS)
# ---------- birch house with the slide ----------
hx0,hx1,hy0,hy1,hz=.3,5.3,2.65,5.2,1.75
def gable(x0,x1,z1,ap): return [(x0,0),(x1,0),(x1,z1),((x0+x1)/2,ap),(x0,z1)]
sx0,sx1=.72,1.52
front=gable(hx0,hx1,3.0,4.12)
panel(front,[arch(2.55,.04,1.15,1.42),arch(4.25,.04,1.15,1.42),arch((sx0+sx1)/2,hz+.03,sx1-sx0,1.22),circle(2.8,2.55,.42),arch(4.2,hz+.32,.8,.85)],'xz',hy0,.036,BIRCH)
panel(gable(hx0,hx1,3.0,4.12),[],'xz',hy1,.036,BIRCH)
panel([(hy0,0),(hy1,0),(hy1,3.0),(hy0,3.0)],[arch(3.55,.04,1.0,1.42),circle(3.95,2.55,.4)],'yz',hx0,.036,BIRCH)
box(hx0,hx1,hy0,hy1,hz-.09,hz,BIRCH,.004); 
ang=math.atan2(1.12,2.5)
for s in(-1,1):
    ln2=2.5/math.cos(ang)+.12
    for k in range(7):
        y0=hy0-.06+k*(hy1-hy0+.12)/7; o=box(-ln2/2,ln2/2,y0+.004,y0+(hy1-hy0+.12)/7-.004,-.012,.012,BIRCH,.003); o.rotation_euler=(0,s*ang,0); o.location=((hx0+hx1)/2+s*1.27,y0+(hy1-hy0+.12)/14,3.58)
# slide: moulded white bed between birch cheeks
prof=[]; ys=np.linspace(hy0+.05,PY1-.55,60)
for y in ys:
    u=(ys[0]-y)/(ys[0]-ys[-1]); z=hz+.02-(1.18)*(u*u*(3-2*u))**.93; prof.append((y,z))
me=bpy.data.meshes.new('sl'); V=[];F=[]; n=len(prof); K=14
for (y,z) in prof:
    for j in range(K+1): t=j/K*2-1; V.append(((sx0+sx1)/2+t*(sx1-sx0)/2*.985,y,z+.045*abs(t)**5))
for i in range(n-1):
    for j in range(K): a=i*(K+1)+j; F.append((a,a+1,a+K+2,a+K+1))
me.from_pydata(V,[],F); o=link(bpy.data.objects.new('sl',me)); 
for p in me.polygons: p.use_smooth=True
me.materials.append(mat('solid',srgb('#efebe3'),.16,Coat_Weight=.5,Coat_Roughness=.08)); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.02; q.offset=-1
for x in(sx0-.018,sx1+.018):
    top=[(y,z+.23) for y,z in prof]; bot=[(y,z-.11) for y,z in prof][::-1]; panel(top+bot,[],'yz',x,.034,BIRCH,bevel=.006)
for y,z in(prof[22],prof[42]):
    for x in(sx0,sx1): cyl((x,y,.0 if y>PY1+T else .3),(x,y,z-.08),.022,BIRCHZ)
# ladder on the front between arches, rope
for x in(5.42,5.98): box(x-.025,x+.025,hy0+.1,hy0+.16,0,2.6,BIRCHZ,.012)
for i in range(8): cyl((5.42,hy0+.13,.28+i*.28),(5.98,hy0+.13,.28+i*.28),.017,OAK)
tube([(3.4,hy0-.35,H),(3.4,hy0-.35,2.4),(3.42,hy0-.36,1.4),(3.39,hy0-.34,.6)],.017,ROPE); sphere((3.39,hy0-.34,.56),.13,OAK,(1,1,.55))
# pendant paper lamps
def lantern(x,y,z,r):
    pts=[(r*math.sin(a)*(1+.012*math.cos(a*34)),-r*.92*math.cos(a)) for a in [math.pi*(.06+.88*i/170) for i in range(171)]]
    m=bpy.data.materials.get('paper') 
    if not m:
        m=mat('paper',srgb('#fbf6ea'),.8,Emission_Strength=1.05); bsdf(m).inputs['Emission Color'].default_value=(1,.86,.66,1)
    lathe(pts,(x,y,z),m,72); cyl((x,y,z+r*.9),(x,y,H),.0035,OAK)
lantern(-1.5,-.4,3.3,.52); lantern(.35,-1.7,3.62,.36); lantern(-3.3,-2.1,3.6,.4)
# low table, stools, toys
def stool(x,y,m,h=.3): cyl((x,y,h-.075),(x,y,h),.17,m,48,bevel=.03); [cyl((x+.11*math.cos(a),y+.11*math.sin(a),h-.07),(x+.15*math.cos(a),y+.15*math.sin(a),0),.014,BIRCHZ) for a in(.5,2.6,4.7)]
cyl((4.55,-.9,.5),(4.55,-.9,.532),.52,BIRCH,72,bevel=.006); [cyl((4.55+.3*math.cos(a),-.9+.3*math.sin(a),.5),(4.55+.4*math.cos(a),-.9+.4*math.sin(a),0),.02,BIRCHZ) for a in(.4,1.97,3.54,5.11)]
stool(3.85,-1.35,GREEN); stool(5.15,-1.6,CLAY); stool(5.25,-.25,LINEN)
for x,y,r,c in[(4.4,-.85,.09,WHITE),(4.4,-.85,.065,GREEN),(4.4,-.85,.045,CLAY)]: pass
z=.532
for r,m in[(.085,OAK),(.068,LINEN),(.052,GREEN),(.036,CLAY)]: lathe([(.012,0),(r,0),(r+.008,.012),(r+.008,.026),(r,.038),(.012,.038)],(4.38,-.82,z),m,48); z+=.038
sphere((4.38,-.82,z+.02),.026,BIRCH)
for i,(x,y,a,m) in enumerate([(4.72,-1.05,.3,BIRCH),(4.8,-.98,1.1,OAK),(4.75,-1.02,.7,GREEN)]): 
    o=box(-.032,.032,-.032,.032,0,.064,m,.004); o.location=(x,y,.532+.032+(.064 if i==2 else 0)); o.rotation_euler=(0,0,a)

# warm light inside the house
def pt(p,e,r=.06,c=(1,.72,.45)):
    l=bpy.data.lights.new('pt','POINT'); l.energy=e; l.color=c; l.shadow_soft_size=r; o=link(bpy.data.objects.new('pt',l)); o.location=p; return l
HOUSE=[pt((1.6,3.9,1.45),16),pt((4.2,3.9,1.45),16),pt((2.8,4,3.1),16)]
def cushion(p,s,m,rot=(0,0,0)):
    o=box(-s/2,s/2,-s/2,s/2,-.07,.07,m,0); o.modifiers.clear(); q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=4; o.location=p; o.rotation_euler=rot; o.scale=(1.18,1.18,1.7)
cushion((2.4,3.5,.12),.5,GREEN,(0,0,.3)); cushion((2.75,4,.12),.55,LINEN,(.1,0,1)); cushion((4.3,3.6,.12),.5,CLAY,(0,0,.6)); cushion((4.0,4.2,.2),.5,LINEN,(.5,0,.2)); cushion((3.75,1.9,.1),.62,BOUCLE,(0,0,.5))
# ---- party table along the back wall ----
TX0,TX1,TY,TZ=-5.35,-1.75,4.15,.62
box(TX0,TX1,TY-.42,TY+.42,TZ-.04,TZ,OAK,.008)
for x in(TX0+.25,TX1-.25):
    for y in(TY-.3,TY+.3): cyl((x,y,0),(x,y,TZ-.04),.032,OAK)
for y in(TY-.82,TY+.82):
    box(TX0+.15,TX1-.15,y-.14,y+.14,.31,.345,BIRCH,.008)
    for x in(TX0+.45,TX1-.45): cyl((x,y-.08,0),(x,y-.08,.31),.02,BIRCHZ); cyl((x,y+.08,0),(x,y+.08,.31),.02,BIRCHZ)
# runner, a little uneven
me=bpy.data.meshes.new('run'); V=[];F=[]; nx,ny=150,14
for i in range(nx+1):
    for j in range(ny+1):
        x=TX0-.16+(TX1-TX0+.32)*i/nx; y=TY-.17+.34*j/ny; ov=max(TX0-x,x-TX1,0); V.append(((min(max(x,TX0-.012),TX1+.012)),y+.004*math.sin(x*9),TZ+.004+.0016*math.sin(x*23+j)-(ov*1.6)))
for i in range(nx):
    for j in range(ny): a=i*(ny+1)+j; F.append((a,a+1,a+ny+2,a+ny+1))
me.from_pydata(V,[],F); o=link(bpy.data.objects.new('run',me)); me.materials.append(LINEN); [setattr(p,'use_smooth',True) for p in me.polygons]
STONE=plaster('stone','#e6e0d4',.15); bsdf(STONE).inputs['Roughness'].default_value=.45
CREAM=mat('cream',srgb('#f6efe2'),.5,Subsurface_Weight=.25); bsdf(CREAM).inputs['Subsurface Radius'].default_value=(.02,.014,.008); tc=N(CREAM,'ShaderNodeTexCoord'); mp=N(CREAM,'ShaderNodeMapping'); mp.inputs['Scale'].default_value=(5,5,60); L(CREAM,tc.outputs['Object'],mp.inputs[0]); nn=N(CREAM,'ShaderNodeTexNoise',Scale=2.2,Detail=5.0); L(CREAM,mp.outputs[0],nn.inputs['Vector']); bump(CREAM,nn.outputs['Fac'],.55,.006)
GL=mat('glass',(1,1,1),.02,Transmission_Weight=1.0,IOR=1.45); BERRY=mat('berry',srgb('#4a1626'),.25,Coat_Weight=.4); FIG=mat('fig',srgb('#b4512f'),.35); LEAF=mat('leaf',srgb('#5d6f55'),.6)
cx=-3.55
lathe([(0,0),(.09,0),(.08,.015),(.022,.03),(.02,.11),(.2,.125),(.205,.14),(0,.14)],(cx,TY,TZ+.004),STONE)
def tier(r,h,z): lathe([(0,z),(r-.004,z),(r,z+.006),(r+.002,z+h*.5),(r,z+h-.02),(r-.012,z+h-.003),(r-.03,z+h),(0,z+h-.002)],(cx,TY,TZ+.004),CREAM,96)
tier(.165,.15,.14); tier(.112,.13,.29)
rs=random.Random(2)
for i in range(26):
    a=rs.random()*6.28 if i>14 else 2.2+rs.random()*2.4; r=.135+rs.random()*.012; sphere((cx+r*math.cos(a),TY+r*math.sin(a),TZ+.304+rs.random()*.012),.0105+rs.random()*.005,BERRY if i%3 else FIG,seg=20)
WAX=mat('wax',srgb('#efe3cb'),.4,Subsurface_Weight=.4); WAX2=mat('wax2',srgb('#2f463c'),.4); FL=emit('flame',(1,.62,.24),38); CAND=[]
def candle(x,y,z,h,r,m): cyl((x,y,z),(x,y,z+h),r,m,20); cyl((x,y,z+h),(x,y,z+h+.008),.0008,WAX2,6); o=lathe([(0,0),(.0045,.006),(.0055,.013),(.003,.027),(0,.038)],(x,y,z+h+.004),FL,20); o.scale=(r/.0035*.8,)*2+(r/.0035*.75,) if r>.005 else (1,1,1); CAND.append(o); 
for i in range(6): a=i/6*6.28+.3; candle(cx+.068*math.cos(a),TY+.068*math.sin(a),TZ+.42,.15,.0032,WAX if i%2 else WAX2)
CL=[pt((cx,TY,TZ+.68),3.2,.05,(1,.6,.3))]
for i,x in enumerate((-4.75,-4.45,-2.75,-2.4)):
    h=[.26,.2,.23,.29][i]; lathe([(0,0),(.045,0),(.046,.008),(.014,.02),(.013,.05),(.018,.06),(0,.06)],(x,TY+.03*(-1)**i,TZ+.004),BRASS,40); candle(x,TY+.03*(-1)**i,TZ+.06,h,.0105,WAX); CL.append(pt((x,TY+.03*(-1)**i,TZ+.12+h),1.3,.03,(1,.6,.3)))
def place(x,side):
    y=TY+side*.27; lathe([(0,0),(.075,0),(.11,.014),(.115,.02),(.108,.02),(.072,.008),(0,.007)],(x,y,TZ+.002),STONE); lathe([(0,0),(.05,0),(.076,.011),(.079,.016),(.05,.008),(0,.007)],(x,y,TZ+.012),WHITE)
    o=box(-.025,.025,-.07,.07,0,.012,GREEN if (int(x*10)%2) else CLAY,.003); o.location=(x+.0,y,TZ+.028); o.rotation_euler=(0,0,.25*side)
    lathe([(0,0),(.028,0),(.033,.09),(.0315,.09),(.0268,.004),(0,.004)],(x+.16,y+side*-.06,TZ+.002),GL,40)
for x in(-4.9,-4.35,-3.8,-3.25,-2.7,-2.15):
    for s_ in(-1,1): place(x,s_)
lathe([(0,0),(.05,0),(.085,.05),(.09,.12),(.05,.2),(.032,.24),(.04,.27),(.036,.27),(.028,.24),(0,.05)],(-5.1,TY+.02,TZ+.004),STONE)
for i in range(15):
    a=rs.random()*6.28; l=.45+rs.random()*.3; sp=.12+rs.random()*.22; P=[(-5.1+sp*math.cos(a)*u**1.6,TY+.02+sp*math.sin(a)*u**1.6,TZ+.18+l*u) for u in[0,.25,.5,.75,1]]; tube(P,.0018,OAK)
    for k in range(14): u=.35+.65*rs.random(); q=[P[0][j]+(P[-1][j]-P[0][j])*(u**1.6 if j<2 else u) for j in range(3)]; o=sphere([c+rs.uniform(-.03,.03) for c in q],.017,LEAF,(1,.45,.12),16); o.rotation_euler=(rs.random()*6,rs.random()*6,rs.random()*6)
# folded paper rosettes on the wall
def rosette(x,z,r,m,n=36):
    V=[(0,0,0)];F=[]
    for i in range(n*2): a=i/(n*2)*2*math.pi; V.append((r*math.cos(a),(-.055 if i%2 else .0)*r/.4,r*math.sin(a)))
    for i in range(n*2): F.append((0,1+i,1+(i+1)%(n*2)))
    me=bpy.data.meshes.new('ros'); me.from_pydata(V,[],F); o=link(bpy.data.objects.new('ros',me)); o.location=(x,Y1-.03,z); me.materials.append(m); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.002; cyl((x,Y1-.03-.012,z),(x,Y1-.03-.02,z),r*.1,m,32)
PA=mat('pa',srgb('#f4efe4'),.8); PB=mat('pb',srgb('#c98f6e'),.8); PC=mat('pc',srgb('#93a7ac'),.8); PD=mat('pd',srgb('#3c5549'),.8)
for x,z,r,m in[(-4.6,2.2,.42,PA),(-3.75,2.55,.55,PB),(-2.85,2.15,.4,PC),(-4.1,1.72,.26,PD),(-3.25,1.78,.3,PA),(-2.35,2.72,.27,PD)]: rosette(x,z,r,m)
# gifts
KR=plaster('kraft','#c7a77d',.05)
for x,y,sz,h,m,rb,a in[(-1.35,4.7,.36,.3,KR,GREEN,.2),(-1.05,4.35,.26,.2,PA,CLAY,-.4),(-1.33,4.68,.24,.16,GREEN,LINEN,.5)]:
    z0=.3 if m is GREEN else 0
    for dx,dy,dz,mm in[(sz,sz,h,m),(sz+.004,.028,h+.004,rb),(.028,sz+.004,h+.004,rb)]: o=box(-dx/2,dx/2,-dy/2,dy/2,-dz/2,dz/2,mm,.003); o.location=(x,y,z0+h/2+.001); o.rotation_euler=(0,0,a)
# ---- cafe table for parents ----
KX,KY=-3.9,-4.2; cyl((KX,KY,.72),(KX,KY,.745),.36,STONE,80,bevel=.006); cyl((KX,KY,0),(KX,KY,.72),.03,BRASS); cyl((KX,KY,0),(KX,KY,.02),.22,BRASS,64,bevel=.005)
CUP=mat('cup',srgb('#f2ede3'),.22,Coat_Weight=.4); COF=mat('cof',srgb('#5a3420'),.12); z=.745
lathe([(0,.004),(.045,.0),(.07,.01),(.079,.018),(.076,.02),(.05,.009),(0,.008)],(KX+.05,KY+.05,z),CUP); lathe([(0,.0),(.024,.0),(.026,.004),(.036,.022),(.043,.05),(.044,.062),(.0415,.062),(.04,.05),(.034,.025),(0,.012)],(KX+.05,KY+.05,z+.01),CUP); lathe([(0,0),(.0402,0)],(KX+.05,KY+.05,z+.064),COF)
tube([(KX+.05+.041,KY+.05,z+.06),(KX+.05+.068,KY+.05,z+.063),(KX+.05+.07,KY+.05,z+.036),(KX+.05+.036,KY+.05,z+.03)],.0036,CUP)
for i,(m,h_) in enumerate([(PA,.018),(GREEN,.014)]): o=box(-.085,.085,-.115,.115,-h_/2,h_/2,m,.002); o.location=(KX-.17,KY-.06,z+.009+i*.0165); o.rotation_euler=(0,0,.3+i*.12)
def evening():
    so.data.energy=0; bg.inputs[0].default_value=(.12,.2,.42,1); bg.inputs[1].default_value=.55; fill.energy=14; fill.color=(1,.75,.5)
    b=bsdf(bpy.data.materials['paper']); b.inputs['Emission Strength'].default_value=7; b.inputs['Emission Color'].default_value=(1,.66,.36,1)
    for l in HOUSE: l.energy=46
    for l in CL: l.energy*=3.2

# light
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; bg=W.node_tree.nodes['Background']; bg.inputs[0].default_value=(.78,.88,1,1); bg.inputs[1].default_value=2.6
sun=bpy.data.lights.new('sun','SUN'); sun.energy=9; sun.angle=.012; sun.color=(1,.9,.76); so=link(bpy.data.objects.new('sun',sun)); so.rotation_euler=Vector((-1,-.42,-.0)).to_track_quat('Z','Y').to_euler(); so.rotation_euler=(-Vector((1,.38,-.62))).to_track_quat('Z','Y').to_euler()
for c,wd in wins:
    a=bpy.data.lights.new('p','AREA'); a.shape='RECTANGLE'; a.size=wd; a.size_y=3.4; a.energy=1; a.cycles.is_portal=True; ao=link(bpy.data.objects.new('p',a)); ao.location=(X0-.42,c,2.1); ao.rotation_euler=(0,-math.pi/2,0); ao.rotation_euler=Vector((-1,0,0)).to_track_quat('Z','Y').to_euler()
fill=bpy.data.lights.new('f','AREA'); fill.size=5; fill.energy=70; fill.color=(1,.94,.86); fo=link(bpy.data.objects.new('f',fill)); fo.location=(2,-5.6,3.9); fo.rotation_euler=(Vector((2,-5.6,3.9))-Vector((1,1,.6))).to_track_quat('Z','Y').to_euler()
# ---------- camera & render ----------
cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); S.camera=co
def shoot(out,pos,look,lens,w,h,spp,focus=None,f=4,shift=(0,0),exp=0):
    co.location=pos; co.rotation_euler=(Vector(pos)-Vector(look)).to_track_quat('Z','Y').to_euler(); cam.lens=lens; cam.sensor_fit='VERTICAL' if h>w else 'HORIZONTAL'; cam.sensor_width=36; cam.sensor_height=36 if h>w else 24; cam.shift_x,cam.shift_y=shift
    cam.dof.use_dof=focus is not None
    if focus is not None: cam.dof.focus_distance=focus if isinstance(focus,(int,float)) else (Vector(pos)-Vector(focus)).length; cam.dof.aperture_fstop=f
    r=S.render; r.engine='CYCLES'; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; r.image_settings.file_format='PNG'; r.filepath=out; r.use_persistent_data=True
    c=S.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=10; c.diffuse_bounces=4; c.glossy_bounces=4; c.transmission_bounces=9; c.transparent_max_bounces=8; c.sample_clamp_indirect=6; c.caustics_reflective=False; c.caustics_refractive=False; c.use_guiding=False
    S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=exp
    S.view_settings.view_transform='Raw' if 'depth' in out else 'AgX'
    if 'depth' in out: S.view_settings.look='None'; S.view_settings.exposure=0; S.cycles.use_denoising=False
    bpy.ops.render.render(write_still=True)
def depth(out,kw):
    m=bpy.data.materials.new('dep'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); c=t.nodes.new('ShaderNodeCameraData'); r=t.nodes.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=(.6 if 'slide' in out else 2); r.inputs['From Max'].default_value=(6.6 if 'slide' in out else 14); r.inputs['To Min'].default_value=1; r.inputs['To Max'].default_value=0
    t.links.new(c.outputs['View Z Depth'],r.inputs[0]); t.links.new(r.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],o.inputs[0]); S.view_layers[0].material_override=m
    kw=dict(kw); kw['spp']=6; shoot(out,**kw)
def unlit():
    for o in CAND: o.hide_render=True
    for l in CL: l.energy=0
def export():
    import json
    from bpy_extras.object_utils import world_to_camera_view as wv
    d=SHOTS['party']; co.location=d['pos']; co.rotation_euler=(Vector(d['pos'])-Vector(d['look'])).to_track_quat('Z','Y').to_euler(); cam.lens=d['lens']; cam.sensor_fit='VERTICAL'; cam.sensor_height=36; S.render.resolution_x=d['w']; S.render.resolution_y=d['h']; bpy.context.view_layer.update()
    F=[]
    for o in CAND:
        z=max(v.co.z for v in o.data.vertices)*o.scale.z; a=wv(S,co,o.location); b=wv(S,co,o.location+Vector((0,0,z))); F.append([round(q,4) for q in(a.x,1-a.y,b.x,1-b.y)])
    json.dump(dict(flames=F,slide=[[round(y,3),round(z,3)] for y,z in prof[::4]]),open('/home/claude/r/scene.json','w')); print('EXPORTED',len(F),flush=True)
if __name__=='__main__':
    import time; a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
    exec(open('shots.py').read())
    export()
    for k in a[1:]:
        if k=='party_off': evening(); unlit(); shoot('/home/claude/r/party_off.png',**{x:y for x,y in {**SHOTS['party'],'spp':34}.items() if x!='ev'}); print('DONE',k,flush=True); continue
        if k.startswith('depth_'): depth(f'/home/claude/r/{k}.png',{**SHOTS[k[6:]],'w':SHOTS[k[6:]]['w']//2,'h':SHOTS[k[6:]]['h']//2}); print('DONE',k,flush=True); continue
        t=time.time(); d=dict(SHOTS[k]); ev=d.pop('ev',0); ev and not globals().get('EV') and (evening(),globals().update(EV=1)); q=float(a[0]); d['w']=int(d['w']*q); d['h']=int(d['h']*q); d['spp']=int(d['spp']*(1 if q>=.9 else .35)); shoot(f'/home/claude/r/{k}.png',**d); print('DONE',k,round(time.time()-t),flush=True)
