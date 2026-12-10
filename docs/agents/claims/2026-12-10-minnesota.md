# Claim: Minnesota (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: mn/pass1 (worktree /home/claude/sitemaps-mn)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every Minnesota town page (`/christmas-events/<town>-mn`): split from data, region guides, city flagship cards,
  the state guide if 3+ guides, weekend settings, guarded merge, one SQL file, gate, one PR. No publishing before Matt
  merges and runs the SQL. The Minneapolis and Saint Paul city guides keep their addresses.
- Files I will change: tools/regions/mn/*, worker/src/wk-cities/*-mn.js (new files), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for MN, guide names, GUIDE_STATE_RE, RTT_NOINDEX for
  new event pages), worker/test/*mn* (new files), docs/weekend-cities/*-mn.md, docs/minnesota-regions.md,
  .github/workflows/worker.yml (test names)
- Status: started (split from data)
