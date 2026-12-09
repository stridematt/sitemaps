# Florida: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). Florida has 135 live town pages and 11 city flagships (Orlando,
Jacksonville, Miami, St. Petersburg, Tampa, Fort Myers, West Palm Beach, Sarasota, Gainesville, Port Saint Lucie, Port
Orange), so it runs in passes, each with its own branch, PR and SQL file:

1. **Orlando and Central Florida** (this file's first table, Dec 9 2026): Seminole and West Volusia, Lake County and The
   Villages, the Space Coast, the Orlando suburbs and Osceola County (onto the Orlando guide), and the Daytona beaches (onto
   the Port Orange guide).
2. **Tampa Bay and the Gulf Coast**: the Tampa, St. Petersburg, Sarasota and Fort Myers city guides take their suburbs;
   Lakeland and Polk County, Clearwater and Pinellas, Hernando and Pasco.
3. **South Florida**: the Miami, West Palm Beach and Port Saint Lucie city guides; Fort Lauderdale and Broward.
4. **North Florida and the Panhandle**, then the state guide (`/florida-events/best-christmas-activities`, state pool
   weekend page, whole-state counts), which takes every town no region takes (Tallahassee, Pensacola, Ocala, St. Augustine
   and the rest) and `/christmas-events/florida`. Until then the region guides link to `/christmas-events/florida` as the
   state page.

## Pass 1: Orlando and Central Florida (Dec 9 2026)

41 town pages, 205 live event pages on them, of which 138 are still to come by their own dates. 20 of those were already
cards on the Orlando and Port Orange guides; the other 118 became cards (`tools/regions/ev_import_state.py`, with `evparse.py` for the long runs such as Christmas at Gaylord Palms), and every host
page was rechecked on Dec 9 (`tools/regions/fl/recheck.json`): 15 dropped (sold out, gone, a different date, and the Sanford
Parade of Lights, which the city canceled because of flooding at Lake Monroe), 8 carried with their event page's check
date (the host could not be read), 12 changed to "No price listed by the host". Two pages had no host link or text and are
left out (`events_left.json`).

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Sanford and Seminole County (key `seminole-county`) | `/florida-events/sanford/best-christmas-activities` | Sanford, Oviedo, Lake Mary, Longwood, Casselberry, Winter Springs, Altamonte Springs, DeBary, Deltona, Orange City, DeLand | 30 |
| Clermont and Lake County | `/florida-events/lake-county/best-christmas-activities` | Clermont, Groveland, Mount Dora, Leesburg, Eustis, Tavares, The Villages, Lady Lake, Fruitland Park, Winter Garden | 24 |
| Melbourne and the Space Coast | `/florida-events/space-coast/best-christmas-activities` | Melbourne, Palm Bay, Cocoa, Rockledge | 22 |
| Orlando (city guide, existing) | `/florida-events/orlando/best-christmas-activities` | Winter Park, Maitland, Apopka, Ocoee, Kissimmee, St. Cloud, Celebration, Davenport | +18 cards (89, 1.37 MB) |
| Port Orange (city guide, existing) | `/florida-events/port-orange/best-christmas-activities` | Daytona Beach, Ormond Beach, New Smyrna Beach, Edgewater | +10 cards (36) |

Why this split:
- Orlando's guide is already 1.18 MB with 70 cards, so only the towns within about 25 minutes go onto it: Winter Park,
  Maitland, Apopka and Ocoee, and Kissimmee, St. Cloud, Celebration and Davenport. Kissimmee on its own had 13 upcoming
  events, under the 15-event rule for a region, and the Orlando guide already carries its four biggest (Gaylord Palms, the
  Kissimmee lakefront lights and snow, Now Snowing in Celebration, the Boggy Creek Christmas festival).
- Port Orange's guide (0.63 MB, 26 cards) already lists Ormond Beach, Daytona Beach and New Smyrna Beach events, so those
  town pages go to it.
- West Volusia (DeLand, Deltona, DeBary, Orange City) had 13 upcoming events, under 15, and sits across the St. Johns River
  from Sanford, so it joins the Sanford guide.
- Winter Garden and Windermere go with Clermont: the same west Orange and south Lake corridor on State Road 50.
- Ocala (Marion County) waits for the state guide or the Gainesville guide in a later pass.
- The Sanford guide's key is `seminole-county` (base `/christmas-events/seminole-county-fl`, a placeholder): `/christmas-events/sanford-fl`
  is a real town page this guide takes in, so it cannot be the guide's base. The address keeps the searched name, Sanford.
- The SQL runs the merge first (town pages `gone`), then the region guide rows, so no guide shares a place with a live
  town page (`pg_one_live_city`).
- The new long-run reader (`evparse.py`) was used only for events the first import missed: it reads single-day rows without
  their start times, so the events already imported keep their first rows.
- The Orlando guide's card for the Sanford Parade of Lights is taken off (`tools/regions/fl/drop_card.py`): the city canceled it.

## Head terms (Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Sanford and Seminole County | Sanford | DeLand Christmas Light Show | Deltona Holiday Parade |
| Clermont and Lake County | Lake County | Leesburg Christmas Festival and parade | Groveland Christmas Parade |
| Melbourne and the Space Coast | Space Coast | Holiday Lights at Brevard Zoo | Cocoa Beach Christmas Boat Parade |
| Orlando, Port Orange (existing) | unchanged | unchanged | unchanged |

Parades lead the area's searches (Leesburg 341 impressions, Sanford 252, Winter Park 220, Ormond Beach 227, DeLand 154, DeBary
108). Event pages that already win with clicks stay out of the guides' descriptions (`guideSkip`): Light Up the Holidays in
Altamonte Springs (1,882 impressions, 18 clicks), Holiday in the Park in Lake Mary, Butler Express in DeLand, and the Light Up
events in The Villages, Lady Lake, Mount Dora and Clermont (all past).

## Status

| Step | Status |
|---|---|
| Split, import, recheck | done Dec 9 |
| Guides, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages) |
| PR, SQL, publish, live check | done Dec 9: #968 merged, `fl-pass1.sql` run; the three guides created published (template: the Port Saint Lucie guide, no tags), the Orlando and Port Orange blocks saved after a backup and a check that the stored blocks were unchanged; live check passed (guides and weekend pages 200 and indexable, redirects land on their guides, breadcrumbs name the guide) |
| Phone check | done Dec 9 (`tools/regions/fl/phone.json`): every guide and weekend page at 390px measured CLS 0 to 0.01, nothing wider than the screen, no text under 12px. Three loads for the Sanford and Lake County guides and the Sanford weekend page, two for the rest (a background tab ran each load in two to five minutes). Gate 11 of 11. |

## Files

`tools/regions/fl/`: `split.json` (the map, also in `guardMerge`), `events_import.json`, `events_left.json` and
`recheck.json` (cards), `ev_fl_all.py`, `reg_fl_base.py`, `reg_<sanford|lake|space>.py`, `wk_conf.py` and `mk_wk.py`,
`flagship_cards.py` (Orlando and Port Orange cards, written to `pages/<city>-city-guide-gated.html` with
`tools/flagship/batch/add_cards.py`), `drop_card.py`, `gate.json`, `fl-pass1.sql` (the one SQL file), `pages/`.
