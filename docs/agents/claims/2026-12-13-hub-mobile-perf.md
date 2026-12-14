# Claim: events hub mobile speed (PageSpeed / Core Web Vitals)
- Agent/session: Claude Code subagent, hub mobile perf
- Branch: perf/hub-mobile
- Started: 2026-12-13 23:30 Pacific
- Scope: /christmas-events-for-kids (and the same night hero script on /christmas-train-rides)
- Files I will change: worker/src/hubperf.js (new), worker/src/index.js (one call in the hub block, one import), worker/src/trains.js (night script and its CSS), worker/test/hubperf.test.mjs (new), worker/test/test.mjs, .github/workflows/worker.yml (runs the new test)
- Files I will regenerate: none
- Status: PR #1225
