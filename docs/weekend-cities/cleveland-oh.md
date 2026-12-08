# Cleveland this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/cleveland-oh.js`. Test: `worker/test/wk-city-cleveland-oh.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/ohio-events/cleveland/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/cleveland-oh`.
- State guide `/christmas-events/ohio`. Christmas Live hub `cleveland-oh` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): r 0.2 keeps the page to Cleveland and its inner suburbs (Akron has its own page); metro "cleveland" is a TR_METROS page.

**2. Areas from the guide's own data.** 17 JSON-LD Events on the live guide, counted by ZIP: Downtown and Tower City 6, University Circle 4, Playhouse Square 2, the East Side 3, Brooklyn and Independence 2, and Wild Winter Lights with no ZIP.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express cleveland" (1,069) and "cleveland polar express 2026" (55), "cleveland christmas events 2026" (98), "polar express train ride cleveland" (47), "christmas things to do in cleveland with kids" (13, 3 clicks). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Wild Winter Lights at the Cleveland Metroparks Zoo. **Matt to confirm.**
- `around`: the getting-around note with the RTA Red Line runs from Tower City east to University Circle and west to the.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-cleveland-oh.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/cleveland-oh", "/ohio-events/cleveland/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
