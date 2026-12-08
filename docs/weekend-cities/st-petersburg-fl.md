# St. Petersburg this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/st-petersburg-fl.js`. Test: `worker/test/wk-city-st-petersburg-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/st-petersburg/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/st-petersburg-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `st-petersburg-fl` (7 posts on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 38 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Old Northeast 12 (3 without a ZIP), South St. Pete 7, West St. Pete and Gulfport 6, the Gulf Beaches 6, Clearwater and Largo 3, Tampa 3, Northeast 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "st pete christmas parade 2026" (448), "st pete santa parade" (258), "st pete tree lighting" (190), "st pete boat parade" (56). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `short` is St. Pete, as people type it.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Enchant St. Petersburg (the boat parades lead the demand list). **Matt to confirm.**
- `around`: the getting-around note with PSTA, the Looper and the SunRunner.

**5. FareHarbor** (database first): 22 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-st-petersburg-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/st-petersburg-fl", "/florida-events/st-petersburg/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
