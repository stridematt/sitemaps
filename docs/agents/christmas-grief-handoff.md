# Christmas grief handoff (session of Dec 17, 2026)

One working session with Matt on the grief side of the site, all on Dec 17, 2026 (times Pacific). It covered:

1. Kelsey's post [/blog/first-christmas-without-mom-or-dad](https://www.rallytakesthetrain.com/blog/first-christmas-without-mom-or-dad): rewritten with her own story, photos, SEO, Discover and schema.
2. A new hub, [/christmas-grief](https://www.rallytakesthetrain.com/christmas-grief), that every Christmas grief post links to.
3. The [/light-a-candle](https://www.rallytakesthetrain.com/light-a-candle) wall, moved from Thanksgiving to Christmas.
4. Four Worker and repo pull requests (header link, llms.txt twice, Mediavine).

Almost all of this lives in Squarespace and R2, not in this repo. This file is the map: what Matt asked for, what
shipped where, how to edit it, what was verified and what is still open.

## Where things live

| Thing | Where | How to change it |
|---|---|---|
| The hub page `/christmas-grief` (title "Christmas Grief", in the Not Linked group) | Squarespace page, one Code Block | Squarespace API (below). Reference copy of its HTML: [docs/grief/christmas-grief-hub.source.html](../grief/christmas-grief-hub.source.html) |
| Kelsey's post `/blog/first-christmas-without-mom-or-dad` | Squarespace blog post (collection `blog`) | Squarespace API, text-posts endpoint (below) |
| The Light a Candle page `/light-a-candle` | Squarespace page, one Code Block (75 KB: page, JSON-LD and script) | Squarespace API (below) |
| Candle storage, counts and moderation (`/__tg/candle`, `/__tg/wall`, `/__tg/hold`) | Dashboard Worker `rally-tg`, D1 database `rally-tg-counts` (table `names`) | Not changed this session. Read only. See "The candle wall" |
| Photos and share images | R2 bucket `rally-event-images`, folder `events/`, served by the `rtt-images` Worker at `https://www.rallytakesthetrain.com/img/events/<name>.jpg` (names must match `[a-z0-9-]+.jpg`) | Cloudflare dashboard, R2, Upload |
| Header link "Christmas Grief" | `worker/src/headnav.js` (`DECOR` slot) | PR #1400 |
| Mediavine slots on the hub | `worker/src/mediavine.js` (`LIST`, `data-mv-skip` rule) | PR #1402 |
| llms.txt entries | `tools/llms/template.md`, `llms.txt`, `llms-full.txt` | PRs #1399, #1401 |
| Share image for Light a Candle | [docs/grief/light-a-candle-share.py](../grief/light-a-candle-share.py) makes `light-a-candle-christmas-share.jpg` | Run with Pillow, upload to R2 and to the page's Social Image |

## How to edit the Squarespace pages (the method used all session)

Run in a Chrome tab on the admin domain `https://rally-takes-the-train-site.squarespace.com/config/...` (the site's
Squarespace sign in; if it bounces to login.squarespace.com, stop and ask Matt to sign in, never type a
password). Every call needs the header `x-csrf-token` set to the value of the `crumb` cookie.

- **Find a page id:** `GET /api/navigation`, walk the JSON for the item whose `urlId` is the slug (`christmas-grief`,
  `light-a-candle`), take its `collectionId`.
- **Read or write a page:** `GET` then `PUT /api/pages/by-collection-id/<collectionId>` with the whole object back. The
  Code Block HTML is at `regions[0].sections[0].fluidEngineContext.gridContents[0].content.value.value.html`. Set
  `.wysiwyg.source` to the same string when it exists.
- **Blog posts:** `GET`/`PUT /api/content/blogs/<blogCollectionId>/text-posts/<postId>`. The body HTML is at
  `body.layout.rows[0].columns[0].blocks[0].value.html` (plus `.wysiwyg.source`). Post ids come from
  `/blog?format=json` (page with `offset`).
- **Change text safely:** replace exact strings and refuse to save unless each one matches exactly once (an answer
  that also appears in the JSON-LD will match twice: replace only the copy before `<script type="application/ld+json">`).
- **JSON-LD:** each page keeps one `<script type="application/ld+json">` with an `@graph` inside the Code Block. Parse
  it, edit the object, re-serialize with `JSON.stringify(data).replace(/<\//g,'<\\/')`, put it back.
- **SEO title and description, Social Image:** only in the UI. Pages, hover the page, gear (Page settings), then the
  SEO tab or the Social Image tab (the image goes in through the hidden file input). Click Save.
- **Fluid Engine height:** the hub was copied from a page with 1,240 grid rows, which left about 36,000 px of blank
  space. Fixed by setting `fluidEngineContext.gridSettings.breakpointSettings.desktop.rows = 8` and the block's
  `layout.desktop.end.y = 7`. Check both if the bottom of the page ever goes blank again.
- **Check the live page with a cache-busting query** (`?nc=<anything>`). The plain URL can be cached at Cloudflare; a
  custom purge by URL is under Caching, Configuration, Custom Purge.
- The Chrome tool hides results that contain cookies or query strings; return counts or short cleaned strings.
- Shell `curl` to the site returns 403 ("Boop. Rally says you're not welcome here."). Read the site through the browser.

## 1. Kelsey's first Christmas post

Matt asked for interview questions for Kelsey, then relayed her answers. He approved quoting her ("yes you can quote
kelsey"), naming her brother Eric, and keeping the wine line ("keep the wine").

- **Story added** in her words: Christmas 2021 with her brother Eric, her dad, Matt, Holden, Rally and Piper; Eric making
  the au jus alone; the empty chair and removing the extra chairs; her dad heartbroken; keeping Christmas for Holden;
  her mom's quirky stockings; South Coast Plaza on Black Friday; "Eric still makes the au jus." Footer credit:
  "Written by Kelsey Lizee Cecil for".
- **SEO:** H1 "First Christmas Without Mom or Dad: What Got Me Through, and a Plan for Yours"; title "First Christmas
  Without Mom or Dad: How to Get Through It"; description "Facing your first Christmas without Mom or Dad? From
  someone who lived it: what helped, how to plan the hardest hours, the empty chair, and your kids."
- **House ads removed** on this post only (a `<style>` hides `.rtt-house-ad` and `aside.rtt-pf`).
- **Photos (R2):** `grief-eric-kelsey-holden-christmas-2021.jpg` plus `-16x9`, `-4x3`, `-1x1`;
  `grief-christmas-prime-rib-2021.jpg`, `grief-matt-and-tom-christmas-2021.jpg`, `grief-holden-and-piper-christmas-2021.jpg`.
  Book photos removed. Featured image is the Eric, Kelsey and Holden photo; Social Image is its 16x9.
- **Schema:** BlogPosting with Kelsey as a Person author (`/#kelsey`, sameAs Wikidata and Amazon author page), image
  16x9, 4x3 and 1x1, thumbnailUrl 1x1, associatedMedia for the 3 other photos, mentions Debra Kay Lizee and Thomas
  Lizee, ImageObjects with license `/terms-of-use` and creditText Kelsey Lizee Cecil. Dates set to the day:
  `datePublished` and `dateModified` 2026-12-17T10:45:00-08:00, Squarespace publish date 2026-12-17 18:45 UTC.
- **llms.txt:** PR #1399 (merged).
- Matt's memory note says this post is the exception to the grief library rules (Kelsey quotes and family photos allowed).

## 2. The hub, /christmas-grief

Matt: "I want to create a new Christma Grief Hub that is a page andthen connect all of the christmas grief articles to
it so we can pass authority to them properly." He rated the first card design "1/10" and later said it was "too plain
and text heavy" with "a huge blank space at the bottom", so it was redesigned twice. The CSS uses `.cgx-` classes.

### Page, top to bottom

1. **Hero** (night blue): breadcrumb, H1 "Christmas grief, and how to get through the season after your mom or dad
   dies", then **Kelsey's letter** (four paragraphs in her words, signed "Kelsey Lizée Cecil", `id="our-story"`; Matt:
   "i think this belongs in the hero"), jump links, and her YouTube Short "The story behind the story."
   (`CWawlPT39r0`, youtube-nocookie, sticky beside the letter on desktop).
2. **"What do you need right now?"** picker (`#right-now`): four buttons, each opens three guides.
   - Dreading Christmas Eve: things-to-do-on-christmas-when-grieving, first-christmas-without-mom-or-dad, holiday-grief-triggers.
   - Little kids: parenting-through-grief-at-christmas, explaining-death-to-children-at-christmas, child-grief-first-christmas-after-death.
   - Alone: christmas-alone-after-losing-parents, alone-at-christmas-after-losing-family, no-home-to-go-home-to.
   - Don't want to celebrate: not-wanting-to-celebrate-christmas, holiday-grief-boundaries, dealing-with-grief-during-holidays.
3. **The definition paragraph** `.cgx-lede` ("Christmas grief is the heavy, often surprising sadness..."), kept for search and AI.
4. **"Why Christmas grief hits so hard"** (`#why-christmas-hurts`): rewritten in Kelsey's voice from her own facts after
   Matt said the first version "feels super ai". First paragraph shows; the other three sit in a `<details>` ("Read the
   rest of Kelsey's story" / "Show less"). Includes Matt's line: the grief "doesn't get easier. It just gets more
   manageable. It becomes part of your life, the same way your parents always will be."
5. **"Christmas week, one candle at a time"** (`#week`): five candles (Dec 21, 24, 25, 26, 31) that light one by one as
   the visitor scrolls (`.cgx-taper`, class `is-lit`, flicker keyframes `cgxflick`; reduced motion respected). Copy in
   Kelsey's voice; Christmas Day says "My brother still makes the au jus."
6. **Light a candle band** (`#light-a-candle`, `data-mv-skip`): chips Mom, Dad, Grandma, Grandpa, a name box, "Add this
   name to the Wall of Remembrance" (checked), button. Posts to `/__tg/candle` exactly like the wall page
   (`{name, lang:'en', src:'wall'}`), shows the count from `/__tg/wall`, links to `/light-a-candle#rtc-wh`.
7. **"If you only read three things this December"** (`#start`): three cards with family photos.
8. **Shelves:** The day itself, Missing Mom missing Dad, Traditions and decorations, With kids, Finding light again.
   Each has a family photo and a description Matt wrote (except Finding light again, still the first draft).
9. **"Know someone missing a parent this Christmas?"** (`#send-this`): pre-written message, Send a text (hidden on
   computers), Send an email, Copy the link, native share.
10. **Crisis box** (`#support`, `data-mv-skip`, 988), FAQ (8 Q&As, `#faq`), more links.

### Photos on the hub (all in R2 `events/`, 1200x900 unless noted)

| Spot | File (Matt picked each by file name) |
|---|---|
| First Christmas card | `grief-hub-first-christmas-2021-table.jpg` (Kelsey and baby Holden, 2021) |
| When everyone seems happy card | `grief-hub-christmas-dinner-table-family.jpg` |
| Don't want to celebrate card | `grief-hub-kitchen-christmas-breakfast.jpg` (cropped to leave out a T-shirt slogan) |
| The day itself | `grief-hub-christmas-morning-family.jpg` |
| Missing Mom, missing Dad | `grief-hub-rally-under-christmas-tree.jpg` |
| Traditions and decorations | `grief-hub-gingerbread-house-tradition.jpg` |
| With kids | `grief-hub-kelsey-kids-christmas.jpg` |
| Finding light again | `grief-hub-family-golf-cart-christmas.jpg` |
| Featured, Social Image and schema main image | `grief-hub-first-christmas-2021-16x9.jpg` (1600x900), `-4x3` (1600x1200), `-1x1` (1200x1200) |

Matt chose the 2021 photo of Kelsey and Holden as the featured and Discover image ("make it this photo for featured
photo and for discover"). That overrides, for this hub only, the grief library rule that featured and social images
are tunnel paintings. Unused but uploaded: `grief-hub-art-*.jpg` (book watercolors), `christmas-grief-hub-16x9/4x3/1x1.jpg`
(tunnel painting set), `christmas-grief-hub-photo-*.jpg` (dinner table set).

### Schema on the hub (one `@graph`)

CollectionPage `#webpage` (author Kelsey, speakable `.cgx-lede`, `#our-story`, `#why-christmas-hurts`; image array
16x9, 4x3, 1x1; thumbnailUrl 1x1; `video`; `associatedMedia` = the video plus 8 photo ImageObjects; mentions Debra Kay
Lizée and Thomas Lizée; `dateModified` 2026-12-17T13:35:00-08:00), ImageObject `#image` (the 2021 photo, credit Kelsey,
license `/terms-of-use`), ItemList `#list` (37 guides), BreadcrumbList (Home, Losing a Parent, Holidays Without
Parents, Christmas Grief), FAQPage `#faq` (8, text matches the page exactly), VideoObject `#video` (name "The story
behind the story.", uploadDate 2026-11-02T06:28:22-08:00, duration PT23S), ImageObjects `#photo-1` to `#photo-8`.

The live Code Block has real post titles where the reference copy has `{{T:slug}}` placeholders, and the live copy
holds the JSON-LD block, which the reference copy does not. Treat the live page as the source of truth.

### Interlinking

- All 37 Christmas grief posts carry one in-body sentence linking to `/christmas-grief`, after the `rtt-post__lede`
  paragraph, 19 anchor variants used at most twice each. The Christmas Live story has it as a closing line instead.
- Every one of those posts lists the hub in `BlogPosting.isPartOf`; the 14 posts under Holidays Without Parents also
  have a "Christmas Grief" level in their BreadcrumbList.
- `/holidays-without-parents` and `/losing-a-parent` link to the hub in body copy.
- The site header links it on every page (PR #1400, replacing "Decorating?"). `/light-a-candle` links it twice.

### Ads

Mediavine slots (PR #1402): the hub is on `LIST`, so slots go before headings and stay empty until launch. Sections
marked `data-mv-skip` (crisis box, candle band) never get a slot in front of them. Verified live: 3 empty slots.

## 3. The candle wall, /light-a-candle

Matt: "update the light candle to christmas", then "title, adescription, should be for someone you miss tis christmas",
then "make the seo better".

- **SEO title** "Light a Candle Online for Someone You Miss This Christmas"; **description** (143 characters) "Missing
  someone this Christmas? Light a free virtual candle for your mom, dad or anyone you miss and add their name to our
  Wall of Remembrance."; **Social Image** `light-a-candle-christmas-share.jpg` (1200x630, also in R2; the old one had
  autumn leaves).
- **Page:** eyebrow "Christmas 2026 · A wall of remembrance"; H1 "Light a candle for someone you miss this Christmas";
  H2s "How to light a virtual candle online", "Ways to remember someone you miss at Christmas" (the old Thanksgiving
  section `#rtc-tgs`, rewritten), "Questions about lighting a candle online". Reading list: "Christmas and the
  holidays" opens first with the hub on top (33 links); "Grief at Thanksgiving" kept, closed, lower down.
- **FAQ:** 11 questions. The two holiday ones now say Christmas; added "What is a Blue Christmas or Longest Night
  service?" and "Can I light a candle for a pet who died at Christmas?". JSON-LD matches exactly; WebPage now has
  `about` Christmas, image and primaryImageOfPage set to the share image, dateModified 2026-12-17T14:10:00-08:00.
- **Date logic:** the page script has `season()` (Thanksgiving until Nov 29, Christmas Nov 30 to Dec 26, New Year to
  Jan 1). A block used to swap in generic wording and hide `#rtc-tgs` whenever it was not Thanksgiving. It now reads
  `if(season()!=='This Christmas')`, so the Christmas wording shows through Dec 26 and the generic wording after.
  **Next November** this needs the reverse: Thanksgiving copy in `#rtc-tgs` and the condition back to
  `'This Thanksgiving'` (the Thanksgiving guides are still in the closed reading group).

### The candle wall (rally-tg, not changed)

`POST /__tg/candle` requires an Origin of `https://www.rallytakesthetrain.com`. A name is cleaned (40 characters,
"for" and "in memory of" stripped), checked by rules (no digits, symbols, links, emoji, more than five words), then by
Workers AI. It returns `status` `approved` or `review` and the new `id`. Approved names appear on the wall at
`/light-a-candle#c-<id>`. Rows are in D1 `rally-tg-counts`, table `names` (id, ts, lang, raw, display, status,
reason). Matt's test candle "Sam" (id 52) was approved. A name with numbers ("Forever 18") is rejected by the rules.

## Pull requests from the session (all merged by Matt)

| PR | What |
|---|---|
| #1399 | llms.txt: Kelsey's post title and description |
| #1400 | Header: "Christmas Grief" (to `/christmas-grief`) replaces "Decorating?"; GA4 event `nav_christmas_grief_click` |
| #1401 | llms.txt: the hub entry, after Holidays Without Parents |
| #1402 | Mediavine: hub on `LIST`; no slot before `data-mv-skip` sections |

## Analytics events added (GA4, via `gtag` when present)

`grief_hub_need` (picker button, `need`), `grief_hub_need_click` (picker link), `hub_candle_lit` (`named`, `feed`),
`share` (`method` sms, email, copy or native; `content_type` christmas_grief_hub), `nav_christmas_grief_click`.
`share` is not marked as a key event (the property is at its limit); Matt decides.

## Verified at the end of the session

- Hub: all three JSON-LD blocks parse; every image in the schema loads at full size; speakable selectors exist; FAQ
  text matches; robots `max-image-preview:large`; LCP about 1.1 s, CLS 0.069; fits a 390 px screen.
- Hub in `sitemap1.xml` and in the live llms.txt (checked 21:55).
- Light a Candle: title, description, Social Image and schema image live; 11 of 11 FAQ answers match; 7 new links 200.

## Open items

1. **Kelsey reads the hub and the wall page.** The letter, "Why Christmas grief hits so hard", the candle timeline and
   "My brother still makes the au jus" are in her voice. The hub alt text names "Matt, Kelsey, their kids and extended
   family" on the dinner table photo; confirm who is in it.
2. **Copy that still reads like a first draft:** the "Finding light again" description, the three card descriptions
   under "If you only read three things", and the 8 FAQ answers on the hub. If the FAQ answers change, change the
   FAQPage JSON-LD to match exactly.
3. **Indexing:** never request indexing in Search Console (repo rule). The hub is in the sitemap and linked from every
   page; the site's IndexNow tool can send it to Bing.
4. **Old share previews:** Facebook and others may show the old Thanksgiving or painting images for pages shared
   before today until they recrawl.
5. **Next Thanksgiving:** see the date logic note above for `/light-a-candle`.
