# California: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). California is too big for one PR (243 live town pages, about 1,450
live event pages), so it runs in three passes, each with its own PR and SQL file:

1. **Southern California** (this file's first table, Dec 9 2026): Los Angeles, Orange, Riverside, San Bernardino, San
   Diego, Ventura and Santa Barbara counties.
2. **The Bay Area and the coast**: San Francisco, San Jose and Santa Rosa city guides; East Bay, Peninsula, Marin,
   Napa and Solano, Monterey Bay, San Luis Obispo.
3. **The Central Valley and the north**, then the state guide (`/california-events/best-christmas-activities`), which
   takes every town no region takes (the Coachella Valley, the Antelope Valley, Santa Clarita and the far north) and
   `/christmas-events/california`. Until then the region guides link to `/christmas-events/california` as the state page.

## Pass 1: Southern California (Dec 9 2026)

108 town pages. Every upcoming event on them is a card (`tools/regions/ev_import_state.py`, then a browser recheck of
every host page on Dec 9: 16 dropped, 44 carried with their event page's check date,
27 changed to "No price listed by the host"; `tools/regions/ca/recheck.json`).

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Orange County | `/california-events/orange-county/best-christmas-activities` | Irvine, Newport Beach, Costa Mesa, Anaheim, Santa Ana, Orange, Huntington Beach, Dana Point, Stanton, San Juan Capistrano, Mission Viejo, Fullerton, Westminster, Tustin, Seal Beach, Lake Forest, Laguna Beach, La Habra, Buena Park, San Clemente, Laguna Hills, Fountain Valley, Cypress, Brea, Ladera Ranch, Aliso Viejo, Rancho Santa Margarita, Laguna Niguel | 61 |
| Long Beach and the South Bay | `/california-events/long-beach/best-christmas-activities` | Long Beach, Hermosa Beach, Lomita, Lakewood, Rancho Palos Verdes, Pico Rivera, Paramount, Norwalk, La Mirada, Gardena, Carson | 21 |
| Pasadena and the San Gabriel Valley | `/california-events/san-gabriel-valley/best-christmas-activities` | Pasadena, Glendale, Claremont, Pomona, Monterey Park, La Verne, La Puente, Covina, Arcadia, Rosemead, San Gabriel, South Pasadena, West Covina, Baldwin Park | 14 |
| Rancho Cucamonga and the Inland Empire | `/california-events/inland-empire/best-christmas-activities` | Rancho Cucamonga, Ontario, San Bernardino, Big Bear Lake, Fontana, Chino Hills, Rialto, Montclair, Colton, Chino, Upland, Redlands, Yucaipa, Hesperia, Victorville | 30 |
| North County San Diego | `/california-events/north-county-san-diego/best-christmas-activities` | Oceanside, Carlsbad, Escondido, Poway, Vista, Solana Beach, Julian, Del Mar, San Marcos, Fallbrook, Encinitas, Ramona | 42 |
| Chula Vista and East County | `/california-events/chula-vista/best-christmas-activities` | Chula Vista, Coronado, El Cajon, Santee, Lakeside, La Mesa, National City, Spring Valley, Lemon Grove, Imperial Beach | 29 |
| Ventura County and Santa Barbara | `/california-events/ventura-county/best-christmas-activities` | Oxnard, Thousand Oaks, Simi Valley, Moorpark, Camarillo, Santa Barbara, Santa Maria | 28 |
| Los Angeles (city guide, existing) | `/california-events/los-angeles/best-christmas-activities` | Beverly Hills | +2 cards (87) |
| Riverside (city guide, existing) | `/california-events/riverside/best-christmas-activities` | Norco, Perris, Jurupa Valley, Moreno Valley, Corona, Temecula, Lake Elsinore, Hemet, Murrieta, Beaumont | +11 cards (40) |

Why this split:
- Los Angeles and San Diego are already 1.29 MB (85 and 83 cards); Google reads the first 2 MB, so their suburbs get
  region guides. Los Angeles takes only Beverly Hills (2 cards, 1.31 MB).
- Riverside (0.67 MB) takes the towns around it and southwest Riverside County (Temecula, Lake Elsinore, Hemet), which
  had 7 upcoming events between them, too few for a guide.
- Pasadena and the San Gabriel Valley has 14 cards, one under the 15-event rule; it stays a guide because the valley is
  searched by name (Pasadena, Glendale, Claremont) and folding it into Los Angeles would push that guide past 1.4 MB.
- Palm Springs and Indio (6 upcoming events), Lancaster, Palmdale and Santa Clarita (9), and the San Luis Obispo towns
  wait for the state guide or pass 2.

## Head terms (Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Orange County | Orange County | Newport Beach Boat Parade | Huntington Harbour Boat Parade |
| Long Beach and the South Bay | Long Beach | Queen Mary Gingerbread Workshop | Hermosa Beach Santa Stroll |
| Pasadena and the San Gabriel Valley | Pasadena | Claremont Luminaria Nights | Pomona Holiday Parade |
| Rancho Cucamonga and the Inland Empire | Inland Empire | Greenspot Farms Christmas Hayride | Snow Much Fun Day |
| North County San Diego | Oceanside | Del Mar Coastal Christmas Lights | Oceanside Harbor Parade of Lights |
| Chula Vista and East County | Chula Vista | EastLake Light Show and Snowfall | Santee Lakes Water Lantern Festival |
| Ventura County and Santa Barbara | Ventura County | Oxnard Parade of Lights | Santa Barbara Parade of Lights |

Names our event pages already win stay out of the guides' descriptions (`guideSkip`): Irvine Park Railroad, the
Ontario Reindeer Run, Poway's Christmas in the Park, Santa at The Collection in Oxnard, Gaylord Pacific in Chula Vista.

## Status

| Step | Status |
|---|---|
| Split, import, recheck | done Dec 9 |
| Guides, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages) |
| PR #964, SQL, publish, live check | done Dec 9; fix #966 (Long Beach and Chula Vista guide rows) |
| 25 long-running events restored (date ranges misread) | done Dec 9, guides republished |
| Phone check | no overflow, no small text; layout shift 0.07 to 0.134 per load, all from the ad bar landing above the header (site-wide: Los Angeles and Boston 0.056) |

