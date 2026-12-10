# Illinois: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below was decided from data (D1 town pages and their
upcoming events on Dec 9 2026, Search Console pages and queries for the last 28 days), not sent for approval.

108 live town pages (`/christmas-events/<town>-il`), 531 live event pages on them. Three city guides already exist:
Chicago (98 live event pages, 115 cards), Waukegan (25, 33 cards) and Naperville (21, 24 cards).

Illinois runs in two passes, each with its own branch, PR and SQL file:

1. **Pass 1, Chicagoland** (`il/pass1-chicagoland`, this file's first table): five suburban region guides, suburb cards on
   the Waukegan and Naperville city guides, and the merge of 91 suburban town pages.
2. **Pass 2, the state** (`il/pass2-state`): the state guide `/illinois-events/best-christmas-activities` with its pool
   weekend page and whole-state counts, the downstate towns, and `/christmas-events/illinois`. Until then the region guides
   link to `/christmas-events/illinois` as the state page. Note for pass 2: `/christmas-events/illinois` answers 200 live but
   has no `pages` row in D1 (Dec 9), so its merge needs a redirect without a `gone` update.

## Pass 1: Chicagoland (Dec 9 2026)

91 town pages. Every upcoming event on them is a card: 280 imported from the event pages (`tools/regions/ev_import_state.py`
with `evparse.py`; 139 event pages were already over by their own dates), then every host page reopened on Dec 9
(`il/host_fetch.py`, a plain fetch every 3 seconds, then Chrome for the lead events and the pages the fetch could not
confirm). 9 dropped (6 sold out, 3 Christmas train rides that have their own ride pages), 123 carried with their event
page's check (Nov 17 to 28: 403s, security checks, booking widgets, calendars and PDFs), 6 changed to "No price listed by
the host" (the Romeoville Festival of Lights among them: the village's page gives hours but no price). Two Aurora cards the
importer could not read (Christkindlmarket Aurora, the Peanuts Santa at Fox Valley Mall) were written from their hosts'
pages (`ev_il_all.HAND`). All in `tools/regions/il/recheck.json` and `host_checks.json`.

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Evanston and the North Shore | `/illinois-events/north-shore/best-christmas-activities` | evanston, skokie, niles, park-ridge, wilmette, winnetka, glenview, northbrook, morton-grove, highland-park, deerfield, lake-forest, des-plaines | 56 |
| Schaumburg and the Northwest Suburbs | `/illinois-events/northwest-suburbs/best-christmas-activities` | schaumburg, arlington-heights, palatine, wheeling, buffalo-grove, prospect-heights, mount-prospect, hoffman-estates, south-barrington, streamwood, elk-grove-village, bartlett, hanover-park, lake-zurich | 45 |
| Wheaton and DuPage County (with Oak Park) | `/illinois-events/dupage-county/best-christmas-activities` | wheaton, glen-ellyn, elmhurst, bloomingdale, lombard, downers-grove, hinsdale, darien, westmont, oak-brook, addison, carol-stream, glendale-heights, bensenville, west-chicago, villa-park, melrose-park, oak-park, berwyn, cicero, la-grange, brookfield | 55 |
| St. Charles and the Fox Valley | `/illinois-events/fox-valley/best-christmas-activities` | st-charles, geneva, batavia, elgin, south-elgin, west-dundee, carpentersville, algonquin, lake-in-the-hills, huntley, crystal-lake, woodstock, mchenry | 27 |
| Joliet and the Southwest Suburbs | `/illinois-events/joliet-southwest-suburbs/best-christmas-activities` | joliet, romeoville, shorewood, lockport, new-lenox, mokena, frankfort, orland-park, tinley-park, oak-forest, oak-lawn, evergreen-park, homewood, calumet-city, alsip, lemont | 51 |
| Waukegan (city guide, existing) | `/illinois-events/waukegan/best-christmas-activities` | gurnee, libertyville, mundelein, grayslake, round-lake-beach, vernon-hills | +16 (49) |
| Naperville (city guide, existing) | `/illinois-events/naperville/best-christmas-activities` | aurora, lisle, woodridge, bolingbrook, plainfield, oswego, yorkville | +23 (47) |

Why this split:
- Chicago's stored guide is already 1.66 MB (115 cards), past the 1.5 MB line, so it takes no suburbs; the inner suburbs
  (Oak Park, Berwyn, Cicero, Evanston, Skokie) go to regions.
- Waukegan (0.73 MB) and Naperville (0.64 MB) had room: they take the Lake County and the I-88 and Aurora towns within
  about 20 minutes, and end at 0.91 and 0.88 MB.
- The Fox Valley has 27 cards with the McHenry County towns (Crystal Lake, Woodstock, McHenry), which alone had under 15.
- Sizes after the build (stored block): North Shore 0.96 MB, Northwest 0.85, DuPage 0.97, Fox Valley 0.65, Joliet 0.90.

## Head terms (Search Console, 28 days to Dec 9 2026)

Most suburban searches were for tree lightings and parades that are already over (Palatine, Elk Grove Village, Niles,
Bartlett, the St. Charles Electric Christmas Parade, the Geneva Christmas Walk). Since Dec 9 every event page is noindex
(PR #984), so the guides lead with the events people search by name that are still to come; `guideSkip` only keeps out
the past ones and train rides.

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Evanston and the North Shore | North Shore | Lightscape at the Chicago Botanic Garden | Willow Hill Lights in Northbrook ("willow hill lights" 521) |
| Schaumburg and the Northwest Suburbs | Schaumburg | Santa at Cabela&rsquo;s in Hoffman Estates ("cabela's santa" and variants) | Lollipop Lane in Wheeling |
| Wheaton and DuPage County | DuPage County | Oak Brook Winter Lights (event page 2,582) | Lilacia Park lights in Lombard (957) |
| St. Charles and the Fox Valley | Fox Valley | Winter Wonder Lights at Peck Farm Park (435) | Horse-drawn carriage rides in Geneva |
| Joliet and the Southwest Suburbs | Joliet | Romeoville Festival of Lights (event page 11,350, the most searched in Illinois) | Winter WondORLAND in Orland Park |
| Chicago, Naperville, Waukegan (existing) | the city | (unchanged) | (unchanged) |

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Import, host recheck | done Dec 9 (event bodies downloaded at about 10 a minute after Matt's OK) |
| Guides, city guide cards, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages) |
| PR, SQL, publish, live check | done Dec 9: #997 merged, `il-pass1.sql` run; the five guides created published (cloned from the Naperville guide, no tags); Waukegan (49 cards) and Naperville (47) saved after an IndexedDB backup (`rtt-sqsp-sync`, store `backups`, key `<id>@<updatedOn>`), each stored block checked identical to the one the cards were built on. Live: every guide and weekend page 200 and indexable, weekend pages opened twice, town redirects land on their guides, Champaign and `/christmas-events/illinois` unchanged |
| Phone check | done Dec 9 at 390px: CLS 0, no overflow on all ten pages; the only text under 12px is a third-party verification badge (`verification-gdbrBadgeText`, 11px) injected site-wide, on some loads (`tools/regions/il/phone.json`, `phone-notes.md`) |
| Pass 2 (state guide, downstate, `/christmas-events/illinois`) | built Dec 10 (see "Pass 2" below): guide, weekend settings, guarded merge, `il-pass2.sql`, gate 10 of 11 (phone after publishing); one PR |

## Files

`tools/regions/il/`: `split.json` (the map, also in `guardMerge`), `events_import.json`, `events_left.json`,
`host_fetch.py` and `host_checks.json` (the plain-fetch recheck), `recheck.json`, `ev_il_all.py` (every card),
`reg_il_base.py`, `reg_ns.py`, `reg_nw.py`, `reg_dp.py`, `reg_fv.py`, `reg_sw.py`, `mk_wk.py`, `flagship_cards.py` (city guide
cards), `gate.json`, `il-pass1.sql` (the one SQL file: the merge, then the region rows), `pages/` (the five guides and the
Waukegan and Naperville stored blocks with the new cards).

## Pass 2: the state guide (Dec 10 2026)

`/illinois-events/best-christmas-activities`, 59 cards: 53 for its own towns and 6 lead events reused from the Chicagoland guides (the Romeoville
Festival of Lights, Lightscape, Oak Brook Winter Lights, Peck Farm Winter Wonder Lights, Willow Hill Lights, Christkindlmarket Aurora). The Chicago,
Naperville and Waukegan city guides keep their own cards; the weekend pool counts every guide, so the live title, H1 and description count the state.

- **Towns** (`split2.json`, D1 Dec 10): rockford (13 live event pages), freeport (3), dekalb (7), peoria (14), east-peoria (3), pekin (3),
  champaign (23), bloomington (1), normal (3), springfield (18), decatur (0), kankakee (18), moline (2), belleville (3), edwardsville (4),
  alton (2), carbondale (3), and `/christmas-events/illinois` (no D1 row). No cluster reaches the 15-event floor once past events are off:
  Champaign, Urbana and Monticello keep 12 upcoming, Peoria and East Peoria 11 (with Pekin's none), Rockford, Belvidere, Freeport and DeKalb 11,
  Springfield 9, Kankakee 6, the Metro East 5. So every downstate town is on the state guide. Peoria (town page 914 impressions, 32 clicks) and
  Champaign are the candidates for region guides next season.
- **Download and import**: 116 event bodies from the Squarespace site domain at one every 7.5 seconds (`rows2.json`), imported with
  `ev_import_state.py` for a December 11 publish (`events_import2.json`); `events_left2.json` lists the 42 that were over and the rest.
  Two pages the importer could not read are hand cards (`HAND2`): Santa&rsquo;s Station in Normal (no host link on the page) and the Laser
  Nutcracker at the Peoria Riverfront Museum (another card shared its host page and date). Events whose last date is December 11 are left off.
- **Chicagoland orphans**: 15 live event pages with Chicagoland slugs had `city_path` NULL in D1. Ten answer 404 on Squarespace (D1 rows with no
  post), two are already Chicago cards, and three are real: Storytime with Black Santa (Arlington Heights) now on the Northwest Suburbs guide,
  the Bensenville and Villa Park Santa letters on the DuPage County guide. Those two pass 1 guides are rebuilt (cards over before December 11 come
  off them on the way) and need republishing.
- **Recheck** (`host_checks2.json`, `recheck2.json`): plain fetch one host every 3 seconds, then each doubtful page read again. 5 dropped (the
  Freeport holiday run is cancelled; Kidzeum&rsquo;s breakfast and the Santa Claus Holiday Tea are sold out; two Peoria library crafts are full),
  8 carried, 4 no longer free (three Peoria library programs and the Kankakee parade list no price), and text and prices brought to the host on
  Allerton&rsquo;s GLOW ($10 a vehicle after opening weekend), Henson Robinson&rsquo;s Zoo Lights and the Belleville and East Peoria cards. The
  reused Chicagoland cards were rechecked too. `il-pass2.sql` sets the D1 free flags to match every card (editions and page_detail).
- **New event page**: Santa at the Transfer House in Decatur (RTT-0099301, noindex; `ev_new2.py`, `pages/santa-at-the-transfer-house-decatur-il.html`):
  Decatur&rsquo;s town page has 639 impressions and 23 clicks but no upcoming event on the site. Facts from Visit Decatur&rsquo;s Home for the
  Holidays page, Dec 10. Next free number: RTT-0099302 (other states took blocks above 99100 the same day; check before reusing).
- **Head terms** (Search Console, 28 days to Dec 10): statewide searches are Christmas trains (the Monticello ride page) and parades that are over
  (Peoria&rsquo;s Santa Claus Parade 566). The guide takes "christmas events illinois" and leads with Holiday GLOW at Allerton Park; the weekend page
  takes "christmas events this weekend illinois" and leads with Light Up the Park in Chatham. `guideSkip`: the Chicagoland guides&rsquo; leads,
  parades and the Monticello train rides.
- **Weekend**: `illinois-il.js` pools all eight Illinois guides (`poolTop` 50); no Illinois weekend page ranks strongly on its own, so no `wkLeave`.
- **Israel**: "-il" is also Israel (Nazareth, Jerusalem, Haifa event pages). The redirects list towns by name, and `rfLiveCities` now leaves
  Israeli cities out of Illinois&rsquo; Christmas Live chips (`IL_ISR`, checked in `ilredirects.test.mjs`).
- **D1 note**: five pass 1 town pages (Berwyn, Cicero, Deerfield, Homewood, South Elgin) were live again on Dec 10; `il-pass2.sql` sets them gone.
- **SQL**: `il-pass2.sql` (`mk_pass2_sql.py`: merge, the five town pages, the guide rows and listings, the orphans, the free flags), dry run ok.

### After the SQL runs (pass 2)

1. Check D1: no live town page left in Illinois; `SELECT path FROM pages WHERE path LIKE '/illinois-events/%' AND status='live'` lists the state guide.
2. Create the state guide post, published (`RRP.createGuide`, template another Illinois guide), urlId `best-christmas-activities`, title
   "Christmas Events in Illinois for Kids, Families and Couples (2026): Rockford, Peoria, Champaign, Springfield and Every Chicagoland Guide",
   SEO fields from `reg_il.py`, file `pages/illinois-guide.html`. Create the event page `santa-at-the-transfer-house-decatur-il` from its `.meta.json`.
3. Republish the Northwest Suburbs and DuPage County guides (`RRP.republish`, `pages/northwest-suburbs-guide.html`, `pages/dupage-county-guide.html`).
4. Live check the guide and its weekend page (twice), a few downstate redirects and `/christmas-events/illinois`, then the phone check at 390px.

Files added in pass 2: `split2.json`, `rows2.json`, `events_import2.json`, `events_left2.json`, `host_checks2.json`, `recheck2.json`,
`recheck_gate.json`, `free_d1.json`, `ev_new2.py`, `reg_il.py`, `mk_pass2_sql.py`, `il-pass2.sql`, `events/`, `pages/illinois-guide.html`,
`pages/santa-at-the-transfer-house-decatur-il.html` and `.meta.json`.
