# Albuquerque this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/albuquerque-nm.js`. Test: `worker/test/wk-city-albuquerque-nm.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/new-mexico-events/albuquerque/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/albuquerque-nm`.
- State guide `/christmas-events/new-mexico`. Christmas Live hub `albuquerque-nm` (3 posts on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 30 JSON-LD Events on the live guide, counted by ZIP: Downtown and Old Town 13, Nob Hill and the University 5, the Northeast Heights 4, Santa Fe 4, the Westside and North Valley 2, Beyond 2 (Belen).
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express albuquerque" (204, 18 clicks), "albuquerque luminaria tour" (44), "abq luminaria tour" (28), "albuquerque twinkle light parade" (38). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: River of Lights at the BioPark. **Matt to confirm.**
- `around`: the getting-around note with ABQ RIDE and the Rail Runner.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-albuquerque-nm.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/albuquerque-nm", "/new-mexico-events/albuquerque/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.

## Dec 10 2026: suburbs (New Mexico state autopilot)

The Belen, Bernalillo, Corrales, Rio Rancho, Los Lunas and Edgewood town pages now go to this guide (`guardMerge("nm")`, docs/new-mexico-regions.md).
The guide already carried their headline events; five more become cards (`tools/regions/nm/flagship_cards.py`, the saved block
`tools/regions/nm/pages/albuquerque-city-guide-gated.html`, 46 to 51 cards, 0.94 MB). The weekend file gained two areas before "Beyond Albuquerque":
"Rio Rancho, Corrales and Bernalillo" and "Los Lunas, Belen and Edgewood".
