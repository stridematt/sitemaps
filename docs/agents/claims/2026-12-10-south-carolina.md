# Claim: South Carolina (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: sc/pass1 (worktree /home/claude/sitemaps-sc)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every South Carolina town page (`/christmas-events/<town>-sc`): split from data, region guides, city flagship
  suburb cards, the state guide if 3+ guides, weekend settings, guarded merge, one SQL file, gate, one PR. No publishing
  before Matt merges and runs the SQL (the coordinator publishes).
- Files I will change: tools/regions/sc/*, worker/src/wk-cities/*-sc.js (new files), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for SC, guide names, GUIDE_STATE_RE, RTT_NOINDEX for
  new event pages), worker/test/*sc* (new files), docs/weekend-cities/*-sc.md, docs/south-carolina-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, three region guides, the state guide, two new event pages, weekend settings, guarded merge, sc-all.sql, gate 10 of 11); PR open, waiting for merge and SQL. Publishing after the SQL (coordinator).
