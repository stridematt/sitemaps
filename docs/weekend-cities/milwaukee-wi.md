# Milwaukee this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/milwaukee-wi.js`. Test: `worker/test/wk-city-milwaukee-wi.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/wisconsin-events/milwaukee/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/milwaukee-wi`.
- State guide `/christmas-events/wisconsin`. Christmas Live hub `milwaukee-wi` (4 posts on the globe).
- Trains (`rtt_trains`, season 2026): TR_METROS page "milwaukee" exists.

**2. Areas from the guide's own data.** 32 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Third Ward 13 (7 without a ZIP), the North Side 4, Racine, Lake Geneva and East Troy 4, the South Side and Greendale 3, Wauwatosa and West Allis 3, Waukesha County 3, Ozaukee and Washington Counties 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express milwaukee" (380), "polar express train ride milwaukee" (280), "christmas train milwaukee" (90), "milwaukee holiday lights festival" (47). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Christmas trains at East Troy. **Matt to confirm.**
- `around`: the getting-around note with MCTS and The Hop.

**5. FareHarbor** (database first): 3 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-milwaukee-wi.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/milwaukee-wi", "/wisconsin-events/milwaukee/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.

**8. Suburbs (Dec 9 2026, Wisconsin pass 1; [wisconsin-regions.md](../wisconsin-regions.md)):** the Menomonee Falls,
Brookfield, Greenfield, New Berlin, Oak Creek, Delafield, Hartland and Oconomowoc town pages merge into this guide (guardMerge
in `worker/src/index.js`). Their upcoming events that had no card yet (8: Elm Grove, Brookfield Square, Greenfield, Port
Washington, the Ingleside in Waukesha, Old World Wisconsin's breakfast, Delafield) are added as cards by
`tools/regions/wi/flagship_cards.py` and `tools/flagship/batch/add_cards.py`; the new stored block is
`tools/regions/wi/pages/milwaukee-city-guide-gated.html` (45 to 53 cards, 0.98 MB), saved to the post after the SQL runs.
