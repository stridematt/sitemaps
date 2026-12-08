# Boston this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/boston-ma.js`. Test: `worker/test/wk-city-boston-ma.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/massachusetts-events/boston/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/boston-ma`.
- State guide `/christmas-events/massachusetts`. Christmas Live hub `boston-ma` (2 posts on the globe).
- Trains (`rtt_trains`, season 2026): TR_METROS page "boston" exists.

**2. Areas from the guide's own data.** 24 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Seaport 6 (1 without a ZIP), Back Bay and the South End 6, South of Boston 4, Dorchester, Southie and JP 3, Cambridge 2, North of Boston 2, West Suburbs 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express boston" (669), "boston tree lighting 2026" (196), "boston common tree lighting 2026" (163), "polar express train ride boston" (100), "snowport boston". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Snowport in the Seaport (the Common's tree lighting was Dec 4). **Matt to confirm.**
- `around`: the getting-around note with the MBTA.

**5. FareHarbor** (database first): 7 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-boston-ma.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/boston-ma", "/massachusetts-events/boston/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
