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
- Status: pass 1 live Dec 10 (#1005 merged, SQL run, three guides published, Milwaukee saved, live and phone checks done, gate 11 of 11). Follow-up: wi-pass1-free.sql (page_detail free flags). Pass 2 (state guide) not started.
