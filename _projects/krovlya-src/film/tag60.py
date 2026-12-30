import sys;sys.path.insert(0,'/home/claude/krov')
from lib import *
A_=sys.argv[:];COL=dict(graphite='#34383d',brown='#46291c',wine='#54151a',green='#1d3a2c',clay='#8a3f22')
RC=[a[4:] for a in A_ if a.startswith('col=')];RC=COL[RC[0] if RC else 'graphite']
LX=[float(a[4:]) for a in A_ if a.startswith('len=')];LX=LX[0] if LX else 11.   # длина дома
NF=304;HX=LX/2;GX=HX+.5;HW=4.2;OV=.6;P=math.radians(35);cp,sp_=math.cos(P),math.sin(P);EY=HW+OV;WZ=3.0;EZ=WZ-OV*math.tan(P)+.12;SL=EY/cp;RZ=EZ+SL*sp_
def slope(front=1):
    d=V((0,cp*front,sp_));n=V((0,-sp_*front,cp));x=V((1,0,0)) if front>0 else V((-1,0,0));o=V((0,-EY*front,EZ))
    return M((( x.x,d.x,n.x,o.x),(x.y,d.y,n.y,o.y),(x.z,d.z,n.z,o.z),(0,0,0,1)))
SF,SB=slope(1),slope(-1);F=lambda u,v,h=0:SF@V((u,v,h))
def T(u,v,h,S_=SF):return S_@M.Translation((u,v,h))
HID=M.Translation((0,0,-60))
def fly(o,R0,t0,dr,st,ax,an,arc=.3,bnc=0.):
    def fn(f):
        t=cl((f-t0)/dr);
        if t<=0:return HID@R0.to_3x3().to_4x4()
        e=1-(1-t)**3;p0=R0.translation;p=(p0+st).lerp(p0,e)+V((0,0,math.sin(math.pi*t)*arc))
        return M.Translation(p)@M.Rotation(an*(1-e)**1.2,4,ax)@R0.to_3x3().to_4x4()
    bake(o,int(t0)-1,int(t0+dr)+1,fn)
# ================= материалы
PINE=wood('pine','#a9793f','#c99a5c','#dfb981',0,1.2,.55);LARCH=wood('larch','#6a4124','#8d5c35','#a9764a',0,1.2,.5);DECK=wood('deck','#4b3423','#6a4c34','#83644a',0,1.2,.5)
PLA=Mat('plaster',Roughness=.9);_c=PLA.n('TexCoord').outputs['Object'];_n=PLA.n('TexNoise',i_Scale=1.3,i_Detail=8);_f=PLA.n('TexNoise',i_Scale=70,i_Detail=6,i_Roughness=.7);PLA.l(_c,_n.inputs['Vector']);PLA.l(_c,_f.inputs['Vector']);PLA.l(PLA.ramp(_n.outputs[0],[(.3,lin('#d6cfc3')),(.7,lin('#ebe6dc'))]),PLA.b.inputs['Base Color']);PLA.bump(_f.outputs[0],.55,.006)
STN=Mat('stone',Roughness=.8);_c=STN.n('TexCoord').outputs['Object'];_m=STN.n('Mapping');_m.inputs['Scale'].default_value=(1,1,2.6);STN.l(_c,_m.inputs[0]);_v=STN.n('TexVoronoi',i_Scale=2.6);_v.feature='DISTANCE_TO_EDGE';STN.l(_m.outputs[0],_v.inputs['Vector']);_w=STN.n('TexVoronoi',i_Scale=2.6);STN.l(_m.outputs[0],_w.inputs['Vector']);_x=STN.n('MixRGB',blend_type='MULTIPLY');_x.inputs[0].default_value=1;_y=STN.n('SeparateXYZ');STN.l(_w.outputs['Color'],_y.inputs[0]);STN.l(STN.ramp(_y.outputs[0],[(0,lin('#6b645b')),(.5,lin('#8d857a')),(1,lin('#aaa194'))]),_x.inputs[1]);STN.l(STN.ramp(_v.outputs[0],[(.01,(.3,.29,.27)),(.05,(1,1,1))]),_x.inputs[2]);STN.l(_x.outputs[0],STN.b.inputs['Base Color']);STN.bump(STN.ramp(_v.outputs[0],[(0,(0,0,0)),(.09,(1,1,1))]),.8,.03)
BRK=Mat('brick',Roughness=.85);_t=BRK.n('TexBrick');_t.inputs['Scale'].default_value=1;_t.inputs['Brick Width'].default_value=.25;_t.inputs['Row Height'].default_value=.075;_t.inputs['Mortar Size'].default_value=.006;_t.inputs['Color1'].default_value=lin('#8b4a34');_t.inputs['Color2'].default_value=lin('#6f3626');_t.inputs['Mortar'].default_value=lin('#a89c8e');_uv=BRK.n('TexCoord');_mp=BRK.n('CombineXYZ');_sx=BRK.n('SeparateXYZ');BRK.l(_uv.outputs['Object'],_sx.inputs[0]);_ad=BRK.n('Math',operation='ADD');BRK.l(_sx.outputs[0],_ad.inputs[0]);BRK.l(_sx.outputs[1],_ad.inputs[1]);BRK.l(_ad.outputs[0],_mp.inputs[0]);BRK.l(_sx.outputs[2],_mp.inputs[1]);BRK.l(_mp.outputs[0],_t.inputs['Vector']);BRK.l(_t.outputs['Color'],BRK.b.inputs['Base Color']);BRK.bump(_t.outputs['Fac'],-.6,.006)
# металл с матовым «сморщенным» покрытием; мокрый под дождём
WET=[]
def coat(name,c,wr=.35):
    m=Mat(name,Metallic=.25,Roughness=.52);co=m.n('TexCoord').outputs['Object'];oi=m.n('ObjectInfo').outputs['Random'];n1=m.n('TexNoise',i_Scale=900,i_Detail=3,i_Roughness=.7);m.l(co,n1.inputs['Vector']);n2=m.n('TexNoise',i_Scale=3.2,i_Detail=6);m.l(m.n('NewGeometry').outputs['Position'],n2.inputs['Vector'])
    hs=m.n('HueSaturation');hs.inputs['Color'].default_value=lin(c);mr=m.n('MapRange');mr.inputs['To Min'].default_value=.9;mr.inputs['To Max'].default_value=1.12;m.l(oi,mr.inputs[0]);mu=m.n('Math',operation='MULTIPLY');m.l(mr.outputs[0],mu.inputs[0]);m2=m.n('MapRange');m2.inputs['To Min'].default_value=.86;m2.inputs['To Max'].default_value=1.14;m.l(n2.outputs[0],m2.inputs[0]);m.l(m2.outputs[0],mu.inputs[1]);m.l(mu.outputs[0],hs.inputs['Value']);m.l(hs.outputs[0],m.b.inputs['Base Color'])
    m.bump(n1.outputs[0],wr,.0003);WET.append(m.b.inputs['Coat Weight']);m.b.inputs['Coat Roughness'].default_value=.06;return m.m
ROOF=coat('roof',RC);TRIM=coat('trim',RC,.2);DARK=plain('dark','#1d1f22',Roughness=.4,Metallic=.5) if 'plain' in globals() else Mat('dark',Base_Color=lin('#1d1f22'),Roughness=.4,Metallic=.5).m
plain=lambda n,c,**k:Mat(n,Base_Color=lin(c),**k).m
ZINC=plain('zinc','#b9bcc0',Metallic=1,Roughness=.22);RUB=plain('rub','#141414',Roughness=.6);STEEL=plain('stl','#8c8f94',Metallic=1,Roughness=.3)
# мембрана: в разрезе над образцом прозрачна
CUTV=[]
U0,U1,V0,V1=HX-3.7,HX-1.3,1.77,3.57
def cutmask(m):
    ge=m.n('NewGeometry').outputs['Position'];vm=m.n('Mapping');vm.vector_type='POINT';sx=m.n('SeparateXYZ');m.l(ge,sx.inputs[0])
    def cmp(o,a,op):q=m.n('Math',operation=op);m.l(o,q.inputs[0]);q.inputs[1].default_value=a;return q.outputs[0]
    y0,y1=F(0,V0).y,F(0,V1).y;r=None
    for q in(cmp(sx.outputs[0],U0,'GREATER_THAN'),cmp(sx.outputs[0],U1,'LESS_THAN'),cmp(sx.outputs[1],y0,'GREATER_THAN'),cmp(sx.outputs[1],y1,'LESS_THAN')):
        if r is None:r=q
        else:w=m.n('Math',operation='MULTIPLY');m.l(r,w.inputs[0]);m.l(q,w.inputs[1]);r=w.outputs[0]
    v=m.n('Value');v.outputs[0].default_value=0;CUTV.append(v.outputs[0]);w=m.n('Math',operation='MULTIPLY');m.l(r,w.inputs[0]);m.l(v.outputs[0],w.inputs[1])
    tr=m.n('BsdfTransparent');mx=m.n('MixShader');o=[x for x in m.t.nodes if x.type=='OUTPUT_MATERIAL'][0];m.l(w.outputs[0],mx.inputs[0]);m.l(m.b.outputs[0],mx.inputs[1]);m.l(tr.outputs[0],mx.inputs[2]);m.l(mx.outputs[0],o.inputs[0])
