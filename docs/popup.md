# The email pop-up (v10, Dec 9 2026)

Matt asked for a pop-up that is "super genuine": the family's Christmas photo, "Hi, we're Matt and Kelsey", the story of
the book, the weekly Christmas events email and the four pages worth the most to the site. Then: photos in R2, the
visitor's city found automatically, mobile first, and "we can collapse and have them engage if they are interested".

## What a visitor sees (English pages)

1. **The bar.** After 6 seconds or a quarter of the page, a slim bar slides up at the bottom: the four faces, "Hi, we're
   Matt and Kelsey" and one line about where the visitor is ("14 Christmas events near San Diego this weekend"). It
   covers nothing and never locks the page. It sits above anything already pinned to the bottom (a Google anchor ad,
   the cookie line, the plan bar); the Christmas Live bell already steps up out of its way.
2. **The card**, only when the bar is tapped (or, on a computer, once a visit on exit intent, which converted best in
   v8). Phones get a bottom sheet (swipe the photo down or tap the arrow to tuck it away); computers get a panel in the
   bottom right corner. In order:
   - the family photo with "Hi, we're Matt and Kelsey, and these are our two kids, Holden and Clara";
   - the hello leads with the story (Dec 9, Matt: "lead with Rally Takes the Train started ... make it more
     authentic"): Kelsey's mom dreamed of a picture book about Rally and never got to write it; Kelsey wrote it in her
     memory and the site grew from it. Then why: parents and Christmas lovers sharing the book and helping families
     find the best Christmas events near them. "Read our story" opens /our-story;
   - Share Rally Takes the Train: "Share" opens the device's own share sheet (every app on the phone), plus text
     buttons for Facebook, X, Pinterest (with the family photo), WhatsApp, Email and Copy link. Each link is tagged
     utm_source=<network>&utm_medium=social&utm_campaign=popup_share; GA4 gets the recommended `share` event (method);
   - the email form: one field, because the city is already filled in ("Events near San Diego, CA · Change");
   - "This week near San Diego": three real events (this weekend first), the closest Christmas train (rides that book
     on the site, the commission rides, first; never a Polar Express ride) and Christmas Live videos filmed nearby;
   - the four ways in: the book on Amazon, Christmas trains, Christmas events, Christmas Live (plain text buttons;
     Matt, Dec 9: "make sure there are no emojis", "no icons just buttons"; the test fails on any emoji).
   - **Share my location** (in the form, and under the nearby list): the browser asks; the point goes to
     `/rtt/popup/near.json?lat=&lng=` (rounded to about 1 km, kept nowhere), which answers with the closest city in the
     events directory (`places`, any country) and what is on around that point. The form's city becomes theirs
     ("Encinitas, CA (your location)"), the list redraws, and "See all Christmas events near Encinitas" opens the event
     finder on that city (the events tile too). A "no" opens the city box. Leads carry `city_source` `gps` and
     `location_shared`.
3. **After signing up**: "You're on the list. Merry Christmas." with the same links right below. The whole site unlocks
   (the same keys as v8) and the $1 ad-free offer shows on the next page, as before. That offer ("Now lose the ads for
   $1", Squarespace footer block "RTT post-signup ad-free prompt v2") now also has "A gift for someone special" with a
   "Get the book on Amazon" button, added by the Worker inside the block's markup string (`afBook`).

"Not now" (the bar's X) snoozes it 3 days, then 10, then stops for good. Tucking the card away is not a "no": the bar
stays for the rest of the visit. Signed up already: nothing shows, but any `#christmas-alerts` link opens the card.
From Dec 23 the form is gone and the bar is a Merry Christmas with the links; from Dec 26 it is gone.

## Where things come from

| Part | Source |
|---|---|
| Script | `worker/src/popup/popup.js`, built into `popup-assets.js` by `node worker/scripts/build_popup.mjs`, served at `/rtt/popup.<hash>.js` (a year of cache, about 12 KB compressed), added to `<head>` of every page by `popupInject` (siteDiet) |
| Where the visitor is | `/rtt/popup/near.json`: Cloudflare's `request.cf` (city, region, country), the hub's `near.json` (events, trains; U.S.), the Christmas Live cities. One answer per visitor, private, 10 minutes. Nothing is stored |
| Photos | R2 bucket `rally-event-images`, key `popup/<name>`, served at `/rtt/popup/img/<name>`. A photo missing from R2 is copied there from `worker/assets/popup/` in this repo the first time it is asked for |
| Leads | The same Zapier hook and columns as v8, plus `city_source` (page, saved, ip, typed) and `geo_city`, `geo_region`, `geo_country`. `popup_copy` is `v10_family` |
| Analytics | GA4 property 557888753 (`G-XZGK9M350Q`), every event also in the dataLayer as `rxp_<name>` for GTM: `popup_peek_view`, `popup_open`, `popup_collapse`, `popup_dismiss`, `popup_story_open`, `popup_engage`, `popup_error`, `popup_city_change`, `popup_locate_ask`, `popup_locate` (result), `popup_link_click` (destination, placement, link_url), `popup_stay`, `adfree_offer_book_click`, and the key event `generate_popup_lead` (first lead per browser; later ones `popup_repeat_lead`); Meta `PopupView` and `Lead`; TikTok `SubmitForm`. Parameters use the property's existing custom dimensions where one fits (`engagement_type` = trigger, `lead_source`, `page_type`, `method`, `engaged`, `result`, `placement`, `store`), so only `popup_copy` and `city_source` need registering as new event-scoped dimensions |

## The old pop-up

v8 stays in Squarespace's footer code injection for the other languages. `popupGuard` adds one line after its
`'use strict'`: `if (window.__rxp10) return;`. v10 sets that flag only once it decides to run (an English page), so if
the v10 file ever fails to load, v8 runs exactly as before. `test/popup.test.mjs` checks the guard still fits the live
script on the pages CI saves.

## Changing it

Edit `popup.js`, run `node worker/scripts/build_popup.mjs`, then `node worker/test/popup.test.mjs`. New photos: add
them to `worker/assets/popup/` with a name `POPUP_IMG_NAMES` allows (or widen it); a changed photo needs a new name,
because R2 keeps the first copy and browsers keep it a year.
