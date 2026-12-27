import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';
const MT={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',woff2:'font/woff2'};
const S=http.createServer((q,r)=>{let f='site'+q.url.split('?')[0];if(f.endsWith('/'))f+='index.html';try{r.setHeader('content-type',MT[f.split('.').pop()]||'application/octet-stream');r.end(fs.readFileSync(f))}catch{console.log('404',f);r.statusCode=404;r.end()}}).listen(8126);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const x=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.setDefaultTimeout(40000);
await p.goto('http://localhost:8126/?n=<b>Тест</b>&wa=77001234567&r=5&c=114');await p.waitForFunction(()=>window.__m,{timeout:90000});await p.waitForTimeout(4000);
await p.evaluate(()=>{document.documentElement.style.scrollBehavior='auto'});await p.evaluate(()=>{const e=document.querySelector('#calc');scrollTo(0,e.getBoundingClientRect().top+scrollY)});let n0=0;await p.evaluate(()=>{window.rf=0;const o=requestAnimationFrame;window.requestAnimationFrame=f=>o(t=>{window.rf++;const a=performance.now();f(t);window.lt=performance.now()-a})});await p.waitForTimeout(3000);console.log('idle',await p.evaluate(()=>[rf,lt]));await p.evaluate(()=>document.querySelectorAll('#items button[data-d="1"]').forEach(b=>b.click()));for(let i=0;i<8;i++){await p.waitForTimeout(1000);console.log(await p.evaluate(()=>[rf,lt,!!__m.D]))}await b.close();S.close();process.exit();
const go=s=>p.evaluate(s=>{const e=document.querySelector(s);scrollTo(0,e.getBoundingClientRect().top+scrollY-200)},s);
const T=s=>p.evaluate(s=>document.querySelector(s).innerText.replace(/\n+/g,' | ').slice(0,260),s);
console.log('injected?',await p.evaluate(()=>!!document.querySelector('header b')));
await go('#magnet');await p.waitForTimeout(2500);
const mb=await p.$$('#magnet button');for(const q of mb){await q.tap();await p.waitForTimeout(6000);console.log('M',await q.innerText(),'->',(await T('#magnet')).slice(-190))}
await go('.gr .bt, .gr button');const gb=await p.$$('.gr button');await gb[1].tap();await p.waitForTimeout(1500);console.log('SLIP',await T('.gr'));
await go('#road button');const rb=await p.$$('#road button');await rb[1].tap();await p.waitForTimeout(900);console.log('ROAD',await T('#road'));
await go('#ask');const chips=await p.$$('#ask button');for(const c of chips)if(/Чёрный|вывоз/.test(await c.innerText()))await c.tap();
await p.fill('#ask input','Ерлан');console.log('FORM',decodeURIComponent(await p.getAttribute('#fb','href')));
const lg=await p.$$('#lg button');await lg[1].tap();await p.waitForTimeout(500);console.log('KZ',decodeURIComponent(await p.getAttribute('#fb','href')),'|',await T('footer'));
console.log(await p.evaluate(()=>[...document.links].map(a=>a.getAttribute('href')).filter((v,i,a)=>a.indexOf(v)===i).map(v=>decodeURIComponent(v).slice(0,90)).join('\n')));
await b.close();S.close();
