# Claim: North Dakota (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL (plains1: Nebraska, North Dakota, North Dakota, Montana, Wyoming)
- Branch: nd/pass1 (worktree /home/claude/sitemaps-plains1)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every North Dakota town page: one state guide, weekend settings, guarded merge, one SQL file, gate, one PR. No
  publishing before Matt merges and runs the SQL. The /north-dakota-events collection does not exist yet (coordinator).
- Files I will change: tools/regions/nd/*, worker/src/wk-cities/north-dakota-nd.js, worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge block for ND), worker/test/*nd*, docs/weekend-cities/north-dakota-nd.md,
  docs/north-dakota-regions.md, .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, state guide, weekend settings, guarded merge, nd-all.sql, gate 10 of 11); PR open,
  waiting for merge and SQL. Publishing after the SQL (coordinator).
