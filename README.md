# FFXIV Gear Drop Tracker

A static, offline web app for FFXIV raiders and crafters to log loot drops, calculate drop probabilities, and see Best-in-Slot (BiS) gap suggestions per slot. Runs entirely in your browser — no login, no backend, no game assets required.

## Quick start

```bash
# Open the app in your default browser
open index.html

# Or serve locally (recommended)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

That's it. No install, no build step, no npm install. Just open the file and start logging.

## What it does

| Feature | How it helps |
|---|---|
| **Log a Drop** | Select a raid week, a boss, and a gear slot. One click records the drop. Builds your session history automatically. |
| **Drop Probabilities** | The app tracks how many times each boss-slot combination dropped and over how many weeks you've cleared it. The rate is empirical — based only on your group's actual experience. |
| **BiS Suggestions** | Per-slot Best-in-Slot items from a public data table. Green badge = you've logged a drop for that slot. Red badge = still needed. |
| **Export Session** | Export your logged data as JSON or CSV. Drop it into a spreadsheet, share with your static, or keep for your records. |
| **Clear All** | Reset your session data if you start a new raid tier. |

## Who this is for

FFXIV savage/ultimate raiders and crafters who progression-raid weekly and want lightweight loot tracking without spreadsheets. Also works for crafters tracking materia and tomestone progression.

## How to use it

1. **Open** `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. **Log a drop**: Use the form at the top — pick Week 1‑4, select a Boss, pick a Gear Slot, optionally note your Job.
3. **Watch the tables update**: The Drop Probabilities table fills in empirical rates. The BiS Gaps table shows which slots you've covered and which are still missing.
4. **Export**: Click Export JSON or Export CSV to download your session data.
5. **Reset**: Click Clear All Data if you want to start fresh for a new tier.

## Tips

- The app stores data in your browser's localStorage. If you clear browser data, your session resets.
- Export CSV after each raid night to keep a backup outside the browser.
- The drop probabilities only make sense after you've logged at least a few sessions — the rates converge as you log more.

## Credits

Fan tool by **Asdale Dynamics, LLC**. No game assets used. Public data only. MIT License 2026.

Data references: community spreadsheets, public game tables.