# Athens this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/athens-ga.js`. Test: `worker/test/wk-city-athens-ga.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 6 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/georgia-events/athens/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/athens-ga`.
- State guide `/christmas-events/georgia`. Christmas Live hub `athens-ga` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: Downtown 5, West Athens 5, Lexington 5, Bogart 4, East 1, North 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "athens ga christmas parade 2026" (255), "athens symphony christmas concert" (143), "athens santa run 2026" (72). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Athens, GA.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Winter WonderLights at the State Botanical Garden. **Matt to confirm.**
- `around`: the getting-around note with Athens-Clarke County Transit.

**5. FareHarbor** (database first): 1 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-athens-ga.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/athens-ga", "/georgia-events/athens/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
