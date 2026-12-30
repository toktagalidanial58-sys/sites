import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8124/index.html?n=Test'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']+([] if 'https' in U else ['--no-proxy-server']))
        for cpu in(1,4):
            c=await b.new_context(viewport={'width':440,'height':860},has_touch=True,is_mobile=True,bypass_csp=False);pg=await c.new_page();er=[]
            pg.on('console',lambda m:er.append(m.text) if m.type=='error' else 0);pg.on('pageerror',lambda e:er.append(str(e)))
            await pg.add_init_script('window.__f=[]');s=await c.new_cdp_session(pg);await s.send('Emulation.setCPUThrottlingRate',{'rate':cpu})
            await pg.goto(U);print('--- процессор медленнее в',cpu)
            async def rep(t,w):
                await pg.wait_for_timeout(w);f=await pg.evaluate("(()=>{const a=window.__f;window.__f=[];return a})()")
                if len(f)<2:print(t,'кадров',len(f),await pg.evaluate('window.__p'));return
                d=[y[0]-x[0] for x,y in zip(f,f[1:])];st=[abs(y[1]-x[1]) for x,y in zip(f,f[1:])]
                print(t,'кадры',f[0][1],'→',f[-1][1],'показано',len(f),'за',round(f[-1][0]-f[0][0]),'мс; худшая пауза',round(max(d)),'пропусков',sum(x>.5 for x in st),'сейчас',await pg.evaluate('window.__p'))
            await rep('вступление',7000)
            await pg.evaluate("document.documentElement.style.scrollBehavior='auto'")
            q=lambda k:pg.evaluate(f"(()=>{{const h=document.querySelector('#how');scrollTo(0,h.offsetTop+(h.offsetHeight-innerHeight)*{k})}})()")
            for k,w in((.1,2600),(.35,2600),(.6,2600),(.9,3200)):await q(k);await rep(k,w)
            await q(.6);await rep('назад .6',2000);await q(.1);await rep('назад .1',2500);await q(.9);await rep('вперёд через всё',4500)
            await q(.35);await pg.wait_for_timeout(500);await q(.6);await rep('передумал на ходу',3000)
            print('ошибки',er);await c.close()
        await b.close()
asyncio.run(main())
