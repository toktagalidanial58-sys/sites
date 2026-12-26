import cv2,glob,os
D='/home/claude/sites/pole/img/'
for f in glob.glob(D+'[pl][0-9][0-9].webp'):os.remove(f)
miss=[]
for k in 'pl':
    for i in range(55):
        f=f'/tmp/fb/x{k}{i:02d}.png' if i%2 else f'/tmp/fb/{k}{i//2:02d}.png'
        m=cv2.imread(f)
        if m is None:miss.append(f);continue
        cv2.imwrite(D+f'{k}{i:02d}.webp',m,[cv2.IMWRITE_WEBP_QUALITY,80 if i in(0,54) else 70])
print('нет',miss)
