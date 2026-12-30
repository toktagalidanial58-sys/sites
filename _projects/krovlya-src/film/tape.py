from PIL import Image,ImageDraw,ImageFont
f=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
W,H=8000,200;im=Image.new('RGB',(W,H),(246,196,28));d=ImageDraw.Draw(im)   # 1 м ленты
for mm in range(0,1000):
    x=mm*8;h=95 if mm%10==0 else 62 if mm%5==0 else 40;d.rectangle((x,0,x+(3 if mm%10 else 4),h),fill=(24,22,20));d.rectangle((x,H-h*.55,x+(3 if mm%10 else 4),H),fill=(24,22,20))
for c in range(1,100):
    t=str(c);w=d.textlength(t,font=f(66));d.text((c*80-w-8,78),t,font=f(66),fill=(170,24,18) if c%10==0 else (24,22,20))
im.save('tape.png')
