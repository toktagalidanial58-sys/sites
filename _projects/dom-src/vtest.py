import asyncio,sys
from playwright.async_api import async_playwright
W,H=map(int,(sys.argv[1] if len(sys.argv)>1 else '430x932').split('x'));FB='fb' in sys.argv
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server','--autoplay-policy=no-user-gesture-required'])
        c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,is_mobile=W<760,has_touch=W<760);pg=await c.new_page()
        pg.on('pageerror',lambda e:print('E',str(e)[:300]));pg.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None)
        if FB:await pg.add_init_script("HTMLMediaElement.prototype.play=function(){return Promise.reject(new DOMException('x','NotAllowedError'))}")
        await pg.goto('http://localhost:8123/index.html?n=SKY%20HOUSE');await pg.wait_for_selector('html.rd',state='attached')
        J="""ms=>new Promise(r=>{const s=performance.now(),o=[],q=vd=document.querySelector('#vd');let a=q.getVideoPlaybackQuality();(function t(n){o.push(+window.__p?.[0].toFixed(1));n-s<ms?requestAnimationFrame(t):r({from:o[0],end:o[o.length-1],paused:q.paused,drop:q.getVideoPlaybackQuality().droppedVideoFrames-a.droppedVideoFrames,vis:getComputedStyle(q).opacity,cv:getComputedStyle(document.querySelector('#cv')).opacity,hid:q.hidden})})(s)})"""
        print('вступление',await pg.evaluate(J,4000));await pg.screenshot(path='/tmp/v0.png')
        h=await pg.evaluate("[document.querySelector('#how').offsetTop,document.querySelector('#how').offsetHeight-innerHeight]")
        await pg.add_style_tag(content='html{scroll-behavior:auto!important}')
        for n,k in enumerate((.05,.3,.55,.9,.3,.9,-1),1):
            await pg.evaluate(f'window.scrollTo(0,{h[0]+h[1]*k if k>0 else 0})');print(k,await pg.evaluate(J,2600));await pg.screenshot(path=f'/tmp/v{n}.png')
        await b.close()
asyncio.run(main())
