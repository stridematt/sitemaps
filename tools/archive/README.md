# Guide card archive (rally-events D1: `guide_card_archive`, `guide_card_dates`)

Matt, Dec 18 2026: "i am ok removing events but i want the data stored in d1 so that next year we can rebuild", then
"all of the data extracted into columns to make it easy to use next year."

The events directory already keeps a row for every event it has ever seen (`events`, `editions`, `arch_pages`,
`page_detail` in `stridematt/rally-events`), so an event never disappears from the database. What it did not keep is
what the guide page itself had. These two tables keep it, never deleted:

- **`guide_card_archive`**: one row per card per guide per season, every fact in its own column. The full list with
  a comment on each column is in [schema.sql](schema.sql). In groups:
  - which card: `guide_path`, `card_id`, `season`, `country`, `state`, `city`, `town`, `event_slug`, `event_page_url`,
    `name`, `short_name`
  - why it is here: `status` (`live` when captured, `past`, `cancelled`, `removed`), `status_note`, `event_status`
  - when: `first_date`, `last_date`, `date_count`, `is_run`, `start_time`, `end_time`, `weekdays`, `when_text`
  - what kind: `tag`, `types`, and 0/1 columns `is_santa`, `is_lights`, `is_trains`, `is_show`, `is_market`,
    `is_parade`, `is_tree`, `is_crafts`, `is_food`, `is_story`, `is_skating`, `is_music`, `is_outing`, `is_free`,
    `is_indoor`, `is_weekend`, `is_little_ones`
  - where: `venue_name`, `street`, `locality`, `region`, `postal_code`, `country_code`, `latitude`, `longitude`,
    `address`, `map_url`
  - price: `cost_text`, `price`, `price_low`, `price_high`, `currency`, `ticket_url`, `availability`
  - who it is for: `ages_text`, `age_min`, `age_max`, `audience`, `signup_text`, `needs_signup`
  - who runs it: `host_name`, `host_url` (start here next year), `organizer_name`, `organizer_url`, `performer_name`,
    `other_url`
  - our words: `description`, `summary`, `parent_tip`, `checked_on`, `image_url`
  - exactly as published: `dates_json` (the card's `data-cal`), `schema_json`, `card_html`, `captured_at`, `source`
- **`guide_card_dates`**: one row per date (and showtime) the card listed: `date`, `start_time`, `end_time`,
  `run_end_date` (set when the row is a run, open every day to that date), `weekday`.

A column is empty when the card or its structured data never had that fact (for example `latitude` on most cards, or
`price` when the host posted none). Nothing is guessed: `age_min`/`age_max` come from the Ages line ("Ages 3 to 13",
"Up to 8", "All ages" is 0 and empty).

## Next year

1. `SELECT * FROM guide_card_archive WHERE city='Chicago' AND season=2026 AND status<>'removed' ORDER BY first_date`
2. For each row, open `host_url` and check the 2027 dates, times and prices.
3. Write next year's card from the row (`description`, `parent_tip`, `venue_name`, `street`, ...), or start from
   `card_html` and change the dates. Cancelled rows tell you to check whether it came back.

Handy queries:
- Every Santa event on a weekend: `... WHERE is_santa=1 AND is_weekend=1`
- Free and indoors for little ones: `... WHERE is_free=1 AND is_indoor=1 AND (age_max<=5 OR is_little_ones=1)`
- What ran on Saturdays in December: `SELECT a.name, d.date, d.start_time FROM guide_card_archive a JOIN guide_card_dates d USING (guide_path, card_id, season) WHERE d.weekday='Sat' AND d.date LIKE '2026-12-%'`
- Hosts to contact before the season: `SELECT DISTINCT host_name, host_url FROM guide_card_archive WHERE city='Chicago'`

## Capture a guide

1. Save the guide as Squarespace stores it (the admin origin serves it without the Worker):
   `curl -s -o page.html "https://rally-takes-the-train-site.squarespace.com/<guide path>?nc=$RANDOM"`
2. Build the SQL (every card; `--status` for cards being cancelled or removed, `--only` to write just some cards,
   `--append` to add to a file without the table definitions):
   `python3 tools/archive/archive_guide.py page.html --path <guide path> --city Chicago --state IL --season 2026 --today <YYYY-MM-DD> --out tools/archive/out/<city>-<season>.sql`
3. Check it loads: `python3 -c "import sqlite3; sqlite3.connect(':memory:').executescript(open('<file>').read())"`
4. Matt loads it after the merge:
   `cd ~/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/archive/out/<city>-<season>.sql --yes`

Re-running updates the same rows (key: guide path, card id, season) and replaces that card's dates, so capture again
whenever cards change. **Before removing a card from any guide, capture it first** (or capture the copy from before
the edit with `--only`).

## Captured

| Guide | Season | Cards | File |
|---|---|---|---|
| Chicago (`/illinois-events/chicago/best-christmas-activities`) | 2026 | 115 cards, 371 dates: 51 live, 62 past, 1 cancelled (Winter Wonderland at Green Briar Park), 1 removed (Christmas Indoor Snow Foam Party, no host page found) | `out/chicago-il-2026.sql` |
| Los Angeles (`/california-events/los-angeles/best-christmas-activities`) | 2026 | 87 cards, 139 dates: 35 live, 52 past (captured Dec 19 before the 52 ended cards came off) | `out/los-angeles-ca-2026.sql` |
| San Diego (`/california-events/san-diego/best-christmas-activities`) | 2026 | 83 cards, 185 dates: 34 live, 49 past (captured Dec 19 before the 49 ended cards came off) | `out/san-diego-ca-2026.sql` |
| New York City (`/new-york-events/new-york-city/best-christmas-activities`) | 2026 | 60 cards, 205 dates: 36 live, 24 past (captured Dec 19 before the 24 ended cards came off) | `out/new-york-city-ny-2026.sql` |
| San Jose (`/california-events/san-jose/best-christmas-activities`) | 2026 | 73 cards, 153 dates: 21 live, 52 past (captured Dec 19 before the 52 ended cards came off) | `out/san-jose-ca-2026.sql` |
| San Francisco (`/california-events/san-francisco/best-christmas-activities`) | 2026 | 71 cards, 209 dates: 32 live, 39 past (captured Dec 19 before the 39 ended cards came off) | `out/san-francisco-ca-2026.sql` |
| Seattle (`/washington-events/seattle/best-christmas-activities`) | 2026 | 71 cards, 186 dates: 42 live, 29 past (captured Dec 19 before the 29 ended cards came off) | `out/seattle-wa-2026.sql` |
| Denver (`/colorado-events/denver/best-christmas-activities`) | 2026 | 70 cards, 152 dates: 34 live, 36 past (captured Dec 19 before the 36 ended cards came off) | `out/denver-co-2026.sql` |
| Jacksonville (`/florida-events/jacksonville/best-christmas-activities`) | 2026 | 70 cards, 87 dates: 32 live, 38 past (captured Dec 19 before the 38 ended cards came off) | `out/jacksonville-fl-2026.sql` |
| Sacramento (`/california-events/sacramento/best-christmas-activities`) | 2026 | 66 cards, 157 dates: 32 live, 34 past (captured Dec 19 before the 34 ended cards came off) | `out/sacramento-ca-2026.sql` |
| West Palm Beach (`/florida-events/west-palm-beach/best-christmas-activities`) | 2026 | 65 cards, 191 dates: 28 live, 37 past (captured Dec 19 before the 37 ended cards came off) | `out/west-palm-beach-fl-2026.sql` |
| Atlanta (`/georgia-events/atlanta/best-christmas-activities`) | 2026 | 65 cards, 120 dates: 33 live, 32 past (captured Dec 19 before the 32 ended cards came off) | `out/atlanta-ga-2026.sql` |
| Charlotte (`/north-carolina-events/charlotte/best-christmas-activities`) | 2026 | 63 cards, 157 dates: 21 live, 42 past (captured Dec 19 before the 42 ended cards came off) | `out/charlotte-nc-2026.sql` |
| Fresno (`/california-events/fresno/best-christmas-activities`) | 2026 | 61 cards, 91 dates: 23 live, 38 past (captured Dec 19 before the 38 ended cards came off) | `out/fresno-ca-2026.sql` |
| Salt Lake City (`/utah-events/salt-lake-city/best-christmas-activities`) | 2026 | 63 cards, 148 dates: 22 live, 41 past (captured Dec 19 before the 41 ended cards came off) | `out/salt-lake-city-ut-2026.sql` |
| Baltimore (`/maryland-events/baltimore/best-christmas-activities`) | 2026 | 61 cards, 146 dates: 31 live, 30 past (captured Dec 19 before the 30 ended cards came off) | `out/baltimore-md-2026.sql` |
| Kansas City (`/missouri-events/kansas-city/best-christmas-activities`) | 2026 | 60 cards, 131 dates: 28 live, 32 past (captured Dec 19 before the 32 ended cards came off) | `out/kansas-city-mo-2026.sql` |
| Kansas City (`/missouri-events/kansas-city/best-christmas-activities`) | 2026 | 2 cards, 2 dates: 0 live, 2 past | `out/kansas-city-mo-2026-1220.sql` |
| Nashville (`/tennessee-events/nashville/best-christmas-activities`) | 2026 | 59 cards, 123 dates: 24 live, 35 past | `out/nashville-tn-2026.sql` |
| Santa Rosa (`/california-events/santa-rosa/best-christmas-activities`) | 2026 | 59 cards, 129 dates: 18 live, 41 past | `out/santa-rosa-ca-2026.sql` |
| Greensboro (`/north-carolina-events/greensboro/best-christmas-activities`) | 2026 | 59 cards, 135 dates: 12 live, 47 past | `out/greensboro-nc-2026.sql` |
| Dallas (`/texas-events/dallas/best-christmas-activities`) | 2026 | 57 cards, 103 dates: 20 live, 37 past | `out/dallas-tx-2026.sql` |
| Fort Myers (`/florida-events/fort-myers/best-christmas-activities`) | 2026 | 57 cards, 128 dates: 10 live, 47 past | `out/fort-myers-fl-2026.sql` |
| Boston (`/massachusetts-events/boston/best-christmas-activities`) | 2026 | 56 cards, 149 dates: 18 live, 38 past | `out/boston-ma-2026.sql` |
| Louisville (`/kentucky-events/louisville/best-christmas-activities`) | 2026 | 56 cards, 124 dates: 19 live, 37 past | `out/louisville-ky-2026.sql` |
| New Orleans (`/louisiana-events/new-orleans/best-christmas-activities`) | 2026 | 55 cards, 100 dates: 20 live, 35 past | `out/new-orleans-la-2026.sql` |
| Houston (`/texas-events/houston/best-christmas-activities`) | 2026 | 54 cards, 146 dates: 22 live, 32 past | `out/houston-tx-2026.sql` |
| Wichita (`/kansas-events/wichita/best-christmas-activities`) | 2026 | 56 cards, 153 dates: 19 live, 37 past | `out/wichita-ks-2026.sql` |
| Cleveland (`/ohio-events/cleveland/best-christmas-activities`) | 2026 | 53 cards, 138 dates: 27 live, 26 past | `out/cleveland-oh-2026.sql` |
| Milwaukee (`/wisconsin-events/milwaukee/best-christmas-activities`) | 2026 | 53 cards, 126 dates: 16 live, 37 past | `out/milwaukee-wi-2026.sql` |
| Sarasota (`/florida-events/sarasota/best-christmas-activities`) | 2026 | 53 cards, 98 dates: 27 live, 26 past | `out/sarasota-fl-2026.sql` |
| Tampa (`/florida-events/tampa/best-christmas-activities`) | 2026 | 52 cards, 186 dates: 19 live, 33 past | `out/tampa-fl-2026.sql` |
| Akron (`/ohio-events/akron/best-christmas-activities`) | 2026 | 52 cards, 127 dates: 20 live, 32 past | `out/akron-oh-2026.sql` |
| Albuquerque (`/new-mexico-events/albuquerque/best-christmas-activities`) | 2026 | 51 cards, 137 dates: 13 live, 38 past | `out/albuquerque-nm-2026.sql` |
| Portland (`/oregon-events/portland/best-christmas-activities`) | 2026 | 50 cards, 232 dates: 26 live, 24 past | `out/portland-or-2026.sql` |
| Tucson (`/arizona-events/tucson/best-christmas-activities`) | 2026 | 50 cards, 123 dates: 12 live, 38 past | `out/tucson-az-2026.sql` |
| Columbus (`/ohio-events/columbus/best-christmas-activities`) | 2026 | 50 cards, 66 dates: 10 live, 40 past | `out/columbus-oh-2026.sql` |
| Las Vegas (`/nevada-events/las-vegas/best-christmas-activities`) | 2026 | 49 cards, 92 dates: 19 live, 30 past | `out/las-vegas-nv-2026.sql` |
| Waukegan (`/illinois-events/waukegan/best-christmas-activities`) | 2026 | 49 cards, 70 dates: 10 live, 39 past | `out/waukegan-il-2026.sql` |
| Detroit (`/michigan-events/detroit/best-christmas-activities`) | 2026 | 47 cards, 160 dates: 20 live, 27 past | `out/detroit-mi-2026.sql` |
| Grand Rapids (`/michigan-events/grand-rapids/best-christmas-activities`) | 2026 | 47 cards, 147 dates: 14 live, 33 past | `out/grand-rapids-mi-2026.sql` |
| Naperville (`/illinois-events/naperville/best-christmas-activities`) | 2026 | 47 cards, 86 dates: 18 live, 29 past | `out/naperville-il-2026.sql` |
| Raleigh (`/north-carolina-events/raleigh/best-christmas-activities`) | 2026 | 47 cards, 104 dates: 8 live, 39 past | `out/raleigh-nc-2026.sql` |
| Tacoma (`/washington-events/tacoma/best-christmas-activities`) | 2026 | 47 cards, 84 dates: 15 live, 32 past | `out/tacoma-wa-2026.sql` |
| Richmond (`/virginia-events/richmond/best-christmas-activities`) | 2026 | 47 cards, 102 dates: 11 live, 36 past | `out/richmond-va-2026.sql` |
| Shreveport (`/louisiana-events/shreveport/best-christmas-activities`) | 2026 | 46 cards, 68 dates: 13 live, 33 past | `out/shreveport-la-2026.sql` |
| Philadelphia (`/pennsylvania-events/philadelphia/best-christmas-activities`) | 2026 | 45 cards, 98 dates: 21 live, 24 past | `out/philadelphia-pa-2026.sql` |
| Pittsburgh (`/pennsylvania-events/pittsburgh/best-christmas-activities`) | 2026 | 45 cards, 132 dates: 15 live, 30 past | `out/pittsburgh-pa-2026.sql` |
| Plano (`/texas-events/plano/best-christmas-activities`) | 2026 | 45 cards, 133 dates: 16 live, 29 past | `out/plano-tx-2026.sql` |
| St. Louis (`/missouri-events/st-louis/best-christmas-activities`) | 2026 | 45 cards, 131 dates: 13 live, 32 past | `out/st-louis-mo-2026.sql` |
| Lancaster (`/pennsylvania-events/lancaster/best-christmas-activities`) | 2026 | 44 cards, 105 dates: 14 live, 30 past | `out/lancaster-pa-2026.sql` |
| Memphis (`/tennessee-events/memphis/best-christmas-activities`) | 2026 | 44 cards, 74 dates: 12 live, 32 past | `out/memphis-tn-2026.sql` |
| Winston-Salem (`/north-carolina-events/winston-salem/best-christmas-activities`) | 2026 | 44 cards, 82 dates: 9 live, 35 past | `out/winston-salem-nc-2026.sql` |
| Cincinnati (`/ohio-events/cincinnati/best-christmas-activities`) | 2026 | 43 cards, 87 dates: 15 live, 28 past | `out/cincinnati-oh-2026.sql` |
| Riverside (`/california-events/riverside/best-christmas-activities`) | 2026 | 43 cards, 73 dates: 8 live, 35 past | `out/riverside-ca-2026.sql` |
| Baton Rouge (`/louisiana-events/baton-rouge/best-christmas-activities`) | 2026 | 40 cards, 52 dates: 9 live, 31 past | `out/baton-rouge-la-2026.sql` |
| Corpus Christi (`/texas-events/corpus-christi/best-christmas-activities`) | 2026 | 39 cards, 61 dates: 11 live, 28 past | `out/corpus-christi-tx-2026.sql` |
| Durham (`/north-carolina-events/durham/best-christmas-activities`) | 2026 | 39 cards, 76 dates: 8 live, 31 past | `out/durham-nc-2026.sql` |
| Phoenix (`/arizona-events/phoenix/best-christmas-activities`) | 2026 | 39 cards, 90 dates: 12 live, 27 past | `out/phoenix-az-2026.sql` |
| Knoxville (`/tennessee-events/knoxville/best-christmas-activities`) | 2026 | 39 cards, 69 dates: 8 live, 31 past | `out/knoxville-tn-2026.sql` |
| Saint Paul (`/minnesota-events/saint-paul/best-christmas-activities`) | 2026 | 37 cards, 81 dates: 7 live, 30 past | `out/saint-paul-mn-2026.sql` |
| Aurora (`/colorado-events/aurora/best-christmas-activities`) | 2026 | 36 cards, 44 dates: 8 live, 28 past | `out/aurora-co-2026.sql` |
| Port Orange (`/florida-events/port-orange/best-christmas-activities`) | 2026 | 36 cards, 43 dates: 4 live, 32 past | `out/port-orange-fl-2026.sql` |
| Reno (`/nevada-events/reno/best-christmas-activities`) | 2026 | 36 cards, 104 dates: 4 live, 32 past | `out/reno-nv-2026.sql` |
| Savannah (`/georgia-events/savannah/best-christmas-activities`) | 2026 | 36 cards, 123 dates: 10 live, 26 past | `out/savannah-ga-2026.sql` |
| Little Rock (`/arkansas-events/little-rock/best-christmas-activities`) | 2026 | 35 cards, 41 dates: 3 live, 32 past | `out/little-rock-ar-2026.sql` |
| Oklahoma City (`/oklahoma-events/oklahoma-city/best-christmas-activities`) | 2026 | 35 cards, 64 dates: 12 live, 23 past | `out/oklahoma-city-ok-2026.sql` |
| Omaha (`/nebraska-events/omaha/best-christmas-activities`) | 2026 | 35 cards, 119 dates: 14 live, 21 past | `out/omaha-ne-2026.sql` |
| Stockton (`/california-events/stockton/best-christmas-activities`) | 2026 | 35 cards, 54 dates: 2 live, 33 past | `out/stockton-ca-2026.sql` |
| Chula Vista (`/california-events/chula-vista/best-christmas-activities`) | 2026 | 33 cards, 98 dates: 10 live, 23 past | `out/chula-vista-ca-2026.sql` |
| Fort Worth (`/texas-events/fort-worth/best-christmas-activities`) | 2026 | 32 cards, 49 dates: 8 live, 24 past | `out/fort-worth-tx-2026.sql` |
| Lansing (`/michigan-events/lansing/best-christmas-activities`) | 2026 | 33 cards, 45 dates: 1 live, 32 past | `out/lansing-mi-2026.sql` |
| Port Saint Lucie (`/florida-events/port-saint-lucie/best-christmas-activities`) | 2026 | 32 cards, 140 dates: 9 live, 23 past | `out/port-saint-lucie-fl-2026.sql` |
| Springfield (`/missouri-events/springfield/best-christmas-activities`) | 2026 | 32 cards, 68 dates: 9 live, 23 past | `out/springfield-mo-2026.sql` |
| Birmingham (`/alabama-events/birmingham/best-christmas-activities`) | 2026 | 31 cards, 100 dates: 4 live, 27 past | `out/birmingham-al-2026.sql` |
| Buffalo (`/new-york-events/buffalo/best-christmas-activities`) | 2026 | 31 cards, 52 dates: 4 live, 27 past | `out/buffalo-ny-2026.sql` |
| Hartford (`/connecticut-events/hartford/best-christmas-activities`) | 2026 | 31 cards, 53 dates: 7 live, 24 past | `out/hartford-ct-2026.sql` |
| Montgomery (`/alabama-events/montgomery/best-christmas-activities`) | 2026 | 31 cards, 47 dates: 5 live, 26 past | `out/montgomery-al-2026.sql` |
| South Bend (`/indiana-events/south-bend/best-christmas-activities`) | 2026 | 31 cards, 70 dates: 4 live, 27 past | `out/south-bend-in-2026.sql` |
| Syracuse (`/new-york-events/syracuse/best-christmas-activities`) | 2026 | 31 cards, 47 dates: 8 live, 23 past | `out/syracuse-ny-2026.sql` |
| Des Moines (`/iowa-events/des-moines/best-christmas-activities`) | 2026 | 31 cards, 51 dates: 5 live, 26 past | `out/des-moines-ia-2026.sql` |
| Scottsdale (`/arizona-events/scottsdale/best-christmas-activities`) | 2026 | 30 cards, 39 dates: 6 live, 24 past | `out/scottsdale-az-2026.sql` |
| Gainesville (`/florida-events/gainesville/best-christmas-activities`) | 2026 | 29 cards, 55 dates: 2 live, 27 past | `out/gainesville-fl-2026.sql` |
| Virginia Beach (`/virginia-events/virginia-beach/best-christmas-activities`) | 2026 | 29 cards, 50 dates: 9 live, 20 past | `out/virginia-beach-va-2026.sql` |
| Athens (`/georgia-events/athens/best-christmas-activities`) | 2026 | 27 cards, 33 dates: 7 live, 20 past | `out/athens-ga-2026.sql` |
| Minneapolis (`/minnesota-events/minneapolis/best-christmas-activities`) | 2026 | 27 cards, 72 dates: 5 live, 22 past | `out/minneapolis-mn-2026.sql` |
| Mesa (`/arizona-events/mesa/best-christmas-activities`) | 2026 | 26 cards, 53 dates: 7 live, 19 past | `out/mesa-az-2026.sql` |
| Norfolk (`/virginia-events/norfolk/best-christmas-activities`) | 2026 | 26 cards, 28 dates: 5 live, 21 past | `out/norfolk-va-2026.sql` |
| Topeka (`/kansas-events/topeka/best-christmas-activities`) | 2026 | 25 cards, 48 dates: 5 live, 20 past | `out/topeka-ks-2026.sql` |
| Madison (`/wisconsin-events/madison/best-christmas-activities`) | 2026 | 24 cards, 64 dates: 9 live, 15 past | `out/madison-wi-2026.sql` |
| Green Bay (`/wisconsin-events/green-bay/best-christmas-activities`) | 2026 | 23 cards, 58 dates: 5 live, 18 past | `out/green-bay-wi-2026.sql` |
| Long Beach (`/california-events/long-beach/best-christmas-activities`) | 2026 | 21 cards, 56 dates: 1 live, 20 past | `out/long-beach-ca-2026.sql` |
| Tulsa (`/oklahoma-events/tulsa/best-christmas-activities`) | 2026 | 19 cards, 60 dates: 10 live, 9 past | `out/tulsa-ok-2026.sql` |
| Janesville (`/wisconsin-events/janesville/best-christmas-activities`) | 2026 | 17 cards, 36 dates: 7 live, 10 past | `out/janesville-wi-2026.sql` |
| El Paso (`/texas-events/el-paso/best-christmas-activities`) | 2026 | 16 cards, 32 dates: 5 live, 11 past | `out/el-paso-tx-2026.sql` |
| Lincoln (`/nebraska-events/lincoln/best-christmas-activities`) | 2026 | 14 cards, 23 dates: 4 live, 10 past | `out/lincoln-ne-2026.sql` |

## Read it back

`cd ~/sitemaps && npx wrangler d1 execute rally-events --remote --command "SELECT name, status, first_date, last_date, venue_name, price_low, price_high FROM guide_card_archive WHERE city='Chicago' AND season=2026 ORDER BY first_date"`

## Daily cleanup of ended events (Dec 2026)

Each morning through Christmas, ended cards are archived and then taken off the guide:

1. Fetch the stored page from the admin origin (`https://rally-takes-the-train-site.squarespace.com<path>`, add a cache buster).
2. `python3 tools/archive/ended_cards.py PAGE.html --path <path> --city <City> --state <ST> --season 2026 --today <YYYY-MM-DD>`
   lists the ended card ids, how many were free, and their names. Nothing ended: stop.
3. `archive_guide.py ... --today <date> --only <id> ... --append --out tools/archive/out/<city>-<st>-2026-<mmdd>.sql`
   writes their rows with status past. Commit it on a `data/` branch and open a PR (agents never merge); the rows are
   safe in git from here, and Matt loads them with wrangler after merging.
4. Only after the PR exists: run `tools/archive/remove_ended_browser.js` in a signed-in Squarespace admin tab, with the
   post's collection and item ids, the ids and the free count filled in. It backs the post up, removes the cards with
   their plan rows, links and schema, lowers the summary box counts, and saves. It also drops every FAQ question that
   names an ended event, from the visible FAQ and the FAQPage data together. Its result lists `faqRewrite` (questions
   whose answer only mentions an ended event: rewrite each by hand, the visible answer and the FAQPage answer with the
   same words) and `faqMismatch` (must be empty: every visible question is in the FAQPage data and the other way round).
5. Check the live page (cache buster) after about 10 minutes: the cards are gone, the title count matches, and no FAQ
   question or answer still talks about an ended event as coming up.

Verified cards (`class="rtt-pe-ride rtt-pe-ride--verified rvc"`) are matched too (Dec 19 2026, Los Angeles has three).
The summary box counts can be stale on a page: check the free count against the cards that stay before running.

Los Angeles: path `/california-events/los-angeles/best-christmas-activities` (get its collection and item ids from `<path>?format=json-pretty` in the admin tab).

Chicago: path `/illinois-events/chicago/best-christmas-activities`, collection `6b10e10b24f12b0ed4da73d4`,
item `6b10e1b25f40fe21c6e814b8`.
