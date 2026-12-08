// Dumps all content items to JSON for checking with real Python, and checks structural coverage.
global.window = {};
for (const f of ['spec','exam','c1','c2','c3','c4','c5','c6','py','course','zero']) require('../data/' + f + '.js');
const S = window.SPEC, C = window.C, problems = [];
const ids = S.items.map(x => x[0]);
for (const id of ids) {
  if (!C[id]) problems.push('No content for ' + id);
  else { if (!C[id].learn || C[id].learn.length < 200) problems.push('Thin learn text ' + id);
         if (!C[id].items || C[id].items.length < 2) problems.push('Fewer than 2 items ' + id); }
}
for (const k of Object.keys(C)) if (!ids.includes(k)) problems.push('Content for unknown id ' + k);
const inCourse = new Set(); for (const u of window.COURSE) for (const l of u.lessons) for (const c of l.c) { if (!C[c]) problems.push('Course refs missing ' + c); inCourse.add(c); }
for (const id of ids) if (!inCourse.has(id)) problems.push('Not in any lesson: ' + id);
const out = [];
for (const id of ids) (C[id]?.items || []).forEach((it, i) => {
  if (it.k === 'mcq' && (it.a == null || it.a >= it.o.length)) problems.push('Bad mcq ' + id + '#' + i);
  if (['predict','code','bug'].includes(it.k)) out.push({ id: id + '#' + i, ...it });
  if (it.k === 'ppredict') out.push({ id: id + '#' + i, ...it });
});
for (const t of window.LAB) out.push({ id: 'lab:' + t.id, k: 'code', ...t });
// beginner track: every runnable step
for (const z of window.ZERO) z.steps.forEach((s, i) => {
  const id = 'zero:' + z.id + ':' + i;
  for (const c of z.c) if (!ids.includes(c)) problems.push('Zero lesson ' + z.id + ' maps to unknown ' + c);
  if (s.t === 'run') out.push({ id, k: 'zrun', code: s.code, in: s.in || [], expectError: !!s.expectError });
  if (s.t === 'predict' && s.lang !== 'pseudo') out.push({ id, k: 'predict', code: s.code, a: s.a, in: s.in || [] });
  if (s.t === 'code') out.push({ id, k: 'code', start: s.start, tests: s.tests, check: s.check, files: s.files, sol: s.sol });
  if (s.t === 'fill') {
    const parts = s.code.split('___'); if (parts.length - 1 !== s.blanks.length) problems.push('Blank count mismatch ' + id);
    let code = parts[0]; s.blanks.forEach((b, j) => code += b[0] + parts[j + 1]);
    out.push({ id, k: 'code', start: '', tests: s.tests, sol: code, type: 'fill' });
  }
  if (s.t === 'mcq' && (s.a == null || s.a >= s.o.length)) problems.push('Bad mcq ' + id);
});
require('fs').writeFileSync(process.argv[2], JSON.stringify(out));
const kinds = {}; let n = 0; for (const id of ids) for (const it of C[id].items) { kinds[it.k] = (kinds[it.k] || 0) + 1; n++; }
console.log('statements', ids.length, 'items', n, JSON.stringify(kinds), 'lab', window.LAB.length);
console.log(problems.length ? problems.join('\n') : 'Structure OK');
