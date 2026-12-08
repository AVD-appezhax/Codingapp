// Checks the standalone install works offline: app shell from the service worker cache, Python from the Pyodide cache.
// Usage: node tests/offline.js http://localhost:8765/
const { chromium } = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto(base + 'index.html#/scratch');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload(); await p.waitForSelector('#run');
  await p.click('#run'); await p.waitForSelector('.inrow:not(.hide) input', { timeout: 90000 }); // Python downloaded once, now cached
  await ctx.setOffline(true);
  await p.goto(base + 'index.html#/tracker'); await p.waitForSelector('#rows', { timeout: 10000 });
  console.log('offline: tracker rows', (await p.$$('#rows a.item')).length);
  await p.goto(base + 'index.html#/scratch'); await p.waitForSelector('#run'); await p.click('#run');
  const ok = await p.waitForSelector('.inrow:not(.hide) input', { timeout: 60000 }).then(() => true).catch(() => false);
  console.log('offline: Python runs', ok);
  await b.close();
  process.exit(ok ? 0 : 1);
})();
