# Дом 7.8 x 12 м. Пол первого этажа z=0, земля z=-.3
import bpy,bmesh,math,random,sys,os,time,json
import numpy as np
from mathutils import Vector as V,Matrix as M,Quaternion as Qn,noise
random.seed(5);RG=np.random.default_rng(5)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;C=S.collection;S.render.fps=30
from mats import *
GZ=-.3;HW=3.9;HL=12.;Z2=3.25;EZ=5.05;SL=.93;RID=EZ+HW*SL
def E(t):t=cl(t);return 1-(1-t)**3*(1+3*t)
def isl(m,lo,hi,sat=(.9,1.1)):   # разброс тона у каждого элемента
    g=m.n('NewGeometry').outputs['Random Per Island'];hs=m.n('HueSaturation');r=m.n('MapRange');r.inputs['To Min'].default_value=lo;r.inputs['To Max'].default_value=hi;m.l(g,r.inputs[0]);m.l(r.outputs[0],hs.inputs['Value'])
    src=m.b.inputs['Base Color'];
    if src.links:m.l(src.links[0].from_socket,hs.inputs['Color'])
    else:hs.inputs['Color'].default_value=src.default_value
    m.l(hs.outputs[0],src);return m
def nz(m,sc,det=5,ro=.6,geo=False):
    n=m.n('TexNoise',i_Scale=sc,i_Detail=det,i_Roughness=ro);m.l(m.n('NewGeometry').outputs['Position'] if geo else m.n('TexCoord').outputs['Object'],n.inputs['Vector']);return n.outputs[0]
def rough(n,cs,sc,bs,bump=.4,d=.004,r=.85,**k):
    m=Mat(n,Roughness=r,**k);a=nz(m,sc,8,.65);m.l(m.ramp(a,[(p,lin(c)) for p,c in cs]),m.b.inputs['Base Color']);m.bump(nz(m,bs,6,.7),bump,d);return m
BLOCK=isl(rough('block',[(.3,'#c9c8c2'),(.7,'#dddcd6')],3,90,.5,.004),.9,1.06)
def brickmat():
    m=Mat('brick',Roughness=.82);g=m.n('NewGeometry').outputs['Random Per Island'];c=m.ramp(g,[(0,lin('#b9a489')),(.25,lin('#d3c2a8')),(.5,lin('#c4b299')),(.75,lin('#ddd0ba')),(1,lin('#a89076'))]);n=nz(m,38,6,.7);mx=m.n('MixRGB',blend_type='MULTIPLY');mx.inputs[0].default_value=.55;m.l(c,mx.inputs[1]);m.l(m.ramp(n,[(.32,(.62,.58,.54)),(.55,(1,1,1))]),mx.inputs[2]);m.l(mx.outputs[0],m.b.inputs['Base Color']);m.bump(nz(m,160,6,.75),.55,.003);return m
BRICK=brickmat();MORT=rough('mort',[(.3,'#8f8a82'),(.7,'#a8a39a')],20,200,.5,.003,.95)
WOOL=isl(rough('wool',[(.3,'#a8924e'),(.7,'#cdb66c')],6,240,1,.012,1),.92,1.06)
XPS=isl(rough('xps',[(.3,'#d9772f'),(.7,'#e8894a')],6,300,.3,.002,.8),.95,1.04)
CONC=rough('conc',[(.3,'#8b8984'),(.5,'#a19f99'),(.72,'#b5b3ad')],1.6,70,.35,.004)
GRAV=rough('grav',[(.3,'#6d6860'),(.5,'#99938a'),(.7,'#c0bab0')],26,60,1,.03,.95)
def larch(ax,nm):
    m=Mat(nm,Roughness=.55);co=m.n('NewGeometry').outputs['Position'];g=m.n('NewGeometry').outputs['Random Per Island'];mp=m.n('Mapping');sc=[14,14,14];sc[ax]=.9;mp.inputs['Scale'].default_value=sc;m.l(co,mp.inputs[0]);cx=m.n('CombineXYZ');mu=m.n('Math',operation='MULTIPLY');mu.inputs[1].default_value=90;m.l(g,mu.inputs[0])
    for i in range(3):m.l(mu.outputs[0],cx.inputs[i])
    m.l(cx.outputs[0],mp.inputs['Location']);n=m.n('TexNoise',i_Scale=1.5,i_Detail=8,i_Roughness=.65,i_Distortion=.8);m.l(mp.outputs[0],n.inputs['Vector']);m.l(m.ramp(n.outputs[0],[(.3,lin('#5f3a1f')),(.48,lin('#94602f')),(.7,lin('#b98147'))]),m.b.inputs['Base Color']);m.bump(n.outputs[0],.3,.004);return isl(m,.72,1.2)
LAR=larch(2,'larchv');LAH=larch(0,'larchh');LAY=larch(1,'larchy')
PINE=rough('pine',[(.35,'#c29a62'),(.6,'#dcb985')],5,60,.2,.003,.7)
ROOF=isl(Mat('roof',Base_Color=lin('#2b2e31'),Metallic=.75,Roughness=.42),.92,1.08)
BLK=plain('blk','#1b1c1e',Roughness=.4,Metallic=.5);WHT=plain('wht','#ebe8e1',Roughness=.6)
INW=rough('inw',[(.3,'#e6e1d6'),(.7,'#efebe2')],2,60,.08,.002,.85)
OAK=wood('oak','#8a6440','#b48a5c','#caa577',1,1,.4,rnd=False)
BRASS=plain('brass','#c79a55',Metallic=1,Roughness=.28)
STEEL=plain('steel','#b9b7b2',Metallic=1,Roughness=.25)
REB=rough('rebar',[(.3,'#5b3626'),(.7,'#8a5a3c')],30,200,.4,.002,.7)
def glass():
    m=Mat('glass');t=m.n('BsdfTransparent');t.inputs[0].default_value=(.86,.9,.9,1);g=m.n('BsdfGlossy');g.inputs['Roughness'].default_value=.015;f=m.n('Fresnel');f.inputs[0].default_value=1.55;a=m.n('Math',operation='MULTIPLY');a.inputs[1].default_value=1.7;m.l(f.outputs[0],a.inputs[0]);x=m.n('MixShader');m.l(a.outputs[0],x.inputs[0]);m.l(t.outputs[0],x.inputs[1]);m.l(g.outputs[0],x.inputs[2]);o=[q for q in m.t.nodes if q.type=='OUTPUT_MATERIAL'][0];m.l(x.outputs[0],o.inputs[0]);return m.m
GLASS=glass()
def Mm(m):return m.m if hasattr(m,'m') else m
# ---------- рой: много элементов одной сеткой, движение считаем сами
def unit(bev):
    b=bmesh.new();bmesh.ops.create_cube(b,size=1)
    if bev:bmesh.ops.bevel(b,geom=b.edges[:],offset=bev,segments=1,affect='EDGES')
    b.verts.ensure_lookup_table();v=np.array([x.co[:] for x in b.verts]);f=[[q.index for q in p.verts] for p in b.faces];b.free();return v,f
U0=unit(0)
GR={}
def grp(n):
    if n not in GR:
        o=bpy.data.objects.new(n,None);C.objects.link(o);GR[n]=o
    return GR[n]
def rotm(ax,an):   # (N,3),(N,) -> (N,3,3)
    ax=ax/np.linalg.norm(ax,axis=1,keepdims=True);x,y,z=ax.T;c,s=np.cos(an),np.sin(an);k=1-c
    return np.stack([np.stack([c+x*x*k,x*y*k-z*s,x*z*k+y*s],1),np.stack([y*x*k+z*s,c+y*y*k,y*z*k-x*s],1),np.stack([z*x*k-y*s,z*y*k+x*s,c+z*z*k],1)],1)
