import sys,json;sys.path.insert(0,'/tmp/fb');from arena import *
from bpy_extras.object_utils import world_to_camera_view as wcv
RD=[-42,-30,-18,-6,6,18,30,42];RW=2.6;AC=(12.4,24.2)
def rpath():
    P=[(-18,-40),(-18,-18),(6,-18),(6,20.6),(8.05,20.6)];r=1.5;out=[np.array(P[0],float)]
    for i in range(1,len(P)-1):
        a,b,c=[np.array(p,float) for p in P[i-1:i+2]];u=(a-b)/np.linalg.norm(a-b);v=(c-b)/np.linalg.norm(c-b);rr=r if i<3 else 1.
        for t in np.linspace(0,1,14):out.append((1-t)**2*(b+u*rr)+2*t*(1-t)*b+t*t*(b+v*rr))
    out.append(np.array(P[-1],float));out=np.array(out);out[:,0]+=0
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(out,axis=0),axis=1))];n=600;s=np.linspace(0,L[-1],n);return np.c_[np.interp(s,L,out[:,0]),np.interp(s,L,out[:,1])]
RP=rpath()
def scene():
    s=reset();rg=np.random.default_rng(21);w=s.world;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.66,.74,.86,1);b.inputs[1].default_value=.62
    pl=[]
    for i,c in enumerate([(.74,.72,.67),(.68,.665,.62),(.79,.775,.73)]):
        m=pbr('pl%d'%i,c,.85,0,.2);t=m.node_tree;B=t.nodes['Principled BSDF'];N=t.nodes.new;g=N('ShaderNodeNewGeometry');sp=N('ShaderNodeSeparateXYZ');t.links.new(g.outputs['Position'],sp.inputs[0])
        def grid(o,per,lo):
            a=N('ShaderNodeMath');a.operation='FRACT';k=N('ShaderNodeMath');k.operation='MULTIPLY';k.inputs[1].default_value=1/per;t.links.new(o,k.inputs[0]);t.links.new(k.outputs[0],a.inputs[0]);c_=N('ShaderNodeMath');c_.operation='GREATER_THAN';c_.inputs[1].default_value=lo;t.links.new(a.outputs[0],c_.inputs[0]);return c_.outputs[0]
        ad=N('ShaderNodeMath');ad.operation='ADD';t.links.new(sp.outputs[0],ad.inputs[0]);t.links.new(sp.outputs[1],ad.inputs[1])
        z=grid(sp.outputs[2],.42,.45);h=grid(ad.outputs[0],.40,.42);mu=N('ShaderNodeMath');mu.operation='MULTIPLY';t.links.new(z,mu.inputs[0]);t.links.new(h,mu.inputs[1])
        ns=N('ShaderNodeSeparateXYZ');t.links.new(g.outputs['Normal'],ns.inputs[0]);lt=N('ShaderNodeMath');lt.operation='LESS_THAN';lt.inputs[1].default_value=.5;t.links.new(ns.outputs[2],lt.inputs[0]);m2=N('ShaderNodeMath');m2.operation='MULTIPLY';t.links.new(mu.outputs[0],m2.inputs[0]);t.links.new(lt.outputs[0],m2.inputs[1])
        x=N('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*c,1);x.inputs[7].default_value=tuple(np.array(c)*.42)+(1,);t.links.new(m2.outputs[0],x.inputs[0]);t.links.new(x.outputs[2],B.inputs['Base Color']);pl.append(m)
    base=pbr('walk',(.62,.61,.57),.9,0,.2);road=pbr('road',(.36,.355,.335),.85,0,.2);grass=pbr('gs',(.36,.385,.29),.95,0,.1);noise_bump(grass,30,.4,.02,3);noise_bump(road,60,.15,.01,3)
    mesh('rd',[(-60,-60,0),(60,-60,0),(60,60,0),(-60,60,0)],[(0,1,2,3)],road)
    tm=[pbr('tr%d'%i,c,.9,0,.1) for i,c in enumerate([(.225,.265,.17),(.30,.33,.22),(.165,.205,.135)])]
    TR=[]
    for k in range(3):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=1);o=bpy.context.object;m=o.data;q=np.zeros(len(m.vertices)*3);m.vertices.foreach_get('co',q);q=q.reshape(-1,3);q*=(1+.09*np.sin(q@rg.normal(0,3,3)+1)+.05*np.sin(q@rg.normal(0,6,3)))[:,None];m.vertices.foreach_set('co',q.ravel());m.polygons.foreach_set('use_smooth',[True]*len(m.polygons));m.materials.append(tm[k]);TR.append(m);bpy.data.objects.remove(o)
    def tree(x,y,r=None):
        r=r or rg.uniform(.30,.50);o=link(bpy.data.objects.new('t',TR[rg.integers(3)]));o.location=(x,y,r*1.05+.12);o.scale=(r,r,r*rg.uniform(1.05,1.35));o.rotation_euler[2]=rg.uniform(0,6)
    da=pbr('da',(.70,.69,.65),.8)
    for r_ in RD:
        for v in np.arange(-41,42,1.5):
            if min(abs(v-q) for q in RD)<1.7:continue
            box('d',(r_,v,.004),(.07,.7,.006),da);box('d',(v,r_,.004),(.7,.07,.006),da)
    near=lambda x,y:np.hypot(RP[:,0]-x,RP[:,1]-y).min()
    for i in range(7):
        for j in range(7):
            x0,x1=RD[i]+RW/2,RD[i+1]-RW/2;y0,y1=RD[j]+RW/2,RD[j+1]-RW/2;cx,cy=(x0+x1)/2,(y0+y1)/2;box('wk',(cx,cy,.04),(x1-x0,y1-y0,.08),base,.03)
            ar=x0<AC[0]<x1 and y0<AC[1]<y1
            for u in np.arange(x0+.55,x1,1.25):
                for y in(y0+.35,y1-.35):
                    if rg.random()<.72 and not(ar and y<cy and u<9.6):tree(u,y)
            for v in np.arange(y0+1.6,y1-1,1.25):
                for x in(x0+.35,x1-.35):
                    if rg.random()<.72 and not(ar and x<cx and v<22.6):tree(x,v)
            if ar:continue
            if (i,j) in((4,3),(2,4),(5,2)):
                box('gr',(cx,cy,.10),(x1-x0-1.6,y1-y0-1.6,.06),grass,.03)
                for _ in range(26):tree(rg.uniform(x0+1.3,x1-1.3),rg.uniform(y0+1.3,y1-1.3))
                continue
            box('gr',(cx,cy,.09),(x1-x0-1.5,y1-y0-1.5,.04),grass,.02);W=x1-x0
            for a in range(3):
                for c in range(3):
                    if a==1 and c==1 or rg.random()<.14:continue
                    bx=x0+1.15+(a+.5)*(W-2.3)/3;by=y0+1.15+(c+.5)*(W-2.3)/3;d=near(bx,by);h=rg.choice([1.26,1.68,2.10]) if d<9 else rg.choice([1.68,2.52,3.36,4.2],p=[.3,.35,.22,.13]);sx,sy=rg.uniform(1.5,2.2,2);m=pl[rg.integers(3)];box('b',(bx,by,h/2+.08),(sx,sy,h),m,.025);box('rf',(bx,by,h+.10),(sx+.06,sy+.06,.06),pl[2] if 0 else base,.02)
                    if rg.random()<.6:box('rb',(bx+rg.uniform(-.3,.3),by+rg.uniform(-.3,.3),h+.22),(.5,.4,.22),base,.02)
    # горы
    n=170;X=np.linspace(-120,120,n);Y=np.linspace(47,120,60);oc=[(rg.uniform(.6,1.4),rg.uniform(0,6.28)) for _ in range(6)];V=[]
    for y in Y:
        for x in X:
            h=0;f=.055;a=1.
            for fr,p in oc:h+=a*(1-abs(math.sin(x*f*fr+p+math.sin(y*f*1.6+p))));f*=2.05;a*=.5
            k=min(1,(y-47)/45);V.append((x,y,k*(4+h*13)-.05))
    mm=pbr('mt',(.70,.70,.69),.95,0,.1);mesh('mt',V,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(59) for i in range(n-1)],mm)
    # арена
    ax,ay=AC;k=.172;wh=pbr('wh',(.80,.79,.75),.5);con=pbr('con',(.55,.545,.51),.8);dk=pbr('dk',(.02,.035,.028),.5);box('pz',(ax-.4,ay-.1,.10),(8.6,9.0,.06),con,.02);box('pd',(ax,ay,.20),(HW*2*k+1.3,HL*2*k+.9,.22),dk,.03)
    im,W_,H_=lines_img();m=bpy.data.materials.new('pt');m.use_nodes=True;t=m.node_tree;B=t.nodes['Principled BSDF'];ti=t.nodes.new('ShaderNodeTexImage');ti.image=im;ti.extension='CLIP';gg=t.nodes.new('ShaderNodeNewGeometry');mp=t.nodes.new('ShaderNodeVectorMath');mp.operation='MULTIPLY_ADD';mp.inputs[1].default_value=(1/W_/k,1/H_/k,0);mp.inputs[2].default_value=(.5-ax/W_/k,.5-ay/H_/k,0);t.links.new(gg.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],ti.inputs[0]);x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(.045,.13,.035,1);x.inputs[7].default_value=(.9,.9,.86,1);t.links.new(ti.outputs[0],x.inputs[0]);t.links.new(x.outputs[2],B.inputs['Base Color']);B.inputs['Roughness'].default_value=.9
    q=[(ax+a*(HW*k+.25),ay+b_*(HL*k+.2),.32) for a,b_ in((-1,-1),(1,-1),(1,1),(-1,1))];mesh('pt',q,[(0,1,2,3)],m)
    hw=HW*k+.55;hl=HL*k+.4;gl=pbr('gl',(.75,.82,.84),.05,0,.5,Alpha=.22)
    A=[(ax+u*hw,.32+2.55*(1-abs(u)**2.3)) for u in np.linspace(-1,1,25)];ar=[]
    for y in np.linspace(ay-hl,ay+hl,8):ar.append([(p[0],y,p[1]) for p in A])
    tubes('ar',ar,.055,wh);tubes('pr',[[(A[i][0],ay-hl,A[i][1]),(A[i][0],ay+hl,A[i][1])] for i in range(3,22,3)],.022,wh)
    for sg in(-1,1):box('bd',(ax+sg*hw,ay,.48),(.05,2*hl,.36),gl);box('be',(ax,ay+sg*hl,.48),(2*hw,.05,.36),gl)
    # полупрозрачная кровля на дальней трети
    V=[];ys=np.linspace(ay+hl*.28,ay+hl,2)
    for y in ys:V+=[(p[0],y,p[1]+.05) for p in A]
    mem=pbr('mem',(.86,.85,.81),.7);mesh('mem',V,[(i,i+1,26+i,25+i) for i in range(24)],mem,True)
    for sg in(-1,1):
        y=ay+sg*HL*k;g=1.9*k*1.25;tubes('gl',[[(ax-g,y,.32),(ax-g,y,.80),(ax+g,y,.80),(ax+g,y,.32)]],.028,wh)
    bb=ball((ax,ay,.40),(.5,.3,.2),.085,5)
    for i in range(6):box('pk',(8.35,21.6+i*.98,.135),(1.35,.045,.012),wh)
    for i,c in((1,(.62,.62,.6)),(2,(.10,.14,.17)),(4,(.55,.53,.48))):car('p%d'%i,c,(8.4,22.1+i*.98,.13),0)
    l=bpy.data.lights.new('s','SUN');l.energy=4.3;l.angle=.035;l.color=(1,.80,.58);o=bpy.data.objects.new('s',l);o.rotation_euler=Vector((.82,.34,-.62)).to_track_quat('-Z','Y').to_euler();link(o)
    for y in(-2.4,0,2.4):
        l=bpy.data.lights.new('a','AREA');l.size=1.4;l.energy=55;l.color=(1,.92,.80);o=bpy.data.objects.new('a',l);o.location=(ax,ay+y,2.7);link(o);o.visible_camera=False
    # маршрут
    c=bpy.data.curves.new('rt','CURVE');c.dimensions='3D';c.extrude=0;sp=c.splines.new('POLY');sp.points.add(len(RP)-1)
    for i,p in enumerate(RP):sp.points[i].co=(p[0],p[1],.02,1)
    c.bevel_depth=.17;c.bevel_resolution=3;c.bevel_factor_mapping_end='SPLINE';c.use_fill_caps=True;c.materials.append(pbr('or',(.80,.115,.012),.5));r=link(bpy.data.objects.new('rt',c));r.scale=(1,1,.35)
    return c,car('car',(.80,.115,.012),(0,0,.02),0,1.45)
