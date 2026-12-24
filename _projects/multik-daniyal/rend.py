import sys,base64,subprocess,time,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
D='/home/claude/v/w';mode=sys.argv[1];port=8800+os.getpid()%900
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':400,'height':400});pg.set_default_timeout(600000)
    pg.on('console',lambda m:print('C',m.text[:300]) if m.type in('error',) else None);pg.on('pageerror',lambda e:print('ERR',e))
    t0=time.time();pg.goto(f'http://127.0.0.1:{port}/index.html');pg.wait_for_function('window.ready||window.err',timeout=600000);print('load',round(time.time()-t0,1),pg.evaluate('window.err'))
    sh=lambda t:base64.b64decode(pg.evaluate(f'shot({t})').split(',')[1])
    if mode=='prev':
        for x in sys.argv[2].split(','):
            t0=time.time();open(f'/home/claude/v/p/{float(x):05.2f}.jpg','wb').write(sh(float(x)));print(x,round(time.time()-t0,2))
    else:
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-preset','fast','-crf','17','-r','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360',out+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(a,z):
            ff.stdin.write(sh(i/30))
            if i%30==0:print(i,flush=True)
        ff.stdin.close()
        if ff.wait()==0:os.rename(out+'.tmp.mp4',out);print('done',out)
    b.close()
