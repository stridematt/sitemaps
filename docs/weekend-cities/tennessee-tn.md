# Tennessee: state guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[tennessee-regions.md](../tennessee-regions.md)).

- Guide: `/tennessee-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/tn/reg_tn.py`; cards in
  `tools/regions/tn/ev_tn_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/tn/recheck.json`).
- Weekend page: `/tennessee-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/tennessee-tn.js`, test
  `worker/test/wk-city-tennessee-tn.test.mjs`. It pools the Knoxville guide; Nashville's and Memphis's weekend pages rank on their own, so
  their events (and this guide's reused Nashville, Lebanon and Memphis cards) are left to them (`wkLeave`). Capped at the 50 biggest events (`poolTop`).
- Placeholder base `/christmas-events/tennessee-tn` (a `gone` D1 row joined to the guide by place `US-TN/tennessee`; the key is not a town slug).
- Search Console: the title names "Tennessee". The guide leads with the Chattanooga Zoo's Asian Lantern Festival (its event page sits at 8.6 with 2 clicks);
  the weekend page leads with Clarksville's Drive Thru Christmas Light Show. The North Pole Limited, the Dancing Lights of Christmas, Starry Nights and
  Christmas on the Cumberland rank on their own pages and stay out of the description (`guideSkip`).
- SQL: `tools/regions/tn/tn-all.sql` (merge first, then the guide row and the card fixes; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py tn`) runs before the PR, the phone check on the live pages.
