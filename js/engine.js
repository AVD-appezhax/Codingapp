// Learning engine: rebuilds every concept's memory state by replaying the event log,
// computes exam statistics and priority, and builds sessions.
(function () {
  const DAY = 864e5;
  const SPEC = window.SPEC, C = window.C, EXAM = window.EXAM, COURSE = window.COURSE, LAB = window.LAB;
  const ITEMS = SPEC.items.map(x => ({ id: x[0], text: x[1], paper: x[2], kind: x[3] }));
  const BY_ID = Object.fromEntries(ITEMS.map(x => [x.id, x]));
  const RETRIEVAL = new Set(['review', 'mixed', 'exam', 'warm', 'race', 'blitz', 'surprise']);
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const topicOf = id => id.split('.')[0];
  // the beginner track (data/zero.js) comes first as its own unit; it can be switched off for people who already code
  // Two tracks: P2 (the starters, then Python) is shown on Learn; P1 (Paper 1 theory) on the Paper 1 tab.
  const ZUNIT = { unit: 'Coding from zero', stage: 0, zero: true, track: 'P2', lessons: (window.ZERO || []).map(z => ({ id: z.id, title: z.title, c: z.c, paper: 'P2', goal: z.goal, steps: z.steps, zero: true })) };
  const UNITS = (ZUNIT.lessons.length ? [ZUNIT] : []).concat(COURSE.map(u => Object.assign({ track: 'P2' }, u)));
  const TRACKS = ['P2', 'P1'];
  const unitsOf = track => UNITS.filter(u => u.track === track);
  const LESSONS = []; UNITS.forEach(u => u.lessons.forEach(l => LESSONS.push(Object.assign({ unit: u.unit, stage: u.stage, track: u.track }, l))));
  const LESSON_IDS = new Set(LESSONS.map(l => l.id));
  const lessonsOf = track => LESSONS.filter(l => l.track === track);
  // display numbers count within a track; ids (L01-L45, Z01-Z20) stay fixed because they are stored in event logs
  const TRACK_NO = {}; TRACKS.forEach(t => lessonsOf(t).filter(l => !l.zero).forEach((l, i) => (TRACK_NO[l.id] = i + 1)));
  const lessonNo = l => l.zero ? 'Starter ' + +l.id.slice(1) : (l.track === 'P1' ? 'Paper 1 · Lesson ' : 'Python · Lesson ') + TRACK_NO[l.id];
  const lessonShort = l => l.zero ? 'S' + +l.id.slice(1) : (l.track === 'P1' ? 'P1-' : 'Py') + TRACK_NO[l.id];
  const skipZero = () => !!(window.STORE.S.settings && window.STORE.S.settings.skipZero);
  const LESSONS_OF = {}; LESSONS.forEach(l => l.c.forEach(c => (LESSONS_OF[c] = LESSONS_OF[c] || []).push(l.id)));

  // ---------- credit and SM-2 ----------
  function credit(e) { const o = typeof e.o === 'number' ? e.o : 0; return e.x ? Math.min(o, 0.2) : e.h ? o * 0.6 : o; }
  function quality(c) { return c >= 0.95 ? 5 : c >= 0.8 ? 4 : c >= 0.6 ? 3 : c >= 0.4 ? 2 : c >= 0.2 ? 1 : 0; }
  function fresh(id) { return { id, attempts: 0, studied: false, conf: 0, ef: 2.5, reps: 0, interval: 0, due: 0, lastT: 0, lastCredit: null, lastGrowDay: '', indep: 0, indepDays: new Set(), indepRetrieval: 0, recent: [], mis: [], misCount: {}, items: {}, firstT: 0, hints: 0, sols: 0 }; }

  function build(events) {
    const st = {}; ITEMS.forEach(x => (st[x.id] = fresh(x.id)));
    const lessonsDone = new Set(), labDone = {}, itemSeen = {}, days = new Set(), races = {}, sessions = [];
    let attempts = 0, correct = 0, lastActivity = 0;
    for (const e of events) {
      days.add(dayKey(e.t)); lastActivity = Math.max(lastActivity, e.t);
      if (e.y === 'study') { const s = st[e.c]; if (s) { s.studied = true; if (!s.firstT) s.firstT = e.t; } continue; }
      if (e.y === 'lesson') { if (LESSON_IDS.has(e.c)) lessonsDone.add(e.c); continue; }
      if (e.y === 'race') { if (typeof e.c !== 'string' || typeof e.v !== 'number' || !isFinite(e.v)) continue; const b = races[e.c]; if (b == null || better(e.c, e.v, b)) races[e.c] = e.v; continue; }
      if (e.y === 'sess') { sessions.push(e); continue; }
      if (e.y !== 'a') continue;
      attempts++;
      const cr = credit(e); if (cr >= 0.8) correct++;
      if (e.k) itemSeen[e.k] = { t: e.t, cr };
      if (e.k && e.k.startsWith('lab:')) { const id = e.k.slice(4); labDone[id] = Math.max(labDone[id] || 0, cr); }
      const refs = (e.r || (BY_ID[e.c] ? [e.c] : []));
      for (const id of refs) apply(st[id], e, cr);
    }
    return { st, lessonsDone, labDone, itemSeen, days, races, sessions, attempts, correct, lastActivity };
  }
  function better(kind, v, best) { return kind.startsWith('blitz') ? v > best : v < best; }
  function apply(s, e, cr) {
    if (!s) return;
    const retrieval = RETRIEVAL.has(e.s), t = e.t, dk = dayKey(t);
    s.attempts++; s.studied = true; if (!s.firstT) s.firstT = t;
    if (e.h) s.hints++; if (e.x) s.sols++;
    // confidence: moving estimate; retrieval practice counts more than practice right after teaching
    const alpha = retrieval ? 0.4 : 0.25;
    s.conf += alpha * (cr * 100 - s.conf);
    if (retrieval && cr < 0.5) s.conf = Math.max(0, s.conf - 8); // a miss in mixed/review work lowers confidence further
    // modified SM-2
    const q = quality(cr);
    s.ef = Math.max(1.3, s.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (q >= 3) {
      if (s.lastGrowDay !== dk) {
        s.reps++;
        s.interval = s.reps === 1 ? 1 : s.reps === 2 ? 3 : Math.round(s.interval * s.ef * (retrieval ? 1 : 0.8));
        if (e.h || e.x) s.interval = Math.min(s.interval, 2); // helped answers don't earn long gaps
        s.lastGrowDay = dk;
      }
      s.due = t + s.interval * DAY;
    } else { s.reps = 0; s.interval = 0; s.due = t + 10 * 60e3; s.lastGrowDay = ''; }
    if (cr >= 0.8 && !e.h && !e.x) { s.indep++; s.indepDays.add(dk); if (retrieval) s.indepRetrieval++; }
    s.recent.push(cr); if (s.recent.length > 6) s.recent.shift();
    s.mis.push(e.m || null); if (s.mis.length > 8) s.mis.shift();
    if (e.m) s.misCount[e.m] = (s.misCount[e.m] || 0) + 1;
    s.lastT = t; s.lastCredit = cr;
    if (e.k) s.items[e.k] = { t, cr };
  }
  function status(s, now) {
    if (!s.attempts) return s.studied ? 'learning' : 'not';
    const recentAvg = s.recent.reduce((a, b) => a + b, 0) / s.recent.length;
    const misRepeat = repeatedMis(s);
    const mastered = s.indep >= 3 && s.indepDays.size >= 2 && s.indepRetrieval >= 1 && s.conf >= 80 && s.lastCredit >= 0.8;
    if ((s.recent.length >= 3 && recentAvg < 0.5) || misRepeat) return 'struggling';
    return mastered ? 'mastered' : 'learning';
  }
  function repeatedMis(s) { const c = {}; for (const m of s.mis) if (m) { c[m] = (c[m] || 0) + 1; if (c[m] >= 2) return m; } return null; }
  function memory(s, now) { // confidence with forgetting: decays once a review is overdue
    if (!s.attempts) return 0;
    const over = Math.max(0, now - s.due) / DAY;
    return Math.round(s.conf * Math.pow(2, -over / (s.interval + 3)));
  }

  // ---------- exam statistics (observed frequency) ----------
  function examStats() {
    const per = {}; // ref -> {P1:{parts, marks, series:Set, ev:[]}, P2:{...}}
    const papers = { P1: [], P2: [] };
    for (const p of EXAM.papers) {
      papers[p.paper].push(p);
      for (const part of p.parts) {
        const refs = part[2].split(',').map(x => x.trim()).filter(Boolean);
        for (const r of refs) {
          const o = per[r] = per[r] || { P1: { parts: 0, marks: 0, series: new Set(), ev: [] }, P2: { parts: 0, marks: 0, series: new Set(), ev: [] } };
          const b = o[p.paper];
          b.parts++; b.series.add(p.id);
          if (part[1] != null) b.marks += part[1] / refs.length;
          b.ev.push({ paper: p, q: part[0], marks: part[1], style: part[3], shared: refs.length });
        }
      }
    }
    const topicMarks = { P1: {}, P2: {} }, styleMarks = { P1: {}, P2: {} };
    for (const p of EXAM.papers) for (const part of p.parts) {
      if (part[1] == null) continue;
      const refs = part[2].split(',').map(x => x.trim());
      refs.forEach(r => { const t = topicOf(r); topicMarks[p.paper][t] = (topicMarks[p.paper][t] || 0) + part[1] / refs.length; });
      styleMarks[p.paper][part[3]] = (styleMarks[p.paper][part[3]] || 0) + part[1];
    }
    const marked = { P1: papers.P1.filter(p => p.parts.some(x => x[1] != null)).length, P2: papers.P2.filter(p => p.parts.some(x => x[1] != null)).length };
    return { per, papers, topicMarks, styleMarks, marked };
  }
  let STATS = null; const stats = () => STATS || (STATS = examStats());

  // ---------- priority (changes order only; never removes anything) ----------
  function priority(id, s, now) {
    const S = stats(), o = S.per[id], it = BY_ID[id];
    const nSeries = S.papers.P1.length + S.papers.P2.length;
    const seriesCount = o ? o.P1.series.size + o.P2.series.size : 0;
    const marks = o ? o.P1.marks + o.P2.marks : 0;
    const maxMarks = maxMarksCache || (maxMarksCache = Math.max(...Object.values(S.per).map(v => v.P1.marks + v.P2.marks)));
    const freq = seriesCount / nSeries, mk = marks / maxMarks;
    const imp = 1; // 1CP2: every statement belongs to one paper and can be set; marks carried are counted in mk
    const mem = s ? memory(s, now) : 0, stt = s ? status(s, now) : 'not';
    const weak = stt === 'not' ? 0.8 : stt === 'struggling' ? Math.max(0.9, 1 - mem / 100) : 1 - mem / 100;
    const score = 0.3 * freq + 0.25 * mk + 0.15 * imp + 0.3 * weak;
    return { score: Math.round(score * 100), freq, mk, imp, weak, seriesCount, nSeries, marks };
  }
  let maxMarksCache = 0;

  // ---------- items ----------
  function itemsOf(id) { return (C[id] && C[id].items || []).map((it, i) => Object.assign({ key: id + '#' + i, c: id }, it)); }
  const EST = { mcq: 40, ans: 60, gen: 60, predict: 75, ppredict: 75, bug: 70, write: 0, code: 0 };
  function cost(it) { if (it.k === 'write') return 40 + (it.marks || 2) * 40; if (it.k === 'code') return 150 + (it.lvl || 2) * 60; return EST[it.k] || 60; }
  // Python code in a question (opts.noPython leaves it out; not used for 1CP2, where Paper 1 can show Python)
  const PYRE = /print\(|range\(|input\(|def |len\(|\.append|elif/;
  function isPython(it) { return ['predict', 'bug', 'code'].includes(it.k) || PYRE.test(JSON.stringify([it.q, it.o || '', it.k === 'ppredict' ? '' : it.code || ''])); }
  function pickItems(id, n, opts, m) {
    const s = m.st[id], conf = s ? s.conf : 0, now = Date.now();
    const maxL = opts.maxLvl || (conf < 40 ? 2 : conf < 70 ? 3 : 5), minL = opts.minLvl || (conf >= 80 ? 3 : 1);
    let pool = itemsOf(id).filter(it => (it.lvl || 2) <= maxL && (it.lvl || 2) >= Math.min(minL, maxL));
    if (opts.noCode) pool = pool.filter(it => it.k !== 'code');
    if (opts.kinds) pool = pool.filter(it => opts.kinds.includes(it.k));
    if (opts.noPython) pool = pool.filter(it => !isPython(it));
    if (!pool.length) pool = itemsOf(id).filter(it => (!opts.noCode || it.k !== 'code') && (!opts.kinds || opts.kinds.includes(it.k)) && !(opts.noPython && isPython(it)));
    // least recently seen first, but generators are always fresh
    pool.sort((a, b) => seen(a) - seen(b) + (Math.random() - 0.5) * 0.1);
    function seen(it) { if (it.k === 'gen') return (m.itemSeen[it.key] ? (now - m.itemSeen[it.key].t < DAY ? now : 0) : 0) / 2; const x = m.itemSeen[it.key]; return x ? x.t + (x.cr >= 0.8 ? DAY * 2 : 0) : 0; }
    return pool.slice(0, n);
  }

  // ---------- sessions ----------
  function model(now) {
    const m = build(window.STORE.S.events); now = now || Date.now(); m.now = now;
    for (const id in m.st) { const s = m.st[id]; s.status = status(s, now); s.mem = memory(s, now); s.isDue = s.attempts > 0 && s.due <= now; }
    return m;
  }
  function paperOk(id, focus) { const p = BY_ID[id].paper; if (focus === 'P1' || focus === 'P2') return p === focus; return true; }
  // next lesson in one track, or (no track) across both: the starters first, then whichever track is
  // proportionally further behind, so Python and Paper 1 theory grow together. Ties go to Python.
  function nextLesson(m, track) {
    const open = l => !m.lessonsDone.has(l.id) && !(l.zero && skipZero());
    if (track) return lessonsOf(track).find(open) || null;
    const z = LESSONS.find(l => l.zero && open(l)); if (z) return z;
    const frac = t => { const ls = lessonsOf(t).filter(l => !l.zero); return ls.filter(l => m.lessonsDone.has(l.id)).length / ls.length; };
    const order = frac('P1') < frac('P2') ? ['P1', 'P2'] : ['P2', 'P1'];
    for (const t of order) { const l = lessonsOf(t).find(open); if (l) return l; }
    return null;
  }
  // a lesson as player tasks. Beginner lessons are their own step-by-step sequence.
  function zeroItem(l, st, i) {
    const key = 'zero:' + l.id + ':' + i, base = { key, c: l.id, zero: true, lvl: 1 };
    if (st.t === 'read') return Object.assign(base, { k: 'zread', md: st.md });
    if (st.t === 'run') return Object.assign(base, { k: 'zrun', md: st.md, code: st.code, inputs: st.in });
    if (st.t === 'predict') return Object.assign(base, { k: st.lang === 'pseudo' ? 'ppredict' : 'predict', q: st.md ? st.md + (/\?|what/i.test(st.md) ? '' : '\n\nWhat will it show?') : 'What will this program show?', code: st.code, a: st.a, why: st.why });
    if (st.t === 'mcq') return Object.assign(base, { k: 'mcq', q: st.q, o: st.o, a: st.a, why: st.why });
    if (st.t === 'fill') return Object.assign(base, { k: 'zfill', q: st.q, code: st.code, blanks: st.blanks, tests: st.tests, why: st.why });
    if (st.t === 'code') return Object.assign(base, { k: 'code', q: st.q, start: st.start, tests: st.tests, check: st.check, files: st.files, sol: st.sol, note: st.hint });
    return null;
  }
  function lessonTasks(l, m, opts = {}) {
    const q = [{ type: 'lessonStart', lesson: l }];
    if (l.zero) l.steps.forEach((st, i) => { const it = zeroItem(l, st, i); if (it) q.push({ type: 'item', it, src: 'lesson' }); });
    else for (const c of l.c) {
      if (!m.st[c].studied || opts.reteach !== false) q.push({ type: 'learn', c });
      // Paper 1 is written: its lessons never set code-writing tasks
      pickItems(c, opts.per || 2, { maxLvl: opts.maxLvl || 3, noCode: !!opts.noCode || l.track === 'P1' }, m).forEach(it => q.push({ type: 'item', it, src: 'lesson' }));
    }
    return q;
  }
  function taskCost(t) { return t.type === 'learn' ? 120 : t.type === 'lessonStart' ? 5 : !t.it ? 0 : t.it.zero ? ({ zread: 30, zrun: 45, zfill: 50, code: 120 }[t.it.k] || 40) : cost(t.it); }

  function buildSession(minutes, focus, m, opts = {}) {
    const budget = minutes * 60, q = []; let used = 0;
    const isMobile = opts.mobile, now = m.now;
    const push = (task, c) => { q.push(task); used += c; };
    const studied = ITEMS.filter(x => m.st[x.id].attempts > 0 && paperOk(x.id, focus));
    const gapDays = m.lastActivity ? (now - m.lastActivity) / DAY : 0;
    const notes = [];
    // 1. rebuild after a break
    if (gapDays >= 4 && studied.length) {
      notes.push(`Welcome back after ${Math.floor(gapDays)} days. Starting with a warm-up to rebuild before anything new.`);
      const warm = studied.filter(x => m.st[x.id].status !== 'not').sort((a, b) => m.st[b.id].conf - m.st[a.id].conf).slice(0, 3);
      warm.forEach(x => pickItems(x.id, 1, { maxLvl: 2, noCode: true }, m).forEach(it => push({ type: 'item', it, src: 'warm' }, cost(it))));
    }
    // 2. struggling: re-teach then retry
    const strug = studied.filter(x => m.st[x.id].status === 'struggling').sort((a, b) => priority(b.id, m.st[b.id], now).score - priority(a.id, m.st[a.id], now).score).slice(0, minutes >= 20 ? 2 : 1);
    for (const x of strug) {
      if (used > budget * 0.5) break;
      push({ type: 'learn', c: x.id, reteach: repeatedMis(m.st[x.id]) || true }, 90);
      pickItems(x.id, 2, { maxLvl: 2, noCode: isMobile }, m).forEach(it => push({ type: 'item', it, src: 'fix' }, cost(it)));
    }
    // 3. due reviews by priority
    const due = studied.filter(x => m.st[x.id].isDue && m.st[x.id].status !== 'struggling').sort((a, b) => priority(b.id, m.st[b.id], now).score - priority(a.id, m.st[a.id], now).score);
    for (const x of due) {
      if (used > budget * (q.length ? 0.55 : 0.6)) break;
      const it = pickItems(x.id, 1, { noCode: isMobile || focus === 'P1' }, m)[0];
      if (it) push({ type: 'item', it, src: 'review' }, cost(it));
    }
    // 4. new learning from the course path
    const les = opts.lesson ? LESSONS.find(l => l.id === opts.lesson) : nextLessonFor(m, focus);
    if (les && used < budget * 0.85) {
      lessonTasks(les, m, { reteach: !!opts.lesson, noCode: isMobile && !opts.lesson }).forEach(t => push(t, taskCost(t)));
      push({ type: 'lessonEnd', lesson: les }, 0);
    }
    // 5. interleaving: mixed questions from other topics already met
    const others = studied.filter(x => !q.some(t => t.it && t.it.c === x.id));
    shuffle(others);
    for (const x of others) {
      if (used >= budget) break;
      const it = pickItems(x.id, 1, { noCode: true, maxLvl: m.st[x.id].conf > 60 ? 4 : 3 }, m)[0];
      if (it) push({ type: 'item', it, src: 'mixed' }, cost(it));
    }
    // 6. Paper 2 focus: one coding task
    if (focus === 'P2' && minutes >= 20 && !isMobile) {
      const t = LAB.filter(t => !(m.labDone[t.id] >= 0.8)).sort((a, b) => a.lvl - b.lvl)[0];
      if (t) push({ type: 'lab', task: t }, 300);
    }
    // 7. a surprise challenge now and then
    if (minutes >= 10 && Math.random() < 0.2 && studied.length >= 3) {
      const x = studied[Math.floor(Math.random() * studied.length)];
      const it = pickItems(x.id, 1, { minLvl: 4, maxLvl: 5, noCode: true }, m)[0];
      if (it) { const at = Math.floor(q.length / 2); q.splice(at, 0, { type: 'item', it, src: 'surprise' }); notes.push('A surprise challenge is hiding somewhere in this session.'); }
    }
    // nothing at all (brand new and everything filtered)? start lesson 1
    if (!q.length) { const l = nextLesson(m) || LESSONS.find(x => !x.zero) || LESSONS[0]; lessonTasks(l, m, { maxLvl: 2, noCode: isMobile }).forEach(t => push(t, taskCost(t))); push({ type: 'lessonEnd', lesson: l }, 0); }
    return { q, notes, minutes, focus };
  }
  function nextLessonFor(m, focus) {
    // a complete beginner does the starter lessons first, whatever the focus: Paper 1 algorithms need them too
    const z = LESSONS.find(l => l.zero && !m.lessonsDone.has(l.id) && !skipZero()); if (z) return z;
    if (focus === 'P1' || focus === 'P2') return nextLesson(m, focus) || nextLesson(m);
    return nextLesson(m);
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Topic/area practice sets (used by Paper 1 / concept pages)
  function practiceSet(ids, n, m, opts = {}) {
    const q = []; const list = shuffle(ids.slice());
    let i = 0;
    while (q.length < n && i < list.length * 3) {
      const id = list[i % list.length]; i++;
      const it = pickItems(id, 3, opts, m).find(x => !q.some(t => t.it.key === x.key && x.k !== 'gen'));
      if (it) q.push({ type: 'item', it, src: opts.src || 'mixed' });
    }
    return q;
  }

  // ---------- missions, weekly challenge, milestones ----------
  function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
  const MISSIONS = [
    { id: 'q12', text: 'Answer 12 questions', goal: 12, f: ev => ev.filter(e => e.y === 'a').length },
    { id: 'ind5', text: 'Get 5 right without hints', goal: 5, f: ev => ev.filter(e => e.y === 'a' && credit(e) >= 0.8 && !e.h && !e.x).length },
    { id: 'code1', text: 'Pass a Python coding task', goal: 1, f: ev => ev.filter(e => e.y === 'a' && (e.v === 'code' || (e.k || '').startsWith('lab:')) && e.o >= 0.6).length },
    { id: 'rev3', text: 'Clear 3 due reviews', goal: 3, f: ev => ev.filter(e => e.y === 'a' && e.s === 'review').length },
    { id: 'bug1', text: 'Find 2 bugs', goal: 2, f: ev => ev.filter(e => e.y === 'a' && (e.v === 'bug' || (e.k || '').startsWith('lab:dbg')) && e.o >= 0.6).length },
    { id: 'trace2', text: 'Trace 2 programs (predict the output)', goal: 2, f: ev => ev.filter(e => e.y === 'a' && /predict|trace/.test(e.v || '') && e.o >= 0.6).length },
    { id: 'ext1', text: 'Self-mark a 6-mark question honestly', goal: 1, f: ev => ev.filter(e => e.y === 'a' && e.v === 'write6').length },
    { id: 'gen6', text: 'Solve 6 calculation drills', goal: 6, f: ev => ev.filter(e => e.y === 'a' && e.v === 'gen' && e.o >= 0.8).length },
    { id: 'race1', text: 'Do a debugging race or a blitz', goal: 1, f: ev => ev.filter(e => e.y === 'race').length },
    { id: 'p1mix', text: 'Answer 4 mixed Paper 1 questions', goal: 4, f: ev => ev.filter(e => e.y === 'a' && e.s === 'mixed').length }
  ];
  function missions(now) {
    const d = new Date(now); const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const today = window.STORE.S.events.filter(e => e.t >= start);
    const h = hash(dayKey(now)); const pool = MISSIONS.slice(); const chosen = [];
    for (let k = 0; k < 3; k++) chosen.push(pool.splice((h >> (k * 3)) % pool.length, 1)[0]);
    return chosen.map(mi => ({ ...mi, have: Math.min(mi.goal, mi.f(today)) }));
  }
  const WEEKLY = [
    { id: 'm3', text: 'Master 3 statements you had not mastered before', goal: 3 },
    { id: 'days4', text: 'Study on 4 different days (any order, no streak)', goal: 4 },
    { id: 'lab2', text: 'Complete 2 Python lab tasks', goal: 2 },
    { id: 'mix80', text: 'Score 80%+ in a 20-minute session', goal: 1 },
    { id: 'les3', text: 'Finish 3 lessons', goal: 3 }
  ];
  function weekly(now, m) {
    const d = new Date(now), dow = (d.getDay() + 6) % 7, start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow).getTime();
    const wk = Math.floor(start / (7 * DAY)), ch = WEEKLY[wk % WEEKLY.length];
    const ev = window.STORE.S.events, inWeek = ev.filter(e => e.t >= start);
    let have = 0;
    if (ch.id === 'm3') { const before = model(start); have = ITEMS.filter(x => m.st[x.id].status === 'mastered' && before.st[x.id].status !== 'mastered').length; }
    if (ch.id === 'days4') have = new Set(inWeek.map(e => dayKey(e.t))).size;
    if (ch.id === 'lab2') have = new Set(inWeek.filter(e => e.y === 'a' && (e.k || '').startsWith('lab:') && e.o >= 0.6).map(e => e.k)).size;
    if (ch.id === 'mix80') have = inWeek.filter(e => e.y === 'sess' && e.v && e.v.min >= 20 && e.v.acc >= 0.8).length;
    if (ch.id === 'les3') have = inWeek.filter(e => e.y === 'lesson').length;
    return { ...ch, have: Math.min(ch.goal, have), ends: new Date(start + 7 * DAY) };
  }
  function milestones(m) {
    const mastered = ITEMS.filter(x => m.st[x.id].status === 'mastered').length, assessed = ITEMS.filter(x => m.st[x.id].attempts > 0).length;
    const labs = Object.values(m.labDone).filter(v => v >= 0.6).length;
    const topicDone = t => ITEMS.filter(x => topicOf(x.id) === t).every(x => m.st[x.id].status === 'mastered');
    const L = [
      ['First answer', m.attempts >= 1], ['100 questions', m.attempts >= 100], ['500 questions', m.attempts >= 500],
      ['First lesson', m.lessonsDone.size >= 1], ['Coding from zero finished', LESSONS.filter(l => l.zero).every(l => m.lessonsDone.has(l.id))], ['Half the course path', m.lessonsDone.size >= Math.ceil(LESSONS.length / 2)], ['Whole course path', m.lessonsDone.size >= LESSONS.length],
      ['Every statement attempted', assessed === ITEMS.length], ['10 statements mastered', mastered >= 10], ['33 mastered (half)', mastered >= 33], ['All 66 mastered', mastered === ITEMS.length],
      ['First lab task', labs >= 1], ['10 lab tasks', labs >= 10], ['All lab tasks', labs >= LAB.length],
      ['Topic 2 (data) mastered', topicDone('2')], ['Topic 4 (networks) mastered', topicDone('4')], ['Topic 6 (programming) mastered', topicDone('6')], ['Studied on 20 days', m.days.size >= 20]
    ];
    return L.map(([t, ok]) => ({ t, ok }));
  }
  function xpOf(e) { return e.y === 'a' ? Math.round(credit(e) * 10) : e.y === 'lesson' ? 15 : 0; }
  function xpSince(t0) { return window.STORE.S.events.reduce((a, e) => a + (e.t >= t0 ? xpOf(e) : 0), 0); }
  function dayStart(now) { const d = new Date(now); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  // study pace: lessons per week needed to finish the course six weeks before the first exam
  // (default: Paper 1 on 10 May 2027 from Pearson's final Summer 2027 timetable, so the target is 29 March 2027)
  function examTime() {
    const s = window.STORE.S.settings.examDate || SPEC.papers.P1.date;
    const [y, mo, d] = s.split('-').map(Number); return new Date(y, mo - 1, d).getTime();
  }
  function pace(m, now) {
    const ex = examTime();
    const target = ex - 42 * DAY;
    const left = LESSONS.filter(l => !m.lessonsDone.has(l.id) && !(l.zero && skipZero())).length;
    const weeks = Math.max(1, (target - now) / (7 * DAY));
    const perWeek = left ? Math.ceil(left / weeks) : 0;
    const d = new Date(now), mon = dayStart(now) - ((d.getDay() + 6) % 7) * DAY;
    const thisWeek = new Set(window.STORE.S.events.filter(e => e.y === 'lesson' && e.t >= mon).map(e => e.c)).size;
    return { left, perWeek, thisWeek, target, fromExam: !!window.STORE.S.settings.examDate, past: target < now };
  }
  function unlocked(m) { // Grade 8-9 tier: recommended once 15 statements are mastered, but never locked away
    return ITEMS.filter(x => m.st[x.id].status === 'mastered').length >= 15;
  }

  window.ENGINE = { TRACKS, unitsOf, lessonsOf, lessonShort, nextLessonFor, pace, examTime, UNITS, lessonNo, lessonTasks, zeroItem, xpOf, xpSince, dayStart, skipZero, DAY, ITEMS, BY_ID, LESSONS, LESSONS_OF, RETRIEVAL, model, build, status, memory, credit, priority, stats, itemsOf, pickItems, buildSession, practiceSet, missions, weekly, milestones, unlocked, topicOf, dayKey, repeatedMis, shuffle, cost, nextLesson };
})();
