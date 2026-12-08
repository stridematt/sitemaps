# Savannah this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/savannah-ga.js`. Test: `worker/test/wk-city-savannah-ga.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/georgia-events/savannah/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/savannah-ga`.
- State guide `/christmas-events/georgia`. Christmas Live hub `savannah-ga` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 23 JSON-LD Events on the live guide, counted by ZIP: Historic District and River Street 16, Tybee and the islands 3, Pooler 2, the Southside and the West 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "savannah christmas parade 2026" (267), "savannah tree lighting 2026" (204), "savannah santa train" (13). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Savannah Santa Train. **Matt to confirm.**
- `around`: the getting-around note with Chatham Area Transit (the DOT shuttle and the ferry).

**5. FareHarbor** (database first): 12 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-savannah-ga.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/savannah-ga", "/georgia-events/savannah/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
