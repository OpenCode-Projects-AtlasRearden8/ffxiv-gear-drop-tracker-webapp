# FFXIV Gear Drop Tracker

Static web app for FFXIV raiders and crafters to track loot drops, calculate drop probabilities, and get Best-in-Slot gap suggestions. Runs entirely offline — no login, no backend, no assets.

## Usage

```bash
# Open the app in your default browser
open index.html

# Or serve locally (recommended for best compatibility)
npx serve index.html
# or
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Features

- **Loot logging**: Select a boss and log gear slot drops per raid session
- **Drop probability**: Empirical drop rate calculated from your logged sessions
- **BiS suggestions**: Per-slot Best-in-Slot recommendations from a public data table
- **Session export**: Export logged data as JSON or CSV for spreadsheet import

## Credits

Asdale Dynamics, LLC — fan tool, no game assets required.

Data references: public game tables, community spreadsheets.