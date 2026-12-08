# Phoenix this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/phoenix-az.js`. Test: `worker/test/wk-city-phoenix-az.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/arizona-events/phoenix/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/phoenix-az`.
- State guide `/christmas-events/arizona`. Christmas Live hub `phoenix-az` (5 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN (5): no metro page, `metro: "phoenix"` only satisfies the settings test.

**2. Areas from the guide's own data.** 27 JSON-LD Events on the live guide, counted by ZIP: Downtown and Midtown 5, North Phoenix 5 (Anthem without a ZIP), Scottsdale and the East Valley 5, Papago and Arcadia 4, South Phoenix and Ahwatukee 4, West Valley 4.
`hood()`: Scottsdale apart from Mesa, Tempe and Gilbert. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express phoenix" (125), "christmas train in phoenix" (34), "christmas events in phoenix 2026" (28), "phoenix christmas events 2026" (25), "electric light parade", "nutcracker ballet phoenix". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Las Noches de las Luminarias (Desert Botanical Garden). ZooLights shares Papago Park; GSC names neither, so this is our pick. **Matt to confirm.**
- `around`: the getting-around note with Valley Metro.

**5. FareHarbor** (database first): 11 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-phoenix-az.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/phoenix-az", "/arizona-events/phoenix/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
