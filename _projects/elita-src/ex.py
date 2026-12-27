import cv2,numpy as np,re
from PIL import Image
O={int(l.split()[0]):tuple(map(int,re.findall(r'int64\((\d+)\)',l))) for l in open('mat.log')}
D=[];sheet=[]
for i in range(1,9):
    k=np.array(Image.open(f't{i}.png' if i in(1,2,4,6) else f'k{i}.png'));h2,w2=k.shape[:2];ox,oy=O[i];s=1240/1760
    rgb=k[...,:3].astype('f4')/255;g=.95 if i==8 else .80
    rgb=np.where(rgb>0,rgb**g,0);L=rgb.mean(2,keepdims=True);rgb=(L+(rgb-L)*(1.04 if i!=8 else 1)).clip(0,1)
    a=k[...,3:].astype('f4')/255;W,H=int(w2*s),int(h2*s)
    p=cv2.resize(rgb*a,(W,H),interpolation=cv2.INTER_AREA);A=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA);p=np.where(A[...,None]>.004,p/np.maximum(A[...,None],.004),0).clip(0,1)
    # spread edge colour outwards so texture filtering never picks black
    base=(p*255).astype('u1');hole=(A<.02).astype('u1');sp=p*A[...,None];wt=A.copy();sp=cv2.GaussianBlur(sp,(0,0),6);wt=cv2.GaussianBlur(wt,(0,0),6);ext=sp/np.maximum(wt[...,None],1e-4);p=np.where(hole[...,None]>0,ext.clip(0,1),p)
    Image.fromarray(np.dstack([(p*255).astype('u1'),(A*255+.5).astype('u1')])).save(f'out/img/horse{i}.webp',quality=84,method=6,alpha_quality=100,exact=True)
    z=np.pad(np.load(f'z{i}.npy'),((0,0),(0,120)),mode='edge')[oy:oy+h2//2,ox:ox+w2//2];m=cv2.resize(a,(w2//2,h2//2))>.5;lo,hi=np.percentile(z[m],[2,98]);d=((z-lo)/(hi-lo)).clip(0,1).astype('f4');M=m.astype('f4')
    dd=cv2.GaussianBlur(d*M,(0,0),10)/np.maximum(cv2.GaussianBlur(M,(0,0),10),1e-3);far=cv2.GaussianBlur(M,(0,0),10)<.01;dd[far]=.5
    Image.fromarray((cv2.resize(dd,None,fx=.35,fy=.35,interpolation=cv2.INTER_AREA).clip(0,1)*255).astype('u1')).save(f'out/img/depth{i}.webp',quality=90)
    # ground shadow: tight contact under each hoof + soft pool between the legs
    B=(A>.5);low=np.array([np.where(B[:,x])[0].max() if B[:,x].any() else 0 for x in range(W)]);mx=low.max();hoof=[]
    x=0;leg=low>mx-int(.17*H)
    while x<W:
        if leg[x]:
            x0=x
            while x<W and leg[x]:x+=1
            seg=low[x0:x];ys=seg
            if x-x0>18:
                # split where the lowest line jumps between two hooves
                cut=[0]+[j for j in range(6,len(seg)-6) if abs(int(seg[j])-int(seg[j-1]))>9]+[len(seg)]
                for a0,b0 in zip(cut[:-1],cut[1:]):
                    if b0-a0>16:hoof.append((x0+(a0+b0)/2,float(np.percentile(seg[a0:b0],85)),b0-a0))
        x+=1
    P=160;S=np.zeros((H+2*P,W+2*P),'f4');C=S.copy()
    for hx,hy,hw in hoof: cv2.ellipse(C,(int(hx+P),int(hy+P-3)),(int(min(hw,62)*.60)+5,8),0,0,360,1,-1,cv2.LINE_AA)
    pts=np.array([(hx+P,hy+P) for hx,hy,_ in hoof],'f4');cv2.fillConvexPoly(S,cv2.convexHull(pts).astype('i4'),1.);S=cv2.dilate(S,np.ones((16,90)))
    S=cv2.GaussianBlur(S,(0,0),34)*.40;C2=cv2.GaussianBlur(C,(0,0),4)*.62+cv2.GaussianBlur(C,(0,0),13)*.55;T=np.clip(1-(1-S)*(1-C2.clip(0,1)),0,.85)
    t=cv2.resize(T,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);Image.fromarray(np.dstack([np.full(t.shape+(3,),(12,24,17),'u1'),(t*255).astype('u1')])).save(f'out/img/shade{i}.webp',quality=70,alpha_quality=90)
    D.append([W,H,int(mx)]);print(i,W,H,mx,len(hoof),[(int(a),int(b)) for a,b,_ in hoof])
    bg=np.full((H+2*P,W+2*P,3),(224,231,228),'f4') if i!=8 else np.full((H+2*P,W+2*P,3),(38,82,53),'f4');bg=bg*(1-T[...,None])+np.array([12,24,17])*T[...,None];q=bg[P:P+H,P:P+W];q[:]=q*(1-A[...,None])+p*255*A[...,None];sheet.append(cv2.resize(bg[:,:,::-1].clip(0,255).astype('u1'),(520,520)))
print(D);cv2.imwrite('p.jpg',np.vstack([np.hstack(sheet[:4]),np.hstack(sheet[4:])]))
# whole untouched photo for the boarding section
u=Image.open('u3.png').convert('RGB').crop((0,430,1882,430+1800));u=u.resize((1200,1148),3);u.save('out/img/stall.webp',quality=82,method=6);z=np.load('z3.npy')[240+215:240+1115,0:941];z=(z-z.min())/(z.max()-z.min());z=cv2.GaussianBlur(z.astype('f4'),(0,0),7);Image.fromarray((cv2.resize(z,(420,402))*255).astype('u1')).save('out/img/stall-z.webp',quality=88)
