// UI helpers: escaping, markdown-lite, syntax highlighting, the code editor, charts, toasts.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  function inline(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  // markdown-lite: ### headings, **bold**, `code`, ``` blocks, - bullets, 1. lists, | tables |
  function md(src) {
    const lines = String(src || '').split('\n'), out = []; let i = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (/^```/.test(l)) { const buf = []; i++; while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]); i++; out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>'); continue; }
      if (/^#{1,4} /.test(l)) { const n = Math.min(4, l.match(/^#+/)[0].length + 0); out.push(`<h${Math.max(3, n)}>${inline(l.replace(/^#+ /, ''))}</h${Math.max(3, n)}>`); i++; continue; }
      if (/^\s*[-•] /.test(l)) { const buf = []; while (i < lines.length && /^\s*[-•] /.test(lines[i])) buf.push('<li>' + inline(lines[i++].replace(/^\s*[-•] /, '')) + '</li>'); out.push('<ul>' + buf.join('') + '</ul>'); continue; }
      if (/^\d+\. /.test(l)) { const buf = []; while (i < lines.length && /^\d+\. /.test(lines[i])) buf.push('<li>' + inline(lines[i++].replace(/^\d+\. /, '')) + '</li>'); out.push('<ol>' + buf.join('') + '</ol>'); continue; }
      if (/^\|/.test(l)) {
        const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const cells = r => r.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim());
        const body = rows.filter(r => !/^\|[\s:|-]+\|?\s*$/.test(r));
        const head = cells(body[0]);
        out.push('<div style="overflow:auto"><table><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>' + body.slice(1).map(r => '<tr>' + cells(r).map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        continue;
      }
      if (!l.trim()) { i++; continue; }
      const buf = []; while (i < lines.length && lines[i].trim() && !/^(```|#{1,4} |\s*[-•] |\d+\. |\|)/.test(lines[i])) buf.push(inline(lines[i++]));
      out.push('<p>' + buf.join('<br>') + '</p>');
    }
    return '<div class="md">' + out.join('') + '</div>';
  }

  const PYKW = new Set('False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  const PYBI = new Set('print input int str float len range list open round abs min max sum sorted append split strip upper lower join type bool chr ord enumerate random randint close write read readline readlines isdigit isalpha replace find count index'.split(' '));
  const PSKW = new Set('SET TO IF THEN ELSE END WHILE DO REPEAT UNTIL TIMES FOR FROM STEP EACH FOREACH SEND DISPLAY RECEIVE KEYBOARD PROCEDURE FUNCTION BEGIN RETURN AND OR NOT MOD DIV TRUE FALSE CONST INTEGER REAL BOOLEAN CHARACTER STRING READ WRITE LENGTH RANDOM'.split(' '));
  function highlight(code, lang) {
    const re = /(#[^\n]*)|('''[\s\S]*?'''|"""[\s\S]*?"""|'(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?|‘[^’\n]*’?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index)); last = re.lastIndex;
      const [t] = m;
      if (m[1]) out += '<span class="tk-com">' + esc(t) + '</span>';
      else if (m[2]) out += '<span class="tk-str">' + esc(t) + '</span>';
      else if (m[3]) out += '<span class="tk-num">' + esc(t) + '</span>';
      else if (lang === 'pseudo' ? PSKW.has(t) : PYKW.has(t)) out += '<span class="tk-kw">' + t + '</span>';
      else if (lang !== 'pseudo' && PYBI.has(t) && code[re.lastIndex] === '(') out += '<span class="tk-fn">' + t + '</span>';
      else out += esc(t);
    }
    return out + esc(code.slice(last));
  }
  function codeView(code, lang, opts = {}) {
    return `<div class="codeview${opts.pick ? ' pick' : ''}" role="${opts.pick ? 'listbox' : 'group'}" aria-label="Code">` + code.split('\n').map((l, i) =>
      `<div class="ln" data-line="${i + 1}" ${opts.pick ? `role="option" tabindex="0" aria-label="Line ${i + 1}: ${esc(l)}"` : ''}><span class="n">${i + 1}</span><pre>${highlight(l, lang) || ' '}</pre></div>`).join('') + '</div>';
  }

  // ---------- code editor: textarea under a highlighted <pre>, mobile symbol bar ----------
  const SYM_PY = ['⇥', '⇤', ':', '(', ')', "'", '"', '=', '==', '[', ']', '+', '-', '*', '/', '//', '%', '<', '>', '!=', ',', '.', '_', '#', 'print(', 'input(', 'int(', 'str(', 'len(', 'range(', 'if ', 'elif ', 'else:', 'for ', 'while ', 'def ', 'return ', 'True', 'False', 'and ', 'or ', 'not '];
  const SYM_PS = ['⇥', '⇤', "'", '(', ')', '[', ']', '=', '<>', '&', '<', '>', '+', '-', '*', '/', ',', 'SET ', ' TO ', 'SEND ', ' TO DISPLAY', 'RECEIVE ', 'IF ', ' THEN', 'ELSE', 'END IF', 'WHILE ', ' DO', 'END WHILE', 'FOR ', ' FROM ', 'END FOR', 'REPEAT', 'UNTIL ', 'AND ', 'OR ', 'NOT ', 'MOD ', 'DIV ', 'LENGTH(', 'TRUE', 'FALSE'];
  function editor(host, opts) {
    const lang = opts.lang || 'py';
    host.innerHTML = `<div class="ed"><div class="wrap"><div class="gut" aria-hidden="true">1</div><div class="area"><pre class="hi" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off" aria-label="${esc(opts.label || 'Code editor')}"></textarea></div></div><div class="symbar" role="toolbar" aria-label="Symbols">${(lang === 'pseudo' ? SYM_PS : SYM_PY).map(s => `<button type="button" tabindex="-1" data-s="${esc(s)}" aria-label="${s === '⇥' ? 'Indent' : s === '⇤' ? 'Unindent' : 'Insert ' + esc(s)}">${esc(s.trim() || s)}</button>`).join('')}</div></div>`;
    const ta = $('textarea', host), hi = $('pre.hi', host), gut = $('.gut', host);
    ta.value = opts.value || '';
    function sync() {
      const v = ta.value;
      hi.innerHTML = highlight(v, lang) + '\n';
      const n = v.split('\n').length; gut.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
      ta.style.height = 'auto'; ta.style.height = Math.max(180, ta.scrollHeight) + 'px';
      ta.style.width = 'auto'; ta.style.width = Math.max(ta.parentElement.clientWidth, ta.scrollWidth) + 'px';
      hi.style.width = ta.style.width; hi.style.height = ta.style.height;
      if (opts.onChange) opts.onChange(v);
    }
    function insert(text) {
      ta.focus();
      if (!document.execCommand || !document.execCommand('insertText', false, text)) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); }
      sync();
    }
    function lineStart() { return ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1; }
    function opensBlock(line) {
      const t = line.replace(/#.*$/, '').trim();
      return lang === 'pseudo' ? /(\bTHEN|\bDO|^ELSE|^REPEAT|\bTIMES|^BEGIN\s+(PROCEDURE|FUNCTION))$/i.test(t) : /:$/.test(t);
    }
    function dedent() {
      const s = lineStart(), line = ta.value.slice(s), sp = line.match(/^ {1,4}/);
      if (!sp) return;
      const pos = ta.selectionStart; ta.setSelectionRange(s, s + sp[0].length); insert(''); ta.setSelectionRange(Math.max(s, pos - sp[0].length), Math.max(s, pos - sp[0].length));
    }
    ta.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.isComposing) {
        e.preventDefault();
        const s = lineStart(), cur = ta.value.slice(s, ta.selectionStart), ind = cur.match(/^ */)[0];
        insert('\n' + ind + (opensBlock(cur) ? '    ' : ''));
      } else if (e.key === 'Tab') { e.preventDefault(); if (e.shiftKey) dedent(); else insert('    '); }
      else if (e.key === 'Backspace' && ta.selectionStart === ta.selectionEnd) {
        const s = lineStart(), before = ta.value.slice(s, ta.selectionStart);
        if (before.length && /^ +$/.test(before) && before.length % 4 === 0) { e.preventDefault(); ta.setSelectionRange(ta.selectionStart - 4, ta.selectionStart); insert(''); }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && opts.onRun) { e.preventDefault(); opts.onRun(); }
    });
    ta.addEventListener('input', sync);
    $('.symbar', host).addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });
    $('.symbar', host).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const s = b.dataset.s;
      if (s === '⇥') insert('    '); else if (s === '⇤') dedent(); else insert(s);
    });
    window.addEventListener('resize', sync);
    requestAnimationFrame(sync);
    return { get: () => ta.value, set: v => { ta.value = v; sync(); }, focus: () => ta.focus(), ta };
  }

  // ---------- output console with input() support ----------
  function consoleBox(host) {
    host.innerHTML = '<div class="out" role="log" aria-live="polite"></div><form class="inrow hide"><input type="text" aria-label="Program input" autocapitalize="off" autocorrect="off" autocomplete="off" enterkeyhint="send"><button class="pri" type="submit">Enter</button></form>';
    const out = $('.out', host), form = $('form', host), inp = $('input', host);
    return {
      clear() { out.innerHTML = ''; },
      sys(t) { out.insertAdjacentHTML('beforeend', '<span class="sys">' + esc(t) + '</span>\n'); },
      text(t) { out.insertAdjacentHTML('beforeend', esc(t)); out.scrollTop = out.scrollHeight; },
      error(t) { out.insertAdjacentHTML('beforeend', '<span class="err">' + esc(t) + '</span>\n'); out.scrollTop = out.scrollHeight; },
      ask() { return new Promise(res => { form.classList.remove('hide'); inp.value = ''; inp.focus(); form.onsubmit = ev => { ev.preventDefault(); form.classList.add('hide'); res(inp.value); }; }); },
      cancelAsk() { form.classList.add('hide'); },
      turtle(t) { const d = document.createElement('div'); d.className = 'turtle-out'; d.innerHTML = turtleSvg(t); out.after(d); },
      el: out
    };
  }
  const host = con => con.el.parentNode;
  // draws what the turtle shim recorded; y points up as in Python's turtle
  function turtleSvg(t) {
    const xs = [0], ys = [0];
    t.segs.forEach(s => { xs.push(s[0], s[2]); ys.push(s[1], s[3]); });
    t.fills.forEach(f => f[0].forEach(p => { xs.push(p[0]); ys.push(p[1]); }));
    t.dots.forEach(d => { xs.push(d[0] - d[2], d[0] + d[2]); ys.push(d[1] - d[2], d[1] + d[2]); });
    t.texts.forEach(x => { xs.push(x[0], x[0] + 8 * x[2].length); ys.push(x[1], x[1] + 12); });
    const pad = 20, x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    const w = Math.max(x1 - x0, 40), h = Math.max(y1 - y0, 40), c = v => esc(String(v));
    let g = t.fills.map(f => `<polygon points="${f[0].map(p => p[0] + ',' + (-p[1])).join(' ')}" fill="${c(f[1])}" stroke="none"/>`).join('');
    g += t.segs.map(s => `<line x1="${s[0]}" y1="${-s[1]}" x2="${s[2]}" y2="${-s[3]}" stroke="${c(s[4])}" stroke-width="${+s[5] || 1}" stroke-linecap="round"/>`).join('');
    g += t.dots.map(d => `<circle cx="${d[0]}" cy="${-d[1]}" r="${d[2] / 2}" fill="${c(d[3])}"/>`).join('');
    g += t.texts.map(x => `<text x="${x[0]}" y="${-x[1]}" fill="${c(x[3])}" font-size="12">${c(x[2])}</text>`).join('');
    g += t.turtles.map(u => `<polygon points="0,-5 12,0 0,5" fill="${c(u[3])}" transform="translate(${u[0]} ${-u[1]}) rotate(${-u[2]})"/>`).join('');
    return `<svg role="img" aria-label="Turtle drawing" viewBox="${x0} ${-y1} ${w} ${h}" style="background:${c(t.bg)}">${g}</svg>`;
  }
  // run a program interactively: replays with the inputs typed so far whenever it asks for more
  async function runInteractive(con, code, opts = {}) {
    const inputs = (opts.inputs || []).slice();
    con.clear(); con.sys(window.RUNNER.status === 'ready' ? 'Running…' : 'Starting Python (first run downloads ~10 MB, then it is cached)…');
    for (let guard = 0; guard < 60; guard++) {
      let r;
      try { r = await window.RUNNER.run({ code, inputs, files: opts.files, seed: opts.seed || 7, fname: opts.fname || 'main.py', lmap: opts.lmap }); }
      catch (e) { con.clear(); con.error('Python could not start: ' + e.message + '. Check your connection for the first run.'); return null; }
      con.clear(); con.text(r.out); host(con).querySelectorAll('.turtle-out').forEach(x => x.remove());
      if (r.needInput) { const v = await con.ask(); inputs.push(v); continue; }
      if (r.turtle) con.turtle(r.turtle);
      if (r.err) con.error('\n' + friendlyError(r.err, opts.lang));
      else if (!r.out && !r.turtle) con.sys('(Program finished with no output)');
      if (r.files && Object.keys(r.files).length && opts.showFiles !== false) {
        for (const [k, v] of Object.entries(r.files)) if (!opts.files || opts.files[k] !== v) con.sys('\n── ' + k + ' ──\n' + v);
      }
      return r;
    }
  }
  const ERR_HELP = {
    SyntaxError: 'The code breaks Python grammar. Look for a missing colon, bracket or quote on this line or the one above.',
    IndentationError: 'Indentation is wrong: blocks after a colon need 4 spaces, and lines in the same block must line up.',
    NameError: 'A name is used before it has a value. Check spelling and capitals, and that the variable was set first.',
    TypeError: 'Two values of incompatible types were combined, e.g. "text" + 5. Use str() or int() to convert.',
    ValueError: 'A value is the right type but unusable, e.g. int("hello").',
    IndexError: 'An index is outside the list or string. The last index is len(x) - 1.',
    ZeroDivisionError: 'Division by zero.',
    FileNotFoundError: 'The file does not exist (check the name), or it was opened for reading before being written.',
    KeyError: 'That key is not in the dictionary.', AttributeError: 'That method does not exist for this type of value.',
    RecursionError: 'A function keeps calling itself without stopping.'
  };
  function friendlyError(err, lang) {
    const where = err.line ? ` (line ${err.line})` : '';
    return `${err.type}${where}: ${err.msg}` + (ERR_HELP[err.type] ? `\n→ ${ERR_HELP[err.type]}` : '') + (lang === 'pseudo' && err.type === 'NameError' ? '\n→ In pseudocode, variables need SET … TO before they are used.' : '');
  }

  // ---------- charts (SVG) ----------
  function hbar(rows, opts = {}) {
    // rows: [{label, value, display, color}]
    const w = opts.width || 640, lw = opts.labelWidth || 190, rh = 26, h = rows.length * rh + 6;
    const max = opts.max || Math.max(...rows.map(r => r.value), 1);
    const bw = w - lw - 140;
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || 'Bar chart')}">` + rows.map((r, i) => {
      const y = i * rh + 3, bl = Math.max(1, r.value / max * bw);
      return `<text class="lab" x="${lw - 8}" y="${y + 16}" text-anchor="end">${esc(r.label.length > 28 ? r.label.slice(0, 27) + '…' : r.label)}</text><rect x="${lw}" y="${y + 4}" width="${bl}" height="16" rx="4" fill="${r.color || 'var(--pri)'}"></rect><text x="${lw + bl + 6}" y="${y + 16}">${esc(r.display != null ? r.display : r.value)}</text>`;
    }).join('') + '</svg>';
  }
  function toast(t, ms = 2600) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
  const ICONS = {
    today: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    learn: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/></svg>',
    p1: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
    p2: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/></svg>',
    tracker: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>',
    freq: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    progress: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>'
  };
  // ---------- mascot: "Pip", an original little computer character ----------
  function mascot(mood = 'happy', size = 96) {
    const eyes = mood === 'think' ? '<circle cx="47" cy="52" r="7" fill="#fff"/><circle cx="73" cy="52" r="7" fill="#fff"/><circle cx="49" cy="49" r="3.4" fill="#1d2b12"/><circle cx="75" cy="49" r="3.4" fill="#1d2b12"/>'
      : mood === 'sad' ? '<path d="M40 50q7 5 14 0M66 50q7 5 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : mood === 'cheer' ? '<path d="M40 54q7-9 14 0M66 54q7-9 14 0" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
      : '<circle cx="47" cy="52" r="7" fill="#fff"/><circle cx="73" cy="52" r="7" fill="#fff"/><circle cx="48" cy="53" r="3.4" fill="#1d2b12"/><circle cx="74" cy="53" r="3.4" fill="#1d2b12"/>';
    const mouth = mood === 'sad' ? '<path d="M52 72q8-6 16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : mood === 'think' ? '<circle cx="60" cy="71" r="3.5" fill="#fff"/>'
      : mood === 'cheer' ? '<path d="M48 66q12 14 24 0z" fill="#fff"/>'
      : '<path d="M50 67q10 9 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
    const arms = mood === 'cheer' ? '<path d="M24 66L10 46M96 66l14-20" stroke="var(--pri-d)" stroke-width="7" stroke-linecap="round"/>' : '<path d="M24 72l-12 10M96 72l12 10" stroke="var(--pri-d)" stroke-width="7" stroke-linecap="round"/>';
    return `<svg class="pip" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">${arms}<line x1="60" y1="22" x2="60" y2="10" stroke="var(--pri-d)" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="9" r="6" fill="var(--sun)"/><rect x="20" y="22" width="80" height="72" rx="22" fill="var(--pri)" stroke="var(--pri-d)" stroke-width="5"/><rect x="31" y="33" width="58" height="50" rx="14" fill="var(--pri-d)"/>${eyes}${mouth}<rect x="40" y="94" width="12" height="12" rx="4" fill="var(--pri-d)"/><rect x="68" y="94" width="12" height="12" rx="4" fill="var(--pri-d)"/></svg>`;
  }
  // ---------- small celebrations: sounds (can be switched off) and confetti (skipped with reduced motion) ----------
  let actx = null;
  function sound(kind) {
    if (window.STORE && window.STORE.S.settings.sound === false) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === 'ok' ? [[660, 0], [880, 0.09]] : kind === 'done' ? [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]] : [[220, 0], [196, 0.12]];
      for (const [f, at] of notes) {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + at;
        o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
      }
    } catch (e) { /* audio not available */ }
  }
  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    const cols = ['var(--pri)', 'var(--sky)', 'var(--sun)', 'var(--rose)', 'var(--grape)'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw'; p.style.background = cols[i % cols.length];
      p.style.animationDelay = Math.random() * 0.5 + 's'; p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
      p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3800);
  }
  window.UI = { esc, $, $$, md, inline, highlight, codeView, editor, consoleBox, runInteractive, friendlyError, hbar, toast, ICONS, mascot, sound, confetti };
})();
