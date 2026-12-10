# Kent and South King County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[washington-regions.md](../washington-regions.md)).

- Guide: `/washington-events/south-king-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wa/reg_sk.py`; cards in
  `tools/regions/wa/ev_wa_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/wa/recheck.json`).
- Weekend page: `/washington-events/south-king-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/south-king-county-wa.js` (written by `tools/regions/wa/mk_wk.py`),
  test `worker/test/wk-city-south-king-county-wa.test.mjs`.
- Placeholder base `/christmas-events/south-king-county-wa` (a `gone` D1 row joined to the guide by place `US-WA/south-king-county`; the key is not a town slug).
- Search Console: the title names "Kent, Auburn and Renton". The guide leads with Clam Lights at Coulon Park in Renton; the weekend page leads with Battle of the Badges in Renton (December 12).
- SQL: `tools/regions/wa/wa-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py wa`) passed 10 of 11 before the PR, the
  phone check runs on the live pages.
- "-wa" is also Western Australia: only the listed Washington towns move, and the Christmas Live chips leave out Perth and the rest.
