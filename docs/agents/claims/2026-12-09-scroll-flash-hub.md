# Claim: stop the flashing on scroll on /christmas-events-for-kids (mobile first)
- Agent/session: https://claude.ai/code/session_01Y5NcmQx6SoVqieyMhrEXVo
- Branch: ux/scroll-flash-hub
- Started: 2026-12-09 09:10, Pacific
- Scope: the section rail (city, event and hub copies), the notification bell's header docking, the FareHarbor link tagger
- Files I will change: worker/src/index.js (MD_RAIL, MD_RAIL_EV, MD_RAIL_HUB), worker/src/bell/bell.js (+ rebuilt bell-assets.js), worker/src/trains.js (TR_FH_TRACK), worker/test/scrollflash.test.mjs, .github/workflows/worker.yml (test list)
- Files I will regenerate: none
- Status: PR (opening)
