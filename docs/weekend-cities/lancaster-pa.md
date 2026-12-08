# Lancaster this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/lancaster-pa.js`. Test: `worker/test/wk-city-lancaster-pa.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/pennsylvania-events/lancaster/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/lancaster-pa`.
- State guide `/christmas-events/pennsylvania`. Christmas Live hub `lancaster-pa` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 38 rides within 100 miles: qualifies for a metro page, no TR_METROS entry yet (follow-up).

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Lancaster City 9, Strasburg and Amish Country 6, Columbia and Elizabethtown 4, Lititz and Ephrata 3, Hershey and Harrisburg 3, Chester County 2, South County 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "strasburg rail road tickets" (1,147), "strasburg christmas train" (150), "lancaster christmas train" (65). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Lancaster, PA (Lancaster, California and Ohio share the name).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Christmas trains at Strasburg Rail Road. **Matt to confirm.**
- `around`: the getting-around note with Red Rose Transit.

**5. FareHarbor** (database first): 17 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-lancaster-pa.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/lancaster-pa", "/pennsylvania-events/lancaster/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
