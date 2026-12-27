# Отдельные предметы с прозрачным фоном: рулетка, уровень, фургон, колесо
import sys; sys.path.insert(0,'/home/claude/inst/m3d'); from bl import *
w=sys.argv[1]; s=reset(); mats(accent='#1636b4')
def lights(C,h,d=(0,-1,0)):
    K=h*h; world('#c3ced8',.45); V=lambda x,y,z:(C[0]+x*h,C[1]-y*h,C[2]+z*h)
    area(V(-2.4,2.6,2.8),C,h*1.0,52*K,(1,.96,.9)); area(V(2.8,1.4,1.0),C,h*.8,14*K,(.86,.92,1),sy=h*2.4); area(V(0,4,.4),C,h*3,8*K)
def ortho(C,wd,W,H,name,spp=80,exp=.55,yaw=0,el=0):
    a,e=math.radians(yaw),math.radians(el); d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e))); cam(tuple(Vector(C)+d*wd*3),C,ortho=wd if W>=H else wd); render(f'/home/claude/inst/m3d/cat/{name}.png',W,H,spp,transparent=True,exp=exp)
if w=='tape':
    load('tape',scale=1.,q=1.); C=Vector((4,0,2)); e=math.radians(42); d=Vector((0,-math.cos(e),math.sin(e))); world('#c3ced8',.42); area((-110,-60,170),C,46,60*48*48,(1,.96,.9)); area((130,-40,90),C,40,18*48*48,(.86,.92,1)); area((0,120,120),C,90,16*48*48)
    bpy.ops.mesh.primitive_plane_add(size=600,location=(0,0,-34.2)); p=bpy.context.object; p.is_shadow_catcher=True
    cam(tuple(C+d*400),tuple(C),ortho=100); render('/home/claude/inst/m3d/cat/tape.png',1000,900,96,transparent=True,exp=.55)
if w=='level': load('level',scale=1.,q=1.,skip=('bub',)); C=(0,0,0); lights(C,120); ortho(C,632,1896,216,'level',yaw=0,el=0)
if w=='van':
    load('van',scale=1.,q=1.); C=(4,0,124); lights(C,170)
    bpy.ops.mesh.primitive_plane_add(size=1600,location=(0,0,0)); p=bpy.context.object; p.is_shadow_catcher=True
    ortho(C,600,1800,810,'van',yaw=0,el=2.5)
if w=='vanw': load('vanw',scale=1.,q=1.); C=(0,0,0); lights(C,60); ortho(C,74,300,300,'vanw')
