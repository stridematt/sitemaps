# New Mexico: guides, towns and status

New Mexico, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/nm/nm-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Albuquerque was already a city guide (its town page moved earlier). "-nm" has no foreign look-alike pages in D1 (every
`/christmas-events/%-nm` town page carries a `US-NM/` place), so `rfLiveCities` needed no change. `/christmas-events/new-mexico` has no
D1 row but 76 impressions in 28 days; it goes to the state guide. New Mexico is on Mountain Time: `tz` `America/Denver`, `-07:00`. The
`/new-mexico-events` blog collection already exists (the Albuquerque guide lives in it).

## The split (Dec 10 2026)

12 live town pages with 39 live event pages not marked ended, plus two Christmas on the Pecos pages (below). 22 had a date on or after
December 11; with the two Pecos pages and the reused lead events, 21 cards across the two guides.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Albuquerque (city guide) | `/new-mexico-events/albuquerque/best-christmas-activities` | Belen, Bernalillo, Corrales, Rio Rancho, Los Lunas, Edgewood | +5 (46 to 51, 0.94 MB) | suburbs within about 40 minutes; the guide already carries their headline events (the Belen lights and Miracle on Main, Corrales' Noche de Luces, Rio Rancho's Winterfest). New cards: the Festival of Nativities in Corrales, Edgewood's Balloon Glow and Ornament Decorating, Santa's Coming into Town in Los Lunas, Santa Paws in Rio Rancho |
| New Mexico (state guide) | `/new-mexico-events/best-christmas-activities` | Santa Fe, Las Cruces, Los Alamos, Carlsbad, Farmington, Roswell | 16 (11 own + 5 reused) | no cluster reaches the 15-event floor (Santa Fe 7 with the reused ones, Los Alamos 3, Las Cruces 3, Carlsbad 2; Farmington and Roswell have none still to come). The Carlsbad town page (463 impressions, 12 clicks) and Christmas on the Pecos are the searched names |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (27 pages).
  `tools/regions/ev_import_state.py` built 14 cards (`events_import.json`); `ev_extra.py` restores the two Christmas on the Pecos pages
  (`events_extra.json`), whose about text the importer could not read; the state guide's lead events from the Albuquerque guide (River of
  Lights, Las Posadas, the Canyon Road Farolito Walk, La Luz de las Noches, Pablo's Holiday Express) were imported again with an empty
  guides folder (`events_reuse.json`, the Maryland lesson) and rechecked.
- **Christmas on the Pecos**: the boat tours and Pecos Express pages (Carlsbad) answer 200 on Squarespace, and the host lists every night to
  December 31, but D1 marked them `gone` on Nov 28 with the Carlsbad town page's other rows. The SQL makes them live again.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): every host fetched one every 3 seconds, then our own Chrome tab over every
  page the script could not fully read. Carried: Fort Selden's Noche de las Luminarias (the state's ticket page answers an error) and
  Pablo's Holiday Express (Sky Railway's calendar draws its dates later). Skate Dona Ana moved to skatedonaana.com.
- `ev_nm_all.py` fixes: La Luz de las Noches gets a row per open night (December 17 to 31, closed 24 and 25; never a range row that starts
  in the future), the Pecos cards their departure times, the Santa Fe gingerbread card its one session (December 12), and five bodies that
  opened mid-thought an opening sentence from the same page.
- Free flags: Las Posadas, the Farolito Walk, Edgewood's Ornament Decorating and Santa Paws are stored as free but their hosts do not say
  free (NULL); Old Mesilla's carols are "Price: Free" on Visit Las Cruces (1). Both `editions` and `page_detail`.
- No new event pages: the flagship the state guide needed (Christmas on the Pecos) already had pages.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| New Mexico | New Mexico | Christmas on the Pecos ("christmas on the pecos 2026" 174 on the Carlsbad town page, 95 on the boat page at 8.5, no clicks) | Las Posadas on the Santa Fe Plaza (December 13) | River of Lights (959 at 8.9), the Twinkle Light Parade (2,391), the ABQ Ride Luminaria Tour, the train rides (the New Mexico train guide, 3,683 with 96 clicks) |
| Albuquerque (existing) | unchanged | unchanged | unchanged | |

Served title from the harness: "New Mexico Christmas Events 2026: 16 Kids Activities, 4 Free" (live, the pool adds the Albuquerque guide's counts).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/nm/nm-all.sql` (merge first, then the state guide rows, the Pecos pages live again, the free flags) |
| Publish (coordinator) | after the SQL: the state guide created published (`pages/new-mexico-guide.html`, title "Christmas Events in New Mexico for Kids, Families and Couples (2026): Santa Fe, Las Cruces, Carlsbad and Every Region"), then the Albuquerque guide's block saved from `pages/albuquerque-city-guide-gated.html` (back up the stored block first and check it equals the served `ke-gated` region) |
| Live check, phone check | after publishing |

## Files

`tools/regions/nm/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `events_extra.json`, `events_reuse.json`,
`ev_extra.py`, `recheck_raw.json`, `recheck.json`, `ev_nm_all.py`, `flagship_cards.py`, `reg_nm.py`, `mk_wk.py`, `gate.json`, `nm-all.sql`,
`pages/`. Worker: `wk-cities/new-mexico-nm.js`, two suburb areas in `wk-cities/albuquerque-nm.js`, the `guardMerge("nm", ...)` block in
`index.js`, tests `nmredirects`, `wk-city-new-mexico-nm`.

Build: `cd tools/regions/va && PYTHONPATH=../nm python3 -B build_region.py reg_nm /tmp/x.html ../nm/pages/new-mexico-guide.html`.
