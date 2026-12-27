# several scenes on one sheet: name times name times ...
python3 - "$@" <<'P' 2>&1 | grep -v Fontconfig
import sys,importlib,time
from eng import *
a=sys.argv[1:];ims=[];lab=[]
cols=int(a[0]);w=int(a[1]);i=2
while i<len(a):
    m,f=a[i].split('.');fn=getattr(importlib.import_module(m),f)
    for t in a[i+1].split(','):
        q=time.time();im=frame(float(t),fn);im=cv2.resize(im,(w,int(w*H/W)),interpolation=cv2.INTER_AREA);ims.append(im);print(t,round(time.time()-q,1),end=' ',flush=True)
    i+=2
print();r=[np.hstack(ims[i:i+cols]+[np.zeros_like(ims[0])]*max(0,cols-len(ims[i:i+cols]))) for i in range(0,len(ims),cols)];cv2.imwrite('p.jpg',np.vstack(r)[:,:,::-1],[1,88])
P
