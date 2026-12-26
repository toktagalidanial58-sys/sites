import sys;sys.path.insert(0,'/tmp/fb');from arena import *
reset();s=bpy.context.scene;s.render.film_transparent=True
w=s.world;w.use_nodes=True;b=w.node_tree.nodes.get('Background');b.inputs[0].default_value=(.80,.86,.92,1);b.inputs[1].default_value=.16
o=ball((0,0,0),(.5,.35,.2),1.,8);base=o.rotation_euler.to_matrix()
def al(loc,sz,e,c):
    l=bpy.data.lights.new('a','AREA');l.size=sz;l.energy=e;l.color=c;x=bpy.data.objects.new('a',l);x.location=loc;x.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();link(x)
al((-3.4,-3.6,5),1.7,900,(1,.92,.82));al((4.5,1.5,2.5),2,90,(.80,.88,1))
g=pbr('g',(.86,.87,.85),.9);f=mesh('f',[(-9,-9,-1),(9,-9,-1),(9,9,-1),(-9,9,-1)],[(0,1,2,3)],g);f.visible_camera=False
from mathutils import Matrix
cam((0,-11,1.6),(0,0,0),10.9,0,0);N=36;T=sys.argv[-1]=='test'
for i in ([0,6] if T else range(N)):
    o.rotation_euler=(Matrix.Rotation(2*math.pi*i/N,3,'Y')@base).to_euler();s.render.image_settings.color_mode='RGBA';render(f'/tmp/fb/r{i:02d}.png',440,440,40,.1)
