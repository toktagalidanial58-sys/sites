# Нарисованные места на стене первого экрана → поле расстояний
import sys,json; sys.path.insert(0,'/home/claude/inst/m3d'); import numpy as np,cv2,wall as W
from sdfwall import verts,INNER,Ry
from PIL import Image
X0,Y0,WW,HH=-1000,-620,1900,1240; ppm=1.6; RNG=56.
M=np.zeros((int(HH*ppm),int(WW*ppm)),np.uint8)
def put(t,E,cx,cy,grow=6,rnd=7,skip=()):
    global M; vs,fs=verts(t,skip); m=W.mask_tris(vs,fs,E,ppm,WW,HH,-X0+cx,Y0+HH-cy); M=np.maximum(M,W.soft(m,grow,ppm,rnd))
put('perf',Ry(np.pi/2),0,0,6,7,INNER)
Rx=lambda a:np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])
G=Ry(-1.36)@Rx(np.pi/2); put('grinder',G,302,-205)
put('breaker',np.eye(3),620,40,7,8)
d=(cv2.distanceTransform(M,cv2.DIST_L2,5)-cv2.distanceTransform(255-M,cv2.DIST_L2,5))/ppm; d=cv2.resize(d,None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA)
Image.fromarray(np.clip(d/RNG*255+127.5,0,255).astype(np.uint8)).save('/home/claude/inst/web/wall.webp',lossless=True,method=6,quality=100); json.dump([X0,Y0,WW,HH,RNG],open('/home/claude/inst/web/wall.json','w')); import os; print(d.shape,os.path.getsize('/home/claude/inst/web/wall.webp')//1024,'КБ')