SW=[]
class Swarm:
    def __init__(s,n,mat,cen,size,g=None,t0=None,dur=9,start=None,spin=None,R0=None,bev=0,peel=None):
        s.c=np.array(cen,float);N=len(s.c);s.N=N;s.sz=np.array(size,float)*np.ones((N,3));s.bev=bev
        if bev:
            v,f=unit(.5);sg=np.sign(v);  # фаска одинаковая в метрах
            v0,f0=unit(.1);h=.5;mx=np.isclose(abs(v0),.5);b0=np.where(mx[None],np.sign(v0)[None]*s.sz[:,None]/2,np.sign(v0)[None]*(s.sz[:,None]/2-bev))
            s.v,s.f=b0,f0
        else:s.v=U0[0][None]*s.sz[:,None];s.f=U0[1]
        if R0 is not None:s.v=np.einsum('nij,nkj->nki',R0,s.v)
        k=s.v.shape[1];me=bpy.data.meshes.new(n);fs=[[a+i*k for a in q] for i in range(N) for q in s.f];me.from_pydata((s.v+s.c[:,None]).reshape(-1,3),[],fs);me.materials.append(Mm(mat));s.o=bpy.data.objects.new(n,me);C.objects.link(s.o)
        if g:s.o.parent=grp(g)
        s.va=me.attributes.new('velocity','FLOAT_VECTOR','POINT') if t0 is not None or peel is not None else None
        s.t0=None if t0 is None else np.array(t0,float)*np.ones(N);s.dur=dur;s.st=None if start is None else np.array(start,float)*np.ones((N,3));s.ax=RG.normal(size=(N,3));s.an=RG.uniform(-1,1,N)*(spin or 0);s.peel=peel;s.last=None;SW.append(s)
    def at(s,n):
        P=s.c.copy();an=np.zeros(s.N);k=np.ones(s.N)
        if s.t0 is not None:
            t=np.clip((n-s.t0)/s.dur,0,1);e=1-(1-t)**2.4;P+=s.st*(1-e)[:,None];an+=s.an*(1-e);k=(t>0)*1.
        if s.peel is not None:
            q=s.peel(n,s);P+=q[1];an+=q[2]
            if len(q)>3:k=k*q[3]
        v=s.v*k[:,None,None]
        if np.any(an):v=np.einsum('nij,nkj->nki',rotm(s.ax,an),v)
        P=np.where(k[:,None]>0,P,[0,60,-40]);return v+P[:,None]
    def set(s,n):
        if s.va is None:return
        key=(0 if s.t0 is None else round(float(np.clip(n,s.t0.min(),s.t0.max()+s.dur+.6)),3),None if s.peel is None else s.peel(n,s)[0])
        if key==s.last:return
        s.last=key;a=s.at(n);w=(s.at(n+.5)-s.at(n-.5))*30;w[np.abs(w).max(axis=(1,2))>900]=0
        s.o.data.vertices.foreach_set('co',a.reshape(-1).astype(np.float32));s.va.data.foreach_set('vector',w.reshape(-1).astype(np.float32));s.o.data.update()
def obj(n,me,mat=None,g=None):
    o=bpy.data.objects.new(n,me);C.objects.link(o)
    if mat:me.materials.append(Mm(mat))
    if g:o.parent=grp(g) if isinstance(g,str) else g
    return o
def box(n,x0,x1,y0,y1,z0,z1,mat,g=None,bev=0,seg=2):
    b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=(x1-x0,y1-y0,z1-z0),verts=b.verts)
    if bev:bmesh.ops.bevel(b,geom=b.edges[:],offset=bev,segments=seg,affect='EDGES')
    me=bpy.data.meshes.new(n);b.to_mesh(me);b.free()
    if bev:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=obj(n,me,mat,g);o.location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o
def poly(n,pts,d,mat,g=None):   # многоугольник pts, выдавленный вектором d
    b=bmesh.new();f=b.faces.new([b.verts.new(p) for p in pts]);r=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=d,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new(n);b.to_mesh(me);b.free();return obj(n,me,mat,g)
# ---------- проёмы: (стена) -> [(u0,u1,z0,z1)]
slope=lambda z:(RID-z)/SL     # полуширина под крышей на высоте z
OPF=[(-2.4,.9,.0,2.6),(1.5,2.7,.0,2.4)];OPL=[(4.2,6.6,.9,2.4),(8.4,10.8,.9,2.4)];OPB=[(-1.8,1.8,0,2.4)];OPR=[(1.2,2.4,.9,2.4)]
GW=2.4
def gabl(z0,z1):   # витраж второго этажа
    w=min(GW,slope(max(z0,Z2))-.95);return [(-w,w)] if z1>Z2+.02 and w>.05 else []
def courses(a0,a1,zs,h,L,gap,ops,clip=None,extra=None,seed=0):
    out=[]
    for r,z in enumerate(zs):
        lo,hi=a0,a1
        if clip:w=clip(z+h);lo,hi=max(lo,-w),min(hi,w)
        if hi-lo<.08:continue
        cut=[(u0,u1) for u0,u1,z0,z1 in ops if min(z+h,z1)-max(z,z0)>.34*h]+(extra(z,z+h) if extra else [])
        iv=[(lo,hi)]
        for c0,c1 in cut:iv=[q for a,b in iv for q in((a,min(b,c0)),(max(a,c1),b)) if q[1]-q[0]>.03]
        off=(r%2)*L/2
        for a,b in iv:
            k=math.floor((a-a0-off)/L)
            while a0+off+k*L<b-1e-6:
                p,q=max(a,a0+off+k*L),min(b,a0+off+(k+1)*L);k+=1
                if q-p>.03:out.append(((p+q)/2,z+h/2,q-p-gap,h-gap))
    return out
def wall(kind,face,th,zs,h,L,gap,ops,clip=None,extra=None):
    # face: наружная плоскость стены; возвращает центры и размеры
    a={'F':(-HW-face,HW+face),'B':(-HW-face,HW+face),'L':(-face+0*th,HL+face),'R':(-face,HL+face)}[kind]
    c=[];s=[]
    if kind in'LR':a=(a[0]+th,a[1]-th)
    for u,z,l,hh in courses(a[0],a[1],zs,h,L,gap,ops,clip,extra):
        if kind=='F':c.append((u,-face+th/2,z));s.append((l,th,hh))
        if kind=='B':c.append((u,HL+face-th/2,z));s.append((l,th,hh))
        if kind=='L':c.append((-HW-face+th/2,u,z));s.append((th,l,hh))
        if kind=='R':c.append((HW+face-th/2,u,z));s.append((th,l,hh))
    return c,s
NF=lambda z:False
# ---------- блоки
z1=[i*.3 for i in range(10)];z2=[Z2+i*.3 for i in range(6)];zg=[Z2+i*.3 for i in range(18)]
def fly(c,out=1.2,up=(1.6,3.6)):
    c=np.array(c);d=np.stack([np.sign(c[:,0])*RG.uniform(0,out,len(c)),np.where(c[:,1]<6,-1,1)*RG.uniform(0,out,len(c)),RG.uniform(*up,len(c))],1);return d
