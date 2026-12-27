// проверка на компьютере: наборы «По работе», карточка, просмотр бумаги, языки
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='/home/claude/inst/web';const mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.glb':'model/gltf-binary','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml','.jpg':'image/jpeg'};
const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p=await b.newPage({viewport:{width:1440,height:900}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));p.on('console',m=>/Driver|404|net::|Failed to load/.test(m.text())||console.log('>',m.text().slice(0,300)));
await p.goto(`http://localhost:${s.address().port}/index.html?${process.argv[2]||''}`);await p.waitForTimeout(3000);
const go=(q,o=0)=>p.evaluate(([q,o])=>{scrollTo(0,document.querySelector(q).getBoundingClientRect().top+scrollY+o)},[q,o]);let i=0;const sh=()=>p.screenshot({path:`/tmp/b_${i++}.png`});
await go('#cat',300);await p.click('[data-md="j"]').catch(e=>console.log('нет переключателя',e.message.slice(0,80)));await p.waitForTimeout(700);await p.locator('[data-job]').nth(1).click();await p.waitForTimeout(1600);await sh();
await p.locator('.t:not([hidden]) [data-open]').first().click();await p.waitForTimeout(1200);await sh();await p.evaluate(()=>document.querySelector('#sh').close());
await go('#why',1000);await p.waitForTimeout(1500);await sh();
await go('#docs',60);await p.waitForTimeout(700);await p.locator('.dp').nth(2).click();await p.waitForTimeout(1200);await sh();await p.evaluate(()=>document.querySelector('#zm').close());
await go('#fs',-560);await p.waitForTimeout(700);await sh();
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(600);await p.locator('.hd [data-l="1"]').last().click().catch(e=>console.log('язык',e.message.slice(0,90)));await p.waitForTimeout(3500);await sh();
await b.close();s.close();