def memb(n):
    m=Mat(n,Base_Color=lin('#4c5a66'),Roughness=.6);co=m.n('TexCoord').outputs['Object'];q=m.n('TexNoise',i_Scale=2.5,i_Detail=4,i_Distortion=1.2);m.l(co,q.inputs['Vector']);m.bump(q.outputs[0],.5,.03);return m
MEMC=memb('memc');cutmask(MEMC);MEM=memb('mem').m
PINC=bpy.data.materials.get('pine').copy();PINC.name='pinec'
class W_:pass
_p=Mat.__new__(Mat);_p.m=PINC;_p.t=PINC.node_tree;_p.b=[x for x in _p.t.nodes if x.type=='BSDF_PRINCIPLED'][0];cutmask(_p)
WOOL=Mat('wool',Roughness=1);_c=WOOL.n('TexCoord').outputs['Object'];_q=WOOL.n('TexNoise',i_Scale=26,i_Detail=9,i_Roughness=.75,i_Distortion=1.5);WOOL.l(_c,_q.inputs['Vector']);WOOL.l(WOOL.ramp(_q.outputs[0],[(.3,lin('#a88b4e')),(.7,lin('#dcc68a'))]),WOOL.b.inputs['Base Color']);WOOL.bump(_q.outputs[0],1,.02)
FILM=Mat('film',Base_Color=lin('#dfe8ee'),Roughness=.15,Alpha=.38);_q=FILM.n('TexNoise',i_Scale=7,i_Detail=3,i_Distortion=2);FILM.l(FILM.n('TexCoord').outputs['Object'],_q.inputs['Vector']);FILM.bump(_q.outputs[0],.8,.02);FILM=FILM.m
OSB=Mat('osb',Roughness=.75);_c=OSB.n('TexCoord').outputs['Object'];_q=OSB.n('TexVoronoi',i_Scale=22);OSB.l(_c,_q.inputs['Vector']);_s=OSB.n('SeparateXYZ');OSB.l(_q.outputs['Color'],_s.inputs[0]);OSB.l(OSB.ramp(_s.outputs[0],[(0,lin('#9c7340')),(1,lin('#cda56a'))]),OSB.b.inputs['Base Color']);OSB=OSB.m
# ================= дом
def wall(ax,c,L,z0,z1,th,ops,mat,sg):
    # ax: 'x' стена вдоль X на y=c; 'y' вдоль Y на x=c; ops: (u,z,w,h)
    us=sorted({-L/2,L/2,*[o[0]-o[2]/2 for o in ops],*[o[0]+o[2]/2 for o in ops]});zs=sorted({z0,z1,*[o[1] for o in ops],*[o[1]+o[3] for o in ops]})
    for a,b in zip(us,us[1:]):
        for p,q in zip(zs,zs[1:]):
            m=((a+b)/2,(p+q)/2)
            if any(abs(m[0]-o[0])<o[2]/2 and o[1]<m[1]<o[1]+o[3] for o in ops):continue
            B=box('wl',b-a,th,q-p,mat) if ax=='x' else box('wl',th,b-a,q-p,mat);B.location=(m[0],c,m[1]) if ax=='x' else (c,m[0],m[1])
    for u,z,w,h in ops:
        E=bpy.data.objects.new('win',None);C.objects.link(E);E.location=(u,c,z+h/2) if ax=='x' else (c,u,z+h/2);E.rotation_euler.z=(0 if sg<0 else math.pi) if ax=='x' else (math.pi/2 if sg>0 else -math.pi/2)
        for q in(box('f',w,.07,.07,DARK,(0,.03,h/2-.035),.006),box('f',w,.07,.07,DARK,(0,.03,-h/2+.035),.006),box('f',.07,.07,h,DARK,(-w/2+.035,.03,0),.006),box('f',.07,.07,h,DARK,(w/2-.035,.03,0),.006),box('f',.05,.06,h,DARK,(0 if w>1.3 else w/2-.1,.03,0),.006),box('sl',w+.16,.12,.035,TRIM,(0,-th/2-.03,-h/2-.018),.006)):q.parent=E
        gl=box('gl',w-.1,.008,h-.1,GLS,(0,.04,0));gl.parent=E
        for s in(-1,1):
            cu=grid('cu',60,2,lambda a,b,s=s,w=w,h=h:(s*(w/2-.06-a*w*.24),.22+.03*math.sin(a*30),(b-.5)*(h-.1)),CUR);cu.parent=E
GLS=Mat('glass',Base_Color=(.02,.025,.03,1),Roughness=.03,Metallic=0,Alpha=.22,Specular_IOR_Level=1.).m;CUR=plain('cur','#e9dfcd',Roughness=.95);INW=plain('inw','#e8d6b8',Roughness=.9)
wn=[(-HX+1.6,.85,1.5,1.45),(-HX+4.2,.85,1.5,1.45)]
if LX>12.4:wn.append((HX-6.4,.85,1.5,1.45))
wn+=[(HX-3.6,.12,2.6,2.18),(HX-1.35,.85,1.1,1.45)]
wn=[w for w in wn if w[0]-w[2]/2>-HX+.3]
_u=[];
for w in sorted(wn,key=lambda w:(w[2]!=2.6,w[2]!=1.1,w[0])):
    if all(abs(w[0]-q[0])>(w[2]+q[2])/2+.25 for q in _u):_u.append(w)
wn=_u
wall('x',-HW,LX+.3,.0,WZ,.3,wn,PLA.m,-1);wall('x',HW,LX+.3,0,WZ,.3,[(0,.9,1.5,1.4)],PLA.m,1)
wall('y',HX,HW*2-.3,0,WZ,.3,[(-1.9,.85,1.6,1.45),(1.7,.85,1.6,1.45)],PLA.m,1);wall('y',-HX,HW*2-.3,0,WZ,.3,[(0,.85,1.6,1.45)],PLA.m,-1)
for q in(box('pl',LX+.4,.05,.42,STN.m,(0,-HW-.17,.06)),box('pl',.05,HW*2+.4,.42,STN.m,(HX+.17,0,.06)),box('pl',.05,HW*2+.4,.42,STN.m,(-HX-.17,0,.06))):pass
box('inf',LX,HW*2,.1,DECK,(0,0,.06));box('inb',LX-.4,.05,WZ,INW,(0,-HW+3.2,WZ/2));box('inc',LX,HW*2,.05,INW,(0,0,WZ-.12))
box('attic',LX+.3,HW*2+.3,.05,OSB,(0,0,WZ+.03))
# фронтоны из досок
def gable(x,sg):
    y=-HW-.12
    while y<HW+.12:
        w=.142;top=lambda yy:EZ+(EY-abs(yy))*math.tan(P)-.24
        b=bmesh.new();vs=[]
        for dx in(0,.028*sg):vs+=[b.verts.new((x+dx,yy,z)) for yy,z in((y,WZ),(y+w-.008,WZ),(y+w-.008,max(WZ+.01,top(y+w))),(y,max(WZ+.01,top(y))))]
        for f in((0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)):b.faces.new([vs[i] for i in f])
        bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('gb');b.to_mesh(me);b.free();obj('gb',me,LARV);y+=w
LARV=wood('larv','#7a4c2a','#9a673c','#b88252',2,1.2,.55)
gable(HX+.02,1);gable(-HX-.02,-1)
E_=bpy.data.objects.new('gw',None);C.objects.link(E_);E_.location=(HX+.05,0,WZ+1.05)
for q in(box('gf',.06,1.2,.07,DARK,(.02,0,.5)),box('gf',.06,1.2,.07,DARK,(.02,0,-.5)),box('gf',.06,.07,1.0,DARK,(.02,.57,0)),box('gf',.06,.07,1.0,DARK,(.02,-.57,0)),box('gf',.05,.05,1.0,DARK,(.02,0,0))):q.parent=E_
LIT=Mat('lit',Base_Color=(.05,.04,.03,1),Roughness=.05,Emission_Color=lin('#ffb766'));q=box('gg',.02,1.1,.95,LIT.m,(.012,0,0));q.parent=E_
# терраса, дверь, фонарь
box('dk',5.2,2.4,.16,DECK,(HX-3.6,-HW-1.35,.03),.01);[box('dkl',5.2,.006,.006,DARK,(HX-3.6,-HW-.2-i*.145,.112)) for i in range(16)]
for x in(HX-5.15,HX-2.05):
    q=box('sc',.12,.1,.3,DARK,(x,-HW-.2,2.0),.01);box('scb',.07,.05,.2,LIT.m,(x,-HW-.27,2.0),.01)
