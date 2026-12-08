// End-to-end check in Chromium at iPhone and desktop sizes. Usage: node tests/e2e.js http://localhost:8765/ outdir
const { chromium, devices } = require('playwright');
const base = process.argv[2], out = process.argv[3];
(async () => {
  const browser = await chromium.launch();
  const results = []; const ok = (name, cond, info = '') => { results.push([cond ? 'PASS' : 'FAIL', name, info]); };
  for (const [label, ctxOpts] of [['iphone', devices['iPhone 13']], ['desktop', { viewport: { width: 1366, height: 860 } }]]) {
    const ctx = await browser.newContext(ctxOpts); const page = await ctx.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    // first run: experience question and daily goal
    await page.goto(base + 'index.html#/today'); await page.waitForSelector('#lvl');
    await page.screenshot({ path: `${out}/${label}-onboarding.png` });
    await page.click('#lvl button[data-v="zero"]'); await page.waitForSelector('#goal'); await page.waitForTimeout(600); // a settings re-render must not jump back
    ok(`${label} onboarding reaches the daily goal step`, !!(await page.$('#goal')));
    await page.click('#goal button[data-v="20"]'); await page.click('#ok'); await page.waitForSelector('.hello');
    ok(`${label} beginner starts at Starter 1`, /Starter 1: What is a program/.test(await page.textContent('.hello')), await page.textContent('.hello'));
    await page.screenshot({ path: `${out}/${label}-today.png`, fullPage: false });
    // horizontal overflow check on every main screen
    for (const r of ['today', 'learn', 'lesson/Z03', 'p1', 'p2', 'tracker', 'freq', 'progress', 'settings', 'more', 'lab', 'concept/3.1.2', 'lesson/L01', 'topic/3', 'pseudo', 'scratch']) {
      await page.goto(base + 'index.html#/' + r); await page.waitForTimeout(250);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(`${label} ${r} no sideways scroll`, ov <= 1, 'overflow ' + ov);
      if (['learn', 'tracker', 'freq', 'p2'].includes(r)) await page.screenshot({ path: `${out}/${label}-${r.replace('/', '_')}.png` });
    }
    // a session: answer whatever comes until 6 tasks are done
    await page.goto(base + 'index.html#/today'); await page.click('.hello ~ a#cont');
    await page.waitForSelector('#task');
    let answered = 0, sawSheet = false;
    for (let step = 0; step < 25 && answered < 6; step++) {
      await page.waitForTimeout(150);
      if (await page.$('.done-hero')) break;
      if (step === 1) { ok(`${label} bottom nav hidden while playing`, !(await page.isVisible('#bnav')) || label === 'desktop'); }
      if (await page.$('#go')) { await page.click('#go'); continue; }
      if (await page.$('.opt:not([disabled])')) { await page.click('.opt:not([disabled])'); answered++; }
      else if (await page.$('#f #ans')) { await page.fill('#ans', '1'); await page.click('#f button'); answered++; }
      else if (await page.$('#mark')) { await page.click('#mark'); await page.click('#sb button[data-k="1"]'); await page.click('#save'); answered++; continue; }
      else if (await page.$('#chk') && await page.$('textarea#ans')) { await page.fill('textarea#ans', '1'); await page.click('#chk'); answered++; }
      else if (await page.$('.codeview.pick')) { await page.click('.codeview.pick .ln'); answered++; }
      else if (await page.$('input.blank')) { for (const b of await page.$$('input.blank')) await b.fill('x'); await page.click('#chk'); await page.waitForSelector('.sheet', { timeout: 60000 }); answered++; }
      else if (await page.$('#skip')) { await page.click('#skip'); continue; }
      if (await page.$('.sheet')) sawSheet = true;
      if (step === 2) await page.screenshot({ path: `${out}/${label}-question.png` });
      if (await page.$('#cont')) await page.click('#cont');
    }
    ok(`${label} answered questions in a session`, answered >= 3, 'answered ' + answered);
    if (!(await page.$('.done-hero'))) await page.click('#pExit').catch(() => {}); await page.waitForTimeout(300);
    const summary = await page.$('.done-hero');
    ok(`${label} answer shows the result sheet`, sawSheet);
    ok(`${label} end-of-session summary`, !!summary);
    if (summary) await page.screenshot({ path: `${out}/${label}-summary.png`, fullPage: true });
    const nEv = await page.evaluate(() => JSON.parse(localStorage.getItem('cs1cp2.v1')).events.length);
    ok(`${label} progress saved to localStorage`, nEv >= 3, nEv + ' events');
    // reload keeps progress
    await page.reload(); await page.waitForSelector('#main .hello, #main h1');
    const nEv2 = await page.evaluate(() => window.STORE.S.events.length);
    ok(`${label} progress survives reload`, nEv2 === nEv, `${nEv2}`);
    if (label === 'desktop') {
      // Python with input()
      await page.goto(base + 'index.html#/scratch'); await page.waitForSelector('#ed textarea');
      await page.evaluate(() => { const ta = document.querySelector('#ed textarea'); ta.value = "n = int(input('How many? '))\nfor i in range(n):\n    print('line', i)\nprint(sum(range(n)))"; ta.dispatchEvent(new Event('input')); });
      await page.click('#run');
      await page.waitForSelector('.inrow:not(.hide) input', { timeout: 90000 });
      await page.fill('.inrow input', '3'); await page.press('.inrow input', 'Enter');
      await page.waitForFunction(() => /line 2\s*\n3/.test(document.querySelector('.out').textContent), null, { timeout: 30000 }).catch(() => {});
      const outText = await page.textContent('.out');
      ok('Python runs with input()', /How many\? 3[\s\S]*line 0[\s\S]*line 2[\s\S]*\n3/.test(outText), JSON.stringify(outText));
      await page.screenshot({ path: `${out}/desktop-python.png` });
      // infinite loop is stopped
      await page.evaluate(() => { const ta = document.querySelector('#ed textarea'); ta.value = 'while True:\n    pass'; ta.dispatchEvent(new Event('input')); });
      await page.click('#run'); await page.waitForFunction(() => /Timeout/.test(document.querySelector('.out').textContent), null, { timeout: 20000 }).catch(() => {});
      ok('infinite loop stopped by time limit', /Timeout/.test(await page.textContent('.out')));
      // error message mapping
      await page.evaluate(() => { const ta = document.querySelector('#ed textarea'); ta.value = "x = 5\nprint('a' + x)"; ta.dispatchEvent(new Event('input')); });
      await page.click('#run'); await page.waitForFunction(() => /TypeError/.test(document.querySelector('.out').textContent), null, { timeout: 30000 }).catch(() => {});
      ok('friendly runtime error with line number', /TypeError \(line 2\)/.test(await page.textContent('.out')), await page.textContent('.out'));
      // PLS reference page (1CP2 has no pseudocode command set: the page shows the Programming Language Subset)
      await page.goto(base + 'index.html#/pseudo'); await page.waitForTimeout(300);
      ok('PLS reference page renders', /Programming Language Subset/i.test(await page.textContent('#main')));
      // lab task check passes with the official solution
      await page.goto(base + 'index.html#/labtask/dbg1'); await page.waitForSelector('#ed textarea');
      const sol = await page.evaluate(() => window.LAB.find(t => t.id === 'dbg1').sol);
      await page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s; ta.dispatchEvent(new Event('input')); }, sol);
      await page.click('#chk'); await page.waitForSelector('#fb .fb', { timeout: 30000 });
      ok('lab task passes tests with correct code', !!(await page.$('#fb .fb.ok')), await page.textContent('#fb'));
      await page.screenshot({ path: `${out}/desktop-lab.png`, fullPage: true });
      // new 1CP2 lab styles in the browser (Pyodide): turtle drawing, rearrange-only check, choose-the-lines, CSV file output
      for (const id of ['tur1', 'tur3', 'arr1', 'cho1', 'csv1', 'q6a']) {
        await page.goto(base + 'index.html#/labtask/' + id); await page.waitForSelector('#ed textarea');
        const s2 = await page.evaluate(i => window.LAB.find(t => t.id === i).sol, id);
        await page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s; ta.dispatchEvent(new Event('input')); }, s2);
        await page.click('#chk'); await page.waitForSelector('#fb .fb', { timeout: 30000 });
        ok(`lab ${id} passes with its solution`, !!(await page.$('#fb .fb.ok')), (await page.textContent('#fb')).slice(0, 300));
      }
      await page.goto(base + 'index.html#/labtask/tur1'); await page.waitForSelector('#ed textarea');
      await page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s; ta.dispatchEvent(new Event('input')); }, await page.evaluate(() => window.LAB.find(t => t.id === 'tur1').sol));
      await page.click('#run'); await page.waitForSelector('.turtle-out svg line, .turtle-out svg path, .turtle-out svg polyline', { timeout: 30000 }).catch(() => {});
      ok('turtle drawing is shown after Run', !!(await page.$('.turtle-out svg')));
      await page.screenshot({ path: `${out}/desktop-turtle.png` });
      // a rearrange task rejects edited lines even if the output is right
      await page.goto(base + 'index.html#/labtask/arr1'); await page.waitForSelector('#ed textarea');
      await page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s + '\n# extra line'; ta.dispatchEvent(new Event('input')); }, await page.evaluate(() => window.LAB.find(t => t.id === 'arr1').sol));
      await page.click('#chk'); await page.waitForSelector('#fb .fb', { timeout: 30000 });
      ok('rearrange task rejects added lines', !(await page.$('#fb .fb.ok')), (await page.textContent('#fb')).slice(0, 200));
      // wrong code fails
      await page.goto(base + 'index.html#/labtask/dbg2'); await page.waitForSelector('#ed textarea');
      await page.click('#chk'); await page.waitForSelector('#fb .fb', { timeout: 30000 });
      ok('lab task fails with the buggy starting code', !!(await page.$('#fb .fb.bad')));
      // a full starter lesson, done properly: run, predict, mcq, fill, code
      await page.goto(base + 'index.html#/lesson/Z01'); await page.click('#start'); await page.click('#go');
      const Z = await page.evaluate(() => window.ZERO[0].steps);
      let sheetOk = 0;
      for (const st of Z) {
        await page.waitForSelector('#task');
        if (st.t === 'read') await page.click('#cont');
        else if (st.t === 'run') { await page.click('#run'); await page.waitForSelector('#cont:not([disabled])', { timeout: 90000 }); await page.click('#cont'); }
        else if (st.t === 'predict') { await page.fill('textarea#ans', st.a); await page.click('#chk'); sheetOk += !!(await page.$('.sheet.ok')); await page.click('#cont'); }
        else if (st.t === 'mcq') { const opts = await page.$$('.opt'); for (const o of opts) if ((await o.getAttribute('data-i')) === String(st.a)) { await o.click(); break; } sheetOk += !!(await page.$('.sheet.ok')); await page.click('#cont'); }
        else if (st.t === 'fill') { const bs = await page.$$('input.blank'); for (let j = 0; j < bs.length; j++) await bs[j].fill(st.blanks[j][0].replace(/'/g, '"')); await page.click('#chk'); await page.waitForSelector('.sheet'); sheetOk += !!(await page.$('.sheet.ok')); await page.click('#cont'); }
        else if (st.t === 'code') { await page.evaluate(s => { const ta = document.querySelector('#ed textarea'); ta.value = s; ta.dispatchEvent(new Event('input')); }, st.sol); await page.click('#chk'); await page.waitForSelector('.sheet', { timeout: 30000 }); sheetOk += !!(await page.$('.sheet.ok')); await page.click('#cont'); }
      }
      await page.waitForSelector('.done-hero');
      const graded = Z.filter(s => ['predict', 'mcq', 'fill', 'code'].includes(s.t)).length;
      ok('starter lesson: every correct answer marked correct', sheetOk === graded, `${sheetOk}/${graded}`);
      ok('starter lesson: completion screen and lesson saved', /Lesson complete/.test(await page.textContent('.done-hero')) && await page.evaluate(() => window.ENGINE.model().lessonsDone.has('Z01')));
      await page.screenshot({ path: `${out}/desktop-lesson-done.png`, fullPage: true });
      ok('next lesson is Starter 2 after Starter 1', await page.evaluate(() => window.ENGINE.nextLesson(window.ENGINE.model()).id === 'Z02'));
      // two learning paths: Learn is Python only, Paper 1 has its own lesson path
      await page.goto(base + 'index.html#/learn'); await page.waitForSelector('.node');
      const learnIds = await page.$$eval('.node', as => as.map(a => a.getAttribute('href').split('/').pop()));
      ok('Learn shows only the Python track (40 lessons, no Paper 1 theory)', learnIds.length === 40 && await page.evaluate(ids => ids.every(id => window.ENGINE.LESSONS.find(l => l.id === id).track === 'P2'), learnIds), learnIds.length + '');
      await page.goto(base + 'index.html#/p1'); await page.waitForSelector('#p1path .node');
      const p1Ids = await page.$$eval('#p1path .node', as => as.map(a => a.getAttribute('href').split('/').pop()));
      ok('Paper 1 has its own path of 25 theory lessons, topics 1 to 5', p1Ids.length === 25 && p1Ids[0] === 'L11' && p1Ids[p1Ids.length - 1] === 'L45', p1Ids.join(','));
      ok('Paper 1 path links the Python lessons that cover topic 1', (await page.$$eval('#p1path .also a', as => as.map(a => a.getAttribute('href')))).length === 7);
      ok('Paper 1 practice buttons are still there', !!(await page.$('#mix')) && !!(await page.$('#ext')));
      await page.click('#p1path a.node[href="#/lesson/L37"]'); await page.waitForSelector('.hero');
      ok('a Paper 1 lesson links back to Paper 1 and keeps Paper 1 highlighted', /Paper 1/.test(await page.textContent('#main p a')) && /Paper 1 · Lesson/.test(await page.textContent('.hero')) && /Paper 1/.test(await page.textContent('#side a.on')));
      await page.goto(base + 'index.html#/lesson/L01'); await page.waitForSelector('.hero');
      ok('a Python lesson links back to Learn Python', /Learn Python/.test(await page.textContent('#main p a')) && /Learn/.test(await page.textContent('#side a.on')));
      // synced or imported data cannot inject markup (events from a sync code or backup are untrusted)
      const inj = await page.evaluate(() => {
        window.__xss = 0; const bad = '<img src=x onerror="window.__xss=1">';
        const n = window.STORE.merge([{ i: 'evil-1', t: Date.now(), y: 'race', c: 'debug', v: bad }, { i: 'evil-2', t: Date.now(), y: 'sess', c: 'session', v: { n: bad, acc: 1 } }, { i: 'evil-3', t: Date.now(), y: 'nope' }, { i: 'ok-1', t: Date.now(), y: 'race', c: 'blitz:binary', v: 7 }]);
        const s = window.STORE.cleanSettings({ minutes: bad, xpGoal: bad, theme: 'dark', updated: Date.now() + 1e12, evil: 1 });
        return { n, s };
      });
      ok('merge keeps only well-formed events', inj.n === 1, JSON.stringify(inj));
      ok('synced settings are whitelisted and a far-future time is clamped', JSON.stringify(Object.keys(inj.s).sort()) === '["theme","updated"]' && inj.s.updated < Date.now() + 6 * 60e3, JSON.stringify(inj.s));
      await page.goto(base + 'index.html#/today'); await page.waitForSelector('.games'); const games = await page.textContent('.games');
      await page.goto(base + 'index.html#/progress'); await page.waitForSelector('h1'); const pb = await page.textContent('#main');
      ok('valid personal bests show, injected markup never runs', /best 7/.test(games) && /Binary blitz: 7/.test(pb) && await page.evaluate(() => window.__xss === 0), games);
      // export/import round trip
      const exp = await page.evaluate(() => window.STORE.exportJSON());
      const n = await page.evaluate(t => { window.STORE.reset(); return window.STORE.importJSON(t); }, exp);
      ok('export then import restores every event', n === JSON.parse(exp).events.length, n + ' imported');
    } else {
      // mobile editor: symbol bar inserts text and Enter auto-indents
      await page.goto(base + 'index.html#/scratch'); await page.waitForSelector('#ed textarea');
      await page.evaluate(() => { const ta = document.querySelector('#ed textarea'); ta.value = ''; ta.dispatchEvent(new Event('input')); ta.focus(); });
      await page.keyboard.type('if x > 1'); await page.click('.symbar button[data-s=":"]'); await page.keyboard.press('Enter'); await page.keyboard.type('print(x)');
      const v = await page.$eval('#ed textarea', t => t.value);
      ok('iphone symbol bar + auto-indent', v === 'if x > 1:\n    print(x)', JSON.stringify(v));
      const fs = await page.$eval('#ed textarea', t => getComputedStyle(t).fontSize);
      ok('iphone editor font 16px (no zoom on focus)', fs === '16px', fs);
      await page.screenshot({ path: `${out}/iphone-editor.png` });
      const tap = await page.$$eval('.bnav a', as => as.map(a => a.getBoundingClientRect().height));
      ok('bottom nav tap targets >= 44px', tap.every(h => h >= 44), tap.join(','));
    }
    ok(`${label} no JavaScript errors`, errors.length === 0, errors.slice(0, 5).join(' | '));
    await ctx.close();
  }
  await browser.close();
  for (const r of results) console.log(r[0], r[1], r[0] === 'FAIL' ? r[2] : '');
  console.log(results.filter(r => r[0] === 'FAIL').length + ' failures of ' + results.length);
})();
