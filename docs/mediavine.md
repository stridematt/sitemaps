# Mediavine targeting (Dec 13 2026)

Code: `worker/src/mediavine.js` (run from `siteDietOnly` in `worker/src/index.js`), the banner position in
`worker/src/cookiebar.js`. Tests: `worker/test/mediavine.test.mjs`, `worker/test/cookiebar.test.mjs`.

## What Mediavine asked for

Jacob DiBiase (Mediavine launch team) emailed on Dec 11 2026, before launch:

1. Their script wrapper is missing from the homepage.
2. Add an `mv-ad-slot` class to the in-content ad containers (`aside.rtt-ad`), and add containers to the top pages at
   about the density of /christmas-train-rides.
3. One wrapper with the class `mv-dual-edge` around each page's content sections, for Dual Edge ads: at least 728px
   wide on a computer, at least 180px clear on each side, never the full width of the page.
4. Move the cookie banner to the top of the screen on phones and computers, so it does not cover their adhesion bar
   and video player at the bottom.

Their script serves nothing until launch day. Do not remove the AdSense ads until Mediavine says to.

## What Matt chose (Dec 13 2026)

- **Homepage:** sticky units only (the adhesion bar and the Universal Video Player), no in-content ads.
- **City Christmas events pages:** keep every book, Prime and gift guide card and add Mediavine slots between the
  event cards.
- **New in-content slots** on the train hubs (Amtrak with kids, Dogs on Trains, Halloween and Thanksgiving train
  rides), the Merry Christmas pages, Whistle Stop, and the grief library ("also grief gets ads").
