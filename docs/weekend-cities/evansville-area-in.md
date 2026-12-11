# Evansville: city guide and this-weekend page

Built Dec 10 2026, Indiana pass 3 (Matt approved a guide of its own at 18:43; [indiana-regions.md](../indiana-regions.md), "Pass 3").

- Guide: `/indiana-events/evansville/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/in/reg_ev.py`; cards from `tools/regions/in/ev_in_all.py`, `pick('ev')`).
- 8 cards (2 free) from December 11, under the 12-card line; built on Matt's decision and the town page's search demand
  (720 impressions, 26 clicks in 28 days). No new event pages. Times are Central.
- Weekend page: `/indiana-events/evansville/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/evansville-area-in.js`,
  test `worker/test/wk-city-evansville-area-in.test.mjs` (fixture in `test/lib/infixture.mjs`). Areas by ZIP: Downtown and the
  riverfront (47708, 47713); Around Evansville.
- Placeholder base `/christmas-events/evansville-area-in` (a `gone` D1 row joined to the guide by place `US-IN/evansville-area`).
- Search Console: the guide leads with Ritzy's Fantasy of Lights, the weekend page with Santa Land.
- Redirects: `/christmas-events/evansville-in` goes here through the Indiana `guardMerge` block once the guide answers 200; until then
  it keeps going to the state guide (`RTT_GUARD_FALLBACK`). The Indiana state weekend page pools this guide.
- SQL: `tools/regions/in/in-pass3.sql`.
