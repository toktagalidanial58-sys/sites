# фильм в одном файле, 60 кадров в секунду: целые кадры fr, промежуточные fh (тоже настоящие рендеры)
import cv2,os,subprocess,sys
R='/home/claude/dom/kino/';H=12;ST=[71,105,141,181,223];seq=[]
for i in range(224):
    seq.append(('fr',i))
    if i in ST:seq+=[('fr',i)]*H
    if i<223:seq.append(('fh',i))
ks=[0]
for j,s in enumerate(ST):ks+=[2*s+H*j,2*s+H*j+H]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','504x896','-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','22','-bf','0','-force_key_frames',','.join(f'{k/60:.5f}' for k in sorted(set(ks))),'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','/home/claude/dom/out/film.mp4'],stdin=subprocess.PIPE)
c={};half=0
def get(d,i):
    global half
    f=f'{R}{d}/{i:03d}.png'
    m=cv2.imread(f) if os.path.exists(f) else None
    if m is None:m=cv2.imread(f'{R}fr/{i:03d}.png')
    elif d=='fh':half+=1
    b=cv2.GaussianBlur(m,(0,0),1.0);return cv2.addWeighted(m,1.4,b,-.4,0).tobytes()
last=None
for q in seq:
    if q!=last:B=get(*q);last=q
    p.stdin.write(B)
p.stdin.close();p.wait();print('slots',len(seq),'half',half,os.path.getsize('/home/claude/dom/out/film.mp4')//1024,'KB')
