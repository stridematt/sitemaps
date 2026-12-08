# Charlotte this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/charlotte-nc.js`. Test: `worker/test/wk-city-charlotte-nc.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/north-carolina-events/charlotte/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/charlotte-nc`.
- State guide `/christmas-events/north-carolina`. Christmas Live hub `charlotte-nc` (3 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): TR_METROS page "charlotte" exists.

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Uptown, South End and NoDa 8 (1 without a ZIP), South Charlotte and Ballantyne 7, West Charlotte and Steele Creek 6, Huntersville and Concord 3, Gaston County 2, Beyond 1 (Spencer).
`hood()`: NoDa and Plaza Midwood, South End and Midtown apart from Uptown. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express charlotte nc" (1,199, the city's biggest search by far), "polar express train ride charlotte nc" (418), "light the knights charlotte 2026 schedule" (41), "charlotte christmas events". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express train ride in Spencer (about an hour north), chosen because it is what Charlotte searches for. **Matt to confirm.**
- `around`: the getting-around note with CATS.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-charlotte-nc.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/charlotte-nc", "/north-carolina-events/charlotte/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
