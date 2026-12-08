# Handoff: 1CP2 Computer Science app

Repo: https://github.com/AVD-appezhax/Codingapp (branch `main`). Date: 8 December 2026.

## What the app is

This is a study app for **Pearson Edexcel GCSE Computer Science 1CP2**, exams in June 2027:

- Paper 1: Principles of Computer Science. Written, 1h30, 75 marks, topics 1 to 5. Monday 10 May 2027 AM.
- Paper 2: Application of Computational Thinking. Onscreen Python, 2h, 75 marks, topic 6. Wednesday 19 May 2027 PM.

It is a PWA with no build step. Open `index.html` to run it. It works offline, on iPhone and on Windows.

| Area | Files |
|---|---|
| Data | `data/spec.js` (66 statements), `data/course.js` (45 lessons in units), `data/zero.js` (20 "coding from zero" starters), `data/c1.js` to `c6.js` (learn cards and questions per topic), `data/exam.js` (8 past papers 2022–2025, examiner-report mistakes), `data/py.js`, `data/ref.js` |
| Engine | `js/engine.js`: SM-2 style SRS, `UNITS`/`LESSONS` built from zero.js + course.js, `nextLesson`, `nextLessonFor(m, focus)`, `pace`, `buildSession` |
| Views | `js/views.js`: `learn()` (line ~107), `lesson()`, `paper1()` (line ~176), `paper2()`, tracker, frequency, progress, settings, join |
| Routing / nav | `js/app.js`: `NAV`, `BOTTOM` (mobile tab bar: Today, Learn, Paper 1, Paper 2, More), `SECTION` map |
| Storage / sync | `js/store.js`: event log in localStorage `cs1cp2.v1`; claude.ai artifact db sync; `CODE` sync-code sync via jsonblob.com (GET, union-merge by event id, PUT) |
| Python | `js/runner.js` and `js/pyworker.js`: Pyodide 0.29.5 in a Web Worker, local copy in `pyodide/` or the jsDelivr CDN, with a turtle shim |
| Hosting | `streamlit_app.py` serves `dist/standalone.html`, a single file built by `tools/build_standalone.js`. GitHub Pages serves the repo root. Bump `sw.js` `VERSION` on every content change |
| Tests | `bash tests/run_all.sh` rebuilds standalone and runs structure, Python (187 items), generators, engine, e2e (71), starter walk, routes, offline |

## NEXT TASK: give Paper 1 its own Learn section

### The problem the user reported

Learn is one path of 65 lessons: 20 starters, then L01–L45. Python (Paper 2) and theory (Paper 1) lessons are interleaved on purpose (see the comment at the top of `data/course.js`). That puts networks, ethics, storage, binary and so on, all Paper 1 topics 2–5, in the same Learn path as the coding. The user finds this confusing. They want:

1. **Paper 1 learning in its own section.** Paper 1 should have its own lesson path.
2. **Learn** (or a renamed "Learn Python / Paper 2") keeps the coding path.

The Paper 1 tab (`paper1()` in `js/views.js`) today has only practice: mixed questions, 6-mark answers, calculation drills, tracing, a topic list, command words, flowchart symbols, and examiner mistakes. It has **no lessons**.

### How lessons split today (from `data/course.js`)

- **P1 (25 lessons):**
  - Topic 1: L07, L11, L34.
  - Topic 2: L04, L08, L21, L22, L23, L30, L31, L32.
  - Topic 3: L13, L18, L28, L33, L36.
  - Topic 4: L37–L41.
  - Topic 5: L42–L45.
- **P2 (13 lessons):** L01, L02, L05, L06, L10, L12, L16, L17, L20, L25, L26, L29, L35. All 20 starters (Z01–Z20) are also P2.
- **"both" (7 lessons):** L03 (6.5.1 + 1.2.3), L09 (6.2.2 + 1.2.1), L14 (1.2.5 + 6.1.5), L15 (6.1.6 + 1.2.7), L19 (1.2.2), L24 (1.1.2 + 6.6.1), L27 (1.1.1 + 6.1.1). Each mixes a topic 1 (algorithms, P1) statement with a topic 6 (P2) statement. L19 has only 1.2.2 (P1), but its content is Python lists. Decide per lesson where it lives.

