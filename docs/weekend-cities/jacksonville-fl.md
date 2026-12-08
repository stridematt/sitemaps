# Jacksonville this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/jacksonville-fl.js`. Test: `worker/test/wk-city-jacksonville-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/jacksonville/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/jacksonville-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `jacksonville-fl` (9 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 31 JSON-LD Events on the live guide, counted by ZIP: Downtown and San Marco 8 (1 without a ZIP), Riverside and Avondale 7, Arlington and the Southside 6, St. Augustine 3, the Beaches 3, Northside 2, Amelia Island 2.
`hood()`: San Marco and the Southbank apart from downtown. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "glowing gardens jacksonville" (188), "polar express jacksonville fl" (122), "polar express train ride jacksonville fl" (114), "gingerbread extravaganza jacksonville" (21). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: St. Augustine's Nights of Lights (about an hour away, the region's best-known Christmas outing). **Matt to confirm.**
- `around`: the getting-around note with JTA.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-jacksonville-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/jacksonville-fl", "/florida-events/jacksonville/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
