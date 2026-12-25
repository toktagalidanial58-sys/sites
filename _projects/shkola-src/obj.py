from lib import *
import bmesh
def metal(c,r=.16):
    m=N('m');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=1;b.inputs['Roughness'].default_value=r;m.l(b.outputs[0],m.out.inputs[0]);return m.m
def plast(c,r=.2,coat=.6,sss=0):
    m=N('p');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.06;b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Scale'].default_value=.05;m.l(b.outputs[0],m.out.inputs[0]);return m.m
def glass(c):
    m=N('g');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Transmission Weight'].default_value=1;b.inputs['Roughness'].default_value=.02;b.inputs['IOR'].default_value=1.45;m.l(b.outputs[0],m.out.inputs[0]);return m.m
root=None;HV=[]
def add(o,mat):
    o.data.materials.append(mat);o.parent=root;[setattr(p,'use_smooth',True) for p in o.data.polygons];return o
def lathe(prof,n=96):
    bm=bmesh.new();vs=[bm.verts.new((r,0,z)) for r,z in prof];es=[bm.edges.new((a,b)) for a,b in zip(vs,vs[1:])];bmesh.ops.spin(bm,geom=vs+es,cent=(0,0,0),axis=(0,0,1),angle=math.tau,steps=n,use_merge=True);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('l');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('l',me);bpy.context.scene.collection.objects.link(o);return o
def outline(pts,th,bev,cyc=True):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=th;c.bevel_depth=bev;c.bevel_resolution=4;s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts):p.co=(q[0],q[1],0);p.handle_left_type=p.handle_right_type='AUTO' if len(q)<3 else 'VECTOR'
    s.use_cyclic_u=cyc;s.resolution_u=20;o=bpy.data.objects.new('c',c);bpy.context.scene.collection.objects.link(o);dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o);o=bpy.data.objects.new('o',me);bpy.context.scene.collection.objects.link(o);return o
def scissors():
    g=metal((.93,.62,.34),.13);s=metal((.86,.88,.90),.10)
    for k in(1,-1):
        h=bpy.data.objects.new('h',None);bpy.context.scene.collection.objects.link(h);h.parent=root;h.rotation_euler=(0,0,k*.20);h.location=(0,0,k*.035);HV.append((h,k))
        bl=outline([(0,-.14),(.6,-.085),(1.75,.02,1),(.7,.12),(0,.14),(-.16,0)],.018,.022);bl.data.materials.append(s);bl.parent=h;bl.scale=(1,k,1)
        sh=outline([(.05,.12),(-.4,.02),(-1.0,-.16),(-1.12,-.22),(-1.06,-.30),(-.4,-.13),(.05,-.12)],.03,.034);sh.data.materials.append(g);sh.parent=h;sh.scale=(1,k,1)
        bpy.ops.mesh.primitive_torus_add(major_radius=.27,minor_radius=.052,major_segments=96,minor_segments=24,location=(-1.33,-.36*k,0));t=bpy.context.object;t.scale=(1.12,.95,1);t.data.materials.append(g);t.parent=h;bpy.ops.object.shade_smooth()
        for o in(bl,sh):[setattr(p,'use_smooth',True) for p in o.data.polygons]
    add(lathe([(0,.10),(.05,.10),(.075,.085),(.08,.05),(.08,-.05),(.075,-.085),(.05,-.10),(0,-.10)]),g)
def lipstick():
    add(lathe([(0,-1.45),(.46,-1.45),(.50,-1.41),(.50,-.32),(.47,-.28),(.40,-.28)]),plast((.008,.018,.022),.16,1))
    add(lathe([(.40,-.32),(.405,.28),(.39,.31),(.34,.31)]),metal((.93,.62,.34),.12));add(lathe([(.505,-1.0),(.512,-.98),(.512,-.92),(.505,-.90)]),metal((.93,.62,.34),.12))
    o=lathe([(0,.15),(.325,.15),(.325,1.55),(0,1.55)],128);bm=bmesh.new();bm.from_mesh(o.data);r=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,1.02),plane_no=(.80,0,.72),clear_outer=True);e=[x for x in r['geom_cut'] if isinstance(x,bmesh.types.BMEdge)];f=bmesh.ops.contextual_create(bm,geom=e)['faces'];bmesh.ops.bevel(bm,geom=list({x for q in f for x in q.edges}),offset=.05,segments=6,affect='EDGES',profile=.6);bm.to_mesh(o.data);bm.free();add(o,plast((.44,.003,.012),.22,.5,.12))
def bottle():
    bpy.ops.mesh.primitive_cube_add(size=1);b=bpy.context.object;b.scale=(1.0,.62,1.05);b.location=(0,0,-.55);bpy.ops.object.transform_apply(scale=True,location=False);m=b.modifiers.new('b','BEVEL');m.width=.17;m.segments=10;b.data.materials.append(plast((.36,.002,.010),.08,1,.0));b.parent=root;bpy.ops.object.shade_smooth()
    add(lathe([(0,-.03),(.21,-.03),(.21,.05),(.23,.07),(.25,.09),(.215,1.30),(.19,1.34),(0,1.34)]),plast((.008,.018,.022),.18,1));add(lathe([(.255,.06),(.262,.08),(.262,.13),(.255,.15)]),metal((.93,.62,.34),.12))
def studio():
    area((-3.2,3.4,3.2),(0,0,0),2.4,300);area((3.6,.6,2.2),(0,0,0),.8,180,(1,.97,.93),sy=4.);area((-3.6,-.4,1.2),(0,0,0),.6,120,(.75,.9,1.),sy=4.);area((0,2.6,-3.2),(0,0,0),2.6,260);area((0,-3.6,1.6),(0,0,0),3.,50,(1,.6,.55));area((2.4,2.6,8.),(0,0,0),4.5,420,(1,.98,.96))
    w=bpy.context.scene.world;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.16,.26,.31,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
if __name__=='__main__':
    names=sys.argv[1].split(',');F=int(sys.argv[2]);px=int(sys.argv[3]);spp=int(sys.argv[4])
    for nm in names:
        HV.clear();reset();root=bpy.data.objects.new('root',None);bpy.context.scene.collection.objects.link(root);tilt=bpy.data.objects.new('tilt',None);bpy.context.scene.collection.objects.link(tilt);root.parent=tilt
        dict(sc=scissors,li=lipstick,bo=bottle)[nm]();studio()
        if nm=='sc':
            for o in list(root.children):pass
        cam((0,.55,8.2),(0,0,0),dict(sc=.42,li=.43,bo=.40)[nm]);tilt.rotation_euler=(.0,dict(sc=0,li=.28,bo=-.22)[nm],0)
        for i in range(F):
            a=i/F*math.tau
            root.rotation_euler=(math.pi/2,0,a) if nm=='sc' else (0,0,a)
            if nm=='sc':
                root.rotation_euler=(math.pi/2+.25,.62,a)
                for h,k in HV:h.rotation_euler=(0,0,k*(.13+.13*math.cos(a*3)))
            render(f'/tmp/bl/ob/{nm}_{i:02d}.png',px,px,spp,look_='AgX - Medium High Contrast',exposure=.25)
