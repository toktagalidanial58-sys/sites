import sherpa_onnx,soundfile as sf,numpy as np,glob,json
s,sr=sf.read('v16.wav',dtype='float32')
def run(d):
    f=lambda p:glob.glob(d+'/'+p)[0]
    r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f('*encoder*.onnx'),decoder=f('*decoder*.onnx'),joiner=f('*joiner*.onnx'),tokens=f('tokens.txt'),num_threads=2,sample_rate=16000,feature_dim=64,model_type='nemo_transducer')
    out=[]
    # cut at real pauses so no segment is longer than ~22 s
    cuts=[0,15.1,31.95,47.7,63.32]
    for a,b in zip(cuts,cuts[1:]):
        st=r.create_stream();st.accept_waveform(16000,s[int(a*16000):int(b*16000)]);r.decode_stream(st);R=st.result
        out.append((a,R.text,[(round(a+t,2),k) for t,k in zip(R.timestamps,R.tokens)]))
    return out
for d in sorted(glob.glob('asr/*/')):
    o=run(d.rstrip('/'));print('==',d);
    for a,t,_ in o:print(round(a,2),t)
    json.dump(o,open('asr_'+('v3' if 'v3' in d else 'v2')+'.json','w'),ensure_ascii=False)
