# New Mexico (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[new-mexico-regions.md](../new-mexico-regions.md)).

- Guide: `/new-mexico-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nm/reg_nm.py`;
  cards in `tools/regions/nm/ev_nm_all.py`: Santa Fe, Las Cruces and Mesilla, Los Alamos and Carlsbad, plus River of Lights and four Santa Fe events
  that the Albuquerque guide also carries, rechecked on their hosts). 16 cards.
- Weekend page: `/new-mexico-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-mexico-nm.js` (written by
  `tools/regions/nm/mk_wk.py`), test `worker/test/wk-city-new-mexico-nm.test.mjs`. It pools the Albuquerque guide (`pool`, `poolTop: 50`); the Albuquerque
  weekend pages rank below 10 (357 impressions at 10.2 and 360 at 14.6 in the 28 days to Dec 10), so no `wkLeave`.
- Placeholder base `/christmas-events/new-mexico-nm` (a `gone` D1 row joined to the guide by place `US-NM/new-mexico`).
- Search Console: the title names "New Mexico". The guide leads with Christmas on the Pecos in Carlsbad; the weekend page with Las Posadas on the Santa Fe
  Plaza; River of Lights, the Twinkle Light Parade, the Luminaria Tour and the train rides keep their own pages (`guideSkip`).
- SQL: `tools/regions/nm/nm-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
