# Ohio: state guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[ohio-regions.md](../ohio-regions.md)).

- Guide: `/ohio-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/oh/reg_oh.py`; cards in
  `tools/regions/oh/ev_oh_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/oh/recheck.json`).
- Weekend page: `/ohio-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/ohio-oh.js`, test
  `worker/test/wk-city-ohio-oh.test.mjs`. It pools the four city guides; the Columbus, Cincinnati and Akron weekend pages rank on their own, so
  their events (and this guide's reused Columbus Zoo, Cincinnati Zoo, Akron Zoo and Castle Noel cards) are left to them (`wkLeave`). Cleveland's
  is pooled. Capped at the 50 biggest events (`poolTop`).
- Placeholder base `/christmas-events/ohio-oh` (a `gone` D1 row joined to the guide by place `US-OH/ohio`; the key is not a town slug).
- Search Console: the title names "Ohio". The guide leads with Lights Before Christmas at the Toledo Zoo (its event page sits at 8.2 with 11
  clicks); the weekend page leads with Christmas at Kingwood in Mansfield. The city guides' zoo light shows and Castle Noel are cards here but stay
  out of the description (`guideSkip`).
- SQL: `tools/regions/oh/oh-all.sql` (merge first, then the guide row and the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py oh`) runs before the PR, the phone check on the live pages.

## Pass 2 (Dec 10 2026)

Dayton and Toledo moved to region guides of their own ([dayton-area-oh.md](dayton-area-oh.md), [toledo-area-oh.md](toledo-area-oh.md)). The state
guide keeps Mansfield, Youngstown, Burton, Marietta, New Philadelphia, Lancaster and Rock Creek, plus the biggest events of all six Ohio guides
(the Dayton and Toledo leads are reused cards). It now leads with Christmas at Kingwood (the guide) and Memories of Christmas Past (the weekend
page, `wkLandmark` "Youngstown Memories of Christmas Past"); Lights Before Christmas, A Carillon Christmas, Clifton Mill, the Manor House and
Woodland Lights are in `guideSkip`. The weekend pool takes in the two new region bases (six guides).
