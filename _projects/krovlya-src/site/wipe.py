import asyncio,urllib.parse
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server'])
        c=await b.new_context(viewport={'width':440,'height':900},has_touch=True,is_mobile=True,bypass_csp=True);pg=await c.new_page()
        await pg.goto('http://localhost:8124/index.html?n=Test&wa=77000000000&ig=test');await pg.wait_for_function('window.__ok===1')
        await pg.add_style_tag(content='html{scroll-behavior:auto!important}')
        await pg.evaluate("scrollTo(0,document.querySelector('#fm').getBoundingClientRect().top+scrollY-10)");await pg.wait_for_function('window.__h===1');await pg.wait_for_timeout(2500)
        im=[]
        for i,col in enumerate((4,2,3)):
            await pg.evaluate(f"document.querySelectorAll('#cl button')[{col}].click()")
            for w in(130,60,900):
                await pg.wait_for_timeout(w);d=await pg.evaluate("document.querySelector('#vw').toDataURL('image/jpeg')")
                import base64,io;im.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).resize((400,250)))
        o=Image.new('RGB',(1200,750));[o.paste(x,(i%3*400,i//3*250)) for i,x in enumerate(im)];o.save('/tmp/m9.png')
        print(await pg.evaluate("(()=>{let u;window.open=x=>{u=x};document.querySelector('#fm button.am').click();return decodeURIComponent(u)})()"))
        print(await pg.evaluate("[...document.querySelectorAll('a[target]')].map(a=>decodeURIComponent(a.href).slice(0,110))"))
        await b.close()
asyncio.run(main())
