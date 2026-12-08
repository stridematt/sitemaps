# Syracuse this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/syracuse-ny.js`. Test: `worker/test/wk-city-syracuse-ny.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/new-york-events/syracuse/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/syracuse-ny`.
- State guide `/christmas-events/new-york`. Christmas Live hub `syracuse-ny` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 6 rides within 100 miles: qualifies for a metro page, no TR_METROS entry yet (follow-up).

**2. Areas from the guide's own data.** 15 JSON-LD Events on the live guide, counted by ZIP: Downtown Syracuse 5 with the one that has no ZIP, the North and East Side 2, Liverpool 3, Baldwinsville 4, Fayetteville 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "syracuse tree lighting 2026" (1,001, not on the guide yet) and "syracuse christmas tree lighting 2026" (55), "christmas events syracuse ny" (54, 7 clicks), "syracuse christmas events" (28). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Lights on the Lake at Onondaga Lake Park. **Matt to confirm.**
- `around`: the getting-around note with Getting around: downtown Syracuse, Armory Square, the Civic Center and the Erie.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-syracuse-ny.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/syracuse-ny", "/new-york-events/syracuse/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
