# Reno this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/reno-nv.js`. Test: `worker/test/wk-city-reno-nv.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/nevada-events/reno/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/reno-nv`.
- State guide `/christmas-events/nevada`. Christmas Live hub `reno-nv` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 5 rides within 100 miles: qualifies for a metro page, no TR_METROS entry yet (follow-up).

**2. Areas from the guide's own data.** 26 JSON-LD Events on the live guide, counted by ZIP: Downtown and Midtown 12, South Reno 5, Sparks 3, Carson City and Virginia City 3, Lake Tahoe and Truckee 2, Northwest 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "home for the holidays reno aces" (96, not on the guide yet), "reno christmas events" (42), "polar express reno" (18). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Train O' Lights in Virginia City. **Matt to confirm.**
- `around`: the getting-around note with RTC Washoe.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-reno-nv.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/reno-nv", "/nevada-events/reno/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
