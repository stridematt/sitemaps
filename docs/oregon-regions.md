# Oregon: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md): the split below was decided from data (D1 town pages and their
upcoming events, Search Console queries for the last 28 days), not sent for approval. One PR, one SQL file
(`tools/regions/or/or-all.sql`).

## The split (Dec 9 2026)

34 live town pages (Portland's town page already moved to the Portland city guide). 182 live event pages on town pages
plus 31 on the Portland guide; read by their own dates, 103 are still to come (72 were already over, among them most of
the early December parades and tree lightings). Two more were dropped on the hosts' recheck (sold out), so 101 events go
on the guides as cards, and every one of the Portland guide's 31 was already a card there.

| Guide | Address | Town pages it takes in | Upcoming events (cards) | Why |
|---|---|---|---|---|
| Portland (city guide, existing) | `/oregon-events/portland/best-christmas-activities` | Gresham, Happy Valley, Milwaukie, Oregon City, Sandy, Lake Oswego, West Linn | 6 new cards (44 to 50, 0.96 MB) | east and Clackamas County suburbs within about 30 minutes; the guide already carried several of their events |
| Beaverton and Hillsboro | `/oregon-events/beaverton-hillsboro/best-christmas-activities` | Beaverton, Hillsboro, Tigard, Forest Grove, Tualatin, Sherwood, Wilsonville | 23 | Washington County and the I-5 suburbs; too many for the Portland guide (it would pass 1.5 MB); "beaverton tree lighting", "hillsboro holly days", Tigard and Sherwood searches |
| Salem and the Mid-Valley | `/oregon-events/salem/best-christmas-activities` | Salem, Keizer, Silverton, Woodburn, Dallas, McMinnville, Newberg, Albany, Corvallis, Philomath, Lebanon | 40 | Salem's town page is Oregon's busiest (2,392 impressions, 117 clicks); Albany, Lebanon (Santa trains), McMinnville and Silverton searches |
| Eugene and Springfield | `/oregon-events/eugene/best-christmas-activities` | Eugene, Springfield, Cottage Grove | 26 | Eugene's town page (1,218 impressions); Cottage Grove and Creswell are 20 minutes south |
| Oregon (state guide) | `/oregon-events/best-christmas-activities` | Coos Bay, Florence, Medford, Bend, Redmond, Gold Hill | 6 own cards plus 8 from the region guides | the coast and Southern Oregon are too thin for a region (6 upcoming); Bend, Redmond and Gold Hill have no upcoming event pages |

`/christmas-events/oregon` (a Squarespace post in the `christmas-events` collection, no D1 row) goes to the state guide.
The collection the guides live in is `oregon-events` (Squarespace's "Oregon Events" page).

## What people search (Search Console, 28 days to Dec 9)

Parades and tree lightings lead (the Salem parade 1,058, Lake Oswego, Gresham, Beaverton, Keizer, Hillsboro Holly Days,
Redmond), and nearly all of them are past. Trains are next: "polar express train ride oregon", "candy cane express",
"lebanon christmas train" and "santa train north bend", all won by the train guide and ride pages. Still ahead and
searched: Christmas Storybook Land (Albany), the Hillsboro drone show and Orenco skating (on the Portland guide), the
Saturday Market in Eugene, the Mt. Angel and Silverton markets, the Peppermint Bear in Lake Oswego (Portland guide).

## Head terms (one per page)

| Page | Title names | Guide leads with | Weekend page leads with | Left out of the description (an event page of ours wins it) |
|---|---|---|---|---|
| Beaverton and Hillsboro | Beaverton | A Christmas Story at Theatre in the Grove | Winter Wonderland at Jackson Bottom | Washington Square Santa, the tree lightings, Holly Days, drone show, Orenco |
| Salem and the Mid-Valley | Salem | Silverton Christmas Market | Keizer Holiday Lights Parade | Storybook Land, Candy Cane Express, the Salem parade and tree lighting, Magic at the Mill |
| Eugene and Springfield | Eugene | Eugene Ballet Nutcracker | Cottage Grove Speedway lights | Oakway Center tree lighting, Festival of Trees, Saturday Market |
| Oregon | Oregon | Holiday Lights at Shore Acres | Breakfast with Santa at RogueX, Medford | every region guide's lead, and Portland's ZooLights, Christmas Ships and Holiday Express |
| Portland (existing) | Portland, OR | (unchanged) | (unchanged) | |

## Host recheck (Dec 9)

`tools/regions/or/recheck_hosts.py` fetched each imported card's host page once from the workspace shell, then each
flag was read by hand. 62 verified (dated Dec 9), 39 carried (403s, booking widgets and calendars drawn by script, such
as Santiam Excursion Trains, Glow Oregon's ticket page and the Cottage Grove Speedway; they keep their event page's
check, Nov 17 to 28, inside the gate's 30 days), 6 no longer say free (now "No price listed by the host"), 2 dropped:
Sleeping Beauty's Holiday Tea Party in Salem (both sessions sold out) and Santa photos at Gresham Station (Eventbrite
sold out).

## Date reader

California's shared reader (`tools/regions/evparse.py`, PR #970) was run on the same pages after the build: it found
one more event (Holiday Sparkles at Powerland, Brooks; added and rechecked on its host) but drops start times written
inside the bold date ("Saturday, December 12, 2026, 7 pm") on 26 cards, so the earlier import stands for the rest
(`import_or.py`). Later on Dec 9 main's reader was fixed to keep those times, and `events_import.json` is now written by `ev_import_state.py` itself: the same 103 events, with per-day rows for the Saturday Market, the Nutcracker and the Tigard snowman hunt.

## Live fixes (follow-up PR)

- The state guide's post title is now "Christmas Events in Oregon for Kids, Families and Couples (2026)": live, the Worker reads the
  place from that form and adds the whole-state count (H1 "... (2026): 131 Activities and Things to Do, 41 Free"). The old title
  gave an H1 with no count and a description that said "across this city".
- Site-wide CSS: `#rtt-big` and `.rtt-post__faq` render normally (they skipped rendering behind a 1400px placeholder and
  shifted the page by 0.7 to 1.0 as they came into view, on every guide).

## Open

- Central Oregon (Bend, Redmond, Sisters) has no upcoming event pages on the site, though Redmond's town page had 1,107
  impressions. No new event pages were added in this pass (none were researched on a host's page); Bend and Southern
  Oregon are the place to add up to 3 flagship events later.
- The carried cards should be rechecked in a browser before December 17, when the oldest (Nov 17) reaches 30 days.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Every live event as a card (import, recheck) | done Dec 9 (`events_import.json`, `recheck.json`) |
| Build, SEO table, gate | done Dec 9; gate 10 of 11 (phone check runs on the live pages after publishing) |
| PR, SQL, publish, live check | done Dec 9: #969 merged, SQL run, four guides published, Portland guide saved (50 cards); live: every guide and weekend page 200 and indexable, town redirects and /christmas-events/oregon land on their guides |
| Phone check | done Dec 9 (`phone.json`): every guide and weekend page CLS 0.01, nothing wider than 390px; the 11px texts are site-wide. The guides' 0.7 to 1.3 shift (also on Massachusetts) is fixed in the follow-up PR |

## Files

`tools/regions/or/`: `import_or.py` (the shared importer with Oregon's date-run fix), `ev_or_all.py` (every card),
`reg_*.py` (one per guide), `reg_or_base.py`, `mk_wk.py` (weekend settings), `portland_cards.py` (Portland suburb
cards), `recheck_hosts.py`, `recheck.json`, `split.json`, `merge.json`, `gate.json`, `or-all.sql` (the one SQL file),
`pages/` (built guides and the Portland guide's new stored body, `portland-city-guide-gated.html`).
