# Christmas train ride pages: research and uniqueness playbook

Written December 2, 2026, after one long working day on the train ride pages (`/christmas-train-rides/<state>/<ride>`).
It records exactly what was researched, what was changed and how it was measured, so every one of the 261 rides can be
brought to the same depth. Read it before writing or changing any ride page.

Related docs: [train-pages.md](train-pages.md) (how the pages are built and served), `tools/trains/stories/README.md`
(story file format).

**Booking, design and SEO on a ride page (Dec 7, 2026):** see [train-ride-conversion-playbook.md](train-ride-conversion-playbook.md),
the Springdale model: seat cards, What to expect, photos, Share and calendar, the FareHarbor overlay, and what is left to do.

---

## 1. Where we are (measured, December 2)

| | Count |
|---|---|
| Rides in `tools/trains/trains.json` | 261 in 50 states |
| Ride pages built by the Worker | 217 (the other 44 rides have their own event page) |
| Weekend pages (`/christmas-train-rides/<state>/this-weekend`) | 50 |
| Rides with a hand-written story | 13 (5 Alabama, 8 Pennsylvania) |
| Rides whose 2026 dates were checked against the railroad (`sched_checked`) | 231 |
| State notes written | 1 (Alabama) |

**Uniqueness today** (`tools/trains/audit`, section 6):

| | Median page | Rides with a story | Rides without |
|---|---|---|---|
| Words on the page (main content) | 943 | 1,342 | 939 |
| Share of 5-word phrases found on no other train page | 40% | 54 to 57% | 40% |
| Words that are about this ride only | 11% | | |

The gap is the work: 204 rides still read as a template filled with data. That is the pattern Google's August 2026 spam
update hit hardest (scaled, programmatic pages from data feeds with AI text underneath). See section 7.

---

## 2. The research standard for one ride (what "done" means)

Each finished ride has a story in `tools/trains/stories/<state>.json`. The 13 stories written so far set the bar:

| Ride | Sections | Quick answers | Sources | Words |
|---|---|---|---|---|
| North Pole Express, Calera AL | 3 | 4 | 2 | 751 |
| Santa Train, Huntsville AL | 4 | 3 | 2 | 558 |
| New Hope Railroad Santa train, PA | 3 | 4 | 4 | 598 |
| West Chester Railroad, PA | 3 | 4 | 4 | 544 |
| Arctic Express, Silverhill AL | 3 | 3 | 2 | 460 |
| Reading & Northern Santa Claus Special (4 stations), PA | 2 | 3 | 2 | 279 to 380 |

**Minimum for every ride:**
- **Lede:** 2 or 3 sentences that only fit this ride (the engine, the cars, the line, the town). It becomes the page intro
  and the Event description.
- **Sections:** at least 3, 450+ words in all. Headings are your own and specific ("Pick your car, because each one feels
  different", not "About the ride").
- **Quick answers:** 3 or 4 questions a parent would type, each answered from the sources. These become the FAQPage
  schema and the open Q cards.
- **Teaser:** 2 sentences for the ride's card on the state guide (the guide shows the teaser, not the full story, so the
  two pages never repeat each other).
- **Sources:** at least 2 of the railroad's own pages, listed in `sources`, plus `checked` (the date you read them).

**What the research must find** (the things that made the Alabama and Pennsylvania stories useful):
- **The equipment:** which engine and cars run this train, their builder and year, and what that means for a family.
  Example: Heart of Dixie sells the North Pole Express by the car, and each car (a 1910 Frisco coach, a Long Island
  "party car" with the only wheelchair lift, the entertainment end of a C&NW gallery car) changes the night.
- **The line and the railroad:** who saved it, what it carried, why it is still here, in a few plain sentences.
- **How to do it well:** when to arrive, which night is calmer, rain policy, refunds and vouchers, what is cash only,
  where to park, what else is at the depot.
- **The fine print parents act on:** ages that ride free, lap rules, accessibility, what is not included.
- **The schedule:** every 2026 date and departure, read from the booking calendar itself, saved in `trains.json`
  (`dates`, `times`, `sched`, `sold_dates`, `sched_checked`).

**How the research was done:**
- Read the railroad's own pages (home, the Christmas event page, FAQ, about or history, the ticketing calendar) in
  Claude's built-in browser, one ride at a time. Third-party listicles and aggregators are never a source.
- When a site rate-limited or showed a bot challenge, we stopped and used the data already saved. We never get around
  bot protection.
- A page that is gone is a finding, not a gap to fill: the Reading & Northern Tunkhannock page returned 404 (its season
  ended Nov 29), so it got no story.
- Every claim is checked against the sources before saving. Claims we could not source were cut. Example: "largest
  privately owned railroad" was removed from a Reading & Northern draft.

