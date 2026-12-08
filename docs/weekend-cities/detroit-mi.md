# Detroit this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/detroit-mi.js`. Test: `worker/test/wk-city-detroit-mi.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/michigan-events/detroit/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/detroit-mi`.
- State guide `/christmas-events/michigan`. Christmas Live hub `detroit-mi` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): TR_METROS page "detroit" exists.

**2. Areas from the guide's own data.** 35 JSON-LD Events on the live guide, counted by ZIP: Downtown, Midtown and Corktown 13, Detroit Neighborhoods 7, Oakland County 5, Dearborn 4, Western Wayne and Downriver 4, Macomb 1, Ann Arbor 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "winter at the station detroit 2026" (180), "polar express detroit" (75), "polar express train ride detroit" (48), "detroit zoo wild lights". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Winter at the Station (Michigan Central). **Matt to confirm.**
- `around`: the getting-around note with DDOT, the QLine and the People Mover.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-detroit-mi.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/detroit-mi", "/michigan-events/detroit/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