## Files

`tools/regions/ca/`: `split.json` (the map, also in `guardMerge`), `events_import.json` and `recheck.json` (cards),
`ev_ca_all.py`, `reg_ca_base.py`, `reg_<oc|lb|sgv|ie|ncsd|cv|vc>.py`, `mk_wk.py`, `flagship_cards.py` (Los Angeles
and Riverside cards), `gate.json`, `ca-pass1.sql` (the one SQL file: region rows and the merge), `pages/`.

## Pass 2: the Bay Area and the coast (Dec 9 2026)

64 town pages (`tools/regions/ca/split2.json`). Every upcoming event on them is a card (`events_import_p2.json`; the Dec 9
browser recheck in `recheck2.json`: 14 dropped, 23 carried, 18 changed to "No price listed by the host").

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Oakland, Berkeley and the East Bay | `/california-events/east-bay/best-christmas-activities` | Oakland, Berkeley, Alameda, Albany, San Leandro, Castro Valley, Hayward, Fremont, Newark, Union City, Richmond, San Pablo, Pinole, Hercules | 37 |
| Walnut Creek, Concord and the Tri-Valley | `/california-events/tri-valley/best-christmas-activities` | Walnut Creek, Concord, Pleasant Hill, Lafayette, Moraga, Martinez, Danville, San Ramon, Dublin, Pleasanton, Livermore, Pittsburg, Antioch, Oakley, Brentwood | 43 |
| Monterey Bay and Santa Cruz | `/california-events/monterey-bay/best-christmas-activities` | Monterey, Pacific Grove, Carmel, Seaside, Salinas, Santa Cruz, Watsonville, Gilroy, Hollister, Morgan Hill | 29 |
| San Francisco (city guide) | existing | Marin (San Rafael, Sausalito, Mill Valley, Larkspur, Novato), Daly City, South San Francisco, San Bruno, Millbrae | +12 (71) |
| San Jose (city guide) | existing | the Peninsula and South Bay towns: Mountain View, Los Altos, Cupertino, Campbell, Saratoga, Los Gatos, Milpitas, Menlo Park, East Palo Alto, Redwood City, San Carlos, Belmont, San Mateo, Foster City, Burlingame | +16 (73) |
| Santa Rosa (city guide) | existing | Sonoma, Napa and Solano: Petaluma, Sonoma, Sebastopol, Windsor, Rohnert Park, Napa, St. Helena, Calistoga, American Canyon, Vallejo, Benicia, Fairfield, Vacaville, Suisun City, Ukiah | +35 (59) |

