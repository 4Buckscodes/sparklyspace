const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname; const mime = { '.html':'text/html','.js':'text/javascript' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(r => server.listen(0, r)); const port = server.address().port;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const s of ['office', 'washroom']) {
    const p = await b.newPage({ viewport: { width: 1800, height: 1200 } });
    p.on('pageerror', e => console.log('PAGEERR', s, e.message)); p.on('console', m => m.type() === 'error' && console.log('ERR', s, m.text()));
    await p.goto(`http://localhost:${port}/interiors.html?scene=${s}`); await p.waitForFunction('window.ready', null, { timeout: 90000 });
    await p.screenshot({ path: `flyers/img/${s}-render.png` }); console.log('shot', s); await p.close();
  }
  await b.close(); server.close();
})();
