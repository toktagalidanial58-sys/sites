import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';
const S=http.createServer((q,r)=>{try{const f='.'+q.url.split('?')[0];r.setHeader('content-type',f.endsWith('js')?'text/javascript':f.endsWith('html')?'text/html':'application/octet-stream');r.end(fs.readFileSync(f))}catch{r.statusCode=404;r.end()}}).listen(8124);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const run=async(w,h,js,d=2)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d});await p.goto('http://localhost:8124/t/lab.html');await p.waitForFunction('window.E');const u=await p.evaluate(`(async()=>{const c=document.getElementById('c');${js}})()`);await p.close();return u};
const sv=(n,u)=>fs.writeFileSync('site/img/'+n+'.webp',Buffer.from(u.split(',')[1],'base64')),Z="return c.toDataURL('image/webp',.86)";
for(const [n,w,h,v] of [['hero-m',390,800,0],['sort-m',390,800,1],['hero-d',1280,720,0],['sort-d',1280,720,1]])sv(n,await run(w,h,`const e=await E.heap(c,"/out/drop.bin");e.still(${v});${Z}`,w<500?2:1.5));
sv('magnet',await run(390,420,`const e=E.magnet(c);e.go(0);e.sim(110);${Z}`));
const t=await run(360,300,`return E.thumbs(c,[['radiator','radiator',[-1.2,0,.2]],['battery','battery',[0,.5,0]],['wheel','wheel',[1.1,.2,0]],['disc','disc',[.9,0,0]],['beam','beam',[0,.5,0]],['','bars'],['','cans'],['coil','coil',[.5,.3,0]]])`,1);for(const k in t)sv(k,t[k]);
await b.close();S.close();
