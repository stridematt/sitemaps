# Claim: Wisconsin pass 2 (state guide and every leftover town)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: wi/finish
- Worktree: /home/claude/sitemaps-wi-fin
- Started: 2026-12-10 Pacific (afternoon)
- Scope: the Wisconsin state guide `/wisconsin-events/best-christmas-activities` (pool weekend page, region finder), the leftover
  town pages (eau-claire, baraboo, hudson, hammond, la-crosse, kenosha, racine, watertown, beaver-dam) and `/christmas-events/wisconsin`.
- Files I will change: tools/regions/wi/*, worker/src/wk-cities/wisconsin-wi.js (new), worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (one new guardMerge block for WI pass 2, guide name), worker/test/wk-city-wisconsin-wi.test.mjs,
  worker/test/wiredirects.test.mjs, docs/weekend-cities/wisconsin-wi.md, docs/wisconsin-regions.md, .github/workflows/worker.yml
- Status: built Dec 10: state guide (32 cards), weekend settings, guarded merge, wi-pass2.sql, gate 10 of 11 (phone after publishing). PR open; publishing waits for Matt's merge and SQL (the coordinator publishes).
