# Ohio: guides, towns and status

Ohio, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026): the split below was decided from data (D1
town pages and the event pages' own dates, Search Console for the last 28 days), not sent for approval. One PR, one SQL file
(`tools/regions/oh/oh-all.sql`).

## The split (Dec 10 2026)

69 live town pages and 195 town events (live, no `ended_at`); 74 were already over by their own dates and 19 were already
cards on the four city guides, so 98 were imported. One Akron guide event page had no card (Holiday Lantern Tours at Hale Farm)
and is a card now. After the host recheck 5 were dropped (below). Columbus, Cincinnati, Cleveland and Akron were already city
guides, each well under 1 MB before this pass.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Cleveland (city guide) | `/ohio-events/cleveland/best-christmas-activities` | Lakewood, Parma, Strongsville, North Royalton, Brook Park, Middleburg Heights, Olmsted Falls, Westlake, North Olmsted, Rocky River, Garfield Heights, Cleveland Heights, Shaker Heights, South Euclid, Euclid, Mayfield Heights, Avon, Avon Lake, Lorain, Elyria, Willoughby, Mentor, Painesville, Kirtland, Chagrin Falls | +26 (27 to 53, 0.92 MB) | Cuyahoga County suburbs, Lorain County and Lake County, all within about 30 to 40 minutes; Willoughby (1,030 impressions) and Lake County's Kirtland light shows |
| Akron (city guide) | `/ohio-events/akron/best-christmas-activities` | Cuyahoga Falls, Stow, Hudson, Kent, Green, Canton, Medina, Brunswick | +8 (44 to 52, 0.97 MB) | Summit County towns plus Canton and Medina, which the Akron guide already sorted as its own areas (it carried Castle Noel and the Canton events) |
| Columbus (city guide) | `/ohio-events/columbus/best-christmas-activities` | New Albany, Dublin, Upper Arlington, Hilliard, Powell, Reynoldsburg, Gahanna, Grove City, Pickerington, Delaware | +6 (44 to 50, 0.92 MB) | the guide already carried most of their events (Dublin Christkindlmarkt, Powell's Wildlights, the Grove City and Delaware parades) |
| Cincinnati (city guide) | `/ohio-events/cincinnati/best-christmas-activities` | Hamilton, Fairfield, Middletown, Lebanon, Oxford | +12 (31 to 43, 0.83 MB) | Butler and Warren county towns, 30 to 40 minutes north; Light Up Middletown (2,922 impressions) and Hamilton (809) |
| Ohio (state guide) | `/ohio-events/best-christmas-activities` | Toledo, Findlay, Dayton, Centerville, Kettering, Fairborn, Vandalia, Beavercreek, Sidney, Piqua, Marietta, Youngstown, Boardman, Mansfield, New Philadelphia, Lancaster, Granville, Burton, Rock Creek, Bellevue, Milan | 42 own + 5 reused | Toledo (1,349 impressions) and Dayton (618, plus 565 on its weekend page) are the most searched towns no city guide reaches |

**No region guides.** Dayton and the Miami Valley (18 upcoming events after the recheck, but 6 of them end on December 10 or 11,
so 12 for the weekend, most of them library hours) and Toledo and Findlay (12 after the recheck: the Toledo Ballet's Nutcracker is
sold out) were planned as regions; both are under the 15-event floor (the Tennessee lesson: size after the recheck), so they are
on the state guide. Worth regions next season, or in a pass 2 that adds their big missing events (Dayton's downtown Grande
Illumination and Carillon Park are not on the site).

The state guide's reused cards (the biggest light shows of the city guides, the same event pages, rechecked on their hosts the
same day): the Cincinnati Zoo's PNC Festival of Lights, the Columbus Zoo's Wildlights (Powell), the Cleveland Zoo's Wild Winter
Lights, the Akron Zoo's Wild Lights and Castle Noel (Medina). WinterFest at Kings Island was left off: its event page carries only
its first date.

The Cleveland and Cincinnati weekend settings got areas for the suburbs (`wk-cities/cleveland-oh.js`: The West and South Suburbs,
Lorain County, Lake County and Chagrin Falls, more east side ZIP codes; `cincinnati-oh.js`: Hamilton, Middletown and Lebanon), so
those cards are not filed under "Beyond".

## Events and checks

- `tools/regions/ev_import_state.py` built the cards from the event pages (post bodies from `?format=json` on the Squarespace site
  domain, one every 6.5 seconds). `events_extra.json` (`ev_extra.py`): the Kingwood Children's Gingerbread House Workshop (its
  event page has no about text; written from Kingwood's own page, read Dec 10) and the five reused lead events.
- Left out on purpose: Santa Nights at Lakeview Park in Lorain (the event page says Saturdays 5 to 7 pm; Lorain County Metro Parks
  lists Santa Nights on Thursdays at its visitor center), and two Cuyahoga County library Polar Express story times with no about
  text.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 104 host pages fetched one every 3 seconds. Dropped 5: Cookies
  with Mrs. Claus (Parma) and Winter Wonderland (South Euclid) full with waitlists, the Dayton Woman's Club Doll Tea sold out, the
  Toledo Ballet Nutcracker sold out, New Albany's Brunch with Santa (host page gone). Carried 26 (403s, Castle Noel, library calendars and
  booking pages drawn by script, and Woodland Lights, whose host link is the township's Santa sign-up page). No longer free 6 (the
  hosts list no price), plus one event page stored as free that lists no price (a Dayton family storytime): `oh-all.sql` sets the 7
  D1 free flags to NULL. Every other non-free card was compared with `editions.is_free` (the Michigan lesson); none other was 1.
