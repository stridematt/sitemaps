# Chicago this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/chicago-il.js`. Test: `worker/test/wk-city-chicago-il.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. This was built before the one-file-per-city layout (#698), so it describes
adding to `WK_CITY` in index.js and to `wkmove.test.mjs`; today those are the city's own settings file and test file,
and Stay22 comes from the settings file (no Squarespace step).

Built from section 0 in one afternoon, after the code was made city-neutral (#686). Use it as the worked example.

**1. Prerequisites, checked live from Chrome** (`fetch()` in the console on rallytakesthetrain.com):
- `/christmas-events/chicago-il` redirects to `/illinois-events/chicago/best-christmas-activities` (guide moved, D1 `pages`).
- `/christmas-events/chicago-il/this-weekend` answered 200 (the old weekend page existed).
- State guide `/christmas-events/illinois` answered 200.
- Christmas Live hub: `chicago-il` from `https://rally-social.billowing-wave-c5de.workers.dev/api/globe`; `/api/live?hub=chicago-il` had 25 posts.
- Trains metro: `{ slug: "chicago", ... }` in `TR_METROS` (worker/src/trains.js).

**2. Areas from the guide's own data.** The guide's JSON-LD Events were read in the console and counted by postal code:
83 entries with a Chicago ZIP (606xx), 8 suburban (Glencoe, Glenview, St. Charles, Wheaton, Lisle), 23 without a ZIP.
From that:
- `areas()`: Downtown (60601 to 60607, 60610, 60611, 60654, 60661), North Side, West Side, South Side by ZIP, anything
  outside 606xx is Suburbs, and no ZIP with locality "Chicago" counts as Downtown.
- Area names have no article ("North Side", not "The North Side") because they're used in sentences ("are in North
  Side" reads better than "are in The North Side") and on buttons.
- `hood()`: Downtown splits into "the Loop" and "River North and the Magnificent Mile" for day plans and hotels.
- First live split (Dec 12 and 13): Downtown 26, North Side 12, Suburbs 6, West Side 5, South Side 2.

**3. The rest of `WK_CITY`:**
- `short` and `city` "Chicago", `unit` "area", `lat`/`lng` 41.8781, -87.6298, `r` 0.35, `state` "/christmas-events/illinois".
- Intro: two paragraphs in Matt and Kelsey's voice about Chicago's cold, outdoor season and spread from downtown to the
  suburbs; one outdoor stop and one warm one; family days with grandparents; date night with a sitter.
- `stay`: the Loop, Magnificent Mile, Downtown, Lincoln Park (North Side), West Loop, Hyde Park (South Side), Schaumburg (Suburbs).
- `landmark`: `{ name: "the Christkindlmarket", re: /christkindl/i, main: /christkindlmarket chicago|daley/i, tip: "...go
  when it opens and leave before dark" }`. `landmark.tip` was added for this (the default "go in the morning" doesn't fit
  a market that opens at 11).
- `around`: the L and Metra, downtown garages near the Christkindlmarket and the Magnificent Mile, the CTA's service
  alerts page (https://www.transitchicago.com/alerts/, checked), dressing for the wind off the lake.

**4. Tests:**
- `wkcity.test.mjs` passed for both cities.
- `wkmove.test.mjs` got a Chicago test: its own fixture (six events across Downtown, North Side, West Side and the
  suburbs), and it checks the address, the title, "By area" in the description, Chicago's own intro, the area buttons,
  the Christkindlmarket question, and that nothing from New York appears (no Rockefeller, borough, NYC or Manhattan).
- Two NYC tests used Chicago as the example of a city that hadn't moved; they now use Boston. Do the same when the next
  city is one of those examples.
- Test mocks: the D1 mock in `wkmove.test.mjs` returns the Chicago move too.

**5. Merge and live check:**
- PR #688; Matt merged; `await wkCheck("/christmas-events/chicago-il", "/illinois-events/chicago/best-christmas-activities")`
  passed 34 of 34.
- Live page: title "51 Christmas Events in Chicago This Weekend (Dec 12 and 13)", 12 quick answers including the
  Christkindlmarket one, 7 Christmas Live videos, day plans, hotels, 555 KB of HTML.

**6. Stay22** (Matt asked; done in his admin tab):
- The Stay22 block in Squarespace's HEADER code injection was NYC-only. It became a `CITY` table keyed by path; Chicago's
  entry: lat 41.8827, lng -87.6233, `v` "the Loop, Chicago", `c` "chicago-this-weekend-map".
- Edited with the CodeMirror API (replace only that block, parse-check, Save). About 5 minutes later (Worker page cache)
  the Chicago hotel links were stay22.com links and the map showed; NYC was unchanged. Docs: #692.

**7. Search Console check** (Supermetrics, Dec 7, last 28 days):
- Pages checked: both guide addresses, both weekend addresses, the Illinois guide and `/christmas-train-rides/near/chicago`.
- Query: `ds GW`, account `sc-domain:rallytakesthetrain.com`, report `STANDARD`, fields `page,query,impressions,clicks,position`,
  filter `page =@ chicago/best-christmas-activities OR page =@ christmas-events/chicago-il OR page =@ christmas-train-rides/near/chicago OR page =@ christmas-events/illinois`.
  A plain `page =@ chicago` filter returns over 1,000 event-page rows; filter to these pages.
- Result: no cannibalization. The old weekend address only had "christmas events today" (position 1.5); the guide had
  the season queries; the only shared queries were two venue names (7 impressions).
- The new weekend address had no data yet on launch day. The guide ranked weakly for head terms (about 64 for "christmas
  events in chicago") after its own move: that's the bigger opportunity. Recheck in two weeks.

**8. FareHarbor inventory** (Matt: "there has to be more FareHarbor opportunities in Chicago"):
- The weekend page showed only 2 partners. `/__rtt/offers?lat=41.8781&lng=-87.6298&r=60` returned 9 offers in all.
- Marketplace scan (partner.fareharbor.com, hello@), box ne 42.20,-87.50 to sw 41.60,-88.10, words christmas, xmas,
  santa, festive, holiday, winter, lights, cocoa, sleigh, nutcracker, gingerbread, elf, grinch, ornament, wreath, carol,
  ugly sweater, north pole, snow: 601 listings, 39 hits.
- Most hits were already live or not Christmas outings (architecture, river, kayak, charter, pizza tours matching
  "winter" or "lights").
- Four were missing and added: Chicago River Sleigh Rides ($29.19 a person; Dec 12 to 20), Drive-Through Holiday Lights at
  Willow Hills, Northbrook ($40 a car; 28 nights to Jan 3), Winter Fireworks Cruise ($46.70 adults, $29.19 kids; Dec 19),
  Yule Log Cake Class at Bettie's ($165; adults). Dates and prices came from the fareharbor.com bookability and
  price-preview calls.
- The sleigh rides had come in with the Dec 6 worldwide sweep as an automatic row but never showed near Chicago;
  `build_city.mjs` makes them reviewed.
- `tools/offers/cities/chicago.json` records the scan, what was left out and why. SQL `tools/offers/chicago-2026-12-07.sql`
  (PR #695); Matt runs it on D1, and the availability job fills the open dates within about 30 minutes.
- The copy check in `build_city.mjs` rejects "magi" anywhere, so "Willow Hills Winter Magic" is listed as "Drive-Through
  Holiday Lights at Willow Hills".

**9. Still open for Chicago:** Matt's approval of the intro wording (he merged it), a phone booking test (same code as
NYC), and the two-week Search Console recheck.

PRs: #686 (city-neutral code, settings test, live check), #688 (Chicago), #690 (search as a GA key event), #692 (Stay22
docs), #695 (Chicago FareHarbor offers), and this record.
