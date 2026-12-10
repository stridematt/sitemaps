# Wisconsin: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below is from data (D1 town pages and their upcoming
events on Dec 9 2026, Search Console pages and queries for the last 28 and 7 days), not sent for approval.

## The numbers (D1, Dec 9 2026)

- 42 live Wisconsin town pages (`place_id LIKE 'US-WI/%'`), 222 live event pages on them with no `ended_at`, 117 still
  upcoming by their stored end dates. One city guide already live: Milwaukee (45 cards, 0.90 MB stored post).
- Every upcoming event page was downloaded from the Squarespace site domain (`?format=json` bodies, one every 12 seconds,
  under the 5-a-minute share of the site's rate limit) and imported with `tools/regions/ev_import_state.py`.

## The split

Wisconsin runs in two passes, each with its own branch, PR and SQL file.

| Guide | Address | Town pages it takes in | Cards | Pass | Why |
|---|---|---|---|---|---|
| Madison and Dane County | `/wisconsin-events/madison/best-christmas-activities` | madison, fitchburg, middleton, verona, waunakee, deforest, sun-prairie, stoughton, mount-horeb, new-glarus, spring-green | 24 | 1 | The biggest Wisconsin town page (Madison: 2,741 impressions, 150 clicks); Zoo Lights, Olbrich, Overture, Waunakee and Fitchburg lights, Verona, Mount Horeb, New Glarus |
| Green Bay and the Fox Cities | `/wisconsin-events/green-bay/best-christmas-activities` | green-bay, de-pere, howard, appleton, neenah, oshkosh, manitowoc | 23 | 1 | Green Bay (643), Appleton (523), Oshkosh, Neenah searches; Garden of Lights, Timber Rattlers lights, the Neville, the Paine |
| Janesville, Beloit and Lake Geneva | `/wisconsin-events/janesville/best-christmas-activities` | janesville, beloit, edgerton, milton, whitewater, lake-geneva, east-troy | 17 | 1 | Home Run Holiday Lights (1,777), Rotary Botanical Gardens ("janesville christmas lights" 201), Lake Geneva searches |
| Milwaukee (city guide, existing) | `/wisconsin-events/milwaukee/best-christmas-activities` | menomonee-falls, brookfield, greenfield, new-berlin, oak-creek, delafield, hartland, oconomowoc | +8 (53) | 1 | suburbs within about 30 minutes; most of their events were already Milwaukee cards (Falls Christkindl, Enchantment in the Park, Old World Wisconsin) |
| Wisconsin (state guide) | `/wisconsin-events/best-christmas-activities` | eau-claire, baraboo, hudson, hammond, la-crosse, kenosha, racine, watertown, beaver-dam | about 31 | 2 | Eau Claire and Chippewa Falls (14 upcoming), Baraboo and the Dells (7), Kenosha (646 impressions) and Racine (595), Watertown (1,006), Beaver Dam (556); plus the biggest events of every guide; `/christmas-events/wisconsin` |

Why this split:
- Each pass 1 region has 15 or more upcoming events and a town people search. Madison, Green Bay and Janesville guides reuse
  their town pages' places (`US-WI/<key>`): the merge runs first in the SQL file, as for Long Beach in California.
- Eau Claire alone had 14 upcoming events (under 15) and Hudson and La Crosse are far from it, so the west goes to the state
  guide in pass 2 with the Dells, Kenosha and Racine (Kenosha and Racine have 5 upcoming events between them).
- The East Troy Christmas trains, the Grand Geneva trolley, Old World Wisconsin's Home for the Holidays and the Carnival of
  Lights in Caledonia are already Milwaukee cards; the importer skips them on the region guides (one card per event).

### Pass 1 recheck (Dec 9 2026, `tools/regions/wi/recheck.json`)

75 host pages reopened with a plain fetch, one every 3 seconds (`host_checks.json`), and every sold-out hit read in context.
2 dropped (the Polar Express in Green Bay: sold out and a train ride with its own ride page; The Edgewater's two Santa
breakfasts: sold out), 1 duplicate dropped (the Children's Museum of Green Bay breakfast was filed twice), 26 carried (403,
406 and 402 answers, and pages that print a range or a booking widget instead of the dates), 4 changed to "No price listed by
the host" (the Neenah-Menasha Santa float, the Central Library puppet show, Santa at Fitchburg Fire Station 1, the Delafield
storytime) with their D1 free flags set to NULL in the SQL. Kept after reading the context: Hearthstone (only its Saturday
11 am tours are sold out) and Nutcracker in the Castle (guided tours sold out on most dates; its card says so). Henry Vilas
Zoo lists Zoo Lights to December 23 but prints no nightly dates past December 13: the card keeps the dated nights and says so.
Left out by the importer: 2 Garden of Lights add-ons already covered by its card, 3 pages with no host link or text
(the Madison gingerbread party, the Middleton candy cane hunt, the Howard Grinch breakfast), 1 over.

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide description leads with | Weekend page leads with | Left out (another page wins it, or over) |
|---|---|---|---|---|
| Madison and Dane County | Madison | Vilas Zoo Lights | Olbrich Holiday Express | the Polar Express, past parades and tree lightings, the New Glarus Christkindli market (over), The Edgewater (sold out) |
| Green Bay and the Fox Cities | Green Bay | Green Bay Garden of Lights | Timber Rattlers Holiday Lights | "polar express green bay" (its ride page, 2,358 impressions), the Green Bay Holiday Parade and A Very Neenah Christmas (over) |
| Janesville, Beloit and Lake Geneva | Janesville | Rotary Gardens Lights | Home Run Holiday Lights | the Lake Geneva, Beloit and Edgerton parades (over), the East Troy trains (ride page, Milwaukee card) |
| Milwaukee (existing) | Milwaukee | (unchanged) | (unchanged) | |

