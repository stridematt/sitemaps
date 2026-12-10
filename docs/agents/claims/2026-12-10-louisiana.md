# Claim: Louisiana (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: la/pass1 (worktree /home/claude/sitemaps-la)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every Louisiana town page (`/christmas-events/<town>-la`): split from data, region guides, city flagship
  suburb cards (New Orleans, Baton Rouge, Shreveport), the state guide if 3+ guides, weekend settings, guarded merge,
  one SQL file, gate, one PR. No publishing before Matt merges and runs the SQL (the coordinator publishes).
- Files I will change: tools/regions/la/*, worker/src/wk-cities/*-la.js (new files), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for LA, guide names, GUIDE_STATE_RE, RTT_NOINDEX for
  new event pages), worker/test/*la* (new files), docs/weekend-cities/*-la.md, docs/louisiana-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, two region guides, the state guide, New Orleans and Shreveport suburb cards, two new event pages, weekend settings, guarded merge, la-all.sql, gate 10 of 11); PR open, waiting for merge and SQL. Publishing after the SQL (coordinator).
