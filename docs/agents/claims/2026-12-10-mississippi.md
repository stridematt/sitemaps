# Claim: Mississippi (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: ms/pass1 (worktree /home/claude/sitemaps-south1)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every Mississippi town page (`/christmas-events/<town>-ms`) and `/christmas-events/mississippi`: split from data,
  the state guide (and any region guide the data supports), weekend settings, guarded merge, one SQL file, gate, one PR.
  No publishing before Matt merges and runs the SQL (the coordinator publishes).
- Files I will change: tools/regions/ms/*, worker/src/wk-cities/*-ms.js (new), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for MS, guide names, GUIDE_STATE_RE, RTT_NOINDEX
  for new event pages), worker/test/*ms* (new), docs/weekend-cities/*-ms.md, docs/mississippi-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, state guide, weekend settings, guarded merge, ms-all.sql, gate 10 of 11); PR #1073 open, waiting for merge and SQL. Publishing after the SQL (coordinator); the /mississippi-events collection must be created first.
