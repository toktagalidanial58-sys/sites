# renders the film scene by scene; several copies may run side by side, each takes the next free scene
import os,sys,time,subprocess
os.environ.setdefault('LP_NUM_THREADS','1')
SC=[('sA.sc_A',0,6.05),('sB.sc_B1',6.05,8.42),('sB.sc_B2',8.42,10.55),('sB.sc_B3',10.55,13.62),('sB.sc_B4',13.62,15.38),('sB.sc_B5',15.38,17.36),('sB.sc_B6',17.36,18.62),('sC.sc_C1',18.62,20.46),('sC.sc_C2',20.46,22.16),('sC.sc_C3',22.16,23.96),('sC.sc_C4',23.96,27.86),('sC.sc_C5',27.86,29.66),('sC.sc_C5l',29.66,31.24),('sC.sc_C6',31.24,32.80),('sC.sc_C7',32.80,36.2),('sC.sc_C7',36.2,39.72),('sC.sc_C8',39.72,42.86),('sD.sc_D1',42.86,43.92),('sD.sc_D2',43.92,47.80),('sD.sc_D3',47.80,50.6),('sD.sc_D3',50.6,53.50),('sE.sc_D5',53.50,56.36),('sE.sc_E1',56.36,59.98),('sE.sc_E2',59.98,61.66),('sE.sc_E3',61.66,63.42),('sE.sc_E4',63.42,65.80)]
import math
def fr(i):n,a,b=SC[i];return range(math.ceil(a*30-1e-6),math.ceil(b*30-1e-6))
if __name__=='__main__':
    from eng import *
    import importlib
    os.makedirs('seg',exist_ok=True);todo=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 and sys.argv[1] else list(range(len(SC)))
    for i in todo:
        out=f'seg/{i:02d}.mp4';lk=f'seg/{i:02d}.lock'
        if os.path.exists(out):continue
        try:os.close(os.open(lk,os.O_CREAT|os.O_EXCL))
        except FileExistsError:continue
        n,a,b=SC[i];m,f=n.split('.');fn=getattr(importlib.import_module(m),f);R=fr(i);t0=time.time();tmp=f'seg/{i:02d}.tmp.mp4'
        p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-vf','format=yuv420p','-c:v','libx264','-preset','slow','-crf','18','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360','-threads','1',tmp],stdin=subprocess.PIPE)
        for k in R:p.stdin.write(np.ascontiguousarray(frame(k/30,fn)).tobytes())
        p.stdin.close();rc=p.wait()
        if rc==0:os.rename(tmp,out)
        os.remove(lk);print(i,n,len(R),'frames',round(time.time()-t0),'s',flush=True)