### Suggested design (confirm with the user before building)

- **Two tracks, same engine.** Add a `track` field (`'P1'` or `'P2'`) to every unit or lesson in `data/course.js`. Regroup units so each track reads as its own course:
  - P2 track: Coding from zero, then the Python units.
  - P1 track: one unit per Paper 1 topic, in spec order 1 → 5, or a sensible teaching order.
- **"both" lessons:** keep them in the P2 track, since they are taught through Python. Their P1 statements already get credit through `LESSONS_OF`. Alternatively, split each into a P1 half and a P2 half. Recommendation: keep them in P2, and show them in the P1 path as "also covered in Python lesson Lnn" links, so the P1 path still lists every topic 1 statement.
- **Views:**
  - `learn()` renders only the P2 track. Its title and copy say Paper 2 / Python.
  - `paper1()` gets a "Learn Paper 1" lesson path at the top, with the same node/path UI. Factor the path renderer out of `learn()` into a shared `renderPath(units, m)` function.
  - The practice buttons stay below it.
  - `lesson()` back-link goes to `#/learn` or `#/p1` depending on track, and `SECTION.lesson` in `app.js` needs to follow the track.
- **Engine:**
  - `nextLesson` and `nextLessonFor(m, focus)` must pick from the right track. Today's session should still alternate between the papers, following the `focus` setting.
  - Make `nextLesson(m, track)` take an optional track.
  - `pace()` counts all lessons. Show per-track counts on Progress if useful.
- **Numbering:** decide whether to keep L01–L45 ids. Keep the ids, because they are stored in users' event logs (`lessonsDone`) and synced across devices, so changing them loses progress. Change only the display labels, for example "Paper 1 · Lesson 5". `lessonNo()` in engine.js controls labels.
- **Tests to update:**
  - `tests/check_engine.js` (the pace test expects 65 lessons; the starter-first test);
  - `tests/e2e.js` (Learn page checks);
  - `tests/routes.js`;
  - `tests/zero_walk.js` if the starter unit moves.
- **After:** run `bash tests/run_all.sh`, bump `sw.js` VERSION, rebuild `dist/standalone.html` (run_all does it), commit, and push to `main`.

## Other open items

1. **Security scan findings.** Two MEDIUM stored XSS in `js/views.js`, from the low-effort scan on 8 Dec 2026. The report is in `CLAUDE-SECURITY-20261208-094552/`, which is git-ignored and exists only in the old container.
   - **F1:** race and blitz personal bests (`m.races.*`, `s.v.n`) from synced or imported events go into innerHTML unescaped (views.js:66, and progress around lines 316–317).
   - **F2:** synced settings `minutes` and `xpGoal` go into innerHTML unescaped (views.js:46, 57, and player.js:363). `CODE.sync` also `Object.assign`s remote settings with no type check, and a far-future `updated` value wins forever.
   - Fix: escape with `esc()`. Validate events in `merge()` in `store.js`: known types only, finite numbers. Whitelist and type-check synced settings, and clamp `updated` to now plus a small allowance.
2. **Hosting is not finished by the user yet.**
   - GitHub Pages: Settings → Pages → `main` / root → https://avd-appezhax.github.io/Codingapp/
   - Streamlit: share.streamlit.io → `streamlit_app.py`.
   - Both are unverified live.
3. **Live jsonblob sync is untested.** It was tested only against a local mock. If "Create a sync code" fails live, check the CORS-exposed `x-jsonblob-id` and `Location` headers in `CODE.create` in `store.js`.
4. **claude.ai artifact copy:** slug `e7e59981-4a4e-41da-b2bf-a0a5f758dc1a`. Republish after changes if it is still wanted.
5. `.claude/settings.json` has `enableWorkflows: true`, which cloud sessions need for the security-scan workflow.
