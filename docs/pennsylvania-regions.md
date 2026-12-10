# Pennsylvania: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below is from data (D1 town pages and their events,
Search Console for the 28 days to Dec 9 2026), not sent for approval.

## The numbers (D1, Dec 9 2026)

- 56 live Pennsylvania town pages (`/christmas-events/<town>-pa`). `/christmas-events/navidad-con-ninos-ciudad-de-panama-pa`
  ends in `-pa` but is Panama: it is not part of this state and stays as it is.
- Three city guides already live: Lancaster (33 live event pages, about 24 upcoming by their stored dates, 1.26 MB stored
  post), Pittsburgh (29, about 21, 1.00 MB), Philadelphia (28, about 19, 1.18 MB).
- 228 live, not-ended event pages on town pages, about 137 upcoming by their stored dates (`page_detail.end_date`).
  The real number comes from each event page's own date list (state-autopilot 3b).
- Two event pages filed under Pennsylvania towns are in New Jersey (`the-polar-express-train-ride-in-phillipsburg-nj` on
  Easton, `holiday-strolling-entertainment-christmas-carolers-and-santa-in-downtown-nj` on Philadelphia): no card on a
  Pennsylvania guide (the gate's leak check), they keep their pages.

## The split

Pass 1 (Dec 9 2026, this PR) takes the 21 eastern town pages. The import found 12 upcoming events in Bucks County, under
the 15-event rule, so Bucks joined the Philadelphia suburbs guide.

| Guide | Address | Town pages it takes in | Cards | Pass | Why |
|---|---|---|---|---|---|
| Philadelphia Suburbs | `/pennsylvania-events/philadelphia-suburbs/best-christmas-activities` | West Chester, Wayne, Malvern, Media, Chadds Ford, Kennett Square, Downingtown, Havertown, King of Prussia, Norristown, Abington, Lansdale, Pottstown, Doylestown, New Hope, Levittown, Newtown, Perkasie | 48 | 1 | Longwood, Brandywine, Elmwood Park Zoo, Linvilla, Shady Brook, Sesame Place, Peddler&rsquo;s Village; Christmas in Wayne (808 impressions, 30 clicks), Media, West Chester, Doylestown searches. The Philadelphia guide (1.18 MB) has no room for 48 cards; this guide is 0.88 MB |
| Allentown and the Lehigh Valley | `/pennsylvania-events/lehigh-valley/best-christmas-activities` | Allentown, Bethlehem, Easton | 16 | 1 | Christkindlmarkt, Lights in the Parkway, Coca-Cola Park, the Lehigh Gorge Santa trains in Jim Thorpe |
| Harrisburg, Hershey and York | `/pennsylvania-events/harrisburg-hershey/best-christmas-activities` | Harrisburg, Mechanicsburg, Camp Hill, Shippensburg, Enola, New Cumberland, York, Hanover, Brogue | about 21 | 2 | Hersheypark Candylane, Hershey Gardens, Fort Hunter; Harrisburg (1,096), York (526) and Mechanicsburg (430) town searches |
| Pittsburgh (city guide, existing) | `/pennsylvania-events/pittsburgh/best-christmas-activities` | Hampton, Bethel Park, Mount Lebanon, Carnegie, Bridgeville, Monroeville, Sewickley, Dormont, Cranberry Township | about 13 more cards | 2 | suburbs within 30 minutes; 1.00 MB leaves room |
| Lancaster (city guide, existing) | `/pennsylvania-events/lancaster/best-christmas-activities` | Adamstown, New Holland | about 1 more card | 2 | Lancaster County towns |
| Pennsylvania (state guide) | `/pennsylvania-events/best-christmas-activities` | Greensburg, Latrobe, Washington, New Castle, Beaver, Butler, Lock Haven, Pottsville, Reading, Erie, Meadville, Altoona, Scranton | about 15 | 2 | Western Pennsylvania (under 15 once past events drop), Altoona (1,371 impressions), Scranton (570), Reading (507), Erie (254); plus the biggest events of every guide; `/christmas-events/pennsylvania` |

Eight lead events the Philadelphia city guide already carries also have a card on their region guide (Longwood, Sesame
Place, Linvilla, Shady Brook, Elmwood Park Zoo, the New Hope and West Chester railroads, Christkindlmarkt); `lead` in
`events_import.json`. The state weekend page (pass 2) counts each event once.

### Pass 1 recheck (Dec 9 2026, `tools/regions/pa/recheck.json`)

72 cards imported, every host page opened in a browser tab: 8 dropped (sold out: two Uptown West Chester shows and
Santa&rsquo;s Express; host pages gone or listing other dates: the Doylestown Theatre Academy carol, the County Theater
matinee, the Ugly Sweater Walk; a showing on the morning of the publish day; Peepsfest, whose link was a tourism blog), 11
carried (pages with no readable dates: booking widgets, a listing page, one server error), 8 changed to "No price listed by
the host". Fixes from the hosts: Christmas in Keswick Village is December 13 only (the 20th is its rain date), the Rose Tree
lights have no printed hours, the Kennett Square storytime author is Lydia Cohn.

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide description leads with | Weekend page leads with | Left out (another page wins it) |
|---|---|---|---|---|
| Philadelphia Suburbs | Philadelphia Suburbs | Elmwood Park Zoo Wild Lights | Rose Tree Festival of Lights | the New Hope and West Chester Santa trains (their ride pages), Peddler&rsquo;s Village Grand Illumination and Christmas in Wayne (over) |
| Allentown and the Lehigh Valley | Lehigh Valley | Coca-Cola Park Illumination | Easton Winter Village | the Lehigh Gorge Santa Claus Specials (its ride page), past tree lightings |

Longwood and Christkindlmarkt are also on the Philadelphia and Lancaster guides, so neither is a region guide&rsquo;s Worker
lead (the weekend FAQ leak check).

Dec 9 follow-up (#984: every event page is noindex, train event pages 301 to their ride pages): names our event pages
used to rank for now lead the guides instead of being skipped. The Wild Lights and Coca-Cola Park cards are named with their
place words ("Elmwood Park Zoo Wild Lights", "Coca-Cola Park Illumination"), because the Worker drops a bare "Wild Lights"
or "Illumination" as a generic name. Only the train rides and events already over stay in `guideSkip`.

## What people search (Search Console, 28 days to Dec 9 2026)

Pages with the most impressions: the Pittsburgh guide (5,572, 176 clicks), Coca-Cola Park Illumination (2,695), Santa's
Christmas Train at Stone Gables (2,690), Lancaster's tree lighting (2,195, past), Morris Arboretum's garden railway
(2,191), the Lehigh Gorge Santa trains (2,117), Media's Santa parade (1,951, past), Stone Gables' drive-thru (1,922),
Ironstone Ranch (1,771), Pittsburgh Botanic Garden (1,711), Zoo Lights (1,643), Jim Thorpe's Olde Time Christmas
(1,502). Town pages: Pittsburgh (1,886), Lancaster (1,455), Altoona (1,371), Philadelphia (1,350), Harrisburg (1,096),
Allentown (892), Scranton (570), York (526), Reading (507), Mechanicsburg (430).

Pass 1 queries (28 days): the Lehigh Gorge Santa trains lead by far ("lehigh gorge scenic railway tickets" 2,823, "jim
thorpe christmas train" 495 and a dozen variants; the event page wins them at position 7 to 9, so the Lehigh Valley guide
keeps it out of its description, `guideSkip`). Then past tree lightings (Bethlehem 587, Doylestown 583, Easton candle 350,
Wayne 167 at position 4.6 with clicks, Perkasie 103), Coca-Cola Park Illumination (427 + 101), the Bethlehem Christmas
market (320, position 12, nobody wins it: a lead for the Lehigh Valley guide), Easton Festival of Trees (174), the West
Chester parade (144, past), the New Hope Christmas train (113 + 95 Polar Express + 58), Elmwood Zoo Wild Lights (107 + 89 +
77), the Malvern Christmas market (85, position 4.6). "fort wayne" and "christkindlmarkt mönchengladbach" rows are
other places and do not count.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Pass 1 import and recheck | done Dec 9 (126 event pages downloaded one every 6 seconds from the Squarespace site domain, with Matt&rsquo;s OK) |
| Pass 1 guides, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages after publishing) |
| Pass 1 PR, SQL, publish, live check | done Dec 9: #986 merged, SQL run, both guides created published from #992's commit (no drafts, no tags); guides, weekend pages (twice) and town redirects checked live; event pages answer `noindex` |
| Pass 1 follow-up | done Dec 9: #992 (guides lead with Wild Lights and Coca-Cola Park Illumination after #984; rebuilt with main's builder) |
| Pass 1 free flags | Dec 9: the live guides said 9 and 5 free, not 4 and 2. The Worker adds a Free tag from `editions.is_free`, and eight event pages were stored as free while their hosts no longer say free (the `no_free` list in `recheck.json`). `tools/regions/pa/pa-pass1-free.sql` sets those flags to NULL; Matt runs it. Lesson for every state: when a recheck marks a card no_free, its D1 flag has to change too, or the Worker puts the Free tag back |
| Pass 1 phone check | done Dec 9 at 390px (`tools/regions/pa/phone.json`): every page CLS 0.006 to 0.049, nothing wider than the screen, no text under 12px; gate 11 of 11. The very first load of each new guide measured CLS 0.79 and 1.33 at the day plans, while the edge copy was cold; every later load measured 0.05 or less, so it is not in phone.json. The known site-wide shrink of the Top picks box (`nav#rtt-big`) while scrolling did not show in these runs |
| Pass 2 | built Dec 10 (below): PR, SQL `tools/regions/pa/pa-pass2.sql`, then publish |

## Files

`tools/regions/pa/`: `split.json` (pass 1 map, also in `guardMerge`), `rows.json` (every live Pennsylvania event page),
`events_import.json`, `events_left.json`, `recheck.json`, `ev_pa_all.py`, `reg_pa_base.py`, `reg_ps.py`, `reg_lv.py`,
`mk_wk.py`, `gate.json`, `pa-pass1.sql` (the one SQL file: the merge first, then the region rows), `pages/`.
Build: `cd tools/regions/va && PYTHONPATH=../pa python3 -B build_region.py reg_ps /tmp/x.html ../pa/pages/philadelphia-suburbs-guide.html`.

## Next free event number

Pass 2 used RTT-0099260 and RTT-0099261, a Pennsylvania block (99260 to 99269) so states built in parallel on Dec 10 cannot
collide (D1's highest was RTT-0099040; South Carolina took 99150 and 99151). Next free in the block: RTT-0099262. Check
`region-guide-playbook.md` and the other states' claims before using any number.

## Pass 2: the rest of the state (Dec 10 2026)

Matt asked at 12:17 pm PT Dec 10 to finish the United States today. One PR, one SQL file (`tools/regions/pa/pa-pass2.sql`). The split
below is from data (D1 town pages and the event pages' own dates, Search Console for 28 days to Dec 10), not sent for approval.

### The numbers (D1, Dec 10 2026)

33 live town pages pass 1 left (plus Abington and Havertown, which pass 1 merged but whose rows were set live again at 2026-12-10
20:17 UTC by something other than our SQL; `pa-pass2.sql` sets them gone again, and the pass 1 `guardMerge` block already 301s them).
Their 102 live event pages were downloaded (post bodies, one every 7.5 seconds); 50 were already over by their own dates. The three
city guides' 90 event pages all have cards already.

### The split

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Pittsburgh (city guide) | `/pennsylvania-events/pittsburgh/best-christmas-activities` | Hampton, Bethel Park, Mount Lebanon, Carnegie, Bridgeville, Monroeville, Sewickley, Dormont, Cranberry Township | +12 (33 to 45, 0.88 MB) | suburbs within 30 minutes; the guide's weekend settings got areas for them (South Hills, North Hills, a new Monroeville and the East Suburbs) |
| Lancaster (city guide) | `/pennsylvania-events/lancaster/best-christmas-activities` | Adamstown, New Holland | +1 (43 to 44, 0.90 MB) | Lancaster County; the guide already carried the other Adamstown events, New Holland has none upcoming |
| Harrisburg, Hershey and York (region) | `/pennsylvania-events/harrisburg-hershey/best-christmas-activities` | Harrisburg, Mechanicsburg, Camp Hill, Shippensburg, Enola, New Cumberland, York, Hanover, Brogue | 20 (5 free) | 17 own after the recheck plus Candylane, the Hershey Gardens trees and the Fort Hunter trains (also on the Lancaster guide); Harrisburg 1,054 impressions (43 clicks), York 525, Mechanicsburg 430 |
| Pennsylvania (state guide) | `/pennsylvania-events/best-christmas-activities` | Greensburg, Latrobe, Washington, New Castle, Beaver, Butler, Lock Haven, Pottsville, Reading, Erie, Meadville, Altoona, Scranton; `/christmas-events/pennsylvania` | 30 (7 free): 17 own, 2 new, 11 reused | western Pennsylvania is 17 events (under the floor once this week passes, and Greensburg and Washington are 35 to 45 minutes from Pittsburgh), Altoona 1,371 impressions, Scranton 489, Reading 450 |

Reused on the state guide (the same event pages): Zoo Lights and Kennywood (Pittsburgh), the Christmas Village and Morris Arboretum
(Philadelphia), Ironstone Ranch (Lancaster), Longwood and Elmwood Park Zoo (Philadelphia Suburbs), Christkindlmarkt and Coca-Cola Park
(Lehigh Valley), Candylane and Hershey Gardens (Harrisburg). New event pages (noindex): Holiday Lights on the Lake at Lakemont Park in
Altoona (RTT-0099260; its old event page is gone, and "lights on the lake altoona" is searched) and Koziar's Christmas Village in
Bernville (RTT-0099261), both from the hosts' own pages on Dec 10 (`ev_new2.py`). Left out: Hershey Sweet Lights (Hersheypark closed it
and sold its displays), York's Christmas Magic (no host page prints its dates, hours or prices), Monroeville's Christmas Storytime (its
event page has no host link), the Mechanicsburg Gingerbread House Workshop (sign-up closed December 9).

### Recheck (Dec 10, `recheck2.json`, raw in `recheck2_raw.json`)

56 host pages fetched one every 3 seconds (`tools/regions/recheck_hosts.py`). Dropped none. Carried 12 (403s, Instagram, a Wix page,
script-drawn calendars, Hersheypark's calendar, Overly's schedule tab). No longer free 1: the York library's clay pot craft (the
library lists no fee but does not say free); `pa-pass2.sql` sets its `editions` and `page_detail` flags to NULL. Every other non-free
card was compared with both flags in D1; none other was 1. Read in context and kept: Morris Arboretum's sold-out line is its Nighttime
Express (the card is daytime viewing), the Pittsburgh Zoo's is its FAQ about full time slots. Three event pages cut their first sentence
at "Mrs." (`_FIRST2` in `ev_pa_all.py`).

### Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Head term | Leads with | Left to other pages (guideSkip) |
|---|---|---|---|
| Harrisburg, Hershey and York guide | christmas events harrisburg (town page 1,054, 43 clicks at 7.8) | Hershey Candylane | parades and tree lightings (over) |
| Its weekend page | christmas events this weekend harrisburg | Fort Hunter Festival of Trees | |
| State guide | christmas events pennsylvania (`/christmas-events/pennsylvania` 403, 16 clicks) | Koziar's Christmas Village (new, only here) | every other guide's lead (Zoo Lights, Kennywood, the Christmas Village, Morris, Ironstone, Longwood, Wild Lights, Christkindlmarkt, Coca-Cola Park, Candylane, Hershey Gardens) and parades |
| State weekend page | christmas events this weekend pennsylvania | Overly's Country Christmas | pools all six guides; Philadelphia (955, 32 clicks) and Lancaster (782, 30) weekend pages rank, so their events stay off it (`wkLeave`) |

### Pass 2 status

| Step | Status |
|---|---|
| Split, import, recheck, build, weekend settings, redirects, SQL, gate | done Dec 10 (gate 10 of 11; the phone check runs on the live pages) |
| PR | see the claim file |
| SQL | waiting for Matt: `tools/regions/pa/pa-pass2.sql` (merge first, then the region and state guide rows, then the free flag; dry run ok) |
| Publish (coordinator) | after the SQL: create the Harrisburg, Hershey and York guide (`pages/harrisburg-hershey-guide.html`) and the state guide (`pages/pennsylvania-guide.html`, urlId `best-christmas-activities`, post title "Christmas Events in Pennsylvania for Kids, Families and Couples (2026): Greensburg, Altoona, Reading and Every City and Region Guide") published, with a live Pennsylvania guide post as the template; create the two event pages (`pages/<slug>.html` with `<slug>.meta.json`); save the Pittsburgh and Lancaster blocks (`pages/pittsburgh-city-guide-gated.html`, `pages/lancaster-city-guide-gated.html`) after a backup and a check that the stored `ke-gated` region is still the one these were built from (sha256 prefix on Dec 10: Pittsburgh `77c22cbf4260bbf2`, 741,152 characters, post `6b12ac8b6e1cd85a8165cb70`; Lancaster `2bc1f17ba82b0825`, 894,889 characters, post `6b1214fe90638b5b53a7c58d`) |
| Live and phone checks | after publishing |

### Pass 2 files

`tools/regions/pa/`: `split.json` (pass 2 map; pass 1's is `split-pass1.json`), `events_import2.json`, `events_left2.json`,
`events_extra2.json`, `recheck2.json`, `recheck2_raw.json`, `ev_new2.py`, `ev_pa_all.py` (`pick2`), `ev_pa2.py` (dry run), `reg_hh.py`,
`reg_pa.py`, `reg_pa_base.py` (`PA2`, `RIDES2`), `flagship_cards.py`, `gate.json` (pass 1's is `gate-pass1.json`), `pa-pass2.sql`,
`events/`, `pages/`.
Build: `cd tools/regions/va && PYTHONPATH=../pa python3 -B build_region.py reg_hh /tmp/x.html ../pa/pages/harrisburg-hershey-guide.html`
(and `reg_pa`). City cards: `python3 tools/regions/pa/flagship_cards.py pittsburgh <post json>`, then `tools/flagship/batch/add_cards.py`.
