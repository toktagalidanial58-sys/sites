import cv2,os
R='/home/claude/kino/';O='/home/claude/ned/out/f5/';os.makedirs(O,exist_ok=True)
J=[(int(f[:4])*100,R+'fr/'+f) for f in os.listdir(R+'fr')]
if os.path.isdir(R+'fe'):J+=[(int(f[:5]),R+'fe/'+f) for f in os.listdir(R+'fe') if f.endswith('.png')]
for i,p in J:
    o=O+f'{i:05d}.webp'
    if os.path.exists(o):continue
    m=cv2.imread(p)
    if m is None:continue
    b=cv2.GaussianBlur(m,(0,0),1.1);cv2.imwrite(o,cv2.addWeighted(m,1.5,b,-.5,0),[cv2.IMWRITE_WEBP_QUALITY,80])
print(len(os.listdir(O)))
