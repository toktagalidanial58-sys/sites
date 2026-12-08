import asyncio
from playwright.async_api import async_playwright
K=['solitaire','eternity','signet','studs','pendant','wedding']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg = await b.new_page(viewport={'width':900,'height':1100})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        for k in K:
            await pg.goto(f'http://localhost:8765/thumbs.html?k={k}')
            await pg.wait_for_selector('body[data-done]', timeout=60000)
            await pg.locator('#c').screenshot(path=f'/tmp/t_{k}.png')
        print(errs)
        await b.close()
asyncio.run(main())
