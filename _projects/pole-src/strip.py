import sys;sys.path.insert(0,'/tmp/fb');from arena import *
reset();s=bpy.context.scene;s.render.film_transparent=True;w=s.world;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.80,.86,.92,1);b.inputs[1].default_value=.35
im=bpy.data.images.new('z',4,4);im.pixels.foreach_set([0,0,0,1]*16);mb=turfmat(im,1,1)
t=mb.node_tree;L=t.links.new;N=t.nodes.new;mix=[n for n in t.nodes if n.type=='MIX'][0];g=N('ShaderNodeNewGeometry');sp=N('ShaderNodeSeparateXYZ');L(g.outputs['Position'],sp.inputs[0]);c=N('ShaderNodeMath');c.operation='COMPARE';c.inputs[1].default_value=.27;c.inputs[2].default_value=.045;L(sp.outputs[1],c.inputs[0]);L(c.outputs[0],mix.inputs[0])
rg=np.random.default_rng(8)
def grass(y0,y1,dens):
    n=int(1.9*(y1-y0)*dens);k=5;b=np.c_[rg.uniform(-.95,.95,n),rg.uniform(y0,y1,n)];a=rg.random(n)*6.28;lean=np.abs(rg.normal(0,.014,n))+.003;hh=rg.uniform(.028,.044,n);u=np.linspace(0,1,k);p=np.zeros((n,k,3));p[:,:,0]=b[:,:1]+np.cos(a)[:,None]*lean[:,None]*u**1.8;p[:,:,1]=b[:,1:]+np.sin(a)[:,None]*lean[:,None]*u**1.8;p[:,:,2]=hh[:,None]*u*(1-.25*(lean[:,None]/.05)*u)
    h=bpy.data.hair_curves.new('g');h.add_curves([k]*n);h.position_data.foreach_set('vector',p.astype(np.float32).ravel());r=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');r.data.foreach_set('value',(np.ones((n,1))*np.array([.0010,.00095,.0008,.0006,.0002])).astype(np.float32).ravel());h.materials.append(mb);return link(bpy.data.objects.new('g',h))
gm=pbr('gm',(.016,.035,.012),.95)
def al(loc,at,sz,e,c):
    l=bpy.data.lights.new('a','AREA');l.size=sz;l.energy=e;l.color=c;x=bpy.data.objects.new('a',l);x.location=loc;x.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();link(x)
al((-2.6,-1.6,2.6),(0,0,0),1.,150,(1,.92,.82));al((2.2,1.4,1.6),(0,0,0),1.,32,(.85,.92,1))
el=math.radians(13);W,H=2400,640;D=4;cam((0,-D*math.cos(el),D*math.sin(el)),(0,0,0),30,0,0);cd=s.camera.data;cd.type='ORTHO';cd.sensor_fit='HORIZONTAL';cd.ortho_scale=1.8;s.render.image_settings.color_mode='RGBA'
o=grass(-.95,.62,30000);f=mesh('f',[(-1,-.95,0),(1,-.95,0),(1,.61,0),(-1,.61,0)],[(0,1,2,3)],gm);render('/tmp/fb/g_back.png',W,H,40,.35)
bpy.data.objects.remove(o);bpy.data.objects.remove(f);grass(-.115,-.045,30000);render('/tmp/fb/g_front.png',W,H,40,.35)
