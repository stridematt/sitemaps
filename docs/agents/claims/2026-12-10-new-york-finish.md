# Claim: New York finish (state autopilot, pass 2)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: ny/finish (worktree /home/claude/sitemaps-ny-fin)
- Started: 2026-12-10 (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every live New York town page left after pass 1 (upstate: Albany, Rochester, Utica, Binghamton and the rest): region
  guides where a cluster has the events, suburb cards on the Syracuse and Buffalo city guides, the New York state guide
  (`/new-york-events/best-christmas-activities`, pool weekend page, region finder) for the rest, guarded merge, one SQL file,
  gate, one PR. No publishing (the coordinator publishes after Matt's SQL).
- Files I will change: tools/regions/ny/*, worker/src/wk-cities/*-ny.js, worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (the New York guardMerge block, guide names, RTT_GUARD_FALLBACK,
  RTT_NOINDEX for new event pages), worker/test/*ny*, docs/weekend-cities/*-ny.md, docs/new-york-regions.md,
  .github/workflows/worker.yml (test names)
- Status: built Dec 10 (split, import, recheck, state guide, Syracuse and Buffalo suburb cards, weekend settings, guarded merge,
  ny-pass2.sql, gate 10 of 11); PR open, waiting for Matt's merge and SQL, then publishing by the coordinator.
