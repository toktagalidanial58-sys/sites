import sys
from PIL import Image, ImageOps, ImageFilter, ImageEnhance
import numpy as np
U='/mnt/user-data/uploads/'
OUT='/home/claude/sites/qalqamjan-img/'
import os; os.makedirs(OUT,exist_ok=True)
# item -> (file, (y0,y1) fraction of trimmed image)
M={0:'1cd7f6a9',1:'2152be8e',2:'534d61a7',3:'b8f33072',4:'a6cc504c',5:'b7f07620',6:'7ca7d9d5',7:'5655d055',8:'87c7edba',
9:'deda6b3e',10:'998bbefc',11:'00ba886f',12:'f1db8c02',13:'856ae3f4',14:'eda5949f',15:'b5421b62',16:'a27f2f79',17:'d432c669',
18:'190bf841',19:'eebe8367',20:'98849e3b',21:'9c0ed699',22:'db1f84f5',23:'e738c6a5',24:'6ac84b85',25:'c36ec5ad',26:'05025ca8',
27:'7b100523',28:'ee6ce819',29:'351b6ff7',30:'d770710d',31:'3ebd4ec3',32:('cc746a4e',0,.52),33:('cc746a4e',.56,1),34:'66a89b8a',
35:'e862be3d',36:'93881abc',37:'4f5604a2',38:'53101858'}
P={1:('20ca31aa',0,.76),2:('20ca31aa',.80,1),3:('7d620eaa',0,.64),4:('7d620eaa',.68,1),5:'dca18925'}
def load(spec):
    if isinstance(spec,str): spec=(spec,0,1)
    f,y0,y1=spec
    im=ImageOps.exif_transpose(Image.open(U+f+'-image.jpg')).convert('RGB')
    a=np.asarray(im).astype(int)
    # trim black letterbox rows
    rows=np.where(a.mean(axis=(1,2))>28)[0]
    im=im.crop((0,rows[0],im.width,rows[-1]+1))
    h=im.height; im=im.crop((0,int(h*y0),im.width,int(h*y1)))
    # trim green/odd edge strips: cut columns/rows at edges where green dominant
    a=np.asarray(im).astype(int)
    def green(x): return (x[...,1]-np.maximum(x[...,0],x[...,2]))>25
    g=green(a)
    L,R,T,B=0,im.width,0,im.height
    while L<im.width*.12 and g[:,L].mean()>.08: L+=1
    while R>im.width*.88 and g[:,R-1].mean()>.08: R-=1
    while T<im.height*.12 and g[T,:].mean()>.08: T+=1
    while B>im.height*.88 and g[B-1,:].mean()>.08: B-=1
    im=im.crop((L,T,R,B))
    m=.035; w,h=im.size
    im=im.crop((int(w*m),int(h*m),int(w*(1-m)),int(h*(1-m))))
    return im
def enhance(im):
    a=np.asarray(im).astype(np.float32)
    lum=a@np.array([.299,.587,.114],np.float32)
    lo,hi=np.percentile(lum,.3),np.percentile(lum,99.7)
    k=min(1.35,235/max(1,hi-lo)); a=(a-lo)*k+max(0,min(18,lo))
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    im=ImageEnhance.Contrast(im).enhance(1.03)
    return im
def sharpen(im): return im.filter(ImageFilter.UnsharpMask(radius=1.6,percent=55,threshold=3))
def fit(im,ar,size):
    w,h=im.size
    if w/h>ar: nw=int(h*ar); im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    else: nh=int(w/ar); im=im.crop((0,(h-nh)//2,w,(h-nh)//2+nh))
    return sharpen(im.resize(size,Image.LANCZOS))
def wb(im):
    a=np.asarray(im).astype(np.float32); l=a.mean(2); m=a[l>np.percentile(l,60)].mean(0)
    a=a*(m.mean()/m)*np.array([1.02,1.0,.97]); return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
WB={25}
for i,s in M.items():
    im=load(s)
    if i in WB: im=wb(im)
    im=enhance(im)
    fit(im,1,(600,600)).save(OUT+f't{i+1:02d}.webp',quality=72,method=6)
    big=im.copy(); big.thumbnail((1280,1280),Image.LANCZOS); sharpen(big).save(OUT+f't{i+1:02d}-l.webp',quality=72,method=6)
for i,s in P.items():
    im=enhance(load(s))
    fit(im,.75,(900,1200)).save(OUT+f'p{i}.webp',quality=74,method=6)
print('ok')
