# Claim: North Carolina (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: nc/pass1-state (one pass: 57 town pages, 444 live event pages)
- Started: 2026-12-09 Pacific
- Scope: every North Carolina town page and live event page: region guides, suburb cards on the Raleigh, Charlotte,
  Durham, Greensboro and Winston-Salem city guides, the state guide /north-carolina-events/best-christmas-activities and
  its weekend page, and the merge of the town pages (docs/north-carolina-regions.md)
- Files I will change: tools/regions/nc/*, worker/src/wk-cities/*-nc.js (new region and state files only),
  worker/src/wk-cities/index.js, worker/src/flagship-pages.js, worker/src/index.js (guardMerge for NC, guide names,
  GUIDE_STATE_RE, RTT_NOINDEX for new event pages), worker/test/*-nc*, docs/weekend-cities/*-nc.md (new files only),
  docs/north-carolina-regions.md
- Files I will regenerate: none in tools/ce/out
- Status: done Dec 9 (PR #976 merged and SQL run; guides published; follow-up PR for the state H1 and phone.json)
