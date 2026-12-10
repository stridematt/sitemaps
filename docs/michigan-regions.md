# Michigan: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below was decided from data (D1 town pages and their
upcoming events on Dec 9 2026, Search Console pages and queries for the last 28 and 7 days), not sent for approval.

66 live town pages (`/christmas-events/<town>-mi`; `dearborn-heights-mi` has no `place_id`, so select by path as well as by
`place_id LIKE 'US-MI/%'`). Three city guides already exist: Detroit (29 live event pages, 0.94 MB stored post), Grand Rapids
(37, 0.88 MB) and Lansing (26, 0.71 MB). `/christmas-events/michigan` answers 200 but has no `pages` row in D1 (as Illinois).

Michigan runs in two passes, each with its own branch, PR and SQL file:

1. **Pass 1, metro Detroit** (`mi/pass1`, this file's first table): two suburban region guides and the merge of 47 town pages.
2. **Pass 2, the state** (built Dec 10, `mi/finish`; section "Pass 2" below): the state guide `/michigan-events/best-christmas-activities` with its pool weekend page and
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
| PR | #1010 (Dec 9) |
| After the merge | Matt runs `tools/regions/mi/mi-pass1.sql`; then create both guides published (not drafts: California lesson), live check, weekend pages twice, town redirects, phone check, `phone.json`, gate 11 of 11 |
| Pass 2 | built Dec 10 (section "Pass 2") |

## Files

`tools/regions/mi/`: `split.json` (the map, also in `guardMerge`), `rows.json` (the pass's live event pages),
`events_import.json`, `events_left.json`, `host_fetch.py` and `host_checks.json`, `recheck.json` (also `flag_null`: two
cards D1 stored as free that list no price or a paid ticket), `ev_mi_all.py` (every card), `reg_mi_base.py`, `reg_om.py`,
`reg_wc.py`, `mk_wk.py`, `gate.json`, `mi-pass1.sql` (the one SQL file: the merge, then the region rows, then the free flags),
`pages/`. Build: `cd tools/regions/va && PYTHONPATH=../mi python3 -B build_region.py reg_om /tmp/x.html ../mi/pages/oakland-macomb-guide.html`.

## Next free event number

No new event pages in pass 1. RTT-0099036 was the next free number in `region-guide-playbook.md` on Dec 9; check the other
states' claims before using it.

## Pass 2: the state guide and every other town (Dec 10 2026)

Branch `mi/finish`, one PR, one SQL file (`tools/regions/mi/mi-pass2.sql`). D1 on Dec 10: 27 live town pages outside the two pass 1 guides'
reach (19 in the plan, plus Byron, Holland, Muskegon, Port Huron and the 8 below), 81 live event pages on them, and 3 live event pages with no
town (`city_path` NULL: the Clinton Santa Express, a duplicate Detroit Zoo Wild Lights page, the Lansing llama event). The import
(`ev_import_state.py`, publish day Dec 11) found 41 already over by their own dates; Walk Through the Lights in Richland (a range in its facts,
no date list) was restored by hand (`ev_extra.py`).

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Grand Rapids (city guide) | `/michigan-events/grand-rapids/best-christmas-activities` | allendale, wyoming, holland, muskegon | +2 (45 to 47, 0.90 MB): Christmas at Everett&rsquo;s Gardens (Byron Center), the Letters to Santa mailbox in Hackley Park (Muskegon). The guide already carried Holland&rsquo;s Kerstmarkt, Windmill Island, the Wyoming parade, Michigan&rsquo;s Adventure, Gilmore and the Coopersville Santa Train. |
| Michigan (state guide) | `/michigan-events/best-christmas-activities` | ann-arbor, ypsilanti, howell, brighton, hartland, battle-creek, kalamazoo, portage, flint, fenton, corunna, byron, midland, monroe, port-huron, and `/christmas-events/michigan` | 33: 26 of its own towns + Gilmore (from the Grand Rapids guide), Wonderland of Lights (Lansing), the Comstock Park Lite Show (Grand Rapids), and the pass 1 leads: the Big Bright Light Show, Wild Lights at the Detroit Zoo, Holiday Nights in Greenfield Village, Wayne County LightFest |

Why this split:
- **No new region guides.** After the recheck, Kalamazoo, Battle Creek and Marshall had 12 upcoming events, Flint, Fenton and Frankenmuth 7,
  Livingston County (Howell, Hartland, Brighton) 6. Each is under the 15-event floor, and Flint (815 impressions on its town page) and Battle
  Creek (708) are not big enough metros to justify a thin guide. Ann Arbor, Ypsilanti and Midland have no upcoming events left on the site.
  Worth regions next season (Kalamazoo and Battle Creek first), or a later pass that adds their missing flagship events.
- **Byron is not Byron Center.** `byron-mi` is Byron in Shiawassee County (ZIP 48418, near Flint): it goes to the state guide. Its page also
  carried Christmas at Everett&rsquo;s Gardens in Byron Center, a Grand Rapids suburb, which is a Grand Rapids card (the SQL points it there).
- **Lansing takes no suburbs**: no live town page near Lansing was left.
- The Grand Rapids weekend settings got Byron Center (49315) and Muskegon (4944x) ZIPs, so those cards are not filed under "Beyond".
- **Pass 1 towns that came back live.** Eight pass 1 town pages with no events left (chesterfield, eastpointe, harrison-township,
  macomb-township, romulus, shelby-township, southfield, st-clair-shores) were 'gone' after `mi-pass1.sql` and live again on Dec 10 at
  20:17 UTC (`seen_at`). `mi-pass2.sql` sets them back to 'gone'; their redirects are in the pass 1 `guardMerge` block. Whatever marked them
  live may do it again: check after the SQL.

Host recheck (Dec 10, `p2/host_checks.json`, read by hand into `p2/recheck.json`): 34 host pages. Dropped 3 (the Clinton Santa Express, sold
out; the Owosso North Pole Express, sold out for 2026 per `rtt_trains`; Santa Bruce in Vicksburg, Eventbrite sold out). Carried 3 (403s and an
Eventbrite date widget). No longer free 2 (Hot Cocoa with Santa in Flint, Christmas Tree Painting in Byron): `mi-pass2.sql` sets both D1 free
flags to NULL (editions and page_detail); every other non-free card was compared with D1 and none was stored as free. Dates corrected from the
hosts: Crossroads adds December 26 and 27, Wonderland of Lights runs to December 23 (its event page stopped at December 12), the Comstock Park
Lite Show runs nightly to January 2, the Morning Dish breakfast is December 12 only. Left out: the Coopersville Santa Train page under Allendale
(already a Grand Rapids card under another slug), Christmas at Genesis in Muskegon (a Christmas Eve service).

No new event pages: no flagship event was missing from the towns this page covers (the next free number stays where the other states left it).

### Head terms (pass 2; Search Console, 28 days to Dec 10 2026)

| Page | Head term | Leads with | Left to their own pages (guideSkip) |
|---|---|---|---|
| State guide | christmas events michigan (`/christmas-events/michigan` 498 impressions, 21 clicks at 6.1) | Crossroads Village Christmas (its event page 2,230 impressions, 35 clicks at 7.0, noindex since Dec 9; "crossroads village christmas" and variants about 600) | the other guides&rsquo; leads (Rochester, Detroit Zoo, Greenfield Village, LightFest, Wonderland of Lights, the Comstock Park Lite Show, Fantasyland, HollyDazzle), every parade (Marshall, Holland, Battle Creek and Brighton are over) and the sold-out Santa trains |
| State weekend page | christmas events this weekend michigan | Gilmore Car Museum Winter Wonderland | pools all five guides; Detroit (685 impressions at 8.3), Grand Rapids (822 at 7.5) and Lansing (359 at 8.2) weekend pages rank, so their events are left to them (`wkLeave`) |

Statewide queries are mostly Christmas trains ("christmas train michigan" 1,076, "polar express owosso" 935 and variants): the train guide,
the ride pages and the Owosso museum page keep them.

### Pass 2 status

| Step | Status |
|---|---|
| Split, import, recheck, build, weekend settings, redirects, SQL, gate | done Dec 10 (gate 10 of 11; the phone check runs on the live pages) |
| PR | #1051 |
| SQL | waiting for Matt: `tools/regions/mi/mi-pass2.sql` |
| Publish (coordinator) | after the SQL: create the state guide post (published, `pages/michigan-guide.html`, post title = the H1 above, from the Ohio state guide as template), save the Grand Rapids block (`pages/grand-rapids-city-guide-gated.html`) after a backup and a stored-equals-file check against the Dec 10 download (post id 6b11d478bdca9c3dff9a94db) |
| Live and phone checks | after publishing |

Files: `p2/` (split, rows, skip list, import, extra, host checks, recheck), `ev_extra.py`, `ev_mi_p2.py`, `reg_mi.py`, `flagship_cards.py`,
`mi-pass2.sql`, `pages/michigan-guide.html`, `pages/grand-rapids-city-guide-gated.html`. Build:
`cd tools/regions/va && PYTHONPATH=../mi python3 -B build_region.py reg_mi /tmp/x.html ../mi/pages/michigan-guide.html`.
