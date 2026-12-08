# Sarasota this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/sarasota-fl.js`. Test: `worker/test/wk-city-sarasota-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/sarasota/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/sarasota-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `sarasota-fl` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 32 JSON-LD Events on the live guide, counted by ZIP: UTC and Lakewood Ranch 11, Downtown and the Bayfront 8, Bradenton and Parrish 5, Venice 4, South Sarasota and Siesta Key 3, Beyond 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express sarasota" (204, 7 clicks), "sarasota christmas events", "sarasota christmas parade". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the North Pole Express in Parrish (the train behind the Polar Express searches). **Matt to confirm.**
- `around`: the getting-around note with the Siesta Key Breeze trolley.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-sarasota-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/sarasota-fl", "/florida-events/sarasota/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