def tseq(c,a,b,z0,z1,j=2.5):c=np.array(c);return a+(b-a)*np.clip((c[:,2]-z0)/(z1-z0),0,1)+((c[:,0]+c[:,1])%7.)/7*3+RG.uniform(0,j,len(c))
c=[];s=[]
for k,o in(('F',OPF),('B',OPB),('L',OPL),('R',OPR)):a,b=wall(k,0,.3,z1,.3,.6,.006,o);c+=a;s+=b
Swarm('bl1',BLOCK,c,s,'G1',tseq(c,-4,24,0,3),8,fly(c),2.4,bev=.008)
c=[];s=[]
for k in'LR':a,b=wall(k,0,.3,z2,.3,.6,.006,[]);c+=a;s+=b
a,b=wall('F',0,.3,zg,.3,.6,.006,[],lambda z:slope(z),gabl);c+=a;s+=b
a,b=wall('B',0,.3,zg,.3,.6,.006,[(-.9,.9,Z2+.9,Z2+2.4)],lambda z:slope(z));c+=a;s+=b
Swarm('bl2',BLOCK,c,s,'G2',tseq(c,22,41,Z2,8.6),8,fly(c),2.4,bev=.008)
# ---------- утеплитель
def wool(zs,kinds):
    c=[];s=[]
    for k,o,cp,ex in kinds:a,b=wall(k,.11,.10,zs(k),.3,1.2,.004,o,cp,ex);c+=a;s+=b
    return c,s
zz=lambda a,h,n:[a+i*h for i in range(n)]
w1=wool(lambda k:zz(0,.3,10),[('F',OPF,None,None),('B',OPB,None,None),('L',OPL,None,None),('R',OPR,None,None)])
w2=wool(lambda k:zz(Z2-.25,.3,18 if k in'FB' else 7),[('F',[],lambda z:slope(z),gabl),('B',[(-.9,.9,Z2+.9,Z2+2.4)],lambda z:slope(z),None),('L',[],None,None),('R',[],None,None)])
# ---------- кирпич: каждый настоящий. Угол слева спереди умеет раскрываться
BH=.068;BL=.25;BF=.24;BT=.10
def corner(c):   # 0..1: чем ближе к углу и ниже, тем раньше снимается
    c=np.array(c);d=np.where(c[:,1]<0.02,c[:,0]+HW+BF,c[:,1]+BF);return d
PEEL={'v':0.}
def peelf(depth,lag,dist,seed):
    def fn(n,s):
        p=PEELT(n)
        if p<=0:return(0,0.,0.)
        d=corner(s.c)+.18*(s.c[:,2]-1.2)*.6;lim=depth;m=(d<lim)&(s.c[:,2]<2.95)
        front=s.c[:,1]<.02;t=np.clip(p*2.75-lag-np.clip(d/lim,0,1)*.7-(1-s.c[:,2]/3)*.35,0,1)*m;e=t*t*(3-2*t)
        rnd=(np.sin(s.c[:,0]*91+s.c[:,1]*57+s.c[:,2]*133)*.5+.5)
        o=np.zeros((s.N,3));o[:,1]=np.where(front,-1,-.25)*e*dist*(1+rnd);o[:,0]=np.where(front,-.55,-1)*e*dist*(1+rnd);o[:,2]=e*dist*(.5+rnd*1.1)
        return(round(p,4),o,e*(rnd-.5)*11,t<.999)
    return fn
def bricks(name,zs,ks,g,ta,tb,za,zb,peel=None):
    c=[];s=[]
    for k,o,cp,ex in ks:a,b=wall(k,BF,BT,zs(k),BH,BL,.009,o,cp,ex);c+=a;s+=b
    c=np.array(c);s=np.array(s);d=np.zeros_like(c);d[:,0]=np.where(abs(c[:,0])>HW+.1,np.sign(c[:,0]),0);d[:,1]=np.where(c[:,1]<0,-1,np.where(c[:,1]>HL,1,0));st=d*RG.uniform(.5,1.5,(len(c),1));st[:,2]=RG.uniform(-.2,.9,len(c))
    return Swarm(name,BRICK,c,s,g,tseq(c,ta,tb,za,zb,3),7,st,2.,bev=.003,peel=peel)
bz1=lambda k:zz(-.24,BH,48);bz2=lambda k:zz(-.24+48*BH,BH,82 if k in'FB' else 27)
inset=lambda ops,q=.0:[(a-q,b+q,z0-(.24 if z0==0 else 0),z1) for a,b,z0,z1 in ops]
k1=[('F',inset(OPF),None,None),('B',inset(OPB),None,None),('L',OPL,None,None),('R',OPR+[(3.8,10.2,-1,3.1)],None,None)]
k2=[('F',[],lambda z:slope(z)+.12,gabl),('B',[(-.9,.9,Z2+.9,Z2+2.4)],lambda z:slope(z)+.12,None),('L',[],None,None),('R',[],None,None)]
def mortar(B,name,g):
    s=Swarm(name,MORT,B.c,B.sz,g,B.t0,B.dur,B.st,0,peel=B.peel);L=np.where(B.sz[:,0:1]>B.sz[:,1:2],0,1)[:,0];z=B.sz.copy();z[np.arange(B.N),L]+=.009;z[:,2]+=.009;z[np.arange(B.N),1-L]-=.014
    s.v=U0[0][None]*z[:,None];s.ax,s.an=B.ax,B.an;s.last=None;return s
B1=bricks('br1',bz1,k1,'G1',30,56,-.2,3,peelf(2.15,0,6.5,0));mortar(B1,'mo1','G1')
B2=bricks('br2',bz2,k2,'G2',42,64,3,8.7);mortar(B2,'mo2','G2')
c,s=w1;Wo=Swarm('wo1',WOOL,c,s,'G1',tseq(c,20,38,0,3),8,fly(c,1.6,(.2,1.4)),2,bev=.012,peel=peelf(1.05,.55,6.5,1))
c,s=w2;Swarm('wo2',WOOL,c,s,'G2',tseq(c,38,50,3,8.6),8,fly(c,1.6,(.2,1.4)),2,bev=.012)
# ---------- фундамент, плиты
FD=[box('slab',-HW,HW,0,HL,-.3,-.06,CONC,'G0'),box('strF',-HW-.06,HW+.06,-.06,.5,-1.7,-.3,CONC,'G0',.01),box('strL',-HW-.06,-HW+.5,.5,HL,-1.7,-.3,CONC,'G0',.01),box('strR',HW-.5,HW+.06,.5,HL,-1.7,-.3,CONC,'G0'),box('strB',-HW,HW,HL-.5,HL+.06,-1.7,-.3,CONC,'G0')]
box('sandF',-HW-.5,HW+.5,-.5,.9,-1.95,-1.7,GRAV,'G0');box('sandL',-HW-.5,-HW+.9,.9,HL,-1.951,-1.7,GRAV,'G0')
xc=[];xs=[]
for i in range(3):
    for j in range(8):xc.append((-HW-.06-.04+.6+j*1.2-.5,-.11,-.55-i*.46+.0));xs.append((1.19,.1,.455))
    for j in range(10):xc.append((-HW-.11,.45+j*1.2,-.55-i*.46));xs.append((.1,1.19,.455))
xc=np.array(xc)
def px(n,s):
    p=PEELT(n)
    if p<=0:return(0,0.,0.)
    d=np.where(s.c[:,1]<0,s.c[:,0]+HW,s.c[:,1]);m=d<1.6;t=np.clip(p*2.4-.7-d*.3-(s.c[:,2]+1.5)*.0,0,1)*m;e=t*t*(3-2*t);o=np.zeros((s.N,3));f=s.c[:,1]<0;o[:,0]=np.where(f,-.5,-1)*e*6.5;o[:,1]=np.where(f,-1,-.4)*e*6.5;o[:,2]=e*4;return(round(p,4),o,e*2.4,t<.999)