**House rules** (enforced by the tests and the build):
- No long dashes, no exclamation marks.
- No claim the sources do not support; no invented quotes, dates, prices or amenities.
- Never post an organizer's email or phone.
- Do not imply a visit we did not make. The section is "Good to know about <ride>", not "field notes".
- Write like a parent who loves trains and knows them: concrete names, numbers and advice, short sentences, no filler
  ("magical", "unforgettable", "perfect for the whole family").

---

## 3. State notes

`tools/trains/state_notes.json` holds one planning note per state, shown on the weekend page and the state guide. The
Alabama note is the model: it tells a family how to plan a weekend around the state's trains (which depot pairs a day
ride with an evening ride, on which dates, how far apart the regions are). Write one per state when that state's
stories are done. 49 to go.

---

## 4. Everything we changed on December 2 (16 pull requests)

| PR | What changed | Why |
|---|---|---|
| #181 | "Next up: Find a Christmas event near you" card on every train page, never duplicated | Internal link to `/christmas-events-for-kids` |
| #187 | Story system: `stories/<state>.json`, `merge_stories.py`, guide teasers, state notes; Alabama first. Boilerplate trimmed (one checked line, 3 nearby rides, departure times shown once when every day matches) | Uniqueness |
| #189, #192 | Site-wide inline code that does nothing on a train page left out (about 300 KB lighter). Structured data never touched | Page weight |
| #193 | "Pick your Christmas train": choose a day, a departure, get tickets | Engagement, revenue |
| #196, #198, #200 | Get tickets opens Rally's "Next stop" email gate (same design as event pages), worded for Christmas train alerts, leads tagged `christmas-train-alerts` | Email list |
| #205 | "The ride at a glance" becomes a Christmas boarding pass: next train, days and trains left, season strip, cards for ticket contents, price, ages, booking fine print, directions | Usefulness |
| #207 | Rally's own train from the Christmas Live globe on the pass, always facing the North Pole; "Watch Christmas happen live" link | Brand, internal link |
| #211 | Byline, "Good to know" sections as numbered cards, nearby rides as cards (same state first), Q cards, Keep exploring tiles, Watch Christmas live video tiles | Design, authenticity |
| #212 | Hand-written stories for 8 Pennsylvania rides | Uniqueness |
| #217 | Sections collapsible (closed at first, full text and schema always in the HTML), one AdSense in-feed ad when a section opens; train gift guide age explorer (ages 1 to 10) | Revenue, internal links |
| #219 | "Confirmed" only on rides checked this season; no implied visits; at most two section ads per page | Trust, ad density |
| #222 | WCAG 2.2 AA: season strip contrast and spoken day states, keyboard picker, full link names, motion that stops, focus rings; checked at 320 to 1280 wide | Accessibility, mobile |
| #223 | "Make a day of it near <town>" (events within 25 miles on train days, city guides within 40 miles) on ride pages; "Christmas trains near <city>" on every other event page | Internal linking at scale |

Earlier the same day: affiliate options were reviewed (FareHarbor booking pages, Stay22) and parked until the pages are
finished.

---

## 5. How to bring one state to the standard (the repeatable loop)

1. **Pick the state.** Start with the states that have the most rides without a story:
   `python3 -c "import json,collections;d=json.load(open('tools/trains/trains.json'))['trains'];print(collections.Counter(t['state'] for t in d if not t.get('story')).most_common(10))"`
2. **For each ride,** open the railroad's own pages and fill the research list in section 2. Save the URLs.
3. **Write the story** in `tools/trains/stories/<state>.json` (format: `tools/trains/stories/README.md`), keyed by the
   ride `id` from `trains.json`.
4. **Write the state note** in `tools/trains/state_notes.json`.
5. **Check it:**
   - every id exists in `trains.json`, no long dashes or exclamation marks, at least 2 sources and a `checked` date
   - `python3 tools/trains/merge_stories.py` runs clean (do not commit the rewritten `trains.json`: the 3-hourly build
     merges stories itself)
   - render and measure (section 6): the state's ride pages should move up the table
6. **Open one PR per state** on its own branch (`trains/stories-<state>`). Other agents work in this repo too. The owner
   merges; agents never merge, force-push or delete branches.

---

## 6. Measuring uniqueness

```
node tools/trains/audit/render.mjs        # renders every ride and weekend page from trains.json, as the Worker would
python3 tools/trains/audit/uniqueness.py  # medians, plus the 25 lines repeated across the most pages
```

What the numbers mean:
- **raw:** share of a page's 5-word phrases (digits included) that appear on no other train page.
- **tpl:** the same after numbers and capitalized names are masked, which shows how much of the page is just a template.
- **own_text_share:** share of the page's words that come from the ride's own text.

