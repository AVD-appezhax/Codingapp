# Coverage report: Pearson Edexcel GCSE (9-1) Computer Science (1CP2), for the June 2027 exams

Generated 2026-12-08 from the app's data files by `tests/coverage_report.js`.

## Specification

- Specification: Pearson Edexcel Level 1/Level 2 GCSE (9–1) in Computer Science (1CP2) Specification, Issue 1, January 2020.
- Checked on Pearson's site on 2026-12-08: no newer 1CP2 specification issue was found, and the June 2025 papers still follow this one. Pearson publishes a new Programming Language Subset (PLS) each year (version 6 for summer 2026). The version for June 2027 may change small details, so check it when it comes out.

## Totals

| Measure | Count | Notes |
|---|---|---|
| Specification statements | 66 | Every numbered statement in topics 1-6 of the specification. Checked against the PDF numbering. |
| Statements taught (in at least one lesson) | 66 / 66 | 71 lessons in 15 units, including the 20 "Coding from zero" starter lessons. |
| Coding from zero (beginner track) | 20 lessons, 128 steps | For someone who has never programmed: 37 read, 19 run, 23 predict, 16 mcq, 12 fill, 21 code. Every example, predicted output, gap answer and solution is run in CPython, and every lesson is walked through in the browser with the reference answers. Answers here do not count towards statement mastery. |
| Statements with exercises (2 or more) | 66 / 66 | Smallest number of exercises on one statement: 2. |
| Statements mastered | per learner | Mastery is earned by the learner in the app, never pre-set. At first launch it is 0 / 66. |
| Exercises | 352 | 110 mcq, 121 write, 11 ans, 29 predict, 46 code, 31 gen, 4 bug. `gen` slots produce a new question each time. |
| Python lab tasks | 33 | fix-the-errors, rearrange, choose-the-lines, modify, file/data, turtle, challenge and Q6-style project tasks, each with automatic tests. |
| Question generators | 33 | binary, hex, two's complement, shifts, units and file sizes, logic, searching, sorting, Python tracing. |
| Question papers analysed | 6 | 4 Paper 1 and 4 Paper 2 entries; June 2024 question papers are not public, so June 2024 was mapped from its mark schemes. |
| Mark schemes used | 8 | P1-2022, P1-2023, P1-2024, P1-2025, P2-2022, P2-2023, P2-2024, P2-2025. |
| Examiner reports analysed | 8 | 111 specific mistakes recorded and linked to statements. |

## Automated checks run

- Content structure (every statement has content, a lesson, 2+ exercises): Structure OK
- Python answers run in CPython (solutions pass tests, predicted outputs match real output): checked 187 python items, 0 problems
- Question generators fuzzed 400 times each with independent re-checks: generators used by content: 27 defined: 33 OK
- Spaced-repetition and mastery rules (simulated learners): engine checks passed
- Browser tests at iPhone 13 and 1366x860 desktop sizes (Chromium): 0 failures of 79
- Every starter lesson walked through in the browser with the reference answers: walked 20 starter lessons: 72 graded steps, 19 run steps, 0 problems

## What is outstanding or not claimed

- Items 1-14 of the original requirements were not received; only items 15-22 were. The app was built from items 15-22 and the inferred base brief (a Python and Computer Science course app). Items 1-11 could not be validated individually.
- Written answers (6-mark questions and other explain/describe items) are self-marked against mark-scheme points. The app cannot judge free text the way an examiner does.
- Paper 2 (1CP2/02) is taken on screen in Python 3, using the Programming Language Subset (PLS). The app runs Python 3.13 in the browser (Pyodide); PLS features were checked against PLS version 6.
- The turtle module in the app is a small copy written for the app (it draws to an SVG picture). It follows the turtle commands listed in the PLS, but it is not the real Python turtle module.
- The link between past-paper questions and statements was made by reading each paper. It is a judgement, not data published by Pearson.
- 100% coverage is claimed only for what was checked: every statement has content, lessons and at least two exercises. It does NOT mean every possible exam question type is covered.
- 1CP2 was first examined in 2022, so only four series exist (June 2022 to June 2025). That is a small sample.
- The June 2024 question papers are not on Pearson's public site (only the mark schemes and examiner reports are). The 2024 parts were mapped from the mark schemes.
- June 2026 materials were not found at Pearson's usual addresses when checked on 8 December 2026.
- Paper 2 questions are whole programs, so each is recorded as one entry covering several statements, with its marks split equally between them.
- Third-party past-paper sites were not used. Only official Pearson documents were analysed.

