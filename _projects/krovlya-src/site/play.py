import asyncio
from playwright.async_api import async_playwright
J="""ms=>new Promise(r=>{const c=[],s=performance.now();let l=-1,lt=s,f=0;(function t(n){f++;const k=window.__p[0];if(k!==l){if(l>=0)c.push([k-l,Math.round(n-lt)]);l=k;lt=n}
 n-s<ms?requestAnimationFrame(t):r({end:l,shown:c.length,steps:[...new Set(c.map(x=>x[0]))].join(),worst:Math.max(0,...c.slice(1).map(x=>x[1])),late:c.slice(1).filter(x=>x[1]>42).length,fps:Math.round(f/ms*1000)})})(s)})"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server'])
        for th in(1,4):
            c=await b.new_context(viewport={'width':440,'height':956},device_scale_factor=3,has_touch=True,is_mobile=True,bypass_csp=True);pg=await c.new_page()
            pg.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('E',str(e)[:400]))
            cd=await c.new_cdp_session(pg);await cd.send('Emulation.setCPUThrottlingRate',{'rate':th});print('--- процессор медленнее в',th)
            await pg.goto('http://localhost:8124/index.html?n=Alliance');await pg.wait_for_selector('html.rd',state='attached');print('вступление',await pg.evaluate(J,4600))
            await pg.wait_for_function('window.__ok===1');h=await pg.evaluate("[document.querySelector('#how').offsetTop,document.querySelector('#how').offsetHeight-innerHeight]")
            await pg.add_style_tag(content='html{scroll-behavior:auto!important}')
            for k in(.05,.3,.55,.8,.3):
                await pg.evaluate(f'window.scrollTo(0,{h[0]+h[1]*k})');print(k,await pg.evaluate(J,3400))
                if th==1:await pg.screenshot(path=f'/tmp/s{k}.png')
            await pg.evaluate("window.scrollTo(0,document.querySelector('#fm').getBoundingClientRect().top+scrollY-10)");L=[]
            for i in range(12):L.append(await pg.locator('#sq').inner_text());await pg.wait_for_timeout(120)
            print('лифт вверх',L);await pg.locator('#fr').fill('8');L=[]
            for i in range(12):L.append(await pg.locator('#sq').inner_text());await pg.wait_for_timeout(90)
            print('вниз на 2',L)
            if th==1:await pg.screenshot(path='/tmp/sf.png')
            await c.close()
        await b.close()
asyncio.run(main())
