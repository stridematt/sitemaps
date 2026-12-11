# Hawaii: one state guide (state autopilot, Dec 10 2026)

Built under [state-autopilot.md](state-autopilot.md) in one pass, one PR, one SQL file (`tools/regions/hi/hi-all.sql`).

## Split

| Guide | Address | Town pages it takes in | Why |
|---|---|---|---|
| Hawaii (state guide) | `/hawaii-events/best-christmas-activities` | aiea, ewa-beach, haleiwa, hawaii-kai, hilo, honolulu, kailua, kaneohe, kapolei, kauai, mililani, ocean-view, pearl-city, waianae, waipahu, and `/christmas-events/hawaii` | Hawaii had no city or region guides. 53 live event pages, 35 still to come after the recheck (31 on Oahu, 19 of them in Honolulu). An Oahu or Honolulu guide would have left the state guide with four events (Kailua-Kona and Kauai), so one guide takes the whole state. The Honolulu town page (1,457 impressions, 83 clicks in 28 days) is the head term this guide inherits. |

`ocean-view-hi` is a live town page with no place and no events; it is in the merge so it does not stay live alone.

## Events

- 53 live, not-ended event pages (D1, Dec 10); 18 already over by their own dates (checked against `page_detail.end_date`), 35 cards.
- Recheck (Dec 10): every host page fetched (`recheck_raw.json`), then a browser pass on the library pages, the parades, Honolulu City Lights and the Mo&rsquo;olelo Christmas Spectacular. Nothing dropped; 6 carried (pages that draw their dates later or answer 403); 5 no longer free (the Aiea, Haleiwa, Hawaii Kai, Kailua-Kona and Waimea parades: their hosts print no spectator fee; the free flag goes to NULL in the SQL for the three stored as free).
- No new event pages: the flagship events missing from the site (the Kauai Festival of Lights, anything on Maui) had no 2026 host page we could read.

## Head terms (Search Console, GW, 28 days to Dec 10)

| Page | Head term | Notes |
|---|---|---|
| `/hawaii-events/best-christmas-activities` | christmas events hawaii (and the Honolulu town page's queries) | landmark Honolulu City Lights (its opening page ranks at 9.1) |
| `/hawaii-events/best-christmas-activities/this-weekend` | christmas events this weekend hawaii | leads with Santa on the Battleship Missouri |
| `/blog/christmas-train-ride-hawaii` | christmas train oahu, hawaiian railway society | stays with the train guide (1,429 impressions, 157 clicks) |
| `/christmas-events/twas-the-light-before-christmas-on-ice-honolulu-hi` | its own name | 718 impressions, 10 clicks at 7.7: guideSkip |
| `/christmas-events/photos-with-santa-at-windward-mall-kaneohe-hi` | windward mall santa | 253 impressions, 15 clicks at 6.9: guideSkip |

Served (guideSeo harness): "Hawaii Christmas Events 2026: 35 Kids Activities, 11 Free"; description leads with Honolulu City Lights.

## Status

- Dec 10: built, gate 10 of 11 (phone runs on the live pages), PR open. No `/hawaii-events` blog collection existed on Squarespace when this was built: the coordinator creates it before publishing.
