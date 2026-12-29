import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server'])
        c=await b.new_context(viewport={'width':430,'height':932},device_scale_factor=3,has_touch=True,is_mobile=True);pg=await c.new_page()
        pg.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('E',str(e)[:400]))
        await pg.goto('http://localhost:8123/index.html?n=Alliance');await pg.wait_for_selector('html.rd',state='attached')
        J="""ms=>new Promise(r=>{const o=[],f=[];let l=performance.now(),s=l;(function t(n){f.push(n-l);l=n;if(o.length*250<n-s)o.push(+window.__p[0].toFixed(1));n-s<ms?requestAnimationFrame(t):r({pos:o,fps:+(f.length/(n-s)*1000).toFixed(1),worst:Math.max(...f.slice(2)).toFixed(0),mem:window.__p[1]})})(l)})"""
        print('intro',await pg.evaluate(J,8000))
        h=await pg.evaluate("[document.querySelector('#how').offsetTop,document.querySelector('#how').offsetHeight-innerHeight]")
        await pg.add_style_tag(content='html{scroll-behavior:auto!important}')
        for k in(.05,.3,.55,.8,.05):
            await pg.evaluate(f'window.scrollTo(0,{h[0]+h[1]*k})');print(k,await pg.evaluate(J,3500))
            await pg.screenshot(path=f'/tmp/s{k}.png')
        await b.close()
asyncio.run(main())
