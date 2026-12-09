# Massachusetts: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md): the split below was decided from data (D1 town pages and their
upcoming events, Search Console queries for the last 28 days), not sent for approval. One PR, one SQL file.

## The split (Dec 9 2026)

88 live town pages, 186 events from December 10 on. Boston's town page already moved to the Boston city guide.

| Guide | Address | Town pages it takes in | Upcoming events | Why |
|---|---|---|---|---|
| Boston (city guide, existing) | `/massachusetts-events/boston/best-christmas-activities` | Cambridge, Somerville, Brookline, Chelsea, Everett, Revere, Milton, Watertown, Belmont, Arlington, Medford, Malden, Newton | 20 | inner suburbs within 20 minutes of downtown; the guide gets cards for their best upcoming events |
| Salem and the North Shore | `/massachusetts-events/north-shore/best-christmas-activities` | Salem, Beverly, Peabody, Lynn, Swampscott, Marblehead, Danvers, Gloucester, Rockport, Ipswich, Newburyport, Saugus, Lynnfield | 23 | Salem trolley, Crane Estate, Beverly and Newburyport searches |
| Lowell and the Merrimack Valley | `/massachusetts-events/merrimack-valley/best-christmas-activities` | Lowell, Lawrence, Methuen, Haverhill, Andover, North Andover, Dracut, Billerica, Chelmsford, Tewksbury, Westford, Wilmington, Woburn, Burlington, Stoneham, Winchester, Reading, Melrose | 27 | Methuen lights, Tyngsboro Festival of Trees, Haverhill and Lowell searches; the northern suburbs (Woburn, Stoneham, Reading) join it |
| Framingham and MetroWest | `/massachusetts-events/metrowest/best-christmas-activities` | Natick, Framingham, Wellesley, Weston, Sudbury, Concord, Acton, Lexington, Hopkinton, Milford, Needham, Waltham | 32 | Wellesley, Natick, Framingham, Concord and Waltham searches |
| Quincy and the South Shore | `/massachusetts-events/south-shore/best-christmas-activities` | Quincy, Weymouth, Hingham, Braintree, Hull, Scituate, Marshfield, Duxbury, Plymouth | 22 | Quincy, Marshfield lights, Duxbury Holly Days, Plymouth searches; Edaville in Carver |
| Southeastern Massachusetts | `/massachusetts-events/southeastern-massachusetts/best-christmas-activities` | New Bedford, Taunton, Attleboro, Seekonk, Rehoboth, Mansfield, Foxborough, Easton, Brockton, Stoughton, Norwood, Westwood, Walpole, Dedham, Franklin | 36 | La Salette in Attleboro, Foxborough, Easton, Taunton, New Bedford; the I-95 towns south of Boston (Norwood, Westwood, Walpole) join it |
| Massachusetts (state guide) | `/massachusetts-events/best-christmas-activities` | Springfield, Pittsfield, Amherst, Barnstable, Worcester, Auburn, Millbury, Gardner | 26 | Springfield (Bright Nights), Pittsfield, Amherst, Barnstable, plus the biggest events from every guide |

`/christmas-events/massachusetts` goes to the state guide. Regions need at least 15 upcoming events; Springfield (10 with
Pittsfield, Amherst and Barnstable) is under that, so it goes to the state guide. Boston's guide is 0.87 MB with 40 cards,
so it only takes the inner suburbs (about 20 cards keeps it under 1.5 MB); the northern and I-95 suburbs go to regions.

Dec 9 change: Worcester folded into the state guide. Its 16 upcoming events had only 4 we could confirm on hosts' pages
(Night Lights in Boylston, the Hanover Theatre's A Christmas Carol and free winter festival, Worcester Wonderland), too
thin for a guide of its own.

## What people search (Search Console, 28 days to Dec 9)

Parades and tree lightings lead (Haverhill Santa Parade, Quincy parade, Beverly parade, Salem and Boston tree lightings), and
nearly all of them are past. What is still ahead and searched: Edaville's Winter Wonderland (Carver), Tyngsboro Festival of
Trees, Merrimack Valley Celebration of Lights at Mann Orchards (Methuen), Winterlights at the Bradley Estate (Canton, on
the Boston guide), La Salette (Attleboro), South Shore Celebration of Lights (Marshfield), Snowport (Boston), ZooLights at
Stone Zoo (Stoneham), Crane Estate (Ipswich), Bright Nights at Forest Park (Springfield).

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Research and host checks | done Dec 9 (`tools/regions/ma/ma-notes.md`) |
| Build, SEO table, gate | done Dec 9; gate 10 of 11 (phone check runs on the live pages after publishing) |
| PR, SQL, publish, live check | done Dec 9 (#942, SQL run, drafts published; redirect fix #948) |
| Every live event on a guide | done Dec 9 (#953): 120 more cards from the event pages, rechecked on the hosts; state guide 180 activities, state weekend page 109 events |
| Phone check | done Dec 9: 12 of 14 clean; Boston guide CLS 0.10 and an 11px `rtt-wkx__k` label on the state guide are open follow-ups |

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Salem and the North Shore | Salem | A Christmas Carol on the Salem Trolley | Port Gingerbread Festival |
| Lowell and the Merrimack Valley | Lowell | Mann Orchards lights | Buttonwoods Festival of Trees |
| MetroWest | MetroWest | Family Trees at the Concord Museum | Festival of Trees at Elm Bank |
| Quincy and the South Shore | South Shore | South Shore Celebration of Lights | Edaville |
| Southeastern Massachusetts | Attleboro | La Salette | Breakfast with Santa at Buttonwood Park Zoo |
| Massachusetts | Massachusetts | Bright Nights at Forest Park | La Salette |
| Boston (existing) | Boston | (unchanged) | (unchanged) |

Names our pages already win stay out of the guides' descriptions (`guideSkip` in each `wk-cities/<key>-ma.js`): the past
parades and tree lightings (Haverhill, Quincy, Beverly, Salem, Waltham), the Tyngsboro Festival of Trees (ended Dec 5) and,
on the state guide, the region guides' own lead events. The gate checks that no two pages share a head term and that
every guide's prose is at least 80% unique against the other Massachusetts, Alabama and Virginia guides.

## Files

`tools/regions/ma/`: `ev_ma_all.py` (every card), `reg_*.py` (one per guide), `reg_ma_base.py`, `mk_wk.py` (weekend
settings), `merge.json`, `gate.json`, `ma-all.sql` (the one SQL file), `pages/` (built guides), `ma-notes.md` (host checks).
