#!/bin/sh
# Runs every check and rebuilds docs/coverage-report.md with the results. Needs node, python3 and (for e2e) Playwright.
set -e
cd "$(dirname "$0")/.."
T=$(mktemp -d)
node tools/build_standalone.js >/dev/null   # keep the Streamlit single-file copy in step with the source
S=$(node tests/dump_content.js "$T/items.json" | tail -1)
P=$(python3 -I tests/check_python.py "$T/items.json" | tail -1)
G=$(node tests/check_gen.js | tail -1)
EN=$(node tests/check_engine.js | tail -1)
E2E="not run"
ZW="not run"
if [ -n "$BASE_URL" ]; then E2E=$(node tests/e2e.js "$BASE_URL" "$T" | tail -1); ZW=$(node tests/zero_walk.js "$BASE_URL" | tail -1); fi
node tests/coverage_report.js "$(node -e 'console.log(JSON.stringify({"Content structure (every statement has content, a lesson, 2+ exercises)": process.argv[1], "Python answers run in CPython (solutions pass tests, predicted outputs match real output)": process.argv[2], "Question generators fuzzed 400 times each with independent re-checks": process.argv[3], "Spaced-repetition and mastery rules (simulated learners)": process.argv[4], "Browser tests at iPhone 13 and 1366x860 desktop sizes (Chromium)": process.argv[5], "Every starter lesson walked through in the browser with the reference answers": process.argv[6]}))' "$S" "$P" "$G" "$EN" "$E2E" "$ZW")"
echo "$S | $P | $G | $EN | e2e: $E2E | starter walk: $ZW"
