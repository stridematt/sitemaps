# Claim: New Hampshire (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL (east agent: New Hampshire, Delaware, Rhode Island, West Virginia, Maine and Vermont, one PR each)
- Branch: nh/pass1 (worktree /home/claude/sitemaps-east1)
- Started: 2026-12-10 afternoon Pacific (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every New Hampshire town page (`/christmas-events/<town>-nh`) and `/christmas-events/new-hampshire`, docs/state-autopilot.md steps 1 to 9. No publishing.
- Files: tools/regions/nh/*, docs/new-hampshire-regions.md, docs/weekend-cities/new-hampshire-nh.md, worker/src/wk-cities/new-hampshire-nh.js (new), worker/src/wk-cities/index.js (my lines, last),
  worker/src/flagship-pages.js (one line), worker/src/index.js (guardMerge block for NH), worker/test/nhredirects.test.mjs and wk-city-new-hampshire-nh.test.mjs (new), .github/workflows/worker.yml (test name)
- Status: split, import, recheck, build and gate done Dec 10 (gate 10 of 11); PR #1075 open; waiting for Matt to merge and run tools/regions/nh/nh-all.sql, then the coordinator publishes
