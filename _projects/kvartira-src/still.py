import asyncio,json,subprocess
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server','--enable-unsafe-swiftshader','--use-angle=swiftshader','--ignore-gpu-blocklist'])
        import os;os.makedirs('out/i',exist_ok=True)
        for n,w,h in(('w',1600,900),('p',780,1560),('map',1200,1200)):
            pg=await b.new_page(viewport={'width':w,'height':h});await pg.goto('http://localhost:8123/t.html');await pg.wait_for_function('window.ok',timeout=90000)
            if n=='map':
                await pg.evaluate('sc.view([-150,300,250],[10,0,-12],30,.7)')
                P=await pg.evaluate('[[-175,1,39],[-90,1,39],[-32,1,39],[0,1,39],[0,1,24],[0,60,0]].map(a=>sc.proj(...a))')
                json.dump({'d':'M'+' L'.join(f'{a:.0f} {b:.0f}' for a,b in P[:5]),'pin':[round(x) for x in P[5]]},open('route.json','w'));print(P)
            else: await pg.evaluate('sc.shot(0)')
            await pg.screenshot(path=f'/tmp/{n}.png',timeout=120000);im=Image.open(f'/tmp/{n}.png').convert('RGB');im.save(f'out/i/{n}.webp',quality=80,method=6)
            if n=='w':im.resize((1200,675)).crop((0,22,1200,652)).save('out/i/og.jpg',quality=84)
        await b.close()
asyncio.run(main())
