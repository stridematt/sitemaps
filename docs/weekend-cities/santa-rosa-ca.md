# Santa Rosa this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/santa-rosa-ca.js`. Test: `worker/test/wk-city-santa-rosa-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/santa-rosa/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/santa-rosa-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `santa-rosa-ca` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): r 0.3 reaches Healdsburg and Petaluma; metro "san-francisco-bay-area" is the TR_METROS page for the North Bay: 7 Christmas train rides within 100 miles.

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Luther Burbank Center and the North 9, Railroad Square and Downtown 3, Montgomery Village 1, Roseland 2, Central Santa Rosa 2, Healdsburg 1, Petaluma 1 with no ZIP.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "santa rosa christmas events" (21), "santa rosa christmas" (6), "events today santa rosa" (1, 1 click). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Santa Rosa, CA.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: A Very Merry Ice Show at Snoopy's Home Ice. **Matt to confirm.**
- `around`: the getting-around note with SMART trains stop at Railroad Square and north Santa Rosa on their way between.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-santa-rosa-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/santa-rosa-ca", "/california-events/santa-rosa/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
