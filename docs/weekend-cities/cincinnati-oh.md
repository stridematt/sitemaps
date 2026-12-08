# Cincinnati this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/cincinnati-oh.js`. Test: `worker/test/wk-city-cincinnati-oh.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/ohio-events/cincinnati/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/cincinnati-oh`.
- State guide `/christmas-events/ohio`. Christmas Live hub `cincinnati-oh` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: Erlanger and Independence 7, Downtown 5, Covington and Newport 3, north and west suburbs 3, West End 2, Uptown 2, east suburbs 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express train ride cincinnati" (363) and "polar express cincinnati" (305), not on the guide; "cincinnati tree lighting 2026" (107). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the PNC Festival of Lights at the Cincinnati Zoo. **Matt to confirm.**
- `around`: the getting-around note with the Connector and Metro.

**5. FareHarbor** (database first): 10 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-cincinnati-oh.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/cincinnati-oh", "/ohio-events/cincinnati/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
