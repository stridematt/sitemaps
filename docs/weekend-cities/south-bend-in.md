# South Bend this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/south-bend-in.js`. Test: `worker/test/wk-city-south-bend-in.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/indiana-events/south-bend/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/south-bend-in`.
- State guide `/christmas-events/indiana`. Christmas Live hub `south-bend-in` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): metro "south-bend": 7 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR).

**2. Areas from the guide's own data.** 14 JSON-LD Events on the live guide, counted by ZIP: Downtown South Bend 8 with the 4 that have no ZIP, Notre Dame 1, Lakeville and North Liberty 3 with no ZIP, the South Side 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express south bend" (45, 6 clicks), "south bend christmas events" (35), "lights on the diamond south bend" (11). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Holiday Lights on the Diamond at Four Winds Field. **Matt to confirm.**
- `around`: the getting-around note with downtown South Bend is compact, with Four Winds Field, the Morris Performing Ar.

**5. FareHarbor** (database first): 2 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-south-bend-in.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/south-bend-in", "/indiana-events/south-bend/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
