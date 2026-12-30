import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server'])
        for t,js,net in(('4G 9 Мбит, 80 мс','window.__f=[]',1),):
            c=await b.new_context(viewport={'width':440,'height':860},has_touch=True,is_mobile=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
            await pg.add_init_script(js)
            if net:s=await c.new_cdp_session(pg);await s.send('Network.enable');await s.send('Network.emulateNetworkConditions',{'offline':False,'latency':80,'downloadThroughput':9e6/8,'uploadThroughput':3e5})
            await pg.goto('http://localhost:8124/index.html?n=Test');r=[]
            for _ in range(7):await pg.wait_for_timeout(1000);r.append(await pg.evaluate('window.__p&&window.__p[0]'))
            await pg.evaluate("document.documentElement.style.scrollBehavior='auto';(()=>{const h=document.querySelector('#how');scrollTo(0,h.offsetTop+(h.offsetHeight-innerHeight)*.1)})()")
            for _ in range(4):await pg.wait_for_timeout(1000);r.append(await pg.evaluate('window.__p&&window.__p[0]'))
            print(t,r,er);
            if net:f=await pg.evaluate('window.__f');print([(round(x[0]),x[1],round(y[0]-x[0])) for x,y in zip(f,f[1:]) if y[0]-x[0]>45])
            await c.close()
        await b.close()
asyncio.run(main())
