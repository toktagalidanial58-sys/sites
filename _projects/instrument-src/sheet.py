import sys,cv2,numpy as np
o,c,*f=sys.argv[1:]; c=int(c); i=[cv2.imread(x) for x in f]; h=min(x.shape[0] for x in i); i=[x[:h] for x in i]
while len(i)%c: i.append(np.zeros_like(i[0]))
i=[cv2.copyMakeBorder(x,0,8,0,8,cv2.BORDER_CONSTANT,value=(255,0,255)) for x in i]
cv2.imwrite(o,np.vstack([np.hstack(i[k:k+c]) for k in range(0,len(i),c)]),[1,86])
