# Claim: Connecticut (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: ct/pass1 (worktree /home/claude/sitemaps-ct)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every Connecticut town page (`/christmas-events/<town>-ct`): split from data, region guides, Hartford city guide
  suburb cards, the state guide if 3+ guides, weekend settings, guarded merge, one SQL file, gate, one PR. No publishing
  before Matt merges and runs the SQL (the coordinator publishes).
- Files I will change: tools/regions/ct/*, worker/src/wk-cities/*-ct.js (new files), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for CT, guide names, GUIDE_STATE_RE, RTT_NOINDEX for
  new event pages), worker/test/*ct* (new files), docs/weekend-cities/*-ct.md, docs/connecticut-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, two region guides, the state guide, Hartford suburb cards, weekend settings, guarded merge, ct-all.sql, gate 10 of 11); PR open, waiting for merge and SQL. Publishing after the SQL (coordinator).
