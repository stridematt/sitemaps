# Mobile and the Gulf Coast this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/gulf-coast-al.js`. Test: `worker/test/wk-city-gulf-coast-al.test.mjs`.
Region plan: [../alabama-regions.md](../alabama-regions.md). Built by [../state-build-guide.md](../state-build-guide.md),
the second Alabama region guide (North Alabama is the worked example).

**1. A region, not a city.** The guide `/alabama-events/mobile-gulf-coast/best-christmas-activities` never had an old
`/christmas-events/` page. Its base `/christmas-events/gulf-coast-al` is a placeholder: `tools/regions/al/gc-region.sql`
adds a `gone` row there and a `live` `main` row at the guide, both on place `US-AL/gulf-coast`, so `MOVES` joins them.
It takes in Mobile, Daphne, Saraland and Foley (their town pages 301 to it in the merge), with Theodore, Grand Bay, Semmes
and Citronelle events listed too.

**2. Events.** 20 upcoming events, checked on the hosts' pages Dec 9 (notes `tools/regions/al/gc-notes.md`, cards
`tools/regions/al/ev_gc.py`). Two new event pages (RTT-0099032 and RTT-0099033): the Coastal Christmas Walk at Coastal
Church in Daphne (Nights in Lights' walk-through) and Christmas at OWA in Foley (Elf Academy, Crafts with Santa, Breakfast
with Santa). Left off: the sold-out Grand Hotel gingerbread class, the Eastern Shore toy giveaway (pre-registered
children), Daphne's movie night (no Christmas theme listed), two library programs no longer on the calendar, and past
events. Not on the site and not added: Grinchmas and Noon Year at the Exploreum, the Saraland Christmas Parade (Dec 12).

**3. Free flags.** 3 of 20 are free where the host says so: Christmas at Colonial Fort Condé, Christmas on the Farm
(free Eventbrite tickets) and Skating with Santa (City of Daphne). Library programs say "No fee listed by the library".

**4. Areas** by ZIP: Mobile, Theodore and Grand Bay; The Eastern Shore and Foley (Baldwin County 365xx); Saraland, Semmes
and Citronelle (north Mobile County). Center 30.65, -88.0, `r` 0.7 reaches Citronelle and Foley. Christmas Live hub
`mobile-al`. Central time: the guide's times carry -06:00.

**5. Search Console (GW, 28 days to Dec 9):** Christmas Nights in Lights (~180 impressions; event page at position 9.5),
"polar express mobile al" (111; the library's past Polar Express Experience page holds position 2), the Semmes parade
(104; its event page holds position 4), Daphne's and Saraland's parades and tree lightings (~260, past). One parade to
come and it ranks on its own page, so no `GUIDE_PARADE`; `guideWord` "Lights". `seo` is "Mobile" (how the area is searched;
the full name left no room for the count in the weekend title). The guide's description leads with Bellingrath (`landmark`
"Bellingrath Christmas Lights"), `guideSkip` keeps out the Semmes parade and the Polar Express; the weekend page leads with
the Dauphin Way drive-through (`wkLandmark` "Dauphin Way Nights in Lights").

Live title and description from the harness (Dec 9): guide "Mobile Christmas Lights and Events 2026: 20 Activities" /
"All 20 Christmas events ... Bellingrath Christmas Lights and The Nutcracker by Mobile Ballet"; weekend "8 Mobile Christmas
Events Today & This Weekend (Dec 12, 13)" / "... like Dauphin Way Nights in Lights".

**6. Status.** Published Dec 9 2026 (PR #916). Matt approved it and released the guide and its weekend page for indexing the same day; the two new event pages stay in `RTT_NOINDEX` for good (event pages are never indexed).

**7. Search Console, second pass (Dec 9 2026).** The area searches Christmas Nights in Lights by name (~100 impressions at
position 10, its event page 0.7% click rate) and Bellingrath almost never, so the guide's `landmark` is now "Christmas
Nights in Lights Mobile" and the weekend page's `wkLandmark` "Bellingrath Christmas Lights".