def car(n,c,loc,rot,sc=1.12):
    pa=pbr(n,c,.28,.1,.5,Coat_Weight=.7);gs=pbr(n+'g',(.015,.02,.022),.1);ty=pbr(n+'t',(.01,.01,.01),.8);e=bpy.data.objects.new(n,None);link(e)
    def add(o):o.parent=e;return o
    add(box('cb',(0,0,.17),(.94,.42,.17),pa,.05))
    V=[(-.36,-.18,.25),(-.36,.18,.25),(.24,-.18,.25),(.24,.18,.25),(-.24,-.15,.40),(-.24,.15,.40),(.08,-.15,.40),(.08,.15,.40)]
    add(mesh('g',V,[(0,2,6,4),(1,5,7,3),(0,4,5,1),(2,3,7,6)],gs));add(box('r',(-.08,0,.405),(.35,.31,.022),pa,.01))
    for x in(-.28,.29):
        for y in(-.2,.2):add(tubes('w',[[(x,y-.03,.09),(x,y+.03,.09)]],.085,ty,5)).data.use_fill_caps=True
    e.location=loc;e.rotation_euler[2]=rot;e.scale=(sc,)*3;return e
def ez(t):t=min(1,max(0,t));return t*t*(3-2*t)
def at(s):
    s=min(max(s,0),1)*(len(RP)-1);i=min(int(s),len(RP)-2);f=s-i;p=RP[i]*(1-f)+RP[i+1]*f;j,k=max(0,i-9),min(len(RP)-1,i+9);d=RP[k]-RP[j];return p,math.atan2(d[1],d[0])