Swarm('xps',XPS,xc,xs,'G0',peel=px,bev=.004)
# арматура торчит из ленты на углу
FL1=box('fl1',-HW+.3,HW-.3,.3,HL-.3,-.06,0,OAK,'G1');None
HX,HY0,HY1=1.95,3.45,6.3   # проём над лестницей
for n_,x0,x1,y0,y1,a_,b_2,m_ in(('ce1',-HW+.3,HW-.3,.3,HL-.3,2.9,2.96,INW),('pl2',-HW,HW,0,HL,3.0,Z2-.05,CONC),('fl2',-HW+.3,HW-.3,.3,HL-.3,Z2-.05,Z2,OAK)):
    for q in((x0,x1,y0,HY0),(x0,x1,HY1,y1),(x0,HX,HY0,HY1),(HW-.3,x1,HY0,HY1)):
        if q[1]-q[0]>.01:box(n_,*q,a_,b_2,m_,'P2')
box('rl',HX-.04,HX,HY0,HY1,Z2+.92,Z2+.97,BLK,'I2');box('rl',HX-.04,HW-.3,HY0-.04,HY0,Z2+.92,Z2+.97,BLK,'I2')
for i in range(17):box('rl',HX-.03,HX-.01,HY0+i*.178,HY0+.018+i*.178,Z2,Z2+.92,BLK,'I2')
for i in range(9):box('rl',HX+.05+i*.19,HX+.068+i*.19,HY0-.03,HY0-.01,Z2,Z2+.92,BLK,'I2')
# внутренняя штукатурка
def inn(g,z0,z1,ops,gab=False):
    e=.302;x0,x1,y0,y1=-HW+e,HW-e,e,HL-e
    def pl(kind,ops):
        a0,a1=(x0,x1) if kind in'FB' else(y0,y1);us=sorted({a0,a1,*[q for o in ops for q in o[:2]]});zs=sorted({z0,z1,*[q for o in ops for q in o[2:] if z0<q<z1]})
        for a,b in zip(us,us[1:]):
            for c_,d in zip(zs,zs[1:]):
                if any(o[0]<=a+1e-6 and o[1]>=b-1e-6 and o[2]<=c_+1e-6 and o[3]>=d-1e-6 for o in ops):continue
                if kind=='F':box('i',a,b,y0,y0+.015,c_,d,INW,g)
                if kind=='B':box('i',a,b,y1-.015,y1,c_,d,INW,g)
                if kind=='L':box('i',x0,x0+.015,a,b,c_,d,INW,g)
                if kind=='R':box('i',x1-.015,x1,a,b,c_,d,INW,g)
    for k,o in zip('FBLR',ops):pl(k,o)
inn('I1',0,2.9,[OPF,OPB,OPL,OPR]);inn('I2',Z2,EZ,[[(-GW,GW,Z2,EZ)],[(-.9,.9,Z2+.9,Z2+2.4)],[],[]])
def part(g,x0,x1,y0,y1,z0,z1):box('pt',x0,x1,y0,y1,z0,z1,INW,g)
# ---------- комнаты: первый этаж
CL=lambda n,c:rough(n,[(.3,c),(.7,c)],8,420,.5,.003,.95,Sheen_Weight=.5)
SOF=CL('sof','#5d6b5a');SO2=CL('so2','#8b4a32');BED=CL('bed','#e6e1d8');BE2=CL('be2','#46586a');RUGm=CL('rug','#cfc4b0');RU2=CL('ru2','#8d98a0')
STN=rough('stn',[(.35,'#3b3a39'),(.6,'#56534f')],4,90,.1,.002,.35)
b_=lambda g,x,y,w,d,z,h,m,bv=.03:box('f',x-w/2,x+w/2,y-d/2,y+d/2,z,z+h,m,g,bv,3)
def sofa(g,x,y,z,w,m,rot=0):
    e=bpy.data.objects.new('sofa',None);C.objects.link(e);e.parent=grp(g);e.location=(x,y,z);e.rotation_euler.z=rot
    for a in((0,0,w,.95,.12,.3),(0,.38,w,.22,.12,.72),(-w/2+.1,0,.2,.95,.12,.5),(w/2-.1,0,.2,.95,.12,.5),(-w/4+.05,-.08,w/2-.14,.72,.42,.14),(w/4-.05,-.08,w/2-.14,.72,.42,.14)):
        q=b_(g,*a[:4],a[4],a[5],m,.06);q.parent=e
def bed(g,x,y,z,m,rot=0,w=1.7):
    e=bpy.data.objects.new('bed',None);C.objects.link(e);e.parent=grp(g);e.location=(x,y,z);e.rotation_euler.z=rot
    for a,mm in(((0,0,w,2.1,.1,.22),LAH),((0,0,w-.06,2.0,.32,.24),BED),((0,-.35,w+.04,1.35,.46,.13),m),((0,1.08,w+.2,.12,.1,1.05),SOF),((-w/4,.68,w/2-.14,.42,.55,.14),BED),((w/4,.68,w/2-.14,.42,.55,.14),BED)):
        q=b_(g,*a[:4],a[4],a[5],mm,.05);q.parent=e
b_('I1',-.75,2.6,3.0,2.6,.0,.02,RUGm,.008);sofa('I1',-.75,3.6,0,2.7,SOF);b_('I1',-.75,2.2,1.1,.7,.28,.06,LAH,.01);b_('I1',-.75,2.2,.5,.4,0,.28,BLK,.01);sofa('I1',-2.75,1.9,0,1.2,SO2,math.pi/2)
part('I1',-HW+.3,-1.2,6.95,7.07,0,2.9);part('I1',.2,HW-.3,6.95,7.07,0,2.9);part('I1',1.15,1.27,4.6,6.95,0,2.9)
b_('I1',-.6,5.6,2.3,.95,.0,.88,LAH,.01);b_('I1',-.6,5.6,2.5,1.1,.88,.05,STN,.01)
for i in range(3):b_('I1',-1.4+i*.8,4.85,.4,.4,.62,.05,SO2,.02);b_('I1',-1.4+i*.8,4.85,.05,.05,0,.62,BLK,.005)
b_('I1',-3.25,5.55,.62,2.6,0,.88,WHT,.01);b_('I1',-3.25,5.55,.66,2.64,.88,.04,STN,.01)
for i in range(13):box('st',2.0,3.55,2.6+i*.28,2.88+i*.28,0,.23*(i+1),OAK,'I1')
bed('I1',-2.1,9.9,0,BE2,math.pi/2);part('I1',.2,.32,7.07,HL-.3,0,2.9);b_('I1',2.2,10.3,1.0,2.2,0,.75,LAH,.02);b_('I1',2.2,9.2,.5,.5,0,.45,SO2,.05);b_('I1',2.2,8.3,1.6,.7,0,.55,WHT,.08)
# второй этаж
for y_ in(5.4,8.4):poly('pt',[(-HW+.3,y_,Z2),(1.2,y_,Z2),(1.2,y_,EZ+.7),(-2.55,y_,EZ+.7),(-HW+.3,y_,EZ-.05)],(0,.12,0),INW,'I2')
part('I2',1.2,1.32,4.2,HL-.3,Z2,EZ+.7)
b_('I2',-.7,2.9,3.4,2.6,Z2,.02,RU2,.008);bed('I2',-.7,3.9,Z2,BE2,0,1.9);b_('I2',-2.2,4.6,.5,.45,Z2,.5,LAH,.02);b_('I2',.8,4.6,.5,.45,Z2,.5,LAH,.02);b_('I2',2.9,2.2,.7,1.9,Z2,.8,WHT,.02);sofa('I2',-2.4,1.5,Z2,1.2,SO2,math.pi/2)
bed('I2',-2.2,7.0,Z2,SO2,math.pi/2,1.2);b_('I2',-.3,7.0,1.4,1.8,Z2,.02,RUGm,.008);b_('I2',.6,7.9,.6,1.0,Z2,.75,LAH,.02)
b_('I2',-2.6,10.4,.85,1.9,Z2,.58,WHT,.12);b_('I2',-.6,11.3,1.5,.5,Z2+.1,.7,LAH,.02);b_('I2',2.6,10.4,1.4,1.8,Z2,.75,LAH,.02)
# ---------- окна
def win(g,kind,u0,u1,z0,z1,nv=1,sill=True,door=False):
    y=-.02 if kind=='F' else HL+.02;d=.07;f=.055
    def bx(a,b,c_,e,m,dd=d,off=0):
        if kind=='F':return box('w',a,b,-.05+off,-.05+off+dd,c_,e,m,g,.004,1)
        if kind=='B':return box('w',a,b,HL-.02+off,HL-.02+off+dd,c_,e,m,g,.004,1)
        if kind=='L':return box('w',-HW-.05+off,-HW-.05+off+dd,a,b,c_,e,m,g,.004,1)
        return box('w',HW-.02+off,HW-.02+off+dd,a,b,c_,e,m,g,.004,1)
    bx(u0,u0+f,z0,z1,BLK);bx(u1-f,u1,z0,z1,BLK);bx(u0,u1,z0,z0+f,BLK);bx(u0,u1,z1-f,z1,BLK)
    for i in range(1,nv):x=u0+(u1-u0)*i/nv;bx(x-f/2,x+f/2,z0,z1,BLK)
    bx(u0+.03,u1-.03,z0+.03,z1-.03,GLASS,.012,.03)
    # откосы закрывают слои стены
    J=.21;q=.03
    if kind=='F':
        for a,b,c_,e in((u0-q,u0+.004,z0-.02,z1+q),(u1-.004,u1+q,z0-.02,z1+q),(u0,u1,z1-.004,z1+q)):box('j',a,b,-BF-.015,.0,c_,e,BLK,g)
    if kind=='L':
        for a,b,c_,e in((u0-q,u0+.004,z0-q,z1+q),(u1-.004,u1+q,z0-q,z1+q),(u0,u1,z1-.004,z1+q),(u0-.04,u1+.04,z0-q,z0+.004)):box('j',-HW-BF-.015,-HW,a,b,c_,e,BLK,g)
