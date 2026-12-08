# Virginia Beach this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/virginia-beach-va.js`. Test: `worker/test/wk-city-virginia-beach-va.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 7 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/virginia-events/virginia-beach/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/virginia-beach-va`.
- State guide `/christmas-events/virginia`. Christmas Live hub `virginia-beach-va` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 0 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: the Oceanfront 11 with the 7 that have no ZIP, Town Center and Pembroke 4, Kempsville and Regent 3, Great Neck and Shore Drive 2, Princess Anne 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "virginia beach christmas parade 2026" (470, not on the guide yet), "polar express train ride virginia beach" (281), "christmas things to do virginia beach" (6). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Holiday Trail of Lights at the Oceanfront. **Matt to confirm.**
- `around`: the getting-around note with Getting around: Virginia Beach is spread out, so plan on driving. The Oceanfront.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-virginia-beach-va.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/virginia-beach-va", "/virginia-events/virginia-beach/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
