import asyncio, sys, subprocess, time, os
from playwright.async_api import async_playwright
mode=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8866','-d','/home/claude/ad2'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader'])
    pg=await b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8866/ad.html');await pg.wait_for_function('window.ready');await pg.wait_for_timeout(800)
    if mode=='prev':
      for t in [float(x) for x in sys.argv[2].split(',')]:
        await pg.evaluate(f'render({t})');await pg.screenshot(path=f'p/p_{t:05.2f}.jpg',type='jpeg',quality=80)
    else:
      a,bn=int(sys.argv[2]),int(sys.argv[3]);os.makedirs('fr',exist_ok=True)
      for i in range(a,bn):
        await pg.evaluate(f'render({i/30})');await pg.screenshot(path=f'fr/{i:05d}.jpg',type='jpeg',quality=92)
    print('errs',errs)
    await b.close()
asyncio.run(main());srv.kill()
