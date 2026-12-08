# Indianapolis this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/indianapolis-in.js`. Test: `worker/test/wk-city-indianapolis-in.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/indiana-events/indianapolis/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/indianapolis-in`.
- State guide `/christmas-events/indiana`. Christmas Live hub `indianapolis-in` (11 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 30 JSON-LD Events on the live guide, counted by ZIP: Midtown and Broad Ripple 10, Hamilton County 6, Downtown 5, the North Side 3, Fountain Square and the South Side 3, the Zoo and the West Side 1, Beyond 2 (Danville, Shelbyville).
`hood()`: Carmel and Westfield apart from Fishers and Noblesville. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas events indianapolis 2026" (7), "christmas at the zoo indianapolis 2026", "circle of lights", "yuletide indianapolis", "breakfast with santa indianapolis zoo". Few searches yet: the names follow the guide's best-known events. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas at the Zoo. **Matt to confirm.**
- `around`: the getting-around note with IndyGo.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-indianapolis-in.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/indianapolis-in", "/indiana-events/indianapolis/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
