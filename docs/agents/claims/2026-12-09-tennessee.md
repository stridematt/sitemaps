# Claim: Tennessee state guides (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: tn/pass1 (worktree /home/claude/sitemaps-tn)
- Started: 2026-12-09 evening, Pacific
- Scope: Tennessee. Region guides, existing TN city flagships' new cards, the state guide
  /tennessee-events/best-christmas-activities with its pool weekend page, and the /christmas-events/tennessee merge.
- Files I will change: tools/regions/tn/*, docs/tennessee-regions.md, docs/weekend-cities/*-tn.md,
  worker/src/wk-cities/*-tn.js, worker/test/wk-city-*-tn.test.mjs, worker/test/tnredirects.test.mjs,
  worker/test/lib/tnfixture.mjs, one line each in worker/src/wk-cities/index.js and worker/src/flagship-pages.js,
  TN entries in worker/src/index.js (RTT_NOINDEX, guardMerge, GUIDE_STATE_RE, VA_GUIDE_NAMES), .github/workflows/worker.yml (test lines)
- Files I will regenerate: tools/regions/tn/tn-all.sql
- Status: PR open (steps 1 to 9 done Dec 9: split, import, host recheck, state guide, Nashville and Memphis suburb cards, weekend settings, guarded merge, tn-all.sql, gate 10 of 11). After Matt merges and runs the SQL: publish the state guide, save the Nashville and Memphis blocks, live and phone checks.
