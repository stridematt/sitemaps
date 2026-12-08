# Durham this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/durham-nc.js`. Test: `worker/test/wk-city-durham-nc.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/north-carolina-events/durham/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/durham-nc`.
- State guide `/christmas-events/north-carolina`. Christmas Live hub `durham-nc` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Downtown 9, South Durham and Southpoint 3, North 2, East 2, Duke and the West 1, Southwest 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "durham christmas parade 2026" (335), "festibull of lights durham nc" (109), "durham tower lighting 2026" (88). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the FestiBull of Lights. **Matt to confirm.**
- `around`: the getting-around note with GoDurham.

**5. FareHarbor** (database first): 15 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-durham-nc.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/durham-nc", "/north-carolina-events/durham/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
