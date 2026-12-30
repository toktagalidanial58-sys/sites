# вид из окна по этажам + план квартиры по комнатам
import sys;A_=sys.argv[:];sys.argv=['x']
from film import *
mode,W_,H_,smp,out=A_[1],*[int(x) for x in A_[2].split('x')],int(A_[3]),A_[4];which=[int(x) for x in A_[5].split(',')]
import os,time;os.makedirs(out,exist_ok=True)
S.frame_set(121)
for o in(co,cam,W.node_tree,sun,so_):o.animation_data_clear()
cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;S.render.use_motion_blur=False;S.render.resolution_x=W_;S.render.resolution_y=H_;cy.samples=smp
names=lambda *p:[o for o in bpy.data.objects if o.name.split('.')[0] in p]
if mode=='view':
    ext=names('cb','mt','gr');base={o:o.location.z for o in ext}
    SN=plain('snow2','#d9dde6',Roughness=.9);BARK=plain('bark','#3a3029',Roughness=1);ROAD=plain('road','#2b2c31',Roughness=.55)
    yard=bpy.data.objects.new('yard',None);C.objects.link(yard)
    # двор: снег, дорога, деревья, фонари, машины
    def disp(u,v):x=(u-.5)*240;y=6+v*150;return(x,y,-62.3+.25*noise.noise(V((x*.2,y*.2,1)))+.08*noise.noise(V((x,y,2)))-(.35 if 46<y<58 else 0))
    q=grid('sn',240,150,disp,SN);q.parent=yard
    q=box('rd',240,11,.1,ROAD,(0,52,-62.42));q.parent=yard
    def tree(sd):
        r=random.Random(sd);vs=[];es=[];rad=[]
        def br(p,d,l,w,k):
            i=len(vs);vs.append(p);rad.append(w)
            for s in range(3):
                p=p+d*l/3;d=(d+V((r.uniform(-.16,.16),r.uniform(-.16,.16),.05))).normalized();vs.append(p);rad.append(w*(1-.13*(s+1)));es.append((len(vs)-2,len(vs)-1))
            if k:
                for _ in range(3 if k>1 else 4):
                    a=r.uniform(0,6.28);t=r.uniform(.45,.85);d2=(d*(1-t*.55)+V((math.cos(a),math.sin(a),.25))*t).normalized();j=len(vs);br(p,d2,l*r.uniform(.6,.78),w*.55,k-1);es.append((j-0,j)) if 0 else None
        br(V((0,0,0)),V((0,0,1)),3.4,.13,4)
        cu=bpy.data.curves.new('tr','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=1
        i=0
        while i<len(vs):
            sp=cu.splines.new('POLY');sp.points.add(3)
            for k in range(4):sp.points[k].co=(*vs[i+k],1);sp.points[k].radius=rad[i+k]
            i+=4
        cu.materials.append(BARK);return cu
    TR=[tree(i) for i in range(4)]
    for i in range(80):
        x=random.uniform(-60,60);y=random.choice((random.uniform(16,42),random.uniform(62,90)))
        o=bpy.data.objects.new('tre',random.choice(TR));C.objects.link(o);o.location=(x,y,-62.4);o.scale=[random.uniform(.8,1.25)]*3;o.rotation_euler.z=random.uniform(0,6);o.parent=yard
    BL=Mat('bulb',Base_Color=(0,0,0,1),Emission_Color=lin('#ffb56a'),Emission_Strength=60).m
    for i in range(12):
        x=-66+i*12
        for q in(cyl('lp',.06,7,BLK,(x,45,-59),0,12),box('lh',.5,.22,.08,BL,(x,45.5,-55.5))):q.parent=yard
        l=bpy.data.lights.new('sl','POINT');l.energy=900;l.color=lin('#ffb873')[:3];l.shadow_soft_size=.2;q=bpy.data.objects.new('sl',l);C.objects.link(q);q.location=(x,45.6,-55.8);q.parent=yard
    HL=Mat('hl',Base_Color=(0,0,0,1),Emission_Color=(1,.93,.8,1),Emission_Strength=40).m;TLt=Mat('tll',Base_Color=(0,0,0,1),Emission_Color=(1,.04,.02,1),Emission_Strength=14).m
    for i in range(16):
        x=random.uniform(-70,70);s=random.choice((-1,1));y=52+s*2.6;c=plain('car',random.choice(('#20242c','#c9ccd1','#7b1f1a','#31405a')),Metallic=.6,Roughness=.3,Coat_Weight=1)
        P=[box('cr',4.4,1.8,.72,c,(x,y,-61.75),.2,4),box('cr',2.3,1.6,.6,BLK,(x-.2*s,y,-61.15),.22,4)]+[box('cl',.06,.35,.14,HL,(x+2.2*s,y+k*.62,-61.65)) for k in(-1,1)]+[box('ct',.06,.35,.14,TLt,(x-2.2*s,y+k*.62,-61.6)) for k in(-1,1)]
        for q in P:q.parent=yard
    for w in WN:w.default_value=.5
    for o in names('GlamVelvetSofa_root','table','paper','pen','ring','k1','k2','k3','tag','fr'):o.location.z-=50;o.animation_data_clear()
    # вплотную к окну: стойка рамы, штора, растение и кружка на подоконнике
    bpy.data.objects['DiffuseTransmissionPlant_root'].animation_data_clear();pr=bpy.data.objects['DiffuseTransmissionPlant_root'];pr.location=(-.62,2.72,.66);pr.scale=[.62]*3;pr.rotation_euler=(0,0,2)
    box('ledge',5.3,.42,.05,WAL,(0,2.78,.635),.008);cp=cyl('cup',.042,.09,WHT,(.30,2.70,.705),.006,64);cyl('cf',.037,.004,WAL,(.30,2.70,.748),0,48)
    co.location=(-.12,1.02,1.12);tg=V((.02,3.,1.05));co.rotation_quaternion=(tg-co.location).to_track_quat('-Z','Y');cam.lens=33;cam.dof.focus_distance=1.72;cam.dof.aperture_fstop=1.5;cam.dof.aperture_blades=7
    S.view_settings.exposure=1.3
    for m in CM:
        for x in m.t.nodes:
            if x.type=='VALTORGB':
                e=x.color_ramp.elements
                if len(e)==4 and abs(e[1].position-.72)<.01:
                    e[0].position=.62;e[1].position=.64;e[1].color=(.35,.13,.035,1);e[2].position=.86;e[2].color=(1.,.5,.2,1);e[3].position=1;e[3].color=(1,.82,.6,1)
    kl=bpy.data.lights.new('kl','AREA');kl.size=.5;kl.energy=9;kl.color=lin('#ffc58c')[:3];q=bpy.data.objects.new('kl',kl);C.objects.link(q);q.location=(-1.5,1.3,1.9);q.rotation_mode='QUATERNION';q.rotation_quaternion=(V((-.4,2.7,.8))-q.location).to_track_quat('-Z','Y')
    for k in which:                    # k: 0..45, три кадра на этаж
        fl=1+k/3;h=fl*3.0-1.2
        for o in ext:o.location.z=base[o]+62.5-h
        yard.location.z=62.5-h
        t=time.time();S.render.filepath=f'{out}/{k:02d}.png'
        if not os.path.exists(S.render.filepath):bpy.ops.render.render(write_still=True);print('V',k,round(time.time()-t,1),flush=True)
