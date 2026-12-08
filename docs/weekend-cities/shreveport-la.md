# Shreveport this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/shreveport-la.js`. Test: `worker/test/wk-city-shreveport-la.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/louisiana-events/shreveport/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/shreveport-la`.
- State guide `/christmas-events/louisiana`. Christmas Live hub `shreveport-la` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 0 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 23 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Riverfront 8, Highland, Broadmoor and the South Highlands 7, West Shreveport 4, North Shreveport 3, the Rose Center 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas train shreveport" (69, 11 clicks), "polar express shreveport" (57), "shreveport christmas events" (33), "cpkc holiday train shreveport" (16). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas in Roseland at the American Rose Center. **Matt to confirm.**
- `around`: the getting-around note with Getting around: downtown Shreveport's riverfront, Festival Plaza, Sci-Port and t.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-shreveport-la.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/shreveport-la", "/louisiana-events/shreveport/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
