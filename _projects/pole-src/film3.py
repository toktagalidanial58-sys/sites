from film import *
import os
build();n=109
for i in range(1,n,2):
    p=f"/tmp/fb/y{i:03d}.png"
    if os.path.exists(p):continue
    e,a,f,fs,fd=pose(i/(n-1),1);cam(e,a,f,0,0,fs,fd);render(p,720,1280,14,.38)
