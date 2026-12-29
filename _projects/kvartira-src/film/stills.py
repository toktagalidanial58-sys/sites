import sys;import film as F;from film import *
sc=F.S;cy=sc.cycles;k=int(sys.argv[1]);cy.samples=int(sys.argv[2]);sc.render.use_motion_blur=False
def shot(n,f,p,t,l,w,h,ex,fs=2.8,fd=None):
    sc.frame_set(f);co.animation_data_clear();cam.animation_data_clear();p=V(p);t=V(t);co.location=p;co.rotation_quaternion=(t-p).to_track_quat('-Z','Y');cam.sensor_fit='AUTO';cam.lens=l;cam.dof.focus_distance=fd or (t-p).length;cam.dof.aperture_fstop=fs
    sc.render.resolution_x=w*k//100;sc.render.resolution_y=h*k//100;sc.view_settings.exposure=ex;sc.render.filepath=f'/home/claude/kino/st/{n}.png';bpy.ops.render.render(write_still=True)
shot('office',121,(-1.15,-1.5,1.25),(1.55,.95,.78),30,1200,900,1.25)
fb=[o for o in bpy.data.objects if o.name.startswith('SheenChair_fabric')][0]
for i,(m,p) in enumerate((('fabric Mystere Mango Velvet',(.1,-.75,1.0)),('fabric Mystere Peacock Velvet',(.35,-1.05,.95)),('GlamVelvetSofa_fabric_gray',(-.1,-.35,1.05)))):
    for s in fb.material_slots:s.material=bpy.data.materials[m]
    shot(f'a{i}',70,p,(1.66,.45,.46),42,600,600,1.0,2.2)
