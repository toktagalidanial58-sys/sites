# Фото для каталога: инструмент на своём нарисованном месте (стена или пол)
import sys,time,json; sys.path.insert(0,'/home/claude/inst/m3d'); from bl import *; import wall as W, cv2
from mathutils import Euler
INNER={'gearcase','spindle','spring','cylinder','piston','oring','striker','anvil','crank','armshaft','armcore','armwind','commut','fan','stator','statwind','brushes','carbon'}
H=math.pi/2
# режим, поворот (эйлер), азимут, высота камеры, запас кадра, сдвиг кадра (доля), поля краски мм
CFG={
 'perf':('w',(0,H,0),-7,4,1.10,(.06,-.01),7),'grinder':('w',(H,-1.02,0),-7,5,1.12,(.04,.02),7),'breaker':('w',(0,0,0),-7,4,1.10,(.05,0),8),
 'gen':('f',(0,0,0),-32,22,1.16,(.02,0),26),'mixer':('f',(0,0,0),38,16,1.12,(0,0),40),'welder':('f',(0,0,0),-32,28,1.10,(.03,0),14),'vac':('f',(0,0,0),30,22,1.14,(0,0),22),
 'ladder':('f',(0,0,0),-32,12,1.10,(.02,0),30),'scaf':('f',(0,0,0),-34,11,1.10,(.02,0),60),'plate':('f',(0,0,0),-38,18,1.12,(0,0),30),'heater':('f',(0,0,0),-28,17,1.16,(.02,0),18),'laser':('f',(0,0,0),-28,17,1.16,(.02,0),9),'comp':('f',(0,0,0),-30,18,1.12,(.02,0),24)}
