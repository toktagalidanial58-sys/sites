const puppeteer = require('/opt/npm-tools/node_modules/puppeteer');
const fs = require('fs');
(async () => {
  const [,, out, ...ts] = process.argv;
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--allow-file-access-from-files', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on('console', m => console.log('LOG', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8777/index.html', { waitUntil: 'load' });
  await p.waitForFunction('window.ready === true', { timeout: 60000 });
  const el = await p.$('#stage');
  for (const t of ts) { const t0 = Date.now(); await p.evaluate(x => window.renderAt(x), +t); await el.screenshot({ path: `${out}_${t}.jpg`, type: 'jpeg', quality: 90 }); console.log(t, Date.now() - t0, 'ms'); }
  await b.close();
})();
