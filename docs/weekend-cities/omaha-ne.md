# Omaha this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/omaha-ne.js`. Test: `worker/test/wk-city-omaha-ne.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/nebraska-events/omaha/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/omaha-ne`.
- State guide `/christmas-events/nebraska`. Christmas Live hub `omaha-ne` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 0 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Old Market 5, Union Station and Lauritzen 5, the Zoo 1, Midtown and Dundee 3, West Omaha 2, Elkhorn 1, Council Bluffs 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express omaha" (196, 8 clicks) and "polar express train ride omaha" (179), neither on the guide yet; "omaha christmas events 2026" (16), "free christmas events omaha" (5). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas at Union Station at the Durham Museum. **Matt to confirm.**
- `around`: the getting-around note with Getting around: downtown Omaha and the Old Market are walkable, the Holland Cent.

**5. FareHarbor** (database first): 25 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-omaha-ne.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/omaha-ne", "/nebraska-events/omaha/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.

Dec 10 2026 (Nebraska state autopilot, [nebraska-regions.md](../nebraska-regions.md)): the Bellevue, Papillion and La Vista town
pages moved onto this guide. Their six upcoming events are cards in `tools/regions/ne/pages/omaha-city-guide-gated.html` (saved by the
coordinator after the SQL), and the weekend page files them under a new "Bellevue, Papillion and La Vista" area.
