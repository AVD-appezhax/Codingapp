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
{ const pc = E.pace(E.model(new Date(2026, 11, 7).getTime()), new Date(2026, 11, 7).getTime()); check('pace: 65 lessons (45 course + 20 starter) by 29 March 2027, 16 weeks, so 5 a week (' + pc.left + ', ' + pc.perWeek + ', ' + new Date(pc.target).toDateString() + ')', pc.left === 65 && pc.perWeek === 5 && new Date(pc.target).toDateString() === 'Mon Mar 29 2027'); }
// K: priority never drops a statement and stays in 0..100
const pr = E.ITEMS.map(x => E.priority(x.id, null, T0).score);
check('priority defined for all 66 statements', pr.length === 66 && pr.every(v => v >= 0 && v <= 100));
console.log(bad ? bad + ' failures' : 'engine checks passed');
process.exit(bad ? 1 : 0);
