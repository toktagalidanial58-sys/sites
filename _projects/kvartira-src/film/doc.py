from PIL import Image,ImageDraw,ImageFont
import random,subprocess
random.seed(3)
W,H=1240,1754
f=lambda s,b=0:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif%s.ttf'%('-Bold' if b else ''),s)
T=["1. Предмет договора","Агентство по поручению Собственника находит покупателя на квартиру, проводит показы, проверяет документы и сопровождает сделку до полного расчёта.","2. Цена","Цена продажи согласована сторонами письменно. Изменить её можно только с согласия Собственника.","3. Обязанности агентства","Подготовить квартиру к продаже, разместить объявления, принимать звонки, сообщать Собственнику о каждом показе и о каждом предложении покупателя.","4. Расчёты","Вознаграждение выплачивается после того, как Собственник получил деньги за квартиру в полном объёме.","5. Срок","Договор действует с момента подписания и до завершения сделки либо до письменного отказа одной из сторон."]
for k in range(3):
    im=Image.new('RGB',(W,H),(250,248,243));d=ImageDraw.Draw(im)
    y=130
    if k==0:
        for s,b in(('ШАРТ / ДОГОВОР',52),('на продажу квартиры',32)):
            w=d.textlength(s,font=f(b,b>40));d.text(((W-w)/2,y),s,font=f(b,b>40),fill=(28,28,34));y+=b*1.7
        y+=40
    tt=T[k*2%4:]+T
    for i,s in enumerate(tt):
        b=s[0].isdigit();ft=f(27,b);ln=''
        for w in s.split():
            if d.textlength(ln+' '+w,font=ft)>W-260:
                d.text((130,y),ln,font=ft,fill=(38,38,46));y+=42;ln=w
            else: ln=(ln+' '+w).strip()
        d.text((130,y),ln,font=ft,fill=(38,38,46));y+=62
        if y>H-420:break
    for x in(130,720):
        d.line((x,H-210,x+380,H-210),fill=(60,60,70),width=3)
        if k==0:
            p=[(x+40+i*11+random.uniform(-9,9),H-235+random.uniform(-46,24)) for i in range(26)];d.line(p,fill=(24,48,140),width=5,joint='curve')
    im.save(f'doc{k}.png')
