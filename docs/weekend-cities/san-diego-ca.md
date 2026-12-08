# San Diego this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/san-diego-ca.js`. Test: `worker/test/wk-city-san-diego-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/san-diego/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/san-diego-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `san-diego-ca` (13 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN: no metro page, `metro: "san-diego"` only for the settings test.

**2. Areas from the guide's own data.** 55 JSON-LD Events on the live guide, counted by ZIP: Downtown and Balboa Park 15 (4 without a ZIP), Mission Bay and the Beaches 9, Old Town and Mission Valley 6, North Park and Mid City 6, Inland 6, South Bay 5, Southeast 4, North County 3, Beyond 1 (Campo).
`hood()`: Coronado and Point Loma apart from Mission Bay. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas events san diego" (121), "san diego christmas events" (92), "polar express san diego" (53), "free christmas events san diego", "breakfast with santa san diego". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the San Diego Bay Parade of Lights. **Matt to confirm.**
- `around`: the getting-around note with MTS.

**5. FareHarbor** (database first): 16 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-san-diego-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/san-diego-ca", "/california-events/san-diego/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
