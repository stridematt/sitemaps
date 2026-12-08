# Train ride pages: the Springdale model (booking, design and SEO)

Written December 7, 2026. This covers one day's work on
[Springdale's Holiday Express Pajama Train](https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express-pajama-train-springdale),
the first ride page built to the full standard. It explains what changed, where each piece lives, how to bring
another ride up to the same level, and what is left to do. An agent should be able to pick this up cold.

Read alongside:
- [train-pages.md](train-pages.md): how ride pages are built and served.
- [train-ride-pages-playbook.md](train-ride-pages-playbook.md): the research and 80% uniqueness standard. It still applies, and this doc adds to it.
- `tools/trains/stories/README.md`: the story file format.

**Why this matters.** Train pages earn the most on the site. That's ads, plus a 15% FareHarbor (FHDN) commission on 66 rides whose
ticket link is Rally's referral link (`worker/src/fhdn.js`, `t.fhdn`). Every change below aims at one thing: getting
more families from a Google search to a FareHarbor booking, without misleading anyone.

---

## 1. What Springdale has now

| Part | What families see | Where it comes from |
|---|---|---|
| Photo hero | The railroad's first photo across the top: full width on phones, a rounded card on desktop. Includes a "5 photos and video" chip and a Share button. Tapping the photo opens the photo viewer. | `trRideHero`, story `media.photos[0]` |
| Price strip (desktop) | "From $17.50 · Next train Sat, Dec 12" (plus "Few seats left" when true) and a red Get tickets button | `trHeroGo` |
| Phone ticket bar | Always on: "From $17.50" on top, then the next train, or the train the reader picked. Hidden while the photo viewer or the FareHarbor overlay is open. | `trStickyBar`, `TR_SB` |
| Jump chips | Prices, Pick a time, Seats, What to expect, Photos, Questions. They open the drop-down a section sits in. | `trJumpNav` |
| Tickets and prices box | The SEO answer to "how much are tickets", with a dark Get tickets button | `trTixBox` |
| Day and time picker | Pick a day, then a departure. Then Get tickets, Share and Add to calendar. | `trPicker`, `TR_PK_JS` |
| Seat cards | Silver Feather dome (Best view), Coach (Lowest price), Premium and Silver Feather downstairs. Each shows adult and child prices, a family-of-four total, who it suits and a Book button. Swipe on phones, 2x2 on desktop. | `trSeatsHtml`, story `seats` |
| What to expect | A 5-step timeline from the railroad's FAQ: will call, arrive 30 minutes early, boarding 15 minutes before, an hour on board, back at the depot | `trExpectHtml`, story `expect` |
| Photos and video | A gallery that scrolls sideways, with a tap-to-load Facebook reel. The photo viewer has a Get tickets button. | `trMediaHtml`, `TR_MD_JS`, story `media` |
| Share | Phones get the native share sheet. Elsewhere a menu offers Copy link, Text (phones), Email and WhatsApp. The message names the ride, town, picked train, pitch and price. | `TR_SHARE`, story `share_pitch` |
| Shared link | `?d=2026-12-13&t=14:00` opens the page with that train picked and says "Shared with you: Sunday, Dec 13 at 2 pm" | picker init in `TR_PK_JS` |
| Add to calendar | A menu: Apple Calendar, Google Calendar, Outlook, or an .ics file. Each has the right local time, the depot, a 2-hour reminder, "arrive 30 minutes early", the ticket link and the page link. | `TR_SHARE` (`cal()`) |
| FareHarbor overlay | On screens 761 px and wider (1100 px on touch screens), every ticket button opens FareHarbor's Lightframe over the page. Phones and tablets get Rally's own booking sheet. The railroad's name links to the same referral link (Dec 7). | `TR_LF`, story `lightframe: true` |
| Referral tags everywhere | 118 rides in `fhdn.js` (Dec 7: every Christmas train on the site sold through FareHarbor, from Matt's report). A ride with several seat-class items books through FareHarbor's item list limited to those items when FareHarbor lists them all. Any other FareHarbor booking link on any page (museum pages, event pages, posts) gets the referral tags as it is served. | `fhdnLink`, `fhTag` in index.js |
| Google title and description | "Springdale Holiday Express Pajama Train 2026: From $17.50" and "Springdale's Christmas train: an hour to Johnson with cocoa, cookies, stories and Santa. Dec 12 to Dec 22, 2026 (next train Sat Dec 12), from $17.50." | story `seo` |
| Share image | Locomotive 44 and the coaches, cropped to 1200x630 | story `media.social` |
| Structured data | Event (with every seat type in an AggregateOffer, plus the railroad photos), TrainStation, Organization (the A&M), TouristTrip, VideoObject, HowTo, WebPage, BreadcrumbList, FAQPage (18 questions) | `trRidePage` graph |

Pages that send people to Springdale (live after PR #662):
- The [Arkansas guide](https://www.rallytakesthetrain.com/blog/christmas-train-ride-arkansas) cards show "Get tickets, from $X" for FareHarbor rides (`trBuyRow` in `trGuideRideAcc`).
- The [A&M railroad page](https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale) gets a "Christmas trains from this railroad" strip and a season title: "Arkansas & Missouri Railroad 2026: Holiday Express Tickets" (`trMuseumLayer`, run from `trainsLayer` on `/museums/<slug>`).

### PRs, in order (all in stridematt/sitemaps)

| PR | What |
|---|---|
| #634 | Photo and video gallery, photo viewer with Get tickets, credited photos, FAQ and story from the railroad |
| #636 | Search title and description from Search Console (story `seo`) |
| #637 | Santa photo, photos served from R2, ImageObject and VideoObject schema, A&M organizer fix |
| #639 | Ticket strip under the title, phone ticket bar, accessibility fixes |
| #641 | Seat type cards; Springdale prices into `status.json` tiers |
| #644 | Photo hero, always-on phone ticket bar |
| #647 | Share and Add to calendar (first version), What to expect, share photo |
| #655 | Jump chips, picker before seats, swipeable seat cards, one heading style. This is #652 reopened against main, see section 6. |
| #657, #660 | FareHarbor Lightframe on wider screens. Early taps wait for it, and Rally's bars are hidden over it. |
| #662 | Get tickets on state guide cards; museum page strip and season title |

---

## 2. Bringing another ride up to Springdale's level

Every part shows only when the ride's data has it. A ride with no `seats` has no seat cards, a ride with no `media`
has no photo hero, and so on. That means rides can be done one at a time, in any order.

**Order of work: the 66 FareHarbor rides first, most ticket clicks first.** GA4 `train_ticket_click` has the click
counts. Search Console impressions break ties.

### Step 1. Read the sources (no guessing)
- **The ride's FareHarbor listing:** `t.book` without the query string, opened in a browser. The item page lists every seat
  type and price, plus the "What's included", "FAQs" and "Cancellations" sections. Reading the public page is fine.
  Pulling availability data in bulk or by machine is not: the FHDN affiliate agreement forbids FareHarbor API access
  until an API agreement is signed, and the API costs $1,000.
- **The railroad's own FAQ and ride pages:** for arrival time, parking, will call, strollers, accessibility, pets and
  refunds.
- **Never put a railroad phone number or email on a page.** Say "call the railroad" instead. `trScrub` strips numbers
  anyway, but don't rely on it.

### Step 2. Write the story fields (`tools/trains/stories/<state>.json`, key = ride id)
Springdale's entry is the full example. These are the fields this work added:

```jsonc
"ar-springdale": {
  // ...lede, sections, qa, teaser, sources, checked (see stories/README.md)...
  "seo": {                         // Google title options (first that fits 60 chars wins) and a description lead
    "why": "Search Console note: which queries this answers",
    "titles": ["Springdale Holiday Express Pajama Train {year}: {from}", "..."],
    "lead": "Springdale's Christmas train: an hour to Johnson with cocoa, cookies, stories and Santa."
  },                               // dates, next train, seats left and the from price are added from live data
  "media": {
    "credit": "Arkansas & Missouri Railroad", "credit_url": "https://www.amrailroad.com",
    "social": "am-railroad-44-coaches",        // share image: needs <file>-1200.jpg cropped to 1200x630
    "video": { "fb": "https://www.facebook.com/reel/...", "title": "...", "mins": "1 minute",
               "poster": "<photo file>", "posted": "2023-12-10", "duration": "PT1M3S", "desc": "..." },
    "photos": [{ "file": "am-railroad-santa-depot", "w": 720, "h": 378, "max": 720, "alt": "...", "cap": "..." }]
  },                               // "max" only when the original is narrower than 1280 (never upscale)
  "seats": {
    "title": "Which seats to book", "note": "...prices checked <date>...", "lap": "Children under 3 ride on a lap for $2 in any car.",
    "cards": [{ "name": "Silver Feather dome", "short": "the dome", "cars": "Car 108, upstairs", "adult": 38, "child": 26.6,
                "badge": "Best view", "top": true, "photo": "<file>", "photo_alt": "...", "who": "...", "facts": ["..."] }]
  },                               // put the best seat first with "top": true (red button). Mark the cheapest "Lowest price".
  "expect": { "title": "What to expect", "intro": "...", "source": "<railroad FAQ URL>",
              "steps": [{ "when": "30 minutes before", "h": "Park and pick up your tickets", "p": "..." }] },
  "share_pitch": "An hour on a decorated vintage train with cocoa, cookies, Christmas stories and Santa.",
  "lightframe": true               // FareHarbor overlay on wider screens (FHDN rides only)
}
```

**Prices also go into `tools/trains/status.json`** as `tiers` (with `price`, `price_low` and `price_high`) on the ride's
entry, so the price table and the Event's AggregateOffer list every seat type. Keep any fields already there. Lap
tickets are left out of "from" prices automatically.

**Wrong railroad page?** If the ride's `museum` points at the wrong `/museums/` page (the name matcher matched a
state name), fix it in `tools/trains/museum_fix.json`.

Then apply the stories to `trains.json`:
```bash
cd ~/sitemaps && python3 -c "import json,sys;sys.path.insert(0,'tools/trains');import build_trains as B;q='tools/trains/trains.json';t=json.load(open(q,encoding='utf-8'));B.apply_stories(t['trains'],t.get('states'));json.dump(t,open(q,'w',encoding='utf-8'),indent=1,ensure_ascii=False)"
```
For new `status.json` tiers on a ride, also run `B.apply_update(ride, status_entry)` for that ride, or do a full
rebuild with `build_trains.py`.

### Step 3. Photos
- **Permission first.** Only use photos the railroad has given or published for this use, credit them on every photo
  ("Photo: <railroad>") and link the railroad. No photos of identifiable children unless the railroad published them
  for promotion.
- **Files go in `tools/trains/media/`** as `<file>-640` and `<file>-1280` (or `-<max>`), in both `.webp` and `.jpg`.
  Keep webp around quality 70 and jpg around 78. The share image is `<file>-1200.jpg` at 1200x630.
- **Serving:** the Worker serves photos at `/christmas-train-rides/photos/<file>` from R2 (`rally-event-images`, under
  `trains/`). A photo missing from R2 is copied in from the repo on first request, so adding photos is just a PR.

### Step 4. Check before the PR
```bash
cd ~/sitemaps/worker && npm ci && cd .. && node tools/trains/render_ride.mjs ar-springdale /tmp/ride.html && node tools/trains/render_ride.mjs --all && cd worker && node test/trains.test.mjs
```
- **Phone layout:** look at the page at 390 px (Playwright or the browser) and confirm nothing scrolls sideways
  (`document.documentElement.scrollWidth === 390`).
- **Accessibility:** run axe-core for WCAG 2.2 AA at 390 and 1280 px. It should report 0 violations.
- **Writing rules:** no long dashes, no exclamation marks, no phone numbers or emails, and every claim traceable to a
  source in `sources`.

### Step 5. PR rules (Matt merges)
- Use a new branch, base `main`, and end the PR body with the session attribution lines.
- **Confirm it merges cleanly before asking Matt to merge:** `git merge-tree --write-tree origin/main HEAD` and the PR's
  `mergeable_state` should be `clean`. CI has to be green.
- Leave `worker/deploy/rtt-hreflang.min.js` out of the PR. Never force-push, merge, or delete branches.
- **After the merge:** the Worker deploys through Workers Builds within minutes. `trains.json` is read every 5 minutes
  and ride pages are cached for 10, so check the live page about 15 minutes later.

---

## 3. GA4 events (property under matthewccecil@gmail.com)

| Event | Fired when | Useful params |
|---|---|---|
| `train_ticket_click` | Any ticket button is clicked | `ride`, `from` (hero, tix_box, sticky_bar, seat_card, picker, photo_modal, guide_card, museum_strip, slow_overlay), `seat`, `day`, `time`, `lightframe` |
| `train_lightframe_open` | The FareHarbor overlay opens | same as above |
| `train_share` | A share is sent | `method` (native, copy, sms, email, whatsapp) |
| `train_add_calendar` | A calendar option is picked | `type` (ics_apple, google, outlook, ics) |
| `train_photo_open`, `train_video_play` | Photo viewer, video tap | `ride`, `photo` |
| `train_pick_day`, `train_pick_time` | Picker use | `ride`, `day`, `time` |

`train_ticket_click` is already a key event. Star `train_share` and `train_add_calendar` once they appear.

---

## 4. Things learned the hard way

- **FareHarbor on phones:** the Lightframe doesn't overlay on a phone. It replaces the page, and its close button
  doesn't come back (tested Dec 7, even with `back=`). That's why `TR_LF` only runs at 761 px and up, and phones keep a
  new tab so the ride page stays open behind it.
- **FareHarbor's click handler stops other click listeners**, so GA4 click events are sent from the Lightframe
  `callback` instead.
- **Load FareHarbor's script right away (async), not at idle.** Idle loading made early taps open a new tab.
- **FareHarbor links can't open on a chosen day.** `/calendar/2026/12/15/` lands on the month. Only
  `/availability/<id>/book/` opens one departure, and those ids need the API. FareHarbor has been asked whether
  affiliates can get them (email sent Dec 7).
- **z-index:** the Create Your Christmas plan bar (`.rpl-bar`, z 2147482000) sits above FareHarbor's overlay
  (999999999). `TR_LF` hides it with `body:has(#fareharbor-lightframe.fareharbor-is-showing)`.
- **Phone width:** an absolutely positioned screen-reader label inside a sideways-scrolling list escapes the list
  and widens the whole page. Give each card `position:relative`. Check `scrollWidth` every time.
- **`String.replace` with inserted text:** a price like `$17.50` in the replacement string is read as `$1`. Insert HTML
  with a function: `.replace(re, (m) => m + html)`.
- **Escaping inside template-literal scripts** (`TR_SHARE`, `TR_PK_JS`): every backslash in the emitted JS has to be
  doubled in the source. Extract the emitted script and run `node --check` on it.
- **Style ids must be unique:** `rtt-md-css` was already used by another style block, so the gallery's is `rtt-gal-css`.
- **Stacked PRs:** a PR whose base is another PR's branch never reaches main if that PR merges first. That's what
  happened to #652, which became #655. Always use base `main`; if a PR depends on another, say "merge #N first".
- **CI push runs vs PR runs:** the push run tests the branch head, the PR run tests the merge with main. If only the
  push run fails (as `heal` did once), merge `main` into the branch and push.
- **Locally, `heal.test.mjs` and `sqsp.test.mjs` fail** because local fixtures are missing. They pass in CI.

---

## 5. Future opportunities (ranked by bookings per hour of work)

1. **Per-page FareHarbor reference tags.** Every link today has `ref=rallytakesthetrain-usd`. Change only `ref` (keep
   `asn-ref`) to something like `rtt-<ride id>-<button>` so the FareHarbor affiliate dashboard shows *bookings* per page
   and per button, not just clicks. About an hour of work, in `fhdnLink` and wherever the `from` values above are set.
2. **The Springdale treatment for the other 65 FareHarbor rides** (section 2), most ticket clicks first. Seats, expect,
   share_pitch and lightframe can come from public pages. Photos need the railroads' permission, so draft one outreach
   email asking for use with credit and a link back.
3. **Turn the Lightframe on for every FareHarbor link** (ride pages, guides, city guides, the featured offers on the
   Christmas events hub) once Matt has tried it on Springdale and FareHarbor confirms overlay bookings count the same.
4. **Bookable experiences near each train:** in "Make a day of it", show the 3 nearest FareHarbor Christmas
   experiences from the offers DB (`rally-offers`, about 1,400 with open dates), opening in the overlay.
5. **Never lose a ready buyer:** when a train is sold out or not on sale yet, lead with the nearest train with seats
   (`trRideAlt` exists) and offer a "Tell me when 2027 tickets open" signup to Rally's own list.
6. **A weekly email to the Next stop list:** "Christmas trains with seats this weekend near you", with referral links.
7. **Honest seat counts:** check FareHarbor's public calendar weekly for the 10 busiest rides and set `few_left` /
   `sold_dates` in `status.json`. Never invent scarcity.
8. **Rally's own reviews:** families who rode leave a rating on the ride page, with Review/AggregateRating markup,
   which Google allows for Event. Don't copy or mark up Google reviews: Google forbids aggregating reviews from other
   sites, and Maps terms forbid storing them. A live Google rating badge through the Places API is allowed with
   attribution, for trust only and with no markup.
9. **Sharper photos:** the Santa photo is 720 px wide. Ask the A&M for full-size originals.
10. **Speed:** run PageSpeed on the live Springdale page on a phone; ads and Squarespace's code are most of the weight.
    Check that no ad sits between the picker and its button, and that a sticky ad at the bottom doesn't cover the
    ticket bar (`TR_SB` lifts the bar above elements whose class or id contains `adhesion` or `sticky-footer`).
11. **Exact departure links**, if FareHarbor allows them for affiliates or the API is bought: the picker's button would
    open `/availability/<id>/book/` for the picked train, saving parents a step.
12. **Measure bookings, not clicks:** ask FareHarbor to connect GA4 for the affiliate account, then build a GA4
    exploration from page view to photo open to ticket click to booking, per ride.