def pose(t):
    u=min(1,t/.88);u=u+.045*math.sin(math.pi*u)**2*(1 if u>.5 else 0);s=.10+.90*min(1,t/.88);p,a=at(s)
    q=np.mean([at(s+d)[0] for d in np.linspace(-.09,.105,15)],0);k=ez((t-.60)/.36);tg=np.r_[q,.2]*(1-k)+np.array([AC[0]+.35,AC[1]-.5,.7])*k
    az=math.radians(-104-22*k);el=math.radians(27+17*ez(t/.34)-7*k);R_=29-3*ez(t/.34)-3.6*k;e=tg+R_*np.array([math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)]);return s,p,a,tuple(e),tuple(tg)
def go(ts,W,H,spp,name):
    c,cr=scene();sc=bpy.context.scene;out=[]
    for i,t in ts:
        s,p,a,e,tg=pose(t);cr.location=(p[0],p[1],.03);cr.rotation_euler[2]=a;c.bevel_factor_end=max(.001,s-.004);cam(e,tg,33,0,0,.085,tg);bpy.context.view_layer.update();o=sc.camera;sc.render.resolution_x=W;sc.render.resolution_y=H
        v=wcv(sc,o,Vector((AC[0],AC[1],3.0)));out.append([round(v.x,4),round(1-v.y,4)]);import os
        f=name%i
        if not os.path.exists(f) or 'test' in sys.argv:render(f,W,H,spp,-.15)
    return out
if __name__=='__main__':
    if 'test' in sys.argv:go(list(enumerate([1])),390,520,14,'/tmp/fb/ct%d.png')
    else:
        N=72;o=go([(i,i/(N-1)) for i in range(N)],720,960,11,'/tmp/fb/c%02d.png');json.dump(o,open('/tmp/fb/city.json','w'))
