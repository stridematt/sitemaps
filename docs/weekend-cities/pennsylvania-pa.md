# Pennsylvania: state guide and this-weekend page

Built Dec 10 2026, Pennsylvania pass 2 (state autopilot; [pennsylvania-regions.md](../pennsylvania-regions.md), "Pass 2").

- Guide: `/pennsylvania-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/pa/reg_pa.py`, with the region finder from `regions_nav.apply` and `R['nav']`; cards from `pick2('pa')`).
- Its own towns: Greensburg, Latrobe, Laughlintown, Washington, New Castle, Ellwood City, Pulaski, Ambridge, Monaca, Kittanning, Lock Haven,
  Altoona and Bernville (Reading). Pottsville, Reading, Erie, Meadville and Scranton town pages come here too; their events are over.
- 30 cards (7 free): 17 own, two new event pages (RTT-0099260 Holiday Lights on the Lake at Lakemont Park, RTT-0099261 Koziar's Christmas
  Village, both in `RTT_NOINDEX`), and the biggest events of the other six guides (Zoo Lights, Kennywood, the Philadelphia Christmas
  Village, Morris Arboretum, Ironstone Ranch, Longwood, Elmwood Park Zoo, Christkindlmarkt, Coca-Cola Park, Candylane, Hershey Gardens).
- Weekend page: `/pennsylvania-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/pennsylvania-pa.js`
  (`pool` of the six guides, `poolTop: 50`, `wkLeave` for the Philadelphia and Lancaster weekend pages, which rank on their own), test
  `worker/test/wk-city-pennsylvania-pa.test.mjs`. Areas: Pittsburgh and the West, Central Pennsylvania, Lancaster and Reading,
  Philadelphia and the East.
- Placeholder base `/christmas-events/pennsylvania-pa` (place `US-PA/pennsylvania`). `state` in the settings stays the old state page
  (`/christmas-events/pennsylvania`), never the state guide (the Missouri lesson).
- Search Console (28 days to Dec 10): `/christmas-events/pennsylvania` 403 impressions and 16 clicks; Altoona's town page 1,371,
  Scranton 489, Reading 450. The guide leads with Koziar's Christmas Village (only on this page), the weekend page with Overly's Country
  Christmas; the other guides' leads are in `guideSkip`.
- Redirects: the leftover town pages and `/christmas-events/pennsylvania` come here through the pass 2 `guardMerge` block.
- SQL: `tools/regions/pa/pa-pass2.sql`.
