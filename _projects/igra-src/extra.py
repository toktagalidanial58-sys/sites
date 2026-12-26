import sys,re
src=open('room.py').read()
# reuse materials and helpers only, not the hall
head=src[:src.index('# ---------- the hall ----------')]
cam_=src[src.index('# ---------- camera & render ----------'):src.index("def depth(out,kw)")]
exec(head); exec(cam_)
import json
which=sys.argv[1]
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; bg=W.node_tree.nodes['Background']
def area(p,look,size,e,c=(1,1,1),sy=None):
    a=bpy.data.lights.new('a','AREA'); a.size=size; a.energy=e; a.color=c
    if sy: a.shape='RECTANGLE'; a.size_y=sy
    o=link(bpy.data.objects.new('a',a)); o.location=p; o.rotation_euler=(Vector(p)-Vector(look)).to_track_quat('Z','Y').to_euler(); return o
def sunl(d,e,ang,c): s=bpy.data.lights.new('s','SUN'); s.energy=e; s.angle=ang; s.color=c; o=link(bpy.data.objects.new('s',s)); o.rotation_euler=(-Vector(d)).to_track_quat('Z','Y').to_euler()
rs=random.Random(5)
if which=='table':
    bg.inputs[0].default_value=(.8,.88,1,1); bg.inputs[1].default_value=.55
    TOP=wood('top','#b98f60','#80593a',.4,(.55,.55,.55),1,.12)
    for i in range(16): box(-1.7+i*.215,-1.7+(i+1)*.215-.0015,-1.8,1.8,-.03,0,TOP,.0015)
    sunl((1,.35,-1.05),4.4,.075,(1,.9,.77)); area((-2.6,.4,1.8),(0,0,0),1.6,45,(1,.97,.92))
    # window bars cast soft shadows over the wood
    for x in(-2.5,-1.72): setattr(box(x-.03,x+.03,-7,7,1.6,1.64,WHITE,0),'visible_camera',False)
    for y in(-1.3,-.35,.6,1.5): setattr(box(-7,5,y-.03,y+.03,1.6,1.64,WHITE,0),'visible_camera',False)
    bcol={n:mat('b'+n,srgb(c),.36,Coat_Weight=.12) for n,c in(('w','#f1ede4'),('b','#8fa6b2'),('g','#2f4a40'),('s','#d9b48c'))}
    for x,y,k in((-.93,1.18,'w'),(-.79,1.3,'g'),(-1.0,1.42,'b'),(.98,-1.1,'w'),(1.06,-1.32,'s'),(.86,-1.36,'b'),(1.02,.92,'g')): sphere((x,y,.062),.062,bcol[k])
    # a eucalyptus-like twig and a linen ribbon
    LEAF=mat('leaf',srgb('#62755c'),.55)
    P=[(1.35,1.5,.02),(1.08,1.3,.03),(.86,1.22,.025),(.62,1.24,.012)]; tube(P,.0045,OAK)
    for i in range(26):
        u=i/26; a=P[int(u*3)]; b=P[min(3,int(u*3)+1)]; f=u*3%1; q=[a[j]+(b[j]-a[j])*f for j in range(3)]; o=sphere((q[0]+rs.uniform(-.05,.05),q[1]+(.055 if i%2 else -.055),.03+rs.random()*.02),.052,LEAF,(1,.62,.07),20); o.rotation_euler=(rs.uniform(-.3,.3),rs.uniform(-.3,.3),rs.random()*6)
    shoot("/home/claude/r/table.png",(0,-.001,4.6),(0,0,0),50,*( (300,390,14) if len(sys.argv)>2 else (1000,1300,56)),exp=.35)
