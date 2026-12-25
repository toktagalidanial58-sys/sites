from lib import *
import bmesh,random
from bpy_extras.object_utils import world_to_camera_view as wv
R=random.Random(11);W,Hh,spp=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
s=reset()
def bld(c,win,em,rough=.55):
    m=N('b');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough
    tc=m.n('TexCoord');mp=m.n('Mapping');g=m.n('NewGeometry')
    # окна: сетка по высоте и ширине, случайно горят
    sep=m.n('SeparateXYZ');m.l(g.outputs['Position'],sep.inputs[0]);nx=m.n('SeparateXYZ');m.l(g.outputs['Normal'],nx.inputs[0])
    along=m.math('ADD',m.math('MULTIPLY',sep.outputs[0],m.math('ABSOLUTE',nx.outputs[1])),m.math('MULTIPLY',sep.outputs[1],m.math('ABSOLUTE',nx.outputs[0])))
    u=m.math('MULTIPLY',along,11.);v=m.math('MULTIPLY',sep.outputs[2],9.);fu=m.math('FRACT',u);fv=m.math('FRACT',v)
    inn=m.math('MULTIPLY',m.math('MULTIPLY',m.math('GREATER_THAN',fu,.28),m.math('LESS_THAN',fu,.76)),m.math('MULTIPLY',m.math('GREATER_THAN',fv,.26),m.math('LESS_THAN',fv,.78)))
    cb=m.n('CombineXYZ');m.l(m.math('FLOOR',u),cb.inputs[0]);m.l(m.math('FLOOR',v),cb.inputs[1]);m.l(m.math('FLOOR',m.math('MULTIPLY',sep.outputs[0],.9)),cb.inputs[2]);wn=m.n('TexWhiteNoise');m.l(cb.outputs[0],wn.inputs[0])
    lit=m.math('MULTIPLY',inn,m.math('GREATER_THAN',wn.outputs[0],1-win));side=m.math('LESS_THAN',m.math('ABSOLUTE',nx.outputs[2]),.5);e=m.math('MULTIPLY',m.math('MULTIPLY',lit,side),em);b.inputs['Emission Color'].default_value=(1,.62,.30,1);m.l(e,b.inputs['Emission Strength']);m.l(b.outputs[0],m.out.inputs[0]);return m.m
def flat(c,r=.7,em=0,ec=None):
    m=N('f');b=m.n('BsdfPrincipled');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r
    if em:b.inputs['Emission Color'].default_value=(*(ec or c),1);b.inputs['Emission Strength'].default_value=em
    m.l(b.outputs[0],m.out.inputs[0]);return m.m
MB=[bld((.060,.10,.125),.30,3.2),bld((.085,.13,.155),.22,3.0),bld((.045,.078,.10),.36,3.4)]
def box(x0,y0,x1,y1,z0,z1,mat,bev=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));o=bpy.context.object;o.scale=(x1-x0,y1-y0,z1-z0);bpy.ops.object.transform_apply(location=False,scale=True)
    if bev:m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=2
    o.data.materials.append(mat);return o
bpy.ops.mesh.primitive_plane_add(size=60);bpy.context.object.data.materials.append(flat((.030,.050,.062),.42))
SX=[-6.4,-3.1,.4,3.9,7.2];SY=[-6.6,-3.4,-.2,3.2,6.6];hw=.34
def near(v,a):return any(abs(v-q)<hw for q in a)
roof=flat((.05,.085,.105),.8);cuts=lambda A:[(a+hw,b-hw) for a,b in zip([-13]+A,A+[13])]
SC=(2.15,1.5)
tree=flat((.022,.075,.055),.8);tm=[]
for (x0,x1) in cuts(SX):
    for (y0,y1) in cuts(SY):
        w,h=x1-x0,y1-y0;box(x0,y0,x1,y1,0,.035,flat((.055,.085,.10),.8),0)
        school=x0<SC[0]<x1 and y0<SC[1]<y1
        nx=max(1,round(w/1.15));ny=max(1,round(h/1.15))
        for i in range(nx):
            for j in range(ny):
                cx=x0+(i+.5)*w/nx;cy=y0+(j+.5)*h/ny
                if school and abs(cx-SC[0])<1.0 and abs(cy-SC[1])<.95:continue
                if R.random()<.16:
                    for _ in range(5):tm.append((cx+R.uniform(-.4,.4),cy+R.uniform(-.4,.4),R.uniform(.09,.17)))
                    continue
                a=w/nx*.5*R.uniform(.62,.86);b=h/ny*.5*R.uniform(.62,.86);z=.35+R.random()**2.2*2.0;box(cx-a,cy-b,cx+a,cy+b,0,z,R.choice(MB))
                if z>.8 and R.random()<.6:box(cx-a*.5,cy-b*.5,cx+a*.4,cy+b*.4,z,z+.12,roof)
        for q in np.arange(x0+.1,x1,.42):
            for yy in(y0+.09,y1-.09):
                if R.random()<.55:tm.append((q,yy,R.uniform(.06,.10)))