def scene(t,scale,q,empty=False,cut=False,paint='#1636b4',base=(.47,.475,.47),W0=800,H0=1000,ao=None):
    mode,eu,az,el,fit,sh,mg=CFG[t]; s=reset(); mats(accent='#1636b4'); R,o=load(t,scale=scale,q=q,skip=INNER if t=='perf' else ()); E=np.array(Euler(eu).to_matrix()); R.rotation_euler=eu
    vs,fs=[],[]
    for ob in o.values():
        me=ob.data; v=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',v); f=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',f); vs.append(v.reshape(-1,3)@E.T); fs.append(f.reshape(-1,3))
    A=np.concatenate(vs); lo,hi=A.min(0),A.max(0)
    a,e=math.radians(az),math.radians(el); d=np.array([math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)]); r=np.array([math.cos(a),math.sin(a),0]); u=np.cross(r,-d); u=np.cross(d,r)
    # кадр по проекции
    P=np.stack([A@r,A@u],1); pl,ph=P.min(0),P.max(0); c2=(pl+ph)/2; hh=max((ph[1]-pl[1])/2,(ph[0]-pl[0])/2*H0/W0)*fit; dep=(A@d); C=r*c2[0]+u*c2[1]+d*(dep.min()+dep.max())/2; size=np.linalg.norm(hi-lo)
    C=C+r*sh[0]*hh+u*sh[1]*hh
    # опорная плоскость: краска по проекции предмета
    span=hh*(5.2 if mode=='f' else 3.0); ppm=min(2.6,3000/ (2*span)); n=int(2*span*ppm); 
    if mode=='w': Rm=np.eye(3); vv=vs; cx,cz=C[0],C[2]; pos=hi[1]+ (22 if t!='breaker' else 14)
    else: Rm=np.array([[1,0,0],[0,0,1],[0,1,0]],float); vv=[x@Rm.T for x in vs]; cx,cz=C[0],C[1]; pos=lo[2]
    m=W.mask_tris(vv,fs,np.eye(3),ppm,2*span,2*span,span-cx,span+cz); m=W.soft(m,mg,ppm,mg*1.6 if mode=='w' else mg*3.2)
    if mode=='f': # пятно под машиной сплошное
        ct,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); m[:]=0; big=max(ct,key=cv2.contourArea); cv2.drawContours(m,[x for x in ct if cv2.contourArea(x)>.02*cv2.contourArea(big)],-1,255,-1)
        if t in ('ladder','scaf','mixer','plate','gen','comp','heater','laser'): hu=cv2.convexHull(big); cv2.drawContours(m,[hu],-1,255,-1); m=W.soft(m,1,ppm,mg*2)
    st=900 if size<1800 else 1500
    alb,h=W.concrete(2*span,2*span,ppm,seed=sum(map(ord,t)),joints=[('x',span+(-.62 if mode=='w' else -.95)*hh,.4),('y',span+(.72 if mode=='w' else -.9)*hh,.3)],holes=[(span+.60*hh,span-.80*hh)] if mode=='w' and t!='perf' else (),base=base)
    if mode=='f': h*=.55
    rng=np.random.default_rng(1); N=W.fbm(*m.shape,5*ppm,4,rng); roll=W.fbm(*m.shape,60*ppm,3,rng); g=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),1.); k=np.clip((g-.5+.05*N)*7+.5,0,1); c=np.array(lin(paint)[:3],np.float32); pt=c*(1+.12*roll+.05*N)[...,None]; wr=np.clip(1-.55*np.clip(W.fbm(*m.shape,26*ppm,5,rng,.7)-1.55,0,1),0,1); k=k*wr; alb=alb*(1-k[...,None]*.97)+pt*k[...,None]*.97; h=h+.12*k
    cv2.imwrite(f'/tmp/c_{t}_a.png',(np.clip(W.srgb(alb[...,::-1]),0,1)*255).astype(np.uint8)); amp=float(h.max()-h.min()); cv2.imwrite(f'/tmp/c_{t}_h.png',((h-h.min())/amp*65535).astype(np.uint16)); cv2.imwrite(f'/tmp/c_{t}_k.png',(k*255).astype(np.uint8))
    me=bpy.data.meshes.new('pl'); q=[(cx-span,pos,cz-span),(cx+span,pos,cz-span),(cx+span,pos,cz+span),(cx-span,pos,cz+span)] if mode=='w' else [(cx-span,cz-span,pos),(cx+span,cz-span,pos),(cx+span,cz+span,pos),(cx-span,cz+span,pos)]
    me.from_pydata(q,[],[(0,1,2,3)]); uv=me.uv_layers.new(); [setattr(uv.data[i],'uv',x) for i,x in enumerate([(0,0),(1,0),(1,1),(0,1)])]; wo=bpy.data.objects.new('pl',me); s.collection.objects.link(wo)
    mt=bpy.data.materials.new('pl'); mt.use_nodes=True; nt=mt.node_tree; b=nt.nodes['Principled BSDF']; im=lambda p,nc:(lambda x:(setattr(x,'image',bpy.data.images.load(p)),nc and setattr(x.image.colorspace_settings,'name','Non-Color'),x)[2])(nt.nodes.new('ShaderNodeTexImage'))
    nt.links.new(im(f'/tmp/c_{t}_a.png',0).outputs[0],b.inputs['Base Color']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=amp; nt.links.new(im(f'/tmp/c_{t}_h.png',1).outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.82 if mode=='w' else .46; mr.inputs['To Max'].default_value=.5 if mode=='w' else .30; nt.links.new(im(f'/tmp/c_{t}_k.png',1).outputs[0],mr.inputs['Value']); nt.links.new(mr.outputs[0],b.inputs['Roughness']); me.materials.append(mt)
    if mode=='w' : # крюки
        pass
    if mode=='f':
        dh=np.array([d[0],d[1],0]); dh/=np.linalg.norm(dh); dist={'ladder':1.5,'scaf':1.35,'mixer':2.3}.get(t,2.7)*hh; w2,h2=8*hh,5*hh; q=min(1.4,2600/w2); wa,wh=W.concrete(w2,h2,q,seed=sum(map(ord,t))+7,joints=[('x',w2*.5-1.05*hh,.4),('x',w2*.5+1.9*hh,-.4),('y',h2-2.45*hh,.4)],holes=[(w2*.5+1.35*hh,h2-1.9*hh),(w2*.5-1.6*hh,h2-1.9*hh)] if size>900 else (),base=base)
        cv2.imwrite(f'/tmp/c_{t}_wa.png',(np.clip(W.srgb(wa[...,::-1]),0,1)*255).astype(np.uint8)); am2=float(wh.max()-wh.min()); cv2.imwrite(f'/tmp/c_{t}_wh.png',((wh-wh.min())/am2*65535).astype(np.uint16))
        o0=np.array([C[0],C[1],pos])-dh*dist; me2=bpy.data.meshes.new('bw'); me2.from_pydata([tuple(o0-r*w2/2),tuple(o0+r*w2/2),tuple(o0+r*w2/2+np.array([0,0,h2])),tuple(o0-r*w2/2+np.array([0,0,h2]))],[],[(0,1,2,3)]); uv=me2.uv_layers.new(); [setattr(uv.data[i],'uv',x) for i,x in enumerate([(0,0),(1,0),(1,1),(0,1)])]; wo2=bpy.data.objects.new('bw',me2); s.collection.objects.link(wo2)
        m2=bpy.data.materials.new('bw'); m2.use_nodes=True; n2=m2.node_tree; b2=n2.nodes['Principled BSDF']; ia=n2.nodes.new('ShaderNodeTexImage'); ia.image=bpy.data.images.load(f'/tmp/c_{t}_wa.png'); n2.links.new(ia.outputs[0],b2.inputs['Base Color']); ih=n2.nodes.new('ShaderNodeTexImage'); ih.image=bpy.data.images.load(f'/tmp/c_{t}_wh.png'); ih.image.colorspace_settings.name='Non-Color'; bp2=n2.nodes.new('ShaderNodeBump'); bp2.inputs['Strength'].default_value=1; bp2.inputs['Distance'].default_value=am2; n2.links.new(ih.outputs[0],bp2.inputs['Height']); n2.links.new(bp2.outputs[0],b2.inputs['Normal']); b2.inputs['Roughness'].default_value=.85; me2.materials.append(m2)
    if empty:
        for ob in o.values(): ob.hide_render=True
    if cut:
        for n in ('pl','bw'):
            if n in bpy.data.objects: bpy.data.objects[n].visible_camera=False
    # свет: ключ слева сверху, холодная заливка, контровой
    K=hh*hh; V=lambda x,y,z:tuple(C+r*x*hh+u*y*hh+d*z*hh); world('#b9c6d3',.30)
    if mode=='w': area(V(-3.2,3.0,2.5),tuple(C),hh*.6,104*K,(1,.955,.89)); area(V(4,-1,3),tuple(C),hh*3,6*K,(.82,.9,1)); area(V(-.5,-4,2.4),tuple(C),hh*2,3*K)
    else: area(V(-2.6,3.2,1.6),tuple(C),hh*.8,82*K,(1,.955,.89)); area(V(3.4,1.4,-1.2),tuple(C),hh*.7,26*K,(.84,.91,1),sy=hh*2.4); area(V(.6,.6,5),tuple(C),hh*3,6*K,(.86,.92,1))
    L=hh*2/ (24/110); cam(tuple(C+d*L),tuple(C),lens=110); bpy.context.scene.camera.data.sensor_fit='VERTICAL'; bpy.context.scene.camera.data.sensor_height=24
    return s
if __name__=='__main__':
    t=sys.argv[1]; empty='e' in sys.argv[2]; draft='d' in sys.argv[2]; cut='a' in sys.argv[2]; t0=time.time(); scene(t,1.5 if draft or empty else 1.,.3 if draft or empty else (.45 if cut else .62),empty,cut); out=f'/home/claude/inst/m3d/cat/{t}{"_e" if empty else ""}{"_c" if cut else ""}{"_d" if draft else ""}.png'
    render(out,400 if draft else (640 if cut else 960),500 if draft else (800 if cut else 1200),28 if draft else (60 if not empty else 36),transparent=cut,exp=.6); print('готово',t,round(time.time()-t0))
