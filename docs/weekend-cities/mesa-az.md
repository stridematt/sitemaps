# Mesa this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/mesa-az.js`. Test: `worker/test/wk-city-mesa-az.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/arizona-events/mesa/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/mesa-az`.
- State guide `/christmas-events/arizona`. Christmas Live hub `mesa-az` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 23 JSON-LD Events on the live guide, counted by ZIP: Downtown Mesa 11 with the 5 that have no ZIP, Central and West Mesa 5, East Mesa and Gateway 5, North Mesa 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "mesa temple lights 2026" (326), "ice skating downtown mesa" (62), "mesa santa express" (59), "polar express mesa az" (36). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Mesa, AZ.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Mesa Temple Christmas Lights. **Matt to confirm.**
- `around`: the getting-around note with Getting around: Valley Metro light rail runs along Main Street through downtown.

**5. FareHarbor** (database first): 14 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-mesa-az.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/mesa-az", "/arizona-events/mesa/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
