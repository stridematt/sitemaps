# Topeka this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/topeka-ks.js`. Test: `worker/test/wk-city-topeka-ks.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/kansas-events/topeka/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/topeka-ks`.
- State guide `/christmas-events/kansas`. Christmas Live hub `topeka-ks` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): metro "topeka" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN.

**2. Areas from the guide's own data.** 13 JSON-LD Events on the live guide, counted by ZIP: Central Topeka 6, Downtown 2, the zoo and Gage Park 2, Washburn 1, Lawrence 2 (one with no ZIP).
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "topeka christmas parade 2026" (303, not on the guide yet), "cirque du soleil topeka" (2). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Zoo Lights at the Topeka Zoo. **Matt to confirm.**
- `around`: the getting-around note with Topeka is easy to drive. Downtown and the Capitol sit along Kansas Avenue, the.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-topeka-ks.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/topeka-ks", "/kansas-events/topeka/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
