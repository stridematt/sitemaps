# Madison and Dane County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Wisconsin pass 1 ([state-autopilot.md](../state-autopilot.md);
split and status in [wisconsin-regions.md](../wisconsin-regions.md)).

- Guide: `/wisconsin-events/madison/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wi/reg_md.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/wi/recheck.json`).
- Weekend page: `/wisconsin-events/madison/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/madison-wi.js` (written by `tools/regions/wi/mk_wk.py`),
  test `worker/test/wk-city-madison-wi.test.mjs` (fixture `worker/test/lib/wifixture.mjs`).
- Base `/christmas-events/madison-wi`: the old town page, which the merge SQL makes `gone`; the guide row reuses its place `US-WI/madison`, so
  `MOVES` joins them as for a city guide (the California Long Beach pattern: the merge runs before the guide row in the one SQL file).
- Search Console (28 days to Dec 9 2026): the Madison town page (2,741 impressions, 150 clicks in 28 days), Zoo Lights (577), Santa on State (213), Cabela&rsquo;s Santa (349). Titles use "Madison". The guide leads with Vilas Zoo Lights (the Henry Vilas Zoo Lights card); the weekend page leads with Olbrich Holiday Express.
- SQL: `tools/regions/wi/wi-pass1.sql` (the merge first, then the region rows and the free flags; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py wi`) passed 10 of 11 before the PR (the phone check runs on the live pages). Event pages stay noindex.
