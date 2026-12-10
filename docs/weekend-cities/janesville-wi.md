# Janesville, Beloit and Lake Geneva: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Wisconsin pass 1 ([state-autopilot.md](../state-autopilot.md);
split and status in [wisconsin-regions.md](../wisconsin-regions.md)).

- Guide: `/wisconsin-events/janesville/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wi/reg_jv.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/wi/recheck.json`).
- Weekend page: `/wisconsin-events/janesville/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/janesville-wi.js` (written by `tools/regions/wi/mk_wk.py`),
  test `worker/test/wk-city-janesville-wi.test.mjs` (fixture `worker/test/lib/wifixture.mjs`).
- Base `/christmas-events/janesville-wi`: the old town page, which the merge SQL makes `gone`; the guide row reuses its place `US-WI/janesville`, so
  `MOVES` joins them as for a city guide (the California Long Beach pattern: the merge runs before the guide row in the one SQL file).
- Search Console (28 days to Dec 9 2026): Home Run Holiday Lights (1,777), "janesville christmas lights" (201), past parades in Lake Geneva, Beloit and Edgerton. Titles use "Janesville". The guide leads with Rotary Gardens Lights (the Rotary Botanical Gardens Holiday Light Show card); the weekend page leads with Home Run Holiday Lights.
- SQL: `tools/regions/wi/wi-pass1.sql` (the merge first, then the region rows and the free flags; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py wi`) passed 10 of 11 before the PR (the phone check runs on the live pages). Event pages stay noindex.