# труба
box('ch',.78,.62,RZ+1.15-WZ,BRK.m,(-HX+3.4,.75,(RZ+1.15+WZ)/2));box('chc',.96,.8,.07,plain('conc','#9a958c',Roughness=.9),(-HX+3.4,.75,RZ+1.18),.01);box('chk',.9,.74,.03,TRIM,(-HX+3.4,.75,RZ+1.46),.01);[box('chl',.03,.03,.26,TRIM,(-HX+3.4+a*.36,.75+b*.28,RZ+1.33)) for a in(-1,1) for b in(-1,1)]
# ================= стропила: фермы встают одна за другой
nr=round((GX*2-.3)/.9);XR=[-GX+.15+i*(GX*2-.3)/nr for i in range(nr+1)]
STILL='still' in A_
for i,x in enumerate(XR):
    E=bpy.data.objects.new('tr',None);C.objects.link(E)
    for S_ in(SF,SB):
        r=box('rf',.055,SL,.2,PINE);r.parent=E;r.matrix_local=M.Translation((-x,0,-WZ))@T(x if S_ is SF else -x,SL/2,-.1,S_)
    tb=box('tb',.05,3.6,.16,PINE,(.05,0,(RZ-WZ)-1.35));tb.parent=E
    f0=2+i*1.55
    def fn(f,x=x,f0=f0):
        t=(f-f0)/11
        if t<=0:a=1.5
        elif t<1:a=1.5*(1-t*t*(3-2*t))
        else:a=-.05*math.exp(-(t-1)*4)*math.sin((t-1)*11)
        return M.Translation((x,0,WZ+(.10*(cl(1-t)))))@M.Rotation(a,4,'Y')
    if STILL:E.matrix_world=M.Translation((x,0,WZ))
    else:bake(E,0,int(f0)+30,fn)
rb=box('rb',GX*2-.1,.05,.22,PINE);R_=M.Translation((0,0,RZ-.17))
def fnr(f):t=cl((f-22)/12);e=1-(1-t)**3;return M.Translation((14*(1-e),0,RZ-.17+(1-e)*1.2 if t>0 else -60))
if STILL:rb.matrix_world=R_
else:bake(rb,21,36,fnr)
# мембрана: полотна раскатываются вдоль ската
KW=1.52
for S_,fr in((SF,1),(SB,0)):
    for k in range(4):
        h=min(KW,SL-k*1.45);me_=grid('mb',60,8,lambda u,v,h=h:(u*GX*2,v*h,.006+.002*0),MEMC.m if fr else MEM)
        rl=cyl('rl',.075,h,MEM,(0,0,0),0,40);f0=30+k*3.2
        def fa(f,k=k,f0=f0,S_=S_):t=cl((f-f0)/13);e=1-(1-t)**2.4;return S_@M.Translation((-GX,k*1.45,.002*k if t>0 else -60))@M.Diagonal((max(.001,e),1,1,1))
        def fb_(f,k=k,f0=f0,S_=S_,h=h):t=cl((f-f0)/13);e=1-(1-t)**2.4;return S_@M.Translation((-GX+GX*2*e,k*1.45+h/2,.075 if 0<t<1 else -60))@M.Rotation(e*40,4,'Y')@M.Rotation(math.pi/2,4,'X')
        if STILL:me_.matrix_world=fa(200);rl.matrix_world=HID
        else:bake(me_,int(f0)-1,int(f0)+14,fa);bake(rl,int(f0)-1,int(f0)+15,fb_)
# обрешётка
cb_=box('cb',.05,SL,.04,PINC).data;nrow=16;seg=4;bl=(GX*2)/seg;bt_=box('bt',bl-.01,.05,.04,PINC).data
for q in[o for o in C.objects if o.name in('cb','bt')]:bpy.data.objects.remove(q)
for S_ in(SF,SB):
    for i,x in enumerate(XR):
        o=bpy.data.objects.new('cbx',cb_);C.objects.link(o);R0=T(x,SL/2,.026,S_)
        if STILL:o.matrix_world=R0
        else:fly(o,R0,40+i*.55,8,V((0,-2.5,1.8)),V((1,0,0)),1.2)
    for r in range(nrow):
        for s in range(seg):
            o=bpy.data.objects.new('btx',bt_);C.objects.link(o);R0=T(-GX+bl*(s+.5),.06+r*.36,.066,S_)
            if STILL:o.matrix_world=R0
            else:fly(o,R0,45+r*.62+s*.9+random.random()*1.5,8,V((random.uniform(-1,1),-2.2,2.4)),V((random.uniform(-.3,.3),1,random.uniform(-.4,.4))).normalized(),random.choice((-1,1))*2.2)
# ================= черепица: модуль 1.2 x 0.36
PL=1.2;PH=.36
def tile(u,v):
    x=u*PL;w=(.5+.5*math.cos(2*math.pi*x/.2+math.pi))**1.35*.027;y=-.022+v*(PH+.035+.022)
    lip=.030*(1-cl(y/PH));dn=0
    if y<0:q=-y/.022;dn=.028*q**2.2;y=y*.55
    return(x-PL/2,y-PH/2,w+lip-dn+.0012)
def tmesh(nx,ny):
    def wv(v):return v**1.7
    o=grid('tile',nx,ny,lambda u,v:tile(u,wv(v)),ROOF);so=o.modifiers.new('s','SOLIDIFY');so.thickness=.0011;so.offset=-1;me=o.data;C.objects.unlink(o);return o
TL=tmesh(132,22)
NC=max(1,round(GX*2/PL));PW_=GX*2/NC;PAN={}
f_p0=52
for S_,fr in((SF,1),(SB,0)):
    for r in range(nrow):
        for c in range(NC):
            o=bpy.data.objects.new('pan',TL.data);C.objects.link(o);m=o.modifiers.new('s','SOLIDIFY');m.thickness=.0011;m.offset=-1
            R0=T(-GX+PW_*(c+.5),r*PH+PH/2-.03,.087,S_)@M.Scale(PW_/PL,4,(1,0,0))
            if STILL:o.matrix_world=R0;continue
            t0=f_p0+r*1.05+(c if fr else NC-c)*1.15+random.random()*2.2;dr=11;st=V((random.uniform(-1.5,2.5),-random.uniform(2.,4.5)*(1 if fr else -1),random.uniform(2.6,5)));ax=V((random.uniform(-1,1),random.uniform(-.5,.5),random.uniform(-.4,.4))).normalized();an=random.choice((-1,1))*random.uniform(1.6,3.4)
            smp=fr and U0<R0.translation.x<U1 and V0-.05<r*PH<V1-.1
            if fr:PAN[(r,c)]=o
            def fn(f,R0=R0,t0=t0,st=st,ax=ax,an=an,smp=smp,r=r,c=c):
                t=cl((f-t0)/dr)
                if t<=0:return HID@R0.to_3x3().to_4x4()
                e=1-(1-t)**3;p0=R0.translation;up=0
                if smp:
                    a=151+(r*.9)+c*.7;b=193+r*.9
                    up=1.52*E5((f-a)/20)*(1-cl((f-b)/7)**2) if f<b+7 else .05*math.exp(-(f-b-7)*.6)*abs(math.sin((f-b-7)*1.2))
                n=SF.to_3x3()@V((0,0,1))
                return M.Translation((p0+st).lerp(p0,e)+V((0,0,math.sin(math.pi*t)*.3))+n*up)@M.Rotation(an*(1-e)**1.2,4,ax)@R0.to_3x3().to_4x4()@M.Diagonal(R0.to_scale().to_4d())if 0 else M.Translation((p0+st).lerp(p0,e)+V((0,0,math.sin(math.pi*t)*.3))+n*up)@M.Rotation(an*(1-e)**1.2,4,ax)@R0.to_3x3().to_4x4()
            E5=lambda t:(lambda t:1-(1-t)**3*(1+3*t))(cl(t))
            bake(o,int(t0)-1,int(t0+dr)+1,fn)
            if smp:
                for f in range(148,216):
                    l,q,s=fn(f).decompose();o.location=l;o.keyframe_insert('location',frame=f)
