# Fort Worth this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/fort-worth-tx.js`. Test: `worker/test/wk-city-fort-worth-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/texas-events/fort-worth/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/fort-worth-tx`.
- State guide `/christmas-events/texas`. Christmas Live hub `fort-worth-tx` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Stockyards 4, West Side 4, South 3, East 2, Arlington 2, Grapevine 2, Mansfield 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "north pole express grapevine" (684), "grapevine vintage railroad tickets" (457), "cowboy santa fort worth" (257). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Santa's North Pole Express in Grapevine. **Matt to confirm.**
- `around`: the getting-around note with Trinity Metro and TEXRail.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-fort-worth-tx.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/fort-worth-tx", "/texas-events/fort-worth/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
