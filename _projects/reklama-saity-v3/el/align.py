import json
V=json.load(open('web/vo.json'))  # old (Daulet) timeline
old={} 
for s,e,t,l in V['words']: old.setdefault(l,[]).append([s,e,t])
# sub-ranges in EL audio per my line: (k0,k1,t0,t1)
SUB={0:[(0,1,0.07,0.95),(2,5,1.13,2.21)],1:[(0,6,2.64,5.55)],2:[(0,6,6.01,7.69),(7,10,8.18,9.48)],
3:[(0,10,10.56,14.31)],4:[(0,6,14.68,17.13)],5:[(0,2,17.48,19.24),(3,7,19.45,21.47)],
6:[(0,6,21.82,24.05),(7,12,24.41,26.88)],7:[(0,0,27.29,27.59),(1,3,27.72,28.78)],
8:[(0,2,29.08,30.33),(3,4,30.56,31.61),(5,8,31.87,33.24)],9:[(0,4,33.54,34.86),(5,8,35.11,36.54)],
10:[(0,1,36.85,37.92),(2,6,38.23,40.38)]}
new=[];pairs=[(0,0)]
for l,subs in SUB.items():
    W=old[l]
    for k0,k1,a,b in subs:
        os_,oe=W[k0][0],W[k1][1]
        for k in range(k0,k1+1):
            s,e,t=W[k]; ns=a+(s-os_)/(oe-os_)*(b-a); ne=a+(e-os_)/(oe-os_)*(b-a)
            new.append([round(ns,3),round(ne,3),t,l]); pairs.append((s,ns))
        pairs.append((oe,b))
NEW_END=42.0
pairs.append((V['end'],NEW_END))
pairs=sorted(set(pairs))
# ensure monotonic in new
mono=[pairs[0]]
for p in pairs[1:]:
    if p[1]>mono[-1][1] and p[0]>mono[-1][0]: mono.append(p)
json.dump(dict(old=[p[0] for p in mono],new=[p[1] for p in mono]),open('el/remap.json','w'))
json.dump(dict(words=new,end=NEW_END),open('el/vo_new.json','w'),ensure_ascii=False)
print(len(mono),len(new))
