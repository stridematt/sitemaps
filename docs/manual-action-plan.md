# Manual action plan: scaled content abuse (Dec 11 2026)

Google placed a manual action on www.rallytakesthetrain.com: **Major spam problems (scaled content abuse)** on
`/christmas-events/`. Matt sent the second reconsideration request on Dec 10 2026. This file is the plan for the rest
of the site, so nothing we do while the request is pending contradicts what the request promised.

Every hold in this plan is **Google only**: the `googlebot: noindex, follow` meta and header, the page dropped from the
sitemaps Google reads, and listed in `/sitemap-bing-events.xml`. Bing, OAI-SearchBot and every visitor get the same page
as before. robots.txt is never used, so Google can crawl the page and see the noindex. (Google does not treat this as
cloaking, because every crawler and visitor gets the same content.)

## What the reconsideration request promised

- No templated pages for towns or places, "in this folder or anywhere else on the site".
- A guide goes live only with enough confirmed events, and "only after we have reviewed it".
- Event pages stay out of Google's index.
- A page that no longer meets the standard comes out of the index or is removed.

## Where the site did not match those promises on Dec 11

| Gap | Evidence | Risk |
|---|---|---|
| The Christmas Eve directory: 20,886 churches in 1,840 cities, about 17,000 church URLs and 2,900 services URLs in the sitemaps, all from one template | `Services counts` commits; sitemap folders such as `/kirchen-in-deutschland/` (5,253), `/eglises-france/` (3,818), `/kyrkor-sverige/` (2,304), `/churches-uk/` (1,573); only `/churches/` was held (Dec 4) | The same pattern as the town pages, at about four times the size. A reviewer who opens the sitemap sees the "anywhere else on the site" promise broken. The action could spread past `/christmas-events/`. |
| State guides released with no review | `docs/state-autopilot.md`: "What releases a guide for indexing: The automatic gate passing. No review." About 20 states shipped that way on Dec 10 | Contradicts "only after we have reviewed it". |
| One weekend page per guide (about 250) | `/<state>-events/[<area>/]best-christmas-activities/this-weekend` | Each is a slice of its guide, close to Google's doorway example of "substantially similar pages". |
| Publish dates bumped daily | The daily recount sets today's date even with no change and makes "1 minor change" to justify it | A new date with no real change reads as manipulating Search. |
| Other large template sets | `/museums/` (708), `/christmas-train-rides/` (386), `/gift-guides/` (151), `/merry-christmas/` (107) | Not reviewed against the request's standard yet. |

## The plan

### Done in this PR (`seo/google-hold-eve-weekend`)

