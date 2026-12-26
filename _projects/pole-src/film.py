import sys;sys.path.insert(0,'/tmp/fb');from arena import *
def ez(t):return t*t*(3-2*t)
def pose(t,port):
    u=ez(t);k=u**1.25;l=lambda a,b,x:a+(b-a)*x
    e=(l(.42 if port else .52,0,ez(min(1,t*1.4))),l(12.75 if port else 12.6,-10.5,k),l(.17,4.7,u**1.6));a=(l(.02 if port else -.12,0,ez(min(1,t*1.4))),l(14.6,17,u),l(.34 if port else .22,1.9 if port else 1.6,u))
    b=(0,14,.13);fd=(l(b[0],0,u),l(b[1],16,u),l(b[2],1,u));return e,a,(l(40,50,u) if port else l(27,36,u)),l(2.2,9,u**.6),fd
if __name__=='__main__':
    build();W=sys.argv[-1]
    if W=='test':
        for i,(t,p) in enumerate([(0,1),(.75,1),(1,1),(0,0),(1,0)]):
            e,a,f,fs,fd=pose(t,p);cam(e,a,f,0,0,fs,fd);w,h=(300,533) if p else (533,300);render(f'/tmp/fb/q{i}.png',w,h,12,.38)
    else:
        n=28
        for port in (1,0):
            for i in range(n):
                p=f"/tmp/fb/{'p' if port else 'l'}{i:02d}.png"
                import os
                if os.path.exists(p):continue
                e,a,f,fs,fd=pose(i/(n-1),port);cam(e,a,f,0,0,fs,fd);w,h=(720,1280) if port else (1440,810);render(p,w,h,14,.38)
