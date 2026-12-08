# Lansing this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/lansing-mi.js`. Test: `worker/test/wk-city-lansing-mi.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/michigan-events/lansing/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/lansing-mi`.
- State guide `/christmas-events/michigan`. Christmas Live hub `lansing-mi` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 7 rides within 100 miles: qualifies for a metro page, no TR_METROS entry yet (follow-up).

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: East Lansing and Okemos 6, Lansing 4, Williamston and Mason 4, DeWitt and Grand Ledge 3, Stockbridge 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few searches yet ("lansing christmas events" 18). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Wonderland of Lights at Potter Park Zoo. **Matt to confirm.**
- `around`: the getting-around note with CATA.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-lansing-mi.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/lansing-mi", "/michigan-events/lansing/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
