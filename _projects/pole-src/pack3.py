import cv2,os,glob,numpy as np
D='/home/claude/sites/pole/img/'
def near(fn,i,n):
    for d in range(n):
        for j in(i-d,i+d):
            if 0<=j<n and os.path.exists(fn(j)):
                m=cv2.imread(fn(j),-1)
                if m is not None:return m,d
f=lambda i:f'/tmp/fb/y{i:03d}.png' if i%2 else (f'/tmp/fb/x{"p"}{i//2:02d}.png' if (i//2)%2 else f'/tmp/fb/p{i//4:02d}.png')
miss=[0,0,0]
for i in range(109):m,d=near(f,i,109);miss[0]+=d>0;cv2.imwrite(D+f'f{i:03d}.webp',m[...,:3],[cv2.IMWRITE_WEBP_QUALITY,78 if i in(0,108) else 60])
for i in range(36):m,d=near(lambda j:f'/tmp/fb/r{j:02d}.png',i,36);miss[1]+=d>0;cv2.imwrite(D+f'r{i:02d}.webp',m,[cv2.IMWRITE_WEBP_QUALITY,78])
for i in range(72):m,d=near(lambda j:f'/tmp/fb/c{j:02d}.png',i,72);miss[2]+=d>0;cv2.imwrite(D+f'c{i:02d}.webp',m[...,:3],[cv2.IMWRITE_WEBP_QUALITY,80 if i==71 else 68])
print('нет',miss);[os.remove(x) for x in glob.glob(D+'p[0-9][0-9].webp')+[D+'side.webp'] if os.path.exists(x)]
b=cv2.imread('/tmp/fb/g_back.png',-1);g=cv2.imread('/tmp/fb/g_front.png',-1)
A=g[...,3:]/255.;R_=slice(285,318);mb=(b[R_,:,:3].reshape(-1,3).mean(0));mf=(g[R_,:,:3]*A[R_]).reshape(-1,3).sum(0)/A[R_].sum();print(mb,mf);g[...,:3]=np.clip(g[...,:3]*(mb/mf),0,255);k=np.clip((332-np.arange(640))/16,0,1)[:,None];g[...,3]=(g[...,3]*k).astype(np.uint8)
ys=np.argwhere(g[...,3].max(1)>8);print('front rows',ys.min(),ys.max())
cv2.imwrite(D+'gb.webp',b,[cv2.IMWRITE_WEBP_QUALITY,66]);cv2.imwrite(D+'gf.webp',g,[cv2.IMWRITE_WEBP_QUALITY,66])
