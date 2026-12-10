# Michigan: state guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Michigan pass 2 ([state-autopilot.md](../state-autopilot.md); split and status in
[michigan-regions.md](../michigan-regions.md)).

- Guide: `/michigan-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mi/reg_mi.py`;
  cards in `tools/regions/mi/ev_mi_p2.py`, built from the event pages and rechecked on each host's page, `tools/regions/mi/p2/recheck.json`).
  33 cards: 29 of its own towns (Flint, Fenton, Byron, Frankenmuth, Battle Creek, Marshall, Kalamazoo, Richland, Portage, Hickory Corners, Howell,
  Hartland, Brighton, Monroe) and Lansing's, Grand Rapids', and the two metro Detroit regions' lead light shows (reused event pages).
- Weekend page: `/michigan-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/michigan-mi.js`, test
  `worker/test/wk-city-michigan-mi.test.mjs`. It pools the Detroit, Grand Rapids and Lansing city guides and the Oakland and Macomb and Wayne County
  region guides; the Detroit, Grand Rapids and Lansing weekend pages rank on their own, so their events (and this guide's reused Comstock Park and
  Lansing cards) are left to them (`wkLeave`). Capped at the 50 biggest events (`poolTop`).
- Placeholder base `/christmas-events/michigan-mi` (a `gone` D1 row joined to the guide by place `US-MI/michigan`; the key is not a town slug).
- Search Console: the title names "Michigan" (`/christmas-events/michigan`, 498 impressions and 21 clicks in 28 days, redirects here). The guide
  leads with Christmas at Crossroads Village in Flint; the weekend page with the Gilmore Car Museum Winter Wonderland. The other guides' leads and
  the sold-out Santa trains stay out of the description (`guideSkip`).
- SQL: `tools/regions/mi/mi-pass2.sql` (merge first, then the guide row and listings, then the free flags; one file for the pass).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py mi`) runs before the PR, the phone check on the live pages.
