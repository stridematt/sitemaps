# Norfolk this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/norfolk-va.js`. Test: `worker/test/wk-city-norfolk-va.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/virginia-events/norfolk/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/norfolk-va`.
- State guide `/christmas-events/virginia`. Christmas Live hub `norfolk-va` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 19 JSON-LD Events on the live guide, counted by ZIP: Downtown 5, Ghent and Larchmont 4, the Zoo and Park Place 4, Ocean View 3, the East Side 3.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few searches yet ("winter wonderland norfolk", "santa train norfolk"). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Garden of Lights at Norfolk Botanical Garden. **Matt to confirm.**
- `around`: the getting-around note with The Tide and HRT.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-norfolk-va.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/norfolk-va", "/virginia-events/norfolk/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
