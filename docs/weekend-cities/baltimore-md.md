# Baltimore this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/baltimore-md.js`. Test: `worker/test/wk-city-baltimore-md.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/maryland-events/baltimore/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/baltimore-md`.
- State guide `/christmas-events/maryland`. Christmas Live hub `baltimore-md` (6 posts on the globe).
- Trains (`rtt_trains`, season 2026): TR_METROS page "baltimore" exists.

**2. Areas from the guide's own data.** 33 JSON-LD Events on the live guide, counted by ZIP: Federal Hill and South Baltimore 9, Downtown 8 (1 without a ZIP), Hampden and North Baltimore 6, Baltimore County 5, Howard and Anne Arundel 3, Fells Point and Canton 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express baltimore" (2,467), "polar express train ride baltimore" (452), "baltimore polar express" (364), "baltimore monument lighting". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express train ride at the B&O Railroad Museum. **Matt to confirm.**
- `around`: the getting-around note with MTA Maryland and the water taxi.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-baltimore-md.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/baltimore-md", "/maryland-events/baltimore/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
