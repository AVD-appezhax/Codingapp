// Main-thread side of the Python runner: one worker, an 8-second time limit, replayed input().
(function () {
  let worker = null, ready = false, waiters = [], pending = null, status = 'idle', onStatus = () => {};
  function setStatus(s) { status = s; onStatus(s); }
  function start() {
    if (worker) return;
    setStatus('loading');
    // the single-file build (Streamlit) carries the worker's source inline and starts it from a Blob
    worker = window.__PYWORKER_SRC__ ? new Worker(URL.createObjectURL(new Blob([window.__PYWORKER_SRC__], { type: 'text/javascript' }))) : new Worker(new URL('js/pyworker.js', document.baseURI));
    worker.onmessage = ev => {
      const m = ev.data;
      if (m.type === 'ready') { ready = true; setStatus('ready'); waiters.splice(0).forEach(f => f()); return; }
      if (pending && m.id === pending.id) {
        clearTimeout(pending.timer); const p = pending; pending = null;
        if (m.type === 'fatal') { ready = false; setStatus('error'); p.reject(new Error(m.msg)); kill(); }
        else p.resolve(m.res);
      }
    };
    worker.onerror = e => { setStatus('error'); if (pending) { pending.reject(new Error(e.message || 'Python worker failed')); pending = null; } kill(); };
    worker.postMessage({ type: 'warm' });
  }
  function kill() { if (worker) worker.terminate(); worker = null; ready = false; }
  let seq = 0;
  function run(opts) {
    start();
    return new Promise((resolve, reject) => {
      const go = () => {
        const id = ++seq, limit = opts.timeout || 8000;
        pending = { id, resolve, reject, timer: setTimeout(() => {
          pending = null; kill(); setStatus('idle');
          resolve({ out: '', err: { type: 'Timeout', msg: `Stopped after ${limit / 1000} seconds. Usually an infinite loop: check the loop condition changes.`, line: null }, files: {} });
        }, limit + (ready ? 0 : 60000)) };
        worker.postMessage({ type: 'run', id, code: opts.code, inputs: opts.inputs, files: opts.files, check: opts.check, seed: opts.seed, fname: opts.fname, lmap: opts.lmap });
      };
      if (pending) reject(new Error('Already running')); else go();
    });
  }
  // Runs tests: [{in:[...], out:[...]}] plus optional check code. Returns {pass, results:[...]}
  function linesMatch(output, expected) {
    const lines = output.split('\n').map(l => l.trim().toLowerCase()); let i = 0;
    for (const exp of expected) { const e = exp.trim().toLowerCase(); while (i < lines.length && !lines[i].includes(e)) i++; if (i === lines.length) return false; i++; }
    return true;
  }
  async function test(task, code) {
    const tests = task.tests && task.tests.length ? task.tests : [{ in: [], out: [] }];
    const results = [];
    for (const t of tests) {
      const r = await run({ code, inputs: t.in, files: task.files, check: task.check, seed: 1 });
      const ok = !r.err && !r.needInput && !r.checkErr && linesMatch(r.out, t.out);
      results.push({ t, r, ok });
    }
    return { pass: results.every(x => x.ok), results };
  }
  window.RUNNER = { run, test, start, linesMatch, get status() { return status; }, set onStatus(f) { onStatus = f; }, kill };
})();
