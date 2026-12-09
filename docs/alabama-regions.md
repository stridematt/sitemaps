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
| North Alabama released for indexing (guide and weekend page; the event page stays held) | this PR |
| Mobile and the Gulf Coast guide | researching (notes `tools/regions/al/gc-notes.md`) |
| Alabama state guide `/alabama-events/best-christmas-activities` | not started |
| Suburbs into Birmingham and Montgomery, AL redirects and breadcrumbs (merge) | not started, after every guide is released |

Live: https://www.rallytakesthetrain.com/alabama-events/north-alabama/best-christmas-activities and its `/this-weekend`.
Next free event number: RTT-0099032.

### Mobile and the Gulf Coast: where the research is

Checked on the host's page (details in `gc-notes.md`): Magic Christmas in Lights at Bellingrath (31st year, to Jan 9),
Christmas Nights in Lights drive-thru at Dauphin Way Baptist (6 to 9 pm nightly Dec 4 to 27), Mobile Ballet's Nutcracker
(Dec 19 2 and 7 pm, Dec 20 2 pm), Mobile Symphony's Swing into the Holidays (Dec 12 7:30 pm, Dec 13 2:30 pm), Christmas at
Colonial Fort Condé (Dec 12, 1 to 4 pm, free), Daphne's Skating with Santa (Dec 17 and 18, 4 to 8 pm, free) and Movie Night
in the Park (Dec 11, free).

New pages proposed (big events missing from the site): Christmas at OWA in Foley (Elf Academy Dec 11 and 12, Santa crafts
Dec 18 to 23, breakfast with Santa Dec 19 to 23; Foley has no other upcoming events) and the Coastal Christmas Walk at
Coastal Church in Daphne (Nights in Lights walk-through, Dec 11 to 13 and 18 to 23, 6 to 9 pm, Santa every night).

Still to check: the Mobile library programs, LoDa ArtWalk, the Semmes parade, the Admiral Hotel breakfast, the
Gingerbread Brunch, Saraland's Mistletoe Market, Citronelle's Christmas on the Farm, the Fairhope gingerbread class and
the Eastern Shore giveaway; Search Console for the area; coordinates; then `ev_gc.py`, `reg_gc.py` and the same steps as
North Alabama (state-build-guide.md, "Another state").