E5=lambda t:(lambda t:1-(1-t)**3*(1+3*t))(cl(t))
# конёк, ветровые планки, карниз, желоб
def ridge(u,v):a=(v-.5)*2.5;return((u-.5)*1.06,math.sin(a)*.155,math.cos(a)*.105+.012*(math.cos((u-.5)*math.pi*2)<-.9))
rg=grid('rg',24,24,ridge,TRIM);rg.modifiers.new('s','SOLIDIFY').thickness=.0012;C.objects.unlink(rg);nk=round(GX*2)
for i in range(nk):
    o=bpy.data.objects.new('rgx',rg.data);C.objects.link(o);o.modifiers.new('s','SOLIDIFY').thickness=.0012;R0=M.Translation((-GX+(i+.5)*GX*2/nk,0,RZ+.075))
    if STILL:o.matrix_world=R0
    else:fly(o,R0,78+i*1.0,8,V((.6,0,3.2)),V((0,1,0)),1.4)
GP=bpy.data.objects.new('gp',None);C.objects.link(GP)
for S_ in(SF,SB):
    for sx in(-1,1):
        q=box('vg',.035,SL+.06,.19,TRIM,bev=.004);q.parent=GP;q.matrix_local=T(sx*(GX+.012),SL/2,.02,S_);q=box('vt',.13,SL+.06,.012,TRIM,bev=.003);q.parent=GP;q.matrix_local=T(sx*(GX-.04),SL/2,.135,S_)
    fy=-EY if S_ is SF else EY;sg=-1 if S_ is SF else 1
    q=box('fas',GX*2,.03,.22,TRIM,(0,fy+.02*-sg,EZ-.10));q.parent=GP
    gt=grid('gt',2,24,lambda u,v:((u-.5)*(GX*2+.1),sg*(.075-math.cos(v*math.pi)*.075),-math.sin(v*math.pi)*.075),TRIM);gt.modifiers.new('s','SOLIDIFY').thickness=.003;gt.location=(0,fy+sg*.005,EZ+.005);gt.parent=GP
    for sx in(-1,1):
        q=cyl('ec',.078,.012,TRIM,(sx*(GX+.05),fy+sg*.08,EZ-.02),.002,40);q.rotation_euler=(0,math.pi/2,0);q.parent=GP
    for i in range(int(GX*2/.7)):q=box('hk',.03,.17,.006,TRIM,(-GX+.35+i*.7,fy+sg*.08,EZ+.012));q.parent=GP
    dp=cyl('dp',.045,EZ-.55,TRIM,(HX+.1 if 0 else GX-.35,fy*.0+(sg*(HW+.24)),(EZ-.4)/2+.05),0,32);dp.parent=GP;a=V((GX-.35,fy+sg*.08,EZ-.07));b=V((GX-.35,sg*(HW+.24),EZ-.42));q=cyl('de',.045,(b-a).length+.05,TRIM,(a+b)/2,.01,32);q.rotation_mode='QUATERNION';q.rotation_quaternion=(b-a).to_track_quat('Z','Y');q.parent=GP
    sf=box('sof',GX*2-.05,OV,.02,LARCH,(0,sg*(HW+OV/2+.1),EZ-.17));sf.parent=GP