## Papers analysed

| Paper | Series | Question paper | Mark scheme | Examiner report | Parts mapped | Marks |
|---|---|---|---|---|---|---|
| P1 | June 2022 | yes | yes | yes | 38 | 75 |
| P1 | June 2023 | yes | yes | yes | 37 | 75 |
| P1 | June 2024 | no | yes | yes | 40 | 75 |
| P1 | June 2025 | yes | yes | yes | 35 | 75 |
| P2 | June 2022 | yes | yes | yes | 6 | 75 |
| P2 | June 2023 | yes | yes | yes | 6 | 75 |
| P2 | June 2024 | no | yes | yes | 6 | 75 |
| P2 | June 2025 | yes | yes | yes | 6 | 75 |

## Per-statement coverage

| Statement | Papers | Kind | Lessons (S = starter) | Exercises | Lab | Seen in P1 papers | Seen in P2 papers |
|---|---|---|---|---|---|---|---|
| 1.1.1 Decomposition and abstraction | P1 | theory | 27, 46 | 9 (3 mcq, 6 write) | 0 | 3/4 | 0/4 |
| 1.1.2 Why use subprograms? | P1 | theory | 24, 46 | 5 (2 write, 2 mcq, 1 ans) | 0 | 1/4 | 0/4 |
| 1.2.1 Following and writing algorithms | P1 | both | S19, 9, 47 | 17 (5 mcq, 5 write, 5 predict, 2 code) | 1 | 3/4 | 0/4 |
| 1.2.2 Variables, constants and data structures in algorithms | P1 | both | 19, 48 | 8 (2 predict, 4 write, 2 mcq) | 0 | 3/4 | 0/4 |
| 1.2.3 Arithmetic, relational and logical operators | P1 | both | 3, 49 | 6 (2 predict, 4 mcq) | 0 | 1/4 | 0/4 |
| 1.2.4 Output and trace tables | P1 | both | S11, S18, 11 | 9 (5 predict, 3 gen, 1 write) | 0 | 3/4 | 0/4 |
| 1.2.5 Errors: syntax, logic, runtime | P1 | both | S2, S18, 14, 50 | 10 (5 mcq, 2 write, 3 bug) | 0 | 2/4 | 0/4 |
| 1.2.6 Standard algorithms: sorts and searches | P1 | theory | 34 | 11 (2 mcq, 2 ans, 2 gen, 2 write, 3 code) | 4 | 4/4 | 0/4 |
| 1.2.7 Fitness for purpose and efficiency | P1 | both | 15, 51 | 8 (3 write, 5 mcq) | 0 | 2/4 | 0/4 |
| 1.3.1 Truth tables | P1 | theory | 7 | 7 (3 gen, 2 mcq, 1 code, 1 write) | 0 | 2/4 | 0/4 |
| 2.1.1 Why computers use binary | P1 | theory | 4 | 4 (2 mcq, 1 ans, 1 write) | 0 | 0/4 | 0/4 |
| 2.1.2 Unsigned and two's complement integers | P1 | theory | 22 | 3 (2 gen, 1 mcq) | 1 | 3/4 | 0/4 |
| 2.1.3 Denary ↔ 8-bit binary | P1 | theory | 4 | 5 (4 gen, 1 mcq) | 1 | 4/4 | 0/4 |
| 2.1.4 Binary addition and shifts | P1 | theory | 23 | 4 (3 gen, 1 write) | 0 | 4/4 | 0/4 |
| 2.1.5 Overflow | P1 | theory | 23 | 6 (1 gen, 2 write, 2 mcq, 1 ans) | 0 | 2/4 | 0/4 |
| 2.1.6 Hexadecimal | P1 | theory | 8 | 4 (2 gen, 1 mcq, 1 write) | 0 | 4/4 | 0/4 |
| 2.2.1 7-bit ASCII | P1 | theory | 21 | 3 (1 ans, 1 gen, 1 predict) | 0 | 3/4 | 0/4 |
| 2.2.2 Bitmap images | P1 | theory | 30 | 4 (1 mcq, 1 ans, 1 write, 1 gen) | 0 | 4/4 | 0/4 |
| 2.2.3 Representing sound | P1 | theory | 30 | 4 (2 mcq, 1 write, 1 ans) | 0 | 2/4 | 0/4 |
| 2.2.4 Limits of the bits available | P1 | theory | 23 | 2 (1 write, 1 mcq) | 0 | 3/4 | 0/4 |
| 2.3.1 Storage units and file sizes | P1 | theory | 31 | 8 (2 mcq, 2 write, 4 gen) | 0 | 4/4 | 0/4 |
| 2.3.2 Compression: lossless and lossy | P1 | theory | 32 | 8 (2 mcq, 3 write, 2 gen, 1 code) | 0 | 3/4 | 0/4 |
| 3.1.1 Von Neumann and the fetch-decode-execute cycle | P1 | theory | 13 | 10 (5 mcq, 5 write) | 0 | 4/4 | 0/4 |
| 3.1.2 Secondary storage: magnetic, optical, solid state | P1 | theory | 33 | 5 (2 mcq, 3 write) | 0 | 3/4 | 0/4 |
| 3.1.3 Embedded systems | P1 | theory | 33 | 4 (1 mcq, 3 write) | 0 | 4/4 | 0/4 |
| 3.2.1 Operating systems | P1 | theory | 28 | 6 (2 mcq, 4 write) | 0 | 4/4 | 0/4 |
| 3.2.2 Utility software | P1 | theory | 28 | 4 (2 mcq, 2 write) | 0 | 3/4 | 0/4 |
| 3.2.3 Robust software: audit trails and code reviews | P1 | theory | 18 | 5 (4 write, 1 mcq) | 0 | 4/4 | 0/4 |
| 3.3.1 Low-level and high-level languages | P1 | theory | 36 | 5 (3 write, 2 mcq) | 0 | 3/4 | 0/4 |
| 3.3.2 Compilers and interpreters | P1 | theory | 36 | 4 (1 mcq, 3 write) | 0 | 4/4 | 0/4 |
| 4.1.1 Why computers are networked | P1 | theory | 37 | 3 (2 write, 1 mcq) | 0 | 2/4 | 0/4 |
| 4.1.2 LAN and WAN | P1 | theory | 37 | 3 (1 write, 2 mcq) | 0 | 3/4 | 0/4 |
| 4.1.3 How the internet is structured | P1 | theory | 38 | 12 (5 mcq, 6 write, 1 ans) | 0 | 2/4 | 0/4 |
| 4.1.4 Wired vs wireless performance | P1 | theory | 39 | 4 (3 write, 1 mcq) | 0 | 4/4 | 0/4 |
| 4.1.5 Network speeds and transfer time | P1 | theory | 39 | 3 (1 mcq, 1 gen, 1 ans) | 0 | 2/4 | 0/4 |
| 4.1.6 Network and email protocols | P1 | theory | 40 | 5 (2 mcq, 3 write) | 0 | 4/4 | 0/4 |
| 4.1.7 The 4-layer TCP/IP model | P1 | theory | 40 | 5 (2 mcq, 3 write) | 0 | 2/4 | 0/4 |
| 4.1.8 Topologies: bus, star, mesh | P1 | theory | 38 | 4 (2 write, 2 mcq) | 0 | 4/4 | 0/4 |
| 4.2.1 Network security | P1 | theory | 41 | 7 (2 mcq, 5 write) | 0 | 4/4 | 0/4 |
| 5.1.1 Environmental issues | P1 | theory | 42 | 3 (3 write) | 0 | 2/4 | 0/4 |
| 5.2.1 Personal data: ethics and law | P1 | theory | 43 | 3 (3 write) | 0 | 3/4 | 0/4 |
| 5.2.2 AI, machine learning and robotics | P1 | theory | 43 | 4 (3 write, 1 mcq) | 0 | 3/4 | 0/4 |
| 5.2.3 Intellectual property | P1 | theory | 44 | 3 (2 write, 1 mcq) | 0 | 3/4 | 0/4 |
| 5.3.1 Malware and cyberattacks | P1 | theory | 45 | 5 (2 mcq, 3 write) | 0 | 3/4 | 0/4 |
| 5.3.2 Protecting systems and data | P1 | theory | 45 | 6 (2 write, 1 mcq, 2 gen, 1 code) | 0 | 3/4 | 0/4 |
| 6.1.1 Decomposition and abstraction in code | P2 | practical | 27 | 2 (2 code) | 4 | 0/4 | 1/4 |
| 6.1.2 Reading, writing and refining programs | P2 | practical | S1, S20, 1 | 7 (2 predict, 3 code, 2 mcq) | 2 | 0/4 | 2/4 |
| 6.1.3 Flowcharts and pseudocode → Python | P2 | practical | S19, 12 | 5 (2 mcq, 3 code) | 0 | 0/4 | 2/4 |
| 6.1.4 Readable code | P2 | practical | 17 | 3 (1 mcq, 2 write) | 0 | 0/4 | 3/4 |
| 6.1.5 Finding and fixing errors | P2 | practical | S2, S18, 14 | 4 (1 bug, 2 code, 1 mcq) | 6 | 0/4 | 4/4 |
| 6.1.6 Testing and evaluating programs | P2 | practical | S20, 15 | 5 (4 write, 1 mcq) | 1 | 0/4 | 1/4 |
| 6.2.1 Structural components of a program | P2 | practical | S3, 10 | 4 (3 mcq, 1 ans) | 0 | 0/4 | 1/4 |
| 6.2.2 Sequence, selection, repetition, iteration | P2 | practical | S7, S8, S10, S11, S12, S20, 9 | 4 (3 code, 1 predict) | 11 | 0/4 | 4/4 |
| 6.3.1 Data types, arrays and records | P2 | practical | S4, S5, S6, S13, 2 | 6 (1 code, 3 mcq, 1 predict, 1 write) | 13 | 0/4 | 4/4 |
| 6.3.2 Variables and constants | P2 | practical | S3, 2 | 4 (1 mcq, 2 write, 1 code) | 1 | 0/4 | 3/4 |
| 6.3.3 String manipulation | P2 | practical | S5, S14, 20 | 6 (3 predict, 3 code) | 7 | 0/4 | 3/4 |
| 6.4.1 User input | P2 | practical | S6, 1 | 3 (1 mcq, 2 code) | 2 | 0/4 | 1/4 |
| 6.4.2 CSV files | P2 | practical | S17, 29 | 5 (2 mcq, 3 code) | 4 | 0/4 | 4/4 |
| 6.4.3 Validation | P2 | practical | S12, S20, 16 | 5 (2 mcq, 1 write, 2 code) | 4 | 0/4 | 3/4 |
| 6.4.4 Authentication | P2 | practical | 35 | 4 (2 mcq, 2 code) | 0 | 0/4 | 1/4 |
| 6.5.1 Arithmetic operators in code | P2 | practical | S4, 3 | 3 (3 code) | 1 | 0/4 | 4/4 |
| 6.5.2 Relational operators in code | P2 | practical | S7, S8, 5 | 4 (2 predict, 1 mcq, 1 code) | 4 | 0/4 | 2/4 |
| 6.5.3 Logical operators in code | P2 | practical | S9, 6 | 3 (2 predict, 1 code) | 2 | 0/4 | 1/4 |
| 6.6.1 Built-in, library and your own subprograms | P2 | practical | S15, 24 | 4 (2 code, 2 mcq) | 4 | 0/4 | 4/4 |
| 6.6.2 Functions and procedures | P2 | practical | S15, S16, 25 | 9 (1 mcq, 2 write, 2 predict, 4 code) | 7 | 0/4 | 4/4 |
| 6.6.3 Global and local variables | P2 | practical | S16, 26 | 4 (1 mcq, 2 write, 1 predict) | 0 | 0/4 | 2/4 |
