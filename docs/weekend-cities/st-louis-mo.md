# St. Louis this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/st-louis-mo.js`. Test: `worker/test/wk-city-st-louis-mo.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/missouri-events/st-louis/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/st-louis-mo`.
- State guide `/christmas-events/missouri`. Christmas Live hub `st-louis-mo` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 21 JSON-LD Events on the live guide, counted by ZIP: Downtown and Union Station 8, the Central West End and Forest Park 7, the County 3, North City 2, St. Charles 1, the Metro East 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express st louis" (3,186), "st louis polar express" (692), "polar express st louis 2026" (446). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express in St. Louis. **Matt to confirm.**
- `around`: the getting-around note with MetroLink.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-st-louis-mo.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/st-louis-mo", "/missouri-events/st-louis/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
