# Portland this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/portland-or.js`. Test: `worker/test/wk-city-portland-or.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/oregon-events/portland/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/portland-or`.
- State guide `/christmas-events/oregon`. Christmas Live hub `portland-or` (13 posts on the globe).
- Trains (`rtt_trains`, season 2026): 9 rides within 100 miles, on the Portland TR_METROS page.

**2. Areas from the guide's own data.** 29 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Pearl 10, Southeast 6, Northeast and North 4, the Westside 3, Lake Oswego and Milwaukie 2, Beyond 2, Southwest 1, Vancouver 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express portland" (1,315), "portland tree lighting 2026" (1,114), "christmas train portland" (428). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Portland, OR ("polar express portland maine" has 2,407 impressions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: ZooLights at the Oregon Zoo. **Matt to confirm.**
- `around`: the getting-around note with TriMet, MAX and the Streetcar.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-portland-or.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/portland-or", "/oregon-events/portland/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