win('W1','F',*OPF[0],3)
for o in OPL:win('W1','L',*o,2)
win('W1','B',*OPB[0],2);win('W1','R',*OPR[0]);win('W2','B',-.9,.9,Z2+.9,Z2+2.4,2)
# витраж под крышей
gz=lambda x:RID-(abs(x)+.95)*SL
P=[(-GW,-.02,Z2+.02),(GW,-.02,Z2+.02),(GW,-.02,gz(GW)),(0,-.02,gz(0)),(-GW,-.02,gz(GW))];poly('gg',[(x*.99,y,z) for x,y,z in P],(0,.012,0),GLASS,'W2')
def beam(a,b,w,d,m,g,y=-.05):   # брус вдоль отрезка в плоскости фасада
    a=V((a[0],0,a[1]));b=V((b[0],0,b[1]));t=(b-a).normalized();n=V((-t.z,0,t.x))*w/2;return poly('bm',[V((0,y,0))+q for q in(a-n,b-n,b+n,a+n)],(0,d,0),m,g)
for x in(-GW+.03,-.8,.8,GW-.03):beam((x,Z2),(x,gz(x)),.06,.08,BLK,'W2')
beam((-GW,Z2+.03),(GW,Z2+.03),.06,.08,BLK,'W2')
for sg in(-1,1):beam((sg*GW,gz(GW)-.0),(0,gz(0)),.07,.08,BLK,'W2')
beam((-GW,Z2+1.05),(GW,Z2+1.05),.05,.08,BLK,'W2')
# портал из лиственницы вокруг витража
for sg in(-1,1):beam((sg*(GW+.0),gz(GW)+.02),(0,gz(0)+.02),.10,.34,BLK,'W2',-.30);beam((sg*(GW+.02),Z2-.02),(sg*(GW+.02),gz(GW)+.02),.08,.34,BLK,'W2',-.30)
beam((-GW-.05,Z2-.03),(GW+.05,Z2-.03),.09,.34,BLK,'W2',-.30)
# дверь
DR=bpy.data.objects.new('door',None);C.objects.link(DR);DR.parent=grp('W1');DR.location=(2.66,-.10,0)
dd=[]
for i in range(9):q=box('db',-1.12+i*.1244+.002,-1.12+(i+1)*.1244-.002,-.035,.035,.03,2.34,LAR,None,.004);q.parent=DR
u0,u1,_,z=OPF[1]
for a,b,c_,e in((u0-.03,u0+.045,-.02,z+.03),(u1-.045,u1+.03,-.02,z+.03),(u0,u1,z-.045,z+.03)):box('dj',a,b,-BF-.015,.0,c_,e,BLK,'W1',.004,1)
def cyl(n,r,h,mat,loc,ax='Z',g=None,seg=48,bev=0):
    b=bmesh.new();bmesh.ops.create_cone(b,cap_ends=True,segments=seg,radius1=r,radius2=r,depth=h)
    if bev:bmesh.ops.bevel(b,geom=[e for e in b.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6],offset=bev,segments=3,affect='EDGES')
    me=bpy.data.meshes.new(n);b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[len(p.vertices)<9 for p in me.polygons]);o=obj(n,me,mat,g);o.location=loc
    if ax=='Y':o.rotation_euler.x=math.pi/2
    if ax=='X':o.rotation_euler.y=math.pi/2
    return o
for q in(cyl('h1',.014,1.1,BLK,(-.90,-.085,1.15),'Z',DR,32,.003),cyl('h2',.009,.05,BLK,(-.90,-.06,.72),'Y',DR),cyl('h3',.009,.05,BLK,(-.90,-.06,1.58),'Y',DR)):pass
# ---------- крыша
RP=EZ-.02;TH=math.atan(SL);UX=math.cos(TH);UZ=math.sin(TH);LS=(HW+.45)/UX
def RY(a):c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
rc=[];rs=[];rr=[];rt=[];rst=[]
def onroof(sg,u,y,h):   # u по скату от конька, h над плоскостью стропил
    return(sg*(u*UX+h*UZ),y,RID+.10-u*UZ+h*UX)
def rf(name,mat,items,g,a,b,dur,st,spin,bev):
    c=[onroof(sg,u,y,h) for sg,u,y,h,_ in items];s=[q[4] for q in items];R=np.array([RY(q[0]*TH) for q in items]);t=np.array([a+(b-a)*(q[2]/HL)+(0 if q[0]<0 else 2.5) for q in items])+RG.uniform(0,2,len(items))
    d=np.array([st(q) for q in items]);return Swarm(name,mat,c,s,g,t,dur,d,spin,R0=R,bev=bev)
rf('raft',PINE,[(sg,LS/2,.0+i*.6,-.02,(LS,.07,.2)) for sg in(-1,1) for i in range(21)],'GR',38,50,8,lambda q:(q[0]*2.4,0,3.4),1.2,.006)
rf('lath',PINE,[(sg,.15+j*.42,1.5+k*3,.10,(.09,2.99,.035)) for sg in(-1,1) for j in range(int(LS/.42)) for k in range(4)],'GR',44,54,7,lambda q:(q[0]*1.2,RG.uniform(-1,1),2.4),1.5,.003)
PW=.5;ny=int((HL+.9)/PW);yy=lambda i:-.45+PW*(i+.5)
rf('pan',ROOF,[(sg,LS/2,yy(i),.150,(LS,PW-.004,.016)) for sg in(-1,1) for i in range(ny+0)],'GR',49,61,9,lambda q:(q[0]*3.2,0,2.6),.7,0)
rf('seam',ROOF,[(sg,LS/2,yy(i)+PW/2,.172,(LS,.018,.045)) for sg in(-1,1) for i in range(ny)],'GR',52,64,8,lambda q:(q[0]*1.0,0,1.4),0,.003)
XX=[box('ridge',-.13,.13,-.47,HL+.47,RID+.245,RID+.275,ROOF,'GT',.01)]
def trim(y0,d,mat,h0,h1,ext=0):
    for sg in(-1,1):
        a=onroof(sg,-.1,0,h0);b=onroof(sg,LS+ext,0,h0);c_=onroof(sg,LS+ext,0,h1);e=onroof(sg,-.1,0,h1);poly('tr',[(p[0],y0,p[2]) for p in(a,b,c_,e)],(0,d,0),mat,'GT')
