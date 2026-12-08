# Hartford this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/hartford-ct.js`. Test: `worker/test/wk-city-hartford-ct.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/connecticut-events/hartford/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/hartford-ct`.
- State guide `/christmas-events/connecticut`. Christmas Live hub `hartford-ct` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 15 rides within 100 miles: qualifies for a metro page, no TR_METROS entry yet (follow-up).

**2. Areas from the guide's own data.** 20 JSON-LD Events on the live guide, counted by ZIP: Downtown and Bushnell Park 8, South and North Hartford 3, West Hartford and Newington 4, Manchester and East Hartford 3 with the one that has no ZIP, Farmington and Simsbury 2, East Windsor 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "hartford polar express" (17), "a christmas carol hartford stage" (6), "festival of trees hartford ct", "hartford christmas fair 2026"; most of the region's demand is for trains (15 Christmas train rides within 100 miles). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Hartford, CT.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Magic of Lights in East Hartford. **Matt to confirm.**
- `around`: the getting-around note with Getting around: downtown Hartford is compact, with Bushnell Park, the Capitol, t.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-hartford-ct.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/hartford-ct", "/connecticut-events/hartford/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