Lead cards renamed with their place words so the Worker can name them (the Pennsylvania lesson): "Henry Vilas Zoo Lights in
Madison", "Rotary Botanical Gardens Holiday Light Show in Janesville"; the landmark names are short so they fit the
158-character description with a second event.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Pass 1 download, import, host recheck | done Dec 9 |
| Pass 1 guides, Milwaukee cards, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages after publishing) |
| Pass 1 PR | #1005, opened Dec 9 |
| Pass 1 SQL, publish | done Dec 10: #1005 merged, `wi-pass1.sql` run (D1: the 33 town pages `gone`, the four guide rows live); the three guides created published from main at `cdd4ee3` (cloned from the Milwaukee guide, no tags; each answered 200 on `?format=json`); Milwaukee saved with 53 cards after its stored block was checked identical to the one the cards were built on (SHA-256 of the block) and backed up to IndexedDB (`rtt-sqsp-sync`, store `backups`, key `6b11eb3f6c59372f3e808eb2@1796338655628`) |
| Pass 1 live check | done Dec 10, about 25 minutes after publishing: every guide and weekend page 200 with no `x-robots-tag` and no noindex meta; weekend pages opened twice; titles, H1s and descriptions as in the head-term table (Madison 22 events this weekend, Green Bay 14, Janesville 11); breadcrumbs Wisconsin > guide; redirects checked: madison, verona, appleton, lake-geneva and brookfield/this-weekend land on their guides; the Elm Grove card is live on Milwaukee |
| Pass 1 phone check | done Dec 10 at 390px (`phone.json`): CLS 0 to 0.001 on all six pages, nothing wider than the screen, no text under 12px; gate 11 of 11 |
| Pass 1 free flags | Dec 10: Madison showed 7 free (built 5) and Green Bay 7 (built 6). `wi-pass1.sql` set `editions.is_free` to NULL for the four no_free cards, but the Worker's card check reads `page_detail.is_free` (the `events` view). `wi-pass1-free.sql` sets those to NULL too; Matt runs it. Every state's free fix needs both tables (Pennsylvania's file has both) |
| Pass 2 (state guide, the west and the Dells, Kenosha and Racine, `/christmas-events/wisconsin`) | built Dec 10 (see "Pass 2" below): guide, weekend settings, guarded merge, `wi-pass2.sql`, gate 10 of 11 (phone after publishing); PR opened Dec 10 |

## Pass 2: the state guide (Dec 10 2026)

`/wisconsin-events/best-christmas-activities`, 32 cards: 24 for its own towns and 8 light shows reused from the region guides
(Henry Vilas Zoo Lights, Olbrich's Holiday Express, Cave of Lights, Garden of Lights, Timber Rattlers Holiday Lights, Nutcracker in
the Castle, Rotary Botanical Gardens, Home Run Holiday Lights). The Milwaukee guide keeps its own cards; the weekend pool counts
every guide, so the live title, H1 and description count the whole state.

- **Towns** (`split2.json`, D1 Dec 10): eau-claire (21 live event pages), baraboo (7), hudson (4), hammond (2), la-crosse (3), kenosha (5),
  racine (3), watertown (3), beaver-dam (0), and `/christmas-events/wisconsin` (no D1 row). No cluster reaches the 15-event floor once the
  events that are over are off: the Eau Claire area keeps 13 upcoming (Chippewa Falls, Menomonie, Altoona, Elk Mound), so the west stays on
  the state guide rather than a region of its own.
- **Download and import**: 48 event bodies from the Squarespace site domain at one every 12 seconds (`rows2.json`), imported with
  `ev_import_state.py` for a December 11 publish (`events_import2.json`): 27 cards, 20 over (most of the Chippewa Valley and Hudson
  parades and breakfasts), the Carnival of Lights already a Milwaukee card (`events_left2.json`).
- **Recheck** (`host_checks2.json`, `recheck2.json`): plain fetch one host every 3 seconds, then every page that loaded without dates or
  answered 403 in our own Chrome tab. 3 dropped (Stories from the North Pole: registration closed; Santa at the Kenosha Symphony: no longer
  listed; The 1844's brunch: page gone), none carried, 1 no longer priced (the Eau Claire library train exhibit), 1 now free (the Kenosha
  History Center Santa, with its December 19 date added). Five reused region cards were read again too (two were carried in pass 1).
- **Head terms** (Search Console, 28 days to Dec 10): statewide queries are Christmas trains (the train guide); town queries are parades that
  are over. The guide takes "christmas events wisconsin" and leads with the Wisconsin Dells Tree of Light (its event page at 9.8, 2 clicks); the
  weekend page takes "christmas events this weekend wisconsin" and leads with the Schoolhouse Christmas Trolley in Eau Claire. Left to their own
  pages (`guideSkip`): Christmas Village in Irvine Park (955 impressions, 7 clicks, 8.0), Photos with Santa at Oakwood Mall (246, 11 clicks,
  5.5), the Carnival of Lights (1,628, 13 clicks, 7.7), the North Freedom and Green Bay trains, and every other guide's lead.
- **Weekend**: `wisconsin-wi.js` pools Milwaukee, Madison, Green Bay and Janesville (`poolTop` 50); Milwaukee's weekend page ranks on its own
  (730 impressions, 30 clicks at 8.0), so `wkLeave` leaves its events to it.
- **Not added**: no new event pages. Rotary Lights in La Crosse and the Beaver Dam Rotary Lights at Swan Park have D1 rows marked gone; if Matt
  wants them back as flagship cards, that is a follow-up with fresh host checks.
- **D1 note**: five pass 1 town pages (DeForest, East Troy, Milton, Mount Horeb, New Glarus) were marked live again on Dec 10 at 20:17 UTC;
  `wi-pass2.sql` sets them gone again. Their redirects already wait for their guides.
- **SQL**: `wi-pass2.sql` (merge, state guide rows and listings, free flags in both `editions` and `page_detail`), dry run ok.

## After the SQL runs (pass 1)

1. Check D1: no live town page left among the 33 pass 1 towns; `SELECT path FROM pages WHERE path LIKE '/wisconsin-events/%' AND status='live'` lists Madison, Green Bay, Janesville and Milwaukee.
2. Create the three guides published (cloned from an existing guide with `RRP.createGuide`, `tools/regions/squarespace-publish.js`, loaded fresh at the merge commit) from `tools/regions/wi/pages/<key>-guide.html`, titles and SEO fields from `reg_md.py`, `reg_gb.py`, `reg_jv.py`.
3. Milwaukee: fetch the post through the content API, check its stored block still equals the one these cards were built on (`updatedOn` 1796338655628), back it up to IndexedDB (`rtt-sqsp-sync`, store `backups`), save `pages/milwaukee-city-guide-gated.html`.
4. Live check every guide and weekend page (weekend pages twice), a few town redirects per guide, then the phone check at 390px (`phone.json`) and rerun the gate.

## Files

`tools/regions/wi/`: `split.json` (the pass 1 map, also in `guardMerge`), `rows.json` (upcoming event pages), `events_import.json`,
`events_left.json`, `host_checks.json`, `recheck.json`, `ev_wi_all.py` (every card), `reg_wi_base.py`, `reg_md.py`, `reg_gb.py`,
`reg_jv.py`, `mk_wk.py`, `flagship_cards.py` (Milwaukee suburb cards), `gate.json`, `wi-pass1.sql` (the one SQL file: the merge,
the region rows, the free flags), `pages/` (the three guides and the Milwaukee stored block with the new cards).
Build: `cd tools/regions/va && PYTHONPATH=../wi python3 -B build_region.py reg_md /tmp/x.html ../wi/pages/madison-guide.html`.

## Next free event number

No new event pages in pass 1. RTT-0099036 is still the next free number per `region-guide-playbook.md`; check the other
states' claims before using it (several states ran the same night).
