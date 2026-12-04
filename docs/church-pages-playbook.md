# Church Christmas Eve pages: SEO playbook

Written December 4, 2026, from Search Console and GA4 data for `/churches/*` (last 30 days, plus weekly since October).
Read it before changing the church renderer (`worker/src/church-page.js`, `church-edge.js`) or adding a city of churches.
How the pages are built and turned on is in [tools/ce/README.md](../tools/ce/README.md). This file is about being found.

Sample sizes are small (most pages have 1 to 8 visits), so treat every number here as a direction, not a result. Re-pull
the same numbers weekly (section 6) and let the playbook change when the data does.

---

## 1. Where we are (measured December 4)

| Measure | Value | Source |
|---|---|---|
| First week with any church-page impressions | ISO week 47 (Nov 16). Nothing in weeks 41 to 46. | Search Console |
| Impressions per week | 125, then 419, then 842 (weeks 47, 48, 49) | Search Console |
| Clicks per week | 15, 46, 37 | Search Console |
| Average position | 6.7, then 6.1, then 5.5 | Search Console |
| Click share by device | Mobile 7 of 7 query-identified clicks. Mobile position 7.4, desktop 12.9. Desktop: 179 impressions, 0 clicks. | Search Console |
| GA4 sessions landing on `/churches/*` (30 days) | 372, of which 316 organic search (85%), 7 AI assistants, 32 direct, 16 referral | GA4 |
| Country | United States 360 of 372 | GA4 |
| Views per session | 1.0 to 1.6 on almost every page. Most visitors read one page and leave. | GA4 |
| Engagement rate, organic | Mobile 64%, desktop 84% | GA4 |

Reading it: Google found the pages in mid November and impressions roughly doubled each week. We already rank on page one
for many church queries (average position about 5), but we convert few impressions into clicks. Our job is clicks and what
happens after the click, not getting indexed.

Search Console hides most query text. 91 of the ~98 clicks in the 30-day query report came back as `(unknown)`, and GA4
counted 316 organic sessions against ~98 Search Console clicks (Bing and other engines account for some of the gap).
So the query list below is a sample of the long tail, not the whole thing.

---

## 2. How people actually search (real queries, last 30 days)

Positions in brackets are Search Console average position. Impressions are small, so read these as patterns.

**A. "{church name} christmas eve service(s)" (the biggest group, and where we are weakest at turning impressions into clicks).**
northview church christmas eve services (45 impressions, position 3.3, 1 click), willow creek christmas service
(33, 10.8), watermark christmas eve (28, 5.1), watermark christmas eve service (21, 7.4), christmas eve at watermark
(24, 6.3), 12stone christmas eve service (11, 5.2), mclean bible church christmas eve service (11, 5.3),
trinity church christmas eve (4, 4.0). We sit at position 5 to 7 and get 0 clicks on most of these. The church's own site
is usually above us and the searcher already trusts it. We win these clicks only by showing something their own page does
not in the snippet: every service time at a glance, "confirmed [date]", kids and candlelight tags, and a directions link.

**B. "near me" and tradition words (we rank very high but each query has 1 to 2 impressions, so Google is still testing us).**
candlelight christmas eve service (position 1), christmas midnight mass near me (1, two different churches),
christmas day church services near me (1), christmas eve mass near me (1), lessons and carols service near me (5),
christmas eve church service near me (5). The words people add are the tradition: midnight mass, candlelight, lessons and
carols, christmas day, moravian love feast, "christmas at the basilica", "christmas eve mission", "traditional hymns".
A page can only match them if its title, description or first screen uses that word and the church really offers it.

**C. "christmas eve service {town}" (a town with several of our churches).**
christmas eve service los altos: St Nicholas (32 impressions, position 9), St Simon (6, 8.8), St William (1, 31). Three of
our pages compete for one query and none sits on page one. Same shape in Winston-Salem (Moravian), Franklin TN, Folsom CA
and Colorado Springs. A town needs one page that ranks for the town query and sends people to the right church.

