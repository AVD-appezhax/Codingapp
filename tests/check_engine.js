// Simulates learners to check the mastery, struggling, hint-credit and scheduling rules.
global.window = {}; const store = { events: [] };
for (const f of ['spec','exam','c1','c2','c3','c4','c5','c6','py','course','zero']) require('../data/' + f + '.js');
require('../js/gen.js');
window.STORE = { S: { events: store.events, settings: {} } };
require('../js/engine.js');
const E = window.ENGINE, DAY = E.DAY; let n = 0, bad = 0;
const T0 = new Date(2027, 0, 4, 17).getTime();
const ev = (d, c, o, s, extra = {}) => Object.assign({ i: 'x' + (++n), t: T0 + d * DAY + n * 1000, y: 'a', c, o, s }, extra);
function check(name, cond) { if (!cond) { bad++; console.log('FAIL', name); } else console.log('ok  ', name); }
function st(events, id, at) { const m = E.build(events); const s = m.st[id]; return { s, status: E.status(s, at || T0 + 30 * DAY), mem: E.memory(s, at || T0 + 30 * DAY) }; }
// A: three correct answers on the same day straight after the lesson: not mastered
let A = [ev(0, '3.1.1', 1, 'lesson'), ev(0, '3.1.1', 1, 'lesson'), ev(0, '3.1.1', 1, 'lesson')];
check('same-day lesson answers do not give mastery', st(A, '3.1.1').status !== 'mastered');
// B: correct on day 0 (lesson), day 1 review, day 4 mixed: mastered
let B = [ev(0, '3.1.1', 1, 'lesson'), ev(0, '3.1.1', 1, 'lesson'), ev(1, '3.1.1', 1, 'review'), ev(4, '3.1.1', 1, 'mixed'), ev(10, '3.1.1', 1, 'review')];
const b = st(B, '3.1.1', T0 + 11 * DAY);
check('spaced independent success gives mastery (conf ' + Math.round(b.s.conf) + ')', b.status === 'mastered');
check('intervals grow (' + b.s.interval + ' days)', b.s.interval >= 6);
// C: same as B but every answer used a hint: never mastered, short intervals
let Cv = B.map(e => Object.assign({}, e, { h: 1 }));
const c = st(Cv, '3.1.1', T0 + 11 * DAY);
check('hinted answers never count as mastery', c.status !== 'mastered' && c.s.interval <= 2);
// D: solution viewed gives at most 0.2 credit
check('solution viewed caps credit at 0.2', E.credit({ o: 1, x: 1 }) === 0.2 && E.credit({ o: 1, h: 1 }) === 0.6);
// E: three failures -> struggling
let D = [ev(0, '4.2.1', 0, 'lesson'), ev(1, '4.2.1', 0.2, 'review'), ev(2, '4.2.1', 0, 'mixed')];
check('repeated failure flags struggling', st(D, '4.2.1').status === 'struggling');
// F: same misconception twice -> struggling even with ok accuracy elsewhere
let F = [ev(0, '2.1.2', 1, 'lesson'), ev(0, '2.1.2', 0, 'lesson', { m: 'sign bit counted' }), ev(1, '2.1.2', 1, 'review'), ev(2, '2.1.2', 0, 'mixed', { m: 'sign bit counted' })];
check('repeated misconception flags struggling', st(F, '2.1.2').status === 'struggling');
// G: a miss in a mixed test lowers confidence more than one in a lesson
const g1 = st([ev(0, '1.1.1', 1, 'lesson'), ev(1, '1.1.1', 0, 'lesson')], '1.1.1').s.conf;
const g2 = st([ev(0, '1.1.1', 1, 'lesson'), ev(1, '1.1.1', 0, 'mixed')], '1.1.1').s.conf;
check(`mixed-test miss lowers confidence more (${g1.toFixed(1)} vs ${g2.toFixed(1)})`, g2 < g1);
// H: mastered concept becomes due and memory decays when overdue
const h = st(B, '3.1.1', T0 + 200 * DAY);
check('memory decays when long overdue (' + h.mem + ')', h.mem < b.s.conf * 0.6);
// I: session builder after a 10-day gap starts with warm-up
store.events.push(...B.map(e => Object.assign({}, e)));
const m = E.model(T0 + 25 * DAY); const sess = E.buildSession(10, 'balanced', m, {});
check('gap of 4+ days starts with warm-up', sess.q[0].src === 'warm' && sess.notes.some(x => /Welcome back/.test(x)));
const m2 = E.model(T0); const s2 = E.buildSession(5, 'balanced', E.model(T0 - DAY * 0), {});
// J: every session has tasks; P1 focus excludes code
for (const mins of [5, 10, 20, 30]) for (const f of ['balanced', 'P1', 'P2']) {
  const s = E.buildSession(mins, f, E.model(T0 + DAY), { mobile: true });
  if (!s.q.length) { bad++; console.log('FAIL empty session', mins, f); }
  if (f === 'P1' && s.q.some(t => t.it && t.it.k === 'code' && t.src !== 'lesson')) { bad++; console.log('FAIL P1 session has code review'); }
}
// L: a complete beginner starts with the starter lessons, whatever the focus; skipping them starts at Lesson 1
const m0 = E.model(T0);
for (const f of ['balanced', 'P1', 'P2']) { const s0 = E.buildSession(10, f, m0, {}); const ls = s0.q.find(t => t.type === 'lessonStart'); check('beginner session (' + f + ') starts with Starter 1', ls && ls.lesson.id === 'Z01' && s0.q.some(t => t.it && t.it.k === 'zread')); }
window.STORE.S.settings.skipZero = true;
check('skipping the starter track starts at Lesson 1', E.nextLesson(E.model(T0)).id === 'L01' && E.buildSession(10, 'balanced', E.model(T0), {}).q.find(t => t.type === 'lessonStart').lesson.id === 'L01');
window.STORE.S.settings.skipZero = false;
check('starter answers do not change specification mastery', (() => { const m = E.build([ev(0, 'Z03', 1, 'lesson', { k: 'zero:Z03:4' })]); return Object.values(m.st).every(x => x.attempts === 0); })());
check('XP: 10 per full-credit answer, 6 with a hint, 15 per lesson', E.xpOf({ y: 'a', o: 1 }) === 10 && E.xpOf({ y: 'a', o: 1, h: 1 }) === 6 && E.xpOf({ y: 'lesson' }) === 15);
// M: study pace
{ const pc = E.pace(E.model(new Date(2026, 11, 7).getTime()), new Date(2026, 11, 7).getTime()); check('pace: 71 lessons (51 course + 20 starter) by 29 March 2027, 16 weeks, so 5 a week (' + pc.left + ', ' + pc.perWeek + ', ' + new Date(pc.target).toDateString() + ')', pc.left === 71 && pc.perWeek === 5 && new Date(pc.target).toDateString() === 'Mon Mar 29 2027'); }
// N: two tracks. Learn (P2) has the starters and the Python lessons; Paper 1 (P1) has only Paper 1 theory.
{ const P1 = E.lessonsOf('P1'), P2 = E.lessonsOf('P2');
  check('tracks: 31 Paper 1 lessons, 40 Python (20 starters + 20), every lesson in one track', P1.length === 31 && P2.length === 40 && P1.length + P2.length === E.LESSONS.length);
  check('Paper 1 track has only Paper 1 lessons', P1.every(l => l.paper === 'P1' && l.c.every(c => E.BY_ID[c].paper === 'P1')));
  check('Python track has no Paper-1-only lessons', P2.every(l => l.paper !== 'P1'));
  check('lesson ids unchanged (L01-L51 and Z01-Z20 all present)', E.LESSONS.length === 71 && Array.from({ length: 51 }, (_, i) => 'L' + String(i + 1).padStart(2, '0')).every(id => E.LESSONS.some(l => l.id === id)));
  check('the Paper 1 path alone teaches all 45 Paper 1 statements', (() => { const c = new Set(P1.flatMap(l => l.c)); const all = E.ITEMS.filter(x => x.paper === 'P1'); return all.length === 45 && all.every(x => c.has(x.id)); })());
  check('Paper 1 lessons never set code-writing tasks', P1.every(l => E.lessonTasks(l, E.model(T0), { per: 9, maxLvl: 5 }).every(t => !t.it || t.it.k !== 'code')));
  check('labels number lessons within their track', E.lessonNo(E.LESSONS.find(l => l.id === 'L46')) === 'Paper 1 · Lesson 1' && E.lessonNo(E.LESSONS.find(l => l.id === 'L01')) === 'Python · Lesson 1' && E.lessonNo(E.LESSONS.find(l => l.id === 'Z03')) === 'Starter 3');
  const base = E.LESSONS.filter(l => l.zero).map((l, i) => ({ i: 'z' + i, t: T0 + i, y: 'lesson', c: l.id }));
  const mm = evs => { store.events.length = 0; store.events.push(...evs); return E.model(T0 + DAY); };
  check('track pick: Paper 1 path starts at L46, Python path at Starter 1', E.nextLesson(mm([]), 'P1').id === 'L46' && E.nextLesson(mm([]), 'P2').id === 'Z01');
  let m1 = mm(base); const a = E.nextLesson(m1);
  let m2 = mm(base.concat([{ i: 'q1', t: T0 + 100, y: 'lesson', c: a.id }])); const b2 = E.nextLesson(m2);
  check('after the starters, lessons alternate: Python first (' + a.id + '), then Paper 1 (' + b2.id + ')', a.id === 'L01' && b2.track === 'P1');
  check('Paper 1 focus picks Paper 1 lessons after the starters', E.nextLessonFor(m1, 'P1').track === 'P1' && E.nextLessonFor(m1, 'P2').track === 'P2');
  check('unknown lesson ids from synced data are not counted', mm([{ i: 'bad', t: T0, y: 'lesson', c: '<img src=x>' }]).lessonsDone.size === 0);
  check('non-numeric race scores from synced data are ignored', mm([{ i: 'r', t: T0, y: 'race', c: 'debug', v: '<b>' }]).races.debug === undefined);
  store.events.length = 0; }
// K: priority never drops a statement and stays in 0..100
const pr = E.ITEMS.map(x => E.priority(x.id, null, T0).score);
check('priority defined for all 66 statements', pr.length === 66 && pr.every(v => v >= 0 && v <= 100));
console.log(bad ? bad + ' failures' : 'engine checks passed');
process.exit(bad ? 1 : 0);
