import sys;sys.argv=['x'];exec(open('/home/claude/dom/kino/film.py').read())
cy.samples=9;S.render.use_motion_blur=False;O='/home/claude/dom/kino/st/';os.makedirs(O,exist_ok=True)
def shot(n,f,p,t,l,w,h,ex=None,pre=None,ortho=0):
    if os.path.exists(O+n+'.png'):return
    setup(f);co.animation_data_clear()
    if pre:pre()
    p=V(p);t=V(t);co.location=p;co.rotation_quaternion=(t-p).to_track_quat('-Z','Y' if abs((t-p).normalized().z)<.99 else 'Y');cam.sensor_fit='AUTO';cam.type='ORTHO' if ortho else 'PERSP';cam.ortho_scale=ortho or 10;cam.lens=l;cam.dof.use_dof=False
    S.render.resolution_x=w;S.render.resolution_y=h
    if ex is not None:S.view_settings.exposure=ex
    S.render.filepath=O+n+'.png';q=time.time();bpy.ops.render.render(write_still=True);print('F',n,round(time.time()-q),flush=True)
def bk(cs,mo=None):
    e=[x for x in BRICK.t.nodes if x.type=='VALTORGB'][0].color_ramp.elements
    for q,c in zip(e,cs):q.color=lin(c)
cl_=['#b9a489','#d3c2a8','#c4b299','#ddd0ba','#a89076']
F=((-9.6,-15.5,1.9),(1.9,3,3.55),30)
shot('f0',84,*F,960,600)
bk(['#3f4143','#55585a','#4a4d4f','#626567','#34373a']);shot('f1',84,*F,960,600)
bk(['#8a4a33','#a75c3f','#9a5239','#b46c4b','#7a3f2c']);shot('f2',84,*F,960,600)
bk(cl_)

shot('place',213,(-15,-17,6.5),(2.2,4,3.0),30,1400,1000,2.3)
def hid(ks):
    for k in ks:
        for o in kids(grp(k)):o.hide_render=True
def top():
    v=V((-.38,-.42,.95)).normalized();so.rotation_quaternion=v.to_track_quat('Z','Y');sun.angle=.12;sun.energy=4
    for o in bpy.data.objects:
        if o.name.startswith(('aspen','gr','gt','te.','te')) and o.type=='MESH' and not o.name.startswith('ter'):o.hide_render=True
def a():top();hid(['G2','I2','P2','W2','GR','GT'])
def b():top();hid(['GR','GT'])
shot('p2',84,(1.9,-2.1,34),(1.9,6.0,4),50,900,900,.75,b,17.5)
shot('p1',84,(1.9,-2.1,30),(1.9,5.6,0),50,900,900,.75,a,17.5)
