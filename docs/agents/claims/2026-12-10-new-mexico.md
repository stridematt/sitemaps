# Claim: New Mexico (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: nm/pass1 (worktree /home/claude/sitemaps-south1), after Mississippi's PR (#1073)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every New Mexico town page (`/christmas-events/<town>-nm`) and `/christmas-events/new-mexico`: split from data,
  Albuquerque suburb cards, the state guide, weekend settings, guarded merge, one SQL file, gate, one PR. No publishing
  before Matt merges and runs the SQL (the coordinator publishes).
- Files I will change: tools/regions/nm/*, worker/src/wk-cities/new-mexico-nm.js (new), worker/src/wk-cities/albuquerque-nm.js
  (two suburb areas), worker/src/wk-cities/index.js, worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for NM,
  guide names, GUIDE_STATE_RE), worker/test/*nm* (new), docs/weekend-cities/*-nm.md, docs/new-mexico-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, Albuquerque suburb cards, state guide, weekend settings, guarded merge, nm-all.sql, gate 10 of 11); PR #1081 open, waiting for merge and SQL. Publishing after the SQL (coordinator).
