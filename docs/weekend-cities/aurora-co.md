# Aurora this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/aurora-co.js`. Test: `worker/test/wk-city-aurora-co.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/colorado-events/aurora/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/aurora-co`.
- State guide `/christmas-events/colorado`. Christmas Live hub `aurora-co` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 6 rides within 100 miles, on the Denver TR_METROS page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: Gaylord Rockies 7, Southeast Aurora 6, Original Aurora 5, Central Aurora 3, Cherry Creek 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "aurora christmas lights" (70), "aurora christmas parade 2026" (41); "aurora kris kringle market" (916) is Aurora, Illinois. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Aurora, CO (most Aurora searches are for Illinois).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas at Gaylord Rockies. **Matt to confirm.**
- `around`: the getting-around note with RTD (R and A Lines).

**5. FareHarbor** (database first): 17 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-aurora-co.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/aurora-co", "/colorado-events/aurora/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
