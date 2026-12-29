import sys,asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    w,h=map(int,sys.argv[1].split('x'));q=sys.argv[2];steps=sys.argv[3].split(',');W=int(sys.argv[4]);n=int(sys.argv[5])
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server','--enable-unsafe-swiftshader','--use-angle=swiftshader','--ignore-gpu-blocklist'])
        mob=w<800
        c=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,bypass_csp=True)
        pg=await c.new_page();pg.on('console',lambda m:print('C',m.text[:500]) if m.type in('error','warning') and 'GL_' not in m.text else None);pg.on('pageerror',lambda e:print('E',str(e)[:600]))
        await pg.goto('http://localhost:8123/index.html?'+q);await pg.wait_for_function("document.documentElement.classList.contains('rd')",timeout=120000)
        await pg.wait_for_function('window.__ok===1',timeout=120000);await pg.add_style_tag(content='html{scroll-behavior:auto!important}')
        print('overflow',await pg.evaluate('document.documentElement.scrollWidth-innerWidth'))
        im=[]
        for i,s in enumerate(steps):
            if s[0]=='#':await pg.evaluate(f"window.scrollTo(0,document.querySelector('{s}').getBoundingClientRect().top+scrollY)")
            elif s[0]=='.':await pg.evaluate(f"window.scrollTo(0,document.querySelector('{s}').getBoundingClientRect().top+scrollY)")
            else:
                await pg.evaluate(f"(()=>{{const e=document.querySelector('#how');window.scrollTo(0,{s}<0?{s}*-1*document.querySelector('#price').offsetTop:e.offsetTop+(e.offsetHeight-innerHeight)*{s})}})()")
            await pg.wait_for_timeout(400)
            await pg.evaluate("dispatchEvent(new Event('scroll'))")
            await pg.wait_for_timeout(7000 if s[0] not in '#.' or s in('#price','#hero') else 3600)
            f=f'/tmp/p{i}.png';await pg.screenshot(path=f,timeout=180000);im.append(Image.open(f).convert('RGB'))
        H=W*h//w;o=Image.new('RGB',(W*n,H*((len(im)+n-1)//n)))
        for i,x in enumerate(im):o.paste(x.resize((W,H)),(i%n*W,i//n*H))
        o.save('/tmp/pg.png');await b.close()
asyncio.run(main())
