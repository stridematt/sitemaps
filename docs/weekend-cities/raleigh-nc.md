# Raleigh this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/raleigh-nc.js`. Test: `worker/test/wk-city-raleigh-nc.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/north-carolina-events/raleigh/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/raleigh-nc`.
- State guide `/christmas-events/north-carolina`. Christmas Live hub `raleigh-nc` (4 posts on the globe).
- Trains (`rtt_trains`, season 2026): 4 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Downtown 11 (4 without a ZIP), North and East Raleigh 5, Durham 4, Wake Forest and East Wake 3, Garner and Johnston County 3, Cary 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas train ride raleigh nc" (22), "christmas tree lighting raleigh nc", "chinese lantern festival raleigh". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Holiday Express at Pullen Park. **Matt to confirm.**
- `around`: the getting-around note with GoRaleigh.

**5. FareHarbor** (database first): 15 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-raleigh-nc.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/raleigh-nc", "/north-carolina-events/raleigh/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
