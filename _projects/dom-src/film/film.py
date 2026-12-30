import sys;A_=sys.argv[:]
exec(open('/home/claude/dom/kino/dom.py').read().split('# =====')[0].replace("sys.exit()",""))
# ---------- дверная табличка, замок, ключи
PLX,PLZ,PLW,PLH=1.25,1.56,.35,.18
box('plate',PLX-PLW/2,PLX+PLW/2,-BF-.016,-BF-.004,PLZ-PLH/2,PLZ+PLH/2,rough('brs',[(.3,'#b8894a'),(.7,'#cfa061')],3,300,.05,.0005,.34,Metallic=1),'W1',.004,3)
for sx in(-1,1):
    for sz in(-1,1):cyl('scr',.006,.004,STEEL,(PLX+sx*(PLW/2-.018),-BF-.018,PLZ+sz*(PLH/2-.018)),'Y','W1',24,.001)
LX,LZ=-1.055,1.30   # в координатах двери
cyl('esc',.027,.010,STEEL,(LX,-.040,LZ),'Y',DR,64,.003);cyl('cyi',.0085,.022,BRASS,(LX,-.050,LZ),'Y',DR,32,.001)
def keym(n,cuts,head):
    pts=[(math.cos(math.radians(20+i*10))*head,math.sin(math.radians(20+i*10))*head*.92) for i in range(33)];hw=.0042;x=head*.93+.004;bd=[(head*.93,-hw)]
    for c in cuts:bd+=[(x,-hw),(x+.0012,-hw+c),(x+.0026,-hw+c),(x+.0036,-hw)];x+=.0044
    bd+=[(x+.002,-hw),(x+.005,-hw*.2),(x+.004,hw*.6),(x+.0015,hw),(head*.93,hw)]
    o=poly(n,[(a,b,0) for a,b in pts+bd],(0,0,.0021),STEEL);cu=cyl('cut',.0042,.02,None,(-head*.45,0,0));cu.hide_render=True;cu.parent=o;md=o.modifiers.new('b','BOOLEAN');md.object=cu;md.operation='DIFFERENCE';bv=o.modifiers.new('v','BEVEL');bv.width=.00035;bv.segments=3;bv.limit_method='ANGLE';return o
def tor(n,R,r,mat):
    return grid(n,96,16,lambda u,v:((R+r*math.cos(v*6.28319))*math.cos(u*6.28319),(R+r*math.cos(v*6.28319))*math.sin(u*6.28319),r*math.sin(v*6.28319)),mat)
