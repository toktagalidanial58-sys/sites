import json, wave, numpy as np
T=json.load(open('timing.json'))
R='#ff4d5e'; G='#2ee87a'; W='#ffffff'; Y='#ffd23f'
L=[
 [("Клиент сізді",4,0,W),("Google-дан іздеді...",5,0,W),("және",2,0,W),("ТАППАДЫ!",3,1,R)],
 [("Ол бәсекелесіңізге",7,0,W),("КЕТТІ.",2,1,R),("Өйткені оның",5,0,W),("САЙТЫ БАР.",3,1,W),("Ал сізде —",3,0,W),("ЖОҚ.",1,1,R)],
 [("Мен БІР КҮНДЕ",4,1,G),("сайт жасап беремін!",6,0,W),("Қызметтер,",3,0,W),("бағалар,",3,0,W),("жұмыс суреттері",6,0,W),("және WhatsApp",4,0,W),("батырмасы.",4,0,W)],
 [("Өтінімдер бірден",6,0,W),("WhatsApp-қа келеді.",6,1,G),("Google-ға",2,0,W),("өзім қосамын.",5,0,W),("Ай сайынғы төлем",6,0,W),("ЖОҚ!",1,1,G)],
 [("Бағасы —",3,0,W),("небәрі",3,0,W),("50 000 ₸",5,1,G)],
 [("Толығырақ —",4,0,W),("ТӨМЕНДЕ",3,1,Y)],
]
subs=[]
for li,chunks in enumerate(L):
    w=wave.open(f'vo_e/{li}.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    hop=int(sr*0.01); e=np.array([np.sqrt(np.mean(x[i:i+hop]**2)+1e-12) for i in range(0,len(x)-hop,hop)])
    db=20*np.log10(e); thr=db.max()-38
    sil=db<thr
    # speech start/end
    idx=np.where(~sil)[0]; s0=idx[0]*0.01; s1=(idx[-1]+1)*0.01
    # pauses: runs of silence >=0.08s inside speech
    pauses=[]; i=idx[0]
    while i<idx[-1]:
        if sil[i]:
            j=i
            while j<len(sil) and sil[j]: j+=1
            if (j-i)*0.01>=0.08: pauses.append(((i+j)/2)*0.01)
            i=j
        else: i+=1
    wts=[c[1]+(0.3 if c[0].rstrip()[-1] in '.,—!' else 0) for c in chunks]
    tot=sum(wts); b=[s0]; acc=0
    for k in range(len(chunks)-1):
        acc+=wts[k]; t=s0+(s1-s0)*acc/tot
        if chunks[k][0].rstrip()[-1] in '.,—!' and pauses:
            p=min(pauses,key=lambda p:abs(p-t))
            if abs(p-t)<0.45: t=p
        b.append(t)
    b.append(s1)
    st=T['st'][li]
    for k,c in enumerate(chunks):
        subs.append(dict(t0=round(st+b[k],3),t1=round(st+b[k+1],3),text=c[0],big=c[2],col=c[3],line=li))
    print(li,round(s0,2),round(s1,2),[round(p,2) for p in pauses],[round(v,2) for v in b])
json.dump(subs,open('web/subs.json','w'),ensure_ascii=False,indent=0)
