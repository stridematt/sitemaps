# Baton Rouge this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/baton-rouge-la.js`. Test: `worker/test/wk-city-baton-rouge-la.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/louisiana-events/baton-rouge/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/baton-rouge-la`.
- State guide `/christmas-events/louisiana`. Christmas Live hub `baton-rouge-la` (5 posts on the globe).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Downtown 11, South Baton Rouge 6, North Baton Rouge, Central and Zachary 6, Denham Springs 3, the River Parishes 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express baton rouge" (335), "baton rouge zoo lights 2026" (59), "baton rouge general christmas lights" (38). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Zoo Lights at the Baton Rouge Zoo. **Matt to confirm.**
- `around`: the getting-around note with CATS.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-baton-rouge-la.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/baton-rouge-la", "/louisiana-events/baton-rouge/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
