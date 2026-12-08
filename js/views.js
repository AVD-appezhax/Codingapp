// Screens. Each view renders into <main>. Data from the event log is rebuilt on every render (fast: pure JS).
(function () {
  const { esc, $, $$, md, inline, editor, consoleBox, runInteractive, hbar, toast, ICONS, mascot } = window.UI;
  const lessonById = id => E.LESSONS.find(l => l.id === id);
  const lessonShort = id => { const l = lessonById(id); return l ? E.lessonShort(l) : id; }; // S3 starter 3, Py3 Python lesson 3, P1-3 Paper 1 lesson 3
  const num = (v, d = 0) => typeof v === 'number' && isFinite(v) ? v : d; // numbers from synced data, never markup
  const E = window.ENGINE, C = window.C, S = window.STORE.S, SPEC = window.SPEC, EXAM = window.EXAM, LAB = window.LAB;
  const TOPICS = SPEC.topics;
  const STATUS_LABEL = { mastered: 'Mastered', learning: 'Learning', struggling: 'Struggling', not: 'Not started' };
  const mobile = () => window.matchMedia('(max-width: 640px)').matches;
  const topicName = t => (TOPICS.find(x => String(x.id) === String(t)) || {}).name || 'Topic ' + t;
  const paperTags = p => p === 'P2' ? '<span class="tag p2">P2</span>' : '<span class="tag p1">P1</span>';
  const GEN_OWNER = {}; for (const id in C) C[id].items.forEach((it, i) => { if (it.k === 'gen' && !GEN_OWNER[it.g]) GEN_OWNER[it.g] = id; });
  const labsFor = id => LAB.filter(t => t.refs.includes(id));
  const fmtDue = (s, now) => !s.attempts ? '—' : s.due <= now ? 'due now' : 'in ' + Math.max(1, Math.round((s.due - now) / E.DAY)) + 'd';
  const main = () => $('#main');
  function set(html) { main().innerHTML = html; window.scrollTo(0, 0); }

  // ---------- what to do next ----------
  function nextTask(m) {
    const strug = E.ITEMS.filter(x => m.st[x.id].status === 'struggling');
    const due = E.ITEMS.filter(x => m.st[x.id].isDue);
    const nl = E.nextLessonFor(m, S.settings.focus || 'balanced');
    if (strug.length) return { title: `Rebuild ${strug[0].id} ${C[strug[0].id].t}`, why: `${strug.length} statement${strug.length > 1 ? 's are' : ' is'} below 50% or showing a repeated mistake. A session starts by re-teaching it.`, href: '#/go', cta: 'Continue' };
    if (due.length >= 3 || (due.length && !nl)) return { title: `Review ${due.length} due statement${due.length > 1 ? 's' : ''}`, why: 'Reviewing just before you would forget is the most efficient revision there is.', href: '#/go', cta: 'Continue' };
    if (nl) return { title: `${E.lessonNo(nl)}: ${nl.title}`, why: nl.zero ? nl.goal : `${nl.unit}. Covers ${nl.c.join(', ')}.${due.length ? ` Plus ${due.length} quick review${due.length > 1 ? 's' : ''}.` : ''}`, href: '#/go', cta: 'Continue', lesson: nl };
    return { title: 'Mixed exam practice', why: 'Every lesson is done. Mixed practice keeps everything fresh and shows up weak spots.', href: '#/go', cta: 'Continue' };
  }

  // ---------- Today ----------
  function today() {
    if (!S.settings.onboarded && !S.events.length) return onboarding(obStage);
    const m = E.model(), now = m.now, st = m.st, nx = nextTask(m);
    const counts = { mastered: 0, learning: 0, struggling: 0, not: 0 }; E.ITEMS.forEach(x => counts[st[x.id].status]++);
    const due = E.ITEMS.filter(x => st[x.id].isDue).length;
    const mis = E.missions(now), wk = E.weekly(now, m);
    const mins = num(S.settings.minutes) || 10, focus = ['P1', 'P2'].includes(S.settings.focus) ? S.settings.focus : 'balanced';
    const goal = num(S.settings.xpGoal) || 30, xpToday = E.xpSince(E.dayStart(now));
    const ex = Math.ceil((E.examTime() - now) / E.DAY);
    // this week Monday..Sunday: which days had any study (no streak, nothing is lost by a gap)
    const d = new Date(now), mon = E.dayStart(now) - ((d.getDay() + 6) % 7) * E.DAY;
    const week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((n, i) => { const t = mon + i * E.DAY + 3600e3; return `<span class="${m.days.has(E.dayKey(t)) ? 'on' : ''} ${E.dayKey(t) === E.dayKey(now) ? 'now' : ''}"><i></i>${n}</span>`; }).join('');
    const hour = d.getHours(), hi = hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!';
    const fresh = !m.attempts && !m.lessonsDone.size;
    set(`<div class="hello">${mascot(xpToday >= goal ? 'cheer' : 'happy', 92)}<div class="bubble"><span class="muted small">${fresh ? "Hi, I'm Pip. Let's start!" : hi}</span><b>${esc(nx.title)}</b><span class="small muted">${esc(nx.why)}</span></div></div>
      <a class="btn pri big" href="${nx.href}" id="cont">${fresh ? 'Start' : esc(nx.cta)}</a>
      <div class="card"><div class="spread"><b>Daily goal</b><span class="muted small">${Math.min(xpToday, goal)}/${goal} XP${xpToday >= goal ? ' ✓' : ''}</span></div><div class="bar xpbar" style="margin-top:8px"><i style="width:${Math.min(100, xpToday / goal * 100)}%"></i></div>
        <div class="week" aria-label="Days studied this week">${week}</div>
        <p class="small muted" style="margin:.6em 0 0">${ex != null && ex >= 0 ? `${ex} days to your first exam. ` : ''}No streaks here: a missed day costs nothing.</p></div>
      ${(() => { const pc = E.pace(m, now); if (!pc.left) return ''; const when = new Date(pc.target).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        return `<div class="card"><div class="spread"><b>Study pace</b><span class="small muted">${pc.thisWeek}/${pc.perWeek} lessons this week${pc.thisWeek >= pc.perWeek ? ' ✓' : ''}</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, pc.thisWeek / pc.perWeek * 100)}%"></i></div>
        <p class="small muted" style="margin:.6em 0 0">${pc.past ? `Your target date has passed: ${pc.left} lessons left. Do the ones for your weakest areas first, and use mixed practice.` : `${pc.left} lessons left. About <b>${pc.perWeek} a week</b> finishes the course by ${when}, leaving about 6 weeks for past papers and review before the exams.`} ${pc.fromExam ? '' : 'Based on Paper 1 on Monday 10 May 2027 (Pearson final timetable). Paper 2 is Wednesday 19 May 2027.'}</p></div>`; })()}
      <div class="grid g3">
        <a class="stat" href="#/tracker" style="text-decoration:none;color:inherit"><b>${Math.round(counts.mastered / E.ITEMS.length * 100)}%</b><span>mastered (${counts.mastered}/${E.ITEMS.length})</span></a>
        <a class="stat" href="#/tracker?f=due" style="text-decoration:none;color:inherit"><b>${due}</b><span>due for review</span></a>
        <a class="stat" href="#/tracker?f=struggling" style="text-decoration:none;color:inherit"><b>${counts.struggling}</b><span>struggling</span></a>
      </div>
      <details class="card"><summary>Session settings: ${mins} min · ${focus === 'balanced' ? 'both papers' : focus === 'P1' ? 'Paper 1' : 'Paper 2'}</summary>
        <p class="small muted" style="margin:.6em 0 .3em">Length</p><div class="seg" id="mins">${[5, 10, 20, 30].map(v => `<button data-v="${v}" class="${v === mins ? 'on' : ''}">${v} min</button>`).join('')}</div>
        <p class="small muted" style="margin:.8em 0 .3em">Focus</p><div class="seg" id="focus">${[['balanced', 'Both papers'], ['P1', 'Paper 1'], ['P2', 'Paper 2']].map(([v, t]) => `<button data-v="${v}" class="${v === focus ? 'on' : ''}">${t}</button>`).join('')}</div>
        <p class="small muted">A session builds itself from what is due, what is weak and the next lesson.</p></details>
      <div class="grid g2">
        <div class="card"><h3>Today's missions</h3>${mis.map(x => `<div class="mission ${x.have >= x.goal ? 'done' : ''}"><span class="ck">${x.have >= x.goal ? '✓' : ''}</span><span class="txt grow">${esc(x.text)}</span><span class="muted small">${x.have}/${x.goal}</span></div>`).join('')}<p class="small muted">New missions every day.</p></div>
        <div class="card"><h3>This week's challenge</h3><p>${esc(wk.text)}</p><div class="bar"><i style="width:${wk.have / wk.goal * 100}%"></i></div><p class="small muted">${wk.have}/${wk.goal} · resets ${wk.ends.toLocaleDateString('en-GB', { weekday: 'long' })}</p></div>
      </div>
      <h3 style="margin-top:18px">Quick games</h3><div class="games">
        <a class="btn" href="#/race/debug"><span class="e">🐞</span>Debugging race${m.races.debug != null ? `<span class="muted small">best ${esc(m.races.debug)}s</span>` : ''}</a>
        <a class="btn" href="#/blitz/binary"><span class="e">⚡</span>Binary blitz${m.races['blitz:binary'] != null ? `<span class="muted small">best ${esc(m.races['blitz:binary'])}</span>` : ''}</a>
        <a class="btn" href="#/blitz/cipher"><span class="e">🔐</span>Cipher blitz${m.races['blitz:cipher'] != null ? `<span class="muted small">best ${esc(m.races['blitz:cipher'])}</span>` : ''}</a>
        <a class="btn" href="#/blitz/logic"><span class="e">🔌</span>Logic blitz${m.races['blitz:logic'] != null ? `<span class="muted small">best ${esc(m.races['blitz:logic'])}</span>` : ''}</a>
        <a class="btn" href="#/surprise"><span class="e">🎲</span>Surprise question</a>
        <a class="btn" href="#/lab"><span class="e">🐍</span>Python lab</a></div>
      <p class="small muted">${esc(S.sync.status)} · XP: 10 for a correct answer (less with a hint), 15 for finishing a lesson.</p>`);
    $$('#mins button').forEach(b => b.onclick = () => { window.STORE.setSetting('minutes', +b.dataset.v); today(); $('details.card').open = true; });
    $$('#focus button').forEach(b => b.onclick = () => { window.STORE.setSetting('focus', b.dataset.v); today(); $('details.card').open = true; });
  }
  // first run: how much coding experience, and a daily goal
  let obStage = 1; // survives the re-render that a settings change triggers
  function onboarding(stage = 1) {
    obStage = stage;
    if (stage === 1) {
      set(`<div class="onboard">${mascot('happy', 120)}<h1>Hi! I'm Pip.</h1><p>I'll get you ready for Edexcel GCSE Computer Science (1CP2): Paper 1 theory and the Paper 2 onscreen Python exam.</p><h2>Have you written code before?</h2>
        <div class="choice" id="lvl"><button data-v="zero"><span>🌱 Never<small>Start from the very beginning: what a program is.</small></span></button><button data-v="some"><span>🌿 A little<small>Start at the beginning too. You can skip ahead any time.</small></span></button><button data-v="py"><span>🌳 Yes, I can write Python<small>Skip the 20 starter lessons and go straight to the course.</small></span></button></div></div>`);
      $$('#lvl button').forEach(b => b.onclick = () => { window.STORE.setSetting('level', b.dataset.v); window.STORE.setSetting('skipZero', b.dataset.v === 'py'); onboarding(2); });
    } else {
      const G = [[10, 'Casual', 'about 5 min a day'], [20, 'Regular', 'about 10 min a day'], [30, 'Serious', 'about 15 min a day'], [50, 'Intense', '25 min+ a day']];
      set(`<div class="onboard">${mascot('cheer', 110)}<h1>Pick a daily goal</h1><p class="muted">You can change it in Settings. Missing a day doesn't reset anything.</p>
        <div class="choice" id="goal">${G.map(([v, t, d]) => `<button data-v="${v}" class="${v === 30 ? 'on' : ''}"><span>${t} · ${v} XP<small>${d}</small></span></button>`).join('')}</div>
        <button class="pri big" id="ok">Continue</button></div>`);
      let v = 30; $$('#goal button').forEach(b => b.onclick = () => { v = +b.dataset.v; $$('#goal button').forEach(x => x.classList.toggle('on', x === b)); });
      $('#ok').onclick = () => { window.STORE.setSetting('xpGoal', v); window.STORE.setSetting('onboarded', true); today(); };
    }
  }
  function go() {
    const m = E.model(), mins = num(S.settings.minutes) || 10, focus = ['P1', 'P2'].includes(S.settings.focus) ? S.settings.focus : 'balanced';
    const s = E.buildSession(mins, focus, m, { mobile: mobile() });
    if (s.notes.length) toast(s.notes[0], 4000);
    window.PLAYER.start(s.q, { title: `${mins}-minute session`, minutes: mins, kind: 'session' });
  }

  // ---------- Learn: a winding path of lessons. Nothing is locked: tap any lesson. ----------
  const NODE_ICON = {
    code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  const STAGE_NAMES = ['Absolute beginner', 'Beginner', 'Basic application', 'Intermediate', 'Exam standard', 'Grade 8–9'];
  const OFF = [0, 52, 78, 52, 0, -52, -78, -52];
  // one track's units as a winding path of lesson nodes (Learn and Paper 1 use the same one)
  function renderPath(units, m, nl, extra = () => '') {
    const skip = E.skipZero();
    return units.map((u, ui) => {
      const done = u.lessons.filter(l => m.lessonsDone.has(l.id)).length;
      if (u.zero && skip) return `<section class="unit u0"><div class="ubanner"><div><small>Unit ${ui + 1} · ${STAGE_NAMES[u.stage]}</small><b>${esc(u.unit)}</b></div><button id="unskip">Turn back on</button></div><p class="small muted">Skipped because you said you can already write Python. ${done}/${u.lessons.length} done.</p></section>`;
      return `<section class="unit u${ui % 6}"><div class="ubanner"><div><small>Unit ${ui + 1} · ${STAGE_NAMES[u.stage]}</small><b>${esc(u.unit)}</b></div>${u.zero && !done ? '<button id="skipz">I know Python: skip</button>' : `<span class="cnt">${done}/${u.lessons.length}</span>`}</div>
        <div class="path">${u.lessons.map((l, i) => {
          const isDone = m.lessonsDone.has(l.id), cur = nl && nl.id === l.id;
          const icon = isDone ? NODE_ICON.check : cur ? NODE_ICON.star : l.zero || l.paper === 'P2' ? NODE_ICON.code : NODE_ICON.book;
          const full = Object.assign({}, l, { track: u.track });
          return `<a class="node ${isDone ? 'done' : cur ? 'cur' : ''}" href="#/lesson/${l.id}" style="--x:${OFF[i % OFF.length]}px" aria-label="${esc(E.lessonNo(full) + ': ' + l.title + (isDone ? ', done' : cur ? ', next' : ''))}">${cur ? '<span class="startb">Start</span>' : ''}<span class="disc">${icon}</span><span class="lbl">${esc(l.title)}</span></a>`;
        }).join('')}</div>${extra(u, m)}</section>`;
    }).join('');
  }
  function scrollToCurrent() { const cur = $('.node.cur'); if (cur && cur.getBoundingClientRect().top > window.innerHeight * 0.7) cur.scrollIntoView({ block: 'center' }); }
  function learn() {
    const m = E.model(), nl = E.nextLesson(m, 'P2'), n = E.lessonsOf('P2').length;
    set(`<h1>Learn Python</h1><p class="muted">The Python course for Paper 2: ${n} lessons, starting from zero. Nothing is locked: tap any lesson to open it.</p>
      <div class="list"><a class="item" href="#/p1"><span class="grow"><b>Looking for Paper 1 theory?</b><br><span class="small muted">Binary, networks, the CPU, ethics and the other Paper 1 topics have their own lessons on the Paper 1 tab.</span></span>›</a></div>
      ${renderPath(E.unitsOf('P2'), m, nl)}`);
    if ($('#skipz')) $('#skipz').onclick = () => { window.STORE.setSetting('skipZero', true); toast('Starter lessons skipped. Turn them back on here or in Settings.'); learn(); };
    if ($('#unskip')) $('#unskip').onclick = () => { window.STORE.setSetting('skipZero', false); learn(); };
    scrollToCurrent();
  }
  // Python lessons that also teach a Paper 1 statement, listed under the matching Paper 1 topic
  function bothLinks(u, m) {
    if (!u.topic) return '';
    const ls = E.lessonsOf('P2').filter(l => l.paper === 'both' && l.c.some(c => E.topicOf(c) === u.topic && E.BY_ID[c].paper === 'P1'));
    if (!ls.length) return '';
    return `<details class="also card"><summary>Also on Paper 1: ${ls.length} topic ${u.topic} lessons taught through Python</summary><div class="list">${ls.map(l => { const cs = l.c.filter(c => E.topicOf(c) === u.topic); return `<a class="item" href="#/lesson/${l.id}"><span class="dot ${m.lessonsDone.has(l.id) ? 'mastered' : ''}"></span><span class="grow"><b>${esc(l.title)}</b><br><span class="small muted">${E.lessonNo(l)} · ${cs.join(', ')}</span></span></a>`; }).join('')}</div></details>`;
  }
  function lesson(id) {
    const l = lessonById(id); if (!l) return notFound();
    const m = E.model(), done = m.lessonsDone.has(id);
    const kinds = l.zero ? l.steps.reduce((a, st) => (a[st.t] = (a[st.t] || 0) + 1, a), {}) : null;
    const KN = { read: 'explanations', run: 'examples to run', predict: 'predict the output', mcq: 'quick questions', fill: 'fill the gaps', code: 'write a program' };
    const back = l.track === 'P1' ? '<a href="#/p1">← Paper 1</a>' : '<a href="#/learn">← Learn Python</a>';
    set(`<p>${back}</p><div class="hero">${mascot(done ? 'cheer' : 'happy', 96)}<div class="bubble"><div class="muted small">${esc(l.unit)} · ${E.lessonNo(l)}</div><h1>${esc(l.title)}</h1>${l.zero ? `<p>${esc(l.goal)}</p><p class="small muted">${Object.entries(kinds).map(([k, n]) => `${n} ${KN[k] || k}`).join(' · ')}</p>` : ''}${done ? '<p class="tag ok">Done</p>' : ''}</div></div>
      <h3>${l.zero ? 'Counts towards these specification statements' : 'Specification statements in this lesson'}</h3>
      <div class="list">${l.c.map(c => `<a class="item" href="#/concept/${c}"><span class="dot ${m.st[c].status}"></span><span class="grow"><b>${c}</b> ${esc(C[c].t)}<br><span class="small muted">${esc(E.BY_ID[c].text)}</span></span></a>`).join('')}</div>
      <div class="sticky-actions"><button class="pri big" id="start">${done ? 'Do it again' : 'Start'}</button></div>`);
    $('#start').onclick = () => startLesson(l);
  }
  function startLesson(l) {
    const m = E.model(), q = E.lessonTasks(l, m, { per: 3, maxLvl: 3, reteach: true });
    if (!l.zero) { // interleave two questions from earlier lessons
      const earlier = E.ITEMS.filter(x => m.st[x.id].attempts && !l.c.includes(x.id)); E.shuffle(earlier);
      earlier.slice(0, 2).forEach(x => { const it = E.pickItems(x.id, 1, { noCode: true }, m)[0]; if (it) q.push({ type: 'item', it, src: 'mixed' }); });
    }
    q.push({ type: 'lessonEnd', lesson: l });
    window.PLAYER.start(q, { title: E.lessonNo(l), kind: 'lesson' });
  }

  // ---------- concept page ----------
  function concept(id) {
    const it = E.BY_ID[id]; if (!it) return notFound();
    const m = E.model(), s = m.st[id], d = C[id], pr = E.priority(id, s, m.now), stats = E.stats().per[id];
    const items = E.itemsOf(id), labs = labsFor(id);
    const kinds = {}; items.forEach(x => kinds[x.k] = (kinds[x.k] || 0) + 1);
    const KN = { mcq: 'multiple choice', ans: 'short answer', write: 'written (self-marked)', predict: 'predict Python output', bug: 'find the bug', code: 'write code', gen: 'generated drills' };
    const ev = stats ? ['P1', 'P2'].flatMap(p => stats[p].ev) : [];
    const errs = EXAM.errors.filter(e => e[2] === id);
    set(`<p><a href="#/tracker">← Specification tracker</a></p><div class="row">${paperTags(it.paper)}<span class="tag">${it.kind === 'T' ? 'Theory' : it.kind === 'P' ? 'Practical' : 'Theory + practical'}</span><span class="tag ${s.status === 'mastered' ? 'ok' : s.status === 'struggling' ? 'bad' : ''}">${STATUS_LABEL[s.status]}</span></div>
      <h1>${id} ${esc(d.t)}</h1><p class="muted"><b>Specification wording:</b> ${esc(it.text)}</p>
      <div class="grid g3"><div class="stat"><b>${s.mem}%</b><span>memory now</span></div><div class="stat"><b>${s.attempts}</b><span>attempts</span></div><div class="stat"><b>${fmtDue(s, m.now)}</b><span>next review</span></div></div>
      <div class="row" style="margin:12px 0"><button class="pri" id="prac">Practise this (5)</button><button id="all">All ${items.length} questions</button>${labs.length ? `<a class="btn" href="#/lab">${labs.length} lab task${labs.length > 1 ? 's' : ''}</a>` : ''}</div>
      <p class="small muted">Taught in: ${(E.LESSONS_OF[id] || []).map(l => `<a href="#/lesson/${l}">${E.lessonNo(lessonById(l))}</a>`).join(', ')}. Exercises: ${Object.entries(kinds).map(([k, n]) => `${n} ${KN[k] || k}`).join(', ')}${labs.length ? `, ${labs.length} lab` : ''}.</p>
      <div class="card">${md(d.learn)}</div>${d.tip ? `<div class="fb info"><b class="t">Exam tip</b>${inline(d.tip)}</div>` : ''}
      ${errs.length ? `<div class="card"><h3>Mistakes examiners reported</h3><ul>${errs.map(e => `<li>${esc(e[3])} <span class="muted small">(${esc(series(e[0]))} Q${esc(e[1])})</span></li>`).join('')}</ul></div>` : ''}
      <div class="card"><h3>Seen in past papers</h3>${ev.length ? `<p class="small muted">Observed in ${pr.seriesCount} of ${pr.nSeries} analysed papers. Mapping of questions to statements is a judgement made while reading each paper.</p><div style="overflow:auto"><table><thead><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Style</th><th>Source</th></tr></thead><tbody>${ev.map(e => `<tr><td>${esc(series(e.paper.id))}</td><td>${esc(e.q)}</td><td>${e.marks == null ? '?' : e.marks}${e.shared > 1 ? ` <span class="muted small">(shared by ${e.shared})</span>` : ''}</td><td>${esc(e.style)}</td><td>${links(e.paper)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Not mapped to any question in the analysed papers. It is still on the specification and can be examined.</p>'}
        <p class="small">Priority score <b>${pr.score}</b>/100 · <a href="#/freq">how this is calculated</a></p></div>`);
    $('#prac').onclick = () => window.PLAYER.start(E.practiceSet([id], 5, m, { src: 'practice', noCode: mobile() }).map(t => Object.assign(t, { src: 'practice' })), { title: id + ' practice', kind: 'practice' });
    $('#all').onclick = () => window.PLAYER.start(items.map(it => ({ type: 'item', it, src: 'practice' })), { title: id + ' all questions', kind: 'practice' });
  }
  function series(pid) { const p = EXAM.papers.find(x => x.id === pid); return p ? `${p.paper} ${p.series}` : pid; }
  function links(p) { return ['qp', 'ms', 'er'].filter(k => p[k]).map(k => `<a href="${EXAM.base + p[k]}" target="_blank" rel="noopener">${{ qp: 'QP', ms: 'MS', er: 'Report' }[k]}</a>`).join(' · '); }

  // ---------- Paper 1 ----------
  // Paper 1 is a written paper on topics 1-5. It can show Python, flowcharts or pseudocode to read, trace or correct,
  // but nothing is run on a computer, so code-writing tasks stay in Paper 2.
  const P1_KINDS = ['mcq', 'ans', 'gen', 'predict', 'bug', 'write'];
  const P1_IDS = () => E.ITEMS.filter(x => x.paper === 'P1').map(x => x.id);
  function paper1() {
    const m = E.model(), P = SPEC.papers.P1;
    const writes = []; P1_IDS().forEach(id => E.itemsOf(id).forEach(it => { if (it.k === 'write' && it.marks >= 6) writes.push(it); }));
    const p1errs = EXAM.errors.filter(e => e[0].startsWith('P1'));
    set(`<h1>Paper 1: Principles of Computer Science</h1>
      <div class="card tint"><p><b>${esc(P.time)} · ${P.marks} marks · ${esc(P.weight)} of the qualification.</b> ${esc(P.format || '')}</p><p class="small muted">From the specification. Topics 1 to 5, one question per topic, in a different order each year.</p></div>
      <h2>Learn Paper 1</h2><p class="muted small">${E.lessonsOf('P1').length} theory lessons, topic by topic. Nothing is locked: tap any lesson to open it.</p>
      <div id="p1path">${renderPath(E.unitsOf('P1'), m, E.nextLesson(m, 'P1'), bothLinks)}</div>
      <h2 style="margin-top:20px">Practise Paper 1</h2>
      <div class="grid g2">
        <button class="pri big" id="mix">Mixed Paper 1 questions (12)</button>
        <button class="big" id="ext">6-mark extended answers (${writes.length})</button>
        <button class="big" id="calc">Calculation drills</button>
        <button class="big" id="trace">Trace tables and algorithms</button></div>
      <h2 style="margin-top:20px">Topics</h2><div class="list">${TOPICS.filter(t => t.id !== '6').map(t => { const ids = E.ITEMS.filter(x => E.topicOf(x.id) === String(t.id)); const ms = ids.filter(x => m.st[x.id].status === 'mastered').length; return `<a class="item" href="#/topic/${t.id}"><span class="grow"><b>${t.id}. ${esc(t.name)}</b><div class="bar" style="margin-top:6px"><i style="width:${ms / ids.length * 100}%"></i></div></span><span class="muted small">${ms}/${ids.length}</span></a>`; }).join('')}</div>
      <details class="card"><summary>Command words (what the question wants)</summary><table><tbody>${window.REF.commandWords.map(c => `<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table><p class="small muted">From Appendix 1 of the 1CP2 specification (command word taxonomy).</p></details>
      <details class="card"><summary>Flowchart symbols (Appendix 2)</summary><table><tbody>${window.REF.flowchart.map(c => `<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table></details>
      <details class="card"><summary>Every Paper 1 mistake in the examiner reports (${p1errs.length})</summary>${errList(p1errs)}</details>`);
    const all = P1_IDS();
    scrollToCurrent();
    $('#mix').onclick = () => window.PLAYER.start(E.practiceSet(all, 12, m, { noCode: true, kinds: P1_KINDS, src: 'mixed' }), { title: 'Mixed Paper 1', kind: 'practice' });
    $('#ext').onclick = () => window.PLAYER.start(E.shuffle(writes).slice(0, 3).map(it => ({ type: 'item', it, src: 'exam' })), { title: 'Extended answers', kind: 'practice' });
    $('#calc').onclick = () => { const gs = []; for (const id in C) E.itemsOf(id).forEach(it => { if (it.k === 'gen' && !/trace/.test(it.g)) gs.push(it); }); window.PLAYER.start(E.shuffle(gs).slice(0, 10).map(it => ({ type: 'item', it, src: 'practice' })), { title: 'Calculation drills', kind: 'practice' }); };
    $('#trace').onclick = () => { const ts = []; for (const id in C) E.itemsOf(id).forEach(it => { if ((it.k === 'predict' && E.topicOf(it.c) === '1') || (it.k === 'gen' && /trace|binarySteps|bubblePass/.test(it.g))) ts.push(it); }); window.PLAYER.start(E.shuffle(ts).slice(0, 8).map(it => ({ type: 'item', it, src: 'practice' })), { title: 'Tracing', kind: 'practice' }); };
  }
  function errList(errs) {
    const by = {}; errs.forEach(e => (by[E.topicOf(e[2])] = by[E.topicOf(e[2])] || []).push(e));
    return Object.keys(by).sort().map(t => `<h3>${t}. ${esc(topicName(t))}</h3><ul>${by[t].map(e => `<li><a href="#/concept/${e[2]}">${e[2]}</a>: ${esc(e[3])} <span class="muted small">(${esc(series(e[0]))} Q${esc(e[1])})</span></li>`).join('')}</ul>`).join('');
  }
  function topic(t) {
    const tp = TOPICS.find(x => String(x.id) === String(t)); if (!tp) return notFound();
    const m = E.model(), ids = E.ITEMS.filter(x => E.topicOf(x.id) === String(t));
    set(`<p><a href="#/p1">← Paper 1</a></p><h1>${t}. ${esc(tp.name)}</h1><button class="pri big" id="pt">Practise this topic (10 questions)</button>
      <div class="list" style="margin-top:12px">${ids.map(x => { const s = m.st[x.id]; return `<a class="item" href="#/concept/${x.id}"><span class="dot ${s.status}"></span><span class="grow"><b>${x.id}</b> ${esc(C[x.id].t)}<br><span class="small muted">${STATUS_LABEL[s.status]} · memory ${s.mem}% · review ${fmtDue(s, m.now)}</span></span>${paperTags(x.paper)}</a>`; }).join('')}</div>`);
    $('#pt').onclick = () => window.PLAYER.start(E.practiceSet(ids.map(x => x.id), 10, m, { noCode: mobile(), src: 'practice' }), { title: tp.name, kind: 'practice' });
  }

  // ---------- Paper 2 ----------
  function paper2() {
    const P = SPEC.papers.P2, m = E.model();
    const p2errs = EXAM.errors.filter(e => e[0].startsWith('P2'));
    set(`<h1>Paper 2: Application of Computational Thinking</h1>
      <div class="card tint"><p><b>${esc(P.time)} · ${P.marks} marks · ${esc(P.weight)} of the qualification.</b> ${esc(P.format || '')}</p><p class="small muted">From the specification and the 2022-2025 papers. Python 3 only. Each question has a 'suggested time' and a code file you amend and save. You can look things up in the PLS during the exam, so learn your way around it.</p></div>
      <div class="grid g2"><a class="btn pri big" href="#/lab">🐍 Python lab (${LAB.length} tasks)</a><button class="big" id="mix2">Mixed Paper 2 questions (10)</button><a class="btn big" href="#/pseudo">PLS quick reference</a><a class="btn big" href="#/scratch">Free Python editor</a><a class="btn big" href="#/race/debug">🐞 Debugging race</a><a class="btn big" href="#/topic/6">Topic 6 statements</a></div>
      <div class="card"><h3>How Paper 2 is laid out (2022-2025)</h3><ol class="small"><li>Q1-Q2 (7-10 marks each): fix syntax, runtime and logic errors; name parts of a program; complete given lines.</li><li>Q3-Q4 (10-15 marks): complete or amend code from comments, choose the correct lines, or rearrange mixed-up lines (Parsons problem).</li><li>Q5 (15 marks): a longer program, e.g. writing a CSV file, subprograms with local and global variables, or turtle graphics.</li><li>Q6 (15 marks): write a whole program from scratch, e.g. a search, a log-in, or validating a 2D array of records.</li></ol><p class="small muted">Examiners every year: many students did not attempt Q5 and Q6, but partial marks are available, so always try them. Run your code with the test data given.</p></div>
      <div class="card"><h3>Coding questions by topic</h3><div class="list">${TOPICS.filter(t => t.id === '6' || t.id === '1').map(t => { const n = E.ITEMS.filter(x => E.topicOf(x.id) === String(t.id)).reduce((a, x) => a + E.itemsOf(x.id).filter(it => it.k === 'code').length, 0); return `<a class="item" href="#/code/${t.id}"><span class="grow"><b>${t.id}. ${esc(t.name)}</b></span><span class="muted small">${n} tasks</span></a>`; }).join('')}</div></div>
      <details class="card"><summary>Every Paper 2 mistake in the examiner reports (${p2errs.length})</summary>${errList(p2errs)}</details>`);
    $('#mix2').onclick = () => window.PLAYER.start(E.practiceSet(E.ITEMS.filter(x => x.paper === 'P2').map(x => x.id), 10, m, { noCode: mobile(), src: 'mixed' }), { title: 'Mixed Paper 2', kind: 'practice' });
  }
  function codeTopic(t) {
    const m = E.model(), its = []; E.ITEMS.filter(x => E.topicOf(x.id) === String(t)).forEach(x => E.itemsOf(x.id).forEach(it => { if (it.k === 'code') its.push(it); }));
    set(`<p><a href="#/p2">← Paper 2</a></p><h1>Coding: ${esc(topicName(t))}</h1><div class="list">${its.map((it, i) => { const done = m.itemSeen[it.key]; return `<a class="item" href="#/codeitem/${encodeURIComponent(it.key)}"><span class="dot ${done ? (done.cr >= 0.8 ? 'mastered' : 'learning') : ''}"></span><span class="grow">${inline(it.q.slice(0, 110))}${it.q.length > 110 ? '…' : ''}<br><span class="small muted">${it.c} · level ${it.lvl}${it.lvl >= 4 ? ' · ⌨ easier on PC' : ''}</span></span></a>`; }).join('')}</div>`);
  }
  function codeItem(key) {
    const [id, i] = decodeURIComponent(key).split('#'); const it = E.itemsOf(id)[+i]; if (!it) return notFound();
    window.PLAYER.start([{ type: 'item', it, src: 'practice' }], { title: 'Coding task', kind: 'practice' });
  }
  function lab() {
    const m = E.model(), groups = [['debug', 'Fix the errors', 'Find and fix syntax, runtime and logic errors. Paper 2 has had a fix-the-errors question every year (2022-2025).'], ['rearrange', 'Rearrange the lines', 'Parsons problems: the lines are given in the wrong order with the right indentation. Seen in the 2022 and 2025 Paper 2.'], ['choose', 'Choose the lines', 'Remove the # from the one correct line in each group. Seen in 2023 and 2024 Paper 2.'], ['modify', 'Amend the code', 'Change an existing program to meet new requirements.'], ['data', 'Data and CSV files', 'Lists, 2D lists, reading and writing comma separated text files.'], ['turtle', 'Turtle graphics', 'Drawing with the turtle library from the PLS. Turtle questions appeared in the 2022 and 2025 Paper 2.'], ['challenge', 'Grade 8–9 challenges', 'Harder algorithms. Recommended after 15 mastered statements, but open now.'], ['project', 'Write a program from scratch (Q5-Q6 style)', 'Longer problems like the 15-mark questions at the end of Paper 2.']];
    set(`<p><a href="#/p2">← Paper 2</a></p><h1>Python lab</h1><p class="muted">Every task runs real Python in your browser and is checked against tests. ⌨ marks tasks that are noticeably easier with a PC keyboard.</p>
      ${!E.unlocked(m) ? '<div class="fb info small">Challenge tier unlock: master 15 statements to have it recommended. You can still open any task now.</div>' : '<div class="fb ok small">Challenge tier unlocked.</div>'}
      ${groups.map(([type, name, desc]) => { const ts = LAB.filter(t => t.type === type); return ts.length ? `<div class="card"><h2>${name}</h2><p class="small muted">${desc}</p><div class="list">${ts.map(t => `<a class="item" href="#/labtask/${t.id}"><span class="dot ${m.labDone[t.id] >= 0.8 ? 'mastered' : m.labDone[t.id] != null ? 'learning' : ''}"></span><span class="grow"><b>${esc(t.title)}</b> <span class="small muted">level ${t.lvl}${t.desk ? ' · ⌨' : ''}</span><br><span class="small muted">${t.refs.join(', ')}</span></span></a>`).join('')}</div></div>` : ''; }).join('')}`);
  }
  function labTask(id) { const t = LAB.find(x => x.id === id); if (!t) return notFound(); window.PLAYER.start([{ type: 'lab', task: t, src: 'practice' }], { title: 'Python lab', kind: 'practice' }); }

  // ---------- editors ----------
  function scratch() {
    const code = localStorage.getItem('scratch:py') || "# Free Python editor. input() works: the program pauses and asks.\nname = input('What is your name? ')\nprint('Hello, ' + name)\n";
    set(`<p><a href="#/p2">← Paper 2</a></p><h1>Python editor</h1><div id="ed"></div><div class="edbar"><button class="pri" id="run">▶ Run</button><button id="clr" class="ghost">Clear output</button><span class="small muted" id="pystat"></span></div><div id="con"></div><p class="small muted">Ctrl+Enter runs. Files your program writes are shown below the output. Code is saved on this device as you type.</p>`);
    const ed = editor($('#ed'), { value: code, onChange: v => localStorage.setItem('scratch:py', v), onRun: () => $('#run').click() });
    const con = consoleBox($('#con'));
    $('#run').onclick = async () => { $('#run').disabled = true; await runInteractive(con, ed.get()); $('#run').disabled = false; };
    $('#clr').onclick = () => con.clear();
    window.RUNNER.start();
  }
  // PLS quick reference (route kept as #/pseudo). Condensed from Pearson's Programming Language Subset, version 6 (summer 2026).
  function pseudo() {
    set(`<p><a href="#/p2">← Paper 2</a></p><h1>PLS quick reference</h1><p class="muted">The Programming Language Subset (PLS) is the Python you are given in Paper 2. Every Paper 2 problem can be solved with it. This is a condensed version of ${esc(window.REF.pls.source)}.</p>
      ${window.REF.pls.sections.map(([h, rows]) => `<details class="card"><summary>${esc(h)}</summary><table><tbody>${rows.map(r => `<tr><td><code>${esc(r[0])}</code></td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></details>`).join('')}
      <div class="card"><h3>Flowchart symbols (specification Appendix 2)</h3><table><tbody>${window.REF.flowchart.map(c => `<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table></div>
      <p class="small muted">A new PLS is published for each exam year. Check the June 2027 version when Pearson releases it.</p>`);
  }
  function openScratch(code) { localStorage.setItem('scratch:py', code); if (window.PLAYER.current()) window.PLAYER.exit(); window.APP.go('#/scratch'); }

  // ---------- Tracker ----------
  function tracker(q) {
    const m = E.model(), now = m.now, f = (q && q.get('f')) || 'all';
    const rows = E.ITEMS.map(x => ({ x, s: m.st[x.id] }));
    const n = st => rows.filter(r => r.s.status === st).length;
    const taught = rows.filter(r => r.s.studied).length, assessed = rows.filter(r => r.s.attempts).length, mastered = n('mastered');
    const FILTERS = [['all', 'All'], ['mastered', 'Mastered'], ['learning', 'Learning'], ['struggling', 'Struggling'], ['not', 'Not covered'], ['due', 'Due'], ['P1', 'Paper 1'], ['P2', 'Paper 2']];
    const shown = rows.filter(r => f === 'all' || r.s.status === f || (f === 'due' && r.s.isDue) || ((f === 'P1' || f === 'P2') && r.x.paper === f));
    const pct = v => Math.round(v / E.ITEMS.length * 100);
    set(`<h1>Specification tracker</h1><p class="muted small">All ${E.ITEMS.length} statements of the 1CP2 specification (Issue 1). Mastered = 3+ correct answers without help, on 2+ different days, at least one in review or mixed practice, confidence 80%+, and the last attempt correct.</p>
      <div class="grid g3"><div class="stat"><b>${pct(mastered)}%</b><span>mastered (${mastered}/${E.ITEMS.length})</span></div><div class="stat"><b>${pct(assessed)}%</b><span>assessed at least once (${assessed})</span></div><div class="stat"><b>${pct(taught)}%</b><span>taught (${taught})</span></div></div>
      <div class="card tint small"><div class="spread"><span><span class="dot mastered" style="display:inline-block"></span> Mastered ${mastered}</span><span><span class="dot learning" style="display:inline-block"></span> Learning ${n('learning')}</span><span><span class="dot struggling" style="display:inline-block"></span> Struggling ${n('struggling')}</span><span><span class="dot" style="display:inline-block"></span> Not covered ${n('not')}</span></div></div>
      <div class="chips" role="group" aria-label="Filter">${FILTERS.map(([k, t]) => `<a class="btn chip ${k === f ? 'on' : ''}" href="#/tracker?f=${k}">${t}</a>`).join('')}</div>
      <input type="search" id="q" placeholder="Search statements" aria-label="Search statements">
      <div class="list" id="rows">${shown.map(({ x, s }) => {
        const nEx = E.itemsOf(x.id).length + labsFor(x.id).length;
        const need = s.status === 'struggling' ? 'Rebuild now' : s.status === 'not' ? 'Not started' : s.isDue ? 'Review due' : s.status === 'mastered' ? 'Review ' + fmtDue(s, now) : 'Keep practising';
        return `<a class="item" href="#/concept/${x.id}" data-s="${esc((x.id + ' ' + x.text + ' ' + C[x.id].t).toLowerCase())}"><span class="dot ${s.status}"></span><span class="grow"><b>${x.id}</b> ${esc(C[x.id].t)}<br><span class="small muted">${esc(x.text)}</span><br><span class="small">${STATUS_LABEL[s.status]} · memory ${s.mem}% · ${need} · lessons ${(E.LESSONS_OF[x.id] || []).map(lessonShort).join(', ')} · ${nEx} exercises · ${x.kind === 'T' ? 'theory' : x.kind === 'P' ? 'practical' : 'theory+practical'}</span></span>${paperTags(x.paper)}</a>`;
      }).join('') || '<p class="muted">Nothing here.</p>'}</div>`);
    $('#q').oninput = () => { const v = $('#q').value.toLowerCase(); $$('#rows a.item').forEach(a => a.classList.toggle('hide', !!v && !a.dataset.s.includes(v))); };
  }

  // ---------- Exam frequency ----------
  function freq(q) {
    const paper = (q && q.get('p')) || 'P1';
    const ST = E.stats(), m = E.model(), papers = ST.papers[paper];
    const topics = TOPICS.map(t => ({ t, v: ST.topicMarks[paper][String(t.id)] || 0 }));
    const tot = topics.reduce((a, x) => a + x.v, 0) || 1;
    const per = E.ITEMS.map(x => ({ x, o: ST.per[x.id] ? ST.per[x.id][paper] : null })).filter(r => r.o && r.o.parts).sort((a, b) => b.o.series.size - a.o.series.size || b.o.marks - a.o.marks);
    const styles = Object.entries(ST.styleMarks[paper]).sort((a, b) => b[1] - a[1]);
    const STYLE = { mcq: 'Multiple choice', short: 'Short answer', explain: 'Explain/describe', calc: 'Calculation', table: 'Complete a table', trace: 'Trace table', algo: 'Write an algorithm/flowchart', logic: 'Logic', ext: 'Extended (6 marks)', code: 'Write code', fix: 'Fix code', arrange: 'Rearrange/choose lines', read: 'Read/understand code', test: 'Testing' };
    const prio = E.ITEMS.filter(x => x.paper === paper).map(x => ({ x, p: E.priority(x.id, m.st[x.id], m.now) })).sort((a, b) => b.p.score - a.p.score);
    const P = SPEC.papers[paper];
    set(`<h1>Exam frequency</h1><div class="seg" style="max-width:360px">${['P1', 'P2'].map(p => `<a class="btn ${p === paper ? 'pri' : ''}" style="flex:1;border-radius:0" href="#/freq?p=${p}">${p === 'P1' ? 'Paper 1' : 'Paper 2'}</a>`).join('')}</div>
      <div class="card"><h2>1. What the specification says</h2><p>${esc(P.name)}: ${esc(P.time)}, ${P.marks} marks, ${esc(P.weight)}.</p>${P.ao ? `<p class="small">${esc(P.ao)}</p>` : ''}<p class="small muted">This is fixed by Pearson and is the only part that is guaranteed. Every statement can be examined, whether or not it has appeared before.</p></div>
      <div class="card"><h2>2. What past papers show (observed)</h2>
        <p class="small">Analysed ${papers.length} ${paper} papers from official Pearson documents: ${papers.map(p => `<span class="tag">${esc(p.series)}</span>`).join(' ')}. ${ST.marked[paper]} have marks per question. ${esc(EXAM.method)}</p>
        <h3>Share of marks by topic</h3>${hbar(topics.filter(x => x.v > 0).map(x => ({ label: x.t.id + '. ' + x.t.name, value: x.v, display: Math.round(x.v / tot * 100) + '% (' + Math.round(x.v) + ' marks)' })), { title: 'Share of marks by topic', labelWidth: 230 })}
        <h3>Marks by question style</h3>${hbar(styles.map(([k, v]) => ({ label: STYLE[k] || k, value: v, display: v + ' marks', color: 'var(--p2)' })), { title: 'Marks by question style', labelWidth: 230 })}
        <h3>Statements by how many papers they appeared in</h3><p class="small muted">Tap a row for the evidence: every question part, its marks and links to the official paper, mark scheme and examiner report.</p>
        ${per.slice(0, 60).map(({ x, o }) => `<details><summary><span class="mono">${x.id}</span> ${esc(C[x.id].t)} · <span class="muted small">${o.series.size}/${papers.length} papers · ${o.parts} parts · ${Math.round(o.marks)} marks</span></summary><div style="overflow:auto"><table><thead><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Style</th><th>Source</th></tr></thead><tbody>${o.ev.map(e => `<tr><td>${esc(e.paper.series)}</td><td>${esc(e.q)}</td><td>${e.marks == null ? '?' : e.marks}${e.shared > 1 ? ` <span class="muted small">÷${e.shared}</span>` : ''}</td><td>${esc(STYLE[e.style] || e.style)}</td><td>${links(e.paper)}</td></tr>`).join('')}</tbody></table></div></details>`).join('')}
        <p class="small muted">${E.ITEMS.filter(x => x.paper === paper && !(ST.per[x.id] && ST.per[x.id][paper].parts)).length} statements relevant to this paper did not appear in the analysed ${paper} papers. That says nothing about 2027.</p></div>
      <div class="card"><h2>3. What this app recommends (priority)</h2>
        <p class="small">Priority = 30% how often it appeared (papers) + 25% marks it carried + 15% base weight (the same for every statement, since any statement can be set) + 30% your weakness (100% − memory; not started counts as 80%). It only changes the ORDER of reviews and practice. Nothing is ever removed.</p>
        <div style="overflow:auto"><table><thead><tr><th>#</th><th>Statement</th><th>Score</th><th>Freq</th><th>Marks</th><th>Weak</th></tr></thead><tbody>${prio.slice(0, 20).map((r, i) => `<tr><td>${i + 1}</td><td><a href="#/concept/${r.x.id}">${r.x.id}</a> ${esc(C[r.x.id].t)}</td><td><b>${r.p.score}</b></td><td>${r.p.seriesCount}/${r.p.nSeries}</td><td>${Math.round(r.p.marks)}</td><td>${Math.round(r.p.weak * 100)}%</td></tr>`).join('')}</tbody></table></div></div>
      <div class="card"><h2>Limitations</h2><ul>${EXAM.limitations.map(l => `<li>${esc(l)}</li>`).join('')}<li>Questions were mapped to statements by reading each paper; some parts touch several statements and their marks are split equally.</li><li>Past frequency is not a prediction. Pearson can examine any statement in any series.</li></ul></div>`);
  }

  // ---------- Progress ----------
  function progress() {
    const m = E.model(), now = m.now;
    const days = []; for (let i = 27; i >= 0; i--) days.push(E.dayKey(now - i * E.DAY));
    const tops = TOPICS.map(t => { const ids = E.ITEMS.filter(x => E.topicOf(x.id) === String(t.id)); return { label: t.id + '. ' + t.name, value: ids.reduce((a, x) => a + m.st[x.id].mem, 0) / ids.length }; });
    const ms = E.milestones(m);
    const sess = m.sessions.slice(-8).reverse();
    set(`<h1>Progress</h1>
      <div class="grid g3"><div class="stat"><b>${m.attempts}</b><span>questions answered</span></div><div class="stat"><b>${m.attempts ? Math.round(m.correct / m.attempts * 100) : 0}%</b><span>full-credit answers</span></div><div class="stat"><b>${m.lessonsDone.size}/${E.LESSONS.length}</b><span>lessons done (Python ${E.lessonsOf('P2').filter(l => m.lessonsDone.has(l.id)).length}/${E.lessonsOf('P2').length} · Paper 1 ${E.lessonsOf('P1').filter(l => m.lessonsDone.has(l.id)).length}/${E.lessonsOf('P1').length})</span></div></div>
      <div class="card"><h3>Study days, last 4 weeks</h3><div style="display:grid;grid-template-columns:repeat(14,1fr);gap:4px">${days.map(d => `<div title="${d}" style="aspect-ratio:1;border-radius:4px;background:${m.days.has(d) ? 'var(--pri)' : 'var(--bg3)'}"></div>`).join('')}</div><p class="small muted">No streaks: a missed day costs nothing except what you'd have learned.</p></div>
      <div class="card"><h3>Memory by topic</h3>${hbar(tops.map(t => ({ ...t, display: Math.round(t.value) + '%' })), { max: 100, labelWidth: 230, title: 'Memory by topic' })}<p class="small muted">Memory is confidence adjusted for time since the last review.</p></div>
      <div class="card"><h3>Milestones</h3><div class="grid g2">${ms.map(x => `<div class="mission ${x.ok ? 'done' : ''}" style="text-decoration:none"><span class="ck">${x.ok ? '✓' : ''}</span><span>${esc(x.t)}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Personal bests</h3><p>Debugging race: ${m.races.debug != null ? esc(m.races.debug) + ' s' : '—'} · Binary blitz: ${esc(m.races['blitz:binary'] ?? '—')} · Cipher blitz: ${esc(m.races['blitz:cipher'] ?? '—')} · Logic blitz: ${esc(m.races['blitz:logic'] ?? '—')}</p></div>
      <div class="card"><h3>Recent sessions</h3>${sess.length ? sess.map(s => `<div class="spread small"><span>${new Date(s.t).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc(s.c)}</span><span>${num(s.v && s.v.n)} questions · ${Math.round(num(s.v && s.v.acc) * 100)}%</span></div>`).join('') : '<p class="muted">None yet.</p>'}</div>`);
  }

  // ---------- Settings ----------
  function settings() {
    const C = window.STORE.CODE;
    const th = S.settings.theme || 'auto', framed = window.self !== window.top;
    set(`<h1>Settings and backup</h1>
      <div class="card"><h3>Learning</h3>
        <p class="small muted" style="margin:.2em 0 .3em">Daily goal</p><div class="seg" id="xpg">${[10, 20, 30, 50].map(v => `<button data-v="${v}" class="${v === (S.settings.xpGoal || 30) ? 'on' : ''}">${v} XP</button>`).join('')}</div>
        <p class="small muted" style="margin:.8em 0 .3em">Coding from zero (20 starter lessons)</p><div class="seg" id="zr"><button data-v="on" class="${E.skipZero() ? '' : 'on'}">Include</button><button data-v="off" class="${E.skipZero() ? 'on' : ''}">Skip, I know Python</button></div>
        <p class="small muted" style="margin:.8em 0 .3em">Sound effects</p><div class="seg" id="snd"><button data-v="on" class="${S.settings.sound === false ? '' : 'on'}">On</button><button data-v="off" class="${S.settings.sound === false ? 'on' : ''}">Off</button></div></div>
      <div class="card"><h3>Appearance</h3><div class="seg" id="th">${[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, t]) => `<button data-v="${v}" class="${v === th ? 'on' : ''}">${t}</button>`).join('')}</div>
        <h3 style="margin-top:16px">First exam date</h3><input type="date" id="exd" value="${esc(S.settings.examDate || SPEC.papers.P1.date)}" style="max-width:220px"><p class="small muted">Set from Pearson's final Summer 2027 timetable: Paper 1 (1CP2/01) Monday 10 May 2027 morning, Paper 2 (1CP2/02) Wednesday 19 May 2027 afternoon. Change it only if your school tells you otherwise.</p></div>
      <div class="card"><h3>Sync between iPhone and PC</h3><p><b>${esc(S.sync.status)}</b></p>
        ${S.sync.mode === 'cloud' ? `<p class="small">Opened through claude.ai while signed in, your progress is saved to this app's private storage for your account and appears on any device where you open the same claude.ai link. Nobody else can read it.</p>`
        : C.id ? `<p class="small">Sync is on. Every device that uses this sync code shares the same progress. It syncs when the app opens, every minute while it is open, and a few seconds after you answer.</p>
          <p class="small">Your sync code: <code class="mono" id="scode">${esc(C.id)}</code></p>
          <div class="row"><button class="pri" id="slink">Copy link for your other device</button><button id="snow">Sync now</button><button class="ghost" id="soff">Turn off on this device</button></div>
          <p class="small muted">Open the copied link on your other device (send it to yourself in Notes, Messages or email). Anyone with the code can see and change this progress, so don't post it publicly.</p>`
        : `<p class="small">This copy keeps progress in this browser only. To share progress between your iPhone and PC, create a sync code here, then open the link it gives you on the other device. The code stores your answers and settings on jsonblob.com, a free service that needs no account; it holds no name or email, but anyone with the code could read it.</p>
          <div class="row"><button class="pri" id="smake">Create a sync code</button></div>
          <p class="small muted" style="margin:.8em 0 .3em">Already made one on another device?</p><div class="row"><input id="sjoin" placeholder="Paste the sync code or link" autocapitalize="off" autocorrect="off" spellcheck="false" style="max-width:340px"><button id="sgo">Connect</button></div>`}
        <p class="small muted">Device id: ${esc(S.dev)} · ${S.events.length} saved events${S.sync.last ? ' · last synced ' + new Date(S.sync.last).toLocaleTimeString('en-GB') : ''}</p></div>
      <div class="card"><h3>Backup</h3><p class="small">A backup holds every answer you've given. Importing merges it with what is here (nothing is overwritten or duplicated).</p>
        <div class="row">${framed ? '' : '<button id="exp" class="pri">Download backup</button>'}<button id="copy" class="${framed ? 'pri' : ''}">Copy backup text</button><label class="btn" for="imp">Import backup file</label><input type="file" id="imp" accept=".json,application/json" class="hide"></div>
        <details><summary>Paste a backup instead</summary><textarea id="paste" rows="4" placeholder="Paste backup text here"></textarea><button id="doPaste">Import pasted text</button></details></div>
      <div class="card"><h3>Install on your devices</h3><p class="small"><b>iPhone:</b> open the link in Safari → Share → Add to Home Screen. <b>Windows 11:</b> open in Edge or Chrome → the install icon in the address bar (or menu → Apps → Install). If this page is shown inside claude.ai, installing gives you claude.ai's app instead: the standalone link from the deployment works offline and installs as its own app.</p></div>
      <div class="card"><h3>Sources</h3><p class="small">Specification: <a href="${esc(SPEC.source.url)}" target="_blank" rel="noopener">${esc(SPEC.source.title)}</a> (checked ${esc(SPEC.source.checked)}).</p><p class="small">${esc(SPEC.source.note)}</p><p class="small">Past papers, mark schemes and examiner reports: official Pearson documents linked in Exam frequency.</p></div>
      <div class="card"><h3>Start again</h3><p class="small">Deletes all progress on this device. Synced copies on the server are not deleted; export first if unsure.</p><button id="reset">Reset progress on this device</button></div>`);
    $$('#th button').forEach(b => b.onclick = () => { window.STORE.setSetting('theme', b.dataset.v); applyTheme(); settings(); });
    $$('#xpg button').forEach(b => b.onclick = () => { window.STORE.setSetting('xpGoal', +b.dataset.v); settings(); });
    $$('#zr button').forEach(b => b.onclick = () => { window.STORE.setSetting('skipZero', b.dataset.v === 'off'); settings(); });
    $$('#snd button').forEach(b => b.onclick = () => { window.STORE.setSetting('sound', b.dataset.v === 'on'); settings(); });
    $('#exd').onchange = () => window.STORE.setSetting('examDate', $('#exd').value);
    const busy = (b, f) => async () => { b.disabled = true; try { await f(); } catch (e) { toast('Sync: ' + (e.message || e), 5000); } b.disabled = false; settings(); };
    if ($('#smake')) $('#smake').onclick = busy($('#smake'), async () => { await C.create(); toast('Sync is on. Now copy the link and open it on your other device.', 4000); });
    if ($('#sgo')) $('#sgo').onclick = busy($('#sgo'), async () => { const n = await C.join($('#sjoin').value); toast(`Connected. ${n} answers came from your other device.`, 4000); });
    if ($('#snow')) $('#snow').onclick = busy($('#snow'), () => C.sync());
    if ($('#soff')) $('#soff').onclick = () => { const b = $('#soff'); if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Tap again: stop syncing this device'; return; } C.leave(); toast('Sync is off on this device. Your progress stays here.'); settings(); };
    if ($('#slink')) $('#slink').onclick = async () => { const l = C.link() || C.id; try { await navigator.clipboard.writeText(l); toast(C.link() ? 'Link copied. Open it on your other device.' : 'Code copied. Paste it into Settings on your other device.'); } catch (e) { prompt(C.link() ? 'Copy this link and open it on your other device:' : 'Copy this code and paste it into Settings on your other device:', l); } };
    if ($('#exp')) $('#exp').onclick = () => { const blob = new Blob([window.STORE.exportJSON()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cs1cp2-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Backup downloaded. If nothing appeared, use Copy backup text.'); };
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(window.STORE.exportJSON()); toast('Backup copied. Paste it into a note or email to yourself.'); } catch (e) { $('#paste').value = window.STORE.exportJSON(); $('#paste').closest('details').open = true; toast('Copy blocked: the text is in the box below, select and copy it.'); } };
    const doImport = text => { try { const n = window.STORE.importJSON(text); toast(`Imported ${n} new events.`); settings(); } catch (e) { toast('Import failed: ' + e.message, 4000); } };
    $('#imp').onchange = () => { const f = $('#imp').files[0]; if (f) f.text().then(doImport); };
    $('#doPaste').onclick = () => doImport($('#paste').value);
    $('#reset').onclick = () => { const b = $('#reset'); if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Tap again to delete everything on this device'; b.style.color = 'var(--bad)'; return; } window.STORE.reset(); toast('Progress reset on this device.'); settings(); };
  }
  // #join-<code>: link from another device to share progress through a sync code
  function join(code) {
    const C = window.STORE.CODE;
    if (S.sync.mode === 'cloud') { set(`<h1>Sync</h1><div class="card"><p>This copy is open in claude.ai, which already syncs your progress between devices. A sync code is only needed for the GitHub or Streamlit copies.</p><a class="btn" href="#/today">Back to Today</a></div>`); return; }
    if (C.id && C.id === C.clean(code)) { set(`<h1>Sync</h1><div class="card"><p>This device is already using that sync code.</p><a class="btn pri" href="#/today">Back to Today</a></div>`); return; }
    set(`<h1>Connect this device</h1><div class="card"><p>This link connects this device to the progress you saved with a sync code on another device. Progress already on this device is kept and added to it.</p>
      ${C.id ? '<p class="small"><b>This device already uses a different sync code.</b> Connecting switches it to the new one.</p>' : ''}
      <div class="row"><button class="pri" id="jgo">Connect</button><a class="btn ghost" href="#/today">Not now</a></div><div id="jmsg"></div></div>`);
    $('#jgo').onclick = async () => {
      $('#jgo').disabled = true; $('#jmsg').innerHTML = '<p class="small muted">Connecting…</p>';
      try { const n = await C.join(code); toast(`Connected. ${n} answers came from your other device.`, 4000); location.hash = '#backup'; }
      catch (e) { $('#jmsg').innerHTML = `<div class="fb bad"><b class="t">Could not connect</b>${esc(e.message || e)}</div>`; $('#jgo').disabled = false; }
    };
  }
  function applyTheme() { document.documentElement.dataset.theme = S.settings.theme || 'auto'; }
  function more() {
    set(`<h1>More</h1><div class="list">${[['tracker', 'Specification tracker', 'All 66 statements and your coverage'], ['freq', 'Exam frequency', 'What past papers show, with evidence'], ['progress', 'Progress', 'Stats, milestones, personal bests'], ['lab', 'Python lab', 'Debug, modify, data, challenge, projects'], ['pseudo', 'Pseudocode lab', 'Run Pearson pseudocode'], ['scratch', 'Free Python editor', ''], ['settings', 'Settings and backup', 'Sync, export, import, theme'], ['report', 'Coverage report', 'What is covered, how it was checked, and the limitations']].map(([h, t, d]) => `<a class="item" href="#/${h}"><span class="grow"><b>${t}</b><br><span class="small muted">${d}</span></span>›</a>`).join('')}</div>`);
  }
  function report() {
    set('<p><a href="#/more">← More</a></p><p class="muted">Loading the coverage report…</p>');
    fetch('docs/coverage-report.md').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(t => set('<p><a href="#/more">← More</a></p>' + md(t)))
      .catch(e => set('<h1>Coverage report</h1><p>Could not load the report file (' + esc(e.message) + ').</p>'));
  }
  function notFound() { set('<h1>Not found</h1><p><a href="#/today">Go to Today</a></p>'); }

  // ---------- games ----------
  function race() {
    const m = E.model(), pool = [];
    for (const id in C) E.itemsOf(id).forEach(it => { if (it.k === 'bug' || it.k === 'predict') pool.push(it); });
    window.PLAYER.start(E.shuffle(pool).slice(0, 6).map(it => ({ type: 'item', it, src: 'race' })), { title: 'Debugging race', kind: 'race', raceId: 'debug' });
    void m;
  }
  function blitz(kind) {
    const sets = { binary: ['bin2den', 'den2bin', 'bin2hex', 'hex2bin', 'den2hex', 'binAdd'], cipher: ['caesarEnc', 'caesarDec', 'railfence', 'vigenere'], logic: ['truthRow', 'logicStatement', 'truthRow'] };
    const gs = sets[kind] || sets.binary, q = [];
    for (let i = 0; i < 60; i++) { const g = gs[i % gs.length]; q.push({ type: 'item', it: { k: 'gen', g, c: GEN_OWNER[g], key: 'gen:' + g, lvl: 2 }, src: 'blitz' }); }
    window.PLAYER.start(E.shuffle(q), { title: kind[0].toUpperCase() + kind.slice(1) + ' blitz', kind: 'blitz', raceId: 'blitz:' + kind, seconds: 120 });
  }
  function surprise() {
    const m = E.model(); const ids = E.ITEMS.filter(x => m.st[x.id].attempts).map(x => x.id); const pool = ids.length ? ids : E.ITEMS.map(x => x.id);
    const id = pool[Math.floor(Math.random() * pool.length)]; const it = E.pickItems(id, 1, { minLvl: 3, maxLvl: 5, noCode: mobile() }, m)[0];
    window.PLAYER.start([{ type: 'item', it, src: 'surprise' }], { title: 'Surprise question', kind: 'practice' });
  }

  window.VIEWS = { report, today, go, learn, lesson, concept, paper1, paper2, topic, codeTopic, codeItem, lab, labTask, scratch, pseudo, tracker, freq, progress, settings, join, more, race, blitz, surprise, notFound, nextTask, openScratch, applyTheme, startLesson };
})();
