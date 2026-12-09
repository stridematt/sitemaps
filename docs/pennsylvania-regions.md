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

| Guide | Address | Town pages it takes in | Upcoming (stored dates) | Pass | Why |
|---|---|---|---|---|---|
| Doylestown and Bucks County | `/pennsylvania-events/bucks-county/best-christmas-activities` | Doylestown, New Hope, Levittown, Newtown, Perkasie | about 16 | 1 | Peddler's Village, New Hope Railroad, Sesame Place, Shady Brook Farm; New Hope and Perkasie searches |
| West Chester and the Philadelphia suburbs | `/pennsylvania-events/philadelphia-suburbs/best-christmas-activities` | West Chester, Wayne, Malvern, Media, Chadds Ford, Kennett Square, Downingtown, Havertown, King of Prussia, Norristown, Abington, Lansdale, Pottstown | about 41 | 1 | Longwood Gardens, Brandywine, Elmwood Park Zoo, Linvilla; Christmas in Wayne (808 impressions, 30 clicks), Media and West Chester searches. Montgomery County alone (about 11) is under 15, and the Philadelphia guide (1.18 MB) has no room for 40 cards |
| Allentown and the Lehigh Valley | `/pennsylvania-events/lehigh-valley/best-christmas-activities` | Allentown, Bethlehem, Easton | about 19 | 1 | Lights in the Parkway, Christkindlmarkt, Coca-Cola Park, Jim Thorpe's Lehigh Gorge Santa trains (2,117 impressions) |
| Harrisburg, Hershey and York | `/pennsylvania-events/harrisburg-hershey/best-christmas-activities` | Harrisburg, Mechanicsburg, Camp Hill, Shippensburg, Enola, New Cumberland, York, Hanover, Brogue | about 21 | 2 | Hersheypark Candylane, Hershey Gardens, Fort Hunter; Harrisburg (1,096), York (526) and Mechanicsburg (430) town searches |
| Pittsburgh (city guide, existing) | `/pennsylvania-events/pittsburgh/best-christmas-activities` | Hampton, Bethel Park, Mount Lebanon, Carnegie, Bridgeville, Monroeville, Sewickley, Dormont, Cranberry Township | about 13 more cards | 2 | suburbs within 30 minutes; 1.00 MB leaves room |
| Lancaster (city guide, existing) | `/pennsylvania-events/lancaster/best-christmas-activities` | Adamstown, New Holland | about 1 more card | 2 | Lancaster County towns |
| Pennsylvania (state guide) | `/pennsylvania-events/best-christmas-activities` | Greensburg, Latrobe, Washington, New Castle, Beaver, Butler, Lock Haven, Pottsville, Reading, Erie, Meadville, Altoona, Scranton | about 15 | 2 | Western Pennsylvania (15 by stored dates, under the rule once past events drop), Altoona (1,371 impressions), Scranton (570), Reading (507), Erie (254); plus the biggest events of every guide; `/christmas-events/pennsylvania` |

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
| Split | done Dec 9 (above) |
| Every-event import (pass 1) | waiting: downloading the event pages from the Squarespace site domain (state-autopilot 3b.2) was refused by this session's permission check; needs Matt's OK |
| Recheck, guides, weekend settings, SEO table, gate, SQL, PR | to do |

## Next free event number

RTT-0099036 (after the Alabama state guide); check `region-guide-playbook.md` and the other states' claims before using it.
