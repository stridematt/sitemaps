# Des Moines this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/des-moines-ia.js`. Test: `worker/test/wk-city-des-moines-ia.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/iowa-events/des-moines/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/des-moines-ia`.
- State guide `/christmas-events/iowa`. Christmas Live hub `des-moines-ia` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles (Boone), under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 20 JSON-LD Events on the live guide, counted by ZIP: Downtown 5, Urbandale and West Des Moines 5, the North and East Side 4, Grand Avenue 2, Ankeny 2, Johnston and Granger 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "tinseltown des moines" (165) and "holiday promenade des moines" (71), neither on the guide yet. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Miracle on 86th Street in Urbandale (the Christkindlmarket name belongs to Chicago's page). **Matt to confirm.**
- `around`: the getting-around note with DART.

**5. FareHarbor** (database first): 2 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-des-moines-ia.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/des-moines-ia", "/iowa-events/des-moines/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
