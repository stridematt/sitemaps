# San Jose this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/san-jose-ca.js`. Test: `worker/test/wk-city-san-jose-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/san-jose/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/san-jose-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `san-jose-ca` (9 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): the Bay Area TR_METROS page "san-francisco-bay-area".

**2. Areas from the guide's own data.** 38 JSON-LD Events on the live guide, counted by ZIP: Downtown 9 (1 without a ZIP), Peninsula and West Valley 7, Willow Glen and West San Jose 6, East Bay 4, Beyond 4 (San Francisco, Santa Cruz, Gilroy, Morgan Hill), East San Jose 3, South San Jose 3, North San Jose 2.
`hood()`: Santana Row apart from Willow Glen. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "san jose christmas events" (74), "san jose holiday lights 2026" (68), "christmas in the park san jose" (27), "enchant san jose", "polar express san jose". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas in the Park. **Matt to confirm.**
- `around`: the getting-around note with VTA.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-san-jose-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/san-jose-ca", "/california-events/san-jose/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
