# новая постановка: у каждой сцены разгон и полная остановка камеры
import sys;A_=sys.argv[:];sys.argv=['x']
from film import *
import json,os,time
from bpy_extras.object_utils import world_to_camera_view as w2
def pose(f):p,t,fl,fd,fs=cat(f);return p,t,fl,fd,fs
S4=(KP+V((.035,-.235,.235)),KP+V((.010,-.034,.0)),50,math.log(.32),4.2)
PC=(V((-.10,-.86,1.10)),V((.115,.015,.36)),33,math.log(1.05),2.2)
PZ=[pose(60),pose(78),PC,pose(117),S4]
LEN=[75,30,40,40,54];ST=[0,75,105,145,185]   # первый кадр сцены
def E(t):t=cl(t);return 1-(1-t)**3*(1+3*t)     # плавный старт, быстрый ход, долгое торможение
def go(a,b,s,q_=1.):
    ta,tb=a[1],b[1];va,vb=a[0]-ta,b[0]-tb;t=ta.lerp(tb,1-(1-s)**q_);q=va.normalized().rotation_difference(vb.normalized());d=Qn().slerp(q,s)@va.normalized();L=math.exp(mix(math.log(va.length),math.log(vb.length),s))
    return t+d*L,t,math.exp(mix(math.log(a[2]),math.log(b[2]),s)),mix(a[3],b[3],s),mix(a[4],b[4],s)
def camn(n):
    if n<=74:c=n if n<=46 else 46+14*(1-(1-(n-46)/28)**2);return pose(max(0,c))
    k=max(j for j in range(5) if ST[j]<=n);return go(PZ[k-1],PZ[k],E((n-ST[k]+1)/LEN[k]),2.6 if k==4 else 1.)
def objt(n):
    if n<=74:return n
    if n<105:return 74+5.4*E((n-74)/30)
    if n<145:return 79.4+min(35,(n-104)*.95)
    if n<185:return 114.4+9.6*E((n-144)/40)
    return 124+.7*(n-184)
def night(n):return ss(147,172,n)
for o in(co,cam,W.node_tree,sun,so_,cam.dof):
    try:o.animation_data_clear()
    except Exception:pass
for m in CM+[MT]:m.t.animation_data_clear()
for l,_e in L_+AR:l.animation_data_clear()
for o in LL:o.data.animation_data_clear()
def setcam(n,f):
    p,t,fl,fd,fs=camn(n);sh=.012*math.exp(-abs(n-36)*.25)*math.sin(n*3) if n<=74 else 0
    hit=n-184-(HK-124)/.7
    if hit>0:sh+=.0018*math.exp(-hit*.4)*math.sin(hit*2.4)
    co.location=p+V((0,0,sh));co.rotation_quaternion=(t-p).to_track_quat('-Z','Y');cam.lens=fl;cam.dof.focus_distance=math.exp(fd);cam.dof.aperture_fstop=fs
    if n>=185:
        a=E((n-184)/54);cam.dof.focus_distance=mix(math.exp(PZ[3][3]),(KP+V((0,-.008,0))-p).length,ss(0,.5,a)) if a<.5 else (KP+V((0,-.008,0))-p).length
    if f is not None:
        for a in('location','rotation_quaternion'):co.keyframe_insert(a,frame=f)
def setup(n):
    o=objt(n);co.animation_data_clear()
    for k in(-1,0,1):setcam(max(0,min(238,n+k)),o+k)
    S.frame_set(int(o),subframe=o-int(o));setcam_l=camn(n)
    p,t,fl,fd,fs=setcam_l;cam.lens=fl;cam.dof.aperture_fstop=fs
    if n<185:cam.dof.focus_distance=math.exp(fd)
    else:
        a=E((n-184)/54);kd=(KP+V((0,-.008,0))-p).length;cam.dof.focus_distance=mix(math.exp(PZ[3][3]),kd,ss(0,.5,a))
    q=night(n);d=1-q;oo=min(o,80);el=math.radians(mix(2,13+4*ss(60,0,oo),d));az=math.radians(mix(-36,-23,ss(0,80,oo)))
    di=V((math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el)));so_.rotation_quaternion=di.to_track_quat('Z','Y');sun.energy=11*d**1.5
    bg.inputs[1].default_value=mix(.42,2.3,d);mxw.inputs[0].default_value=1-d
    for l,e in L_:l.energy=e*ss(152,168,n)+.001
    for x in LL:x.data.energy=26*ss(155,158,n)+.0005
    for l,e in AR:l.energy=e*ss(190,212,n)+.0001
    for w in WN:w.default_value=mix(.42,0,cl(d*1.4))
    for e in HZ:e.inputs[0].default_value=[mix(a,b,1-d) for a,b in zip(lin('#e9cdbb'),lin('#8a6a94'))];e.inputs[1].default_value=mix(.34,1.9,d)
    S.view_settings.exposure=mix(1.25,.75,ss(4,46,n))+.55*q
    bpy.context.view_layer.update()
w,h=map(int,A_[1].split('x'));cy.samples=int(A_[2]);out=A_[4];S.render.resolution_x=w;S.render.resolution_y=h;os.makedirs(out,exist_ok=True)
if A_[3]=='speed':
    pts=[V((-.9,1.3,.5)),V((.3,1.8,.8)),V((.12,.05,.43)),V((1.5,2.3,1.2)),V((.8,-.2,.02)),V((-.1,.2,.43)),V(KP)]
    pr=None;D=[]
    for n in range(239):
        setup(n);cur=[w2(S,co,p) for p in pts]
        if pr:
            v=[math.hypot((a[0]-b[0])*540,(a[1]-b[1])*960) for a,b in zip(cur,pr) if a[2]>.15 and -.1<a[0]<1.1 and -.1<a[1]<1.1];D.append(round(sum(v)/len(v),2) if v else -1)
        pr=cur
    for a,b in zip([44,75,105,145,185],[74,104,144,184,238]):print('SEG',a,b,D[a-1:b])
    T={}
    for n in range(200,239):
        setup(n);mw=TG.matrix_world;T[n]=[[round(q[0],5),round(1-q[1],5)] for q in(w2(S,co,mw@V(p)) for p in((.016,TW/2-.004,.0019),(TL+.0005,TW/2-.004,.0019),(TL+.0005,-TW/2+.004,.0019),(.016,-TW/2+.004,.0019)))]
    json.dump(T,open('/home/claude/kino/tag3.json','w'));sys.exit()
for n in[int(x) for x in A_[3].split(',')]:
    p=f'{out}/{n:03d}.png'
    if os.path.exists(p):continue
    t=time.time();setup(n);S.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',n,round(time.time()-t,1),flush=True)
