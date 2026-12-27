# one big frame: module.func time [y0 y1] -> p1.jpg
python3 - "$@" <<'P' 2>&1 | grep -v Fontconfig
import sys,importlib
from eng import *
m,f=sys.argv[1].split('.');im=frame(float(sys.argv[2]),getattr(importlib.import_module(m),f));a,b=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (0,1920);k=float(sys.argv[5]) if len(sys.argv)>5 else .6
im=im[a:b];cv2.imwrite('p1.jpg',cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)[:,:,::-1],[1,88])
P
