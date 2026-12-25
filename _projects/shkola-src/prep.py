import numpy as np, json, base64
V=[];F=[];G=[];g=None
for l in open('/tmp/mh/base.obj'):
    if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('g '):g=l.split()[1]
    elif l.startswith('f '):F.append([int(x.split('/')[0])-1 for x in l.split()[1:]]);G.append(g)
V=np.array(V);G=np.array(G,dtype=object)
def tgt(n,w):
    for l in open('/tmp/mh/t/'+n):
        if l[0]=='#' or not l.strip():continue
        a=l.split();V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
tgt('macrodetails_asian-female-young.target',.55);tgt('caucasian-female-young.target',.45)
tgt('expression_units_asian_eye-left-closure.target',1.0);tgt('expression_units_asian_eye-right-closure.target',1.0)

def tb(n,w):
    for l in open('/tmp/mh/b/'+n+'.target'):
        if l[0]=='#' or not l.strip():continue
        a=l.split();V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
import sys
BW={'mouth-upperlip-volume-incr':.55,'mouth-lowerlip-volume-incr':.30,'mouth-scale-vert-incr':.22,'mouth-scale-horiz-decr':.22,'nose-scale-vert-decr':.40,'mouth-trans-up':.12,'mouth-cupidsbow-incr':.22,'mouth-angles-up':.62,'mouth-corner-puller':.16,
'nose-scale-horiz-decr':.45,'nose-width1-decr':.35,'nose-width2-decr':.35,'nose-width3-decr':.35,'nose-point-width-decr':.35,'nose-flaring-decr':.45,'nose-hump-decr':.2,'nose-point-up':.25,'nose-volume-decr':.25,
'chin-width-decr':.45,'chin-triangle':.25,'chin-jaw-drop-decr':.3,'head-oval':.55,'head-invertedtriangular':.18,'l-cheek-bones-incr':.35,'r-cheek-bones-incr':.35,'l-cheek-volume-decr':.15,'r-cheek-volume-decr':.15,
'l-eye-scale-incr':.45,'r-eye-scale-incr':.45,'neck-scale-horiz-decr':.35,'l-eye-corner2-up':.3,'r-eye-corner2-up':.3}
for k,w in BW.items():tb(k,w)
for k,w in {'l-hand-fingers-diameter-decr':.62,'l-hand-fingers-length-incr':.42,'l-hand-scale-decr':.0}.items():tb(k,w)
np.save('/tmp/mh/out/V.npy',V)
def grpv(n):return np.array(sorted({i for f,k in zip(F,G) if k==n for i in f}))
for n in ['joint-head','joint-l-eye','joint-r-eye','joint-neck','joint-l-hand','joint-l-finger-3-4','joint-l-finger-1-4','joint-mouth']:print(n,V[grpv(n)].mean(0).round(3))
body=[f for f,k in zip(F,G) if k=='body']
head=[f for f in body if V[f][:,1].min()>4.55 and abs(V[f][:,0]).max()<2.6]
print('faces',len(head))
import pickle;pickle.dump(dict(V=V,F=F,G=list(G),head=head,body=body),open('/tmp/mh/out/m.pkl','wb'))