**Targets:**
- The ride's own text (lede, sections, quick answers): 100% unique, 450+ words.
- Page level: raw 60%+ for rides with a story. The shared modules (boarding pass labels, gift guides, Watch live, byline)
  hold every page near 55% today, so the next gains come from making those modules ride-specific (for example the
  gift-guide line naming the ride's best ages, or the live block naming the ride's town).
- Weekend pages: they are close to identical across states today. Give each one its state note and keep them short.

---

## 7. What Google rewards and punishes (checked December 2)

- **November 2026 core update** (started November 10): Google called it "a regular update designed to better surface
  relevant, satisfying content for searchers from all types of sites." No new specific guidance.
- **August 2026 spam update:** the sites hit used scaled, programmatic pages built from data feeds, often with
  AI-generated text added underneath, thin affiliate pages and aggressive ads. In one case pages with human-written
  content still lost visibility, so a human element alone is not protection.

What protects these pages:
- **Original, sourced information on every ride** that the railroad's own page does not lay out the same way.
- **Real data:** the departure picker, prices and the season strip, and schema that matches what the page shows.
- **Honest trust signals:** "Confirmed" only when checked; no implied visits; "we never sell tickets or take a cut".
- **Restrained ads:** none until a section is opened, at most two.
- **Open decision:** whether rides without a story should be `noindex` until they have one (safer, but costs traffic in
  December). Undecided as of December 2.

---

## 8. Checklist before a ride counts as done

- [ ] Story with lede, 3+ sections, 3 to 4 quick answers, teaser, 2+ sources, `checked` date
- [ ] 450+ words of the ride's own text, nothing copied from the railroad
- [ ] Schedule for 2026 in `trains.json` (`dates`, `times` or `sched`, `sched_checked`)
- [ ] No unsourced claims, no long dashes, no exclamation marks, no implied visit
- [ ] State note written for the ride's state
- [ ] Ride page renders; uniqueness measured and higher than before
- [ ] PR on its own branch, CI green

---

## 9. The Polar Express batch (December 2, 2026): what changed in the method

All 35 licensed Polar Express rides were researched and written one by one in the built-in browser (PRs #227 to #229,
#235 to #255), after Matt called the first drafts "kind of AI slop". What changed:

- **Decision-first voice.** Each section answers a choice a parent actually makes: which car or class, which night or
  price tier, when to arrive and where to park, what the refund rule really means. Headings say the decision
  ("Park in Lot B and take the shuttle", "Book seats in pairs"), never a topic ("About the ride", "Making a trip of it").
- **Banned in stories:** phone numbers and emails (house rule; the first drafts slipped two in through quick answers),
  comparative claims we cannot source ("one of the few", "unlike most rides", "the cheapest in Texas"), opinions about
  what children will love, and filler ("worth it", "half the night"). A checker enforces the mechanical part:
  ids exist, no long dashes or exclamation marks, no phone or email patterns, banned phrases, 450+ words, 3+ sections,
  3 or 4 quick answers, 2+ sources.
- **Conflicts on the operator's own site are resolved, not copied.** Examples: Galveston's page says 1932 depot, its
  history page 1913 (we wrote neither year for the depot's age beyond what both support); Medina says 1 hour and
  1 1/4 hours (we gave the range); Chehalis lists two different first class prices (we used the fares section).
- **Same operator, different page.** Rail Events Productions stages Perris, New Orleans, Whippany and Oklahoma City
  with near-identical FAQs. Each story leads with what is only true there (the station, the cars, the code, the
  parking), and the policy paragraphs are worded independently. Cross-story check: median 96% of 5-word phrases
  unique among the 35 stories; the closest pair (OKC and Whippany) was rewritten from 13% shared to under 5%.
- **A dead or postponed season is a finding.** White River Junction's Rotary Club postponed 2026 while our data listed
  departures; that became `tools/trains/status.json` plus EventPostponed in the schema (PR #257). Sold-out seasons
  (Monticello, French Lick, Burlington, Chehalis, Green Bay) are stated plainly, with how and when tickets sell.
- **Event-page rides get their stories too** (PR #256): the 13 rides with their own event page show the story's
  sections in the train block on that page.

**Measured (render.mjs + uniqueness.py with the stories applied):** the 23 Worker-built Polar Express ride pages went
from a median of 43% to 64% unique 5-word phrases (target 60%), and from 1,058 to 1,543 words.

**Sister rides (Dec 14 2026, Tennessee Valley Railroad Museum).** Rides from the same railroad (or the same depot)
already get the "which to pick" comparison (`trSisterHtml` in `worker/src/trains.js`), which compares one pair. A
railroad with three or more ride pages now also lists every other ride under the table, with its town, the next day
with seats, its fares and its ticket state; bookable rides come first, then sold-out ones, then rides that are over.
The ride compared in the table is one with seats when any sister has seats, so the North Pole Limited page (nearly sold
out) points at Santa's Hiwassee Holiday rather than the sold-out dinner train. Test: `trains` 2z2.
