# Stockton this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/stockton-ca.js`. Test: `worker/test/wk-city-stockton-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/stockton/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/stockton-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `stockton-ca` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): metro "sacramento" is the TR_METROS page for the Central Valley north of Modesto: 9 Christmas train rides within 100 miles.

**2. Areas from the guide's own data.** 14 JSON-LD Events on the live guide, counted by ZIP: Lincoln Center and the North 8 with the 2 that have no ZIP, Downtown and the Miracle Mile 3, Ripon, Manteca and Lodi 3 with the 2 that have no ZIP.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "stockton christmas events" (29), "christmas events stockton" (22), "stockton boat parade" (15) and "boat parade stockton ca" (13), neither on the guide yet; "stockton christmas parade" (10). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the daily snowfall at Lincoln Center. **Matt to confirm.**
- `around`: the getting-around note with Stockton is a driving city. Lincoln Center sits on Pacific Avenue in North Stoc.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-stockton-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/stockton-ca", "/california-events/stockton/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