trim(-.50,.05,ROOF,-.16,.19);trim(HL+.45,.05,ROOF,-.16,.19)
for sg in(-1,1):
    a=onroof(sg,LS+.02,0,-.14);box('fas',min(a[0],a[0]+sg*.03),max(a[0],a[0]+sg*.03),-.5,HL+.5,a[2]-.05,a[2]+.27,ROOF,'GT')
    cyl('gut',.065,HL+1,ROOF,(a[0]+sg*.09,HL/2,a[2]+.12),'Y','GT')
# подшивка свеса лиственницей
rf('soff',LAY,[(sg,.06+j*.1205,-.235+.0,-.13,(.118,.46,.018)) for sg in(-1,1) for j in range(int(LS/.1205))],'GR',56,62,6,lambda q:(0,-1.2,-.4),1,0)
# мансардные окна
for y in(3.2,8.6):
    for u in(1.9,):
        for(du,dy,w,l,h,m) in((0,0,1.2,.9,.19,BLK),(0,0,1.08,.78,.20,GLASS)):
            q=box('sky',-w/2,w/2,-l/2,l/2,-.03,.03,m,'GT',.004,1);p=onroof(-1,u,y,h);q.location=p;q.rotation_euler=(0,-TH,0)
# ---------- пристройка: гараж из лиственницы
wc=[];ws=[]
X0,X1,Y0,Y1=HW+BF+.02,9.0,3.9,10.1
for x in np.arange(X0+.06,X1,.121):
    if not 5.15<x<8.15:wc.append((x,Y0,1.25));ws.append((.117,.03,3.1))
    else:wc.append((x,Y0,2.62));ws.append((.117,.03,.36))
for y in np.arange(Y0+.06,Y1,.121):wc.append((X1,y,1.25));ws.append((.03,.117,3.1))
Swarm('wing',LAR,wc,ws,'G1',44+np.array([q[0] for q in wc])*1.5,8,np.array([(0,-1.5,1.6)]*len(wc)),1.5)
box('wb',X0,X1-.03,Y0+.03,Y1,-.3,2.7,INW,'WB');box('wr',X0-.02,X1+.12,Y0-.14,Y1+.1,2.8,3.02,ROOF,'WB',.01)
for i in range(5):box('gd',5.17,8.13,Y0-.015,Y0+.03,-.27+i*.542,-.27+(i+1)*.542-.012,ROOF,'WB',.005,1)
# ---------- крыльцо, терраса, дорожка
PAV=isl(rough('pav',[(.3,'#8d8a84'),(.7,'#a9a69f')],5,120,.35,.003,.8),.86,1.1)
pc=[(-3.35+i*.61,-.62-j*.61,-.10) for i in range(12) for j in range(4)];Swarm('ter',PAV,pc,[(.6,.6,.12)]*len(pc),'GD',56+RG.uniform(0,8,len(pc)),7,np.array([(0,-1,1.6)]*len(pc)),1.2,bev=.006)
box('tb',-3.6,3.6,-2.72,-.3,-.34,-.17,CONC,'GD')
pc=[(1.9+.06*math.sin(j*1.7),-3.25-j*.74,-.265) for j in range(16)];Swarm('path',PAV,pc,[(1.6,.62,.09)]*len(pc),None,58+np.arange(16)*.5,6,np.array([(0,0,1.2)]*16),1,bev=.008)
pc=[(5.3+i*.9+.0,Y0-.6-j*.62,-.275) for i in range(4) for j in range(22)];Swarm('drv',PAV,pc,[(.89,.61,.08)]*len(pc),None,54+np.arange(len(pc))%22*.4,6,np.array([(0,0,1.)]*len(pc)),1,bev=.006)
# светильники
LMP=[];EM=[]
def lampm(n,c,e):m=Mat(n);m.b.inputs['Emission Color'].default_value=lin(c);m.b.inputs['Base Color'].default_value=lin(c);EM.append((m.b.inputs['Emission Strength'],e));return m
LE=lampm('led','#ffca8a',9)
def pt(loc,e,r,c='#ffc07a',g=None,ty='POINT',sz=1):
    l=bpy.data.lights.new('p',ty);l.color=lin(c)[:3]
    if ty!='AREA':l.shadow_soft_size=r
    else:l.size=sz
    o=bpy.data.objects.new('p',l);C.objects.link(o);o.location=loc;o.visible_camera=False
    if g:o.parent=grp(g)
    LMP.append((l,e));return o
for x in(1.18,3.02):
    cyl('wl',.045,.26,BLK,(x,-BF-.07,1.98),'Z','W1',32,.004);cyl('we',.038,.004,LE,(x,-BF-.07,1.849),'Z','W1');cyl('we',.038,.004,LE,(x,-BF-.07,2.111),'Z','W1')
    for z,up in((1.82,0),(2.14,1)):
        q=pt((x,-BF-.07,z),26,.03,g='W1',ty='SPOT');q.data.shadow_soft_size=.03;q.data.spot_size=1.5;q.data.spot_blend=.8;q.rotation_euler=(math.pi if up else 0,0,0)
# ---------- земля с вырезом под угол фундамента
PX0,PX1,PY0,PY1=-8.2,-.6,-3.9,5.0
LAWN=Mat('lawn',Roughness=1);_a=nz(LAWN,.35,8,.7,True);LAWN.l(LAWN.ramp(_a,[(.3,lin('#4d5626')),(.5,lin('#667033')),(.7,lin('#848248'))]),LAWN.b.inputs['Base Color']);LAWN.bump(nz(LAWN,60,8,.8,True),1,.05)
def hgt(x,y):
    r=max(0,math.hypot(x*.9,(y-5)*.8)-15);return GZ+(.0009*r*r if y>0 else -.0012*r*r)*1.0+min(1,r/20)*1.6*noise.noise(V((x*.03,y*.03,2)))
def gridz(n,xs,ys,skip,mat):
    vs=[(x,y,hgt(x,y)) for y in ys for x in xs];w=len(xs);fs=[(j*w+i,j*w+i+1,(j+1)*w+i+1,(j+1)*w+i) for j in range(len(ys)-1) for i in range(w-1) if not skip((xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2)];me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));return obj(n,me,mat)
