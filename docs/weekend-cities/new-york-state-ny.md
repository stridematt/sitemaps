# New York State: state guide and this-weekend page

Built Dec 10 2026 under the state autopilot, New York pass 2 ([state-autopilot.md](../state-autopilot.md); split and status in
[new-york-regions.md](../new-york-regions.md)).

- Guide: `/new-york-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ny/reg_nys.py`;
  cards in `tools/regions/ny/ev_ny2.py`, built from the event pages and rechecked on each host's page, `tools/regions/ny/recheck2.json`).
  It holds Rochester, Albany and the Capital Region, Utica, Rome and New Hartford, Binghamton and Endicott, Ithaca, Elmira and Morrisville,
  plus six reused leads of the other New York guides (Jones Beach, the Bronx Zoo, LEGOLAND, Lights on the Lake, the Gingerbread Gallery and
  Poinsettias After Dark).
- Weekend page: `/new-york-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-york-state-ny.js`, test
  `worker/test/wk-city-new-york-state-ny.test.mjs`. It pools all six other New York guides; the New York City and Buffalo weekend pages rank on
  their own, so their events (and this guide's reused Buffalo card) are left to them (`wkLeave`). Capped at the 50 biggest events (`poolTop`).
- Placeholder base `/christmas-events/new-york-state-ny` (a `gone` D1 row joined to the guide by place `US-NY/new-york-state`). The key is not
  `new-york`: `/christmas-events/new-york-ny` is New York City's own base.
- Search Console: the title names "New York State". The guide leads with Bright Nights at the Utica Zoo (`landmark` "Utica Zoo Bright Nights");
  the weekend page with the Christmas Village at Cider Mill in Endicott. The Utica Polar Express (its event and ride pages rank), the Broome
  County Festival of Lights (its page ranks with clicks) and the other guides' leads stay out of the description (`guideSkip`).
- SQL: `tools/regions/ny/ny-pass2.sql` (merge first, then the guide row and listings, then the free flags).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ny`) runs before the PR, the phone check on the live pages.
