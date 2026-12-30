import cv2,os,sys
R='/home/claude/dom/kino/fr/';O='/home/claude/dom/out/k/';os.makedirs(O,exist_ok=True)
have=[]
for i in range(224):
    p=R+f'{i:03d}.png';o=O+f'{i:03d}.webp'
    if not os.path.exists(p):continue
    have.append(i)
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p) and 'all' not in sys.argv:continue
    m=cv2.imread(p)
    if m is None:continue
    b=cv2.GaussianBlur(m,(0,0),1.0);cv2.imwrite(o,cv2.addWeighted(m,1.4,b,-.4,0),[cv2.IMWRITE_WEBP_QUALITY,78])
print('frames',len(have))
