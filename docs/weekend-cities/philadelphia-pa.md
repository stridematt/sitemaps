# Philadelphia this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/philadelphia-pa.js`. Test: `worker/test/wk-city-philadelphia-pa.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/pennsylvania-events/philadelphia/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/philadelphia-pa`.
- State guide `/christmas-events/pennsylvania`. Christmas Live hub `philadelphia-pa` (3 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): TR_METROS page "philadelphia" exists.

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Center City and Old City 9 (4 without a ZIP), Delaware and Chester Counties 6, Bucks and Montgomery Counties 5, Fairmount and University City 3, Chestnut Hill and Northwest 2, Beyond 3 (Bethlehem, Camden, Winterthur).
`hood()`: Old City and Society Hill apart from Center City; Bucks from Montgomery; Chester from Delaware County. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express philadelphia" (109), "a philly holiday spectacular" (13), "christmas village", "luminature philadelphia zoo", "nutcracker", "tree lighting". `seo` "Philadelphia" for titles; the body says Philly. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Christmas Village by City Hall. **Matt to confirm.**
- `around`: the getting-around note with SEPTA.

**5. FareHarbor** (database first): 12 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-philadelphia-pa.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/philadelphia-pa", "/pennsylvania-events/philadelphia/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
