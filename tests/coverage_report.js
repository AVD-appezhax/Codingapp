// Builds docs/coverage-report.md from the app's own data, so the report cannot drift from the content.
global.window = {}; global.localStorage = { getItem: () => null, setItem: () => {} };
for (const f of ['spec','exam','c1','c2','c3','c4','c5','c6','py','course','zero']) require('../data/' + f + '.js');
window.STORE = { S: { events: [], settings: {} } };
require('../js/gen.js'); require('../js/engine.js');
const E = window.ENGINE, C = window.C, EXAM = window.EXAM, LAB = window.LAB, SPEC = window.SPEC;
const st = E.stats(), checks = JSON.parse(process.argv[2] || '{}');
const kinds = {}; let nItems = 0;
const rows = E.ITEMS.map(x => {
  const its = C[x.id].items, k = {}; its.forEach(i => { k[i.k] = (k[i.k] || 0) + 1; kinds[i.k] = (kinds[i.k] || 0) + 1; nItems++; });
  const labs = LAB.filter(t => t.refs.includes(x.id)).length, p = st.per[x.id];
  return { x, n: its.length, k, labs, lessons: E.LESSONS_OF[x.id] || [], p1: p ? p.P1.series.size : 0, p2: p ? p.P2.series.size : 0, m1: p ? Math.round(p.P1.marks) : 0, m2: p ? Math.round(p.P2.marks) : 0 };
});
const taught = rows.filter(r => r.lessons.length).length, assessed = rows.filter(r => r.n >= 2).length;
const p1 = EXAM.papers.filter(p => p.paper === 'P1'), p2 = EXAM.papers.filter(p => p.paper === 'P2');
const L = [];
L.push('# Coverage report: Pearson Edexcel GCSE (9-1) Computer Science (1CP2), for the June 2027 exams', '', `Generated ${new Date().toISOString().slice(0, 10)} from the app's data files by \`tests/coverage_report.js\`.`, '');
L.push('## Specification', '', `- Specification: ${SPEC.source.title}.`, `- ${SPEC.source.note}`, '');
L.push('## Totals', '', '| Measure | Count | Notes |', '|---|---|---|',
  `| Specification statements | ${E.ITEMS.length} | Every numbered statement in topics 1-6 of the specification. Checked against the PDF numbering. |`,
  `| Statements taught (in at least one lesson) | ${taught} / ${E.ITEMS.length} | ${E.LESSONS.length} lessons in ${E.UNITS.length} units, including the 20 "Coding from zero" starter lessons. |`,
  `| Coding from zero (beginner track) | ${window.ZERO.length} lessons, ${window.ZERO.reduce((a, z) => a + z.steps.length, 0)} steps | For someone who has never programmed: ${Object.entries(window.ZERO.flatMap(z => z.steps).reduce((a, s) => (a[s.t] = (a[s.t] || 0) + 1, a), {})).map(([k, v]) => v + ' ' + k).join(', ')}. Every example, predicted output, gap answer and solution is run in CPython, and every lesson is walked through in the browser with the reference answers. Answers here do not count towards statement mastery. |`,
  `| Statements with exercises (2 or more) | ${assessed} / ${E.ITEMS.length} | Smallest number of exercises on one statement: ${Math.min(...rows.map(r => r.n))}. |`,
  `| Statements mastered | per learner | Mastery is earned by the learner in the app, never pre-set. At first launch it is 0 / ${E.ITEMS.length}. |`,
  `| Exercises | ${nItems} | ${Object.entries(kinds).map(([k, v]) => v + ' ' + k).join(', ')}. \`gen\` slots produce a new question each time. |`,
  `| Python lab tasks | ${LAB.length} | fix-the-errors, rearrange, choose-the-lines, modify, file/data, turtle, challenge and Q6-style project tasks, each with automatic tests. |`,
  `| Question generators | ${Object.keys(window.GEN).length} | binary, hex, two's complement, shifts, units and file sizes, logic, searching, sorting, Python tracing. |`,
  `| Question papers analysed | ${EXAM.papers.filter(p => p.qp).length} | ${p1.length} Paper 1 and ${p2.length} Paper 2 entries; June 2024 question papers are not public, so June 2024 was mapped from its mark schemes. |`,
  `| Mark schemes used | ${EXAM.papers.filter(p => p.ms).length} | ${EXAM.papers.filter(p => p.ms).map(p => p.id).join(', ')}. |`,
  `| Examiner reports analysed | ${EXAM.papers.filter(p => p.er).length} | ${EXAM.errors.length} specific mistakes recorded and linked to statements. |`,
  '');
L.push('## Automated checks run', '', ...Object.entries(checks).map(([k, v]) => `- ${k}: ${v}`), '');
L.push('## What is outstanding or not claimed', '',
  '- Items 1-14 of the original requirements were not received; only items 15-22 were. The app was built from items 15-22 and the inferred base brief (a Python and Computer Science course app). Items 1-11 could not be validated individually.',
  '- Written answers (6-mark questions and other explain/describe items) are self-marked against mark-scheme points. The app cannot judge free text the way an examiner does.',
  '- Paper 2 (1CP2/02) is taken on screen in Python 3, using the Programming Language Subset (PLS). The app runs Python 3.13 in the browser (Pyodide); PLS features were checked against PLS version 6.',
  '- The turtle module in the app is a small copy written for the app (it draws to an SVG picture). It follows the turtle commands listed in the PLS, but it is not the real Python turtle module.',
  '- The link between past-paper questions and statements was made by reading each paper. It is a judgement, not data published by Pearson.',
  '- 100% coverage is claimed only for what was checked: every statement has content, lessons and at least two exercises. It does NOT mean every possible exam question type is covered.',
  ...EXAM.limitations.map(l => '- ' + l), '');
L.push('## Papers analysed', '', '| Paper | Series | Question paper | Mark scheme | Examiner report | Parts mapped | Marks |', '|---|---|---|---|---|---|---|',
  ...EXAM.papers.map(p => `| ${p.paper} | ${p.series} | ${p.qp ? 'yes' : 'no'} | ${p.ms ? 'yes' : 'no'} | ${p.er ? 'yes' : 'no'} | ${p.parts.length} | ${p.parts.some(x => x[1] != null) ? p.parts.reduce((a, x) => a + (x[1] || 0), 0) : 'n/a'} |`), '');
L.push('## Per-statement coverage', '', '| Statement | Papers | Kind | Lessons (S = starter) | Exercises | Lab | Seen in P1 papers | Seen in P2 papers |', '|---|---|---|---|---|---|---|---|',
  ...rows.map(r => `| ${r.x.id} ${C[r.x.id].t} | ${r.x.paper} | ${{ T: 'theory', P: 'practical', B: 'both' }[r.x.kind]} | ${r.lessons.map(l => (l[0] === 'Z' ? 'S' : '') + +l.slice(1)).join(', ')} | ${r.n} (${Object.entries(r.k).map(([k, v]) => v + ' ' + k).join(', ')}) | ${r.labs} | ${r.p1}/${p1.length} | ${r.p2}/${p2.length} |`), '');
require('fs').writeFileSync(__dirname + '/../docs/coverage-report.md', L.join('\n'));
console.log('wrote docs/coverage-report.md', nItems, 'items');
