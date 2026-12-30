import asyncio,base64,io
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server']);c=await b.new_context(viewport={'width':440,'height':900},has_touch=True,is_mobile=True,bypass_csp=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.goto('http://localhost:8124/index.html');await pg.evaluate("document.documentElement.style.scrollBehavior='auto';scrollTo(0,document.querySelector('#fm').offsetTop+document.querySelector('#price').offsetTop)")
        await pg.wait_for_function('window.__h===1',timeout=60000);await pg.wait_for_timeout(1500)
        print(await pg.evaluate("""async()=>{const f=document.querySelector('#fr'),q=document.querySelector('#sq'),set=v=>{f.value=v;f.dispatchEvent(new Event('input'))};set(8);await new Promise(r=>setTimeout(r,2500));
        const t0=performance.now(),d=[],D=CanvasRenderingContext2D.prototype.drawImage;let k=0,l=t0,w=0;CanvasRenderingContext2D.prototype.drawImage=function(...a){if(this.canvas.id==='vw'&&this.globalAlpha===1){const n=performance.now();k++;if(k>1)w=Math.max(w,n-l);l=n;}return D.apply(this,a)};set(16);await new Promise(r=>setTimeout(r,2500));CanvasRenderingContext2D.prototype.drawImage=D;return ['кадров',k,'за',Math.round(l-t0),'худшая пауза',Math.round(w),q.textContent]}"""))
        im=[]
        await pg.evaluate("document.querySelectorAll('#cl button')[4].click()")
        for i,w in enumerate((200,120,900)):
            await pg.wait_for_timeout(w);im.append(await pg.evaluate("document.querySelector('#vw').toDataURL('image/jpeg')"))
        await pg.evaluate("(()=>{const f=document.querySelector('#fr');f.value=9;f.dispatchEvent(new Event('input'))})()")
        for w in(250,150,1500):await pg.wait_for_timeout(w);im.append(await pg.evaluate("document.querySelector('#vw').toDataURL('image/jpeg')"))
        I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).resize((600,375)) for x in im];o=Image.new('RGB',(1800,750));[o.paste(x,(i%3*600,i//3*375)) for i,x in enumerate(I)];o.save('/tmp/m9.png');print('ошибки',er);await b.close()
asyncio.run(main())
