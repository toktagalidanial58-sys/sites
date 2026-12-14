import asyncio, sys, os, mimetypes, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).parent
mimetypes.add_type('font/woff2', '.woff2')

async def handle(route):
    p = route.request.url.split('://local/', 1)[1].split('?')[0]
    f = ROOT / p
    if not f.exists(): return await route.fulfill(status=404, body='')
    await route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': mimetypes.guess_type(str(f))[0] or 'application/octet-stream'})

async def main():
    mode = sys.argv[1]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route('http://local/**', handle)
        await pg.goto('http://local/ad.html'); await pg.wait_for_function('window.ready'); await pg.wait_for_timeout(500)
        if mode == 'prev':
            os.makedirs(ROOT / 'p', exist_ok=True)
            for t in [float(x) for x in sys.argv[2].split(',')]:
                await pg.evaluate(f'render({t})'); await pg.screenshot(path=str(ROOT / f'p/p_{t:05.2f}.jpg'), type='jpeg', quality=80)
        else:
            a, bn = int(sys.argv[2]), int(sys.argv[3]); os.makedirs(ROOT / 'fr', exist_ok=True)
            for i in range(a, bn):
                await pg.evaluate(f'render({i/30})'); await pg.screenshot(path=str(ROOT / f'fr/{i:05d}.jpg'), type='jpeg', quality=92)
        print('errs', errs)
        await b.close()
asyncio.run(main())
