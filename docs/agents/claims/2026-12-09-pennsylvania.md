# Claim: Pennsylvania (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: pa/pass1 (pass 1, the east); pass 2 gets its own branch (pa/pass2-...)
- Worktree: /home/claude/sitemaps-pa (other state agents use their own worktrees)
- Started: 2026-12-09 Pacific
- Scope: every Pennsylvania town page (56, not counting the Panama page that ends in -pa), in two passes
  (docs/pennsylvania-regions.md). Pass 1: Bucks County, West Chester and the Philadelphia suburbs, the Lehigh Valley.
  Pass 2: Harrisburg, Hershey and York; Pittsburgh and Lancaster suburb cards; the state guide and /christmas-events/pennsylvania.
- Files I will change: tools/regions/pa/*, worker/src/wk-cities/*-pa.js (new region files only), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge for PA, guide names, GUIDE_STATE_RE), worker/test/*-pa*,
  worker/test/lib/pafixture.mjs, docs/weekend-cities/*-pa.md (new region files only), docs/pennsylvania-regions.md,
  .github/workflows/worker.yml (one test name)
- Files I will regenerate: none outside tools/regions/pa/
- Status: working. Split written; every-event import waits on downloading the event pages (see pennsylvania-regions.md)
