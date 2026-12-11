import json,subprocess,numpy as np,wave
SR=44100
def load(p):
    x=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(x,'<i2').astype(np.float32)/32768
FILES=['0','1','2','3','4','5','n','6','7','8','9']
ST=[0.12,2.32,5.45,9.45,13.55,16.15,20.4,25.75,29.4,33.85,37.4]
END=43.0
# segments per line: list of (src_start,src_end) in seconds; default whole speech
SEG={'7':[(0,1.42),(2.02,3.1),(3.74,5.08)],'n':[(0,2.3),(2.86,5.48)]}
GAP=0.28
out=np.zeros(int(SR*END)); words=[]; lines=[]
for i,st in enumerate(ST):
    fn=FILES[i]; x=load(f'vo/{fn}.mp3'); w=json.load(open(f'vo/{fn}.mp3.json'))
    segs=SEG.get(fn,[(0,w[-1][1]+0.12)])
    t=st; mapping=[]
    for a,b in segs:
        piece=x[int(a*SR):int(b*SR)].copy()
        f=int(0.008*SR); piece[:f]*=np.linspace(0,1,f); piece[-f:]*=np.linspace(1,0,f)
        j=int(t*SR); out[j:j+len(piece)]+=piece[:len(out)-j]
        mapping.append((a,b,t)); t+=b-a+GAP
    for (s,e,txt) in w:
        for a,b,t0 in mapping:
            if a-0.05<=s<b: words.append([round(t0+s-a,3),round(t0+e-a,3),txt,i]); break
    lines.append([st,round(t-GAP,3)])
pk=np.abs(out).max(); out=out/pk*0.89
wv=wave.open('vo.wav','wb'); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((out*32767).astype('<i2').tobytes()); wv.close()
json.dump(dict(words=words,lines=lines,end=END),open('web/vo.json','w'),ensure_ascii=False)
for l in lines: print(l)
print(len(words))
