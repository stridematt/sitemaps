# New Orleans this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/new-orleans-la.js`. Test: `worker/test/wk-city-new-orleans-la.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/louisiana-events/new-orleans/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/new-orleans-la`.
- State guide `/christmas-events/louisiana`. Christmas Live hub `new-orleans-la` (2 posts on the globe).
- Trains (`rtt_trains`, season 2026): 5 rides within 100 miles, on the New Orleans TR_METROS page.

**2. Areas from the guide's own data.** 29 JSON-LD Events on the live guide, counted by ZIP: French Quarter and CBD 12, Mid City and City Park 5, Metairie and Kenner 4, Uptown 3, Bywater and the East 2, the River Parishes 2, the West Bank 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express new orleans" (2,866), "polar express new orleans 2026" (663), "christmas train new orleans" (54). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express train ride in New Orleans. **Matt to confirm.**
- `around`: the getting-around note with the streetcars, RTA and the Algiers ferry.

**5. FareHarbor** (database first): 4 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-new-orleans-la.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/new-orleans-la", "/louisiana-events/new-orleans/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
