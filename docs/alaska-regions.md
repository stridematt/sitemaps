# Alaska: one state guide (state autopilot, Dec 10 2026)

Built under [state-autopilot.md](state-autopilot.md) in one pass, one PR, one SQL file (`tools/regions/ak/ak-all.sql`).

## Split

| Guide | Address | Town pages it takes in | Why |
|---|---|---|---|
| Alaska (state guide) | `/alaska-events/best-christmas-activities` | anchorage, eagle-river, fairbanks, girdwood, juneau, kenai, kodiak, palmer, seward, wasilla, and `/christmas-events/alaska` | Alaska had no city or region guides. 65 live event pages, 52 still to come after the recheck (Anchorage 13, Girdwood 11, Wasilla 10, Palmer 5). Anchorage with Eagle River and Girdwood (26) could pass the 15-event floor, but the state's events are one Anchorage and Mat-Su orbit, and an Anchorage guide would leave the state guide a scatter of small towns, so one guide takes the whole state. The Anchorage town page (1,112 impressions, 40 clicks in 28 days) is the head term this guide inherits. |

`colony-christmas-palmer-ak` had no `city_path`; the SQL points it at the guide.

## Events

- 65 live, not-ended event pages (D1, Dec 10); 12 already over by their own dates (checked against `page_detail.end_date`), 1 left off by hand (the Christmas Eve children's pageant at Alyeska, hosted by two chapels: Christmas Eve services have their own directory), 52 cards.
- Recheck (Dec 10): every host page fetched (`recheck_raw.json`), then a browser pass on the Fairbanks Winter Solstice Festival, the Kodiak Harbor Lights Festival, Santa Claus House, Colony Christmas and The Christmas Factory. Nothing dropped; 15 carried (403s, booking widgets, pages with no dates); 2 no longer free (the Colony Christmas parade and the Kodiak Harbor Lights Festival: no free stated; the flag goes to NULL in the SQL).
- No new event pages: Christmas in Ice in North Pole, the one flagship missing from the site, has closed.

## Head terms (Search Console, GW, 28 days to Dec 10)

| Page | Head term | Notes |
|---|---|---|
| `/alaska-events/best-christmas-activities` | christmas events alaska (and the Anchorage town page's queries) | landmark Bright Up the Night (no page of ours ranks for it) |
| `/alaska-events/best-christmas-activities/this-weekend` | christmas events this weekend alaska | leads with the Fairbanks Winter Solstice Festival |
| `/blog/christmas-train-ride-alaska` | alaska railroad christmas train | stays with the train guide (1,642 impressions, 40 clicks) |
| `/christmas-events/the-nutcracker-anchorage-ak` | anchorage nutcracker 2026 | 265 impressions, 5 clicks at 7.0: guideSkip |
| Solstice Tree Tour, Dimond Center Santa, Zoo Lights event pages | their own names | win with clicks at 4.2 to 7.7: guideSkip |

Served (guideSeo harness): "Alaska Christmas Events 2026: 52 Kids Activities, 20 Free"; description leads with Bright Up the Night.

## Status

- Dec 10: built, gate 10 of 11 (phone runs on the live pages), PR open. No `/alaska-events` blog collection existed on Squarespace when this was built: the coordinator creates it before publishing.
