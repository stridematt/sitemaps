# Alabama regions (Matt's split, Dec 9 2026)

Built the way docs/state-build-guide.md describes Virginia.

- North Alabama region guide: Huntsville, Decatur, Albertville, Gadsden.
- Mobile and the Gulf Coast region guide: Mobile, Daphne, Saraland, Foley.
- Alabama state guide at /alabama-events/best-christmas-activities: Dothan, Opelika, Auburn, Enterprise, Tuscaloosa,
  plus the biggest events of every guide, a region finder, and a weekend page pooled from the whole state.
- Birmingham and Montgomery keep their city guides. Suburbs go into them: Alabaster, Vestavia Hills and Homewood into
  Birmingham; Prattville and Millbrook into Montgomery. Their events are listed on those guides and the old town pages
  301 there.
- Alabama is on Central time: region modules set tz='America/Chicago' and off='-06:00'.

## Status (Dec 9 2026, 3 am Pacific)

| Step | Status |
|---|---|
| Region scripts made state-aware (Virginia output byte-identical) | done, PR #899 |
| North Alabama guide, weekend page, 1 new event page, SQL | done, PR #899 merged, SQL run, published |
| North Alabama released for indexing (guide and weekend page; the event page stays held) | done, PR #900 |
| Mobile and the Gulf Coast guide | done and released for indexing Dec 9 (guide and weekend page; event pages stay noindex) |
| Alabama state guide `/alabama-events/best-christmas-activities` | done and released for indexing Dec 9 (guide and weekend page; event pages stay noindex) |
| Suburb cards on the Birmingham and Montgomery city guides | done and live Dec 9 (`tools/regions/al/suburb_cards.py`, posts saved from the admin tab) |
| AL redirects, breadcrumbs, merge SQL (`al-merge.sql`) | branch `al-merge`; SQL runs after the PR merges |

### The merge (Dec 9 2026)

`AL_GUIDES` in `worker/src/index.js` 301s each town page and its `/this-weekend` page to the guide that took it in:

| Guide | Towns |
|---|---|
| Huntsville and North Alabama | Albertville, Decatur, Gadsden, Huntsville |
| Mobile and the Gulf Coast | Daphne, Foley, Mobile, Saraland |
| Birmingham (city guide) | Alabaster, Homewood, Vestavia Hills |
| Montgomery (city guide) | Millbrook, Prattville |
| Alabama (state guide) | Auburn, Dothan, Enterprise, Opelika, Tuscaloosa |

`/christmas-events/alabama` (and its `/this-weekend`) goes to the state guide. Breadcrumbs name the guide
(`VA_GUIDE_NAMES` now holds the Alabama guides too; `crumbTidy` runs for any state in `GUIDE_STATE_RE`).

Suburb events checked on the hosts' pages Dec 9 and added as cards before the redirects:
- Birmingham guide: Free Photos with Santa at O.Henry's Coffee (Vestavia Hills, Dec 12, free), Magic City Big Band
  Christmas Show at SoHo Plaza (Homewood, Dec 12, free Eventbrite tickets), A Christmas Story Family Adventure at
  creACTive (Alabaster, Dec 12, $10 to $35).
- Montgomery guide: Christmas Ice Skating Rink at Spillway Park (Prattville, nightly to Dec 31, free; the city says
  sponsors made skating and carousel rides free this season).
- Left off: Breakfast with Santa in Vestavia Hills (already on the guide as Holiday in the Hills Breakfast with Santa),
  Millbrook's Spirit of Christmas parade (first Saturday in December, past), Christmas on Water Ave (Selma, outside the
  Montgomery area), the Alabaster events on Dec 9 (today).
- Pre-existing, not changed: the Montgomery guide has 2 cards with a nested `rtt-xc__sr` span.

Live: https://www.rallytakesthetrain.com/alabama-events/north-alabama/best-christmas-activities and its `/this-weekend`.
Next free event number: RTT-0099036 (Gulf Coast used RTT-0099032 and 0099033; the state guide RTT-0099034 and 0099035).

### Mobile and the Gulf Coast: where the research is

Checked on the host's page (details in `gc-notes.md`): Magic Christmas in Lights at Bellingrath (31st year, to Jan 9),
Christmas Nights in Lights drive-thru at Dauphin Way Baptist (6 to 9 pm nightly Dec 4 to 27), Mobile Ballet's Nutcracker
(Dec 19 2 and 7 pm, Dec 20 2 pm), Mobile Symphony's Swing into the Holidays (Dec 12 7:30 pm, Dec 13 2:30 pm), Christmas at
Colonial Fort Condé (Dec 12, 1 to 4 pm, free), Daphne's Skating with Santa (Dec 17 and 18, 4 to 8 pm, free) and Movie Night
in the Park (Dec 11, free).

New pages proposed (big events missing from the site): Christmas at OWA in Foley (Elf Academy Dec 11 and 12, Santa crafts
Dec 18 to 23, breakfast with Santa Dec 19 to 23; Foley has no other upcoming events) and the Coastal Christmas Walk at
Coastal Church in Daphne (Nights in Lights walk-through, Dec 11 to 13 and 18 to 23, 6 to 9 pm, Santa every night).

All checks done Dec 9 (rest of the notes in `tools/regions/al/gc-notes.md`); built from `ev_gc.py` and `reg_gc.py`. Found but not
added (not big flagship events; Matt's call): the 58th Saraland Christmas Parade (Dec 12, noon to 2 pm, Saraland Area
Chamber, ~66 impressions a month for "saraland christmas parade 2026"), Grinchmas at the Exploreum (Dec 12) and its Noon Year
(Dec 31).
