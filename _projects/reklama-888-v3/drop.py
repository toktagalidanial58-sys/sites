# which frames to leave out when the film runs faster: always the ones where almost nothing moves
import numpy as np,subprocess,sys,json
S=float(sys.argv[1]);w,h=108,192;n=1974
p=subprocess.Popen(['ffmpeg','-v','error','-i','master.mp4','-vf',f'scale={w}:{h}:flags=area,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE);a=np.frombuffer(p.stdout.read(),'u1').reshape(-1,h,w).astype('f4');n=len(a)
d1=np.r_[np.abs(a[1:]-a[:-1]).mean((1,2)),0];d2=np.r_[np.abs(a[2:]-a[:-2]).mean((1,2)),0,0]
m=int(np.ceil(n/S-1e-6));B=2;INF=1e18;off=np.arange(-B,B+1);C=np.full((m,2*B+1),INF);K=np.zeros((m,2*B+1),int);C[0,B]=0
HIT=np.array([1.955,2.905,5.155,6.05,14.30,18.13,19.02,19.6,21.8,23.42,27.42,28.5,30.12,31.24,31.56,32.05,32.44,38.47,38.87,42.86,47.34,51.42,53.5,55.28,55.84,59.98,61.46,62.72,63.42])*30
PN=lambda i:.22*(1+9*float(np.exp(-(np.abs(HIT-i).min()/3.)**2)))
ix=lambda j,o:int(round(j*S))+o
for j in range(1,m):
    for bi,o in enumerate(off):
        i=ix(j,o)
        if i<0 or i>=n:continue
        for bp,q in enumerate(off):
            k=ix(j-1,q);s=i-k
            if s not in(1,2) or C[j-1,bp]>=INF:continue
            c=C[j-1,bp]+(0 if s==1 else max(d2[k]-.35*d1[k],0)**1.2+.02)+PN(i)*(i-j*S)**2
            if c<C[j,bi]:C[j,bi]=c;K[j,bi]=bp
b=int(np.argmin(C[-1]));seq=[]
for j in range(m-1,-1,-1):seq.append(ix(j,off[b]));b=K[j,b]
seq=seq[::-1];dr=np.array(seq)-np.arange(m)*S;drop=sorted(set(range(seq[-1]+1))-set(seq));u=[int(round(j*S)) for j in range(m)];ud=sorted(set(range(u[-1]+1))-set(u))
print('кадров',m,'секунд',round(m/30,2),'выкинуто',len(drop),'сдвиг со звуком макс кадров',round(float(np.abs(dr).max()),2),'| рывок в среднем',round(float(np.mean([d2[k-1] for k in drop])),2),'против',round(float(np.mean([d2[min(max(k-1,0),n-1)] for k in ud])),2),'при ровном')
h_=[abs(dr[int(np.argmin(np.abs(np.array(seq)-q)))]) for q in HIT];print('сдвиг на ударах, кадров: макс',round(float(max(h_)),2));json.dump(dict(seq=[int(x) for x in seq],drop=[int(x) for x in drop],S=S),open('drop.json','w'))