**D. Church name only ("lifepoint church franklin campus", "hosanna church lakeville", "trinity baptist church carmel").**
We show at positions 8 to 40 for navigational searches. Low value (the searcher wants the church's site) but it proves
the name and campus in our title and H1 is how Google matches us. Campus names matter: "bayside church folsom", "legacy
campus", "shea", "lifepoint franklin campus".

**E. Other things people want from a church page.**
saddleback church christmas lights 2026, sugar land baptist church christmas program, grace chapel events, upcoming events,
family ministry, holiday service times, "december 24", "late night", "like 11 pm", "8 pm?". These are people asking what
else is happening at the church and the exact time. We answer times well. We do not yet answer "what else does this church do
at Christmas".

**F. Noise to ignore.** crossfit gym near me, presbyterian decline, trinity baptist church closure, waterfront church dc
reviews, "yes", "yea", "what day does it start", an address. Do not write for these. A page ranking for "reviews" or
"closure" is a reminder never to add claims we cannot verify.

Also noted: Calvary Church NYC still got sessions although it is noindexed and suppressed. Check it is really out of
sitemaps and internal links.

---

## 3. What the data says to change (in priority order)

1. **Put the city in the title. (Built Dec 4: PR with `titleText`, `descText` in `church-page.js`.)** Before this change the title was `Christmas Eve at {name} (2026): {n} services, {first} to {last}` with
   no city. It now reads as below. Searchers use the name plus "christmas eve service", or the town plus "christmas eve service". Use
   `Christmas Eve at {name}, {city} {ST} (2026): service times` and keep the time range for the description. Truncate the
   church name before dropping the city. Check width on mobile, where almost all clicks come from.
2. **Write the description for the click, not for the index. (Built Dec 4.)** Lead with the actual times ("4:00, 5:30, 7:00 and 11:00 PM"),
   then the tradition words the data supports (candlelight, midnight mass, lessons and carols, Spanish, kids), then
   "confirmed on the church's own page {date}". Only use a tradition word when the service rows are tagged with it. Never
   invent one to chase a query.
3. **Answer first on the first screen, on mobile. (Built Dec 4: the hero answer lists every time; check at 390 px after deploy.)** The time list and the "next service" answer must be visible before any
   story or ad. Every click lands on a phone, and 60 to 70% of mobile sessions engage. Check the top of the page at 390 px.
4. **Add a town hub for every town with 2 or more church pages**, e.g. `/christmas-eve-services/los-altos-ca`, listing each
   church with its times and linking to the church page. Each church page links up to its town hub, and the hub links
   down to each church. This fixes section 2C and gives each church page an internal link. Start with Los Altos,
   Winston-Salem, Franklin TN, Folsom, Colorado Springs, Minneapolis and Atlanta, where we already have impressions.
5. **Add "what else happens at this church this Christmas"** (concerts, programs, light displays, Christmas Day, Advent)
   only when the church's own page says so, with a source. Do this before anything else in `ce_profiles` for churches that
   already get impressions on section 2E queries (Saddleback, Sugar Land Baptist).
6. **Give every visit a next click.** Most sessions are one page. Each page should link to 2 relevant train rides and 2
   relevant events (already done for Trinity from the city profile), to the town hub and to 2 nearby churches. Measure
   views per session after the change (section 6).
7. **Keep the facts honest and fresh.** Our edge over the church's own site is "all times, confirmed, with the date". A
   page with no confirmed times should not be indexable. Times that change after the church updates its page cost trust
   and clicks. Re-verify the top 50 pages by impressions weekly until Dec 20.
8. **Do not chase the noise queries** (section 2F) and do not add FAQ text just to match one conversational query.

---

## 4. Standard for every church page (checklist)

- [ ] Title: `Christmas Eve at {name}, {city} {ST} (2026): service times` and under about 60 characters shown on mobile.
- [ ] One h1 that matches the title wording. Date and denomination come from code, never from the Squarespace header.
- [ ] Description starts with the times list, names only traditions that are in the data, ends with the confirmed date.
- [ ] Above the fold on a phone: next service, all times, directions, calendar. No ad before them.
- [ ] Schema: WebPage, BreadcrumbList (home, Christmas Eve services, city, church), Church, one Event per service
      (MixedEventAttendanceMode and VirtualLocation for streamed services), FAQPage. Every schema fact is visible on the page.
- [ ] Links: up to the town hub and the city list, across to 2 nearby churches, out to 2 relevant events and 2 relevant trains.
- [ ] Indexable only if at least one service has a confirmed time and a source. Otherwise noindex, follow, and no sitemap entry.
- [ ] About 80% unique text. Facts that repeat across churches (the checklist, Church Bingo) are the shared 20%.

---

## 5. Timing

Church-page impressions started in week 47 and doubled each week. Demand climbs toward December 24 and most
service-time searches will come in the last 10 days. Do the title, description and first-screen changes (section 3,
items 1 to 3) by about December 10 so Google has time to recrawl before the peak. Town hubs (item 4) next.

---

## 6. Measurement routine (weekly, then daily from Dec 18)

Pull the same four views each time so results compare. In Supermetrics:

- **Search Console, site `sc-domain:rallytakesthetrain.com`, report `STANDARD`, filter `page =@ /churches/`:**
  1. Weekly clicks, impressions and position (`Yearweekiso`).
  2. `page`, `clicks`, `impressions`, `position`, sorted by impressions: the pages to fix first.
  3. `page`, `query`, `clicks`, `impressions`, `position`: new query patterns for section 2.
  4. `device`, `clicks`, `impressions`, `position`.
- **GA4 property `557888753`, filter `landingPage =@ /churches/`:** `landingPage` with `sessions`, `engagementRate`,
  `averageSessionDuration`, `screenPageViewsPerSession`; and `sessionDefaultChannelGrouping` with `deviceCategory`.
- **Bing Webmaster Tools is connected but has not been queried yet.** Pull it too; GA4 shows more organic sessions than
  Search Console shows clicks.

What to watch:

| Signal | Why | Act when |
|---|---|---|
| Page with 20 or more impressions and 0 clicks | Title or description is not winning the snippet | Rewrite title and description first |
| Position 4 to 10 with impressions | A page one-to-two ranks from a click gain | Add the tradition word it lacks, if true, and a link in from the town hub |
| Two of our pages on one town query | They compete | Town hub, and make each page's title name its church |
| Sessions under 10 seconds and not engaged (e.g. Bayside Adventure, Saint Michael and All Angels Dallas) | Page may be thin, slow or off-intent | Check the page on a phone before judging |
| Views per session close to 1.0 | No next click | Check links and the nearby block |
| New `(unknown)` share rising | Search Console hiding more | Use GA4 landing pages and Bing |

Record each pull's date and headline numbers at the bottom of this file so the next person can see the trend.

### Log

| Date | Impressions (week) | Clicks (week) | Position | Organic sessions (30 d) | Notes |
|---|---|---|---|---|---|
| Dec 4 | 842 (wk 49) | 37 (wk 49) | 5.5 | 316 | First pull, baseline above. |

---

## 7. Mistakes to avoid

- Do not write for the noise queries or add a claim (reviews, closures, "free parking") we cannot verify.
- Do not index a church page with no confirmed time. A wrong time on a Christmas Eve page costs more than a missing page.
- Do not let two pages share a title pattern with no city or campus. Campus and city must be in the title.
- Do not judge a page from 2 to 8 sessions. Group by city or denomination before drawing conclusions.
- Do not merge changes close together without checking the Worker bundle. `worker/deploy/rtt-hreflang.min.js` conflicts every
  time main moves; rebuild it with `npm run bundle` after merging main rather than resolving by hand.
