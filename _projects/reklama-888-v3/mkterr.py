import numpy as np,cv2,ctypes,time
n=1536;SX,SZ=64.,64. # world size; x -32..32, z 14..-50
rng=np.random.default_rng(4)
def nz(k,seed):
    r=np.random.default_rng(seed).random((k+3,k+3)).astype('f4');y,x=np.mgrid[:n,:n].astype('f4');return cv2.remap(r,x/n*k+1,y/n*k+1,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def warp(a,wx,wy):y,x=np.mgrid[:n,:n].astype('f4');return cv2.remap(a,x+wx,y+wy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
r=np.zeros((n,n),'f4');w=np.ones((n,n),'f4');amp=1.
for i,k in enumerate((4,8,17,34,68,137)):
    q=np.clip(1-np.abs(nz(k,20+i)*2-1),0,1);q=q**2.2;r+=q*w*amp;w=np.clip(q*1.7,0,1);amp*=.50
wx=(nz(5,71)-.5)*170;wy=(nz(5,72)-.5)*170;r=warp(r,wx,wy);r=(r-r.min())/(r.max()-r.min())
Z=14-np.linspace(0,SZ,n)[:,None]*np.ones((1,n));X=(np.linspace(-SX/2,SX/2,n)[None]*np.ones((n,1)));ss=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
wob=(nz(6,90)-.5)*5
E=.22*ss(4,-4,Z+wob)+1.2*ss(-5,-12,Z+wob)+2.35*ss(-10,-18.,Z+wob)*(1-.72*ss(-20.,-24.,Z))+5.2*ss(-28,-41,Z+wob)
h=(E*(.16+1.25*r)).astype('f4');h+=.10*nz(60,5)*ss(6,-2,Z)
L=ctypes.CDLL('./terr.so');P=lambda a:a.ctypes.data_as(ctypes.POINTER(ctypes.c_float));t=time.time()
cs=SX/n;hc=np.ascontiguousarray(h/cs*.045).astype('f4');L.erode.argtypes=[ctypes.POINTER(ctypes.c_float),ctypes.c_int,ctypes.c_int,ctypes.c_uint,ctypes.c_float];L.erode(P(hc),n,1500000,7,.35);h=hc*cs/.045;print('erode',time.time()-t,h.min(),h.max())
h=cv2.GaussianBlur(h,(0,0),.7).astype('f4');h=np.ascontiguousarray(h);sun=np.array([-.80,.30,.52]);sun/=np.linalg.norm(sun) # to the sun: left, low, a little behind the camera
sh=np.zeros_like(h);ao=np.zeros_like(h);L.bake.argtypes=[ctypes.POINTER(ctypes.c_float),ctypes.c_int]+[ctypes.c_float]*4+[ctypes.POINTER(ctypes.c_float)]*2;L.bake(P(h),n,cs,sun[0],sun[1],-sun[2],P(sh),P(ao));print('bake',time.time()-t)
cur=np.clip((h-cv2.GaussianBlur(h,(0,0),6))*3.2+.5,0,1)
np.savez('mesh/terr.npz',h=h,sh=(sh*255).astype('u1'),ao=(ao*255).astype('u1'),cu=(cur*255).astype('u1'),sun=sun,size=np.array([SX,SZ,14.]))
gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8/cs;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8/cs;nl=1/np.sqrt(1+gx*gx+gy*gy);d=np.clip((-gx*sun[0]+sun[1]+(gy)*sun[2]*1.)*nl,0,1)*sh;im=(d*.8+ao*.2);cv2.imwrite('p.jpg',cv2.resize((np.clip(im,0,1)**.5*255).astype('u1'),(700,700),interpolation=cv2.INTER_AREA),[1,85])
