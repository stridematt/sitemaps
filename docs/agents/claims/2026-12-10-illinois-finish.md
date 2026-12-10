# Claim: Illinois finish (state guide, downstate, every leftover town)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: il/finish (worktree /home/claude/sitemaps-il-fin)
- Started: 2026-12-10 Pacific
- Scope: pass 2 of docs/illinois-regions.md: the Illinois state guide (/illinois-events/best-christmas-activities) with its pool
  weekend page and region finder, the downstate towns, every live Illinois town page not merged in pass 1, /christmas-events/illinois.
- Files I will change: tools/regions/il/*, worker/src/wk-cities/illinois-il.js (and any new region file), worker/src/wk-cities/index.js
  (one line), worker/src/flagship-pages.js (one line), worker/src/index.js (the IL guardMerge block, guide names), worker/test/*il* (new
  files), docs/weekend-cities/*-il.md (new files), docs/illinois-regions.md, .github/workflows/worker.yml (test names)
- Status: built Dec 10: state guide (59 cards), weekend settings, guarded merge, il-pass2.sql, gate 10 of 11; PR opened. Publishing after the SQL is the coordinator's.
