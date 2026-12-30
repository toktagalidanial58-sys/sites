import cv2,os,sys,glob
K='/home/claude/krov/';O=K+'site/out/';C=['graphite','brown','wine','green','clay'];dm='dummy' in sys.argv
def go(p,o,q,sz=None):
    if not os.path.exists(p) or(os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p)):return
    m=cv2.imread(p)
    if m is None:return
    if sz:m=cv2.resize(m,sz,interpolation=cv2.INTER_AREA)
    b=cv2.GaussianBlur(m,(0,0),1.1);cv2.imwrite(o,cv2.addWeighted(m,1.5,b,-.5,0),[cv2.IMWRITE_WEBP_QUALITY,q])
for n in range(304):go(K+f'fr/{n:03d}.png',O+f'r/{n:03d}.webp',80)
for c in C:
    for k in range(33):go(K+f'hs/{c}{800+k*25:04d}.png',O+f'h/{c}{k:02d}.webp',78)
for x in 'bc':go(K+f'sh/{x}.png',O+f'i/{x}.webp',82)
for x in 'ad':go(K+f'sh2/{x}.png',O+f'i/{x}.webp',82)
print(len(os.listdir(O+'r')),len(os.listdir(O+'h')),os.listdir(O+'i'))
