# Memphis this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/memphis-tn.js`. Test: `worker/test/wk-city-memphis-tn.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/tennessee-events/memphis/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/memphis-tn`.
- State guide `/christmas-events/tennessee`. Christmas Live hub `memphis-tn` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 0 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 20 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Riverfront 6 with the 4 that have no ZIP, East Memphis 7, Midtown and Overton Park 3, Whitehaven and Graceland 1, Bartlett 1, Frayser 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "deck the diamond memphis 2026" (163), "enchanted forest memphis 2026" (90, 7 clicks), "polar express train ride memphis" (82), "christmas events memphis 2026" (17). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Deck the Diamond at AutoZone Park. **Matt to confirm.**
- `around`: the getting-around note with Getting around: the Main Street trolley runs through downtown from the Pyramid p.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-memphis-tn.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/memphis-tn", "/tennessee-events/memphis/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
