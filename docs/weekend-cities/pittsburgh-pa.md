# Pittsburgh this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/pittsburgh-pa.js`. Test: `worker/test/wk-city-pittsburgh-pa.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/pennsylvania-events/pittsburgh/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/pittsburgh-pa`.
- State guide `/christmas-events/pennsylvania`. Christmas Live hub `pittsburgh-pa` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 8 rides within 100 miles, on the Pittsburgh TR_METROS page.

**2. Areas from the guide's own data.** 19 JSON-LD Events on the live guide, counted by ZIP: Downtown and the North Shore 9, Oakland and the East End 4, the South Hills 4, the West 3.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express train ride pittsburgh" (358, not on the guide), "pittsburgh zoo christmas lights 2026" (135), "pittsburgh christmas events 2026" (98). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Zoo Lights at the Pittsburgh Zoo. **Matt to confirm.**
- `around`: the getting-around note with the T and PRT.

**5. FareHarbor** (database first): 7 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-pittsburgh-pa.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/pittsburgh-pa", "/pennsylvania-events/pittsburgh/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