if STILL:pass
else:bake(GP,76,96,lambda f:M.Translation((0,0,3.6*(1-cl((f-78)/9)**2) if f<87 else .05*abs(math.sin((f-87)*.9))*math.exp(-(f-87)*.45))) if f>=78 else HID)
# ================= образец: слои пирога
if not STILL:
    def layer(objs,h,a,b):
        def mv(f):return h*E5((f-a)/20)*(1-cl((f-b)/7)**2) if f<b+7 else 0.
        for o,B in objs:bake(o,147,214,lambda f,B=B:(SF@M.Translation((0,0,mv(f)))@SF.inverted()@B) if 149<=f<=211 else HID)
    um,vm=(U0+U1)/2,(V0+V1)/2;du,dv=U1-U0,V1-V0
    L1=[]
    for i,x in enumerate(XR):
        if U0<x<U1:L1.append((box('ccb',.05,dv,.04,PINE),T(x,vm,.026)))
    for r in range(nrow):
        v=.06+r*.36
        if V0<v<V1:L1.append((box('cbt',du,.05,.04,PINE),T(um,v,.066)))
    layer(L1,1.12,154,190)
    mm=grid('cm',40,20,lambda u,v:((u-.5)*du,(v-.5)*dv,.012*math.sin(u*9)*math.sin(v*5)),MEM);layer([(mm,T(um,vm,.004))],.78,157,187)
    WL=[];xs=[x for x in XR if U0-.9<x<U1+.9]
    for a,b in zip(xs,xs[1:]):
        a2,b2=max(a+.03,U0),min(b-.03,U1)
        if b2-a2>.15:
            for k in range(3):
                q=box('wo',b2-a2,dv/3-.006,.17,WOOL.m,bev=.02,seg=3);sd=q.modifiers.new('sb','SUBSURF');sd.subdivision_type='SIMPLE';sd.levels=sd.render_levels=4;tx=bpy.data.textures.new('w','CLOUDS');tx.noise_scale=.05;dm=q.modifiers.new('d','DISPLACE');dm.texture=tx;dm.strength=.022;WL.append((q,T((a2+b2)/2,V0+dv/3*(k+.5),-.1)))
    layer(WL,.36,160,184)
    fm=grid('fm',40,20,lambda u,v:((u-.5)*du,(v-.5)*dv,.01*math.sin(u*11+1)*math.sin(v*6)),FILM);layer([(fm,T(um,vm,-.2))],.10,163,181)
    # саморез
    scr=bpy.data.objects.new('scr',None);C.objects.link(scr);r0=min(PAN,key=lambda k:(PAN[k].matrix_world.translation*0).length+abs((-GX+PW_*(k[1]+.5))-(U0+U1)/2)+abs(k[0]*PH-2.4))
    PX=-GX+PW_*(r0[1]+.5);PV=r0[0]*PH+PH/2-.03
    # впадина волны под гребнем
    uw=.0;zz=tile(.5,.0)
    for a in range(-3,4):pass
    su=PX+(.1 if abs((PL/2+.1)%.2-.0)<1e-6 else 0)
    # впадины: cos(2πx/.2+π)=-1 → x=.2k
    xl=round((PL/2)/.2)*.2-PL/2;su=PX+xl*PW_/PL;sv=PV-PH/2+.055
    y=.055;lip=.030*(1-y/PH);SCH=.087+lip+.0024
    hd=bmesh.new();bmesh.ops.create_cone(hd,cap_ends=True,segments=6,radius1=.0047,radius2=.0044,depth=.0052);bmesh.ops.bevel(hd,geom=hd.edges[:],offset=.0005,segments=3,affect='EDGES');me=bpy.data.meshes.new('hx');hd.to_mesh(me);hd.free();q=obj('hx',me,ZINC);q.location.z=.0047;q.parent=scr
    for q in(cyl('fl',.0066,.0011,ZINC,(0,0,.0016),.0004,64),cyl('wz',.0080,.0010,ZINC,(0,0,.0008),.0004,64),cyl('rbw',.0078,.0018,RUB,(0,0,-.0006),.0007,64),cyl('shk',.0021,.034,ZINC,(0,0,-.018),0,32)):q.parent=scr
    def thr(u,v):a=u*2*math.pi*13;r=.0021+(.0011 if v<.5 else 0)*(1 if 1 else 0);return(math.cos(a)*(.0020+.0012*(1-abs(v-.5)*2)),math.sin(a)*(.0020+.0012*(1-abs(v-.5)*2)),-.035+u*.031+(v-.5)*.0011)
    q=grid('thr',520,4,thr,ZINC);q.parent=scr
    bit=bpy.data.objects.new('bit',None);C.objects.link(bit)
    for q in(cyl('b1',.0068,.022,STEEL,(0,0,.0135),.0012,64),cyl('b2',.0036,.05,STEEL,(0,0,.048),.0006,6),cyl('b3',.0125,.05,DARK,(0,0,.095),.004,64),cyl('b4',.022,.09,plain('tool','#d8641c',Roughness=.45),(0,0,.16),.008,64)):q.parent=bit
    SC0=212;SC1=236
    def fs(f):
        t=cl((f-SC0)/(SC1-SC0-4));h=.034*(1-t);w=.0006*math.sin(f*7)*(0<t<1)
        return T(su+w,sv,SCH+h)@M.Rotation(t*math.pi*2*7+.3,4,'Z') if f>=196 else HID
    def fbt(f):
        if f<196:return HID
        t=cl((f-SC0)/(SC1-SC0-4));h=.034*(1-t);u=max(0,f-SC1+2);ap=cl((f-197)/15);return T(su,sv+.02*(1-E5(ap))+.05*E5(u/14),SCH+h+.9*(1-E5(ap))+.55*E5(u/16))@M.Rotation(t*math.pi*2*7+.3+(f-SC0)*0,4,'Z')
    bake(scr,195,262,fs);bake(bit,195,262,fbt)
    DW=Mat('dew',Base_Color=(1,1,1,1),Roughness=.0,Transmission_Weight=1.,IOR=1.33).m;rd=random.Random(4);b=bmesh.new()
    for i in range(420):
        x,v=su+rd.gauss(0,.075),sv+rd.gauss(-.02,.075)
        lx=((x-PX)*PL/PW_);yy=v-(PV-PH/2)
        if math.hypot(x-su,v-sv)<.0135 or not(-.55<lx<.55) or not(.012<yy<PH-.05):continue
        w=(.5+.5*math.cos(2*math.pi*(lx+PL/2)/.2+math.pi))**1.35*.027;ho=.087+w+.030*(1-yy/PH)+.0018;R=.0005+.0021*rd.random()**3
        bmesh.ops.create_icosphere(b,subdivisions=2,radius=1,matrix=T(x,v,ho)@M.Diagonal((R,R*rd.uniform(.95,1.25),R*.62,1)))
    me=bpy.data.meshes.new('dew');b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));DEW=obj('dew',me,DW);DEW.visible_shadow=False;DEW.hide_render=True;DEW.keyframe_insert('hide_render',frame=0);DEW.hide_render=False;DEW.keyframe_insert('hide_render',frame=206);DEW.hide_render=True;DEW.keyframe_insert('hide_render',frame=250)
    # рулетка
    TP=Mat('tape',Roughness=.4);im=TP.n('TexImage');im.image=bpy.data.images.load('/home/claude/krov/tape.png');TP.l(im.outputs[0],TP.b.inputs['Base Color'])
    MU=HX-.62;TV=.40;TH=.087+.027+.030+.003
    ge=TP.n('NewGeometry').outputs['Position'];sx=TP.n('SeparateXYZ');TP.l(ge,sx.inputs[0]);gt_=TP.n('Math',operation='GREATER_THAN');TP.l(sx.outputs[0],gt_.inputs[0]);gt_.inputs[1].default_value=MU-.035;tr=TP.n('BsdfTransparent');mx=TP.n('MixShader');o_=[x for x in TP.t.nodes if x.type=='OUTPUT_MATERIAL'][0];TP.l(gt_.outputs[0],mx.inputs[0]);TP.l(TP.b.outputs[0],mx.inputs[1]);TP.l(tr.outputs[0],mx.inputs[2]);TP.l(mx.outputs[0],o_.inputs[0])
    LEN=GX+MU-.3;rb_=grid('ribbon',400,8,lambda u,v:(u*LEN,(v-.5)*.025,.0022*((v-.5)*2)**2+.0010*math.sin(u*LEN*31.4)),TP.m);uv=rb_.data.uv_layers.new()
    for lp in rb_.data.loops:
        i=lp.vertex_index;uv.data[lp.index].uv=(1-(i%401)/400*LEN,(i//401)/8)
    hk=box('hook',.002,.02,.016,ZINC,(-.001,0,-.006),.0005);hk.parent=rb_
    cs_=bpy.data.objects.new('case',None);C.objects.link(cs_);ORG=plain('org','#e0641b',Roughness=.38,Coat_Weight=.4);LAB=plain('lab','#f3efe6',Roughness=.5)
    for q in(box('c1',.078,.072,.034,RUB,(0,0,.017),.011,6),box('c2',.070,.064,.0375,ORG,(0,0,.0172),.010,6),box('c3',.056,.036,.0016,LAB,(0,-.004,.0362),.0006,3),box('c4',.014,.010,.006,RUB,(-.030,.024,.037),.002,3)):q.parent=cs_
    for sx_ in(-1,1):
        for sy_ in(-1,1):q=cyl('cs',.0022,.0012,STEEL,(sx_*.0305,sy_*.0265,.0362),.0003,24);q.parent=cs_
    CAS=T(MU,TV,TH)@M.Rotation(0,4,'Z')
    def fc(f):t=cl((f-104)/9);h=.55*(1-t*t);u=f-113;return HID if f<104 or f>176 else CAS@M.Translation((0,0,h+(abs(math.sin(u*.9))*.012*math.exp(-u*.5) if u>0 else 0)))@M.Rotation((1-t)*1.1,4,'X')
    bake(cs_,103,178,fc)
    def fr_(f):e=E5((f-115)/27);return HID if f<113 or f>176 else T(MU-.02-e*(LEN-.35),TV,TH+.006)
    bake(rb_,112,178,fr_)
# ================= двор
DR=Mat('dirt',Roughness=1);_q=DR.n('TexNoise',i_Scale=.6,i_Detail=10);DR.l(DR.n('NewGeometry').outputs['Position'],_q.inputs['Vector']);DR.l(DR.ramp(_q.outputs[0],[(.3,lin('#4a4e2c')),(.6,lin('#6a6a38')),(.75,lin('#8a8050'))]),DR.b.inputs['Base Color']);_z=DR.n('TexNoise',i_Scale=40,i_Detail=6);DR.l(DR.n('NewGeometry').outputs['Position'],_z.inputs['Vector']);DR.bump(_z.outputs[0],1,.08)
def gz(x,y):return -.02+.10*noise.noise(V((x*.11,y*.11,2)))*cl((abs(x)+abs(y)-12)/8)+(max(0,y-20)*.03)
grid('lawn',220,220,lambda u,v:((u-.5)*180,-60+v*240,gz((u-.5)*180,-60+v*240)),DR.m)
GR=Mat('grass',Roughness=.55);_r=GR.n('ObjectInfo').outputs['Random'];GR.l(GR.ramp(_r,[(0,lin('#4d5a26')),(.5,lin('#76793a')),(1,lin('#a89a58'))]),GR.b.inputs['Base Color']);_tr=GR.n('BsdfTranslucent');_tr.inputs[0].default_value=lin('#8fa83c');_mx=GR.n('MixShader');_mx.inputs[0].default_value=.4;_o=[x for x in GR.t.nodes if x.type=='OUTPUT_MATERIAL'][0];GR.l(GR.b.outputs[0],_mx.inputs[1]);GR.l(_tr.outputs[0],_mx.inputs[2]);GR.l(_mx.outputs[0],_o.inputs[0])
def tuft(sd,n=70,R=.17,H=.17):
    r=random.Random(sd);vs=[];fs=[]
    for _ in range(n):
        a=r.uniform(0,6.28);d=R*math.sqrt(r.random());x,y=d*math.cos(a),d*math.sin(a);h=H*r.uniform(.5,1.2);b=r.uniform(0,6.28);w=.0035;lx,ly=math.cos(b)*h*.5,math.sin(b)*h*.5;i=len(vs)
        vs+=[(x-w*math.sin(b),y+w*math.cos(b),0),(x+w*math.sin(b),y-w*math.cos(b),0),(x+lx*.4+w*.7*math.sin(b),y+ly*.4,h*.6),(x+lx*.4-w*.7*math.sin(b),y+ly*.4,h*.6),(x+lx,y+ly,h)];fs+=[(i,i+1,i+2,i+3),(i+3,i+2,i+4)]
    me=bpy.data.meshes.new('tf');me.from_pydata(vs,[],fs);me.materials.append(GR.m);return me
def scatter(name,me,pts):
    pm=bpy.data.meshes.new(name+'p');pm.from_pydata(pts,[],[]);po=bpy.data.objects.new(name+'p',pm);C.objects.link(po);ch=bpy.data.objects.new(name,me);C.objects.link(ch);ch.parent=po;po.instance_type='VERTS';po.show_instancer_for_render=False
rg_=random.Random(5)
for k in range(5):
    pts=[]
    while len(pts)<13000:
        x,y=rg_.uniform(-13.4,16),rg_.uniform(-16,9)
        if abs(x)<HX+.35 and abs(y)<HW+.35 or HX-6.3<x<HX-.95 and -HW-2.6<y<-HW:continue
        if y>6 and rg_.random()<.6:continue
        pts.append((x,y,gz(x,y)))
    scatter(f'gr{k}',tuft(k),pts)
for x in(HX-6.0,HX-1.15):
    cyl('pot',.24,.46,plain('potm','#3a3c3f',Roughness=.7),(x,-HW-.55,.33),.02,64)
    for k in range(5):
        o=bpy.data.objects.new('pg',tuft(40+k,120,.16,.75));C.objects.link(o);o.location=(x+random.uniform(-.05,.05),-HW-.55+random.uniform(-.05,.05),.52)
PV_=plain('pav','#8f8a80',Roughness=.9)
for i in range(9):q=box('pv',.9,.55,.06,PV_,(HX-3.4+.25*math.sin(i*.8),-HW-3.0-i*.78,.03),.02);q.rotation_euler.z=random.uniform(-.06,.06)
FNC=wood('fnc','#4a3626','#6b5038','#86694c',0,1.2,.6)
for (x0,y0),(x1,y1) in(((-13.6,-16),(-13.6,9.6)),((-13.6,9.6),(17,9.6))):
    L=math.hypot(x1-x0,y1-y0);a=math.atan2(y1-y0,x1-x0)
    for z in range(7):
        q=box('fp',L,.025,.17,FNC,((x0+x1)/2,(y0+y1)/2,.32+z*.2),.004);q.rotation_euler.z=a
    for k in range(int(L/2.4)+1):box('fs',.09,.09,1.75,DARK,(x0+(x1-x0)*k*2.4/L,y0+(y1-y0)*k*2.4/L,.8),.005)
# деревья
BARK=plain('bark','#4a3c30',Roughness=1)
def leafm(n,cs):
    m=Mat(n,Roughness=.5);r=m.n('NewGeometry').outputs['Random Per Island'];col=m.ramp(r,[(i/(len(cs)-1),lin(c)) for i,c in enumerate(cs)]);m.l(col,m.b.inputs['Base Color']);t=m.n('BsdfTranslucent');m.l(col,t.inputs[0]);x=m.n('MixShader');x.inputs[0].default_value=.45;o=[q for q in m.t.nodes if q.type=='OUTPUT_MATERIAL'][0];m.l(m.b.outputs[0],x.inputs[1]);m.l(t.outputs[0],x.inputs[2]);m.l(x.outputs[0],o.inputs[0]);return m.m
LF=[leafm('l1',('#4b6a24','#6d8a30','#94a03a')),leafm('l2',('#a8761f','#c79a2c','#8d8a2e')),leafm('l3',('#4d7030','#7f9238','#b59a34'))];NDL=leafm('nd',('#1d3a24','#2c5030','#3f6338'))
def decid(sd,mat,H=6.5):
    r=random.Random(sd);vs=[];fs=[];ln=[]
    def br(p,d,l,w,k):
        pts=[(p,w)]
        for s in range(3):p=p+d*l/3;d=(d+V((r.uniform(-.2,.2),r.uniform(-.2,.2),.05))).normalized();pts.append((p,w*(1-.15*(s+1))))
        ln.append(pts)
        if k==0:
            for _ in range(34):
                q=pts[r.randint(1,3)][0]+V((r.gauss(0,.24),r.gauss(0,.24),r.gauss(0,.2)));s=r.uniform(.045,.085);a=V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();b=a.cross(V((r.gauss(0,1),r.gauss(0,1),1))).normalized();i=len(vs);vs.extend([q-a*s,q+b*s*.6,q+a*s,q-b*s*.6]);fs.append((i,i+1,i+2,i+3))
            return
        for j in range(4 if k>1 else 5):
            a=r.uniform(0,6.28);t=r.uniform(.45,1.);d2=(d*(1-t*.45)+V((math.cos(a),math.sin(a),.3))*t).normalized();q=pts[r.randint(2,3)][0];br(q,d2,l*r.uniform(.6,.8),w*.55,k-1)
    br(V((0,0,0)),V((0,0,1)),H*.36,.11,4 if H>5 else 3)
    cu=bpy.data.curves.new('tr','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=1
    for pts in ln:
        s=cu.splines.new('POLY');s.points.add(3)
        for k,(p,w) in enumerate(pts):s.points[k].co=(*p,1);s.points[k].radius=w
    cu.materials.append(BARK);me=bpy.data.meshes.new('lv');me.from_pydata(vs,[],fs);me.materials.append(mat);return cu,me
def spruce(sd,H=9):
    r=random.Random(sd);vs=[];fs=[];z=.6
    while z<H:
        R=(H-z)*.30+.08
        for j in range(8):
            a=j*.785+r.uniform(-.3,.3)+z*2;L=R*r.uniform(.8,1.1);n=max(10,int(L*52))
            for i_ in range(n):
                s=(i_+.5)/n;q=V((math.cos(a)*L*s,math.sin(a)*L*s,z-.38*L*s*s+.10*L*s));w=.20*(1-s*.75)*min(1,L)
                for sd_ in(-1,1):
                    t=V((-math.sin(a)*sd_,math.cos(a)*sd_,-.25))*w*r.uniform(.6,1.1)+V((math.cos(a),math.sin(a),0))*w*.5;i=len(vs);e=V((0,0,.018));vs.extend([q-e,q+t*.55-e*1.2,q+t,q+t*.5+e]);fs.append((i,i+1,i+2,i+3))
        z+=.17+R*.05
    me=bpy.data.meshes.new('sp');me.from_pydata(vs,[],fs);me.materials.append(NDL);return me
rg_=random.Random(77);random.seed(5)
DT=[decid(1,LF[0]),decid(2,LF[1]),decid(3,LF[2]),decid(4,LF[0],5)];SPR=[spruce(1),spruce(2,7)]
def put(x,y,k,s,rz):
    for d in(DT[k] if k<4 else (SPR[k-4],)):
        o=bpy.data.objects.new('t',d);C.objects.link(o);o.location=(x,y,gz(x,y));o.scale=(s,s,s);o.rotation_euler.z=rz
    if k>=4:o=cyl('tk',.12*s,2.0*s,BARK,(x,y,gz(x,y)+.8*s),0,12)
for x,y,k,s in((-10.5,7,0,1.15),(-8.2,11,4,1.),(10.5,9.5,1,1.05),(3,12.5,2,1.2),(-2.5,13,5,1.1),(13.5,3.5,5,1.),(-11.8,-1.5,2,.95),(7,14.5,4,1.05),(-15,4,5,1.2),(16.5,8,0,1.1)):put(x,y,k,s,x)
for i in range(420):
    x,y=rg_.uniform(-85,85),rg_.uniform(19,170)
    put(x,y,rg_.choice((0,1,2,3,4,5,4,0)),rg_.uniform(.7,1.25),rg_.uniform(0,6))
# посёлок
NW=[plain('nw%d'%i,c,Roughness=.9) for i,c in enumerate(('#d9d2c6','#b9a78f','#8f6f55','#e4dfd6'))];NR=[plain('nr%d'%i,c,Roughness=.5,Metallic=.2) for i,c in enumerate(('#5a2a1e','#3a3d42','#6e3a24','#27382d','#4a2a20'))]
HS=[]
for i in range(64):
    y=22+(i%9)*17+rg_.uniform(-3,3);x=-72+(i*37%145)+rg_.uniform(-3,3)
    if any(math.hypot(x-a,y-b)<13 for a,b in HS):continue
    HS.append((x,y));L_,W2=rg_.uniform(8,12),rg_.uniform(7,9);E=bpy.data.objects.new('nh',None);C.objects.link(E);E.location=(x,y,gz(x,y));E.rotation_euler.z=rg_.choice((0,math.pi/2))+rg_.uniform(-.1,.1)
    q=box('nb',L_,W2,3.2,rg_.choice(NW),(0,0,1.5));q.parent=E;m=rg_.choice(NR)
    for s in(-1,1):
        q=box('nr',L_+1,W2/2/.82+.7,.12,m);q.parent=E;q.location=(0,s*(W2/4+.1),3.2+W2/4*.7);q.rotation_euler.x=-s*math.radians(35)
    for s in range(3):
        q=box('nwi',1.3,.05,1.3,LIT.m if rg_.random()<.6 else GLS,(-L_/3+s*L_/3,-W2/2-.02,1.6));q.parent=E
# горы
MT=Mat('mount',Roughness=1);ge=MT.n('NewGeometry');sx=MT.n('SeparateXYZ');MT.l(ge.outputs['Normal'],sx.inputs[0]);pz=MT.n('SeparateXYZ');MT.l(ge.outputs['Position'],pz.inputs[0]);nz=MT.n('TexNoise',i_Scale=.012,i_Detail=9);MT.l(ge.outputs['Position'],nz.inputs['Vector']);a1=MT.n('Math',operation='MULTIPLY_ADD');MT.l(nz.outputs[0],a1.inputs[0]);a1.inputs[1].default_value=260;MT.l(pz.outputs[2],a1.inputs[2]);mr=MT.n('MapRange');mr.inputs['From Min'].default_value=330;mr.inputs['From Max'].default_value=560;MT.l(a1.outputs[0],mr.inputs[0]);a2=MT.n('Math',operation='MULTIPLY_ADD');MT.l(sx.outputs[2],a2.inputs[0]);a2.inputs[1].default_value=.7;a2.inputs[2].default_value=-.25;mu=MT.n('Math',operation='ADD');MT.l(mr.outputs[0],mu.inputs[0]);MT.l(a2.outputs[0],mu.inputs[1]);MT.l(MT.ramp(mu.outputs[0],[(.12,lin('#3c4a38')),(.42,lin('#5b5a58')),(.62,lin('#8d8b90')),(.85,lin('#f0eef2'))]),MT.b.inputs['Base Color'])
def mh(u,v):
    x=(u-.5)*6200;y=520+v*2900;h=0;a=1;p=V((x*.0010+5.3,y*.0010,2.7))
    for i in range(7):h+=a*(1-abs(noise.noise(p))*2)**2;a*=.47;p=p*2.06+V((1.7,9.2,3))
    return(x,y,-10+h*430*ss(0,.8,v)*(.8+.3*math.sin(x*.0013+2)))
grid('mt',460,190,mh,MT.m)
HZ=[]
def haze(m,d0):
    o=[x for x in m.node_tree.nodes if x.type=='OUTPUT_MATERIAL'][0];t=m.node_tree;src=o.inputs[0].links[0].from_socket;c=t.nodes.new('ShaderNodeCameraData');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=30;mr.inputs['From Max'].default_value=d0;mr.inputs['To Max'].default_value=.66;t.links.new(c.outputs['View Distance'],mr.inputs[0]);e=t.nodes.new('ShaderNodeEmission');mm=t.nodes.new('ShaderNodeMixShader');t.links.new(mr.outputs[0],mm.inputs[0]);t.links.new(src,mm.inputs[1]);t.links.new(e.outputs[0],mm.inputs[2]);t.links.new(mm.outputs[0],o.inputs[0]);HZ.append(e)
haze(MT.m,3600)
for m in NW+NR+LF+[NDL,DR.m]:haze(m,900)
# ================= дождь: период 24 кадра
RN=Mat('rain');_e=RN.n('Emission');_e.inputs[0].default_value=(.75,.83,1,1);_t=RN.n('BsdfTransparent');_m=RN.n('MixShader');_m.inputs[0].default_value=.3;_o=[x for x in RN.t.nodes if x.type=='OUTPUT_MATERIAL'][0];RN.l(_t.outputs[0],_m.inputs[1]);RN.l(_e.outputs[0],_m.inputs[2]);RN.l(_m.outputs[0],_o.inputs[0]);RAINF=_m.inputs[0];RAINE=_e.inputs[1]
RP=7.2;RAIN=[]
def rain(n,bx,w,ln,zt,sd):
    r=random.Random(sd);vs=[];fs=[]
    for i in range(n):
        x,y,z=r.uniform(*bx[0]),r.uniform(*bx[1]),r.uniform(0,RP)
        for k in range(zt):
            zz=z+k*RP;l=ln*r.uniform(.7,1.1);i0=len(vs);vs+=[(x-w,y,zz),(x+w,y,zz),(x+w+l*.12,y,zz+l),(x-w+l*.12,y,zz+l)];fs.append((i0,i0+1,i0+2,i0+3))
    me=bpy.data.meshes.new('rn');me.from_pydata(vs,[],fs);o=obj('rn',me,RN.m);o.visible_shadow=False;o.visible_glossy=False;o.visible_diffuse=False;RAIN.append(o)
rain(900,((1,12),(-8.6,-3)),.0012,.36,2,1);rain(3600,((-9,14),(-3,9)),.0026,.42,2,2)
SPL=[]
rs=random.Random(9);SPM=plain('spl','#dfe8f5',Roughness=.1,Emission_Color=(.8,.88,1,1),Emission_Strength=.25)
for f in range(24):
    vs=[];fs=[]
    for i in range(1900):
        u,v=rs.uniform(-GX,GX),rs.uniform(0,SL);c=F(u,v,.13);age=rs.random()
        for j in range(4):
            a=rs.uniform(0,6.28);d=.012+.05*age;p=c+V((math.cos(a)*d,math.sin(a)*d,.05*math.sin(age*3)*rs.uniform(.5,1.2)));s=rs.uniform(.0010,.0028);k=len(vs);vs+=[p+V((s,0,0)),p+V((0,s,0)),p+V((-s,0,0)),p+V((0,-s,0)),p+V((0,0,s*1.3)),p-V((0,0,s))];fs+=[(k,k+1,k+4),(k+1,k+2,k+4),(k+2,k+3,k+4),(k+3,k,k+4),(k+1,k,k+5),(k+2,k+1,k+5),(k+3,k+2,k+5),(k,k+3,k+5)]
    me=bpy.data.meshes.new('sp');me.from_pydata(vs,[],fs);o=obj('spl',me,SPM);o.hide_render=True;SPL.append(o)
# ================= свет
sun=bpy.data.lights.new('sun','SUN');sun.angle=.009;so_=bpy.data.objects.new('sun',sun);C.objects.link(so_);so_.rotation_mode='QUATERNION'
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;wt=W.node_tree;bg=[n for n in wt.nodes if n.type=='BACKGROUND'][0]
tcw=wt.nodes.new('ShaderNodeTexCoord');sz=wt.nodes.new('ShaderNodeSeparateXYZ');wt.links.new(tcw.outputs['Generated'],sz.inputs[0])
def wr(st):
    r=wt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for q,(p,c) in zip(e,st):q.position=p;q.color=lin(c)
    wt.links.new(sz.outputs['Z'],r.inputs[0]);return r
def clouds(sc,p0,p1,rot):
    n=wt.nodes.new('ShaderNodeTexNoise');m=wt.nodes.new('ShaderNodeMapping');m.inputs['Scale'].default_value=sc;m.inputs['Location'].default_value=rot;wt.links.new(tcw.outputs['Generated'],m.inputs[0]);wt.links.new(m.outputs[0],n.inputs['Vector']);n.inputs['Detail'].default_value=11;n.inputs['Roughness'].default_value=.6;n.inputs['Distortion'].default_value=.4;c=wt.nodes.new('ShaderNodeValToRGB');c.color_ramp.elements[0].position=p0;c.color_ramp.elements[1].position=p1;wt.links.new(n.outputs[0],c.inputs[0]);return c
def mixc(f,a,b):m=wt.nodes.new('ShaderNodeMixRGB');wt.links.new(f,m.inputs[0]);wt.links.new(a,m.inputs[1]);
def mx_(f,a,b):
    m=wt.nodes.new('ShaderNodeMixRGB')
    for s,x in zip(m.inputs,(f,a,b)):
        if isinstance(x,(int,float)):s.default_value=x
        elif isinstance(x,tuple):s.default_value=x
        else:wt.links.new(x,s)
    return m
GD=wr([(0,'#ffd9ae'),(.07,'#f6d3b6'),(.18,'#bccce2'),(.4,'#7fa5d6'),(1,'#3f73bd')]);cl1=clouds((1.6,1.6,7),.48,.74,(3,1,0));dayc=mx_(cl1.outputs[0],GD.outputs[0],lin('#ffe9d6'))
ST_=wr([(0,'#6d7684'),(.1,'#4d5768'),(.35,'#333d4e'),(1,'#1d2532')]);cl2=clouds((2.4,2.4,5),.35,.75,(7,4,2));stc=mx_(cl2.outputs[0],ST_.outputs[0],lin('#141a26'));MXW=mx_(0.,dayc.outputs[0],stc.outputs[0]);wt.links.new(MXW.outputs[0],bg.inputs[0])
RIM=bpy.data.lights.new('rim','AREA');RIM.size=9;RIM.color=(.62,.76,1);_ro=bpy.data.objects.new('rim',RIM);C.objects.link(_ro);_ro.location=(-9,7,15);_ro.rotation_mode='QUATERNION';_ro.rotation_quaternion=(V((0,-2,4))-_ro.location).to_track_quat('-Z','Y');_ro.visible_camera=False
INL=[]
for x in(-HX+1.6,-HX+4.2,HX-3.6,HX-1.3):
    l=bpy.data.lights.new('in','POINT');l.shadow_soft_size=.25;l.color=lin('#ffbd78')[:3];o=bpy.data.objects.new('in',l);C.objects.link(o);o.location=(x,-HW+1.5,2.2);INL.append((l,95))
for x in(HX-5.15,HX-2.05):
    l=bpy.data.lights.new('wl','POINT');l.shadow_soft_size=.05;l.color=lin('#ffb468')[:3];o=bpy.data.objects.new('wl',l);C.objects.link(o);o.location=(x,-HW-.42,2.0);INL.append((l,26))
for x in(-3,2.6):
    l=bpy.data.lights.new('in2','POINT');l.shadow_soft_size=.2;l.color=lin('#ffbd78')[:3];o=bpy.data.objects.new('in2',l);C.objects.link(o);o.location=(HX-1.2,x,2.1);INL.append((l,60))
# ================= камера
cam=bpy.data.cameras.new('c');cam.clip_end=9000;cam.clip_start=.01;co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co;cam.sensor_fit='VERTICAL';cam.sensor_height=36;cam.dof.use_dof=True;co.rotation_mode='QUATERNION'
LG=math.log
P0=(V((9.6,-11.2,2.0)),V((1.0,-1.2,4.9)),25,LG(11),5.6);P1=(V((9.9,-12.2,6.9)),V((1.0,-1.6,4.35)),27,LG(12.5),8)
if not STILL:
    cM=V(CAS.translation)
    P2=(F(MU+.13,TV-.235,TH+.235),F(MU-.022,TV-.045,TH-.01),36,LG(.33),6.3)
    P3=(F(U1+3.2,.25,2.5),F(U1-.75,2.35,.22),31,LG(4.4),5.6)
    SP=F(su,sv,SCH);P4=(F(su+.045,sv-.115,SCH+.072),F(su+.003,sv-.004,SCH-.012),52,LG(.18),7.1)
    P5=(V((9.3,-10.6,4.1)),V((1.7,-2.2,2.75)),30,LG(10.5),5.6)
    PZ=[P1,P2,P3,P4,P5]
LEN_=[101,44,44,48,43];STT=[0,101,145,189,237];LAST=279
def go(a,b,s,q_=1.):
    ta,tb=a[1],b[1];va,vb=a[0]-ta,b[0]-tb;t=ta.lerp(tb,1-(1-s)**q_ if q_>0 else s**-q_);q=va.normalized().rotation_difference(vb.normalized());d=Qn().slerp(q,s)@va.normalized();L=math.exp(mix(LG(va.length),LG(vb.length),s));return t+d*L,t,math.exp(mix(LG(a[2]),LG(b[2]),s)),mix(a[3],b[3],s),mix(a[4],b[4],s)
def EI(t):t=cl(t);return t*t*(3-2*t)*.35+(1-(1-t)**2.6)*.65   # вступление
def camn(n):
    if n<=100:return go(P0,P1,EI(n/100) if n else 0)
    n=min(n,LAST);k=max(j for j in range(5) if STT[j]<=n);s=E5((n-STT[k]+1)/LEN_[k]);return go(PZ[k-1],PZ[k],s,{1:1.8,2:-1.7,3:2.4,4:-2.8}.get(k,1.))
def storm(n):return ss(238,264,n)
def setcam(n,f):
    p,t,fl,fd,fs=camn(n);sh=0
    for i in range(0):pass
    if 78<n<100:sh=.02*math.exp(-abs(n-87)*.35)*math.sin(n*2.6)
    co.location=p+V((0,0,sh));co.rotation_quaternion=(t-p).to_track_quat('-Z','Y')
    if f is not None:
        for a in('location','rotation_quaternion'):co.keyframe_insert(a,frame=f)
    cam.lens=fl;cam.dof.focus_distance=math.exp(fd);cam.dof.aperture_fstop=fs
def light(n):
    q=storm(n);d=1-q;az=math.radians(mix(-84,-74,cl(n/240)));el=math.radians(mix(15,21,cl(n/100)));di=V((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)));so_.rotation_quaternion=di.to_track_quat('Z','Y');sun.color=(1,.70,.42);sun.energy=9.5*d**2+.0001
    MXW.inputs[0].default_value=q;bg.inputs[1].default_value=mix(.62,1.25,q);RIM.energy=520*q+.001
    for e in HZ:e.inputs[0].default_value=[mix(a,b,q) for a,b in zip(lin('#e6cfc0'),lin('#59636f'))];e.inputs[1].default_value=mix(.80,.42,q)
    for l,e in INL:l.energy=e*(.10+.90*ss(240,256,n))
    LIT.b.inputs['Emission Strength'].default_value=mix(.25,5,ss(240,256,n))
    for w in WET:w.default_value=ss(243,262,n)
    ra=ss(240,258,n);RAINF.default_value=.34*ra;RAINE.default_value=.42
    for o in RAIN:o.hide_render=ra<=0
    for i,o in enumerate(SPL):o.hide_render=not(ra>.25 and n%24==i)
    for c in CUTV:c.default_value=1. if 149<=n<=211 else 0.
    S.view_settings.exposure=mix(.12,.85,q)+.45*ss(203,222,n)*(1-ss(237,248,n))
def setup(n):
    co.animation_data_clear()
    for k in(-1,0,1):setcam(max(0,min(NF,n+k)),n+k)
    for o in RAIN:
        o.animation_data_clear()
        for k in(-1,0,1):o.location=(0,0,-1-((n%24)+k)*RP/24*1.0);o.keyframe_insert('location',frame=n+k)
        for fc_ in(getattr(o.animation_data.action,'fcurves',[]) if o.animation_data and o.animation_data.action and hasattr(o.animation_data.action,'fcurves') else []):
            for kp in fc_.keyframe_points:kp.interpolation='LINEAR'
    S.frame_set(n);p,t,fl,fd,fs=camn(n);cam.lens=fl;cam.dof.focus_distance=math.exp(fd);cam.dof.aperture_fstop=fs;light(n)
    if not STILL:
        if 189<=n<237:s=E5((n-188)/48);cam.dof.focus_distance=(SP-co.location).length if s>.3 else math.exp(fd)
    bpy.context.view_layer.update()
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.max_bounces=5;cy.diffuse_bounces=2;cy.glossy_bounces=2;cy.transmission_bounces=3;cy.transparent_max_bounces=10;cy.sample_clamp_indirect=3;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.blur_glossy=1
S.render.use_persistent_data=True;S.render.use_motion_blur=True;S.render.motion_blur_shutter=.35;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.image_settings.file_format='PNG'
if STILL:
    w,h=map(int,A_[1].split('x'));cy.samples=int(A_[2]);out=A_[4];os.makedirs(out,exist_ok=True);S.render.resolution_x=w;S.render.resolution_y=h;S.render.use_motion_blur=False
    light(60);S.view_settings.exposure=.55;cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;cam.lens=33;p=V((13.2,-17.2,7.2));t=V((-.3,-.6,2.55));co.location=p;co.rotation_quaternion=(t-p).to_track_quat('-Z','Y');cam.dof.focus_distance=20;cam.dof.aperture_fstop=11;S.frame_set(1)
    hs=[[x for x in bpy.data.materials[n].node_tree.nodes if x.type=='HUE_SAT'][0] for n in('roof','trim')]
    SH=[a[5:] for a in A_ if a.startswith('shot=')]
    if SH:
        k=SH[0];p,t,fl=dict(a=((-14.5,-13.5,4.6),(-.4,-.8,3.2),36),b=((4.5,-16.5,2.3),(.2,-.5,3.3),32),c=((12.5,-14.5,5.2),(.6,-1.,3.1),36),d=((HX+2.6,-11.2,2.1),(HX-3.3,-3.6,2.15),33))[k];co.location=V(p);co.rotation_quaternion=(V(t)-V(p)).to_track_quat('-Z','Y');cam.lens=fl;cam.dof.focus_distance=(V(t)-V(p)).length-2;cam.dof.aperture_fstop=4
        if k in 'cd':light(262);S.view_settings.exposure=1.0
        for o in RAIN+SPL:o.hide_render=True
        if k in 'cd':
            for w_ in WET:w_.default_value=.7
        for q in hs:q.inputs['Color'].default_value=lin(COL[A_[3]])
        S.render.filepath=f'{out}/{k}.png';bpy.ops.render.render(write_still=True);print('S',k);sys.exit()
    for c in A_[3].split(','):
        p_=f'{out}/{c}{round(LX*100):04d}.png'
        if os.path.exists(p_):continue
        for q in hs:q.inputs['Color'].default_value=lin(COL[c])
        S.render.filepath=p_;bpy.ops.render.render(write_still=True)
    print('S',LX,flush=True)
elif __name__=='__main__':
    w,h=map(int,A_[1].split('x'));cy.samples=int(A_[2]);cy.use_light_tree=False;out=A_[4];S.render.resolution_x=w;S.render.resolution_y=h;os.makedirs(out,exist_ok=True)
    if A_[3]=='check':
        import json;from bpy_extras.object_utils import world_to_camera_view as w2;I_=SF.inverted();bad=[];pr=None;D=[]
        for n in range(0,0):
            p=camn(n)[0];q=I_@p
            if (q.z<.15 and n<189 or q.z<.03) and abs(q.x)<GX and 0<q.y<SL:bad.append((n,round(q.z,3)))
        print('внутри крыши:',bad);TT={}
        for n in[120+i/2 for i in range(140)]:
            S.frame_set(int(n),subframe=n%1);setcam(n,None);bpy.context.view_layer.update();mw=cs_.matrix_world;pt=[w2(S,co,mw@V(c)) for c in((-.027,.013,.0372),(.027,.013,.0372),(.027,-.021,.0372),(-.027,-.021,.0372))]
            if min(q[2] for q in pt)>0 and n<=176:TT[int(n) if n==int(n) else n]=[[round(q[0],5),round(1-q[1],5)] for q in pt]
        json.dump(TT,open('/home/claude/krov/tag60.json','w'));print(len(TT),TT.get(144));sys.exit()
    for n in[int(x) for x in A_[3].split(',')]:
        p=f'{out}/{n:03d}.png'
        if os.path.exists(p):continue
        t=time.time();setup(n);S.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',n,round(time.time()-t,1),flush=True)