inpit=lambda x,y:PX0<x<PX1 and PY0<y<PY1
xs=sorted({*np.linspace(-90,90,91).round(2),PX0,PX1,-HW,HW});ys=sorted({*np.linspace(-45,190,118).round(2),PY0,PY1,0.})
gridz('gnd',xs,ys,inpit,LAWN)
SOIL=Mat('soil',Roughness=1);sp=SOIL.n('SeparateXYZ');SOIL.l(SOIL.n('NewGeometry').outputs['Position'],sp.inputs[0]);ad=SOIL.n('Math',operation='MULTIPLY_ADD');ad.inputs[1].default_value=.35;SOIL.l(nz(SOIL,2.4,8,.7,True),ad.inputs[0]);SOIL.l(sp.outputs['Z'],ad.inputs[2]);mr=SOIL.n('MapRange');mr.inputs['From Min'].default_value=-2.2;mr.inputs['From Max'].default_value=.1;SOIL.l(ad.outputs[0],mr.inputs[0]);c1=SOIL.ramp(mr.outputs[0],[(0,lin('#8d7a5e')),(.35,lin('#a08a68')),(.42,lin('#7d6546')),(.74,lin('#6b5236')),(.8,lin('#38291b')),(1,lin('#2c2015'))]);mx=SOIL.n('MixRGB',blend_type='MULTIPLY');mx.inputs[0].default_value=.6;SOIL.l(c1,mx.inputs[1]);SOIL.l(SOIL.ramp(nz(SOIL,22,8,.75,True),[(.35,(.45,.42,.4)),(.6,(1,1,1))]),mx.inputs[2]);SOIL.l(mx.outputs[0],SOIL.b.inputs['Base Color']);SOIL.bump(nz(SOIL,14,9,.8,True),1,.06)
def wallp(n,a,b,seg=60):   # неровная стенка раскопа
    a=V(a);b=V(b);t=(b-a);nn=V((-t.y,t.x,0)).normalized();vs=[];zs=np.linspace(GZ,-2.4,26)
    for j,z in enumerate(zs):
        for i in range(seg+1):
            p=a+t*i/seg;k=.09*(noise.noise(V((p.x*2.3,p.y*2.3,z*2.3)))+.5*noise.noise(V((p.x*7,p.y*7,z*7))))*min(1,j/2);vs.append((p.x+nn.x*k,p.y+nn.y*k,z))
    w=seg+1;fs=[(j*w+i,(j+1)*w+i,(j+1)*w+i+1,j*w+i+1) for j in range(25) for i in range(seg)];me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));return obj(n,me,SOIL)
wallp('p1',(PX0,PY0,0),(PX1,PY0,0));wallp('p2',(PX0,PY1,0),(PX0,PY0,0));wallp('p3',(PX1,PY0,0),(PX1,-.1,0),30);wallp('p4',(-HW-.1,PY1,0),(PX0,PY1,0),30);wallp('p5',(PX1,.45,0),(-HW+.45,.45,0),30)
box('pb',PX0,PX1,PY0,PY1,-2.4,-2.2,SOIL)
# пробка: пласт земли с газоном, уезжает в сторону
PLG=grp('PL')
for x0,x1,y0,y1 in((PX0,PX1,PY0,-.17),(PX0,-HW-.17,-.17,PY1)):
    q_=box('pg',x0+.0,x1,y0,y1,-2.15,GZ+.004,SOIL,'PL');q_.data.materials.append(Mm(LAWN))
    for f_ in q_.data.polygons:f_.material_index=1 if f_.normal.z>.5 else 0
# ---------- трава: куски газона
GRS=Mat('grass',Roughness=.6);g_=GRS.n('NewGeometry').outputs['Random Per Island'];GRS.l(GRS.ramp(g_,[(0,lin('#59682b')),(.4,lin('#78833a')),(.75,lin('#979650')),(1,lin('#b8a869'))]),GRS.b.inputs['Base Color']);tr=GRS.n('BsdfTranslucent');GRS.l(GRS.b.inputs['Base Color'].links[0].from_socket,tr.inputs[0]);ms=GRS.n('MixShader');ms.inputs[0].default_value=.4;GRS.l(GRS.b.outputs[0],ms.inputs[1]);GRS.l(tr.outputs[0],ms.inputs[2]);GRS.l(ms.outputs[0],[q for q in GRS.t.nodes if q.type=='OUTPUT_MATERIAL'][0].inputs[0])
def tuft(seed,n,h0,h1):
    r=random.Random(seed);vs=[];fs=[]
    for i in range(n):
        x,y=r.uniform(-.52,.52),r.uniform(-.52,.52);a=r.uniform(0,6.283);h=r.uniform(h0,h1);w=r.uniform(.002,.0042);b=r.uniform(.1,.6)*h;d=(math.cos(a),math.sin(a));p=(-d[1]*w,d[0]*w);k=len(vs)
        for t in(0,.5):vs+=[(x+d[0]*b*t*t+s*p[0]*(1-t*.4),y+d[1]*b*t*t+s*p[1]*(1-t*.4),h*t) for s in(-1,1)]
        vs.append((x+d[0]*b,y+d[1]*b,h*.94));fs+=[(k,k+1,k+3,k+2),(k+2,k+3,k+4)]
    me=bpy.data.meshes.new('tuft');me.from_pydata(vs,[],fs);me.materials.append(GRS.m);return me
TF=[tuft(i,2600,.035,.085) for i in range(3)];TT_=[tuft(9+i,420,.10,.30) for i in range(2)]
paved=lambda x,y:(-3.7<x<3.7 and -2.85<y<.0) or (-HW-.25<x<HW+.25 and -.25<y<HL+.3) or (X0-.2<x<X1+.2 and Y0-.2<y<Y1+.2) or (.95<x<2.85 and -14.9<y<-2.7) or (4.8<x<8.55 and -9.9<y<Y0)
ng=0
for ix in range(-19,20):
    for iy in range(-17,30):
        x,y=ix+.5,iy+.5
        if all(paved(x+a,y+b) for a in(-.45,.45) for b in(-.45,.45)):continue
        far=math.hypot(x+3,y+4)
        if far>19 and (ix+iy)%2:continue
        edge=any(paved(x+a,y+b) for a in(-.5,.5) for b in(-.5,.5))
        me=TF[(ix*7+iy*3)%3]
        if edge:   # обрезать по краю плитки
            b=bmesh.new();b.from_mesh(me);b.verts.ensure_lookup_table();kill=set()
            for f in b.faces:
                v=f.verts[0].co
                if paved(x+v.x,y+v.y):kill.add(f)
            bmesh.ops.delete(b,geom=list(kill),context='FACES');me=bpy.data.meshes.new('te');b.to_mesh(me);b.free()
        o=bpy.data.objects.new('gr',me);C.objects.link(o);o.location=(x,y,hgt(x,y));ng+=1
        if not edge:o.rotation_euler.z=random.choice((0,1,2,3))*math.pi/2
        if inpit(x,y):o.parent=PLG
        if not edge and noise.noise(V((x*.21,y*.21,7)))>.02 and math.hypot(x,y-3)>9.5:q=bpy.data.objects.new('gt',TT_[(ix+iy)%2]);C.objects.link(q);q.location=o.location;q.scale=(1,1,1.2)
print('grass',ng)
# ---------- деревья
TD='/home/claude/dom/kino/tree/'
def img(p,data=False):
    i=bpy.data.images.load(p,check_existing=True)
    if data:i.colorspace_settings.name='Non-Color'
    return i
def bark(k):
    m=Mat('bark_'+k,Roughness=.9);t=m.n('TexImage');t.image=img(TD+k+'_b_map.png');m.l(t.outputs[0],m.b.inputs['Base Color']);q=m.n('TexImage');q.image=img(TD+k+'_b_normalMap.png',1);nm=m.n('NormalMap');m.l(q.outputs[0],nm.inputs['Color']);m.l(nm.outputs[0],m.b.inputs['Normal']);return m.m
