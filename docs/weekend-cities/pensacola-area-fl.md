# Pensacola and the Emerald Coast: region guide and this-weekend page

Built Dec 10 2026, Florida pass 2 (Matt approved at 18:05 PT; [florida-regions.md](../florida-regions.md), "Pass 2").

- Guide: `/florida-events/pensacola/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/fl/reg_pns.py`; cards from `tools/regions/fl/ev_fin_all.py`, `pick('pensacola-area')`). 17 cards on December 11. No new event pages.
- Weekend page: `/florida-events/pensacola/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/pensacola-area-fl.js`, test
  `worker/test/wk-city-pensacola-area-fl.test.mjs` (fixture in `test/lib/flfixture.mjs`).
- Placeholder base `/christmas-events/pensacola-area-fl` (a `gone` D1 row joined to the guide by place `US-FL/pensacola-area`; the key is not a town slug).
- Head terms and leads: see the R comment in `tools/regions/fl/reg_pns.py` and docs/florida-regions.md "Pass 2".
- Redirects: its town pages go here through the Florida finish `guardMerge` block once the guide answers 200; until then they keep going
  to the state guide (`RTT_GUARD_FALLBACK`). The Florida state weekend page pools this guide.
- SQL: `tools/regions/fl/fl-pass2.sql`.
