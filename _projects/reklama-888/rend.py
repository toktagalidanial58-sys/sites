import asyncio, sys, subprocess, time
from playwright.async_api import async_playwright
mode=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8844','-d','/home/claude/ad'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader'])
    pg=await b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8844/ad.html');await pg.wait_for_function('window.ready');await pg.wait_for_timeout(800)
    if mode=='prev':
      ts=[float(x) for x in sys.argv[2].split(',')]
      for t in ts:
        await pg.evaluate(f'render({t})');await pg.screenshot(path=f'p_{t:05.2f}.jpg',type='jpeg',quality=80)
    else:
      import os;os.makedirs('fr',exist_ok=True)
      n=int(37.3*30)
      for i in range(n):
        await pg.evaluate(f'render({i/30})');await pg.screenshot(path=f'fr/{i:05d}.jpg',type='jpeg',quality=92)
        if i%150==0: print(i,flush=True)
    print('errs',errs)
    await b.close()
asyncio.run(main());srv.kill()
