# Alabama state guide this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/alabama-al.js`. Test: `worker/test/wk-city-alabama-al.test.mjs`.
Region plan: [../alabama-regions.md](../alabama-regions.md). Built by [../state-build-guide.md](../state-build-guide.md)
section 12 (the Virginia state flagship is the model).

**1. The state's own guide.** `/alabama-events/best-christmas-activities`, base placeholder `/christmas-events/alabama-al`,
place `US-AL/alabama` (`tools/regions/al/al-region.sql`). It covers Tuscaloosa, Opelika, Auburn, Dothan and Enterprise and
carries the biggest events of North Alabama, Birmingham, Montgomery and Mobile and the Gulf Coast. A region finder
(`regions_nav.apply` with the `NAV` config in `reg_al.py`) sits under the lede and links every guide and weekend page.

**2. Events.** 25 cards (`tools/regions/al/ev_al.py`): 5 checked on their hosts' pages Dec 9 (notes `al-notes.md`), 8 from
the Birmingham and Montgomery guides' live cards (read Dec 9), 12 region picks (6 each from `ev_nal.py` and `ev_gc.py`).
Two new event pages (RTT-0099034, RTT-0099035): the Victorian Front Porch Christmas Tour in Opelika and Holidays on the
Plaza in Tuscaloosa. Auburn and Enterprise have no upcoming event we could confirm (their parades are past; Hey Day
Holiday's site is gone). `ev_al_fix.py` limits `al-state-fixes.sql` to the 3 stored member-town events.

**3. Weekend pool.** `pool` takes in North Alabama, Birmingham, Montgomery and the Gulf Coast, so the weekend page and the
guide's counts cover the whole state. Areas: Birmingham and Tuscaloosa; Montgomery and East Alabama; North Alabama;
Mobile and the Gulf Coast; Dothan and the Wiregrass.

**4. Search Console (GW, 28 days to Dec 9):** trains lead (~2,500 impressions, the train guide's), then past parades
(Auburn ~380, Tuscaloosa ~105), Ballpark Lights (~100, Montgomery guide), Gardens Aglow (~65). No `guideWord`;
`guideSkip` keeps out names that rank on their own pages or another guide; `landmark` "Tuscaloosa Holidays on the Plaza",
`wkLandmark` "Opelika Victorian Front Porch Tour" (December 9 to 13).

**5. Status.** Published Dec 9 2026 (PR #921). Matt approved it and released the guide and its weekend page for indexing the same day; the two new event pages stay in `RTT_NOINDEX` for good.
