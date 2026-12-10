# Claim: Texas finish (state autopilot, passes 2 to 4 in one PR)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: tx/finish (worktree /home/claude/sitemaps-tx-fin)
- Started: 2026-12-10 Pacific
- Scope: every live Texas town page not merged in pass 1 (about 85): Houston suburbs, Austin suburbs, New Braunfels and the
  Hill Country, Waco and Bell County as region guides; the rest of the state and /christmas-events/texas on the new state guide
  /texas-events/best-christmas-activities (pool weekend page, region finder). The pass 1 strays still live in D1 (ennis,
  sachse, university-park) are closed by the merge SQL.
- Files I will change: tools/regions/tx/*, worker/src/wk-cities/*-tx.js (new files), worker/src/wk-cities/index.js (imports and
  one push line), worker/src/flagship-pages.js (Texas lines), worker/src/index.js (the Texas guardMerge block only),
  worker/test/*tx*, .github/workflows/worker.yml (test list), docs/weekend-cities/*-tx.md, docs/texas-regions.md
- Not publishing to Squarespace (the coordinator publishes after the SQL).
- Status: built Dec 10: five region guides and the state guide, weekend settings, guarded merge, tx-finish.sql, gate 10 of 11; PR #1046 open. Publishing is the coordinator's, after Matt runs the SQL.
