# 60 кадров/с: кадры fr/NNN + половинки fh/NNNh; скорость та же, что была при 30
import os as _o;_o.environ["OPENCV_LOG_LEVEL"]="ERROR"
import cv2,os,subprocess,sys
K='/home/claude/krov/';O=K+'site/out/m/';os.makedirs(O,exist_ok=True)
def im(n):
    p=K+(f'fr/{int(n):03d}.png' if n==int(n) else f'fh/{int(n):03d}h.png')
    m=cv2.imread(p)
    if m is None:
        if 'dev' not in sys.argv:raise SystemExit('нет '+p)
        m=cv2.imread(K+f'fr/{int(n):03d}.png')
    return cv2.addWeighted(m,1.5,cv2.GaussianBlur(m,(0,0),1.1),-.5,0)
def rng(a,b):return[a+i/2 for i in range(int((b-a)*2)+1)]
S=[0,101,145,189,237];E=[100,144,188,236,279.5]
F=[rng(a,b) for a,b in zip(S,E)]
J={f'f{i}':f for i,f in enumerate(F)}
for i in range(1,5):
    e=int(E[i]);J[f'b{i}']=[e-1.5*j for j in range(int((e-S[i]+1)/1.5)+1)]
J['l']=rng(280,303.5)*10
for k,f in J.items():
    p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 540x960 -r 60 -i - -vf scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p -c:v libx264 -profile:v high -level 4.0 -preset slow -crf {22 if k=="l" else 21 if k=="f0" else 19} -aq-mode 3 -g 20 -bf 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an {O}{k}.mp4'.split(),stdin=subprocess.PIPE)
    for n in f:p.stdin.write(im(max(n,0)).tobytes())
    p.stdin.close();p.wait();print(k,len(f),f[0],f[-1],os.path.getsize(O+k+'.mp4')//1024,'КБ',flush=True)
