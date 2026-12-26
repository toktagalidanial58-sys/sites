import sys,os;sys.path.insert(0,'/tmp/fb');from arena import *
def net(w,h,s,p):
    bpy.data.objects['Icosphere'].location=(.16,21.58,.109);cam((.50,22.95,.50),(-.05,20.6,.40),44,0,0,2.4,(.16,21.7,.2));render(p,w,h,s,.35)
def side(w,h,s,p):
    b=bpy.data.objects.get('Icosphere');b.location=(10.1,-4.0,.109);cam((12.3,-6.4,1.55),(-3,13.5,1.0),44,0,0,3.2,(10.1,-4,.2));render(p,w,h,s,.4)
def top(w,h,s,p):
    for o in bpy.data.objects:
        if o.name.split('.')[0] in('mem','ch','dg','pu','hl','le'):o.visible_camera=False
    cam((0,0,60),(0,.001,0),40,0,0);c=bpy.context.scene.camera;c.rotation_euler=(0,0,0);c.data.type='ORTHO';c.data.ortho_scale=46;b=bpy.data.objects['Icosphere'];b.location=(0,0,.109);render(p,w,h,s,.45);c.data.type='PERSP'
def lathe(name,prof,mat,loc,n=64):
    V=[];F=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*i/n;V+=[(r*math.cos(a)+loc[0],r*math.sin(a)+loc[1],z+loc[2]) for r,z in prof]
    for i in range(n):
        for j in range(k-1):F.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    return mesh(name,V,F,mat,True)
def wood():
    m=pbr('oak',(.4,.24,.12),.45);t=m.node_tree;b=t.nodes['Principled BSDF'];N=t.nodes.new;g=N('ShaderNodeTexCoord');mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.2,14,14);n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3.2;n.inputs['Detail'].default_value=9;n.inputs['Distortion'].default_value=.7;r=N('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.3;e[0].color=(.20,.105,.048,1);e[1].position=.72;e[1].color=(.50,.315,.165,1)
    L=t.links.new;L(g.outputs['Object'],mp.inputs[0]);L(mp.outputs[0],n.inputs[0]);L(n.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs[0]);q=N('ShaderNodeBump');q.inputs['Strength'].default_value=.18;q.inputs['Distance'].default_value=.002;L(n.outputs[0],q.inputs['Height']);L(q.outputs[0],b.inputs['Normal']);return m
def locker(w,h,s,p):
    reset();rg=np.random.default_rng(4);W=bpy.context.scene.world;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[1].default_value=0
    ok=wood();blk=pbr('blk',(.012,.015,.014),.38,.6);gr=pbr('gr',(.42,.42,.40),.9)
    tm=[]
    for i in range(5):
        c=np.array((.018,.060,.042))*rg.uniform(.72,1.35);m=pbr('t%d'%i,tuple(c),.16,0,.5,Coat_Weight=.6,Coat_Roughness=.07);noise_bump(m,9,.10,.006,2);tm.append(m)
    # плитка кабанчик вертикальная
    for i in range(-22,23):
        for j in range(12):box('t',(i*.0775+(0),0+rg.normal(0,.0006),.12+j*.2325+(i%2)*.116),(.073,.012,.228),tm[rg.integers(5)],.003)
    box('w',(0,.02,1.4),(6,.03,3.4),gr);fl=pbr('fl',(.17,.17,.165),.5);noise_bump(fl,40,.2,.002);box('f',(0,-1.5,-.05),(8,4,.1),fl)
    for k in range(3):box('b',(0,-.17-.125*k,.455),(3.6,.115,.036),ok,.006)
    for x in(-1.05,1.05):box('l',(x,-.295,.215),(.05,.36,.43),blk,.004)
    box('r',(0,-.022,1.62),(3.6,.024,.11),ok,.005)
    for x in np.arange(-1.5,1.6,.3):tubes('h',[[(x,-.035,1.62),(x,-.085,1.615),(x,-.105,1.63),(x,-.108,1.66)]],.0065,blk,5)
    o=ball((-.40,-.30,.473+.109),(.2,.6,.9))
    # манишки стопкой
    for k in range(5):
        c=(.62,.15,.035) if k%2==0 else (.70,.70,.66);m=pbr('c%d'%k,c,.95,0,.2,Sheen_Weight=.4);noise_bump(m,320,.6,.0012,2);b=box('bib',(.17+rg.normal(0,.004),-.29+rg.normal(0,.004),.489+k*.031),(.30,.235,.030),m);b.rotation_euler=(0,0,0)
        b.data.transform(__import__('mathutils').Matrix.Identity(4));bv=b.modifiers.new('b','BEVEL');bv.width=.0135;bv.segments=5;sb=b.modifiers.new('s','SUBSURF');sb.levels=sb.render_levels=3;sb.subdivision_type='SIMPLE';tx=bpy.data.textures.new('n%d'%k,'CLOUDS');tx.noise_scale=.09;d=b.modifiers.new('d','DISPLACE');d.texture=tx;d.strength=.011;b.data.polygons.foreach_set('use_smooth',[True]*6)
    st=pbr('st',(.62,.63,.62),.28,1);lathe('bt',[(0,0),(.034,0),(.036,.003),(.036,.165),(.033,.182),(.022,.198),(.021,.206),(0,.206)],st,(.46,-.27,.473));lathe('bc',[(0,.2),(.0235,.2),(.0245,.203),(.0245,.232),(.022,.236),(0,.236)],blk,(.46,-.27,.473))
    def al(loc,at,sz,e,c):
        l=bpy.data.lights.new('a','AREA');l.size=sz;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();link(o)
    al((-1.5,-1.5,2.5),(0,-.2,.7),.55,62,(1,.86,.68));al((2.4,-2.2,1.6),(0,-.1,.8),1.4,15,(.62,.76,1));al((0,-.35,2.75),(0,-.1,.9),.25,12,(1,.86,.70))
    cam((.10,-2.55,1.04),(-.02,0,.93 if h>w else .84),36 if h>w else 27,0,0,3.2,(-.3,-.34,.6));render(p,w,h,s,.25)
if __name__=='__main__':
    T=sys.argv[-1]=='test'
    if T:
        build();net(300,400,14,'s_net.png'.join(['/tmp/fb/','']));side(400,300,14,'/tmp/fb/s_side.png');top(230,460,10,'/tmp/fb/s_top.png');locker(300,400,24,'/tmp/fb/s_lock.png')
    else:
        build();net(1080,1350,48,'/tmp/fb/S_net.png');side(1680,1050,46,'/tmp/fb/S_side.png');top(760,1520,28,'/tmp/fb/S_top.png');locker(1080,1350,110,'/tmp/fb/S_lock.png')
