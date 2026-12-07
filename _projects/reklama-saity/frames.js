const puppeteer = require('/opt/npm-tools/node_modules/puppeteer');
(async () => {
  const [,, dir, a, b] = process.argv; const FPS = 30;
  const br = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8777/index.html', { waitUntil: 'load' });
  await p.waitForFunction('window.ready === true', { timeout: 60000 });
  const el = await p.$('#stage');
  for (let f = +a; f < +b; f++) { await p.evaluate(x => window.renderAt(x), f / FPS); await el.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 }); if (f % 50 === 0) console.log(f); }
  await br.close(); console.log('DONE');
})();