- Read in context and kept: Kirtland's "postponed" is another program; the Toledo Zoo's "sold out" is its FAQ about full time
  slots; the Akron Zoo's sold-out item is its private Santa Express Tour.
- No new event pages this pass. Next free event number unchanged (RTT-0099036 in region-guide-playbook.md; other states may
  have used numbers since).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Head term | Leads with | Left to their own pages (guideSkip) |
|---|---|---|---|
| State guide | christmas events ohio (`/christmas-events/ohio`: 321 impressions, 13 clicks) | Lights Before Christmas at the Toledo Zoo (its page: 1,320 impressions, 11 clicks at 8.2) | the city guides' zoo light shows (PNC Festival of Lights 3,180 at 8.4), Castle Noel, every parade (Marietta, Youngstown, Perrysburg are over) |
| State weekend page | christmas events this weekend ohio | Christmas at Kingwood (Mansfield) | Columbus (911 impressions, 45 clicks), Cincinnati (772, 37) and Akron (505, 30) weekend pages rank, so their events stay off it (`wkLeave`); Cleveland's (388 at 10.9) is pooled |
| Cleveland, Akron, Columbus, Cincinnati | unchanged | unchanged | |

Statewide searches are mostly Christmas trains ("north pole express lebanon ohio", "polar express dennison ohio"), which belong to
the Ohio train guide and the ride pages. Woodland Lights' page (980 impressions, 3 clicks at 8.2) is a card and a pick, not the lead.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10 (gate 10 of 11; the phone check runs on the live pages) |
| PR | #1026 |
| SQL | waiting for Matt: `tools/regions/oh/oh-all.sql` (merge first, then the state guide rows, then the free flags) |
| Publish | after the SQL: create the state guide post (published, from the Tennessee state guide as template), save the Cleveland, Akron, Columbus and Cincinnati blocks (`pages/*-city-guide-gated.html`) after a backup and a stored-equals-file check against `/tmp/oh-guides/<city>.json` (downloaded Dec 10) |
| Live and phone checks | after publishing |

## Files

`tools/regions/oh/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json`, `ev_extra.py`,
`recheck.json`, `recheck_raw.json`, `ev_oh_all.py`, `reg_oh_base.py`, `reg_oh.py`, `flagship_cards.py`, `gate.json`, `oh-all.sql`, `pages/`.
