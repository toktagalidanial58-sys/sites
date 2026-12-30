import asyncio,json,base64,os
from playwright.async_api import async_playwright
O='/home/claude/dom/kino/tree/';os.makedirs(O,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);pg=await b.new_page()
        pg.on('pageerror',lambda e:print('E',e))
        await pg.goto('file:///tmp/tr/i.html');await pg.wait_for_function('window.ok');pr=await pg.evaluate('presets');print(pr)
        for n,ps,s in(('aspenA','Aspen Medium',11),('aspenB','Aspen Medium',77),('aspenS','Aspen Small',5),('pineA','Pine Medium',4),('pineB','Pine Large',21),('ash','Ash Medium',9),('bush','Bush 1',3)):
            if ps not in pr:print('no',ps);continue
            d=await pg.evaluate('([p,s])=>{window.T=mk(p,s);return{b:T.b,l:T.l,o:T.o}}',[ps,s]);await pg.wait_for_timeout(900)
            json.dump(d,open(O+n+'.json','w'));print(n,len(d['b']['i'])//3,len(d['l']['i'])//3,max(d['b']['p'][1::3]))
            for k in('b','l'):
                t=await pg.evaluate(f'T.{k}t()')
                for q,v in t.items():open(f'{O}{n.rstrip("ABS") if n[-1] in "ABS" else n}_{k}_{q}.png','wb').write(base64.b64decode(v.split(',')[1]))
        await b.close()
asyncio.run(main())