if which=='model':
    bg.inputs[0].default_value=(.86,.92,1,1); bg.inputs[1].default_value=.62
    CARD=mat('card',srgb('#f0ede6'),.82); CARD2=mat('card2',srgb('#e2ddd2'),.85); PLY=wood('ply','#e6d0ab','#cfb185',.5,(.05,.05,.05),0,.05); GREENC=mat('gc',srgb('#8fa08f'),.85); CLAYC=mat('cc',srgb('#b0603f'),.6); ROAD=mat('road',srgb('#cdc7ba'),.9)
    box(-9.6,9.6,-8,8,-.5,-.02,PLY,.05); box(-9.3,9.3,-7.7,7.7,-.03,0,ROAD,0)
    def pad(x0,x1,y0,y1): panel(rrect(x0,x1,y0,y1,.28),[], 'xy',.05,.1,CARD2,bevel=.012)
    blocks=[(-9.1,-5.5,2.9,7.5),(-4.1,1.2,2.9,7.5),(2.6,9.1,2.9,7.5),(-9.1,-5.5,-2.1,1.5),(2.6,9.1,-2.1,1.5),(-9.1,-5.5,-7.5,-3.5),(-4.1,1.2,-7.5,-3.5),(2.6,9.1,-7.5,-3.5),(-4.1,1.2,-2.1,1.5)]
    for b in blocks: pad(*b)
    def bld(x0,x1,y0,y1,h,m=CARD,fl=True):
        box(x0,x1,y0,y1,.1,.1+h,m,.018)
        if fl:
            z=.55
            while z<h-.12: 
                for t in(0,1): pass
                box(x0-.012,x1+.012,y0-.012,y1+.012,z,z+.03,CARD2,0); z+=.42
        box(x0+.12,x1-.12,y0+.12,y1-.12,.1+h,.14+h,CARD2,.01)
    def fill(x0,x1,y0,y1,seed,hm):
        r=random.Random(seed); x=x0+.3
        while x<x1-.8:
            w_=min(r.uniform(.9,1.6),x1-.3-x); y=y0+.3
            while y<y1-.8:
                d=min(r.uniform(.9,1.7),y1-.3-y)
                if w_>.6 and d>.6 and r.random()>.16: bld(x,x+w_,y,y+d,r.uniform(.5,1)*hm)
                y+=d+.32
            x+=w_+.32
    fill(-9.1,-5.5,2.9,7.5,1,2.6); fill(-4.1,1.2,2.9,7.5,2,3.0); fill(2.6,9.1,2.9,7.5,3,3.2); fill(-9.1,-5.5,-2.1,1.5,4,1.9); fill(2.6,9.1,-2.1,1.5,9,1.6); fill(-9.1,-5.5,-7.5,-3.5,6,1.3); fill(2.6,9.1,-7.5,-3.5,8,1.2)
    # our building, terracotta, with arches and a gable
    hx,hy=-1.45,.15; hw=1.55
    for y,s in((-.75,1),(1.05,1)): pass
    panel([(hx-hw,.1),(hx+hw,.1),(hx+hw,1.35),(hx,2.15),(hx-hw,1.35)],[arch(hx-.85,.1,.55,.85,14),arch(hx,.1,.7,1.0,14),arch(hx+.85,.1,.55,.85,14)],'xz',hy-.85,.09,CLAYC)
    panel([(hx-hw,.1),(hx+hw,.1),(hx+hw,1.35),(hx,2.15),(hx-hw,1.35)],[],'xz',hy+.95,.09,CLAYC); box(hx-hw-.045,hx-hw+.045,hy-.85,hy+.95,.1,1.35,CLAYC,.01); box(hx+hw-.045,hx+hw+.045,hy-.85,hy+.95,.1,1.35,CLAYC,.01)
    an=math.atan2(.8,hw); L_=math.hypot(.8,hw)+.14
    for s in(-1,1): o=box(-L_/2,L_/2,hy-1.0,hy+1.1,-.03,.03,CLAYC,.01); o.rotation_euler=(0,s*an,0); o.location=(hx+s*hw/2*1.02,hy+.05,1.79)
    pt=bpy.data.lights.new('pt','POINT'); pt.energy=26; pt.color=(1,.72,.42); pt.shadow_soft_size=.15; o=link(bpy.data.objects.new('pt',pt)); o.location=(hx,hy+.2,.75)
    # park with sphere trees, parking lot, bus stop
    for i in range(34):
        x=rs.uniform(-3.8,.9); y=rs.uniform(-7.2,-3.8); r=rs.uniform(.16,.3); cyl((x,y,.1),(x,y,.35),.02,PLY,10); sphere((x,y,.35+r*.8),r,GREENC,seg=24)
    for x,y in((-3.7,-1.7),(-3.7,-.9),(-3.7,0),(-3.7,.9),(.75,-1.75)): cyl((x,y,.1),(x,y,.4),.02,PLY,10); sphere((x,y,.55),.23,GREENC,seg=24)
    for i in range(7): box(.42,1.1,-1.55+i*.42,-1.54+i*.42,.1,.106,WHITE,0)
    for i,m in((0,CARD),(2,GREENC),(3,CARD),(5,CARD2)): box(.5,1.02,-1.5+i*.42,-1.18+i*.42,.12,.3,m,.05); box(.62,.92,-1.47+i*.42,-1.21+i*.42,.28,.4,m,.04)
    box(-3.3,-2.4,-2.02,-1.72,.5,.54,CARD,.01); box(-3.3,-2.4,-1.76,-1.72,.1,.5,CARD2,.005); [cyl((x,-2.0,.1),(x,-2.0,.5),.015,CARD,10) for x in(-3.27,-2.43)]
    sunl((1,.62,-.95),4.2,.03,(1,.91,.8)); area((-9,-7,9),(0,0,0),7,520,(1,.98,.95))
    pos,look=(-1.35,-15.2,13.2),(-1.35,-.75,0)
    shoot("/home/claude/r/model.png",pos,look,53,*( (420,420,14) if len(sys.argv)>2 else (1200,1200,48)),exp=.0)
    from bpy_extras.object_utils import world_to_camera_view as wv
    bpy.context.view_layer.update()
    def pr(P): return [[round(q.x,4),round(1-q.y,4)] for q in(wv(S,co,Vector(p)) for p in P)]
    R=dict(car=[(9.3,-2.8,.03),(3.0,-2.8,.03),(1.9,-2.75,.03),(1.9,-1.2,.03),(1.9,-.55,.03),(1.3,-.5,.12),(.2,-1.35,.12),(-1.45,-1.45,.12),(-1.45,-.8,.12)],bus=[(-9.3,-2.8,.03),(-5,-2.8,.03),(-3.4,-2.8,.03),(-2.85,-2.45,.05),(-2.85,-1.62,.12),(-2.2,-1.45,.12),(-1.45,-1.4,.12),(-1.45,-.8,.12)],walk=[(-1.45,-7.6,.12),(-1.7,-6.2,.12),(-1.1,-5,.12),(-1.45,-3.7,.12),(-1.45,-2.6,.03),(-1.45,-1.6,.12),(-1.45,-.8,.12)],door=[(-1.45,-.8,.5)],park=[(.76,-.5,.35)],stop=[(-2.85,-1.85,.55)],green=[(-1.45,-5.2,.3)])
    json.dump({k:pr(v) for k,v in R.items()},open('/home/claude/r/route.json','w'))
print('DONE',which,flush=True)
