// Task player: runs a queue of learn cards and questions, records attempts, ends with a summary.
(function () {
  const { esc, $, $$, md, inline, codeView, editor, consoleBox, runInteractive, toast, mascot } = window.UI;
  const E = window.ENGINE, C = window.C;
  const SRC = { lesson: 'New', review: 'Review', mixed: 'Mixed', warm: 'Warm-up', fix: 'Fix-up', surprise: 'Surprise!', exam: 'Exam practice', race: 'Race', blitz: 'Blitz', practice: 'Practice' };
  const YES = ['Correct!', 'Nice one!', 'Nailed it!', 'Exactly right!', 'Great job!', 'No bugs there!'];
  const NO = ['Not quite.', 'Not this time.', 'Close, but no.', 'Almost.', 'Good try.'];
  const NO_SUB = ['Better to slip here than in the exam hall.', 'Read why below. This is the useful kind of wrong.', 'It will come back later so you can nail it.', 'Even compilers complain sometimes.'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let P = null; // current run

  function start(queue, opts = {}) {
    P = { queue: queue.slice(), i: 0, opts, results: [], before: E.model(), t0: Date.now(), retried: new Set(), raceStart: Date.now(), penalties: 0 };
    window.APP.go('#/play');
    render();
  }
  function current() { return P; }
  function exit() { if (P && P.results.length && !P.ended) { finish(); return; } P = null; history.length > 1 ? history.back() : window.APP.go('#/today'); }

  function header(task) {
    const n = P.queue.length, i = P.i;
    const timer = P.opts.kind === 'blitz' ? `<span class="tag warn" id="clock">${Math.max(0, Math.ceil((P.opts.seconds * 1000 - (Date.now() - P.raceStart)) / 1000))}s</span>` : P.opts.kind === 'race' ? `<span class="tag warn" id="clock">0s</span>` : '';
    return `<div class="top"><button class="x" id="pExit" aria-label="End and see summary">✕</button><div class="prog" role="progressbar" aria-label="${esc(P.opts.title || 'Session')}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${Math.max(4, (i / n) * 100)}%"></i></div>${timer}<span class="cnt">${Math.min(i + 1, n)}/${n}</span></div>`;
  }
  function conceptLine(c, src) {
    const it = E.BY_ID[c]; if (!it) return '';
    return `<div class="row small" style="margin-bottom:8px">${src ? `<span class="tag ${src === 'surprise' ? 'warn' : ''}">${esc(SRC[src] || src)}</span>` : ''}<a href="#/concept/${c}" class="muted" target="_self">${esc(c)} ${esc(C[c].t)}</a>${paperTag(it.paper)}</div>`;
  }
  function paperTag(p) { return p === 'P2' ? '<span class="tag p2">P2</span>' : '<span class="tag p1">P1</span>'; }

  function render() {
    const main = $('#main');
    if (!P) { window.APP.go('#/today'); return; }
    if (P.opts.kind === 'blitz' && Date.now() - P.raceStart > P.opts.seconds * 1000) return finish();
    if (P.i >= P.queue.length) return finish();
    const task = P.queue[P.i];
    main.innerHTML = header(task) + '<div id="task"></div>';
    $('#pExit').onclick = exit;
    const host = $('#task');
    task.shown = Date.now();
    if (task.type === 'lessonStart') return renderLessonStart(host, task);
    if (task.type === 'lessonEnd') {
      const l = task.lesson; window.STORE.add({ y: 'lesson', c: l.id });
      if (l.zero) l.c.forEach(c => window.STORE.add({ y: 'study', c })); // the starter lesson taught the basics of these statements
      P.lessonsFinished = (P.lessonsFinished || []).concat(l); P.i++; return render();
    }
    if (task.type === 'learn') return renderLearn(host, task);
    if (task.type === 'lab') return renderCode(host, task, Object.assign({ key: 'lab:' + task.task.id, c: task.task.refs[0], k: 'code', lab: true }, task.task));
    if (task.type === 'item') return renderItem(host, task);
    P.i++; render();
  }
  function next() { P.i++; render(); window.scrollTo(0, 0); }
  function tickClock() {
    const el = $('#clock'); if (!el || !P) return;
    if (P.opts.kind === 'blitz') { const left = Math.ceil((P.opts.seconds * 1000 - (Date.now() - P.raceStart)) / 1000); el.textContent = Math.max(0, left) + 's'; if (left <= 0) finish(); }
    else el.textContent = Math.round((Date.now() - P.raceStart) / 1000) + 's';
  }
  setInterval(tickClock, 500);

  function renderLessonStart(host, task) {
    const l = task.lesson;
    host.innerHTML = l.zero ? `<div class="hero">${mascot('happy', 110)}<div class="bubble"><div class="muted small">${esc(l.unit)} · ${E.lessonNo(l)}</div><h1>${esc(l.title)}</h1><p>${esc(l.goal)}</p></div></div>
      <p class="muted small center">${l.steps.length} short steps. You'll read a little, run real code, then try it yourself. Mistakes are expected and cost nothing.</p>
      <div class="sticky-actions"><button class="pri big" id="go">Start</button></div>`
      : `<div class="hero">${mascot('happy', 110)}<div class="bubble"><div class="muted small">${esc(l.unit)} · ${E.lessonNo(l)}</div><h1>${esc(l.title)}</h1>
      <p>You will learn:</p><ul>${l.c.map(c => `<li><b>${c}</b> ${esc(C[c].t)}</li>`).join('')}</ul></div></div>
      <p class="muted small center">Each idea has a short explanation, then questions. Mastery is only awarded later, after you get it right again on another day without help.</p>
      <div class="sticky-actions"><button class="pri big" id="go">Start lesson</button></div>`;
    $('#go').onclick = next; $('#go').focus();
  }

  function renderLearn(host, task) {
    const c = task.c, d = C[c], it = E.BY_ID[c];
    const errs = window.EXAM.errors.filter(e => e[2] === c);
    let reteach = '';
    if (task.reteach) {
      const s = E.model().st[c]; const mis = typeof task.reteach === 'string' ? task.reteach : null;
      let misText = '';
      if (mis && mis.includes(':')) { const [key, opt] = mis.split(':'); const [cid, idx] = key.split('#'); const item = C[cid] && C[cid].items[+idx]; if (item && item.mis && item.mis[opt]) misText = item.mis[opt]; }
      reteach = `<div class="fb bad"><b class="t">Let's rebuild this one</b>${misText ? 'You have made the same mistake more than once: ' + esc(misText) : `Recent answers on this statement have been below 50% (memory ${s.mem}%).`} Read the explanation again slowly, then try two easier questions.</div>`;
    }
    host.innerHTML = conceptLine(c, task.reteach ? 'fix' : null) + reteach + `<div class="card"><h2>${esc(d.t)}</h2><p class="muted small"><b>Specification ${c}:</b> ${esc(it.text)}</p>${md(d.learn)}</div>
      ${d.tip ? `<div class="fb info"><b class="t">Exam tip</b>${inline(d.tip)}</div>` : ''}
      ${errs.length ? `<details class="card"><summary>Mistakes examiners reported (${errs.length})</summary><ul>${errs.map(e => `<li>${esc(e[3])} <span class="muted small">(${esc(seriesName(e[0]))} Q${esc(e[1])})</span></li>`).join('')}</ul></details>` : ''}
      <div class="sticky-actions"><button class="pri big" id="go">Got it: test me</button></div>`;
    $('#go').onclick = () => { window.STORE.add({ y: 'study', c }); next(); };
  }
  function seriesName(pid) { const p = window.EXAM.papers.find(x => x.id === pid); return p ? (p.paper === 'P1' ? 'Paper 1 ' : 'Paper 2 ') + p.series : pid; }

  // ---------- question rendering ----------
  function renderItem(host, task) {
    let it = task.it;
    if (it.k === 'gen' && !task.g) task.g = window.GEN[it.g]();
    const head = conceptLine(it.c, task.src) + (task.retry ? '<p class="tag warn">Second try</p>' : '');
    if (it.k === 'mcq' || (it.k === 'gen' && task.g.o)) return renderMcq(host, task, head);
    if (it.k === 'ans' || it.k === 'gen') return renderAns(host, task, head);
    if (it.k === 'predict' || it.k === 'ppredict') return renderPredict(host, task, head);
    if (it.k === 'bug') return renderBug(host, task, head);
    if (it.k === 'write') return renderWrite(host, task, head);
    if (it.k === 'code') return renderCode(host, task, it, head);
    if (it.k === 'zread') return renderRead(host, task, head);
    if (it.k === 'zrun') return renderRun(host, task, head);
    if (it.k === 'zfill') return renderFill(host, task, head);
    next();
  }
  function record(task, o, extra = {}) {
    const it = task.it || {};
    const kindTag = it.k === 'gen' ? 'gen' : it.k === 'ppredict' || it.k === 'predict' || (it.g && /trace/.test(it.g)) ? 'predict' : it.k === 'write' ? (it.marks >= 6 ? 'write6' : 'write') : it.k;
    const e = { y: 'a', c: extra.c || it.c, s: task.src || 'practice', k: extra.k || (it.k === 'gen' ? 'gen:' + it.g : it.key), o, d: Math.round((Date.now() - task.shown) / 1000), v: extra.v || kindTag };
    if (task.hint) e.h = 1; if (task.sol) e.x = 1; if (extra.m) e.m = extra.m; if (extra.f) e.f = 1; if (extra.r) e.r = extra.r;
    window.STORE.add(e);
    P.results.push({ task, o: E.credit(e), c: e.c });
    if (P.opts.kind === 'race' && o < 0.8) P.penalties++;
    // a wrong answer in learning modes comes back once at the end of the session
    if (o < 0.6 && !task.retry && ['lesson', 'fix', 'practice'].includes(task.src) && P.opts.kind !== 'race' && P.opts.kind !== 'blitz' && !P.retried.has(it.key)) {
      P.retried.add(it.key); P.queue.push({ type: 'item', it, src: task.src, retry: true });
    }
  }
  function feedback(ok, why, extraHtml = '') {
    if (!why && !extraHtml) return '';
    return `<div class="fb ${ok ? 'ok' : 'bad'}"><b class="t">${ok ? 'Why' : 'Explanation'}</b>${why ? md(why) : ''}${extraHtml}</div>`;
  }
  // bottom result sheet (green or red) holding Continue
  function sheet(host, ok, extra = '') {
    let bar = $('.sticky-actions', host);
    if (!bar) { host.insertAdjacentHTML('beforeend', '<div class="sticky-actions"></div>'); bar = $('.sticky-actions', host); }
    bar.className = 'sticky-actions sheet ' + (ok ? 'ok' : 'bad');
    bar.innerHTML = `<div class="sheet-h" role="status"><span class="sheet-i" aria-hidden="true">${ok ? '✓' : '✕'}</span><span><b>${ok ? pick(YES) : pick(NO)}</b>${ok ? '' : `<small>${pick(NO_SUB)}</small>`}</span></div><div class="row sheet-b">${extra}<button class="pri big" id="cont">Continue</button></div>`;
    window.UI.sound(ok ? 'ok' : 'bad');
    contBtn(host);
  }
  function actions(btns) { return `<div class="sticky-actions row">${btns}</div>`; }
  function contBtn(host) { const b = $('#cont', host); if (b) { b.onclick = next; b.focus(); } }
  function hintBtn(task) { return task.hintUsed ? '' : '<button id="hint" class="ghost">Hint</button>'; }

  function renderMcq(host, task, head) {
    const it = task.it, g = task.g;
    const q = g ? g.q : it.q, o = g ? g.o : it.o, a = g ? g.ai : it.a;
    const order = g ? o.map((_, i) => i) : E.shuffle(o.map((_, i) => i));
    host.innerHTML = head + `<div class="qtext">${md(q)}</div>${g && g.svg ? g.svg : ''}<div class="opts" role="group" aria-label="Options">${order.map(i => `<button class="opt" data-i="${i}">${inline(o[i])}</button>`).join('')}</div><div id="fb"></div>` + actions(`<button id="hint" class="ghost">Hint: remove a wrong option</button><button id="skip" class="ghost">Skip</button>`);
    $('#skip').onclick = next;
    $('#hint').onclick = () => { const wrong = $$('.opt', host).filter(b => +b.dataset.i !== a && !b.disabled); if (wrong.length > 1) { const b = wrong[Math.floor(Math.random() * wrong.length)]; b.disabled = true; b.style.textDecoration = 'line-through'; task.hint = 1; } $('#hint').remove(); };
    $$('.opt', host).forEach(b => b.onclick = () => {
      const i = +b.dataset.i, ok = i === a;
      $$('.opt', host).forEach(x => { x.disabled = true; if (+x.dataset.i === a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      const mis = it.mis && it.mis[i];
      record(task, ok ? 1 : 0, { m: ok ? null : (g ? 'gen:' + it.g : it.key + ':' + i), v: g ? 'gen' : 'mcq' });
      $('#fb').innerHTML = feedback(ok, (mis && !ok ? '**Why not that one:** ' + mis + '\n\n' : '') + (g ? g.why : it.why || ''));
      sheet(host, ok);
    });
  }
  function normAns(s) { return String(s).trim().toLowerCase().replace(/[“”"']/g, '').replace(/[\s,]+/g, ' ').replace(/\.$/, '').trim(); }
  function checkAns(user, acc, g) {
    const u = normAns(user);
    if (g && g.num != null) { const v = parseFloat(String(user).replace(/[, ]/g, '').replace(/[a-z]+$/i, '')); if (!isNaN(v) && Math.abs(v - g.num) <= (g.tol || 0) + 1e-9) return true; }
    if (g && g.cs) return acc.some(a => String(user).trim() === a);
    return acc.some(a => { const x = normAns(a); return u === x || (!/\s/.test(x) && u.replace(/\s/g, '') === x) || (g && g.bits && u.replace(/\s/g, '') === x.replace(/\s/g, '')); });
  }
  function renderAns(host, task, head) {
    const it = task.it, g = task.g, q = g ? g.q : it.q, acc = g ? g.a : it.a;
    const tip = C[it.c] && C[it.c].tip;
    host.innerHTML = head + `<div class="qtext">${md(q)}</div>${g && g.code ? codeView(g.code, g.pseudo ? 'pseudo' : 'py') : ''}${g && g.svg ? `<div style="overflow:auto">${g.svg}</div>` : ''}
      <form id="f" class="inrow" autocomplete="off"><input type="text" id="ans" aria-label="Your answer" autocapitalize="off" autocorrect="off" enterkeyhint="done" ${g && (g.bits || g.num != null) ? 'inputmode="text"' : ''}><button class="pri" type="submit">Check</button></form><div id="fb"></div>` + actions(`${tip ? hintBtn(task) : ''}<button id="skip" class="ghost">Skip</button>`);
    $('#skip').onclick = next;
    if ($('#hint')) $('#hint').onclick = () => { task.hint = 1; $('#fb').innerHTML = `<div class="fb info"><b class="t">Hint</b>${inline(tip)}</div>`; $('#hint').remove(); };
    $('#ans').focus();
    $('#f').onsubmit = ev => {
      ev.preventDefault(); const user = $('#ans').value; if (!user.trim()) return;
      const ok = checkAns(user, acc, g);
      record(task, ok ? 1 : 0, { m: ok ? null : (g ? 'gen:' + it.g : it.key) });
      $('#ans').disabled = true; $('#f button').disabled = true;
      $('#fb').innerHTML = feedback(ok, (ok ? '' : `**Answer:** \`${acc[0]}\`\n\n`) + (g ? g.why : it.why || ''));
      sheet(host, ok);
    };
  }
  function renderPredict(host, task, head) {
    const it = task.it, lang = 'py';
    host.innerHTML = head + `<div class="qtext">${md(it.q || 'What does this program output?')}</div>${codeView(it.code, lang)}
      <label class="small muted" for="ans">Type the output exactly, one line per line</label><textarea id="ans" rows="3" autocapitalize="off" autocorrect="off" spellcheck="false" class="mono"></textarea>
      <div id="fb"></div>` + actions(`<button class="pri" id="chk">Check</button>${hintBtn(task)}<button id="skip" class="ghost">Skip</button>`);
    $('#skip').onclick = next;
    if ($('#hint')) $('#hint').onclick = () => { task.hint = 1; $('#fb').innerHTML = `<div class="fb info"><b class="t">Hint</b>Make a trace table: one column per variable plus one for output. Go line by line and update a value only when its line runs. In Python range(1, 4) stops BEFORE 4.</div>`; $('#hint').remove(); };
    $('#chk').onclick = () => {
      const user = $('#ans').value; if (!user.trim()) return;
      const n = s => s.trim().split('\n').map(x => x.trim().toLowerCase()).filter(x => x !== '').join('\n');
      const ok = n(user) === n(it.a);
      record(task, ok ? 1 : 0, { m: ok ? null : it.key });
      $('#ans').disabled = true;
      $('#fb').innerHTML = feedback(ok, `**Output:**\n\`\`\`\n${it.a}\n\`\`\`\n${it.why || ''}`);
      sheet(host, ok, it.zero ? '' : `<button id="tryit">Run it yourself</button>`);
      if ($('#tryit')) $('#tryit').onclick = () => { window.VIEWS.openScratch(it.code, lang); };
    };
  }
  function renderBug(host, task, head) {
    const it = task.it;
    host.innerHTML = head + `<div class="qtext">${md(it.q)}</div><p class="small muted">Tap the line with the error.</p>${codeView(it.code, 'py', { pick: true })}<div id="fb"></div>` + actions(`${hintBtn(task)}<button id="skip" class="ghost">Skip</button>`);
    $('#skip').onclick = next;
    if ($('#hint')) $('#hint').onclick = () => { task.hint = 1; const n = it.code.split('\n').length; const lo = Math.max(1, it.line - 1), hi = Math.min(n, it.line + 1); $('#fb').innerHTML = `<div class="fb info"><b class="t">Hint</b>The error is somewhere in lines ${lo}–${hi}.</div>`; $('#hint').remove(); };
    const choose = ln => {
      const line = +ln.dataset.line, ok = line === it.line;
      $$('.ln', host).forEach(x => { x.onclick = null; x.onkeydown = null; if (+x.dataset.line === it.line) x.classList.add('right'); });
      if (!ok) ln.classList.add('wrong');
      record(task, ok ? 1 : 0, { m: ok ? null : it.key, v: 'bug' });
      $('#fb').innerHTML = feedback(ok, `**Error on line ${it.line}.** Fix: \`${it.fix}\`\n\n${it.why || ''}`);
      sheet(host, ok, '<button id="tryit">Try fixing it</button>');
      $('#tryit').onclick = () => window.VIEWS.openScratch(it.code, 'py');
    };
    $$('.ln', host).forEach(x => { x.onclick = () => choose(x); x.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(x); } }; });
  }
  function renderWrite(host, task, head) {
    const it = task.it;
    host.innerHTML = head + `<div class="qtext">${md(it.q)}</div><p class="small"><span class="tag">${it.marks} mark${it.marks > 1 ? 's' : ''}</span> <span class="muted">Written answer: you mark it against the mark scheme.</span></p>
      <textarea id="ans" rows="${it.marks >= 6 ? 9 : 4}" placeholder="Write your answer (or answer in your head if you're on the move)"></textarea>
      <div id="ms"></div>` + actions(`<button class="pri" id="mark">Show mark scheme</button><button id="skip" class="ghost">Skip</button>`);
    $('#skip').onclick = next;
    $('#mark').onclick = () => {
      $('#ans').readOnly = true;
      const cmd = (it.q.match(/^(State what is meant by|Give a reason|State|Give|Describe|Explain|Discuss|Evaluate|Compare|Identify|Name|Calculate|Assess|Justify)/i) || [])[0];
      const cw = cmd && (window.REF.commandWords.find(x => x[0].toLowerCase().startsWith(cmd.toLowerCase())) || null);
      $('#ms').innerHTML = `<div class="card"><h3>Mark scheme: tick each point you made</h3>${cw ? `<p class="small muted"><b>${esc(cw[0])}:</b> ${esc(cw[1])}</p>` : ''}<div class="ptlist">${it.pts.map((p, i) => `<label><input type="checkbox" data-i="${i}"><span>${inline(p)}</span></label>`).join('')}</div>
        <p class="small muted">Maximum ${it.marks}. ${it.marks >= 6 ? 'Levels-based in the real exam: a full answer is balanced, uses the scenario and reaches a conclusion.' : ''} Be strict: a vague point doesn't count.</p>
        <details><summary>Model answer</summary>${md(it.model || '')}</details></div>
        <div class="row" style="margin:8px 0"><span>I scored</span><div class="scorebox" id="sb">${Array.from({ length: it.marks + 1 }, (_, k) => `<button data-k="${k}">${k}</button>`).join('')}</div><span>/ ${it.marks}</span></div>`;
      const boxes = $$('.ptlist input', host), sb = $('#sb');
      const setScore = k => { $$('button', sb).forEach(b => b.classList.toggle('on', +b.dataset.k === k)); task.score = k; };
      boxes.forEach(b => b.onchange = () => setScore(Math.min(it.marks, boxes.filter(x => x.checked).length)));
      $$('button', sb).forEach(b => b.onclick = () => setScore(+b.dataset.k));
      setScore(0);
      $('.sticky-actions', host).innerHTML = '<button class="pri big" id="save">Save mark and continue</button>';
      $('#save').onclick = () => { record(task, task.score / it.marks, { f: 1, m: task.score / it.marks < 0.5 ? it.key : null }); next(); };
    };
  }

  // ---------- beginner steps ----------
  function renderRead(host, task, head) {
    host.innerHTML = head + `<div class="teach">${mascot('happy', 64)}<div class="bubble">${md(task.it.md)}</div></div>` + actions('<button class="pri big" id="cont">Continue</button>');
    contBtn(host);
  }
  function renderRun(host, task, head) {
    const it = task.it;
    host.innerHTML = head + `<div class="teach">${mascot('think', 56)}<div class="bubble">${md(it.md)}</div></div><div id="ed"></div><div class="edbar"><button class="blue" id="run">▶ Run</button><button class="ghost" id="reset">Put the example back</button></div><div id="tip"></div><div id="con"></div>`
      + actions('<button class="big" id="cont" disabled>Press Run first</button><button class="ghost" id="skip">Skip</button>');
    const ed = editor($('#ed', host), { value: it.code, onRun: () => $('#run').click() });
    const con = consoleBox($('#con', host));
    let runs = 0;
    $('#skip').onclick = next;
    $('#reset').onclick = () => ed.set(it.code);
    $('#run').onclick = async () => {
      $('#run').disabled = true; const r = await runInteractive(con, ed.get()); $('#run').disabled = false; runs++;
      if (r && r.err && runs === 1) $('#tip').innerHTML = `<div class="fb info"><b class="t">${mascot('think', 28)} An error!</b>Read the red message: it names the line and the problem. ${task.it.code === ed.get() ? 'Now fix the code in the box and press Run again.' : ''}</div>`;
      else if (r && !r.err) $('#tip').innerHTML = '';
      const c = $('#cont'); c.disabled = false; c.className = 'pri big'; c.textContent = 'Continue';
      if (r && !r.err) window.UI.sound('ok');
    };
    $('#cont').onclick = next;
    if (window.RUNNER.status === 'idle') window.RUNNER.start();
  }
  const normBlank = v => String(v).trim().replace(/[“”‘’]/g, '"').replace(/'/g, '"').replace(/\s+/g, ' ').replace(/\s*([()\[\],:+\-*/=<>])\s*/g, '$1');
  function renderFill(host, task, head) {
    const it = task.it, parts = it.code.split('___');
    let html = esc(parts[0]); for (let j = 1; j < parts.length; j++) html += `<input class="blank" data-j="${j - 1}" aria-label="Gap ${j}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" size="${Math.max(4, Math.min(18, (it.blanks[j - 1][0] || '').length + 1))}">` + esc(parts[j]);
    host.innerHTML = head + `<div class="qtext">${md(it.q)}</div><pre class="fill">${html}</pre><div id="fb"></div><div id="con"></div>` + actions(`<button class="pri big" id="chk">Check</button>${hintBtn(task)}<button id="skip" class="ghost">Skip</button>`);
    const ins = $$('input.blank', host);
    ins[0].focus();
    ins.forEach((b, j) => b.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (ins[j + 1]) ins[j + 1].focus(); else $('#chk').click(); } });
    $('#skip').onclick = next;
    if ($('#hint')) $('#hint').onclick = () => { task.hint = 1; $('#fb').innerHTML = `<div class="fb info"><b class="t">Hint</b>The first gap starts with <code>${esc((it.blanks[0][0] || '').slice(0, 2))}</code>…</div>`; $('#hint').remove(); };
    $('#chk').onclick = async () => {
      const vals = ins.map(b => b.value); if (vals.some(v => !v.trim())) { toast('Fill every gap first.'); return; }
      const match = j => it.blanks[j].some(a => normBlank(a) === normBlank(vals[j]));
      let ok = vals.every((v, j) => match(j));
      // a gap whose answer is a name (variable, function, keyword) must be that name; an expression may be written another way, so run it
      const namesOk = vals.every((v, j) => match(j) || !it.blanks[j].every(a => /^[A-Za-z_]\w*$/.test(a.trim())));
      let ran = '';
      if (!ok && namesOk && it.tests && it.tests.length) {
        let code = parts[0]; vals.forEach((v, j) => code += v + parts[j + 1]);
        $('#chk').disabled = true; $('#chk').textContent = 'Checking…';
        try { const r = await window.RUNNER.test(it, code); ok = r.pass; const f = r.results.find(x => !x.ok); if (f) ran = f.r.err ? window.UI.friendlyError(f.r.err) : 'Output: ' + (f.r.out || '(nothing)'); } catch (e) { /* Python unavailable: judge on the text alone */ }
      }
      ins.forEach(b => { b.disabled = true; b.classList.add(ok ? 'right' : 'wrong'); });
      record(task, ok ? 1 : 0, { m: ok ? null : it.key, v: 'fill' });
      const ans = it.code.split('___').reduce((a, p, j) => a + (j ? it.blanks[j - 1][0] : '') + p, '');
      $('#fb').innerHTML = feedback(ok, (ok ? '' : `**A correct version:**\n\`\`\`\n${ans}\n\`\`\`\n${ran ? 'Yours gave: ' + ran + '\n\n' : ''}`) + (it.why || ''));
      sheet(host, ok);
    };
  }

  // ---------- coding task (content items and lab tasks) ----------
  function renderCode(host, task, it, head) {
    const key = it.key, mobile = window.matchMedia('(max-width: 640px)').matches;
    const draftKey = 'draft:' + key;
    const desk = it.desk || (it.lvl >= 4);
    const hintText = it.note || (it.stages ? 'Build it in stages:\n' + it.stages.map((s, i) => `${i + 1}. ${s}`).join('\n') : (C[it.c] && C[it.c].tip) || 'Break the problem into input → process → output and write one part at a time.');
    host.innerHTML = (head || conceptLine(it.c, task.src)) + `${it.title ? `<h2>${esc(it.title)}</h2>` : ''}<div class="qtext">${md(it.q)}</div>
      ${desk && mobile ? '<p class="desk">⌨ Easier on a PC keyboard. You can skip it here; it stays in the Python lab.</p>' : ''}
      ${it.tests && it.tests.length ? `<details><summary>Example test${it.tests.length > 1 ? 's' : ''}</summary>${it.tests.map(t => `<p class="small">Input: <code>${esc(t.in.join(' ⏎ ') || '(none)')}</code><br>Output should include: <code>${esc(t.out.join(' ⏎ '))}</code></p>`).join('')}</details>` : ''}
      ${it.files ? `<details><summary>Files provided</summary>${Object.entries(it.files).map(([k, v]) => `<p class="small"><b>${esc(k)}</b></p><pre>${esc(v)}</pre>`).join('')}</details>` : ''}
      <div id="ed"></div><div class="edbar"><button id="run" class="blue">▶ Run</button><button class="pri" id="chk">Check</button>${hintBtn(task)}<button id="sol" class="ghost">Solution</button><button id="skip" class="ghost">Skip</button><button id="reset" class="ghost">Reset code</button></div>
      <div id="fb"></div><div id="con"></div><div class="sticky-actions"></div>`;
    const ed = editor($('#ed', host), { value: localStorage.getItem(draftKey) || it.start || '', lang: 'py', onChange: v => localStorage.setItem(draftKey, v), onRun: () => $('#run').click() });
    const con = consoleBox($('#con', host));
    let fails = 0;
    $('#skip').onclick = next;
    $('#reset').onclick = () => { if (confirmInline($('#reset'), 'Reset code?')) ed.set(it.start || ''); };
    $('#run').onclick = async () => { $('#run').disabled = true; await runInteractive(con, ed.get(), { files: it.files }); $('#run').disabled = false; };
    if ($('#hint')) $('#hint').onclick = () => { task.hint = 1; $('#fb').innerHTML = `<div class="fb info"><b class="t">Hint</b>${md(hintText)}</div>`; $('#hint').remove(); };
    $('#sol').onclick = () => { task.sol = 1; $('#fb').innerHTML = `<div class="fb info"><b class="t">One correct solution</b><pre>${esc(it.sol)}</pre><p class="small">Viewing the solution means this attempt earns little credit, and the statement will come back soon. Type it out yourself rather than pasting: that is how it sticks.</p></div>`; };
    $('#chk').onclick = async () => {
      $('#chk').disabled = true; $('#chk').textContent = 'Checking…';
      let r;
      try { r = await window.RUNNER.test(it, ed.get()); } catch (e) { $('#fb').innerHTML = `<div class="fb bad">Python could not start: ${esc(e.message)}</div>`; $('#chk').disabled = false; $('#chk').textContent = 'Check'; return; }
      $('#chk').disabled = false; $('#chk').textContent = 'Check';
      const rows = r.results.map((x, i) => `<li>${x.ok ? '✅' : '❌'} Test ${i + 1}${x.t.in.length ? ` (input ${esc(x.t.in.join(', '))})` : ''}${x.ok ? '' : ': ' + esc(x.r.err ? window.UI.friendlyError(x.r.err) : x.r.needInput ? 'the program asked for more input than the test gives' : x.r.checkErr ? 'hidden check failed: ' + x.r.checkErr : 'expected output to include ' + x.t.out.join(' / '))}</li>`).join('');
      if (r.pass) {
        const o = task.sol ? 0.2 : fails === 0 ? 1 : fails === 1 ? 0.8 : 0.6;
        record(task, o, { v: 'code', k: key, c: it.c, r: it.refs });
        $('#fb').innerHTML = feedback(true, fails ? `Passed after ${fails} attempt${fails > 1 ? 's' : ''}: debugging is half of Paper 2.` : 'All tests passed first time.', `<ul>${rows}</ul>`);
        sheet(host, true); $('#chk').disabled = true;
      } else {
        fails++; window.UI.sound('bad');
        $('#fb').innerHTML = `<div class="fb bad"><b class="t">Not passing yet</b><ul>${rows}</ul>${fails >= 2 && !task.hint ? '<p class="small">Stuck? A hint costs a little credit; it doesn\'t cost the task.</p>' : ''}<button id="giveup" class="ghost">Give up and move on</button></div>`;
        $('#giveup').onclick = () => { record(task, 0, { v: 'code', k: key, c: it.c, r: it.refs, m: key }); next(); };
        con.clear(); const f = r.results.find(x => !x.ok); con.sys('Output from the first failing test:'); con.text(f.r.out || ''); if (f.r.err) con.error('\n' + window.UI.friendlyError(f.r.err));
      }
    };
    if (window.RUNNER.status === 'idle') window.RUNNER.start();
  }
  function confirmInline(btn, msg) { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.label; return true; } btn.dataset.label = btn.textContent; btn.dataset.armed = 1; btn.textContent = msg + ' Tap again'; setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.label; } }, 3000); return false; }

  // ---------- end of session ----------
  function finish() {
    if (!P || P.ended) return;
    P.ended = true;
    const after = E.model(), before = P.before, res = P.results;
    const acc = res.length ? res.reduce((a, r) => a + r.o, 0) / res.length : 0;
    const mins = Math.round((Date.now() - P.t0) / 60000);
    const touched = [...new Set(res.map(r => r.c).filter(c => E.BY_ID[c]))];
    const newly = touched.filter(c => after.st[c].status === 'mastered' && before.st[c].status !== 'mastered');
    const strug = touched.filter(c => after.st[c].status === 'struggling');
    const up = touched.map(c => [c, after.st[c].mem - before.st[c].mem]).sort((a, b) => b[1] - a[1]).slice(0, 4);
    let raceLine = '';
    if (P.opts.kind === 'race' && P.i >= P.queue.length) {
      const score = Math.round((Date.now() - P.raceStart) / 1000) + P.penalties * 15;
      const best = before.races[P.opts.raceId];
      window.STORE.add({ y: 'race', c: P.opts.raceId, v: score });
      raceLine = `<div class="fb ${best == null || score < best ? 'ok' : 'info'}"><b class="t">${best == null ? 'First time: personal best set' : score < best ? 'New personal best!' : 'Personal best stands'}</b>Score ${score}s (time + 15 s per wrong answer)${best != null ? `. Previous best ${best}s.` : '.'}</div>`;
    }
    if (P.opts.kind === 'blitz') {
      const score = res.filter(r => r.o >= 0.8).length, best = before.races[P.opts.raceId];
      window.STORE.add({ y: 'race', c: P.opts.raceId, v: score });
      raceLine = `<div class="fb ${best == null || score > best ? 'ok' : 'info'}"><b class="t">${best == null ? 'Personal best set' : score > best ? 'New personal best!' : 'Personal best stands'}</b>${score} correct in ${P.opts.seconds} seconds${best != null ? ` (best ${best})` : ''}.</div>`;
    }
    if (res.length) window.STORE.add({ y: 'sess', c: P.opts.kind || 'session', v: { min: P.opts.minutes || mins, n: res.length, acc: Math.round(acc * 100) / 100 } });
    const quip = acc >= 0.85 ? 'Strong session. The examiner would be nervous.' : acc >= 0.6 ? 'Solid work. The ones you missed will come back at the right time.' : res.length ? 'Tough one, and that is fine: difficulty now means you remember it later.' : 'Nothing answered this time.';
    const m = after, nxt = window.VIEWS.nextTask(m);
    const xp = window.STORE.S.events.filter(e => e.t >= P.t0).reduce((a, e) => a + E.xpOf(e), 0);
    const goal = (typeof window.STORE.S.settings.xpGoal === 'number' && window.STORE.S.settings.xpGoal > 0 ? window.STORE.S.settings.xpGoal : 30), todayXp = E.xpSince(E.dayStart(Date.now()));
    const lessons = P.lessonsFinished || [];
    const title = lessons.length ? (lessons.length > 1 ? 'Lessons complete!' : 'Lesson complete!') : P.opts.kind === 'race' || P.opts.kind === 'blitz' ? 'Time!' : 'Session complete!';
    $('#main').innerHTML = `<div class="done-hero">${window.UI.mascot(acc >= 0.6 || !res.length ? 'cheer' : 'happy', 120)}<h1>${title}</h1>${lessons.map(l => `<p class="muted">${E.lessonNo(l)}: ${esc(l.title)}</p>`).join('')}<p>${quip}</p></div>${raceLine}
      <div class="grid g3 tiles"><div class="tile xp"><span>Total XP</span><b>${xp}</b></div><div class="tile acc"><span>${res.length} answer${res.length === 1 ? '' : 's'}</span><b>${Math.round(acc * 100)}%</b></div><div class="tile time"><span>Time</span><b>${Math.max(1, mins)}m</b></div></div>
      <div class="card"><div class="spread"><b>Daily goal</b><span class="muted small">${Math.min(todayXp, goal)}/${goal} XP${todayXp >= goal ? ' · done for today ✓' : ''}</span></div><div class="bar xpbar"><i style="width:${Math.min(100, todayXp / goal * 100)}%"></i></div></div>
      ${newly.length ? `<div class="fb ok"><b class="t">Newly mastered</b>${newly.map(c => `${c} ${esc(C[c].t)}`).join('<br>')}</div>` : ''}
      ${strug.length ? `<div class="fb bad"><b class="t">Needs rebuilding (re-taught next session)</b>${strug.map(c => `<a href="#/concept/${c}">${c} ${esc(C[c].t)}</a>`).join('<br>')}</div>` : ''}
      ${up.length ? `<details class="card"><summary>Memory changes</summary>${up.map(([c, d]) => `<div class="spread small"><span>${c} ${esc(C[c].t)}</span><b style="color:${d >= 0 ? 'var(--ok)' : 'var(--bad)'}">${d >= 0 ? '+' : ''}${d}</b></div>`).join('')}</details>` : ''}
      <div class="card tint"><div class="muted small">Up next</div><b>${esc(nxt.title)}</b><p class="small muted">${esc(nxt.why)}</p></div>
      <div class="sticky-actions"><a class="btn pri big" href="${nxt.href}">${esc(nxt.cta)}</a><a class="btn big" href="#/today">Back to home</a></div>`;
    if (res.length || lessons.length) { window.UI.sound('done'); if (lessons.length || acc >= 0.8) window.UI.confetti(); }
    document.body.classList.remove('playing');
    P = null;
  }
  window.PLAYER = { start, current, render, exit };
})();
