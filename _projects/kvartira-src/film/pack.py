import cv2,os
R='/home/claude/kino/'
def go(J,O,q):
    os.makedirs(O,exist_ok=True)
    for i,p in J:
        o=O+i+'.webp'
        if not os.path.exists(p) or (os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p)):continue
        m=cv2.imread(p)
        if m is None:continue
        b=cv2.GaussianBlur(m,(0,0),1.1);cv2.imwrite(o,cv2.addWeighted(m,1.5,b,-.5,0),[cv2.IMWRITE_WEBP_QUALITY,q])
    print(O,len(os.listdir(O)))
go([(f'{n:03d}',R+(f'fr/{n:04d}.png' if n<47 else f'f3/{n:03d}.png')) for n in range(239)],'/home/claude/ned/out/f6/',80)
go([(f'{k:02d}',R+f'vw/{k:02d}.png') for k in range(46)],'/home/claude/ned/out/v/',78)
