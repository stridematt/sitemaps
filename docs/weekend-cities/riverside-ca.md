# Riverside this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/riverside-ca.js`. Test: `worker/test/wk-city-riverside-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/riverside/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/riverside-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `riverside-ca` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 21 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Mission Inn 7 with the 2 that have no ZIP, Arlington and La Sierra 7, Temecula 4 with the 3 that have no ZIP, Orangecrest 2, Magnolia Center 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "temecula christmas parade 2026" (442, not on the guide yet), "temecula tree lighting 2026" (86), "riverside christmas events" (39), "christmas events riverside" (24), "breakfast with santa riverside" (11). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Riverside, CA.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Festival of Lights at the Mission Inn. **Matt to confirm.**
- `around`: the getting-around note with Getting around: downtown Riverside's Main Street pedestrian mall runs past the M.

**5. FareHarbor** (database first): 22 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-riverside-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/riverside-ca", "/california-events/riverside/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
