# Tampa this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/tampa-fl.js`. Test: `worker/test/wk-city-tampa-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/tampa/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/tampa-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `tampa-fl` (9 posts on the globe).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 28 JSON-LD Events on the live guide, counted by ZIP: Downtown, Ybor and the Riverwalk 12, North Tampa 5, Brandon and the East 5, South Tampa 2, Wesley Chapel 2, Westshore 1, Parrish 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express train ride tampa" (151), "polar express tampa" (146), "tampa christmas parade 2026" (67). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Winter Village at Curtis Hixon Park. **Matt to confirm.**
- `around`: the getting-around note with the TECO Line streetcar and HART.

**5. FareHarbor** (database first): 19 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-tampa-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/tampa-fl", "/florida-events/tampa/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
