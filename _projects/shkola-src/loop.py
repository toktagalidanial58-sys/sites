import sys;sys.path.insert(0,'/tmp/mh')
import numpy as np,pickle,cv2
from collections import defaultdict,deque
from view import render
m=pickle.load(open('/tmp/mh/out/m.pkl','rb'));V=m['V'];body=m['body']
ef=defaultdict(list);vf=defaultdict(list)
for k,f in enumerate(body):
    for i in range(len(f)):
        ef[frozenset((f[i],f[(i+1)%len(f)]))].append(k);vf[f[i]].append(k)
def nbr(v):return {f[(f.index(v)+1)%4] for k in vf[v] for f in[body[k]]}|{f[(f.index(v)-1)%4] for k in vf[v] for f in[body[k]]}
def loop(a,b,n=400):
    L=[a,b]
    while len(L)<n:
        p,c=L[-2],L[-1];N=nbr(c)
        if len(N)!=4:break
        fs=set(ef[frozenset((p,c))]);opp=[x for x in N if x!=p and not (set(ef[frozenset((c,x))])&fs)]
        if len(opp)!=1:break
        if opp[0]==a:return L,True
        L.append(opp[0])
    return L,False
def hstart(v):
    N=[x for x in nbr(v) if V[x][0]>.005];return min(N,key=lambda x:abs(V[x][1]-V[v][1]))
for v in (362,455,466,467,509,468,474,520):
    L,ok=loop(v,hstart(v));z=[x for x in L if abs(V[x][0])<.005];print(v,ok,len(L),[(x,V[x].round(3).tolist()) for x in z])
