# Силуэты в SVG: места на стене первого экрана и линейка «в одном масштабе»
import sys,json,re; sys.path.insert(0,'/home/claude/inst/m3d'); import numpy as np,cv2,wall as W,tool as T
from sdfwall import INNER,Ry
def vf(t,k=.3):
    vs,fs=[],[]
    for p in T.plist(t):
        if t=='perf' and p['name'] in INNER: continue
        v,f,n=T.process(t,p,max(300,int(p['web']*k)),1.5,cos=.82,agg=5.); vs.append(v); fs.append(f)
    return vs,fs
def path(m,ppm,ox,oy,eps,mina,dec=1):
    ct,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); d=''; n=0
    for c in ct:
        if cv2.contourArea(c)<mina: continue
        a=cv2.approxPolyDP(c,eps,True)[:,0].astype(float); a=np.stack([a[:,0]/ppm+ox,a[:,1]/ppm+oy],1); n+=len(a); p=None; s=''
        for x,y in a:
            x,y=round(x,dec),round(y,dec); s+=(f'M{x:g} {y:g}' if p is None else (f'l{round(x-p[0],dec):g} {round(y-p[1],dec):g}')); p=(x,y)
        d+=s+'z'
    return re.sub(r' -','-',d),n
out={}
# стена
Rx=lambda a:np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])
ppm=2.; X0,Y0,WW,HH=-1000,-620,1900,1240; H={}
for t,E,cx,cy,g,r in (('perf',Ry(np.pi/2),0,0,6,7),('grinder',Ry(-1.36)@Rx(np.pi/2),302,-205,6,7),('breaker',np.eye(3),620,40,7,8)):
    vs,fs=vf(t); m=W.soft(W.mask_tris(vs,fs,E,ppm,WW,HH,-X0+cx,Y0+HH-cy),g,ppm,r); d,n=path(m,ppm,X0,-(Y0+HH),1.1,60); H[t]=d; print('стена',t,n,len(d))
out['wall']=H
# линейка, мм
L={}
for t in ('perf','breaker','grinder','gen','mixer','welder','vac','plate','heater','laser','comp','ladder','scaf'):
    vs,fs=vf(t); E=np.eye(3) if t!='grinder' else Rx(-.35); A=np.concatenate(vs)@E.T; lo,hi=A.min(0),A.max(0); w,h=hi[0]-lo[0],hi[2]-lo[2]; q=min(2.,1100/max(w,h)); pad=6
    m=W.mask_tris(vs,fs,E,q,w+2*pad/q,h+2*pad/q,-lo[0]+pad/q,hi[2]+pad/q); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)); d,n=path(m,q,-pad/q,-pad/q,.9,24,0); L[t]=dict(w=round(float(w)),h=round(float(h)),d=d); print(t,round(w),round(h),n,len(d))
out['line']=L; json.dump(out,open('/home/claude/inst/src/sil.json','w'),separators=(',',':')); import os; print(os.path.getsize('/home/claude/inst/src/sil.json')//1024,'КБ')
# человек в каске, 1750 мм, для масштаба
def human():
    q=.5; w,h=760,1750; yy,xx=np.mgrid[0:int(h*q),0:int(w*q)].astype(np.float32)/q; x=xx-w/2; y=h-yy
    def cap(ax,ay,bx,by,r1,r2):
        px,py=x-ax,y-ay; ex,ey=bx-ax,by-ay; t=np.clip((px*ex+py*ey)/(ex*ex+ey*ey),0,1); return np.hypot(px-ex*t,py-ey*t)-(r1+(r2-r1)*t)
    def sm(a,b,k): u=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-u*u*k*.25
    d=np.hypot(x*1.12,(y-1575))-92 # голова
    d=np.minimum(d,np.maximum(np.hypot(x*.9,y-1628)-118,-(y-1622))); d=np.minimum(d,np.maximum(np.abs(x-6)-150,np.abs(y-1628)-11)) # каска
    d=sm(d,cap(0,1500,0,1420,52,60),30); b=cap(-118,1360,118,1360,70,70); b=sm(b,cap(-70,1300,-62,960,112,96),60); b=sm(b,cap(70,1300,62,960,112,96),60); d=sm(d,b,40)
    d=sm(d,cap(-192,1340,-250,1080,56,46),26); d=sm(d,cap(-250,1080,-236,850,46,38),20); d=sm(d,cap(192,1340,262,1100,56,46),26); d=sm(d,cap(262,1100,236,860,46,38),20)
    d=np.minimum(d,cap(-236,830,-232,790,44,40)); d=np.minimum(d,cap(236,840,232,800,44,40))
    d=sm(d,cap(-78,930,-104,480,98,72),30); d=sm(d,cap(78,930,104,480,98,72),30); d=sm(d,cap(-104,480,-116,90,72,56),20); d=sm(d,cap(104,480,116,90,72,56),20)
    f=np.maximum(np.minimum(cap(-116,40,-178,34,52,40),cap(116,40,178,34,52,40)),-y+2); d=sm(d,f,18); return ((d<0)*255).astype(np.uint8),q
m,q=human(); m=cv2.resize(cv2.GaussianBlur(m,(0,0),1.2),None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); m=((m>127)*255).astype(np.uint8); xs=np.where(m.any(0))[0]; m=m[:,xs[0]:xs[-1]+1]; d,n=path(m,2*q,0,0,1.3,30,0); J=json.load(open('/home/claude/inst/src/sil.json')); J['line']['man']=dict(w=round(m.shape[1]/(2*q)),h=1750,d=d); json.dump(J,open('/home/claude/inst/src/sil.json','w'),separators=(',',':')); print('человек',n,J['line']['man']['w'])
