import bpy,numpy as np,math,sys
W,H=2048,1024;h=np.fromfile('mt/h.f32','f4').reshape(H,W);print(h.min(),h.max(),np.percentile(h,[50,95,99.5]))
SX,SY=100.,50.            # km
ZS=4.6/np.percentile(h,99.9)
S=bpy.context.scene
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
xs=(np.arange(W)/(W-1)-.5)*SX;ys=np.arange(H)/(H-1)*SY+14
X,Y=np.meshgrid(xs,ys);Z=np.maximum(h*ZS-.02,-.05)
v=np.stack([X,Y,Z],-1).reshape(-1,3).astype('f4');i=np.arange(W*H).reshape(H,W);q=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
m=bpy.data.meshes.new('t');m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(q.size);m.loops.foreach_set('vertex_index',q.ravel().astype('i4'));m.polygons.add(len(q));m.polygons.foreach_set('loop_start',np.arange(0,q.size,4,dtype='i4'));m.update(calc_edges=True);m.shade_smooth() if hasattr(m,'shade_smooth') else None
o=bpy.data.objects.new('t',m);S.collection.objects.link(o)
def mat(depth=False):
    M=bpy.data.materials.new('m');M.use_nodes=True;N=M.node_tree.nodes;L=M.node_tree.links;N.clear();out=N.new('ShaderNodeOutputMaterial')
    if depth:
        e=N.new('ShaderNodeEmission');g=N.new('ShaderNodeNewGeometry');L.new(g.outputs['Position'],e.inputs['Color']);L.new(e.outputs[0],out.inputs['Surface']);return M
    b=N.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],out.inputs['Surface']);g=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Position'],sp.inputs[0]);sn=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Normal'],sn.inputs[0])
    def noise(sc,d=8):
        n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=d;L.new(g.outputs['Position'],n.inputs['Vector']);return n.outputs[0]
    def ma(op,a,b_,c=None):
        n=N.new('ShaderNodeMath');n.operation=op
        for k,x in enumerate([a,b_]+([c] if c is not None else [])):
            if isinstance(x,(int,float)):n.inputs[k].default_value=x
            else:L.new(x,n.inputs[k])
        return n.outputs[0]
    def ramp(x,a,b_):
        n=N.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP';L.new(x,n.inputs['Value']);n.inputs['From Min'].default_value=a;n.inputs['From Max'].default_value=b_;return n.outputs['Result']
    def mix(f,a,b_):
        n=N.new('ShaderNodeMix');n.data_type='RGBA';L.new(f,n.inputs[0])
        for k,x in((6,a),(7,b_)):
            if isinstance(x,tuple):n.inputs[k].default_value=(*x,1)
            else:L.new(x,n.inputs[k])
        return n.outputs[2]
    nz=noise(2.4);nf=noise(14.,6)
    alt=ma('ADD',sp.outputs['Z'],ma('MULTIPLY',ma('SUBTRACT',nz,.5),1.1))
    slope=sn.outputs['Z']
    snow=ma('MULTIPLY',ramp(alt,1.45,2.35),ramp(ma('ADD',slope,ma('MULTIPLY',ma('SUBTRACT',nf,.5),.35)),.50,.72))
    rock=mix(nf,(.055,.048,.042),(.15,.13,.112));grass=mix(nz,(.075,.080,.032),(.17,.135,.060));forest=(.016,.028,.016)
    low=mix(ramp(ma('ADD',nz,ma('MULTIPLY',ma('SUBTRACT',nf,.5),.6)),.50,.60),grass,forest)
    base=mix(ramp(alt,.95,1.7),low,rock);base=mix(ramp(slope,.62,.48),base,rock);col=mix(snow,base,(.86,.88,.92));L.new(col,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.85
    bm=N.new('ShaderNodeBump');bm.inputs['Strength'].default_value=.55;bm.inputs['Distance'].default_value=.05;L.new(nf,bm.inputs['Height']);L.new(bm.outputs[0],b.inputs['Normal']);return M
m.materials.append(mat())
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;N=wd.node_tree.nodes;L=wd.node_tree.links;N.clear();sk=N.new('ShaderNodeTexSky');print([p.identifier for p in sk.bl_rna.properties if not p.is_readonly][-16:],sk.sky_type)
AZ,EL=float(sys.argv[2]),float(sys.argv[3])
sk.sun_elevation=math.radians(EL);sk.sun_rotation=math.radians(AZ);sk.sun_disc=False
for k,val in(('altitude',900.),('air_density',1.1),('aerosol_density',1.4),('dust_density',1.4),('ozone_density',1.6)):
    if hasattr(sk,k):setattr(sk,k,val)
bgk=N.new('ShaderNodeBackground');bgk.inputs[1].default_value=1.;wo=N.new('ShaderNodeOutputWorld');L.new(sk.outputs[0],bgk.inputs[0]);L.new(bgk.outputs[0],wo.inputs[0])
sl=bpy.data.lights.new('s','SUN');sl.angle=math.radians(.6);sl.energy=float(sys.argv[4]);sl.color=(1.,.62,.34);so=bpy.data.objects.new('s',sl);S.collection.objects.link(so)
a=math.radians(AZ);e=math.radians(EL);d=np.array([math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e)]);from mathutils import Vector;so.rotation_euler=Vector(d).to_track_quat('Z','Y').to_euler()
cd=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cd);S.collection.objects.link(co);S.camera=co;cd.clip_end=500;co.location=(0,0,.03)
S.render.engine='CYCLES';C=S.cycles;C.device='CPU';C.use_denoising=True;C.max_bounces=3;S.render.threads_mode='AUTO';S.view_settings.view_transform='Raw' if 'Raw' in [x.identifier for x in S.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
S.render.image_settings.file_format='OPEN_EXR';S.render.image_settings.color_depth='16'
mode=sys.argv[1];q_=float(sys.argv[5]) if len(sys.argv)>5 else 1.
if mode=='env':
    o2=bpy.data.objects.new('t2',m);S.collection.objects.link(o2);o2.rotation_euler=(0,0,math.radians(195));o2.scale=(1,1,.8)
    cd.type='PANO'
    try:cd.panorama_type='EQUIRECTANGULAR'
    except Exception:cd.cycles.panorama_type='EQUIRECTANGULAR'
    co.rotation_euler=(math.pi/2,0,0);S.render.resolution_x,S.render.resolution_y=1024,512;C.samples=48;S.render.filepath='//mt/env'
else:
    cd.lens_unit='FOV';cd.angle=math.radians(44);cd.sensor_fit='HORIZONTAL';co.rotation_euler=(math.pi/2,0,math.radians(float(sys.argv[6]) if len(sys.argv)>6 else 0));S.render.resolution_x,S.render.resolution_y=int(2600*q_),int(1300*q_);cd.shift_y=.12;C.samples=int(72*min(1,q_*1.2));S.render.filepath='//mt/plate'
S.render.resolution_percentage=100
import os;S.render.filepath=os.path.abspath('mt/'+{'env':'env','plate':'plate'}[mode]+'.exr')
import time;t=time.time();bpy.ops.render.render(write_still=True);print('render',time.time()-t)
if mode=='plate':
    m.materials.clear();m.materials.append(mat(True));C.samples=1;C.use_denoising=False;so.hide_render=True;bgk.inputs[1].default_value=0;S.render.filepath=os.path.abspath('mt/pos.exr');bpy.ops.render.render(write_still=True)
