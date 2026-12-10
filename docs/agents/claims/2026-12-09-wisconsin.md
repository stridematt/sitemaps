# Claim: Wisconsin (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: wi/pass1 (pass 1); pass 2 gets its own branch
- Worktree: /home/claude/sitemaps-wi (other state agents use their own worktrees)
- Started: 2026-12-09 Pacific (evening)
- Scope: every Wisconsin town page (42 live, `place_id LIKE 'US-WI/%'`), split in docs/wisconsin-regions.md.
- Files I will change: tools/regions/wi/*, worker/src/wk-cities/*-wi.js (new region files only; milwaukee-wi.js untouched),
  worker/src/wk-cities/index.js, worker/src/flagship-pages.js, worker/src/index.js (guardMerge for WI, guide names,
  GUIDE_STATE_RE, RTT_NOINDEX for new event pages), worker/test/*-wi* (new files only), docs/weekend-cities/*-wi.md
  (new region files only), docs/wisconsin-regions.md, .github/workflows/worker.yml (test names)
- Status: pass 1 built Dec 9 (three region guides, Milwaukee suburb cards, merge of 33 town pages; gate 10 of 11); PR #1005 open, waiting for Matt to merge and run tools/regions/wi/wi-pass1.sql. Publishing, live and phone checks after that. Pass 2 (state guide) not started.
