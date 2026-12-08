# Sacramento this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/sacramento-ca.js`. Test: `worker/test/wk-city-sacramento-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/sacramento/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/sacramento-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `sacramento-ca` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 8 rides within 100 miles, on the Sacramento TR_METROS page.

**2. Areas from the guide's own data.** 30 JSON-LD Events on the live guide, counted by ZIP: Downtown and Old Sacramento 13 (11 without a ZIP), North Sacramento and Cal Expo 7, South Sacramento 5, Midtown 3, Arden 2, Folsom 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express sacramento" (7,220, 30 clicks), "polar express sacramento 2026 tickets" (1,486), "christmas events sacramento 2026" (338). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express in Sacramento. **Matt to confirm.**
- `around`: the getting-around note with SacRT light rail.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-sacramento-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/sacramento-ca", "/california-events/sacramento/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
