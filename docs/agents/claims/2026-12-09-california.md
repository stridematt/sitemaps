# Claim: California (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: ca/pass1-socal (pass 1); later passes get their own branches
- Started: 2026-12-09 Pacific
- Scope: every California town page, in three passes (docs/california-regions.md). Pass 1: seven Southern California
  region guides, suburb cards on the Los Angeles and Riverside city guides, the merge of 108 town pages.
- Files I will change: tools/regions/ca/*, tools/regions/ev_import_state.py, tools/regions/mk_merge_sql.py,
  worker/src/wk-cities/*-ca.js (new region files only), worker/src/wk-cities/index.js, worker/src/flagship-pages.js,
  worker/src/index.js (guardMerge for CA, guide names, GUIDE_STATE_RE), worker/test/*-ca*, worker/test/lib/cafixture.mjs,
  docs/weekend-cities/*-ca.md (new region files only), docs/california-regions.md
- Status: done Dec 9 (passes 1 to 3 live). Open: the state weekend page size (8 MB)