Region keys are never town slugs (`east-bay`, `tri-valley`, `monterey-bay`), and `ca-pass2.sql` runs the merge before the
region rows (pass 1's Long Beach and Chula Vista rows were skipped: `ca-pass1-fix.sql`).

Search Console: "magic of lights concord" and the Concord Pavilion queries (~3,000 impressions) go to the Wonder of Lights
event page, so the Tri-Valley guide leaves it out of its title and description. The Salinas Parade of Lights (~1,400) is over.

Also in this pass: `tools/regions/evparse.py` keeps a start time written inside the bold date (found by the Oregon agent);
87 pass 1 cards got their times back, and the pass 1 guides were saved again.

Pass 2 live Dec 9 (about 3:15 pm Pacific): the three guides created published from #973, the San Francisco, San Jose and
Santa Rosa cards saved (old blocks backed up), weekend pages 24 (East Bay), 22 (Tri-Valley) and 17 (Monterey Bay), redirects
checked. The first visits to the new guides on www returned a cached 404 for about ten minutes after the posts went up.
Phone check (`phone.json`): no overflow; layout shift 0.073 to 0.134 from the ad bar (site-wide, see pass 1); one 11px
label, the Christmas Live badge (`rtl-mmc__live`), which is site-wide.

## Pass 3: the Central Valley, the Sacramento area and the state guide (Dec 9 2026)

58 town pages (`tools/regions/ca/split3.json`) and `/christmas-events/california`. Host recheck in `recheck3.json`:
5 dropped, 16 carried, 19 changed to "No price listed by the host".

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| California (state guide) | `/california-events/best-christmas-activities` | Bakersfield, Delano, Chico, Paradise, Redding, Eureka, Truckee, Indio, Palm Springs, Lancaster, Palmdale, Santa Clarita, Atascadero, Paso Robles, San Luis Obispo, and `/christmas-events/california` | 40 own + 11 lead cards from the regions |
| Sacramento (city guide) | existing | Roseville, Rocklin, Lincoln, Auburn, Grass Valley, Citrus Heights, Carmichael, Fair Oaks, Orangevale, North Highlands, Rancho Cordova, Folsom, El Dorado Hills, Placerville, Elk Grove, Galt, Davis, Woodland, West Sacramento, Yuba City, Sutter Creek | +37 (66) |
| Fresno (city guide) | existing | Clovis, Sanger, Reedley, Dinuba, Selma, Kingsburg, Fowler, Madera, Oakhurst, Visalia, Tulare, Exeter, Porterville, Hanford, Merced, Los Banos | +37 (61) |
| Stockton (city guide) | existing | Modesto, Lodi, Ripon, Manteca, Lathrop, Tracy | +12 (35) |

The state guide's title, H1, description and weekend page count every California guide (`pool`). The Coachella Valley
(6 upcoming events) and the Antelope Valley (9) were too small for their own guides. Search Console: the Bakersfield
Christmas parade (~1,500 impressions) and the Paso Robles and Chico parades are over; "vine street paso robles" leads the
weekend page. With pass 3 every California town page is on a guide.

Pass 3 live Dec 9 (about 4:20 pm Pacific): the state guide created published from #982 (createGuide returned no id the
first time and made no post; it was posted directly), the Sacramento, Fresno and Stockton cards saved (old blocks
backed up), `/christmas-events/california` and the last town pages redirect. The state guide counts 829 activities,
309 free; its weekend page 527 events. Phone check: CLS 0.047, no overflow; the 11px weekend label (`rtt-wkx__k`) is the
same as on the Massachusetts state guide.

Open: the state weekend page is about 8 MB (527 full cards), over the 2 MB Google reads and slow on phones. It needs a
compact layout for pooled state pages (name, time, town, price and a link to the event's guide) before more big states.
