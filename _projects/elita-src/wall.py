import cv2,numpy as np
I=cv2.imread('hall2.png');vx,vy=450,834
def samp(px,py): return cv2.remap(I,(px*2+.5).astype('f4'),(py*2+.5).astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def wall(X,z0,n=1500,h=780,P=4.55):
    z=z0+(np.arange(n)+.5)/n*P;y=-1.38+(np.arange(h)+.5)/h*2.38;Z,Y=np.meshgrid(z,y);return samp(vx+X*1000/Z,vy+Y*1000/Z)
L=wall(-.91,2.04);R=wall(.925,1.88)
def flat(Y,z0,P,n,w=700):
    z=z0+(np.arange(n)+.5)/n*P;x=-.92+(np.arange(w)+.5)/w*1.84;X,Z=np.meshgrid(x,z);return samp(vx+X*1000/Z,vy+Y*1000/Z)
F=flat(1,2.06,4.2,1300);C=flat(-1.38,2.06,3.5,1100)
for n,a in(('L',L),('R',R),('F',F),('C',C)): cv2.imwrite(f'tx{n}.png',a)
g=np.vstack([L,R]);f=np.hstack([cv2.rotate(F,0),cv2.rotate(C,0)]);cv2.imwrite('p.jpg',np.vstack([cv2.resize(g,(1200,1248)),cv2.resize(f,(1200,350))]))
