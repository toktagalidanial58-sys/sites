import cv2,numpy as np,onnxruntime as ort
o=ort.SessionOptions();o.intra_op_num_threads=2;o.enable_cpu_mem_arena=False
S=ort.InferenceSession('m/u2.onnx',o);nm=S.get_inputs()[0].name
M=np.array([.485,.456,.406]);SD=np.array([.229,.224,.225])
def u2(im):
    x=cv2.resize(im,(320,320),interpolation=cv2.INTER_AREA)[:,:,::-1]/255.;x=((x-M)/SD).transpose(2,0,1)[None].astype('f4')
    r=S.run(None,{nm:x})[0][0,0];r=(r-r.min())/(r.max()-r.min());return cv2.resize(r,(im.shape[1],im.shape[0]))
EX={i:(0,0,0,0) for i in range(9)};EX[1]=(515,780,592,812);EX[7]=(0,690,20,800);t=[]
for i in range(1,9):
    im=cv2.imread(f'h{i}.png');a=cv2.imread(f'a{i}.png',0)/255.;H,W=a.shape
    f=im.astype('f4');b,g,r=f[...,0],f[...,1],f[...,2]
    blue=(b>r*1.35)&(b>60)&(b-r>30)
    blue=cv2.dilate(blue.astype('u1'),np.ones((3,3)))>0
    u=u2(im)
    base=(a>.9)&~blue
    y0,y1=520,1470
    fg=cv2.erode((base&(u>(.3 if i in(4,5) else .75))).astype('u1'),np.ones((7,7)))
    # largest comp
    n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(fg,np.ones((25,25))));k=1+np.argmax(s[1:,4]);fg=(l==k)&(fg>0)
    if i==5:
        hb=np.zeros_like(fg);hb[572:792,52:262]=1;fg=fg|(cv2.erode((base&hb).astype('u1'),np.ones((3,3)))>0)
    m=np.full((H,W),cv2.GC_BGD,'u1');near=cv2.dilate(fg.astype('u1'),np.ones((41,41)))>0
    m[near]=cv2.GC_PR_BGD;m[near&(a>.5)&~blue]=cv2.GC_PR_FGD;m[fg]=cv2.GC_FGD;m[blue]=cv2.GC_BGD;m[a<.05]=cv2.GC_BGD
    bg=np.zeros((1,65));fgm=np.zeros((1,65));cv2.grabCut(im,m,None,bg,fgm,4,cv2.GC_INIT_WITH_MASK)
    m[EX[i][1]:EX[i][3],EX[i][0]:EX[i][2]]=0
    q=((m==1)|(m==3)).astype('u1');q=cv2.morphologyEx(q,cv2.MORPH_OPEN,np.ones((5,5)))
    n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(q,np.ones((9,9))));q0=q;q=(l==1+np.argmax(s[1:,4])).astype('u1')*q0
    al=np.minimum(cv2.GaussianBlur(cv2.erode(q,np.ones((2,2))).astype('f4'),(0,0),1.1),1)
    al=np.where(cv2.dilate(q,np.ones((3,3)))>0,np.minimum(al*1.15,a),0).clip(0,1)
    cv2.imwrite(f'c{i}.png',(al*255).astype('u1'))
    A=al[...,None];t.append(cv2.resize((f*A+np.array([190,215,205])*(1-A)).astype('u1')[500:1480],(470,489)))
cv2.imwrite('sheet.jpg',np.vstack([np.hstack(t[:4]),np.hstack(t[4:])]))
