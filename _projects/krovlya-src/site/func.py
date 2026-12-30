import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server','--enable-unsafe-swiftshader','--use-angle=swiftshader','--ignore-gpu-blocklist'])
        for wa in('','77000000000'):
            c=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);pg=await c.new_page();er=[]
            pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:er.append(str(e)[:300]))
            await pg.goto(f'http://localhost:8124/index.html?n=Test%20%3Cb%3E&wa={wa}');await pg.wait_for_selector('html.rd',state='attached',timeout=120000)
            await pg.locator('#cl button').nth(2).click();await pg.locator('#fr').fill('10.5');await pg.locator('#ds').select_option(index=4);await pg.locator('#mt').select_option(index=1);await pg.locator('#wn').fill('Айгуль')
            if wa:
                async with c.expect_page() as n: await pg.locator('#fm button.am').click()
                import urllib.parse;print(urllib.parse.unquote((await n.value).url)[:400])
            else:
                await pg.locator('#fm button.am').click();print(await pg.locator('.bub').inner_text());await pg.locator('#dg button').click()
                
                await pg.evaluate('scrollTo(0,0)');await pg.wait_for_timeout(1500);await pg.locator('[data-l=kz]').click();print(await pg.locator('h1').inner_text(),'|',await pg.locator('.nm').inner_text())
            await pg.locator('#cs button').nth(3).click();print(await pg.locator('.sheet').inner_text());await pg.locator('#ms button').nth(1).click();print(await pg.locator('#tb').inner_text());print('errors',er);await c.close()
        await b.close()
asyncio.run(main())