1. **The whole Christmas Eve directory is held out of Google.** `EVE_FOLDERS` in `worker/src/index.js` lists the 23
   church folders and 26 services folders (hubs, `-near-me`, the add form, and Squarespace's `-1` duplicates). This
   includes the 23 NYC churches released on Dec 7 (`EVE_RELEASE_ON = false`). Search Console showed the services pages
   bringing about 6,600 Google clicks in 30 days, so this is a deliberate trade for the reconsideration. To release a
   folder later, take it out of `EVE_FOLDERS`.
2. **Every guide weekend page is held out of Google** (`GUIDE_WEEKEND_PATH`, `weekendNoGoogle`). The guides themselves
   stay indexed.
3. Both sets leave the sitemaps Google reads (`dropEveFromSitemap`) and are listed in `/sitemap-bing-events.xml`.
4. Tests: `worker/test/evehold.test.mjs`.

### Next, before Google answers

5. **Stop fake freshness. Done Dec 11 2026.** The "Rally daily Christmas events recount" scheduled task (the one that
   set every city page's publish date to today and made "1 minor change" when nothing changed) is turned off, and Matt
   agreed the rule is dropped. It only edited `/christmas-events/` pages, which now redirect or are held out of Google, so
   it stays off. Checked in the Worker: `mdSitemap` gives today's `lastmod` only to `MD_PAGES`, which are all
   `/christmas-events/` pages and already out of Google's sitemap; `freshen` sets `dateModified` from `live.mod` (the
   date a page's counts really changed), not today. Rule from here: a publish date or `dateModified` moves only when
   the page's content changes.
6. **Make the review promise true.** Matt or Kelsey reads every state guide released by the autopilot and signs it off
   in the state's `docs/<state>-regions.md`. Any guide not signed off by the time Google reviews gets the Google only
   hold until it is. Then replace "No review" in `docs/state-autopilot.md` with a review step.
7. **hreflang sitemap. Done Dec 11 2026 (#1155).** The file submitted in Search Console (`hreflang-sitemap.xml`) still
   listed 2,128 held pages and `tools/auto_pair.py` rewrote it unfiltered every 3 hours. `tools/google_held.py` mirrors the
   Worker's held list; `tools/build_hreflang.py` `write_both` writes Google's file without held pages (6 pages now) and
   `hreflang-sitemap-all.xml` (every cluster) for Bing. Matt submitted the `-all` file in Bing Webmaster Tools and removed
   the old one there. Anything newly held must be added to `tools/google_held.py` as well as the Worker.
8. **Check `/sitemap-bing-events.xml` after deploy.** Events plus the Christmas Eve directory come to about 38,000 URLs.
   The list is cut at `MAX_SITEMAP_URLS`; if anything is cut, split the Bing list into two files.
9. **Affiliate links.** The Audible and Prime cards on the guides carry `rel="sponsored"`.

### Later on Dec 11 2026

- Redirected (301): the Christmas history section to `/christmas-events-for-kids` (#1151), the 23 breed posts to
  `/dogs-on-trains` (#1154). Held out of Google: the Europe and UK train pages; both hubs stay indexed (#1152).
- Deleted in Squarespace: 4 template placeholder posts in `/merry-christmas/` and the 16 empty `/<state>-events-1`
  collections (in the Squarespace trash for 30 days).
- Footer: Christmas History, Christmas Eve Services, Santa Trains in the UK and Christmas Trains in Europe removed
  (Worker, #1151 and #1153); `/christmas-train-rides` links Christmas Trains in Europe instead of Christmas Events.
- Final check: robots.txt blocks no held page; Google's sitemaps (1,998 URLs) and its hreflang file list no held page;
  a 137-page sample of Google's sitemaps is live and indexable; one page per held set serves `googlebot: noindex`.

### Site scan (Dec 11 2026, PR #1147)

A live scan of every sitemap Google reads (3,481 URLs, about 150 pages sampled across 74 sections) found, and #1147 holds
out of Google only (Bing keeps them):

- 676 `/christmas-events/` URLs still listed in `/sitemap0.xml` (redirecting US towns and held rest-of-world pages).
  Google's files now list nothing in that folder.
- About 567 Squarespace tag and category archives (`isThinArchive`, `held:thin`).
- 16 empty `/<state>-events-1` collection copies.
- 3 Squarespace template placeholder posts in `/merry-christmas/` (`blog-post-title-*`). Delete them in Squarespace.
- The 107 Merry Christmas language pages and their A to Z index `/merry-christmas` (Matt: "keep only the hub indexed").
  `/merry-christmas-in-different-languages` stays indexed.

Healthy, left indexed: blog, museums, train rides, gift guides, lessons, trips, international train pages, state guides
(85 to 99% unique, 1,000 to 4,500 words). Matt reviewed the autopilot state guides (step 6 done).

### While the request is pending

10. **No third reconsideration request** until Google answers the second.
11. **No new template sets** of any kind, and no new folders that look like a rename of held content (Google calls
    that policy circumvention).
12. **Audit the remaining sets** (`/museums/`, `/christmas-train-rides/`, `/gift-guides/`, `/merry-christmas/`, `/blog/`)
    against the request's own test: can a parent make a plan from this page? Anything that fails gets the Google only
    hold.

### January

13. Decide the Christmas Eve directory's future: delete the church pages, or fold them into a small number of city
    guides with real content. Do not rebuild 20,000 church pages for 2027.
14. Retire past event content the way the request promised: fold small areas into larger guides, remove pages that
    no longer help.

### If Google rejects the request

15. The next request can say that the Christmas Eve directory and the weekend pages are out of Google, every guide has
    a person's sign-off, and publish dates move only with real changes. Each closes one gap in the table above.

## How to check the hold live

```
curl -sI -A "Mozilla/5.0 (compatible; Googlebot/2.1)" https://www.rallytakesthetrain.com/kirchen-in-deutschland/<any-page> | grep -i -E "x-robots-tag|x-rtt-google"
curl -sI -A "Mozilla/5.0 (compatible; bingbot/2.0)" https://www.rallytakesthetrain.com/kirchen-in-deutschland/<any-page> | grep -i x-robots-tag
curl -s https://www.rallytakesthetrain.com/sitemap0.xml | grep -c -E "kirchen-in-deutschland|christmas-eve-services|this-weekend"
```

The first prints `googlebot: noindex, follow` and `held:eve`; the second prints the same Google only header (Bing
ignores a googlebot directive); the third prints 0.
