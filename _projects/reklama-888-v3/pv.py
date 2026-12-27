import sys,time,importlib
from eng import *
def sheet(fn,ts,out='p.jpg',cols=4,w=540,N=None):
    ims=[]
    for t in ts:
        a=time.time();im=frame(t,fn,N=N);ims.append(cv2.resize(im,(w,int(w*H/W)),interpolation=cv2.INTER_AREA));print(f'{t:.2f}: {time.time()-a:.2f}s',end='  ',flush=True)
    print();r=[np.hstack(ims[i:i+cols]+[np.zeros_like(ims[0])]*max(0,cols-len(ims[i:i+cols]))) for i in range(0,len(ims),cols)];cv2.imwrite(out,np.vstack(r)[:,:,::-1],[1,88])
if __name__=='__main__':
    m,f=sys.argv[1].split('.');fn=getattr(importlib.import_module(m),f);sheet(fn,[float(x) for x in sys.argv[2].split(',')],cols=int(sys.argv[3]) if len(sys.argv)>3 else 4,w=int(sys.argv[4]) if len(sys.argv)>4 else 480,N=int(sys.argv[5]) if len(sys.argv)>5 else None)
