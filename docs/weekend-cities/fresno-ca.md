# Fresno this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/fresno-ca.js`. Test: `worker/test/wk-city-fresno-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/california-events/fresno/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/fresno-ca`.
- State guide `/christmas-events/california`. Christmas Live hub `fresno-ca` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): metro "fresno" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN.

**2. Areas from the guide's own data.** 15 JSON-LD Events on the live guide, counted by ZIP: Central Fresno and the Tower District 5, Downtown 4, North Fresno 4, the West Side 1, Kerman and Riverdale 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas tree lane fresno 2026" (280) and "christmas tree lane fresno" (244), "fresno christmas parade 2026" (7), "polar express fresno" (8). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Christmas Tree Lane on Van Ness Boulevard. **Matt to confirm.**
- `around`: the getting-around note with Fresno is a driving city. Christmas Tree Lane runs along Van Ness Boulevard nor.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-fresno-ca.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/fresno-ca", "/california-events/fresno/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
