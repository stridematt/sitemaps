# Little Rock this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/little-rock-ar.js`. Test: `worker/test/wk-city-little-rock-ar.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/arkansas-events/little-rock/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/little-rock-ar`.
- State guide `/christmas-events/arkansas`. Christmas Live hub `little-rock-ar` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): no rides within 100 miles: no metro page.

**2. Areas from the guide's own data.** 19 JSON-LD Events on the live guide, counted by ZIP: Downtown 9, North Little Rock and Sherwood 4, Midtown 3, West Little Rock 2, Benton 1, Jacksonville 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "little rock christmas events 2026" (114, 7 clicks), "little rock christmas parade" (15). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: GloWild at the Little Rock Zoo. **Matt to confirm.**
- `around`: the getting-around note with the METRO Streetcar.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-little-rock-ar.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/little-rock-ar", "/arkansas-events/little-rock/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.

## Dec 10 2026: suburbs (Arkansas state autopilot)

Benton, Bryant, Conway, Maumelle and North Little Rock town pages go to this guide (`guardMerge("ar", ...)` in `worker/src/index.js`).
Their five upcoming events become cards (30 to 35, 0.70 to 0.75 MB): `tools/regions/ar/pages/little-rock-city-guide-gated.html`, built by
`tools/regions/ar/flagship_cards.py` and `tools/flagship/batch/add_cards.py` from the stored post (id `6b12adccf7c6881627b07c55`,
updatedOn 1796407043424, body sha256 prefix `978d32637a241b8a`). A new weekend area, Conway (ZIPs 72032, 72034, 72035), sits before the
"Beyond Little Rock" fallback. Benton and Maumelle had no upcoming events. See [arkansas-regions.md](../arkansas-regions.md).
