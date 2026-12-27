import sys,time; sys.path.insert(0,'/home/claude/inst/m3d'); from bl import *; import wall as W, cv2
var=sys.argv[1]
s=reset(); INNER={'gearcase','spindle','spring','cylinder','piston','oring','striker','anvil','crank','armshaft','armcore','armwind','commut','fan','stator','statwind','brushes','carbon'}
pal={'blue':('#d4d6d2','#1d3fd0',(.50,.505,.50),'#1b3fc4'),'oxide':('#d9d9d3','#7d2a1f',(.50,.505,.50),'#7a2b20'),'yellow':('#d4d6d2','#e2a400',(.42,.425,.43),'#e3a70a'),'ink':('#d4d6d2','#c8321f',(.55,.555,.55),'#1c2023'),'oxwall':('#dcddd8','#1c1f21',(.215,.048,.030),'#16181a'),'greenw':('#dcddd8','#e2a400',(.06,.10,.085),'#d9dcd6')}[var]
mats(shell=pal[0],accent=pal[1]); R,o=load('perf',scale=1.5,q=.35,skip=INNER)
Ry=np.array([[0,0,1],[0,1,0],[-1,0,0]],float); R.rotation_euler=(0,math.pi/2,0)
WW,HH=1400,1700; ppm=1.5; ox,oz=700,620
vs=[];fs=[]
for k,ob in o.items():
    me=ob.data; v=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',v); f=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',f); vs.append(v.reshape(-1,3)); fs.append(f.reshape(-1,3))
m=W.mask_tris(vs,fs,Ry,ppm,WW,HH,ox,oz); m=W.soft(m,7,ppm,8)
alb,h=W.concrete(WW,HH,ppm,joints=[('x',420,.5),('y',980,.3)],holes=[(210,300),(210,1300),(1010,300),(1010,1300)],base=pal[2])
rng=np.random.default_rng(1); n=W.fbm(*m.shape,5*ppm,4,rng); roll=W.fbm(*m.shape,40*ppm,3,rng); g=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),1.0); k=np.clip((g-.5+.05*n)*7+.5,0,1); c=np.array(lin(pal[3])[:3],np.float32); pt=c*(1+.10*roll+.05*n)[...,None]; alb=alb*(1-k[...,None]*.97)+pt*k[...,None]*.97; h=h+.12*k+.03*k*n
cv2.imwrite('/tmp/w_a.png',(np.clip(W.srgb(alb[...,::-1]),0,1)*255).astype(np.uint8)); hh=(h-h.min())/(h.max()-h.min()); cv2.imwrite('/tmp/w_h.png',(hh*65535).astype(np.uint16)); amp=float(h.max()-h.min())
me=bpy.data.meshes.new('wall'); me.from_pydata([(-ox,62,oz-HH),(WW-ox,62,oz-HH),(WW-ox,62,oz),(-ox,62,oz)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
for i,c2 in enumerate([(0,0),(1,0),(1,1),(0,1)]): uv.data[i].uv=c2
wo=bpy.data.objects.new('wall',me); s.collection.objects.link(wo); mt=bpy.data.materials.new('wall'); mt.use_nodes=True; nt=mt.node_tree; b=nt.nodes['Principled BSDF']; ia=nt.nodes.new('ShaderNodeTexImage'); ia.image=bpy.data.images.load('/tmp/w_a.png'); nt.links.new(ia.outputs[0],b.inputs['Base Color']); ih=nt.nodes.new('ShaderNodeTexImage'); ih.image=bpy.data.images.load('/tmp/w_h.png'); ih.image.colorspace_settings.name='Non-Color'; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=amp; nt.links.new(ih.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal']); b.inputs['Roughness'].default_value=.82; me.materials.append(mt)
world('#aebccb',.22); K=1e4/3
area((-620,-560,700),(0,0,-120),150,2600*K,(1,.95,.88)); area((900,-900,200),(0,0,-120),700,260*K,(.80,.88,1)); area((-60,-900,-900),(0,0,-200),500,90*K)
cam((0,-2300,-110),(0,0,-110),lens=80)
t=time.time(); render(f'/tmp/look2_{var}.png',585,1100,40,exp=.15); print('render',time.time()-t)
