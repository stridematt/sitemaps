# North Alabama this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/north-alabama-al.js`. Test: `worker/test/wk-city-north-alabama-al.test.mjs`.
Region plan: [../alabama-regions.md](../alabama-regions.md). Built by [../state-build-guide.md](../state-build-guide.md),
the first Alabama region guide.

**1. A region, not a city.** The guide `/alabama-events/north-alabama/best-christmas-activities` never had an old
`/christmas-events/` page. Its base `/christmas-events/north-alabama-al` is a placeholder: `tools/regions/al/nal-region.sql`
adds a `gone` row there and a `live` `main` row at the guide, both on place `US-AL/north-alabama`, so `MOVES` joins them.
It takes in Huntsville, Madison, Decatur, Athens, Albertville and Gadsden (their town pages 301 to it in the merge).

**2. Events.** 13 upcoming events, checked on the hosts' pages Dec 9 (notes `tools/regions/al/nal-notes.md`, cards
`tools/regions/al/ev_nal.py`). One new event page: Santa and the Holiday Light Shows at Bridge Street Town Centre (the
centre's Santa schedule and tree shows; the stored Letters to Santa page could not be confirmed). The two Gadsden pages
(Christmas at the Falls, Christmas on the Coosa) are live on the site but were `gone` in D1; the region SQL marks them
live again. Left off: 12 Nights of Santa (no 2026 dates on EarlyWorks' pages), Athens Tinsel Trail and North Pole Stroll,
Moulton and Arab (no host page with 2026 details), a library storytime whose topic changed, and past events.

**3. Free flags.** 1 of 13 is free (Sippin' Cider, which Athens Main Street calls free). Library programs say "No fee
listed by the library".

**4. Areas** by ZIP: Huntsville and Madison; Decatur and Athens; Gadsden and Albertville. Center 34.45, -86.45, `r` 0.75
reaches Athens and Gadsden. Christmas Live hub `huntsville-al`. Central time: the guide's times carry -06:00.

**5. Search Console (GW, 28 days to Dec 9):** trains lead Alabama; then Galaxy of Lights (~220 impressions), Tinsel Trail
(~120), Skating in the Park and The Nutcracker. Huntsville's and Decatur's parades are past, so no `GUIDE_PARADE`;
`guideWord` "Lights". Galaxy of Lights, Tinsel Trail, the rink and The Nutcracker rank on their own event pages (positions
8 to 10), so `guideSkip` keeps them out of the guide's description, which leads with Christmas at the Falls (`landmark`
"Noccalula Falls Christmas Lights"); the weekend page leads with Bridge Street Santa (`wkLandmark`).

**6. Status.** Published Dec 9 2026 (PR #899). Matt reviewed it and released the guide and its weekend page for indexing the same day; the new Bridge Street event page stays held in `RTT_NOINDEX`.

**7. Search Console, second pass (Dec 9 2026, Matt: maximize clicks this weekend).** "north alabama" is not searched;
Huntsville is (90 days: Huntsville trains ~350, parade ~230, "galaxy of lights huntsville al" ~95). `seo` is "Huntsville",
`inName` "Huntsville and North Alabama" (the weekend H1 names both; the title says "N Huntsville Christmas Events Today &
This Weekend"). Galaxy of Lights' own page sits at position 9.6 with no clicks, so it is out of `guideSkip` and is the
guide's `landmark` ("Galaxy of Lights Huntsville"); the guide title is "Huntsville Christmas Lights and Events 2026".