def leaf(k,cols):
    m=Mat('leaf_'+k,Roughness=.55);t=m.n('TexImage');t.image=img(TD+k+'_l_map.png');bw=m.n('RGBToBW');m.l(t.outputs[0],bw.inputs[0]);oi=m.n('ObjectInfo').outputs['Random'];g=m.n('NewGeometry').outputs['Random Per Island'];mx=m.n('MixRGB',blend_type='MULTIPLY');mx.inputs[0].default_value=1;m.l(m.ramp(g,[(i/(len(cols)-1),lin(c)) for i,c in enumerate(cols)]),mx.inputs[1]);m.l(m.ramp(bw.outputs[0],[(.0,(.25,.25,.25)),(.45,(1,1,1))]),mx.inputs[2]);m.l(mx.outputs[0],m.b.inputs['Base Color'])
    tr=m.n('BsdfTranslucent');m.l(mx.outputs[0],tr.inputs[0]);ms=m.n('MixShader');ms.inputs[0].default_value=.45;m.l(m.b.outputs[0],ms.inputs[1]);m.l(tr.outputs[0],ms.inputs[2]);tp=m.n('BsdfTransparent');m2=m.n('MixShader');gt=m.n('Math',operation='GREATER_THAN');gt.inputs[1].default_value=.5;m.l(t.outputs[1],gt.inputs[0]);m.l(gt.outputs[0],m2.inputs[0]);m.l(tp.outputs[0],m2.inputs[1]);m.l(ms.outputs[0],m2.inputs[2]);m.l(m2.outputs[0],[q for q in m.t.nodes if q.type=='OUTPUT_MATERIAL'][0].inputs[0]);return m.m
LF={'aspen':leaf('aspen',['#7d8a2c','#a89a2c','#c9a231','#d8b03c']),'pine':leaf('pine',['#2c4630','#3b5a3a','#4b6a45']),'bush':leaf('bush',['#55692f','#74803a','#8d8c42'])};BK={k:bark(k) for k in LF}
TR={}
for n in('aspenA','aspenB','aspenS','pineA','pineB','bush'):
    d=json.load(open(TD+n+'.json'));k=n.rstrip('ABS') if n!='bush' else n;ms=[]
    for p,mat in(('b',BK[k]),('l',LF[k])):
        q=np.array(d[p]['p']).reshape(-1,3);q=np.stack([q[:,0],-q[:,2],q[:,1]],1);uv=np.array(d[p]['u']).reshape(-1,2);ix=np.array(d[p]['i']).reshape(-1,3);me=bpy.data.meshes.new(n+p);me.from_pydata(q,[],ix.tolist());me.polygons.foreach_set('use_smooth',[p=='b']*len(ix));ul=me.uv_layers.new();ul.data.foreach_set('uv',uv[ix.reshape(-1)].reshape(-1));me.materials.append(mat);ms.append(me)
    TR[n]=(ms,max(d['b']['p'][1::3]))
def tree(n,x,y,h,rz=None):
    ms,H=TR[n];s=h/H
    for me in ms:o=bpy.data.objects.new(n,me);C.objects.link(o);o.location=(x,y,hgt(x,y)-.05);o.scale=(s*random.uniform(.92,1.08),s*random.uniform(.92,1.08),s);o.rotation_euler.z=random.uniform(0,6.28) if rz is None else rz
for a in(('aspenA',-9.2,6.5,8.6),('aspenB',-11.5,11,10.5),('aspenS',-7.6,13.8,6.2),('aspenB',12.6,3.0,8.8),('aspenA',11.8,13,10.5),('aspenS',10.6,-2.5,5.2),('pineB',-15,18,14),('pineA',-19,14,12),('pineB',15,24,14),('pineA',19,17,12),('pineA',-23,22,13)):tree(*a)
for x,y,h in((-4.9,1.2,.0),(-5.1,7.6,1.2),(-5.0,9.6,.9),(-4.7,11.6,1.3),(4.75,-.5,.9),(4.6,1.0,1.1),(4.7,2.4,.8)):
    if h:tree('bush',x,y,h)
r=random.Random(3)
for i in range(520):
    y=r.uniform(40,185);x=r.uniform(-1,1)*(20+y*.62)
    if noise.noise(V((x*.022,y*.03,4)))<.10+(.12 if abs(x-y*.35)<14 else 0):continue
    tree('pineA' if r.random()<.75 else 'pineB',x,y,r.uniform(6,11))
# ---------- предгорья и Алатау
HZ=[]
def haze(m,d0,mx):
    o=[x for x in m.t.nodes if x.type=='OUTPUT_MATERIAL'][0];src=o.inputs[0].links[0].from_socket;c=m.n('CameraData');mr=m.n('MapRange');mr.inputs['From Min'].default_value=60;mr.inputs['From Max'].default_value=d0;mr.inputs['To Max'].default_value=mx;m.l(c.outputs['View Distance'],mr.inputs[0]);e=m.n('Emission');mm=m.n('MixShader');m.l(mr.outputs[0],mm.inputs[0]);m.l(src,mm.inputs[1]);m.l(e.outputs[0],mm.inputs[2]);m.l(mm.outputs[0],o.inputs[0]);HZ.append(e)
def grid(n,nx,ny,fn,mat):
    vs=[fn(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)];fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)];me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));return obj(n,me,mat)
def ridged(x,y,sc,oct_,sd,gain=.5):
    p=V((x*sc+sd,y*sc,sd*.7));h=0;a=1;w=1
    for i in range(oct_):n=(1-abs(noise.noise(p))*1.9);n=n*n*w;w=cl(n*1.6);h+=a*n;a*=gain;p=p*2.03+V((1.7,9.2,3))
    return h
HL_=Mat('hill',Roughness=1);HL_.l(HL_.ramp(nz(HL_,.03,9,.7,True),[(.36,lin('#2f4030')),(.46,lin('#4d5a35')),(.6,lin('#8a8450')),(.75,lin('#9d9159'))]),HL_.b.inputs['Base Color']);HL_.bump(nz(HL_,.12,8,.75,True),1,3)
def hillf(u,v):
    x=(u-.5)*1500;y=170+v*560;h=ridged(x,y,.0035,5,8.2,.42);e=ss(0,.6,v);return(x,y,2+h*46*e*(.7+.3*math.sin(x*.006+2))+v*22)
grid('hills',260,110,hillf,HL_.m)
MT=Mat('mount',Roughness=1);ge=MT.n('NewGeometry');sn=MT.n('SeparateXYZ');MT.l(ge.outputs['Normal'],sn.inputs[0]);sz=MT.n('SeparateXYZ');MT.l(ge.outputs['Position'],sz.inputs[0]);nn=nz(MT,.012,10,.7,True);a1=MT.n('Math',operation='MULTIPLY_ADD');a1.inputs[1].default_value=.55;MT.l(nn,a1.inputs[0]);MT.l(sn.outputs['Z'],a1.inputs[2]);mz=MT.n('MapRange');mz.inputs['From Min'].default_value=130;mz.inputs['From Max'].default_value=620;mz.inputs['To Min'].default_value=-.34;mz.inputs['To Max'].default_value=.30;MT.l(sz.outputs['Z'],mz.inputs[0]);a2=MT.n('Math',operation='ADD');MT.l(a1.outputs[0],a2.inputs[0]);MT.l(mz.outputs[0],a2.inputs[1]);MT.l(MT.ramp(a2.outputs[0],[(.60,lin('#4d4c50')),(.70,lin('#6f6d70')),(.775,lin('#d3d9e2'))]),MT.b.inputs['Base Color']);MT.bump(nz(MT,.03,10,.75,True),1,14)
def mh(u,v):
    x=(u-.5)*5600;y=1150+v*2300;h=ridged(x,y,.00085,8,3.1,.47);e=ss(0,.7,v);return(x,y,-20+h*640*e*(.8+.3*math.sin(x*.0013+.6)))
grid('mt',620,250,mh,MT.m)
haze(HL_,2600,.62);haze(MT,5200,.80);haze(GRS,900,.4) if 0 else None
print('verts',sum(len(m.vertices) for m in bpy.data.meshes))
