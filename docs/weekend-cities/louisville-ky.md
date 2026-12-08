# Louisville this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/louisville-ky.js`. Test: `worker/test/wk-city-louisville-ky.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/kentucky-events/louisville/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/louisville-ky`.
- State guide `/christmas-events/kentucky`. Christmas Live hub `louisville-ky` (5 posts on the globe).
- Trains (`rtt_trains`, season 2026): 6 rides within 100 miles, enough for a metro page, but there is no TR_METROS entry yet (a trains.js change for its own PR).

**2. Areas from the guide's own data.** 34 JSON-LD Events on the live guide, counted by ZIP: Downtown and Old Louisville 12, South and Southwest 10, Southern Indiana 4, the East End 3, the West End 3, Beyond 2 (Crestwood, New Haven).
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "lights under louisville 2026" (749), "polar express train ride louisville ky" (378, 12 clicks), "polar express louisville ky" (270). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Lights Under Louisville (Mega Cavern). **Matt to confirm.**
- `around`: the getting-around note with TARC.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-louisville-ky.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/louisville-ky", "/kentucky-events/louisville/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
