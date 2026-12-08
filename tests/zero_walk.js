// Walks every "Coding from zero" lesson in the browser with the reference answers:
// every graded step must be marked correct, run steps must run, and a wrong fill must be marked wrong.
// Usage: node tests/zero_walk.js http://localhost:8765/
const { chromium } = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + 'index.html#/today');
  await page.evaluate(() => { window.STORE.setSetting('onboarded', true); window.STORE.setSetting('sound', false); });
  const Z = await page.evaluate(() => window.ZERO);
  const bad = []; let graded = 0, runs = 0;
  const setCode = s => page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s; ta.dispatchEvent(new Event('input')); }, s);
  for (const z of Z) {
    await page.goto(base + 'index.html#/lesson/' + z.id); await page.click('#start'); await page.click('#go');
    for (let i = 0; i < z.steps.length; i++) {
      const st = z.steps[i], id = z.id + ':' + i; await page.waitForSelector('#task');
      const grade = async () => { await page.waitForSelector('.sheet', { timeout: 60000 }); graded++; if (!(await page.$('.sheet.ok'))) bad.push(id + ' ' + st.t + ': ' + (await page.textContent('#fb')).slice(0, 160)); await page.click('#cont'); };
      if (st.t === 'read') await page.click('#cont');
      else if (st.t === 'run') {
        await page.click('#run'); const ins = (st.in || []).slice();
        for (let k = 0; k < 40; k++) {
          if (await page.$('#cont:not([disabled])')) break;
          if (await page.isVisible('.inrow input')) { await page.fill('.inrow input', ins.length ? ins.shift() : '1'); await page.press('.inrow input', 'Enter'); }
          await page.waitForTimeout(150);
        }
        runs++;
        const txt = await page.textContent('.out'); const hasErr = !!(await page.$('.out .err'));
        if (hasErr !== !!st.expectError) bad.push(id + ' run: error=' + hasErr + ' ' + txt.slice(0, 160));
        await page.click('#cont');
      }
      else if (st.t === 'predict') { await page.fill('textarea#ans', st.a); await page.click('#chk'); await grade(); }
      else if (st.t === 'mcq') { await page.click(`.opt[data-i="${st.a}"]`); await grade(); }
      else if (st.t === 'fill') {
        if (i === z.steps.findIndex(s => s.t === 'fill')) { // one wrong attempt first: must be marked wrong, then comes back at the end
          for (const x of await page.$$('input.blank')) await x.fill('zzz'); await page.click('#chk'); await page.waitForSelector('.sheet', { timeout: 60000 });
          if (!(await page.$('.sheet.bad'))) bad.push(id + ' fill: wrong answer accepted'); await page.click('#cont');
          z.retryFill = st;
          continue;
        }
        const bs = await page.$$('input.blank'); for (let j = 0; j < bs.length; j++) await bs[j].fill(st.blanks[j][0]); await page.click('#chk'); await grade();
      }
      else if (st.t === 'code') { await setCode(st.sol); await page.click('#chk'); await grade(); }
    }
    if (z.retryFill) { // the missed fill comes back once
      await page.waitForSelector('input.blank');
      const bs = await page.$$('input.blank'); for (let j = 0; j < bs.length; j++) await bs[j].fill(z.retryFill.blanks[j][0]); await page.click('#chk'); await page.waitForSelector('.sheet'); graded++;
      if (!(await page.$('.sheet.ok'))) bad.push(z.id + ' retried fill not accepted'); await page.click('#cont');
    }
    await page.waitForSelector('.done-hero', { timeout: 20000 }).catch(() => bad.push(z.id + ' no completion screen'));
  }
  const done = await page.evaluate(() => window.ZERO.every(z => window.ENGINE.model().lessonsDone.has(z.id)));
  if (!done) bad.push('not every starter lesson recorded as done');
  if (errors.length) bad.push('JS errors: ' + errors.slice(0, 3).join(' | '));
  bad.forEach(x => console.log('PROBLEM', x));
  console.log(`walked ${Z.length} starter lessons: ${graded} graded steps, ${runs} run steps, ${bad.length} problems`);
  await b.close(); process.exit(bad.length ? 1 : 0);
})();
