# Minneapolis this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/minneapolis-mn.js`. Test: `worker/test/wk-city-minneapolis-mn.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/minnesota-events/minneapolis/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/minneapolis-mn`.
- State guide `/christmas-events/minnesota`. Christmas Live hub `minneapolis-mn` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 7 rides within 100 miles, on the Minneapolis-St. Paul TR_METROS page.

**2. Areas from the guide's own data.** 13 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Mill District 7 with the 4 that have no ZIP, Loring Park and the Children's Theatre 3, South Minneapolis 2, the University 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "holly trolley minneapolis" (133, 15 clicks) and "holly trolly minneapolis" (44), "christmas events minneapolis 2026" (103), "polar express minneapolis" (69), "christmas train minneapolis" (41). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the heated trolley Christmas light tour. **Matt to confirm.**
- `around`: the getting-around note with Getting around: the Blue Line light rail runs from downtown south toward the air.

**5. FareHarbor** (database first): 49 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-minneapolis-mn.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/minneapolis-mn", "/minnesota-events/minneapolis/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
