# Montgomery this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/montgomery-al.js`. Test: `worker/test/wk-city-montgomery-al.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/alabama-events/montgomery/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/montgomery-al`.
- State guide `/christmas-events/alabama`. Christmas Live hub `montgomery-al` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 17 JSON-LD Events on the live guide, counted by ZIP: Downtown 7, East 4, Prattville 4, Cloverdale 1, North and the Zoo 1, Wetumpka 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "prattville christmas parade 2026" (469, not on the guide), "montgomery christmas parade 2026" (205), "ballpark lights montgomery al" (46). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Montgomery, AL (Texas and Maryland share the name).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Christmas Lights Festival at the Montgomery Zoo. **Matt to confirm.**
- `around`: the getting-around note with the Montgomery Area Transit System (no link: its site address is not confirmed).

**5. FareHarbor** (database first): 2 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-montgomery-al.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/montgomery-al", "/alabama-events/montgomery/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
