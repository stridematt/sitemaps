# Claim: New Jersey (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: nj/pass1 (worktree /home/claude/sitemaps-nj)
- Started: 2026-12-09 Pacific (evening)
- Scope: every New Jersey town page (`/christmas-events/<town>-nj`): split from data, region guides, the state guide if
  3+ guides, weekend settings, guarded merge, one SQL file, gate, one PR. No publishing before Matt merges and runs the SQL.
- Files I will change: tools/regions/nj/*, worker/src/wk-cities/*-nj.js (new files), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for NJ, guide names, GUIDE_STATE_RE, RTT_NOINDEX for
  new event pages), worker/test/*nj* (new files), docs/weekend-cities/*-nj.md, docs/new-jersey-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 9 (split, import, recheck, four guides, weekend settings, guarded merge, nj-all.sql, gate 10 of 11); PR open, waiting for merge and SQL. Publishing needs the new-jersey-events collection first (docs/new-jersey-regions.md, Open).
