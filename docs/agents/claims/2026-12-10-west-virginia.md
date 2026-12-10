# Claim: West Virginia (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL (east agent: New Hampshire, Delaware, Rhode Island, West Virginia, Maine and Vermont, one PR each)
- Branch: wv/pass1 (worktree /home/claude/sitemaps-east1)
- Started: 2026-12-10 afternoon Pacific (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every West Virginia town page (`/christmas-events/<town>-wv`) and `/christmas-events/west-virginia`, docs/state-autopilot.md steps 1 to 9. No publishing.
- Files: tools/regions/wv/*, docs/west-virginia-regions.md, docs/weekend-cities/west-virginia-wv.md, worker/src/wk-cities/west-virginia-wv.js (new), worker/src/wk-cities/index.js (my lines, last),
  worker/src/flagship-pages.js (one line), worker/src/index.js (guardMerge block for WV), worker/test/wvredirects.test.mjs and wk-city-west-virginia-wv.test.mjs (new), .github/workflows/worker.yml (test name)
- Status: split, import, recheck, build and gate done Dec 10 (gate 10 of 11); PR #1089 open; waiting for Matt to merge and run tools/regions/wv/wv-all.sql, then the coordinator publishes
