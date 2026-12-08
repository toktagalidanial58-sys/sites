import asyncio, sys
from playwright.async_api import async_playwright
URL='http://localhost:8765/index.html?n=Zolotoy%20Master&wa=77011234567&r=4.9&c=87'
async def run(p, name, vp, mobile):
    b = await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx = await b.new_context(viewport=vp, device_scale_factor=1, is_mobile=mobile, has_touch=mobile)
    pg = await ctx.new_page(); logs=[]
    pg.on('console', lambda m: m.type in ('error','warning') and 'GPU stall' not in m.text and logs.append(m.type+': '+m.text))
    pg.on('pageerror', lambda e: logs.append('ERR '+str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'/tmp/{name}_load.png')
    await pg.wait_for_timeout(6500); await pg.screenshot(path=f'/tmp/{name}_0.png')
    H = await pg.evaluate('document.getElementById("hero").offsetHeight - innerHeight')
    for k,f in [(0.5,'1'),(1.0,'2')]:
        await pg.evaluate(f'scrollTo(0,{int(H*k)})'); await pg.wait_for_timeout(3500); await pg.screenshot(path=f'/tmp/{name}_{f}.png')
    for sec in ['occasions','builder','vitrina','melt','process','faq','contact']:
        await pg.evaluate(f'document.getElementById("{sec}").scrollIntoView()'); await pg.wait_for_timeout(1800)
        await pg.screenshot(path=f'/tmp/{name}_{sec}.png')
    print(name, logs[:12]); await b.close()
async def main():
    async with async_playwright() as p:
        if 'd' in sys.argv[1]: await run(p,'d',{'width':1440,'height':900},False)
        if 'm' in sys.argv[1]: await run(p,'m',{'width':390,'height':844},True)
asyncio.run(main())