- **No ads** on Our Story (the book's sales page), kids-facing pages or the kids view of museum pages.

## How it works

**The homepage.** The script wrapper lives in Squarespace's site-wide header code injection ("Mediavine script
wrapper (Nov 22, 2026)", docs/squarespace-code-injection.md). Since Nov 24 it began with a check that returned on the
homepage. The Worker removes that one check from the served homepage (`MV_HOME_SKIP` to `MV_HOME_ON`), so the script
loads there too, still through the site's ad gate (`rttAdGate`). The homepage gets no `mv-ad-slot` and no
`mv-dual-edge`. If the block is edited in Squarespace the text stops matching and the homepage goes back to no
Mediavine; update `MV_HOME_SKIP` then.

**mv-ad-slot.** A script at the end of every other page tags each display ad container: an `aside.rtt-ad` with the
"Advertisement" label, an AdSense `<ins>`, or an `aria-label` starting "Advertisement". It tags the ones in the HTML
when the page is parsed and the ones the site's ad code adds later (watched for 45 seconds). Never tagged: the site's
own cards that share the `rtt-ad` class (`rtt-ad--book`, `rtt-ad--gg`, `rtt-ad--lf`, anything with a `data-book-ad`
link).

**New slots** (`aside.rtt-ad.rtt-ad--mv.mv-ad-slot`) are empty and take no room until Mediavine fills them. They are
placed 1.2 seconds after the page loads, after the site's own ads are in:
- Event cards (`section.rtt-pe-ride`): in any list of 6 or more cards with fewer than one display ad per 8 cards, one
  slot 3 cards after each house card (so book card, 3 events, Mediavine, 3 events, book card), at most 12 a page.
- Headings: on the pages Matt chose (the `LIST` pattern) and on blog posts with no display ad, a slot before a heading
  (or the section it opens) at least about a screen and a bit apart (900px or 1.1 screens) and half that from any
  other ad, never in the first 500px, at most 10 a page.

**mv-dual-edge** goes on one element: the landing page `<article class="rtt-lp">` if there is one, else the element
that holds all of the post's top-level `.rtt-post` sections (on blog posts, the Squarespace code block, 948px), else
the element that holds the page's headings. On a computer it is checked to be 728px or wider and narrower than the
window; if it is too narrow the script goes up to 4 parents to find one that fits, and if none fits it adds nothing.
Pages were not rewrapped in a new element: moving the sections would reload their ads and embeds, and the existing
container holds exactly the content sections Jacob described.

**Cookie banner.** The site's own consent banner (`#rtt-cc`, Europe only) is now a pill at the top of the screen:
8px from the top on phones (below the notch), 16px on computers.

## Checked on the live pages (Dec 13 2026, a 1440px window)

| Page | Mediavine slots added | Dual edge wrapper |
|---|---|---|
| /california-events/los-angeles/best-christmas-activities | 12 between event cards, plus the 1 display ad tagged | code block, 948px |
| /christmas-train-rides | none added, its 4 display ads tagged | the article, 1080px |
| /amtrak-routes-with-kids | 3 | the article, 1080px |
| /dogs-on-trains | 6 | the article, 1080px |
| /halloween-train-rides | 10 | the article, 1080px |
| /losing-a-parent | 4 | the hub, 1080px |
| /merry-christmas-in-different-languages | 2 | the page block, 1200px |

## After launch

Ask Mediavine to confirm in their preview that they see the slots the page adds after it loads (the new
`rtt-ad--mv` slots and the ads the site's code adds as it scrolls). Once they say the AdSense units can come out, the
`rtt-ad` containers stay: only the AdSense `<ins>` and its code go.

## ads.txt (Dec 13 2026)

Mediavine's dashboard (Settings, Ad Setup) flagged that the site hosted its own ads.txt: one AdSense line, served by
Squarespace through a 301 to an http address (an error for ads.txt checkers), with none of Mediavine's 154 lines, so
their partners could not bid.

The Worker now answers `www.rallytakesthetrain.com/ads.txt` itself (`serveAdsTxt` in `mediavine.js`, before any other
route in `handle`): a 200 in plain text with Mediavine's live file (`ADS_MV_URL`, fetched at most once an hour) and then
our own lines (`ADS_OWN`: the AdSense line, while AdSense runs). Mediavine's recommended 301 to their file would have
dropped the AdSense line, which is why the file is served rather than redirected. If Mediavine's server fails or sends
something that is not their file, the last good copy is served (kept 30 days), and with no copy, our own lines. The
`x-rtt-ads` header says which (`mediavine`, `saved`, `own`).

After launch, when Mediavine says AdSense can come out: empty `ADS_OWN`.

**Not covered by the Worker:** the bare domain (`rallytakesthetrain.com/ads.txt`, no www) answers 200 from something
else on Cloudflare with two Google lines. The Worker's routes are www only. Mediavine asks for both addresses; the bare
one should 301 to `https://www.rallytakesthetrain.com/ads.txt`, which is a Cloudflare dashboard change for Matt.

## Google's consent library once (Dec 14 2026)

Matt: "Fix the double consent script now. When Mediavine launches, remove AdSense rather than run both."

Every ad page loaded Google's consent and messaging library (Funding Choices) twice: once from the site's ad-blocking
recovery tag in Squarespace's header ("Ad-blocking recovery v1", Nov 29: `fundingchoicesmessages.google.com/i/pub-<id>?ers=1`,
the "Make it magical for $1" message) and again from AdSense's own script (`/i/ca-pub-<id>`), about 140 KB and 15
requests in all. The recovery tag only matters when an ad blocker stopped AdSense's script, since then AdSense's copy
never loads. `fcOnce` (run by `mvInject` on every page the Worker serves) changes the tag's last line so it waits:
AdSense's script ran, skip the tag; AdSense's script failed or never ran, load the tag as before; a page with no AdSense
script, load it after 6 s as before. Still only through `rttAdGate`. If the block is edited in Squarespace, the text
stops matching and the page behaves as before.

**At Mediavine launch** (when Mediavine says AdSense can come out), remove in Squarespace's header code injection:
the AdSense loader and preload, and the "Ad-blocking recovery v1" block (Mediavine runs its own ad block recovery,
switched on in its dashboard), and empty `ADS_OWN` (the AdSense line in ads.txt). Then delete `fcOnce`.

## Jacob's review, Dec 14 2026: two top pages and the cookie banner

Jacob DiBiase (Dec 14) confirmed the homepage (adhesion and video player only), mv-ad-slot only on display ad containers,
mv-dual-edge and the slots added after load. Two items were left:

- **No mv-ad-slot on two top pages**, the organizer page (`/christmas-events/organizer`) and Our Story (`/our-story`).
  Our Story had been left out on purpose as the book's page; Matt chose "Add ads to Our Story". Both are now in `LIST`
  in `MV_JS`, so they get a Mediavine slot before a heading every screen and a bit (at most 10), and Our Story gets the
  script and the dual edge wrapper like every other page.
- **The cookie banner was still at the bottom.** The banner moved on Dec 13 was our own (`#rtt-cc`), which only shows
  to visitors whose browser time zone is in Europe. Everyone else, Mediavine's reviewers included, gets Squarespace's
  own banner, and its Position was Bottom. Fixed in Squarespace (Site Styles, Cookie Banner, Position: Top, saved Dec
  14; the page now carries `"cookieBannerPosition":"TOP"`). It sits inside the header, under the announcement bar.
  `SQ_CSS` in `worker/src/cookiebar.js` moves its yellow line and shadow to its bottom edge and, on phones, puts the
  three buttons on one row with smaller text (234px tall on a 390px phone before, 164px after).

To check: any page with `?test=placeholders`, in a private window so no cookie choice is saved.

**One line (Dec 14 2026, Matt: "one line, on desktop too").** The Squarespace banner is now one row, 53px tall, at
every width from 320px: "Cookies for stats and ads?" under 1,100px and "We use cookies for site stats and to measure our
ads, only if you say yes. Essential cookies are always on." from 1,100px, then Decline and Accept; Manage cookies from
600px (on phones it is under Cookie preferences in the footer). The words and labels are swapped in the page's
Squarespace settings (`sqWords` in cookiebar.js); the settings themselves are unchanged.

## Jacob's final pass, Dec 15 2026

1. **Organizer page slots** (`mvOrganizer`, `ORG_BEFORE`). Slots before headings put none on computers and one inside
   the sign-in card on phones. The page is one Squarespace code block, so the Worker now adds six slots between its
   sections, outside every card: between the sign-in area (`#rod`) and the demo (`#rod-demo`), then before the free
   listing box, the proof carousel (`#lye-proof`), the story (`#story`), the dashboard intro and the FAQ
   (`#organizer-faq`). The organizer page is off `LIST`. Checked with `?test=placeholders` at 1366, 820, 390, 360 and
   320px: six filled slots, none inside a card.
2. **Sideways scroll under 360px** on the organizer page: the "Sample dashboard, example numbers" label
   (`.rod-demo__frame:before`, `width:max-content`) now has `max-width:calc(100% - 24px)` and wraps.
3. **Chat bubble.** The GoHighLevel chat widget (`<chat-widget>`, only on Our Story, from that page's own code
   injection) draws itself in a shadow root that Mediavine's CSS cannot reach. `MV_AF` puts a style inside it: the bubble
   and its greeting sit 300px from the bottom on the right (Jacob's first option), only while ads can run
   (`:host([data-rtt-mv])`). Mediavine already moved "Get the book" and the back to top button; nothing else is fixed
   near the bottom (checked on guides, weekend pages, the hub, services, Christmas Live, Whistle Stop, train pages).
4. **Ad-free visitors.** Pass holders never load Mediavine: the wrapper in the header adds its script through
   `rttAdGate`, which never runs for `html.rtt-adfree` (the pass check) or `html.rtt-kids-mode`. `MV_AF` also mirrors
   either class to `body.mv-ad-free` on every page, the homepage included, as Jacob asked, and takes it away if the
   class goes.
5. **Privacy policy language** (Mediavine's launch checklist). Their text ("Mediavine Programmatic Advertising (Ver 1.1)",
   from help.mediavine.com/privacy-policy-language, copied exactly, in `worker/src/mediavine-privacy.js`) is placed on
   /privacy by `mvPrivacy`, under "Third-party sites and services", with "Advertising (Mediavine)" in the page's contents.
   The dashboard already links to https://www.rallytakesthetrain.com/privacy, GA4 is connected (property 557888753), MCM
   is approved and a Tipalti payment profile exists.
6. **Cookie banner words, Dec 15.** The banner text was edited in Squarespace on Dec 15, which stopped the one-line swap
   (the long sentence showed, cut off). `sqWords` now has a pair for that wording too, and any other wording keeps its own
   words on wide screens with the short line on phones. The banner's translations (`rtt-cookie-l10n`, footer code) only
   knew the exact old words, so the served copy gets aliases (`l10nAliases`): the one-line words, Accept and Decline, and
   the Dec 15 sentence take the translations of the lines they replace. On /privacy the French version
   (`section.rtt-lg__fr`) no longer switches the banner to French for English readers.

## QA after the final pass (Dec 15 2026)

Checked live as a fresh US visitor with `?test=placeholders` at 1366, 390 and 360px on the homepage, organizer page, Our
Story, /privacy, train hub and state pages, a city guide, a weekend page, the events hub, an event page, Christmas Eve
services, Christmas Live, Whistle Stop, museums and /blog; as a pass holder; and as fr-CA, Paris and London visitors.
Two faults found and fixed:
- **Weekend pages (and Worker-built event pages) kept the old cookie banner**, 187 to 255px tall. Their builders move the
  page's scripts to `/rtt/s/` files before `siteDietOnly` runs, so `cookieSlim` never saw the banner's settings or its
  translations. `cookieSlim` now runs before `externalize` in both builders.
- **At 360px the short banner line was cut off**: the tight phone layout stopped at 359px. Now 374px.
Not changed: weekend pages (events and trains) have no in-content Mediavine slots, only the adhesion ad. They have no
display ad containers and their cards are not `section.rtt-pe-ride`.

## The pass, Dec 16 2026

- **Price $19.99** (Squarespace pricing plan "Lifetime Christmas Event Pass", and every phrase in `worker/src/pass-price.js`).
- **Perks** (`passPerks`, same file): the /ad-free list gained "Ad-free Christmas Live", "Ad-free Rally's Christmas Eve
  Express" and "Ad-free planning for the big night" (the planner and the Christmas Eve services finder), the heading counts
  eight, and a FAQ says the pass does not change ads on YouTube. Christmas Live stays free and unlimited for everyone, so
  the pass does not say "unlimited" (Matt chose "Ad-free Christmas Live").
- **Mediavine's test access**: discount code MVTEST7K2X, 100% off the pass, 3 uses, ends Dec 23 2026.
- Error pages (404s and the 401 pass page) now get the one-line cookie banner (`cookieSlim` in `discover`).
- **Promo DEC16** (Dec 16 2026): Squarespace discount, 50% off the pass, no use limit, no end date. The /ad-free page
  shows $19.99 struck through, $9.99 and the code (`passPromo`, `PROMO` in pass-price.js); the header's Remove Ads links
  and the phone strip carry a "50% off" tag (four CSS rules in headnav.js). To end it: empty `PROMO.code`, delete those
  rules, and switch the discount off in Squarespace.
- **Sales page, Dec 16 2026 (later).** Fixed: on phones the top of /ad-free was cut off on the right (the morning's promo
  line could not wrap and stretched the grid to 460px). Added, all in `PROMO_SWAPS`/`PAGE_CSS` (pass-price.js): a
  one-line reason under the headline, the promo price on the ticket and the three price buttons, the code as a
  tap-to-copy chip under the first button and in the price card, a four-line "what you get" list beside the story, a
  smaller photo so the offer fits the first screen on a computer. Kelsey's story is unchanged. "your $19.99 simply keeps
  the servers running" now reads "your pass simply keeps", and the FAQ asks "Where does my money go?".

## Dec 18 2026: grief library posts get heading slots too

Matt: "make sure ... media vine is installed on all in the most engaging places? we go live with media vine on monday",
then "i dont want adsense to turn off. i just want to be prepared to launch monday".

- `heads()` used to skip blog posts that already had display ads, so the grief posts (three or four `aside.rtt-ad`
  each) got no Mediavine-only slots. Posts whose content is `.rtt-post.flal` (the grief library) now get them as well,
  with the usual spacing: a screen and a bit from every display ad and from each other, at most 10.
- No slot in front of a heading inside `[data-mv-skip]`, the support box (`.rtt-post__box--support`) or the Light a
  candle card (`.rtt-lc`), and none in front of a crisis heading (988, "crisis", "more than a hard day").
- AdSense is not changed: its containers keep serving until launch. The new slots stay empty and take no room until
  Mediavine fills them.


## At least five slots on every /christmas-events/ page (Dec 21 2026)

Matt: "make sure that every page under /christmas-events has at least 5 mediavine slots in it and is serving ads".

Measured on the live pages first, at 390 and 1366px wide: every event page had exactly 2 slots (a third came from the
header's "extras" code, which only runs while AdSense's script is on the page, so it stopped on Dec 18), city pages
with no event cards and weekend pages had 0, country pages had 1. City guides with event cards already had 5 or more.

`fill()` in `MV_JS` runs last and tops a page up to 5, or one per 1,800px on longer pages, at most 10. Each slot goes
between two whole blocks, at the place farthest from every other ad: never in the first 500px, straight after an event
page's hero, between a heading and its text, or beside another ad. On country and weekend pages it also uses the long
one-column lists (`ul.rtt-rcs`, `ul.rtt-wk__list`), where the slot is a list row (`li.rtt-mv-li`). The organizer page
keeps its own six. A slot is a place Mediavine may use: it fills them as the reader scrolls and by its own density
rules, so a page can show fewer ads than it has slots. Tests: `test/mvevents.test.mjs`.

## Merry Christmas languages hub: ads at the top (Dec 23 2026)

Matt: "we need ads towards the top of the page at the most engaging part". On /merry-christmas-in-different-languages the
first in-content slot was about 6,700px down on a computer and 19,000px down on a phone, under the whole grid of 103
language cards, because `heads()` only looks at headings. `mvLangHub` in `mediavine.js` adds one slot between the quick
answer and the language search (275px kept for it, so the search box does not jump) and slots between whole rows of
cards: the first about 600px into the grid, then a screen and a bit apart, at most 18. When a search or region button
leaves few cards above a slot, that slot steps aside so two ads never meet. Pass holders and the kids view get none.
Tried on the live page in Chrome at desktop size: the top slot and all three grid slots filled with real ads. On a
390px frame the positions were right (17 grid slots, no sideways scroll); ads filling on a real phone was not tested.

## Merry Christmas languages hub: no site-wide code, ads start first (Dec 23 2026)

Matt: "make the page faster and make sure there is no shared code on it so it loads the ads faster".
`worker/src/lang-hub-lean.js`, last step of `siteDiet`, for /merry-christmas-in-different-languages only. The file's
header says what stays, what goes and how to switch it off (`LEAN_ON`). It is a keep list: new code injection does not
reach this page unless it is added to `KEEP`.

Two things held the ads back, and they apply to every other page too: Mediavine's tag sat below the outside stylesheets
in `<head>`, and Chrome holds an ordinary async script until the page is parsed. Here the ad code comes first and the
tag has `fetchPriority='high'`.

Measured in Chrome, phone size, 4x CPU slowdown, page as served against the new one (two runs each):

| | Before | After |
|---|---|---|
| Mediavine starts (its settings request) | 2.5 to 2.7 s | 0.4 to 0.5 s |
| Google's ad script requested | 3.0 to 3.1 s | 1.2 s |
| Page load event | 7.8 to 7.9 s | 4.5 to 5.0 s |
| JavaScript (unpacked) | 6.1 MB | 0.9 to 1.4 MB |
| HTML (unpacked) | 1,000 KB | 572 KB |

Same ad slots filled before and after on phone and computer sizes. Also checked: search, menus, language filter, cookie
choice, account link, pass holders (no Mediavine request), a Paris visitor.

## The 103 language pages: the same upgrade (Dec 23 2026, late evening)

Matt: "Now give each of the language pages the speed and ads upgrade". Every /merry-christmas/<language>:

- **Ads:** `mvLangPage` in `mediavine.js` adds a slot right under the "Hear it" card (275px kept for it), about 870 to
  1,190px down on a phone; the first one was at about 1,480px, under the table of contents. The slots before headings
  space themselves from it, so a page now has 6 or 7.
- **Speed:** `lang-hub-lean.js` covers these pages too (same keep list, same off switch).

French page, phone size, 4x CPU slowdown, two runs each: Mediavine's settings request 2.3 s to 0.5 to 0.6 s, load event
6.1 to 6.7 s down to 2.3 to 3.9 s, JavaScript 6.1 MB to 0.9 to 1.4 MB, layout shift 0.06 to 0. All 103 pages were opened at
390px with the new code: no script errors, no sideways scroll, no two slots within 600px, quiz and Hear it buttons there.
Real ads filled on the French and Japanese pages at phone and computer sizes.

**Trimmed the same night.** Matt: "remove all of these sections from all of the language pages": the events panel
(`#mc-events`), the Christmas Eve box, the book card and the Black Friday row, by `langPageTrim` in `lang-hub-lean.js`.
The posts in Squarespace still hold them. Pages are shorter, so they carry fewer ad slots.

## Launch day: AdSense off (Dec 18 2026)

Mediavine (Dec 18): "Looks like you're all set to launch your Mediavine ads. Feel free to remove any existing ads at
this point. Once this is complete, please clear your site's cache and let us know. We will check things over to make
sure you didn't miss anything, and then flip the switch on your new ads." They launch Monday to Friday, 9am to 3:30pm
Central. Matt: "Can you remove adsense on the site and clear cache and follow instructions?"

**One switch: `ADSENSE_OFF` in `worker/src/adsense-off.js`.** AdSense was in the Squarespace header, in seven modules
of the Worker, in the Christmas Live player ad, in shared script files that visitors keep for a year, and in code
outside this repo. Rather than edit each on a deadline, one step on every page the Worker serves (and on error pages)
turns all of it off:

- The two header blocks that only serve AdSense leave the page ("RTT ad speed-up v1", "RTT ad-blocking recovery v1"),
  with the header's loader line and any plain adsbygoogle.js script tag.
- A small script, first in `<head>`, makes sure Google's AdSense script and its consent library are never requested,
  whoever asks. The asking script gets an error, as with an ad blocker.
- Every AdSense `<ins>` is taken out as it appears. A display ad container (`aside.rtt-ad`) loses its "Advertisement"
  label and becomes a plain Mediavine slot that takes no room until Mediavine fills it. These are the places Jacob
  reviewed. Other AdSense wrappers are hidden. House ads (the book, gift guides) are untouched.
- The ad between videos in the Christmas Live player no longer shows (it only shows when AdSense's script is there).

**Checked before merge**, new code over the live pages in a test browser, scrolled to the bottom, at computer and
phone sizes: Our Story, Dogs on Trains, the events hub, Christmas train rides, a state events guide, a blog post,
Christmas Live, the homepage, train museums, a grief page, a gift guide and a 404. On every one: no request for
adsbygoogle.js or Google's consent library, no "Advertisement" label left showing, no empty ad box, no page error, the
same number of Mediavine slots as before, and Mediavine's own scripts still load.

**Still to do after launch has settled** (none of it blocks launch):
- Delete the AdSense code itself: the header blocks "RTT AdSense v3" and "RTT AdSense extras v1" need their placement
  code kept or moved (their containers are Mediavine's slots), the loaders in adspot, church-page, experiences,
  guide-page, hubads, museum-lean and trains, and `liveads.js`. Then `fcOnce`, then `adsense-off.js`.
- `ADS_OWN` in ads.txt still has our AdSense line. It is harmless with no AdSense on the page; empty it in the cleanup.
- The bare domain's ads.txt (see above) is still Matt's Cloudflare change.

To turn AdSense back on in an emergency: `ADSENSE_OFF = false`.

### Launch day, second pass (Dec 18, about noon)

Matt: "qa it one more time". A second check of 24 live pages, two from every section of the sitemap, plus the
Christmas Live player and the train rides page in Chrome, found no AdSense request anywhere and three things left
behind, fixed here:

- **Ride pages** (/christmas-train-rides/<state>/<ride>, 282 pages): the AdSense box in the page (.rtt-rp__feed) kept
  its "Advertisement" label over 120px of empty space. It and the drop-down ad boxes (.rtt-rp__ad) are now hidden.
- **City guides**: one ad container (rtt-ad--x) was reset by the site's own code after its ad was taken out, and kept
  150px of empty space. Any empty ad container that is not a house card now takes no room.
- **House cards on city guides** (the book, gift guide and Amazon cards that the site rotates into ad containers) had
  lost their own padding and border, because the container had been marked as an empty slot first. The slot styles
  now leave house cards alone.

Also: a display ad container that has only its label (its ad is filled later, near the screen) is converted to an
empty slot straight away, and an unknown wrapper that holds nothing but the label and the ad is hidden.

### Launch day, third pass: remnants in the page source, and old copies in other data centers (Dec 18, 12:11 PM)

Keyanna Mayfield at Mediavine, with a screenshot of the page source showing the header's "RTT AdSense v3" block: "Can
you also remove any additional remnants of Adsense scripts as well ... I'll continue forward in the meantime, but
please make sure to remove this then let me know."

Nothing was loading, but the old code was still in the source. Two changes:

1. **`asScrub`** (in `adsense-off.js`, run on every page) takes the remnants out of what is served: the
   `google-adsense-account` meta tag, Google's script address wherever it is written, the name of Google's ad class
   and queue (renamed "rttslot", so the header's placement code still makes its containers, which are Mediavine's
   slots, with an inert `<ins>` that the guard removes), our publisher id, and the word in HTML comments. The guard
   itself no longer spells any of those names. The code is still in Squarespace's header; it is rewritten on its way
   out. Deleting it at the source is the cleanup listed above.
2. **Old copies.** After a deploy, each Cloudflare data center serves the last copy of a page it built that day, once,
   while it rebuilds (`stale-deploy`). A data center that had not served a page since before AdSense came out still
   held a copy with AdSense in it. Seen in a test browser on two pages at about 12:20 PM: the AdSense script and ads
   loaded from such a copy. Copies built before `AS_SINCE` (1:00 PM Pacific, Dec 18) are no longer used for that.

Shared script files made by page builds before today (/rtt/s/) can still contain the old names. They are files, not
page source, nothing in them can load Google's script (the guard), and they fall out of use as pages rebuild.

After #1417 deployed, the live source of ten page types had none of the old names left, with three exceptions, fixed
in a fourth pass: Christmas Live (its player ad and banners are added after the scrub, so the page is now scrubbed once
more on its way out), the word in the comments of the header's inline scripts, and the name of Google's consent
library inside the guard's own block list.

### ads.txt is a redirect on both addresses (Dec 18, 12:38 PM)

Mediavine's dashboard showed "Ads.txt out of date" and recommends: "Add a 301 redirect from yoursite.com/ads.txt to
the URL below ... Set it on www and the bare domain both." With AdSense gone there is no line of our own to keep, so:

- **Bare domain** (https://rallytakesthetrain.com/ads.txt): a separate Cloudflare Worker, `rally-ads-txt` (route
  `*rallytakesthetrain.com/ads.txt`, not in this repo), answered with two Google lines. That was what the dashboard
  saw. Its code was changed in the Cloudflare dashboard to a 301 to Mediavine's file (version 38bdce02).
- **www**: this Worker now answers /ads.txt with a 301 to `ADS_MV_URL` instead of serving its hourly copy.
  `serveAdsTxt` and `ADS_OWN` stay in `mediavine.js`, unused, in case a line of our own is ever needed again.

### Launch day, last sweep (Dec 18, 12:47 PM)

Matt: "fix whatever else needs to be fixed". A scan of 104 pages that are linked on the site but not in the sitemap
found two more places:

- **The cart and account pages.** The Worker hands them straight to Squarespace and back, so they still carried the
  header's AdSense code, and the cart fetched Google's script early on every visit (one request, seen in a test
  browser). They now get the same step as every other page (`passOpenRes` in `index.js`).
- **Weekend pages** ("this weekend" pages are stored for days): stored copies had the first version of the guard from
  11:23 AM, and the later scrub had renamed the names inside it. `adsenseOff` now swaps an earlier guard for the
  current one.

The test runs on `main` that show as failed or cancelled this afternoon were GitHub checkout errors and newer pushes
cancelling older runs, not test failures.

## Christmas Live player: Mediavine between videos and under the player (Dec 18 2026, afternoon)

Matt: "we are now live with mediavine. i would like to integrate into christmas live ... mediavine said its good to
do. both desktop and phone", then "lets keep the video between ... make sure it is a mediavine ad between videos".

Two changes, neither touches the player's own code (the rally-social Worker's embed.js, not in this repo):

- **The card between videos is a Mediavine ad** (`worker/src/liveads.js`). The card only showed when AdSense's script
  was on the page, so since the morning it had not shown at all. It now holds one of the site's Mediavine slots
  (`aside.rtt-ad.rtt-ad--mv.mv-ad-slot`), which Mediavine's script fills and refreshes. One slot is kept for the whole
  visit to the player, so from the second card on the ad is already there. Still no card before the first video. If
  the slot is empty after 5 seconds the card closes itself; after two empty tries in a row no more cards show on that
  page view. No card on a player under 560px tall, so the ad is never cropped.
- **Mediavine's bottom banner stays in view under the player** (`worker/src/playerbar.js`). The player is a full
  screen layer above everything, so it used to cover the adhesion banner. While the player is open and the banner is
  docked at the bottom, the player now ends just above it, with a strip that says "Advertisement" and links to the
  pass. No banner (closed, blocked, a pass holder): the player is full height as before.

Tried on the live page in Chrome at 2016x1148 with the new code: Mediavine filled the card's slot in about 2 seconds,
the video under the card was paused and played again after "Next video", the second card had its ad at once (still
one slot), and the 728x90 banner showed under the player with the card centred above it. Not tried on a phone.

GA4: `live_ad_view`, `live_ad_continue` (as before), `live_player_bar_view {banner_height}`.
Off switches: `LA_ON` in liveads.js, `PB_ON` in playerbar.js.

`test/livebelow.test.mjs` was already failing on main before this change (the side banner markup moved); not touched here.

## Floating bars and Mediavine's bottom banner (Dec 18 2026, afternoon)

The site's floating bars read `--rtt-anch` (the bottom ad's height) from `<html>`. The watcher that writes it is in the
Squarespace header and only measures AdSense's anchor ad, so with Mediavine it stayed `0px` and the "Scroll down for the
live globe" pill on Christmas Live sat behind the banner on phones. `src/mv-anchor.js` (added by `mvInject`, every page
but the homepage) measures `.adhesion_wrapper` and writes `--rtt-anch` and `--rtt-anch-gap` (10px). On Christmas Live the
pill's base rule now adds both. Tests: `test/mvanchor.test.mjs`.

## Mediavine's privacy box could not be closed on phones (Dec 18, 1:59 PM)

Matt: "there is a weird cookie banner from media vine on mobile and i cant close it. can we put that behind ours or
disbale since we already hav eone?"

It is Mediavine's consent tool (consentmanager.net, `#cmpwrapper`): a "Privacy Choices" box for visitors in US states
with privacy laws (California among them) and a consent box in Europe. It is how Mediavine records the visitor's
choice for its ad partners, so it is not hidden or disabled here; whether it can be switched off, or ours retired in
its favour, is a question for Mediavine.

Why it could not be closed: our pop-ups mark the rest of the page "inert" while they are open. The gift guide pop-up
opens after 15 seconds and did that to Mediavine's box too. The box drew on top but took no taps. Reproduced in a
phone-sized test browser on the live page.

Fix (`worker/src/cmp-clear.js`, on every page): "inert" is taken off `#cmpwrapper` whenever a pop-up puts it on, and
the gift guide pop-up now waits while Mediavine's box is showing. Checked on the live page with the fix applied: with
our pop-up open, the box opens on top and "Save + Exit" closes it.

## On phones the bell is at the top right (Dec 19 2026)

Matt, the day after Mediavine's ads went live: "can we move the bell on mobile to the top right corner of the screen on
mobile under the header (or under the rail tip on city guides) it is interfereing iwth the ads so I need to move it up".

- Under 760px wide the bell (`.rtb`) gets the class `tp`: fixed at the top right, 48px, 8px under whatever is pinned to
  the top of the screen. `topMode()` in `bell.js` takes the lowest bottom edge of the cookie bar, the site header, a
  city guide's rail (`.rhj`) and the rail's tip while it shows (`.rhj__tip.is-on`), and follows them on a scroll.
- Its card opens downward from the bell, across the screen, instead of as a sheet at the bottom.
- Pages with the Invite a friend bar: the phone hub in Squarespace's header (rally-mobile-hub v12, not in this repo)
  hides the bell there and shows a copy of it inside the bar at the bottom. The bell's own styles now keep the real
  bell showing at the top and hide the copy, so no bell is left at the bottom. The hub script itself is unchanged.
- The code that lifted the bell above Google's AdSense anchor ad is gone (AdSense came out on Dec 18). Tablets and
  computers are unchanged: in the header on computers, bottom left and lifted above pinned bars in between.
- Checked on the live site at phone size with the new script, on a city guide, Our Story, the train rides page and a
  gift guide: top right under the header (under the rail on the guide), tappable, the card opens, no bell at the
  bottom. Not checked on a real phone.

### Polish, the same morning (Dec 19, 4:48 AM)

Matt: "you are an expert mobile designer. improve the bell positioning so it is perfect". A review at five phone sizes
(320x568, 390x664, 390x780, 430x739 and a phone on its side, 780x360) found these, all fixed:

- **Not lined up.** It sat 10px from the right edge. It is now 16px in (plus the notch's inset on a phone on its side),
  so its centre is on the centre of the menu button above it (350 against 351 at 390 wide).
- **It covered a control.** On the events hub and the train finder the "Pause the snow" button is in that corner at
  the top of the page, and the bell sat on it. At the top of a page the bell now sits just under any button or link
  already in its corner. Only at the top of the page, so it does not hop as links scroll past under it.
- **It covered the chat greeting's close button on short phones.** The chat widget keeps itself 300px off the bottom,
  which on a 568px tall screen reaches up to the bell. The bell is now under the greeting (z-index 99999990 against
  99999999) instead of over it; it is back in full once the greeting is closed. Its card still opens above everything.
- **A phone on its side.** Wide but short (under 520px tall), it was not treated as a phone, and the bottom-left bell
  ended up over the cookie bar at the top left. It takes the top right corner there too.
- **It jumped.** When a city guide's rail appears the bell now glides down (0.22s) instead of jumping, and it comes in
  from above, not from below.
- **The label** beside it can no longer run off the left edge of a narrow phone.
- **Experiences** still draws the old phone strip under its header (that page is built outside the main path); the
  bell sits under it there.

The script is 44,986 characters; the test's limit is 45,000.

### In the header on phones, and nothing pops out (Dec 19, 5:08 AM)

Matt, three answers in one message:

- Of the old phone strip still on Experiences: "strip it". `worker/src/experiences.js` now runs `stripAds` on its page
  (that page is built outside the main path, so `STRIP_ON = false` never reached it).
- "nothing should pop out on mobile it should just shake and make peope want to click it." On a phone no label slides
  out beside the bell any more (`.rtb.tp .rtb-tip{display:none}`). It shakes and pulses; its name stays on the button
  for screen readers. Cards have not opened by themselves since Dec 18.
- Of putting the bell inside the header row: "Let's do it and see how it works". On a phone the bell (40px) now sits in
  the header, between the search box and the menu button, 8px from each, level with the menu button (`.rtb.tp.ih`,
  placed by `topMode()` from the menu button's box). The search box gives up 46px (`html.rtb-ih`); the word "Search"
  still fits from 375px wide, and under that the box shows its icon only. Nothing on the page is covered, so the rules
  about the snow button, the chat greeting and the rail only matter in the fallback: when the phone header's menu
  button is not found, the bell is under the header as before. Its card opens just under the header.

Checked on the live site with the new script at 320, 360, 375, 390, 414 and 430 wide and on a phone on its side: bell
in the header, gaps of 8px (6px at 320), no sideways scroll, tappable, the card opens, no label. To undo the in-header
place only: make `ih` false in `topMode()`.

### Dec 19 2026, later: QA of the bell in the header (Matt: "qa it and make it perfect")

Checked on the live site after PR 1476 went out: 320, 360, 375, 390, 414 and 430 wide on the home page, a city guide,
the ride finder, Christmas Live, the events hub, a state post and the pass page; scrolled down and back up; the cookie
bar accepted (the header moves up 53px and the bell follows, still level with the menu button); the menu open (bell
hidden) and closed; the search panel open (it covers the bell); the bell's card opened and closed; a tablet (768) and a
computer (1440), which are unchanged. Three things were wrong and are fixed here:

- A tap outside the bell's card did nothing. The card now hangs from the bell like a menu, so a tap anywhere else on
  the page closes it (`close("outside")`); the X, the bell and Escape still do. The old swipe down to close is off while
  the card hangs from the header, because there a swipe scrolls the card.
- A phone on its side, 800px wide or more: the header's search is a round button right beside the menu there, and the
  bell sat on top of it. The bell now goes to the left of that button and the button keeps its size (`wide` in
  `topMode()`; `html.rtb-ih` is not set there).
- https://www.rallytakesthetrain.com/blog/christmas-train-ride-california was 515px wide on a 430px phone and scrolled
  sideways (so the bell sat partly off the screen). Nothing to do with the bell: the in-post ad slot inside the ride
  list (a grid) came out 0px wide because of the old ad style's `margin:34px auto`, and Mediavine's 300px ad hung off
  the right edge. The slot rule in `worker/src/adsense-off.js` now has no side margins and stretches. With it the page
  is 430 wide at 430, 390 at 390 and 320 at 320, and the ads sit inside the column.

Not a fault, for the next reader: an address that does not exist (a 404) opens the search panel by itself with the
last word of the address typed in. That is the 404 page working as built.

Still to look at, not changed here: on a phone on its side at 800px wide or more the header shows the computer's menu
and the phone's logo and buttons at the same time, overlapping. It was like that before the bell moved.

### Dec 19 2026, after PR 1482: Matt, "make it better"

PR 1482 checked live first: the sideways fix and the California post (430 wide at 430) are out. A page's first
request after a deploy can still be the copy from before it (`x-rtt-page: stale-deploy`); the next one is new.

- Tablets and phones on their side, 800 to 1099px wide, touch screens only: Squarespace showed its phone header and a
  second menu button on top of the computer header that `worker/src/headnav.js` puts there from 800px. Two logos, two
  search buttons, menu links under the logo, a header 201px tall. Both are hidden from 800px now; the header is the
  same 164px as on a computer of that width and "More" opens by a tap. This is an iPad held either way.
- A phone on its side at 800px or more therefore has the computer header and no menu button to sit beside. The bell
  goes at the end of the menu row, right after "More" (`wide` in `topMode()`), instead of under the header where the
  bottom ad covered it.
- The bell's card no longer runs under Mediavine's small video player (bottom left): `fit()` ends the card 10px above
  the first thing pinned over it, and the card scrolls inside. If that would leave under 200px the card is left whole.
- A tap on an ad never reaches the page, so the card stayed open. The page losing focus to a frame now closes it.

Tried on the live site with the new script and style at 320, 390, 740x360, 844x390, 932x430 (phones), 820x1180,
1024x768 and 1180x820 (touch tablets), and 820 and 1440 (computers, unchanged).


## Christmas Eve church pages and guides (Dec 21 2026)

Matt: "make sure media vine is installed with at least 5 ad placements on every christmas eve church page".

Until now these pages had no in-content slot at all: their boxes were `.cp-ad` (the New York design) or `.c2q-ad` (older pages),
which only held AdSense, and `adsense-off.js` hides both.

- **New York design** (church pages, city guides, the New York state page): `MV_SLOT` in `church-page.js`, an empty
  `aside.rtt-ad.rtt-ad--mv.mv-ad-slot`, placed by the server between sections. Church pages carry 5 to 7: after the video, after
  the times, after the story, after the notes, then around the checklist, directions and questions. Guides carry 5 to 10, one
  between each part of the day. Never two side by side, never inside a card or a closed section. The page's own box is the
  `mv-dual-edge` wrapper (900px).
- **Every other /churches and /christmas-eve-services page** (`EVE` in `MV_JS`): slots before headings, about 700px apart, then
  closer when that gives fewer than five.
- The phone's bar at the bottom of a church page now sits above Mediavine's bottom banner (`--rtt-anch`).

Slots are places Mediavine may use. How many it fills at once depends on its own density rules and the length of the page.
Check any page with `?test=placeholders`. Tests: `evefrompage.test.mjs`, `church.test.mjs`.

## Church update form (Dec 21 2026)

Matt: "make sure this page has ads on it, it is getting the most traffic" (/update-christmas-eve-service), set up like
the city guides. It had only the bottom banner. `mvChurchForm` in `worker/src/mediavine.js` adds two `mv-ad-slot`
containers to the served page: after the intro (with 275px kept so the form does not jump when the ad fills) and after
the questions. None inside the form. /add-christmas-eve-service uses the same template and is not changed.

## The Christmas Eve section (Dec 24 2026)

Matt: "remove the house ads across the entire christmas eve section of the site and make sure all pages are optimized for
mediavine in bulk". `worker/src/eve-ads.js` runs on every page `isEveSection` knows (about 21,400 pages, 49 folders), as it is served.

- Out: the Rally banner's loader, the house promos, book, Prime, Audible and gift cards (`MV_NOHOUSE`), the header's old
  AdSense v3 and extras placement code, and the Dec 20 "Christmas Eve services Mediavine slots" header script (two sets of slots met).
- The book reader moves from under the title to the foot of the page (`BOOK_LAST`).
- Slots are in the page, between whole sections or whole church cards: 5 to 10, widest spacing that still gives five. The heading
  script in `mediavine.js` tops up to 10 (`window.rttEve`) and never puts one straight after a title block.
- One slot sits straight under the night-sky banner on every page that has one (Matt, Dec 24: "between the section where the h1 /
  trees are and the section below"), with 275px kept for it (`rtt-eve-top`). Folder index pages and the add form have no banner.
- The banner is at most 1000px wide on a computer. It was as wide as the screen at a fixed height, which cropped the train away.
- On a computer the content sits in one `mv-dual-edge` wrapper, at most 1000px wide (860px on state and tradition pages).
- Fewer than five by nature: folder index pages with only a few posts, empty page 2s, and a few very short town lists.
- `/christmas-eve-services-near-me` has its own places (`nearMe`): its main parts, and inside the browse list and the A to Z of
  cities. 22 slots on a page about 77,000px tall on a phone; it had 4.
- `/add-christmas-eve-service` gets the update form's two slots (`mvChurchForm`), outside the form.
- Test: `node --no-warnings worker/test/eveads.test.mjs`.

### More ads, better spaced (Dec 24 2026, later)

Matt: "make the ad experience better so we show more ads". Every slot on a live church page was filling already; what held
ads back was the page. Most sections were folded, so five of a church page's ads sat 95px apart, and Mediavine fills by
the length of the page (about 30% of it on a phone).

- **Church pages and guides (New York design):** every section and question starts open. A guide's list of times has a slot
  after about seven rows, and its church cards after six (whole rows on a computer). A filter that hides rows hides the
  slots that would then meet (`GUIDE_JS`).
- **State, tradition and other pages (`eve-ads.js`):** questions start open; slots about 620px apart (it was 900), also
  between the questions and between the small groups of a long section; at most 36 a page (`EVE_MAX`, was 10).
- A short guide no longer gets a slot on each side of its jump links (they were 18px apart).

Measured at 390px on 23 US church pages and guides, before and after: page text 3,373px to 5,920px, the usual gap between
slots 164px to 606px, slots 8.5 to 9.4. Texas: 8 slots to 21, longest stretch without one 24,000px to 4,500px.

## Rally's live video on the languages pages (Dec 23 2026)

Dec 23 2026, late: on the languages hub and the language pages Rally's live video (`src/lang-live.js`) sits between the
hero and the top slot, so that slot is on screen while the video plays. The video leaves by itself at `LIVE_END`.

Dec 24 2026 (Matt): the Harry Potter box (`src/hp-box.js`) is in its place, in the same spot, on the hub and all 103 language pages. Its trailer
loads only after the page has loaded and the box is on screen. It leaves at `PASSPOP_END` (Feb 8 2027). docs/pass-popup.md

### No shared code on the Christmas Eve pages (Dec 24 2026)

Matt: "make sure these pages are loading fast so that we can serve ads ... make sure none are using shared code". The language pages'
keep list (`src/lang-hub-lean.js`) now runs on every `isEveSection` page (third argument of `langHubLean`, from `siteDiet`).

- Page code about 330 KB on average in a sample of 145 pages (it was 630 to 730 KB); outside scripts 21 or 22 before, 1 or 2 after (Google
  Analytics, and a church page's own file). About 4 MB of Squarespace scripts and the 412 KB `rtt-site-v1.js` no longer load.
- The ad code runs first in `<head>`, above the stylesheets, and Mediavine's tag is high priority.
- Gone with the shared code: the pop-ups, the email gate on outside links, the planner pill and bell, the Meta, TikTok and Tag Manager tags,
  the page-turning book reader (its cover stays). Pages not in English keep the footer translator (`rtt-ft-i18n`).
- `/christmas-eve-services-near-me` is still about 1.3 MB: that is its own list of every city.
- Not covered: the empty second pages of a few folders. Test: `langhublean`.


## Dec 24 2026: Rally's live card under the banner on Christmas Eve pages

Banner, slot (`rtt-eve-top`), live card, slot (`rtt-eve-top2`), page. The card is the languages hub's box (`src/lang-live.js`, `eveLive`),
written in the page's language (`LIVE_WORDS`, 15 languages) with a button for each of the six streams. It leaves by itself at `LIVE_END`,
with the slot under it. Folder index pages have no banner and no card. Later on Dec 24 the Harry Potter box took its place
(`src/hp-box.js`, words in `src/hp-words.js`), until Feb 8 2027. While someone watches in the card, the pop-up and the
church link's stream view stay away (`window.__lvOn`).

## No house ads on any page (Dec 29 2026)

Matt: "I want all house ads removed from the site and the cloudflare worker deleted", every slot to Mediavine.

- **The rally-house-ad banner** ("The picture book behind it all") took over the first ad slot (`aside.rtt-ad--ftop`) on
  English pages and folded the Mediavine ad in it to 0px. Its loader and style are in Squarespace's header ("Rally house
  ad, site-wide"). `SITE_DIET` (index.js) now leaves both out of every page, so the slot is Mediavine's again.
- **Also left out everywhere:** the Amazon, Prime, Audible and decor cards ("RTT book ads between events", footer), the
  Kindle+ and Prime cards on event and city pages ("RTT Black Friday top card", header) and the house promos.
- **Cards written in a page** become Mediavine slots (`mvNoHouse`), including the gift pick on event pages (`.rvx-gift`).
- **Licensed Polar Express rides** had their own copy of the banner, built from the same Worker
  (`/christmas-train-rides/polar-ad.js`). It is now a Mediavine slot; the trademark line stays.
- **Christmas Live:** the Audible and Prime cards after Matt's story are now a Mediavine slot (`rlg-mv0`).
- Not changed: pages with ads off on purpose (the homepage, /ad-free, kids pages, `MV_OFF_PATHS`) get no new slots.

**Order for deleting the `rally-house-ad` Worker:** merge, let it deploy, purge the cache, check live pages, delete the
Worker. Deleted first, English pages would keep an empty 344 to 600px gap at the top slot. `rtt-house-ad` is an unused
"Hello World" Worker. Then delete the "Rally house ad, site-wide" block from Squarespace's header, so a page served
without the Worker does not ask for a file that is gone.
