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
4. **North Florida and the Panhandle**, then the state guide (passes 2 to 4 were done together on Dec 10: see "Florida finish" below) (`/florida-events/best-christmas-activities`, state pool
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

## Florida finish: passes 2 to 4 in one PR (Dec 10 2026)

Matt asked on Dec 10 to finish the United States that day, so the rest of Florida (98 live town pages, 561 live event pages on
them) went in one PR and one SQL file (`tools/regions/fl/fl-finish.sql`). 191 of the 561 were already over by their own dates
(publish day December 11), 10 were duplicates or had no text; 306 became cards (`events_fin.json`, `ev_import_state.py` with
`split_fin.json`), plus seven city guide lead events reused on the state guide (`events_fin_extra.json`). Every host page was
rechecked on Dec 10 (`recheck_fin.json`, raw in `recheck_fin_raw.json`): 8 dropped (sold out, full with a waitlist, cancelled,
or a second event page for the same event: two LEGOLAND Bricktacular pages, the Aloha Islanders show on West Palm Beach), 79
carried, 29 no longer free (their D1 flags go to NULL in the SQL; no other non-free card was stored as free). Winterfest and
Winter Waterland were read in Chrome.

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Fort Lauderdale and Broward County (region, key `broward`) | `/florida-events/fort-lauderdale/best-christmas-activities` | Fort Lauderdale, Pompano Beach, Plantation, Coral Springs, Davie, Pembroke Pines, Dania Beach, Hollywood, Sunrise, Deerfield Beach, Miramar, Weston, Cooper City, Hallandale Beach, Tamarac | 51 |
| Lakeland and Polk County (region, key `polk-county`) | `/florida-events/lakeland/best-christmas-activities` | Lakeland, Winter Haven, Bartow, Auburndale, Lake Wales, Haines City | 23 |
| Spring Hill and the Nature Coast (region, key `nature-coast`) | `/florida-events/spring-hill/best-christmas-activities` | Spring Hill, Brooksville, New Port Richey, Zephyrhills, Inverness | 24 |
| Florida (state guide, key `florida`) | `/florida-events/best-christmas-activities` | Tallahassee, Pensacola, Navarre, Fort Walton Beach, Panama City, St. Augustine, Palm Coast, Ocala, Palatka, and `/christmas-events/florida` | 49 own + 10 reused (59) |
| Miami (city guide) | `/florida-events/miami/best-christmas-activities` | Coral Gables, Miami Beach, Doral, Hialeah, Kendall, Homestead, Aventura, Miami Springs, Palmetto Bay, Pinecrest, North Miami Beach, Cutler Bay, Key Biscayne, Miami Gardens, Hialeah Gardens, Miami Lakes, North Miami, South Miami | +48 (47 to 95, 1.43 MB) |
| West Palm Beach (city guide) | `/florida-events/west-palm-beach/...` | Palm Beach, Boca Raton, Boynton Beach, Palm Beach Gardens, Wellington, Jupiter, Greenacres, Royal Palm Beach | +20 (65, 1.12 MB) |
| St. Petersburg (city guide) | `/florida-events/st-petersburg/...` | Gulfport, Pinellas Park, Seminole, Largo, Clearwater, Dunedin, Safety Harbor, Oldsmar, Palm Harbor, Tarpon Springs | +29 (75, 1.19 MB) |
| Jacksonville (city guide) | `/florida-events/jacksonville/...` | Jacksonville Beach, Ponte Vedra, Fernandina Beach, Orange Park, Fleming Island, Green Cove Springs, Middleburg, Keystone Heights | +21 (70, 1.17 MB) |
| Tampa (city guide) | `/florida-events/tampa/...` | Brandon, Riverview, Plant City, Wesley Chapel, Temple Terrace | +10 (52) |
| Sarasota (city guide) | `/florida-events/sarasota/...` | Bradenton, Holmes Beach, Ellenton, Venice, North Port, Englewood | +9 (53) |
| Fort Myers (city guide) | `/florida-events/fort-myers/...` | Cape Coral, Bonita Springs, North Fort Myers, Punta Gorda, Port Charlotte | +8 (57) |
| Port Saint Lucie (city guide) | `/florida-events/port-saint-lucie/...` | Stuart, Fort Pierce, Palm City | +6 (32) |

Why this split:
- City guides take every town within about 30 minutes; each stays under 1.5 MB (Miami is the largest, 1.43 MB with 95 cards).
- Broward (51 upcoming events, the Fort Lauderdale weekend page at 602 impressions) is a region of its own: Miami's guide could not
  take both Miami-Dade and Broward under 1.5 MB.
- Polk County (23 after the recheck) and Hernando and Pasco (24) pass the 15-event floor; Lakeland (571 impressions) and Spring Hill
  (822) are the searched towns. Plant City and Wesley Chapel go to Tampa (their events were already Tampa-area cards).
- North Florida, the Panhandle, St. Augustine, Palm Coast and Ocala go to the state guide: Tallahassee (22 live event pages, 14 upcoming with Wakulla)
  and Pensacola (16, 10 upcoming with Gulf Breeze and Pace) are each under the floor alone, and the state guide stays under 1 MB with them.
- Seven pass 1 town pages (Apopka, Davenport, Leesburg, Ocoee, St. Cloud, Tavares, Winter Springs) were live again in D1 with no
  events; the SQL sets them back to gone (their redirects are already in pass 1's `guardMerge`).
- The city weekend settings got areas for the new suburbs (Boca Raton, North Fort Myers and Alva, Dunedin, Tarpon Springs and North
  Pinellas, Orange Park and Clay County, and ZIP codes for Kendall, Miami Gardens, North Port, Fort Pierce, Palm City, Ponte Vedra).
- Left out by the importer as duplicates of cards already on a guide: the Christmas Family Ball (Aventura), the Bonita Springs stroll,
  Ocala's Nutcracker, Sandi's light shows, Navarre's Saturday with Santa, Santa's Village at Port Charlotte, Soul Santa at Walker-Ford
  and Symphony in Lights at Wiregrass. No new event pages.

### Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Fort Lauderdale and Broward | Fort Lauderdale | Winterfest Boat Parade | Flamingo Gardens Winter Wonderland | Snowman Experience at Dania Pointe (45 clicks at 4.1), Coral Springs parade, Polar Express |
| Lakeland and Polk County | Lakeland | LEGOLAND Christmas Bricktacular | Fort Meade Christmas Parade | Frozen at Lakeland Community Theatre (18 clicks at 3.3); the Lakeland, Bartow parades and SnowFest are past |
| Spring Hill and the Nature Coast | Spring Hill | Weeki Wachee Winter Waterland | Weeki Wachee Christmas Boat Parade | Brooksville Christmas Parade (3 clicks at 5.4) |
| Florida (state) | Florida | Oven Park Holiday Light Display (Tallahassee) | Pensacola Winterfest | Nights of Lights, Enchant, Christmas Town, Gaylord Palms, ZooLights, the North Pole Express, the Ocala parade, the region leads |

The state weekend page pools all 17 Florida guides (`poolTop: 50`) and leaves the nine city guides whose own weekend pages rank
(Miami, Orlando, St. Petersburg, West Palm Beach, Jacksonville, Fort Myers, Tampa, Gainesville, Sarasota) to them (`wkLeave`).
The state guide's post title is "Christmas Events in Florida for Kids, Families and Couples (2026)" (the Missouri lesson).

### Status (finish)

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (the phone check runs on the live pages) |
| PR, SQL | waiting for Matt: `tools/regions/fl/fl-finish.sql` (merge first, then guide rows, then free flags) |
| Publish (coordinator) | after the SQL: the four guides created published (template: a live Florida region guide, no tags; state guide title above), and the eight city guide blocks (`pages/<city>-city-guide-gated.html`) saved after a backup and a check that the stored `ke-gated` region is the one these were built from (`?format=json` downloaded Dec 10 12:25 PT) |
| Live and phone checks | after publishing |

Files: `split_fin.json`, `events_fin.json`, `events_fin_extra.json`, `events_fin_left.json`, `recheck_fin.json`, `recheck_fin_raw.json`,
`ev_fin_all.py`, `reg_fin_base.py`, `reg_broward.py`, `reg_polk.py`, `reg_nature.py`, `reg_florida.py`, `wk_conf_fin.py`, `mk_wk_fin.py`,
`flagship_cards_fin.py`, `gate.json` (pass 1's is `gate-pass1.json`), `fl-finish.sql`, `pages/`.

## Pass 2: Tallahassee, Pensacola and the Emerald Coast, St. Augustine (Dec 10 2026)

Matt approved at 18:05 PT ("each get their own region guide, linked from the Florida state guide"). One PR, one SQL file
(`tools/regions/fl/fl-pass2.sql`); nothing published by this agent.

| Guide | Address | Town pages | Cards (Dec 11) | Leads (guide / weekend) |
|---|---|---|---|---|
| Tallahassee and the Big Bend | `/florida-events/tallahassee/best-christmas-activities` | tallahassee | 14 (8 free) | Oven Park Holiday Light Display / Candy Cane Lane |
| Pensacola and the Emerald Coast | `/florida-events/pensacola/best-christmas-activities` | pensacola, navarre, fort-walton-beach, panama-city | 17 (7 free) | Winterfest Christmas Special / Pensacola Christmas Parade |
| St. Augustine and Palm Coast | `/florida-events/st-augustine/best-christmas-activities` | st-augustine, palm-coast, palatka | 15 (4 free) | Ancient City Farmstead Christmas / Holiday Regatta of Lights |
| Florida (state guide, rebuilt) | `/florida-events/best-christmas-activities` | ocala, `/christmas-events/florida` | 18 | Ocala Winter Wonderland / World Equestrian Center Breakfast with Santa |

- Keys `tallahassee-area`, `pensacola-area`, `st-augustine-area` (places `US-FL/<key>`, placeholder bases `/christmas-events/<key>-fl`).
- Redirects: the towns move in the Florida finish `guardMerge` block; `RTT_GUARD_FALLBACK` keeps them on the state guide until each region
  guide answers 200 (`flredirects.test.mjs`, `test/lib/flredirects.mjs`).
- Search Console: event pages that win their names keep them (`guideSkip`): Elf Night at Oven Park (6 clicks at 2.9), the Tallahassee
  Nutcracker (4 clicks at 4.4), the Pensacola Elf Parade and the Navarre parade (past). Nights of Lights is the Jacksonville guide's
  landmark, so the St. Augustine guide carries its card (the same event page) but leads with the Ancient City Farmstead.
- The state guide keeps Ocala plus the leads of every other guide, reuses four new-region leads (the Oven Park lights, the Wakulla
  Christmas cruise, the Winterfest show, the St. Augustine regatta), lists the three new guides first in its region finder, and its
  post title now starts "Christmas Events in Florida for Kids, Families and Couples (2026)" (the Missouri lesson).
- Three cards whose host pages no longer say free (The Living Christmas Story, the Pensacola parade, Bunnell Christmas) dropped their
  "free" sentences (`ev_fin_all.py`).
- No new event pages. Gate 10 of 11 (phone check on the live pages).
