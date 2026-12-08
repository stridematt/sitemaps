# Akron this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/akron-oh.js`. Test: `worker/test/wk-city-akron-oh.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/ohio-events/akron/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/akron-oh`.
- State guide `/christmas-events/ohio`. Christmas Live hub `akron-oh` (2 posts on the globe).
- Trains (`rtt_trains`, season 2026): 8 rides within 100 miles, all on the Cleveland TR_METROS page.

**2. Areas from the guide's own data.** 29 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Zoo 7, South and East Akron 6, West Akron 5, Medina 3, Cuyahoga Falls 2, Fairlawn and Bath 2, the Cleveland side 2, Canton 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "akron children's tree festival 2026" (210), "polar express akron ohio" (150), "polar express akron" (114). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Deck the Hall at Stan Hywet. **Matt to confirm.**
- `around`: the getting-around note with METRO RTA.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-akron-oh.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/akron-oh", "/ohio-events/akron/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
