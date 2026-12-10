# Michigan: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below was decided from data (D1 town pages and their
upcoming events on Dec 9 2026, Search Console pages and queries for the last 28 and 7 days), not sent for approval.

66 live town pages (`/christmas-events/<town>-mi`; `dearborn-heights-mi` has no `place_id`, so select by path as well as by
`place_id LIKE 'US-MI/%'`). Three city guides already exist: Detroit (29 live event pages, 0.94 MB stored post), Grand Rapids
(37, 0.88 MB) and Lansing (26, 0.71 MB). `/christmas-events/michigan` answers 200 but has no `pages` row in D1 (as Illinois).

Michigan runs in two passes, each with its own branch, PR and SQL file:

1. **Pass 1, metro Detroit** (`mi/pass1`, this file's first table): two suburban region guides and the merge of 47 town pages.
2. **Pass 2, the state** (to do): the state guide `/michigan-events/best-christmas-activities` with its pool weekend page and
   whole-state counts, the other 19 town pages (Battle Creek, Flint, Kalamazoo, Howell, Allendale, Ann Arbor, Byron, Holland,
   Midland, Muskegon, Brighton, Hartland, Portage, Fenton, Monroe, Ypsilanti, Corunna, Wyoming, Port Huron), suburb cards for
   Grand Rapids (Allendale, Wyoming) and Lansing if they fit, and `/christmas-events/michigan`. Until then the region guides
   link to `/christmas-events/michigan` as the state page.

## Pass 1: metro Detroit (Dec 9 2026)

47 town pages, 166 live event pages on them. The import (`tools/regions/ev_import_state.py` with `evparse.py`) found 71 already
over by their own dates and 3 with no host link or text (Holidays in Heritage in Canton, the Nutcracker Tea in Grosse Pointe,
Cookies for Santa in Redford), and made 91 cards. Every host page was reopened on Dec 9 (`mi/host_fetch.py`, a plain fetch
every 3 seconds; `host_checks.json`), and every "sold out" and "cancel" hit read by hand: 11 dropped (5 sold out, 2 cancelled,
3 whose "host" was a blog or tourism listing with no organizer page found, 1 repeat of another Glenlore Trails card), 17 carried
with their event page's check (Nov 17 to 28: 403s, booking widgets, PDFs, Facebook), 3 changed to "No price listed by the host".
MI Bright Lights' ticket link was gone; its own site (mibrightlights.com) confirmed the dates. All in `recheck.json`.

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Oakland and Macomb Counties | `/michigan-events/oakland-macomb/best-christmas-activities` | royal-oak, rochester, rochester-hills, village-of-clarkston, auburn-hills, ortonville, milford, holly, birmingham, southfield, troy, south-lyon, pontiac, novi, lake-orion, farmington-hills, farmington, commerce-township, clinton-township, sterling-heights, warren, macomb-township, harrison-township, shelby-township, chesterfield, roseville, eastpointe, st-clair-shores | 42 |
| Dearborn and Wayne County | `/michigan-events/wayne-county/best-christmas-activities` | dearborn, dearborn-heights, brownstown, livonia, westland, taylor, northville, wyandotte, trenton, redford, plymouth, garden-city, belleville, lincoln-park, canton, romulus, southgate, grosse-pointe, grosse-pointe-farms | 38 |

Why this split:
- Macomb County alone had 13 imported events, 7 after the recheck (under the 15-event rule), so it joins Oakland County, its
  neighbor; the Grosse Pointes are in Wayne County and join that guide.
- Detroit's guide (0.94 MB) already carries the suburbs' headliners (the Big Bright Light Show, Wild Lights, Winter Wonder
  Lights, Greenfield Village, LightFest, Fantasyland, Glenlore Trails). They are cards on the region guides too (Washington
  lesson); Detroit keeps its own cards and takes no suburbs.
- Sizes (stored block): Oakland and Macomb 0.82 MB, Wayne County 0.77 MB.
- Ann Arbor, Ypsilanti, Howell, Brighton and Hartland (Washtenaw and Livingston) had 8 upcoming events between them: pass 2,
  on the state guide.

## Head terms (Search Console, 28 days to Dec 9 2026)

Statewide queries are almost all Christmas trains ("polar express michigan", "north pole express michigan": the train
guide's). Suburban searches name events, not places: the Big Bright Light Show event page (3,501 impressions, position 8),
Fantasyland (1,486; "fantasyland lincoln park" and variants about 960), Wayne County LightFest (1,059), Winter Wonder Lights
(854), Greenfield Village Holiday Nights (604), HollyDazzle (about 300). The parades and tree lightings people searched
(Milford, Clarkston, Birmingham, Lake Orion, Canton, Livonia, Roseville, Sterling Heights) are over. Since Dec 9 every event
page is noindex (#984), so the guides lead with those names.

| Page | Head term | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|---|
| Oakland and Macomb Counties | christmas events oakland county | Oakland County | Rochester Light Show (the Big Bright Light Show) | HollyDazzle in Holly |
| Dearborn and Wayne County | christmas events wayne county | Wayne County | Hines Park LightFest (Wayne County LightFest; the Detroit weekend page names the long form) | Fantasyland in Lincoln Park |
| Detroit, Grand Rapids, Lansing (existing) | christmas events + the city | the city | (unchanged) | (unchanged) |

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Import, host recheck | done Dec 9 (166 event bodies downloaded from the Squarespace site domain at 5 a minute) |
| Guides, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages after publishing) |
| PR | open, see the claim file |
| After the merge | Matt runs `tools/regions/mi/mi-pass1.sql`; then create both guides published (not drafts: California lesson), live check, weekend pages twice, town redirects, phone check, `phone.json`, gate 11 of 11 |
| Pass 2 | to do |

## Files

`tools/regions/mi/`: `split.json` (the map, also in `guardMerge`), `rows.json` (the pass's live event pages),
`events_import.json`, `events_left.json`, `host_fetch.py` and `host_checks.json`, `recheck.json` (also `flag_null`: two
cards D1 stored as free that list no price or a paid ticket), `ev_mi_all.py` (every card), `reg_mi_base.py`, `reg_om.py`,
`reg_wc.py`, `mk_wk.py`, `gate.json`, `mi-pass1.sql` (the one SQL file: the merge, then the region rows, then the free flags),
`pages/`. Build: `cd tools/regions/va && PYTHONPATH=../mi python3 -B build_region.py reg_om /tmp/x.html ../mi/pages/oakland-macomb-guide.html`.

## Next free event number

No new event pages in pass 1. RTT-0099036 was the next free number in `region-guide-playbook.md` on Dec 9; check the other
states' claims before using it.
