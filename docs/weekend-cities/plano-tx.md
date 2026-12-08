# Plano this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/plano-tx.js`. Test: `worker/test/wk-city-plano-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/texas-events/plano/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/plano-tx`.
- State guide `/christmas-events/texas`. Christmas Live hub `plano-tx` (5 posts on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 34 JSON-LD Events on the live guide, counted by ZIP: Legacy and West Plano 11, Downtown and East Plano 10, Frisco 7 (1 without a ZIP), McKinney and Allen 3, The Colony, Addison and Richardson 3.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "plano christmas parade 2026" (134), "deerfield plano christmas lights" (76 and 57), "frisco christmas in the square" (77). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Deerfield Holiday Lights. **Matt to confirm.**
- `around`: the getting-around note with DART.

**5. FareHarbor** (database first): 6 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-plano-tx.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/plano-tx", "/texas-events/plano/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