KS_=1.9
K0=bpy.data.objects.new('k0',None);C.objects.link(K0);K0.parent=DR;K0.location=(LX,-.062,LZ);K0.scale=(KS_,)*3
k1=keym('key1',(.0021,.0032,.0016,.0036,.0024),.0125);k1.parent=K0;k1.rotation_euler=(math.pi/2,0,math.pi/2);k1.location=(-.001,-.030,0)
SWG=bpy.data.objects.new('swg',None);C.objects.link(SWG);SWG.parent=DR
SWG.scale=(KS_,)*3
rg=tor('rg',.0135,.00095,STEEL);rg.parent=SWG;rg.rotation_euler=(math.pi/2,0,0);rg.location=(0,0,-.0125)
k2=keym('key2',(.0032,.0018,.0036,.0014,.003),.0118);k2.parent=SWG;k2.rotation_euler=(math.pi/2,math.radians(68),0);k2.location=(-.006,.001,-.031)
TG=bpy.data.objects.new('tag',None);C.objects.link(TG);TG.parent=SWG;TG.location=(.004,-.004,-.0235);TG.rotation_euler=(0,math.radians(-6),0)
tb=box('tgb',-.013,.013,-.002,.002,-.064,.002,LAR,None,.0015,3);tb.parent=TG;tb.location.x=0
hh=cyl('tgh',.0036,.0050,BRASS,(0,0,-.004),'Y',TG,32,.0005)
# ---------- мир и свет
sun=bpy.data.lights.new('sun','SUN');sun.angle=.02;so=bpy.data.objects.new('sun',sun);C.objects.link(so);SD=V((-.78,-.60,.52)).normalized();so.rotation_mode='QUATERNION';so.rotation_quaternion=SD.to_track_quat('Z','Y')
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;wt=W.node_tree;bg=[n for n in wt.nodes if n.type=='BACKGROUND'][0];N_=lambda t:wt.nodes.new('ShaderNode'+t);LK=wt.links.new
tcw=N_('TexCoord');sz_=N_('SeparateXYZ');LK(tcw.outputs['Generated'],sz_.inputs[0])
def wr(st):
    r=N_('ValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for q,(p,c) in zip(e,st):q.position=p;q.color=lin(c)
    LK(sz_.outputs['Z'],r.inputs[0]);return r
GD=wr([(0,'#f3dcc0'),(.07,'#e3dcd2'),(.18,'#b4cbe2'),(.42,'#6f9fd3'),(1,'#2f66b0')]);DU=wr([(0,'#f0a070'),(.05,'#d08a80'),(.14,'#7a6c9c'),(.34,'#33457e'),(1,'#121b42')])
mxw=N_('MixRGB');LK(GD.outputs[0],mxw.inputs[1]);LK(DU.outputs[0],mxw.inputs[2])
wn=N_('TexNoise');wm=N_('Mapping');wm.inputs['Scale'].default_value=(1.5,1.5,6.5);wm.inputs['Location'].default_value=(.35,.2,0);LK(tcw.outputs['Generated'],wm.inputs[0]);LK(wm.outputs[0],wn.inputs['Vector']);wn.inputs['Detail'].default_value=11;wn.inputs['Roughness'].default_value=.6;wn.inputs['Distortion'].default_value=.35
cr=N_('ValToRGB');cr.color_ramp.elements[0].position=.56;cr.color_ramp.elements[1].position=.82;cr.color_ramp.elements[1].color=(.8,.8,.8,1);LK(wn.outputs[0],cr.inputs[0]);cm=N_('MixRGB');cc=N_('MixRGB');cc.inputs[1].default_value=(1,.95,.88,1);cc.inputs[2].default_value=(.85,.42,.36,1);LK(cr.outputs[0],cm.inputs[0]);LK(mxw.outputs[0],cm.inputs[1]);LK(cc.outputs[0],cm.inputs[2]);LK(cm.outputs[0],bg.inputs[0])
def room(x,y,z,e,sx,sy,c='#ffbe7c',g='P2'):
    l=bpy.data.lights.new('r','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.color=lin(c)[:3];o=bpy.data.objects.new('r',l);C.objects.link(o);o.location=(x,y,z);o.parent=grp(g);o.visible_camera=False;LMP.append((l,e))
room(-.8,3.2,2.85,230,2.6,3);room(-1,5.9,2.85,120,3,1.2);room(2.5,3.2,2.85,90,1,3);room(-2,9.5,2.85,120,2,2);room(2.2,9.5,2.85,90,2,2)
for a in((-.8,2.6,6.9,260,2.4,2.6),(-1.3,7,6.6,110,2,1.6),(2.5,7,6.4,90,1,4),(-1.3,10,6.4,90,2,2)):room(*a,g='I2')
KL=[]
def karea(loc,tgt,e,sx,sy,c):
    l=bpy.data.lights.new('ka','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.color=lin(c)[:3];o=bpy.data.objects.new('ka',l);C.objects.link(o);o.location=loc;o.rotation_mode='QUATERNION';o.rotation_quaternion=(V(tgt)-V(loc)).to_track_quat('-Z','Y');o.visible_camera=False;KL.append((l,e))
karea((-.2,-1.9,2.1),(1.3,-.2,1.4),9,.7,.9,'#ffd6a6');karea((3.2,-1.6,1.2),(1.4,-.2,1.4),5,.4,1.2,'#9db8ff')
# ---------- камера
cam=bpy.data.cameras.new('c');cam.clip_end=9000;cam.clip_start=.03;co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co;cam.sensor_fit='VERTICAL';cam.sensor_height=36;cam.dof.use_dof=True;co.rotation_mode='QUATERNION'
ST=[0,85,133,181,233];LEN=[85,48,48,52,52];NF=285
PZ=[(V((-4.6,-10.5,.35)),V((-.2,3,2.9)),27,5.6),
(V((-9.4,-19.6,1.7)),V((.7,3,6.1)),34,8),
(V((-15.0,-25.5,19.5)),V((.5,5.0,3.4)),36,8),
(V((-10.4,-8.6,3.7)),V((-3.1,.5,-.75)),31,8),
(V((-6.4,-20.5,1.9)),V((.95,3,4.1)),34,5.6),
(V((1.02,-1.76,1.50)),V((1.41,-.25,1.38)),41,3.5)]
def go(a,b,s):
    ta,tb=a[1],b[1];va,vb=a[0]-ta,b[0]-tb;t=ta.lerp(tb,s);q=va.normalized().rotation_difference(vb.normalized());d=Qn().slerp(q,s)@va.normalized();L=math.exp(mix(math.log(va.length),math.log(vb.length),s));p=t+d*L;p.z=max(p.z,.3);return p,t,math.exp(mix(math.log(a[2]),math.log(b[2]),s)),mix(a[3],b[3],s)
def camn(n):
    k=max(j for j in range(5) if ST[j]<=max(n,0));return go(PZ[k],PZ[k+1],E((n-ST[k]+1)/LEN[k]))
def land(n,f,a=.02):return -a*math.exp(-(n-f)*.45)*math.cos((n-f)*1.9) if n>f else 0
def setcam(n):
    p,t,fl,fs=camn(n);sh=land(n,38,.03)+land(n,68,.02)+land(n,147,.05)
    co.location=p+V((0,0,sh));co.rotation_quaternion=(t-p).to_track_quat('-Z','Y');cam.lens=fl;cam.dof.focus_distance=(t-p).length if n<233 else (V((1.3,-.25,1.4))-p).length;cam.dof.aperture_fstop=fs
def PEELT(n):return ss(137,166,n)*(1-ss(184,206,n)) if n<206 else 0
def dr(n,f0,d,off):   # прилёт группы
    t=cl((n-f0)/d);k=1-t*t if off[2]>5 else (1-t)**2.4
    return V(off)*k
def groups(n):
    x=E((n-86)/34) if n<131 else 1-cl((n-131)/16)**2
    if n<85:x=0
    if n>147:x=0
    up2=V((0,0,4.3*x));upr=V((0,0,9.6*x));bo=(abs(math.sin((n-147)*.55))*.10*math.exp(-(n-147)*.3)) if 147<n<165 else 0
    g={'G0':V(),'G1':V(),'I1':V(),'GD':V(),'G2':up2+V((0,0,bo*.5)),'I2':up2+V((0,0,bo*.5)),'P2':up2+dr(n,30,8,(0,0,9)),'W2':up2+V((0,0,bo*.5))+dr(n,54,10,(0,-4.5,1.5)),'W1':dr(n,45,10,(0,-4.5,.6)),'WB':dr(n,40,9,(0,0,8)),'GR':upr+V((0,0,bo)),'GT':upr+V((0,0,bo))+dr(n,61,7,(0,0,1.5)),}
    p=ss(133,156,n)*(1-ss(190,214,n)) if n<215 else 0
    g['PL']=V((-9*p*p-1.0*p,-6*p*p,2.2*math.sin(min(1,p*1.6)*math.pi/2)*p+2*p*p));return g
HID=[('P2',30),('W2',54),('W1',45),('WB',40),('GT',61),('I1',44),('I2',57),('PL',0)]
def kids(o):
    r=[o]
    for c_ in o.children:r+=kids(c_)
    return r
KID={k:kids(grp(k)) for k,_ in HID}
def pose(n):   # всё, что едет, на момент n
    for k,v in groups(n).items():grp(k).location=v
    for x in SW:pass
    setcam(n);u=max(0,n-236)/30
    a=.62*math.exp(-u*1.5)*math.cos(u*7.6);tw=.9*math.exp(-u*1.2)*math.sin(u*5+.6);kr=1.35*ss(236,250,n)
    K0.rotation_euler=(0,-kr*.0,0);hd=V((LX,-.062-.0355*KS_,LZ-.006));SWG.location=hd;SWG.rotation_euler=(a*.35,a,tw*.5);TG.rotation_euler=(a*.2,math.radians(-6)+a*.5,tw*.4)
ANIM=[co,SWG,TG]+[grp(k) for k in groups(0)]
def night(n):return ss(183,214,n)
def setup(n):
    f0=1000
    for o in ANIM:o.animation_data_clear()
    for d in(-1,0,1):
        pose(n+d)
        for o in ANIM:
            o.keyframe_insert('location',frame=f0+d)
            o.keyframe_insert('rotation_quaternion' if o is co else 'rotation_euler',frame=f0+d)
    for o in ANIM:
        for fc in fcs(o):
            for kp in fc.keyframe_points:kp.interpolation='LINEAR'
    pose(n)
    for s in SW:s.set(n)
    for k,f in HID:
        h=n<f
        if k=='PL':h=156<=n<=190
        if k=='PL':
            pp_=ss(133,156,n)*(1-ss(190,214,n)) if n<215 else 0
            for o in KID[k]:o.visible_shadow=pp_<.08
        for o in KID[k]:
            if not o.name.startswith('cut'):o.hide_render=h
    q=night(n);d=1-q;sun.energy=5.2*d**1.6;sun.color=(1,mix(.80,.55,q),mix(.56,.30,q));bg.inputs[1].default_value=mix(.95,.42,q);mxw.inputs[0].default_value=q;cc.inputs[0].default_value=q
    on=ss(196,212,n)
    for l,e in LMP:l.energy=e*on+.0001
    for i,e in EM:i.default_value=e*on
    for l,e in KL:l.energy=2.6*e*ss(228,255,n)+.0001
    for i,e in enumerate(HZ):e.inputs[0].default_value=[mix(a,b,q) for a,b in zip(lin('#c3cfdc'),lin('#6f6490'))];e.inputs[1].default_value=mix(1.0,.42,q)
    S.view_settings.exposure=mix(.15,1.6,q)-.85*ss(236,262,n)
    S.frame_set(f0);bpy.context.view_layer.update()
def fcs(o):
    a=o.animation_data.action
    try:return list(a.fcurves)
    except AttributeError:return [f for l in a.layers for s in l.strips for b in s.channelbags for f in b.fcurves]
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.max_bounces=6;cy.diffuse_bounces=2;cy.glossy_bounces=3;cy.transmission_bounces=4;cy.transparent_max_bounces=10;cy.caustics_reflective=cy.caustics_refractive=False;cy.sample_clamp_indirect=4;cy.blur_glossy=.6
S.render.use_motion_blur=True;S.render.motion_blur_shutter=.5;S.render.use_persistent_data=True;S.view_settings.view_transform='AgX'
try:S.view_settings.look='AgX - Medium High Contrast'
except Exception as e:print(e)
S.render.image_settings.file_format='PNG'

MM=[72,34,36,40,42];SS=[0,72,106,142,182];NN=224
def orig(i):k=max(j for j in range(5) if SS[j]<=i);return ST[k]+(i-SS[k]+1)/MM[k]*LEN[k]-1 if k or i else 0
S.render.motion_blur_shutter=.6;cy.adaptive_threshold=.08
if __name__=='__main__' and len(A_)>4:
    from bpy_extras.object_utils import world_to_camera_view as w2
    w,h=map(int,A_[1].split('x'));cy.samples=int(A_[2]);out=A_[4];S.render.resolution_x=w;S.render.resolution_y=h;os.makedirs(out,exist_ok=True)
    if A_[3]=='tag':
        T={}
        for i in range(182,NN):
            setup(orig(i));T[i]=[[round(q[0],5),round(1-q[1],5)] for q in(w2(S,co,V(p)) for p in((PLX-PLW/2,-BF-.017,PLZ+PLH/2),(PLX+PLW/2,-BF-.017,PLZ+PLH/2),(PLX+PLW/2,-BF-.017,PLZ-PLH/2),(PLX-PLW/2,-BF-.017,PLZ-PLH/2)))]
        json.dump(T,open('/home/claude/dom/kino/tag.json','w'));print('F tag',T[NN-1]);sys.exit()
    if A_[3]=='shadow':
        g_=lambda n:ss(133,156,n)*(1-ss(190,214,n)) if n<215 else 0
        L=[i for i in range(106,175) if g_(orig(i))>=.08 and not 156<=orig(i)<=190];print('F list',L,flush=True)
    else:
        L=[*range(0,NN,2),*range(1,NN,2)] if A_[3]=='all' else [int(x) for x in A_[3].split(',')]
    for i in L:
        p=f'{out}/{i:03d}.png'
        if os.path.exists(p) and 'new' not in A_:continue
        t=time.time();setup(orig(i));S.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',i,round(time.time()-t,1),flush=True)
