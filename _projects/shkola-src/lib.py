import bpy,numpy as np,json,math,time,sys
from mathutils import Vector
S=bpy.context.scene
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.world=bpy.data.worlds.new('w');return s
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def look(ob,at):ob.rotation_euler=(Vector(at)-ob.location).to_track_quat('-Z','Y').to_euler()
# в Blender Z вверх: (x,y,z)->(x,-z,y)
def B(p):p=np.asarray(p,float);return np.stack([p[...,0],-p[...,2],p[...,1]],-1)
def area(loc,at,size,pw,col=(1,1,1),sy=None,grp=None,spread=math.pi):
    l=bpy.data.lights.new('a','AREA');l.energy=pw;l.color=col;l.size=size;l.spread=spread
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=B(loc);look(o,B(at));bpy.context.scene.collection.objects.link(o)
    if grp:o.lightgroup=grp
    return o
def cam(eye,at,fov,f=0,focus=None):
    c=bpy.data.cameras.new('c');c.sensor_fit='VERTICAL';c.angle_y=fov;o=bpy.data.objects.new('c',c);o.location=B(eye);look(o,B(at));s=bpy.context.scene;s.collection.objects.link(o);s.camera=o
    if f:c.dof.use_dof=True;c.dof.aperture_fstop=f;c.dof.focus_distance=float(np.linalg.norm(np.array(focus if focus is not None else at)-np.array(eye)))
    return o
def mesh(name,V,Q,sub=0):
    m=bpy.data.meshes.new(name);m.from_pydata(B(V).tolist(),[],Q.tolist());o=bpy.data.objects.new(name,m);bpy.context.scene.collection.objects.link(o);return o
def subdiv(o,attrs,lv):
    for k,a in attrs.items():
        t=o.data.attributes.new(k,'FLOAT','POINT');t.data.foreach_set('value',np.asarray(a,np.float32))
    md=o.modifiers.new('s','SUBSURF');md.levels=md.render_levels=lv;dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool));n=len(me.vertices);v=np.zeros(n*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3);P=np.stack([v[:,0],v[:,2],-v[:,1]],-1)
    out={}
    for k in attrs:a=np.zeros(n,np.float32);me.attributes[k].data.foreach_get('value',a);out[k]=a
    return P,out
def col(o,name,c):
    n=len(c);a=o.data.attributes.new(name,'FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([c,np.ones((n,1))],1).astype(np.float32).ravel())
def val(o,name,v):a=o.data.attributes.new(name,'FLOAT','POINT');a.data.foreach_set('value',v.astype(np.float32))
class N:
    def __init__(s,name):
        s.m=bpy.data.materials.new(name);s.m.use_nodes=True;s.t=s.m.node_tree;s.t.nodes.clear();s.out=s.t.nodes.new('ShaderNodeOutputMaterial')
    def n(s,t,**k):
        x=s.t.nodes.new('ShaderNode'+t)
        for a,b in k.items():
            if a.startswith('_'):setattr(x,a[1:],b)
        return x
    def l(s,a,b):s.t.links.new(a,b)
    def attr(s,name,kind='Color'):x=s.n('Attribute');x.attribute_name=name;return x.outputs[kind]
    def math(s,op,a,b=None,c=None):
        x=s.n('Math');x.operation=op
        for i,v in enumerate((a,b,c)):
            if v is None:continue
            if isinstance(v,(int,float)):x.inputs[i].default_value=v
            else:s.l(v,x.inputs[i])
        return x.outputs[0]
def curves(name,P,rad,mat,extra={}): # P: (n,k,3) в наших осях, rad (n,k)
    n,k=P.shape[:2];c=bpy.data.hair_curves.new(name);c.add_curves([k]*n);c.position_data.foreach_set('vector',B(P).astype(np.float32).ravel())
    r=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT');r.data.foreach_set('value',rad.astype(np.float32).ravel())
    for a,v in extra.items():x=c.attributes.new(a,'FLOAT','CURVE');x.data.foreach_set('value',v.astype(np.float32))
    c.materials.append(mat);o=bpy.data.objects.new(name,c);bpy.context.scene.collection.objects.link(o);return o
def render(path,w,h,spp,exr=False,look_='AgX - Medium High Contrast',exposure=0.,transparent=True,denoise=True):
    s=bpy.context.scene;s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;s.cycles.samples=spp;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.cycles.use_denoising=denoise
    s.render.film_transparent=transparent;s.view_settings.view_transform='AgX'
    try:s.view_settings.look=look_
    except Exception as e:print(e)
    s.view_settings.exposure=exposure;s.cycles.max_bounces=7;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=4;s.cycles.transmission_bounces=6;s.cycles.transparent_max_bounces=8;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.cycles.sample_clamp_indirect=4;s.render.use_persistent_data=True
    if exr:s.render.image_settings.media_type='MULTI_LAYER_IMAGE' if hasattr(s.render.image_settings,'media_type') else None;s.render.image_settings.file_format='OPEN_EXR_MULTILAYER';s.render.image_settings.color_depth='16'
    else:s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    s.render.filepath=path;t=time.time();bpy.ops.render.render(write_still=True);print('render',path,round(time.time()-t,1),'s',flush=True)
