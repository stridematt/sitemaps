# Illinois: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). The split below was decided from data (D1 town pages and their
upcoming events on Dec 9 2026, Search Console pages for the last 28 days), not sent for approval.

108 live town pages (`/christmas-events/<town>-il`), 531 live event pages on them (about 400 with a date from December
10 on, by D1 occurrences and edition end dates; the import reads the real dates off each event page). Three city guides
already exist: Chicago (98 live event pages, 115 cards), Waukegan (25, 33 cards) and Naperville (21, 24 cards).

Illinois runs in two passes, each with its own branch, PR and SQL file:

1. **Pass 1, Chicagoland** (`il/pass1-chicagoland`): five suburban region guides, suburb cards on the Waukegan and
   Naperville city guides, and the merge of 87 suburban town pages.
2. **Pass 2, the state** (`il/pass2-state`): the state guide `/illinois-events/best-christmas-activities` with its pool
   weekend page and whole-state counts, the downstate towns, and `/christmas-events/illinois`.

## Guide sizes (stored post body, Dec 9 2026)

| City guide | Size | Cards | Room |
|---|---|---|---|
| Chicago | 1.66 MB | 115 | none: already past the 1.5 MB line, so it takes no suburbs |
| Waukegan | 0.73 MB | 33 | about 30 more cards (about 22 KB a card) |
| Naperville | 0.64 MB | 24 | about 30 more cards (about 26 KB a card) |

## Pass 1 split (Chicagoland)

Upcoming counts are D1 estimates on Dec 9; the import sets the real numbers.

| Guide | Address | Town pages it takes in | Upcoming (est.) | Why |
|---|---|---|---|---|
| Evanston and the North Shore | `/illinois-events/north-shore/best-christmas-activities` | evanston, skokie, niles, park-ridge, wilmette, winnetka, glenview, northbrook, morton-grove, highland-park, deerfield, lake-forest, des-plaines | 56 | Niles Holly Jolly Fest (2,644 impressions), Willow Hill lights in Northbrook (1,706), Glenview, Lightscape in Glencoe |
| Schaumburg and the Northwest Suburbs | `/illinois-events/northwest-suburbs/best-christmas-activities` | schaumburg, arlington-heights, palatine, wheeling, buffalo-grove, prospect-heights, mount-prospect, hoffman-estates, south-barrington, streamwood, elk-grove-village, bartlett, hanover-park, lake-zurich | 46 | Elk Grove Village (1,503) and Palatine (1,383) tree lightings, Long Grove, Schaumburg and Arlington Heights town pages |
| Wheaton and DuPage County (with Oak Park) | `/illinois-events/dupage-county/best-christmas-activities` | wheaton, glen-ellyn, elmhurst, bloomingdale, lombard, downers-grove, hinsdale, darien, westmont, oak-brook, addison, carol-stream, glendale-heights, bensenville, west-chicago, oak-park, berwyn, cicero, la-grange, brookfield | 57 | Oak Brook Winter Lights (2,582), Bloomingdale (1,163), Wheaton parade (1,053), Lombard Lilacia Park lights |
| St. Charles and the Fox Valley | `/illinois-events/fox-valley/best-christmas-activities` | st-charles, geneva, elgin, south-elgin, west-dundee, carpentersville, algonquin, lake-in-the-hills, huntley, crystal-lake, woodstock, mchenry | 32 | St. Charles Electric Christmas Parade (5,557), Geneva Christmas Walk (1,982 + 928), Crystal Lake luminaria |
| Joliet and the Southwest Suburbs | `/illinois-events/joliet-southwest-suburbs/best-christmas-activities` | joliet, romeoville, shorewood, lockport, new-lenox, mokena, frankfort, orland-park, tinley-park, oak-forest, oak-lawn, evergreen-park, homewood, calumet-city, alsip, lemont | 53 | Romeoville Festival of Lights (11,350 impressions, the biggest Illinois event page), Orland Park, Joliet's Rialto Nutcracker |
| Waukegan (city guide, existing) | `/illinois-events/waukegan/best-christmas-activities` | gurnee, libertyville, mundelein, grayslake, round-lake-beach, vernon-hills | 18 | Lake County towns within 20 minutes; Grayslake (1,011) and Libertyville (1,516) searches |
| Naperville (city guide, existing) | `/illinois-events/naperville/best-christmas-activities` | aurora, lisle, woodridge, bolingbrook, plainfield, oswego, yorkville | 22 | Aurora Christkindlmarket (4,763), Bolingbrook Bass Pro, Oswego Holiday Express; all within 20 minutes |

Batavia (0 upcoming) goes with the Fox Valley; Villa Park and Melrose Park (0 upcoming) with DuPage. Chicago takes no
suburbs (size).

## Pass 2 (the state guide)

Takes every other town: Champaign, Springfield, Peoria, East Peoria, Pekin, Kankakee, Rockford, Freeport, DeKalb,
Bloomington, Normal, Decatur, Moline, Carbondale, Edwardsville, Belleville, Alton (about 62 upcoming), plus the lead
events of every guide, a pool weekend page over every Illinois guide, the region finder, and `/christmas-events/illinois`.
Champaign, Springfield and Peoria together have about 31 upcoming: a Central Illinois region is possible but each is
searched as its own town, so the default is the state guide.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Every-event import (pass 1) | blocked Dec 9: the bulk download of the town pages' event bodies from the Squarespace site domain was refused by the session's permission check |
| Research, build, SEO table, gate, PR | to do |
