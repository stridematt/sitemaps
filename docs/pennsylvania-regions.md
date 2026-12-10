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
| Pass 2 | to do |

## Files

`tools/regions/pa/`: `split.json` (pass 1 map, also in `guardMerge`), `rows.json` (every live Pennsylvania event page),
`events_import.json`, `events_left.json`, `recheck.json`, `ev_pa_all.py`, `reg_pa_base.py`, `reg_ps.py`, `reg_lv.py`,
`mk_wk.py`, `gate.json`, `pa-pass1.sql` (the one SQL file: the merge first, then the region rows), `pages/`.
Build: `cd tools/regions/va && PYTHONPATH=../pa python3 -B build_region.py reg_ps /tmp/x.html ../pa/pages/philadelphia-suburbs-guide.html`.

## Next free event number

RTT-0099036 (after the Alabama state guide); check `region-guide-playbook.md` and the other states' claims before using it.
