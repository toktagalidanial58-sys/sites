import torch,cv2,numpy as np,sys
from spandrel import ModelLoader
torch.set_num_threads(2)
M=ModelLoader().load_from_file('m/esr2.pth').eval().model
for i in range(1,9):
    im=cv2.imread(f'h{i}.png')[240:1560];T=264;P=16;H,W=im.shape[:2];o=np.zeros((H*2,W*2,3),'f4')
    x=torch.nn.functional.pad(torch.from_numpy(im[:,:,::-1].copy().transpose(2,0,1)[None]/255.).float(),(P,P+8,P,P+8),mode='reflect')
    for y in range(0,H,T):
        for q in range(0,W,T):
            h=min(T,H-y);w=min(T,W-q);hh=h+2*P;ww=w+2*P;hh+=hh%2;ww+=ww%2
            with torch.no_grad(): r=M(x[:,:,y:y+hh,q:q+ww])[0].permute(1,2,0).numpy()
            o[y*2:(y+h)*2,q*2:(q+w)*2]=r[P*2:(P+h)*2,P*2:(P+w)*2]
    u=(o.clip(0,1)*255).astype('u1')[:,:,::-1];z=cv2.resize(im,(W*2,H*2),interpolation=cv2.INTER_LANCZOS4)
    cv2.imwrite(f'u{i}.png',cv2.addWeighted(u,.7,z,.3,0));print(i,flush=True)