me=bpy.data.meshes.new('t');bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1);ico=bpy.context.object;ico.data.materials.append(tree);src=ico.data
for x,y,r in tm:o=bpy.data.objects.new('t',src);o.location=(x,y,.05+r*1.1);o.scale=(r,r,r*1.25);bpy.context.scene.collection.objects.link(o)
bpy.data.objects.remove(ico)
# школа
g=bld((.62,.022,.045),.0,0,.35);box(SC[0]-.72,SC[1]-.56,SC[0]+.72,SC[1]+.56,0,1.0,flat((.60,.018,.040),.35,.35,(.9,.03,.06)),.05);box(SC[0]-.60,SC[1]-.575,SC[0]+.60,SC[1]-.55,.12,.44,flat((1,.75,.5),.5,9,(1,.70,.42)),0);box(SC[0]-.60,SC[1]-.575,SC[0]+.60,SC[1]-.55,.58,.86,flat((1,.75,.5),.5,5,(1,.70,.42)),0);box(SC[0]-.5,SC[1]-.36,SC[0]+.5,SC[1]+.36,1.0,1.10,roof,.02)
# фонари
lamp=flat((1,.7,.4),.5,14,(1,.62,.30))
for sx in SX:
    for y in np.arange(-10,10,1.5):
        for d in(-hw+.03,hw-.03):bpy.ops.mesh.primitive_uv_sphere_add(radius=.022,segments=8,ring_count=6,location=(sx+d,y+(.4 if d>0 else 0),.26));bpy.context.object.data.materials.append(lamp)
for sy in SY:
    for x in np.arange(-10,10,1.5):
        for d in(-hw+.03,hw-.03):bpy.ops.mesh.primitive_uv_sphere_add(radius=.022,segments=8,ring_count=6,location=(x+(.4 if d>0 else 0),sy+d,.26));bpy.context.object.data.materials.append(lamp)
def A(loc,at,size,pw,c):l=bpy.data.lights.new('a','AREA');l.energy=pw;l.size=size;l.color=c;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(at)-o.location).to_track_quat('-Z','Y').to_euler();bpy.context.scene.collection.objects.link(o)
A((-12,9,15),(0,0,0),9,1500,(.62,.82,1.));A((14,-6,9),(0,0,0),6,420,(1,.55,.42))
w=s.world;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.16,.30,.38,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
c=bpy.data.cameras.new('c');c.sensor_fit='VERTICAL';c.angle_y=.42;co=bpy.data.objects.new('c',c);co.location=(6.2,-15.5,16.5);tgt=Vector((.9,.6,0));co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(co);s.camera=co;c.dof.use_dof=True;c.dof.aperture_fstop=.55;c.dof.focus_distance=(Vector((SC[0],SC[1],.3))-co.location).length
s.render.resolution_x=W;s.render.resolution_y=Hh;bpy.context.view_layer.update()
pts=[(-6.4,-9.5),(-6.4,-3.4),(-3.1,-3.4),(-3.1,-.2),(SC[0],-.2),(SC[0],SC[1]-.62)]
P=[]
for (a,b),(d,e) in zip(pts,pts[1:]):
    for k in range(10):t=k/10;P.append((a+(d-a)*t,b+(e-b)*t))
P.append(pts[-1]);pr=lambda x,y,z:(lambda q:[round(q[0]*900,1),round((1-q[1])*1000,1)])(wv(s,co,Vector((x,y,z))))
Q=[pr(x,y,.05) for x,y in P]
# скруглить углы
q=np.array(Q)
for _ in range(2):q[1:-1]=q[1:-1]*.5+(q[:-2]+q[2:])*.25
json.dump(dict(p=[[round(float(a),1),round(float(b),1)] for a,b in q],pin=pr(SC[0],SC[1],1.1)),open('/home/claude/sites/shkola/img/city.json','w'));print(pr(SC[0],SC[1],1.1))
render('/tmp/bl/city.png',W,Hh,spp,look_='AgX - Medium High Contrast',exposure=.55,transparent=False)
