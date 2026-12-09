# Claim: Massachusetts (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: ma/state
- Started: 2026-12-09 Pacific
- Scope: 7 Massachusetts guides (6 regions and the state guide), suburb cards on the Boston city guide, the merge of 88
  town pages. Split in docs/massachusetts-regions.md.
- Files I will change: tools/regions/ma/*, worker/src/wk-cities/*-ma.js, worker/src/wk-cities/index.js,
  worker/src/flagship-pages.js, worker/src/index.js (guardMerge for MA, guide names, RTT_NOINDEX for new event pages),
  worker/test/*-ma*, docs/weekend-cities/*-ma.md
- Status: done Dec 9 (#942, #944, #948, #953; runbook learnings in docs/state-autopilot.md section 9). Open: Boston guide CLS 0.10, state guide 11px weekend label.
