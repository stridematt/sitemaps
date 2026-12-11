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

## Pass 2: Anchorage, Eagle River and Girdwood (Dec 10 2026)

Matt, Dec 10 4:42 pm PT: "make sure we didn't get lazy here". Pass 1 kept one state guide because the state's events are one
Anchorage and Mat-Su orbit; the data says the Municipality of Anchorage is a guide on its own. One PR, one SQL file
(`tools/regions/ak/ak-pass2.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards (Dec 11) | Why |
|---|---|---|---|---|
| Anchorage, Eagle River and Girdwood | `/alaska-events/anchorage/best-christmas-activities` | anchorage, eagle-river, girdwood | 26 (15 free) | well over the 15-event floor after the recheck, and the state's most searched town page (Anchorage 1,049 impressions, 37 clicks at 7.8 in 28 days) |
| Alaska (state guide, rebuilt) | `/alaska-events/best-christmas-activities` | fairbanks, juneau, kenai, kodiak, palmer, seward, wasilla and `/christmas-events/alaska` | 30: its own 26 (the Mat-Su Valley 15, Fairbanks and North Pole 4, the Kenai Peninsula 2, Kodiak 2, Juneau 2, Seward 1) plus 4 reused Anchorage leads | keeps its landmark (Bright Up the Night in Palmer) and weekend lead (the Fairbanks Winter Solstice Festival); region finder lists the Anchorage guide; its weekend page pools it (`pool`, `poolTop: 50`) |

- Why not a separate Mat-Su guide: 15 cards on December 11 and fewer by the weekend (paint classes and one-day Santa visits), with modest
  search demand (Wasilla 276 impressions); without it the state guide would be a scatter of distant towns.
- Key `anchorage-area` (place `US-AK/anchorage-area`, placeholder base `/christmas-events/anchorage-area-ak`).
- Redirects: the three towns move in the Alaska `guardMerge` block; `RTT_GUARD_FALLBACK` keeps them on the state guide until the
  Anchorage guide answers 200 (`akredirects.test.mjs`).
- Head terms: the Anchorage guide takes "christmas events anchorage" and leads with Brighter Winter Nights; its weekend page leads with the
  Nordic Noel Market at Alyeska. The state guide skips both and every Alyeska event (`guideSkip`). The Nutcracker, the Solstice Tree Tour,
  the Dimond Center Santa and Zoo Lights keep their own pages.
- No new event pages. Cards and host checks are pass 1's (Dec 10 recheck). Gate 10 of 11 (phone check on the live pages).
