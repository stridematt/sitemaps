# Las Vegas this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/las-vegas-nv.js`. Test: `worker/test/wk-city-las-vegas-nv.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/nevada-events/las-vegas/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/las-vegas-nv`.
- State guide `/christmas-events/nevada`. Christmas Live hub `las-vegas-nv` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 26 JSON-LD Events on the live guide, counted by ZIP: Summerlin and the West 7, Spring Valley and the Southwest 5, Henderson and the Southeast 5, Downtown 4, North Las Vegas and the Northwest 4, Beyond 1 (Boulder City).
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "santa run las vegas 2026" (479, not on the guide yet), "santa train las vegas" (74), "christmas in las vegas 2026" (72), "bluffmas at enchant". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Glittering Lights at the Las Vegas Motor Speedway. **Matt to confirm.**
- `around`: the getting-around note with RTC.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-las-vegas-nv.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/las-vegas-nv", "/nevada-events/las-vegas/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
