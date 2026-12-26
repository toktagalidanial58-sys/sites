cd "$(dirname "$0")/.."; npx esbuild t/h.js --bundle --format=iife --outfile=t/h.out.js --log-level=error
node t/run.mjs c 800 800 1 '{"post":1,"pain":0,"yaw":128,"look":["all",2.2,1],"h":26,"thin":1}' '{"thin":0,"post":0.72,"look":["all",0.52,1],"h":12.5,"yaw":106,"nerve":1,"bulge":1,"pain":0.8,"pr":1.9}' '{"nerve":0,"bulge":0,"pr":3.3,"post":1,"pain":0,"scol":1,"yaw":180,"look":["all",10,1],"h":62}' '{"scol":0,"post":1,"pain":0.9,"yaw":152,"look":["all",0,1],"h":24,"nerve":1}' '{"nerve":0,"zone":3,"pain":0.45,"yaw":128,"look":["all",19.4,1],"h":22}' '{"zone":0,"pain":0,"post":0,"yaw":96,"look":["all",10,1],"h":68}'
node t/run.mjs pd 1440 900 1.25 '{"post":0,"pain":1,"yaw":118,"pitch":2,"look":["all",8,0],"h":70,"sx":0.21,"sy":0.015}'
node t/run.mjs pm 390 844 2 '{"post":0,"pain":1,"yaw":118,"pitch":2,"look":["all",8,0],"h":96,"sx":0.10,"sy":-0.065}'
python3 -c "
from PIL import Image
for i in range(6): Image.open(f'shots/c{i}.jpg').save(f'img/c{i}.webp',quality=80,method=6)
Image.open('shots/pd0.jpg').save('img/hero-d.webp',quality=74,method=6);Image.open('shots/pm0.jpg').save('img/hero-m.webp',quality=72,method=6)
import cv2,numpy as np
a=[cv2.resize(cv2.imread(f'shots/c{i}.jpg'),(600,600)) for i in range(6)]
p=cv2.resize(cv2.imread('shots/pm0.jpg'),(554,1200));d=cv2.resize(cv2.imread('shots/pd0.jpg'),(1920,1200))
cv2.imwrite('shots/s.jpg',np.hstack([np.vstack([np.hstack(a[:3]),np.hstack(a[3:])]),p,d]))"

