# Orlando this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/orlando-fl.js`. Test: `worker/test/wk-city-orlando-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/orlando/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/orlando-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `orlando-fl` (19 posts on the globe).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 47 JSON-LD Events on the live guide, counted by ZIP: Downtown and Lake Eola 19 (1 without a ZIP), South Orlando 7, International Drive 6, East Orlando 5, Disney and Celebration 4, Kissimmee 3, Sanford and the North 2, West Orlando 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few Orlando searches yet ("orlando christmas train", "christmas events orlando 2026"); the names follow the guide's best-known events. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the holidays at Walt Disney World. **Matt to confirm.**
- `around`: the getting-around note with LYNX, SunRail and the I-Ride Trolley.

**5. FareHarbor** (database first): 10 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-orlando-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/orlando-fl", "/florida-events/orlando/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
