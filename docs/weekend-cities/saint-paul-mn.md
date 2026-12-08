# Saint Paul this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/saint-paul-mn.js`. Test: `worker/test/wk-city-saint-paul-mn.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/minnesota-events/saint-paul/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/saint-paul-mn`.
- State guide `/christmas-events/minnesota`. Christmas Live hub `saint-paul-mn` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 7 rides within 100 miles, on the Minneapolis-St. Paul TR_METROS page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: Downtown Saint Paul 10, Como and Midway 3, Grand Avenue and Highland 3, the East Side 2, the north suburbs 2, Mendota Heights 1, the State Fairgrounds 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "north pole express st paul" (205), "santa train st paul" (35), "santas train shop st paul" (13, 3 clicks), "st paul christmas" (11), "night trains st paul". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the North Pole Express in Saint Paul. **Matt to confirm.**
- `around`: the getting-around note with Getting around: the Green Line light rail runs from Union Depot through downtown.

**5. FareHarbor** (database first): 49 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-saint-paul-mn.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/saint-paul-mn", "/minnesota-events/saint-paul/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
