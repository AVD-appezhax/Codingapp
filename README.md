# CS with Pip: Pearson Edexcel GCSE Computer Science (1CP2)

A study app for the Pearson Edexcel GCSE (9-1) Computer Science **1CP2** exams in summer 2027:

- Paper 1 (1CP2/01): Principles of Computer Science, 1 hour 30 minutes, 75 marks, Monday 10 May 2027 (morning)
- Paper 2 (1CP2/02): Application of Computational Thinking, 2 hours, 75 marks, onscreen Python, Wednesday 19 May 2027 (afternoon)

Dates are from Pearson's final GCSE Summer 2027 timetable. Everything runs in the browser, including Python (Pyodide).

## Ways to open it

| Copy | Address | Sync between devices |
|---|---|---|
| claude.ai artifact | the claude.ai link | automatic when signed in to claude.ai |
| GitHub Pages | `https://<your-user>.github.io/<repo>/` | Settings → Sync → Create a sync code |
| Streamlit | `https://<your-app>.streamlit.app/` | Settings → Sync → Create a sync code |

Progress is not shared between the claude.ai copy and the other copies. Use one, or move progress with Settings → Backup.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. Repository → Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
3. After a minute the app is at `https://<your-user>.github.io/<repo>/`. On iPhone: Safari → Share → Add to Home Screen. On Windows: Edge or Chrome → Install.

The Pages copy works offline after the first visit (service worker plus the bundled Pyodide in `pyodide/`).

## Publish on Streamlit Community Cloud

1. Sign in at https://share.streamlit.io with GitHub.
2. Create app → choose this repository, branch `main`, main file `streamlit_app.py` → Deploy.

`streamlit_app.py` shows `dist/standalone.html`, which is the whole app in one file. Rebuild it after changing the app: `node tools/build_standalone.js` (the test runner also rebuilds it). The Streamlit copy loads Python from cdn.jsdelivr.net, so it needs that site to be reachable, and it does not work offline.

## Sync codes

A sync code keeps one shared copy of your answers and settings on jsonblob.com (free, no account). Each device downloads it, merges by answer id, and uploads anything new. It syncs when the app opens, every minute while it is open, and a few seconds after you answer. Anyone who has the code can read and change that copy, so keep it to yourself. It holds no name or email.

## Tests

`BASE_URL=http://localhost:8765/ sh tests/run_all.sh` (with `python3 -m http.server 8765` running) checks content structure, runs every Python answer in CPython, fuzzes the question generators, simulates learners for the spaced-repetition rules, runs browser tests at iPhone and desktop sizes, and rebuilds `docs/coverage-report.md`.
