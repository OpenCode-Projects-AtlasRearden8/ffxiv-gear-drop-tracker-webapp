Problem: FFXIV raiders manually track weekly gear drops in spreadsheets, often forgetting which bosses they've already cleared or what loot they still need. Example: A static group clears P12S 4 weeks in a row but nobody remembers whether the tank body dropped week 2, wasting time re-checking logs.

Who: FFXIV savage/ultimate raiders and crafters who progression-raid weekly and want lightweight loot tracking without spreadsheets.

Today: They use Google Sheets or Discord pins to log drops, manually calculate drop rates, and cross-reference BiS lists from external sites. This is error-prone, scattered, and requires context-switching mid-raid.

Alternatives: 
1. XIVGearChecker / Ariyala's Toolkit — comprehensive but heavy, requires login, focused on gear sets not drop logging.
2. LootLogger Discord bot — tracks drops but tied to Discord, no offline/export, no probability math.

Why this wins: Single-file static web app, runs offline, no login, no assets. Logs drops per boss per week, computes empirical drop probabilities from your session, suggests BiS gaps per slot from a built-in public data table, exports JSON/CSV for spreadsheets.

VERDICT: BUILD