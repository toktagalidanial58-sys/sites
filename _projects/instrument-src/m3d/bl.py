# Сцена и материалы в Blender (Cycles)
import bpy, numpy as np, math, sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import tool as T
from mathutils import Vector, Matrix
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.render.threads_mode='FIXED'; s.render.threads=2
    s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.render.image_settings.file_format='PNG'; s.cycles.max_bounces=6; s.cycles.glossy_bounces=4; s.cycles.transmission_bounces=6; s.cycles.sample_clamp_indirect=4; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; return s
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
MATS={}
def mat(name,color,rough=.5,metal=0,bump=0,bscale=1.,wear=0,coat=0,spec=.5,aniso=0,brush=None,var=.04,emit=0,alpha=1,lam=None,trans=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links; N=nt.nodes.new
    b.inputs['Base Color'].default_value=lin(color); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if emit: b.inputs['Emission Color'].default_value=lin(color); b.inputs['Emission Strength'].default_value=emit
    tc=N('ShaderNodeTexCoord')
    # неровность блеска: мелкие потёртости
    n1=N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=.045; n1.inputs['Detail'].default_value=8; n1.inputs['Roughness'].default_value=.65; L.new(tc.outputs['Object'],n1.inputs['Vector'])
    mr=N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=max(.03,rough-var*1.6); mr.inputs['To Max'].default_value=min(1,rough+var*1.6); L.new(n1.outputs['Fac'],mr.inputs['Value']); L.new(mr.outputs['Result'],b.inputs['Roughness'])
    last=None
    if bump:
        n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=bscale; n2.inputs['Detail'].default_value=3; mp=N('ShaderNodeMapping')
        if brush: mp.inputs['Scale'].default_value=brush
        L.new(tc.outputs['Object'],mp.inputs['Vector']); L.new(mp.outputs['Vector'],n2.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=min(1,bump); bp.inputs['Distance'].default_value=.12 if bump<=1 else .12*bump; L.new(n2.outputs['Fac'],bp.inputs['Height']); last=bp
    if lam: # набор пластин: линии поперёк оси
        wv=N('ShaderNodeTexWave'); wv.bands_direction=lam; wv.inputs['Scale'].default_value=2.2; L.new(tc.outputs['Object'],wv.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.5; bp.inputs['Distance'].default_value=.12; L.new(wv.outputs['Fac'],bp.inputs['Height']);
        if last: L.new(last.outputs['Normal'],bp.inputs['Normal'])
        last=bp
    if last: L.new(last.outputs['Normal'],b.inputs['Normal'])
    if wear: # светлые потёртости на рёбрах
        g=N('ShaderNodeNewGeometry'); r=N('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.52; r.inputs['From Max'].default_value=.6; L.new(g.outputs['Pointiness'],r.inputs['Value']); mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; L.new(r.outputs['Result'],mu.inputs[0]); L.new(n1.outputs['Fac'],mu.inputs[1]); mm=N('ShaderNodeMath'); mm.operation='MULTIPLY'; mm.inputs[1].default_value=wear; L.new(mu.outputs[0],mm.inputs[0]); mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[6].default_value=lin(color); c=lin(color); mx.inputs[7].default_value=[min(1,x*1.7+.06) for x in c[:3]]+[1]; L.new(mm.outputs[0],mx.inputs[0]); L.new(mx.outputs[2],b.inputs['Base Color'])
    MATS[name]=m; return m
def mats(shell='#c9ccc8',accent='#1f3fd6',rubber='#17191b'):
    MATS.clear()
    mat('shell',shell,.42,0,.35,2.6,wear=.5); mat('accent',accent,.4,0,.25,2.6); mat('plast2','#24272a',.5,0,.45,2.4,wear=.4); mat('rubber',rubber,.72,0,.5,2.2,spec=.35)
    mat('alu','#a9acac',.46,1,1.1,1.1,wear=.2,var=.07); mat('alu2','#a3a6a7',.42,1,.8,.8,var=.07); mat('steel','#a9abad',.26,1,.12,.5,brush=(.12,3,3),var=.06); mat('chrome','#c8cacc',.12,1,0,var=.03); mat('dark','#33363a',.38,1,.2,1.2); mat('copper','#c4693a',.3,1,.15,1.,var=.06); mat('brass','#c39a4c',.3,1,.1,1.); mat('lam','#6f7274',.38,1,0,lam='Z'); mat('carbon','#1d1d1f',.6,.2,.3,2.); mat('nylon','#d9d6cb',.45,0,.2,2.); mat('cable','#141516',.6,0,.2,3.)
    mat('zinc','#9da3a6',.38,1,.4,.35,var=.12); mat('paint',accent,.38,0,.25,.9,wear=.6,coat=.25); mat('white','#dfe1de',.4,0,.2,2.); mat('glass','#0c1013',.06,0,0,spec=.8,coat=1); mat('red','#b3261e',.4,0,.2,2.); mat('green','#1f7a45',.4,0,.2,2.); mat('yellow','#e0a516',.45,0,.25,2.); mat('wood','#b98d5c',.6,0,.5,.6,brush=(.06,1.4,1.4)); mat('stone','#8b8a86',.85,0,1.,.9); mat('tyre','#1b1c1d',.85,0,.6,1.6,spec=.25); mat('led','#ff3b2f',.4,emit=3); mat('vanw','#dcdedb',.24,0,.05,3.,wear=0,coat=.8,var=.02); mat('lampw','#e8ecef',.08,.3,0,coat=1); mat('hot','#ff5a14',.5,emit=4.2); mat('vial','#b7f03a',.08,0,0,trans=.6,coat=1); mat('bub','#f4ffe0',.1,0,0,coat=1); mat('laser','#3bff7a',.3,emit=9); mat('stone2','#3a3b3d',.8,0,1.2,1.4,spec=.3); mat('label',accent,.5,0,.2,2.); mat('iron','#4a4d50',.55,.9,1.2,.7); mat('hose','#2a2d30',.55,0,.2,2.); mat('ply','#a9835a',.55,0,.5,.12,brush=(.1,1.4,1.4),coat=.15)
def obj(name,v,f,n,m):
    me=bpy.data.meshes.new(name); nv,nf=len(v),len(f); me.vertices.add(nv); me.vertices.foreach_set('co',v.astype(np.float32).ravel()); me.loops.add(nf*3); me.loops.foreach_set('vertex_index',f.astype(np.int32).ravel()); me.polygons.add(nf); me.polygons.foreach_set('loop_start',np.arange(0,nf*3,3,dtype=np.int32)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth',np.ones(nf,bool)); me.normals_split_custom_set(n.reshape(-1,3).tolist()); me.materials.append(m); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def load(t,scale=1,q=1.,only=None,skip=()):
    R=bpy.data.objects.new(t,None); bpy.context.scene.collection.objects.link(R); out={}
    for p in T.plist(t):
        if only and p['name'] not in only or p['name'] in skip: continue
        v,f,n=T.process(t,p,int(p['hq']*q),scale); o=obj(t+'.'+p['name'],v,f,n,MATS[p['mat']]); o.parent=R; out[p['name']]=o
    return R,out
def area(loc,to,size,power,color=(1,1,1),sy=None,spread=None,vis=True):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=color; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    if spread: l.spread=spread
    o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=loc; d=Vector(to)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def cam(loc,to,lens=70,ortho=None,roll=0):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); o.location=loc; d=Vector(to)-Vector(loc); q=d.to_track_quat('-Z','Y'); o.rotation_euler=q.to_euler(); 
    if roll: o.matrix_world=o.matrix_world@Matrix.Rotation(roll,4,'Z')
    c.lens=lens; c.clip_end=1e5; c.clip_start=1
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    bpy.context.scene.camera=o; return o
def world(color='#ffffff',s=.3):
    b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=lin(color); b.inputs[1].default_value=s
def render(path,w,h,spp=64,transparent=False,exp=0):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.cycles.samples=spp; s.render.film_transparent=transparent; s.view_settings.exposure=exp; s.render.filepath=path; s.render.image_settings.color_mode='RGBA' if transparent else 'RGB'; bpy.ops.render.render(write_still=True)
