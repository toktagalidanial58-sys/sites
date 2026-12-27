# Силуэты на стене → поле расстояний
import sys,json; sys.path.insert(0,'/home/claude/inst/m3d'); import numpy as np,cv2,tool as T,wall as W
def verts(t,skip=()):
    vs,fs=[],[]
    for p in T.plist(t):
        if p['name'] in skip: continue
        v,f,n=T.process(t,p,max(300,int(p['web']*.36)),1.,cos=.82,agg=5.); vs.append(v); fs.append(f)
    return vs,fs
INNER={'gearcase','spindle','spring','cylinder','piston','oring','striker','anvil','crank','armshaft','armcore','armwind','commut','fan','stator','statwind','brushes','carbon'}
Ry=lambda a:np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
if __name__=='__main__':
    ppm=2.; WW,HH=900,900; ox,oz=450,450; vs,fs=verts('perf',INNER); m=W.mask_tris(vs,fs,Ry(np.pi/2),ppm,WW,HH,ox,oz); m=W.soft(m,6,ppm,7)
    d=cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(255-m,cv2.DIST_L2,5); d=cv2.resize(d/ppm,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); cv2.imwrite('/home/claude/inst/web/sdf.png',np.clip(d/80*255+127.5,0,255).astype(np.uint8)); json.dump([-ox,oz-HH,WW,HH],open('/home/claude/inst/web/sdf.json','w')); print(d.shape)
