# Columbus this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/columbus-oh.js`. Test: `worker/test/wk-city-columbus-oh.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/ohio-events/columbus/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/columbus-oh`.
- State guide `/christmas-events/ohio`. Christmas Live hub `columbus-oh` (5 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): TR_METROS page "columbus" exists.

**2. Areas from the guide's own data.** 23 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Short North 8 (5 without a ZIP), Northern Suburbs 7 (Dublin without a ZIP), Franklin Park and the East Side 5, Clintonville 1, West Side 1, Beyond 1 (Granville).
`hood()`: German Village and the Short North apart from downtown. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "winterfest columbus 2026" (145), "wanderlights columbus" (71), "columbus christmas events" (62), "christmas events columbus ohio" (52), "columbus christmas parade 2026" (52). `seo` "Columbus, OH": Columbus, Georgia and Wisconsin share the name. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Wildlights at the Columbus Zoo. The card says one word ("Wildlights"), so the shared description code now names a one-word landmark as the city file does (this PR). **Matt to confirm.**
- `around`: the getting-around note with COTA.

**5. FareHarbor** (database first): 2 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-columbus-oh.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/columbus-oh", "/ohio-events/columbus/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
