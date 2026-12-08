# Grand Rapids this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/grand-rapids-mi.js`. Test: `worker/test/wk-city-grand-rapids-mi.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/michigan-events/grand-rapids/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/grand-rapids-mi`.
- State guide `/christmas-events/michigan`. Christmas Live hub `grand-rapids-mi` (3 posts on the globe).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 36 JSON-LD Events on the live guide, counted by ZIP: Rockford, Lowell and the North 9 (5 without a ZIP), East Grand Rapids and Kentwood 7, Wyoming and Grandville 6, Holland and the Lakeshore 5, Downtown 4, the Northeast 4, Beyond 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express grand rapids" (305, 10 clicks), "grand rapids christmas events" (38), "christmas train grand rapids" (21). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: ENLIGHTEN at Meijer Gardens. **Matt to confirm.**
- `around`: the getting-around note with The Rapid and DASH.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-grand-rapids-mi.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/grand-rapids-mi", "/michigan-events/grand-rapids/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
