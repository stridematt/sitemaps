# Christmas Eve services: decision log

What Matt asked for, in his words where it matters, what was decided and why, and where it landed. Read it to pick up
the work as if you had been in the conversation. Newest last. Add a short entry for each request you finish.

## December 7, 2026 (one long session)

1. **"audit all nyc pages for uniqueness. uniqueness needs to be 80%+ set that as a rule in the builder."**
   Measure chosen: 5-word phrases of the whole visible page that appear on no other church page on the site (strict;
   content-only scores were within 2 to 6 points, so the stricter one was kept). Enforced in
   `build_sql.py --check` and `worker/test/uniqueness.test.mjs`. Template text was cut or personalised, teasers built
   from each church's data. PR #658.

2. **"use supermetrics to seo optimize the title descriptions and headings of church and city pages. make sure there
   are no squarespace h1 or footers to next blog. give them all a completely new design upgrade. i want to start
   indexing these but needs to be perfect. work until everything is mobile optimized, ada compliant, schema is perfect
   for all pages connected to nyc."**
   Matt chose: church pages "polish current design", city pages "new Worker-built design", indexing "hold for my
   review". Search Console (Supermetrics `GW`) queries drove the titles: "christmas eve mass", "christmas eve services
   2026", "mass times", "midnight mass", "candlelight service", church name + "christmas eve services". The guides
   became database-built; one H1 in the banner; no post byline, next-post footer or Article schema; axe clean at 390;
   schema with images, performer, phone. Wrong listings fixed (Calvary pointed at a Grand Rapids church). PR #669.

3. **"merged"** (Matt merged #669 and #670 together; #670 released the NYC pages to Google). Main broke on uniqueness
   (Brick 79.7%); fixed with one more fact from Brick's own history page. PR #672.

4. **"is this really what the design should be? it shouldnt have that squarespace h1"** (screenshot: plain Squarespace
   title and an "Add to my plan" button over the guide). Cause: Cloudflare Rocket Loader rewrites the banner script's
   `type`, so the Worker dropped the night-sky banner. Fixed in `applyChurchPage`; plan buttons moved onto each church
   card. PR #674.

5. **"this design is not great. make it mobile optimized and actually look at all pages in browser and make
   upgrades"** (screenshot: livestream schedule with church names wrapping a few letters per line). Looked at all 31
   pages at 390 and 1280. Guide services grouped under one time heading; short "Watch" buttons; church pages 900px wide
   on desktop; service cards reworked for phones. PR #679.

6. **"do you feel good about nyc?"** Honest answer: pages solid; times will go stale; three pages near the 80% line;
   indexing unverified; NYC coverage thin (no St. Patrick's); guide long on phones.

7. **"yes and do this"** (add the major parishes, the Bronx, Queens and the state page; a "next few hours" view; the
   Dec 15 and 21 rechecks). Ten churches added from their own sites; Bronx guide-only city; NYC guide takes in other
   boroughs' confirmed churches; midnight Mass shown as "Midnight" at the end of Christmas Eve; "Christmas Eve at a
   glance" that becomes "Starting soon" on the day; New York state page built from the database; two scheduled tasks.
   Queens has no Squarespace post yet, so its churches are on the NYC guide. PR #685.

8. **"unblock all the christmas eve service church pages for nyc that are 100% complete."** 22 of 23 were already
   indexable; Calvary-St. George's was still on `RTT_NOINDEX` from Dec 3. Removed. Two pages stay held (no times) and
   one duplicate redirects. PR #689. Then **"give me all the urls"** and **"give it to me in bare format to submit to
   rapid-indexer"**: one URL per line (the list is in the handoff, section 6).

9. **"add breadcrumbs to these pages so that the hierarchy follows back and forward."** The visible breadcrumb now equals
   the BreadcrumbList on every page; Brooklyn and the Bronx sit under New York City; the NYC guide links down to the
   borough guides. PR #691.

10. **"update documentation in github so that any claude agent could continue this perfectly. make it so multiple
    agents could work at once with complete code files they could reference from the repository."** This log,
    `AGENTS.md`, `CLAUDE.md`, `docs/agents/christmas-eve-handoff.md`, `docs/agents/parallel-work.md`,
    `docs/agents/claims/`, and the audit tools moved from `/tmp` into `tools/ce/audit/` with a README.

## December 21, 2026

11. **"optimize the pages to look like new-york-ny" and "the church pages to be like that"**, after asking where the church
    traffic comes from. Analytics, Dec 17 to 20, all `christmas-eve-services` pages: 3,215 views; Bing, Yahoo, DuckDuckGo and
    Ecosia together 61%, direct 32%, Google 5% (held). Every US city guide, tradition page and church page now gets the New
    York design, read from its own body (`eve-from-page.js`). The hub got tradition and popular city links under the
    search box. The Google hold was left as is.

## How Matt works (so you can match it)

- He writes short messages, often with a screenshot of the live page. Treat a screenshot as "look at every page like
  this one", not only the one shown.
- He merges himself and says "merged". Then he runs the load command you gave him. Check the live page afterwards.
- He wants the result, not the process: a PR link, what changed, the load command, the URL with 5 keywords.
- He asks "do you feel good about it?" to get an honest list of weaknesses. Give one, ranked.
- He prefers being asked only when a choice is really his (design direction, indexing). Otherwise decide, and say what
  you decided.
