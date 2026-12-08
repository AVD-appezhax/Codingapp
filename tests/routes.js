// Checks every route survives the conversion to claude.ai-safe plain hashes, and that clicking links navigates.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.argv[2] + 'index.html'); await p.waitForSelector('#main .hello, #main h1, #lvl');
  const r = await p.evaluate(() => {
    const cases = ['today', 'learn', 'lesson/L07', 'lesson/L37', 'lesson/Z05', 'concept/3.1.2', 'concept/5.3.2', 'join/1234567890', 'p1', 'p2', 'topic/3', 'code/2', 'codeitem/' + encodeURIComponent('2.1.1#3'), 'lab', 'labtask/dbg1', 'scratch', 'pseudo', 'tracker', 'tracker?f=due', 'freq?p=P2', 'progress', 'settings', 'more', 'race/debug', 'blitz/binary', 'surprise', 'play'];
    return cases.map(c => { const pl = window.APP.plain('#/' + c); return [c, pl, window.APP.unplain(pl) === c && /^#[A-Za-z0-9-]+$/.test(pl)]; });
  });
  r.filter(x => !x[2]).forEach(x => console.log('FAIL', x));
  await p.click('.bnav a[href="#/p1"], .side a[href="#/p1"]').catch(async () => p.goto(process.argv[2] + 'index.html#p1'));
  await p.waitForTimeout(300); const h = await p.evaluate(() => location.hash);
  await p.click('a[href="#/topic/3"]'); await p.waitForTimeout(300); const h2 = await p.evaluate(() => location.hash + ' ' + document.querySelector('h1').textContent);
  console.log('hashes after clicks:', h, '|', h2, '| errors:', errs.length, '| route failures:', r.filter(x => !x[2]).length, 'of', r.length);
  await b.close();
})();
