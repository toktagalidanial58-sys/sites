import cv2,numpy as np,os,sys
C=340
for k in sys.argv[1].split(','):
    sh=np.zeros((C*6,C*6,4),np.uint8)
    for i in range(36):
        im=cv2.imread(f'/tmp/bl/ob/{k}_{i:02d}.png',-1);im=im if im.dtype==np.uint8 else (im/257).astype(np.uint8);im=cv2.resize(im,(C,C),interpolation=cv2.INTER_AREA);
        if k=='bo': # emer
            f=im[...,:3].astype(float);b,g,r=f[...,0],f[...,1],f[...,2];m=np.clip((r-np.maximum(g,b)-12)/40,0,1)[...,None];n=np.stack([g*.75+r*.36,g*.95+r*.50,g*.9],-1);im[...,:3]=(f*(1-m)+n*m).clip(0,255).astype(np.uint8)
        sh[(i//6)*C:(i//6+1)*C,(i%6)*C:(i%6+1)*C]=im
    p=f'/home/claude/sites/shkola/img/ob-{k}.webp';cv2.imwrite(p,sh,[cv2.IMWRITE_WEBP_QUALITY,84]);print(k,os.path.getsize(p))
    a=sh[...,3:]/255.;cv2.imwrite(f'/tmp/bl/sh_{k}.jpg',cv2.resize((sh[...,:3]*a+np.array([239,237,230])*(1-a)).astype(np.uint8),(720,720)))
