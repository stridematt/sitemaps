# Claim: state guide build speed (Arizona first)
- Agent/session: state guide perf agent
- Branch: perf/state-guide-build
- Started: 2026-12-13 11:50 PM Pacific
- Scope: the state guides' cold build (pool counts, link rewrites, guard checks, data file loading)
- Files I will change: worker/src/index.js (guardedLinks, redirectLinks, guideLive, wkPoolOthers, wkPoolCountsLoad, flagshipWarm and the flagship sharedPage call), worker/test/stateperf.test.mjs, .github/workflows/worker.yml (one test line)
- Files I will regenerate: none
- Overlap: perf/flagship-guide-memory claims guardedLinks, redirectLinks, wkPoolCountsLoad and guideLive too; whichever merges second rebases on the other
- Status: PR #1227
