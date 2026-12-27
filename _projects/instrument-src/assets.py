# Картинки для сайта из рендеров
import cv2,numpy as np,os,sys; from PIL import Image; sys.path.insert(0,'/home/claude/inst/m3d')
S='/home/claude/inst/m3d/cat/'; O='/home/claude/inst/web/i/'; os.makedirs(O,exist_ok=True)
def save(im,n,q): im.save(O+n,quality=q,method=6); return os.path.getsize(O+n)//1024
tot=0
_x=np.linspace(0,1,256)**.80; LT=(np.clip(_x*.8+_x*_x*(3-2*_x)*.2,0,1)*255+.5).astype(np.uint8)
def tone(im): # чуть светлее и контрастнее, прозрачность не трогаем
    a=np.array(im); a[...,:3]=LT[a[...,:3]]; return Image.fromarray(a)
for t in ('perf','gen','mixer','grinder','breaker','welder','vac','heater','comp','plate','laser','ladder','scaf'):
    for suf,q in (('',80),('_e',72)):
        p=S+t+suf+'.png'
        if not os.path.exists(p): p=S+t+suf+'_d.png'
        if not os.path.exists(p): continue
        im=tone(Image.open(p).convert('RGB').resize((800,1000),Image.LANCZOS)); k=save(im,t+suf+'.webp',q); tot+=k; print(t+suf,k,'черновик' if '_d' in p else '')
    p=S+t+'_c.png'
    if os.path.exists(p): im=tone(Image.open(p).resize((400,500),Image.LANCZOS)); k=save(im,t+'_c.webp',82); tot+=k; print(t+'_c',k)
im=tone(Image.open(S+'perf_c.png').crop((100,24,490,763))); k=save(im,'perf_b.webp',84); tot+=k; print('perf_b',k)
for n,w,q in (('tape',667,86),('level',1580,86),('van',1500,86),('vanw',260,84)):
    im=Image.open(S+n+'.png')
    if n in('tape','van'): # тень не должна упираться в край картинки
        a=np.array(im).astype(np.float32); H,W=a.shape[:2]; lum=a[...,:3].max(-1); sh=(lum<14)&(a[...,3]<235); yy,xx=np.mgrid[0:H,0:W]; e=np.minimum(np.minimum(xx/W,1-xx/W)/.10,np.minimum(yy/H,1-yy/H)/.10); e=np.clip(e,0,1); e=e*e*(3-2*e); al=a[...,3]/255; al2=np.clip((al-.035)/.965,0,1)*e; a[...,3]=np.where(sh,al2,al)*255; im=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); k=save(im,n+'.webp',q); tot+=k; print(n,k,im.size)
print('всего',tot,'КБ')
