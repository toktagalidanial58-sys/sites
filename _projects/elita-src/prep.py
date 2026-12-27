import numpy as np
d=np.load('mesh.npz');V,F=d['V']/100.,d['F'];V=V.copy();f0=V[:,0].copy()
adj={i:set() for i in range(len(V))}
for f in F:
    for i in range(3):adj[f[i]].add(f[(i+1)%3]);adj[f[(i+1)%3]].add(f[i])
seed=int(np.argmin(np.where(f0[:,1]>1.1,f0[:,2],9)));tail={seed};st=[seed]
while st:
    a=st.pop()
    for b in adj[a]:
        if b not in tail and f0[b,2]<-.86 and f0[b,1]>1.15:tail.add(b);st.append(b)
tail=np.array(sorted(tail));tz=f0[tail,2];k=(tz.max()-tz)/(tz.max()-tz.min());bs=tail[k<.14];tip=tail[(k>.25)&(k<.5)];print(len(bs),f0[bs].mean(0),f0[tip].mean(0))
for fr in range(15):
    c=V[bs,fr].mean(0);dr=V[tip,fr].mean(0)-c;dr/=np.linalg.norm(dr);P=V[tail,fr].copy()
    for j,a in enumerate(tail):
        off=P[j]-c;al=off@dr;per=off-al*dr
        if al>0:V[a,fr]=c+dr*al*.10+per*(.55-.45*k[j])+dr*(-.05*min(1,k[j]*4))
hd=np.zeros(len(V));isT=np.zeros(len(V),bool);isT[tail]=True
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
w=ss(-.50,-.80,f0[:,2])*ss(.86,1.0,f0[:,1])          # croup and buttocks
w2=.30*ss(.55,.35,f0[:,2])*ss(-.80,-.55,f0[:,2])*ss(.95,1.1,f0[:,1]) # gentle on the barrel
for fr in range(15):
    P=V[:,fr].copy()
    for it in range(4):
        L=np.array([P[list(adj[i])].mean(0) for i in range(len(P))]);k=np.maximum(w*.62,w2*.4)[:,None];k[isT]=.5;P=P+(L-P)*k
    # give the volume back: rounded hindquarters
    c=np.array([0,1.16,-.55]);d_=P-c;b=(w*np.exp(-((f0[:,1]-1.13)/.17)**2))[:,None]
    P[:,2]-=(b[:,0]*.085+w*.035);P[:,0]*=1+w*.13;P[:,1]+=w*.02
    V[:,fr]=P
s=np.where((abs(f0[:,0])<.03)&(f0[:,2]>.9)&(f0[:,1]>1.6))[0];print([(int(i),f0[i].round(2)) for i in s])
poll=int(s[np.argmax(f0[s,1])]) if len(s) else 204
cr=[252,257,217,204,poll]
Q=np.round(V*8000).astype('<i2').transpose(1,0,2)
open('out/img/gallop.bin','wb').write(np.array([len(V),len(F),15,len(bs),len(cr)],'<i2').tobytes()+bs.astype('<i2').tobytes()+np.array(cr,'<i2').tobytes()+F.astype('<i2').tobytes()+Q.tobytes())
