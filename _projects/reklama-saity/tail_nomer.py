import numpy as np, glob, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1080,1920; FPS=30
SRC=sorted(glob.glob('/tmp/ad/src/*.jpg'))
FONT='/home/claude/sites/tri-a/fonts/montserrat.woff'
def F(sz,w):
    f=ImageFont.truetype(FONT,sz); f.set_variation_by_axes([w]); return f
rs=np.random.RandomState(3)
def patch(img):
    a=np.array(img).astype(float)
    y0,y1,x0,x1=1030,1600,110,970
    L=a[y0:y1,55:105].mean(1); R=a[y0:y1,975:1025].mean(1)
    t=np.linspace(0,1,x1-x0)[None,:,None]
    fill=L[:,None,:]*(1-t)+R[:,None,:]*t
    fill+=rs.randn(*fill.shape[:2],1)*3.2
    # мягкие края заплатки
    m=np.ones((y1-y0,x1-x0)); 
    for k in range(40):
        w=(k+1)/40
        m[k,:]=np.minimum(m[k,:],w); m[-k-1,:]=np.minimum(m[-k-1,:],w); m[:,k]=np.minimum(m[:,k],w); m[:,-k-1]=np.minimum(m[:,-k-1],w)
    reg=a[y0:y1,x0:x1]; a[y0:y1,x0:x1]=reg*(1-m[...,None])+fill*m[...,None]
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
def back(t):
    t=min(1,max(0,t)); c1=1.9; c3=c1+1; return 1+c3*(t-1)**3+c1*(t-1)**2
def eo(t): t=min(1,max(0,t)); return 1-(1-t)**3
def wa_icon(sz,col=(255,255,255,255)):
    S=sz*4; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    lw=int(S*.085); r=S*.40; cx=cy=S/2
    d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=col,width=lw)
    d.polygon([(S*.16,S*.86),(S*.24,S*.62),(S*.38,S*.78)],fill=col)
    # трубка
    d.rounded_rectangle((S*.36,S*.30,S*.46,S*.44),radius=S*.04,fill=col)
    d.rounded_rectangle((S*.55,S*.56,S*.69,S*.66),radius=S*.04,fill=col)
    d.arc((S*.33,S*.30,S*.70,S*.68),start=95,end=175,fill=col,width=int(S*.07))
    return im.resize((sz,sz),Image.LANCZOS)
WA=wa_icon(78)
def stroke_text(d,xy,text,font,fill,sw,anchor='mm'):
    d.text(xy,text,font=font,fill=fill,anchor=anchor,stroke_width=sw,stroke_fill=(0,0,0,205))
def overlay(t):  # t — время видео
    ov=Image.new('RGBA',(W,H),(0,0,0,0))
    k1=back((t-23.85)/0.35)
    if k1>0:
        txt=Image.new('RGBA',(1000,160),(0,0,0,0)); d=ImageDraw.Draw(txt)
        stroke_text(d,(500,80),'ХАБАРЛАСЫҢЫЗ',F(88,900),(255,255,255,255),10)
        sw,sh=max(2,int(1000*k1)),max(2,int(160*k1)); t2=txt.resize((sw,sh),Image.LANCZOS)
        a=min(1,k1*1.6); t2.putalpha(t2.split()[3].point(lambda v:int(v*a)))
        ov.alpha_composite(t2,(540-sw//2,1150-sh//2))
    k2=back((t-24.35)/0.38)
    if k2>0:
        pw,ph=900,170; pill=Image.new('RGBA',(pw+80,ph+80),(0,0,0,0)); d=ImageDraw.Draw(pill)
        pulse=0.5+0.5*math.sin((t-24.8)*5.2) if t>24.8 else 0
        glow=Image.new('RGBA',pill.size,(0,0,0,0)); gd=ImageDraw.Draw(glow)
        gd.rounded_rectangle((40,40,40+pw,40+ph),radius=ph//2,fill=(37,211,102,int(110+90*pulse)))
        glow=glow.filter(ImageFilter.GaussianBlur(22)); pill.alpha_composite(glow)
        d.rounded_rectangle((40,40,40+pw,40+ph),radius=ph//2,fill=(37,211,102,255))
        d.rounded_rectangle((40,40,40+pw,40+ph),radius=ph//2,outline=(255,255,255,90),width=3)
        pill.alpha_composite(WA,(40+52,40+(ph-78)//2))
        d.text((40+150+(pw-150)/2,40+ph/2+2),'707 803 92 72',font=F(86,800),fill=(255,255,255,255),anchor='mm')
        s=k2; sw,sh=int(pill.width*s),int(pill.height*s)
        if sw>4 and sh>4:
            p2=pill.resize((sw,sh),Image.LANCZOS)
            ov.alpha_composite(p2,(540-sw//2,1370-sh//2))
    k3=eo((t-24.75)/0.4)
    if k3>0:
        d=ImageDraw.Draw(ov)
        d.text((540,1530),'WhatsApp-қа жазыңыз',font=F(40,600),fill=(255,210,63,int(255*k3)),anchor='mm')
    return ov
N=int(round((28.8-23.80)*FPS))
base_last=None
for i in range(N):
    t=23.80+i/FPS
    j=min(i,len(SRC)-1)
    if j<len(SRC)-1 or base_last is None:
        base=patch(Image.open(SRC[j]).convert('RGB')).convert('RGBA'); base_last=base
    else: base=base_last
    fr=base.copy(); fr.alpha_composite(overlay(t)); fr.convert('RGB').save(f'/tmp/ad/out/{i:04d}.jpg',quality=93)
print(N)
