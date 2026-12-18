# STATUS: FFXIV Gear Drop Tracker

## What was built

A static, client-side web app for FFXIV raiders to track gear loot drops without spreadsheets. Runs entirely offline — no login, no backend, no game assets.

### Features
- **Loot logging**: Select week, boss, gear slot; log drops per raid session
- **Drop probability**: Empirical drop rate per (boss, slot) computed from your logged sessions
- **BiS suggestions**: Per-slot Best-in-Slot recommendations from a built-in public data table; green = logged, red = still needed
- **Session export**: Export logged data as JSON or CSV for spreadsheet import
- **Persistent storage**: Data auto-saves to browser localStorage

### Files
| File | Purpose |
|------|---------|
| `index.html` | App UI: logging form, log list, probability table, BiS table, export buttons |
| `src/app.js` | Application logic: rendering, probability math, export handlers |
| `src/boss-list.json` | Public boss data (id + name) |
| `src/bis-table.json` | Public BiS gear table (slot → item, source boss) |
| `tests/app.test.js` | Node.js built-in test runner tests (14 tests) |
| `package.json` | Project config with `npm test` script |
| `LICENSE` | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `README.md` | Usage instructions, credits to Asdale Dynamics, LLC |
| `idea.md` | Idea definition with VERDICT: BUILD |

## How to run it

```bash
# Option 1: open directly in browser
open index.html

# Option 2: serve locally (recommended)
npx serve index.html
# then visit http://localhost:3000

# Option 3: python3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Verification results

```bash
npm test
> ffxiv-gear-drop-tracker@1.0.0 test
> node --test tests/**/*.test.js

✔ FFXIV Gear Drop Tracker - Validation Tests
✔ 14 tests pass, 0 fail, 0 skipped
```

All tests cover: boss data validation, BiS table validation, slot definitions, drop probability calculation, session data validation, export format validation.

## Known gaps
- BiS data is static/public example data only — not real-time from XIVAPI
- localStorage persistence is browser-specific (not synced across devices)
- Drop probability is empirical (based on your sessions only), not statistical from game data
- No filtering by job/class in BiS view yet
- No per-week breakdowns in probability table