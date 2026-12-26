import cv2,os
D='/home/claude/sites/pole/img/';w=lambda n,m,q:cv2.imwrite(D+n,m,[cv2.IMWRITE_WEBP_QUALITY,q])
for k in 'pl':
    for i in range(28):
        f=f'/tmp/fb/{k}{i:02d}.png';o=D+f'{k}{i:02d}.webp'
        m=cv2.imread(f) if os.path.exists(f) else None
        if m is None:
            if os.path.exists(o):os.remove(o)
        else:w(f'{k}{i:02d}.webp',m,82 if i in(0,27) else 74)
for a in('net','side','lock','top'):
    m=cv2.imread(f'/tmp/fb/S_{a}.png')
    if a=='side':m=m[:1015]
    w(a+'.webp',m,82)
