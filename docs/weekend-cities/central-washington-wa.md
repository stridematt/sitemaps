# Leavenworth and Central Washington: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[washington-regions.md](../washington-regions.md)).

- Guide: `/washington-events/central-washington/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wa/reg_cw.py`; cards in
  `tools/regions/wa/ev_wa_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/wa/recheck.json`).
- Weekend page: `/washington-events/central-washington/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/central-washington-wa.js` (written by `tools/regions/wa/mk_wk.py`),
  test `worker/test/wk-city-central-washington-wa.test.mjs`.
- Placeholder base `/christmas-events/central-washington-wa` (a `gone` D1 row joined to the guide by place `US-WA/central-washington`; the key is not a town slug).
- Search Console: the title names "Leavenworth". The guide leads with Christmastown at the Festhalle; the Village of Lights keeps its own query (its event page ranks 7.3 with clicks); the weekend page leads with Leavenworth Village Voices (December 12).
- SQL: `tools/regions/wa/wa-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py wa`) passed 10 of 11 before the PR, the
  phone check runs on the live pages.
- "-wa" is also Western Australia: only the listed Washington towns move, and the Christmas Live chips leave out Perth and the rest.
