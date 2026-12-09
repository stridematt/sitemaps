# Southeastern Massachusetts: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[massachusetts-regions.md](../massachusetts-regions.md)).

- Guide: `/massachusetts-events/southeastern-massachusetts/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ma/reg_se.py`; cards in
  `tools/regions/ma/ev_ma_all.py`, every fact from the host's page, notes in `tools/regions/ma/ma-notes.md`).
- Weekend page: `/massachusetts-events/southeastern-massachusetts/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/southeastern-massachusetts-ma.js` (written by `tools/regions/ma/mk_wk.py`),
  test `worker/test/wk-city-southeastern-massachusetts-ma.test.mjs`.
- Placeholder base `/christmas-events/southeastern-massachusetts-ma` (a `gone` D1 row joined to the guide by place `US-MA/southeastern-massachusetts`).
- Search Console: titles use "Attleboro", how the area is searched. The guide leads with La Salette; the weekend page leads with
  breakfast with Santa at Buttonwood Park Zoo, so the two snippets name different events first.
- SQL: `tools/regions/ma/ma-all.sql` (region rows, fixes and the merge, one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ma`) passed before the PR.
