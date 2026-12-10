# Louisiana: guides, towns and status

Louisiana, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console
for the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/la/la-all.sql`). Nothing is published until
Matt has merged and run the SQL; the coordinator publishes.

Louisiana already had three city guides (New Orleans, Baton Rouge, Shreveport). Every `/christmas-events/%-la` town page in D1
carries a `US-LA/` place, and no foreign look-alike town page ends in "-la" (Laos has none on the site), so `rfLiveCities` needed
no change. `/christmas-events/louisiana` (514 impressions, 27 clicks in 28 days) goes to the state guide. Central time:
`America/Chicago`, `-06:00`.

## The split (Dec 10 2026)

22 live town pages with 152 live event pages (rows with no `ended_at`, plus Kenner's Magical Christmas Village, whose row had
no `city_path`); 60 were already over by their own dates. The importer built 79 cards; two real events its duplicate rule
dropped (they share a host page and first date with another card) were restored (`events_extra.json`): Rudolph at the Berwick
Civic Center and Timber Ridge Old-Fashioned Christmas. After the recheck: 85 cards on the five guides this PR touches, plus 8
city-guide lead events reused on the state guide. Alexandria's town page (385 impressions) had no live events.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| New Orleans (city guide) | `/louisiana-events/new-orleans/best-christmas-activities` | metairie, kenner, gretna, chalmette, laplace | +13 (42 to 55, 1.0 MB) | the suburbs within about 30 minutes; the weekend page gains a "Chalmette and St. Bernard" area |
| Shreveport (city guide) | `/louisiana-events/shreveport/best-christmas-activities` | bossier-city, haughton, minden | +18 (28 to 46, 0.87 MB) | Bossier Parish, and Minden (371 impressions) 30 minutes east on I-20; a "Haughton, Benton and Minden" weekend area |
| Slidell, Mandeville and the Northshore | `/louisiana-events/northshore/best-christmas-activities` | slidell, mandeville, covington, madisonville, hammond | 16 | St. Tammany Parish; Hammond (no live events, its past parade page 345 impressions) is the next parish west |
| Lafayette and Acadiana | `/louisiana-events/acadiana/best-christmas-activities` | lafayette, new-iberia, morgan-city, houma, lake-charles | 19 (one new), 17 still on by Dec 12 | **Lafayette alone is under the 15-event floor** (11 cards plus Noel Acadien), so the region takes in the Acadiana parishes with town pages; Lafayette's town page had 607 impressions, Lake Charles 370, Houma 187 |
| Louisiana (state guide) | `/louisiana-events/best-christmas-activities` | natchitoches, monroe, ruston, alexandria | 15 own (one new) + 14 reused | Natchitoches (9) and Monroe and Ruston (6) are under the floor; reused: 8 city-guide leads and 6 region and suburb leads |

Baton Rouge has no town pages left to take in. Region keys are not town slugs, and the SQL runs the merge before the guide rows.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`/tmp/la-pages`, 160
  pages). `tools/regions/ev_import_state.py` built the cards; `events_left.json` lists the pages left out (60 over).
- Many Louisiana event pages start their about text in the middle of the page's own opening line ("Seven stickers fills the
  activity card"). `ev_la_all.py` puts that opening line (`rvx-sub`, saved in `subs.json`) back in front of the body, and
  rewrites five first sentences that were cut at "Mrs.", "St." or "Dr." (`_FIRST`).
- Host recheck (Dec 10, `recheck.json`, raw in `host_checks.json`): every host page fetched one every 3 seconds.
  - Dropped: Pictures with Santa at The Hotel Monroe and LAAPA's Nutcracker in Covington (both sold out on Eventbrite).
  - Moved: **Twinkle on the Tchefuncte (Madisonville's boat parade) is now Saturday, December 19**, not December 12 (Visit The
    Northshore, read through Firecrawl because the site answers 403). The card and D1 carry the new date; the event page still
    says December 12 and needs a republish from D1 (follow-up). Christmas in Covington runs 4 to 6 pm (not 6:30).
  - Carried (403, 503 or no date printed; each keeps its event page check of mid November): 19.
  - No longer free: the Harahan beading craft, the Terrytown Kitchen Kids party and Christmas Past in Old Mandeville (their hosts'
    pages no longer say free), and the Bogalusa, Golden Meadow and Patterson parades, which the event pages called free on their
    own inference (Bogalusa's "entry is free" is for floats). `la-all.sql` sets both free flags to NULL.
  - Free (host says so): the Holiday of Lights on the Tammany Trace, Twinkle on the Tchefuncte and Rudolph at the Berwick Civic
    Center ("Free to attend" on the Cajun Coast calendar): flags to 1.
  - The Natchitoches festival schedule shows CANCELED for the December 10 wakeboarding Santa only (low water); the boat parade
    on December 12 is still listed.
- New event pages (a high block so the states built in parallel today cannot collide): **RTT-0099200 Noel Acadien au Village**
  (Lafayette, 45th year, nightly to December 23; LARC's Acadian Village site and its flyer and schedule images) and
  **RTT-0099201 Holiday Light Safari at the Alexandria Zoo** (thealexandriazoo.com). Both in `RTT_NOINDEX`. **Next free number:
  RTT-0099202.**

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Northshore | Slidell | A Christmas Story at Slidell Little Theatre | Christmas Past Festival in Old Mandeville | Christmas Under the Stars (91, 9 clicks at 6.5), Krewe of Kringle (29, 2 clicks at 5.9), the Hammond and Ponchatoula parades (past) |
| Acadiana | Lafayette | Noel Acadien au Village (new page) | Very Berry Christmas Quest (New Iberia) | Santa at Prien Lake Mall (129, 12 clicks at 4.1), past parades and Lake Charles events |
| Louisiana | Louisiana | Natchitoches Festival of Lights (503 at 9.1, 3 clicks) | Holiday Light Safari at the Alexandria Zoo | Celebration in the Oaks (1,089 at 8.0), Louisiana Lights (730), Zoo Lights (509), Timber Ridge (146, 18 clicks at 5.2), the Cane River Kids Christmas Village (93, 30 clicks at 3.7), the Ruston cookie crawl (171, 18 clicks at 4.8), every guide's lead |
| New Orleans, Shreveport, Baton Rouge (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly Christmas trains, which belong to the Louisiana train guide (10,614 impressions, 302 clicks) and the
New Orleans Polar Express ride page (7,549). The state weekend page pools all five guides (`pool`, `poolTop: 50`) and leaves the
New Orleans and Shreveport events to their own weekend pages, which rank (640 impressions, 24 clicks at 7.7; 223, 10 clicks at
7.1): `wkLeave`. The wk-cities `state` setting is the old state page `/christmas-events/louisiana` (Missouri lesson).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/la/la-all.sql` |
| Publish (coordinator) | after the SQL: the two region guides and the state guide created published (California lesson), with a live Louisiana guide post (Baton Rouge) as the template, post titles exactly as the H1s in `gate.json` (the state guide's starts "Christmas Events in Louisiana for Kids, Families and Couples (2026)", Missouri lesson); the New Orleans and Shreveport blocks saved from `pages/new-orleans-city-guide-gated.html` (post `6b1214f290638b5b53a7c49f`, 42 cards before) and `pages/shreveport-city-guide-gated.html` (post `6b145f94680d760112f70f16`, 28 cards before) after a backup and a check that each stored block still equals the Dec 10 copy; the two new event pages from `pages/<slug>.html` with `pages/<slug>.meta.json` |
| Live check, phone check | after publishing |
| Follow-up | republish the Twinkle on the Tchefuncte event page with its new date (December 19) |

## Files

`tools/regions/la/`: `split.json`, `rows.json` and `rows_reuse.json` (D1 rows), `fetch_pages.py`, `events_import.json`,
`events_left.json`, `events_extra.json`, `events_reuse.json`, `subs.json`, `host_fetch.py`, `host_checks.json`, `recheck.json`,
`ev_new.py`, `ev_la_all.py`, `reg_la_base.py`, `reg_ns.py`, `reg_laf.py`, `reg_la.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`,
`la-all.sql`, `events/`, `pages/`. Worker: `wk-cities/northshore-la.js`, `acadiana-la.js`, `louisiana-la.js`, area additions in
`new-orleans-la.js` and `shreveport-la.js`, the `guardMerge("la", ...)` block in `index.js`, tests `laredirects`, `wk-city-*-la`
(`lib/lafixture.mjs`).
