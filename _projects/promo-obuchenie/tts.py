import sherpa_onnx, sys, json, wave, numpy as np
M='/home/claude/tts/models/'
def eng(name):
    d=M+name+'/'
    import glob
    onnx=glob.glob(d+'*.onnx')[0]
    cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=onnx,tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data'),num_threads=4))
    return sherpa_onnx.OfflineTts(cfg)
lines=json.load(open('lines.json'))
which=sys.argv[1]; sid=int(sys.argv[2]); speed=float(sys.argv[3])
t=eng(which)
print('speakers',t.num_speakers)
for i,l in enumerate(lines):
    a=t.generate(l,sid=sid,speed=speed)
    x=(np.clip(np.array(a.samples),-1,1)*32767).astype('<i2')
    w=wave.open(f'vo_{i}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(a.sample_rate);w.writeframes(x.tobytes());w.close()
    print(i,round(len(a.samples)/a.sample_rate,2))
