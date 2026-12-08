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

## DONE (8 Dec 2026): Paper 1 has its own Learn section

- `data/course.js`: every unit has `track` (`P2` Python, `P1` Paper 1). Python units come first, then one or two units per Paper 1 topic in spec order 1 → 5. Lesson ids L01–L45 and Z01–Z20 are unchanged (L46–L51 are new), so stored and synced progress is kept.
- The 7 "both" lessons (L03, L09, L14, L15, L19, L24, L27) stay in the Python track. Their topic 1 statements are also taught as theory in new Paper 1 lessons L46–L51, so the Paper 1 path alone covers all 45 Paper 1 statements (31 lessons). Paper 1 lessons never set code-writing tasks (`lessonTasks` in engine.js).
- Engine (`js/engine.js`): `unitsOf(track)`, `lessonsOf(track)`, `nextLesson(m, track)`. With no track it gives the starters first, then whichever track is proportionally further behind (ties go to Python), so Today still alternates. `nextLessonFor(m, focus)` follows the focus setting; Today's "next" card now uses it too. Labels count within a track: "Python · Lesson n", "Paper 1 · Lesson n", "Starter n" (`lessonNo`, `lessonShort`). Lesson events with unknown ids are no longer counted.
- Views: shared `renderPath(units, m, nl, extra)`. Learn ("Learn Python") shows only the Python track (40 lessons) and links to Paper 1. Paper 1 shows "Learn Paper 1" (31 lessons, topics 1–5) above the practice buttons. A lesson's back link and the highlighted nav item follow its track. Progress shows per-track lesson counts.
- Tests: new engine checks (track split, ids, labels, alternation, focus) and e2e checks (Learn has 40 Python lessons only, Paper 1 has 25, back links and nav). `sw.js` VERSION bumped.

## DONE (8 Dec 2026): security findings F1 and F2

- `js/store.js`: `validEvent` (known types, type-checked fields; race scores and session stats must be finite numbers) is applied in `merge()` (sync, artifact db, backup import) and on load. `cleanSettings` whitelists settings keys and values and clamps `updated` to now + 5 minutes; used by both sync paths and on load.
- `js/views.js` and `js/player.js`: race and blitz bests are escaped, session stats and synced `minutes`/`xpGoal`/`focus` are coerced to numbers or known values before going into markup.
- e2e checks that malicious events are dropped, settings are whitelisted, and injected markup never runs.

## Other open items

1. Security findings F1/F2: fixed (see above). A fresh scan has not been run since.
2. **Hosting:** GitHub Pages is on (`main` / root) at https://avd-appezhax.github.io/Codingapp/ and deploys on every push to `main`. The user is not using Streamlit; its files are unused but harmless.
3. **Live jsonblob sync is untested.** It was tested only against a local mock. If "Create a sync code" fails live, check the CORS-exposed `x-jsonblob-id` and `Location` headers in `CODE.create` in `store.js`.
4. **claude.ai artifact copy:** slug `e7e59981-4a4e-41da-b2bf-a0a5f758dc1a`. Republish after changes if it is still wanted.
5. `.claude/settings.json` has `enableWorkflows: true`, which cloud sessions need for the security-scan workflow.
