from film import *
import os
build();n=55
for port in (1,0):
    for i in range(1,n,2):
        p=f"/tmp/fb/x{'p' if port else 'l'}{i:02d}.png"
        if os.path.exists(p):continue
        e,a,f,fs,fd=pose(i/(n-1),port);cam(e,a,f,0,0,fs,fd);w,h=(720,1280) if port else (1440,810);render(p,w,h,14,.38)
