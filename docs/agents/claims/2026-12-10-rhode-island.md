# Claim: Rhode Island (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL (east agent: New Hampshire, Delaware, Rhode Island, West Virginia, Maine and Vermont, one PR each)
- Branch: ri/pass1 (worktree /home/claude/sitemaps-east1)
- Started: 2026-12-10 afternoon Pacific (Matt asked at 12:17 pm PT to finish the United States today)
- Scope: every Rhode Island town page (`/christmas-events/<town>-ri`) and `/christmas-events/rhode-island`, docs/state-autopilot.md steps 1 to 9. No publishing.
- Files: tools/regions/ri/*, docs/rhode-island-regions.md, docs/weekend-cities/rhode-island-ri.md, worker/src/wk-cities/rhode-island-ri.js (new), worker/src/wk-cities/index.js (my lines, last),
  worker/src/flagship-pages.js (one line), worker/src/index.js (guardMerge block for RI), worker/test/riredirects.test.mjs and wk-city-rhode-island-ri.test.mjs (new), .github/workflows/worker.yml (test name)
- Status: split, import, recheck, build and gate done Dec 10 (gate 10 of 11); PR #1087 open; waiting for Matt to merge and run tools/regions/ri/ri-all.sql, then the coordinator publishes
