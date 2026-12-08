# Kansas City this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/kansas-city-mo.js`. Test: `worker/test/wk-city-kansas-city-mo.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/missouri-events/kansas-city/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/kansas-city-mo`.
- State guide `/christmas-events/missouri`. Christmas Live hub `kansas-city-mo` (8 posts on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 35 JSON-LD Events on the live guide, counted by ZIP: Crown Center and Downtown 15 (5 without a ZIP), South KC 8, the Northland 6, the Kansas side 3, Lee's Summit and the East 2, the Plaza 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express kansas city" (556), "polar express train ride kansas city" (349), "union station kansas city christmas 2026" (159), "christmas train kansas city" (96). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Holiday Reflections at Union Station. **Matt to confirm.**
- `around`: the getting-around note with the KC Streetcar.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-kansas-city-mo.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/kansas-city-mo", "/missouri-events/kansas-city/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
