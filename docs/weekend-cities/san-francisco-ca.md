# San Francisco this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/san-francisco-ca.js`. Test: `worker/test/wk-city-san-francisco-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/san-francisco/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/san-francisco-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `san-francisco-ca` (7 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): the Bay Area TR_METROS page "san-francisco-bay-area".

**2. Areas from the guide's own data.** 35 JSON-LD Events on the live guide, counted by ZIP: Union Square and Civic Center 11 (1 without a ZIP), Golden Gate Park and the West 7, the Waterfront and the Marina 6, Marin and the North Bay 4, SoMa and Mission Bay 3, the Peninsula 2, East Bay 1.
`hood()`: the Marina and the Presidio apart from the Embarcadero and North Beach. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express san francisco" (320), "teddy bear tea san francisco" (44), "san francisco christmas events", "san francisco on ice" (25), "dickens fair", "let's glow sf". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Union Square (the ice rink and the tree). **Matt to confirm.**
- `around`: the getting-around note with SFMTA.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-san-francisco-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/san-francisco-ca", "/california-events/san-francisco/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
