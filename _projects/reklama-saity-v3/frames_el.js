const puppeteer = require('/opt/npm-tools/node_modules/puppeteer');
const fs = require('fs'); const RM = JSON.parse(fs.readFileSync(__dirname + '/el/remap.json')); function remap(t){ const N=RM.new,O=RM.old; if(t<=N[0])return O[0]; for(let i=1;i<N.length;i++) if(t<=N[i]) return O[i-1]+(t-N[i-1])/(N[i]-N[i-1])*(O[i]-O[i-1]); return O[O.length-1]; }
(async () => {
  const [,, dir, list] = process.argv; const FPS = 30;
  const frames = list.includes(':') ? (()=>{const [a,b]=list.split(':').map(Number);return Array.from({length:b-a},(_,i)=>a+i);})() : list.split(',').map(Number);
  const br = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type()==='error') console.log('CON', m.text()); });
  await p.goto('http://127.0.0.1:8791/index.html', { waitUntil: 'load' });
  await p.waitForFunction('window.ready === true', { timeout: 90000 });
  let t0=Date.now();
  for (const f of frames) { const d = await p.evaluate(x => window.renderAt(x), remap(f / FPS)); fs.writeFileSync(`${dir}/f${String(f).padStart(4, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  console.log('DONE', frames.length, ((Date.now()-t0)/frames.length).toFixed(0)+'ms/f');
  await br.close();
})();
