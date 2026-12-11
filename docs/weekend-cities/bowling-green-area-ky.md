# Bowling Green: city guide and this-weekend page

Built Dec 10 2026, Kentucky pass 3 (Matt approved a guide of its own at 18:43; [kentucky-regions.md](../kentucky-regions.md), "Pass 3").

- Guide: `/kentucky-events/bowling-green/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/ky/reg_bg.py`; cards from `tools/regions/ky/ev_ky_all.py`, `pick('bg')`).
- 7 cards (4 free) from December 11, under the 12-card line; built on Matt's decision and the town page's search demand
  (425 impressions, 13 clicks in 28 days). No new event pages. Times are Central.
- Weekend page: `/kentucky-events/bowling-green/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/bowling-green-area-ky.js`,
  test `worker/test/wk-city-bowling-green-area-ky.test.mjs` (fixture in `test/lib/kyfixture.mjs`). Areas by ZIP: Downtown (42101);
  Three Springs Road (42104, Flea Land).
- Placeholder base `/christmas-events/bowling-green-area-ky` (a `gone` D1 row joined to the guide by place `US-KY/bowling-green-area`).
- Search Console: no query names an event still ahead; the guide and the weekend page lead with the SoKY Ice Rink.
- Redirects: `/christmas-events/bowling-green-ky` goes here through the Kentucky `guardMerge` block once the guide answers 200; until
  then it keeps going to the state guide (`RTT_GUARD_FALLBACK`). The Kentucky state weekend page pools this guide.
- SQL: `tools/regions/ky/ky-pass3.sql`.
