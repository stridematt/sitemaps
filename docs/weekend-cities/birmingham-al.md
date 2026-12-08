# Birmingham this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/birmingham-al.js`. Test: `worker/test/wk-city-birmingham-al.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/alabama-events/birmingham/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/birmingham-al`.
- State guide `/christmas-events/alabama`. Christmas Live hub `birmingham-al` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 20 JSON-LD Events on the live guide, counted by ZIP: Hoover and Vestavia 6, the North and West 4, Downtown 3, Mountain Brook 3, the 280 Corridor 2, Calera 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express birmingham al" (456), "birmingham tree lighting 2026" (318), "north pole express birmingham al" (34). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Birmingham, AL (Michigan and England share the name).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the North Pole Express in Calera. **Matt to confirm.**
- `around`: the getting-around note with MAX Transit.

**5. FareHarbor** (database first): 2 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-birmingham-al.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/birmingham-al", "/alabama-events/birmingham/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
