# FareHarbor ride pages: page by page QA log

Started December 7, 2026. Each of the 64 FareHarbor Christmas train ride pages is opened live, one at a time, at
phone size (390x844) in a real browser, checked against the checklist below, and fixed in this PR before moving on.
Every page adds what it taught to "Lessons", and every later page is checked for those too.

How a page is checked (live, gently: one page at a time, never a burst, because the site's Cloudflare rate limit
answers fast bursts with a security check and HTTP 429):
1. Schema: every JSON-LD block parses; the Event has name, dates, location, image, offers; video, image, FAQ,
   breadcrumb and step-by-step entries are complete; no undefined, NaN or unfilled {year}/{from}.
2. Photos: every photo on the page loads (R2 or the repo fallback); the hero is a real Christmas photo of this train.
3. Booking: every FareHarbor link carries the referral (asn=fhdn); prices and the from price are honest.
4. Features: share menu, day and time picker, add to calendar, photo viewer, video, sticky ticket bar.
5. Phone layout and accessibility: no sideways scroll; one h1; alt text; tap targets 24px or larger; the
   automated accessibility check (WCAG 2.2 AA) runs locally on the same page before each PR push.
6. Copy: title, description, lede, seat cards and steps read right for this ride, with no stale dates.

## Lessons (grow with every page)
- L1 (Dec 7, before this log): the steps' source link must use the referral booking link, not the bare listing.
- L2 (Dec 7): Add to calendar must work when a railroad lists days but no times (all day event).
- L3 (Dec 7): a story photo's schema image must use a size that exists (`max` or 1280).
- L4 (Dec 7): never load pages in a burst; the site's Cloudflare rate limit shows "Just a moment" and 429s.

- L5 (page 1): check live, with the site's own overlays on: the "Add to plan" bar (.rpl-bar, z-index 2147482000) sat
  exactly on top of the ride's sticky "Get tickets" bar on phones, so the ticket bar was invisible on every ride page.
  Local renders do not include that bar, so only the live check caught it.
- L6 (page 1): the site's email pop-up (#rxp, Squarespace code injection) opens over ride pages on phones after 60%
  scroll; hide it only inside the check (CSS on the test tab), never by clicking it, and judge the page under it.
- L7 (page 2): photos the railroad shares can carry a photographer's mark (Van Buren: Alex Holtby Photography).
  Name the photographer: a photo can now carry `by`, shown as "Photo: <by> for <railroad>" and used as the
  ImageObject creator. Check every hero and gallery photo for a mark.
- L8 (page 2): story questions written before the season can name dates that have now passed (Van Buren's Breakfast
  with Santa on Dec 6, evening trains on Dec 3 to 6). Read every answer against today's date and the schedule.
- L9 (page 3): a FareHarbor calendar lists days with no departures (Willits Dec 7 to 10, 14 to 16, 24, 25). Those
  were treated as running days, so the page said "Runs today" and "next train Mon Dec 7" when the next train was Fri
  Dec 11. Days without times are now dropped wherever some days have times (worker and build). Check the hero chips
  and the description's "next train" against the picker on every page.
- L10 (page 3): the "Santa on board" chip comes from the research flag, not the story. Check it against the story and
  listing; a status.json entry can now set `santa` to correct it.
- L11 (page 5): a season that runs into January read "Dec 4 to Jan 11, 2026" in the search description. The span
  now names the end year when it differs ("Dec 4 to Jan 11, 2027"). Check every description's year.
- L12 (page 5): photos the railroad captioned in the image itself (a text box burned into the photo) need cropping,
  and a recropped photo needs a NEW file name: photos are copied into R2 and cached at the edge for 30 days, so a
  file replaced under the same name would keep serving the old picture.
- L13 (page 6): the picker, the hero price strip and the sticky bar each had their own "from" price and did not use
  the honest from price (trFromPrice), so Thomaston showed "from $74.20" for two coach seats sold together. When the
  cheapest seats are pairs or pods, no per-seat from price is shown anywhere; the picker now uses trFromPrice.
- L14 (page 6): story answers quoted last year's prices without fees ($70 pair) while the listing now shows $74.20
  with fees. Compare every price in the questions with the seat cards.
- L15 (page 7, the big one): round 2 saved its new photos under round 1's file names (`<ride>-1` and so on). R2 and
  the edge had already stored round 1's pictures under those names and never refetch, so live pages showed round 1's
  pictures with round 2's alt text and captions (Northern Lights: the hero showed the station, the alt said the
  locomotive in snow). Every ride photo, share image and seat photo moved to new names (`<ride>-v2-<n>`), 434 names
  and 1,547 files. Rule written into the code: a file name is never reused for a different picture.
- L16 (page 7): late in the day the picker opened on "today" even when all of today's departures had left, so every
  time was greyed out and Add to calendar had nothing to add. Today now drops out after its last departure.
- L17 (page 17): judge the hero as it is cropped on a phone, not the full photo. Kentucky's evening hero showed a
  conductor's back; the photo of Santa and Mrs. Claus at the car door now leads, with a new share image under a new
  name (L12).
- L18 (page 19): when a lede is rewritten (round 2 updated Versailles to sold out), the questions can still say the
  opposite ("Almost. One seat remained"). Read the lede and every answer together for agreement.
- L19 (page 23): after the rename to `-v2` names, the first visit to each page fetches its hero from GitHub before
  R2 has a copy, so the hero shows a second late on that first visit (seen on several pages). It is one slow load
  per photo, then R2 and the edge serve it. Not warmed in bulk, because a burst of requests trips the site's
  rate limit (L4).
- L20 (page 24): a round 2 lede can be newer than the page's own calendar data. Gulfport's lede (December 7 listing
  check) said every night was open plus a new December 22; the picker (December 4 check) still marked three nights
  sold out. When they disagree, update the calendar data (schedules.json and status.json) from the newer check.
- L21 (page 25): a search title built only from the top query can leave out the place ("Christmas Train
  Mississippi 2026: From $25"). Every title should name the town or the ride as well as the query words.
- L22 (page 25): when the story and the calendar data disagree on a date and neither check is clearly newer, read
  the booking calendar itself in the Claude browser (the listing page, never FareHarbor's API).
- L23 (page 30): a status entry can say "no online seats on December 19" in its ticket line while carrying no
  `sold_dates`, so the picker never marks that day. Swept every FareHarbor ride: Parrish, Milford, Romney and
  Winnsboro (day) had the same gap; their sold dates are now set.
- L24 (page 30, correcting page 10): every claim about availability must name the check it came from. Page 10's
  Parrish fix said the December 7 check showed seats every evening; no December 7 availability check exists for
  Parrish. Corrected to the December 4 check (all evenings but December 19).
- L25 (Matt, page 33): in the photo viewer, photos after the first did not show. The files exist, but a photo not in
  R2 yet is fetched from GitHub on its first request, and when many are asked for at once (the viewer and the
  gallery after the v2 renames) GitHub can refuse, the page gets a 404, and nothing is copied to R2. Fix: every
  ride's photo files are now copied into R2 ahead of time: `/christmas-train-rides/photos/warm/<ride id>` copies
  any missing file and reports what is in R2, and each ride page does the same in the background once a day. A
  missing photo is no longer cached as a 404 for five minutes.
- L26 (page 40): a seat card with adult and child prices shows "child 3 to 12" unless the card sets `child_ages`;
  New Freedom's note said 2 to 12 while every card said 3 to 12. Check the child ages on the cards against the note
  and the listing. Sweep: Santa Cruz and Utica had the same mismatch (listing: children 2 to 12); fixed.
- L27 (page 43, correcting the L23 sweep): before marking a day sold from an old ticket line, look for a newer
  check. The sweep marked Winnsboro's December 12 sold from the December 4 line, but the December 7 check (in the
  lede) found tickets on sale for December 12 and 19. Reverted. Parrish, Milford and Romney have no newer check.
- L28 (page 46): FareHarbor item numbers in a source list can point at a different product. The dinner train's
  "December 5, 6, 7, 12, 13, 14" came from item 275421, which is the Valentine's Dinner Train (February 5 to 14).
  Confirm the item's own title on the booking page before taking dates from it.
- L29 (page 47): two pages must not lead with the same photo. The Holiday Lights Train had the North Pole Limited's
  hero; a sweep of all 64 heroes found two more pairs (New Haven brunch and evening, Thomaston lights and Santa).
  Each second page now leads with its own photo and a new share image.
- L30 (page 51): the build's sold-out rule treated "unavailable" as "available", so a ticket line reading "Sold out:
  ... was unavailable" would not mark the ride sold out. Fixed in build_trains.py with a lookbehind. Knoxville's new
  line had the same words.
- L31 (page 54): a show time and a train time for the same event are one departure. Utica's calendar data had both
  (4:30 and 5:00, 7:00 and 7:30), doubling the picker. The booking calendar sells the show times only.

## Pages

### 1. Springdale, Holiday Express Pajama Train (reference page)
https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express-pajama-train-springdale
- Schema: 3 JSON-LD blocks parse; 11 Event nodes (season plus departures) with image, offers and location; VideoObject
  complete; no placeholders. Pass.
- Photos: hero (Santa at the depot) and all 8 photo files load. Pass.
- Booking: every FareHarbor link has the referral. Title "Springdale Holiday Express Pajama Train 2026: From $17.50".
- Layout: no sideways scroll at 390; one h1. Picker, seat carousel and steps look right.
- **Fixed:** on phones the site's "Add to plan" bar covered the ride's "Get tickets" bar completely. The ticket bar
  now measures the plan bar and sits just above it (`adOff` in worker/src/trains.js), and the page's bottom padding
  grows to match so nothing is hidden. Applies to every ride page.
- **Needs Matt:** the email pop-up opens over ride pages on phones after 60% scroll (and the cookie banner covers both
  bars until answered). On a page whose job is to sell a train ticket, consider adding ride pages to the pop-up's
  `skip` list in Squarespace Code Injection.

### 2. Van Buren, Holiday Express Pajama Train
https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express-pajama-train-van-buren
- Schema, photos (7 load), referral links, one h1, no sideways scroll: pass. Title "Van Buren Christmas Train 2026:
  Holiday Express From $21.50". Steps' source now says "booking page" with the referral (#681 is live).
- **Fixed:** two photos carry the mark "Alex Holtby Photography"; they now credit him ("Photo: Alex Holtby
  Photography for Arkansas & Missouri Railroad") in the caption and in the ImageObject creator.
- **Fixed:** two answers named past dates: Breakfast with Santa (Dec 6) now says it is over for 2026, and "Which
  trains run after dark" now lists only what is still to come (Dec 7 at 5:30 pm, Dec 8 at 6:00 pm, from the schedule).
- Noted: the lede says December 3 to 9 while the schedule data starts December 4; the railroad's dates are
  December 3 to 9 in the story's sources, and the schedule's first day only matters for past dates now.

### 3. Willits, Skunk Train to Mr. Skunk's giant Christmas tree
https://www.rallytakesthetrain.com/christmas-train-rides/california/skunk-train-to-mr-skunks-giant-christmas-tree-willits
- Schema, 10 photos, video, referral links, one h1, no sideways scroll: pass. Title "Willits Christmas Train 2026:
  Mr. Skunk, From $89.45". Photos checked by eye: no marks, all Christmas.
- **Fixed:** "Runs today" and "next train Mon Dec 7" were wrong (no trains Dec 7 to 10); the description now says
  "next train Fri Dec 11". Same fix for Noblesville and Monticello, the other rides with empty calendar days.
- **Fixed:** the "Santa on board" chip; the ride is built around Mr. Skunk and the listing promises a visit with
  Mr. Skunk, not Santa (status.json `santa: false`).
- **Fixed:** "When does it run" listed Dec 3 to 6 (past) and Dec 15 to 16 (no trains); it now lists what is still
  to come from the calendar: Dec 11 to 13, 17 to 23 and 26 to 31.

### 4. Rancho Cordova, Santa Train (Sacramento Valley Live Steamers)
https://www.rallytakesthetrain.com/christmas-train-rides/california/santa-train-rancho-cordova
- Schema, photo, referral links, one h1, no sideways scroll, chips ("This weekend", "Santa on board"), next train
  (Sat Dec 12) and picker (21 departures on 2 days): pass. Title "Rancho Cordova Santa Train 2026: From $12.72".
- One photo only: the club's site has nothing 800px or wider (noted in round 2). No photographer mark.
- **Fixed (L8):** "When is it" still listed December 5 and 6; it now says the last two days are December 12 and 13.

### 5. Leadville, Holiday Express
https://www.rallytakesthetrain.com/christmas-train-rides/colorado/holiday-express-leadville
- Schema, 11 photos, video, referral links, one h1, no sideways scroll, chips and next train (Mon Dec 7, two
  departures): pass. Title "Leadville Holiday Express Train 2026: From $71.60".
- **Fixed (code, every ride):** description said "Dec 4 to Jan 11, 2026"; now "Dec 4 to Jan 11, 2027".
- **Fixed:** the Lounge Car photo (also the Lounge Car seat card photo) had the railroad's caption printed in a red
  box across the bottom; cropped off and saved as a new file (co-leadville-7b) so R2 serves the new crop.

### 6. Thomaston, Santa Express (Railroad Museum of New England)
https://www.rallytakesthetrain.com/christmas-train-rides/connecticut/santa-express-thomaston
- Schema, 13 photos, referral links, one h1, no sideways scroll, next train Fri Dec 11: pass. Title "Thomaston
  Santa Express Train 2026" (no from price, correct since the cheapest seats are pairs). No photographer marks; the
  one photo with a child shows Santa as the main subject.
- **Fixed (code):** picker, hero strip and sticky bar said "from $74.20", which buys two coach seats. They now show
  no per-seat price when the cheapest seats are sold in pairs or pods.
- **Fixed:** lede and three answers listed December 4 to 6 (past); now only dates still to come.
- **Fixed:** price answers used pre-fee prices ($70 pair, $80 lounge, $140 pods, $1,600 car); now the booking page's
  prices with fees ($74.20, $84.80, $111.30, $148.40, $1,696).

### 7. Thomaston, Northern Lights Limited
https://www.rallytakesthetrain.com/christmas-train-rides/connecticut/northern-lights-limited-thomaston
- Schema, 10 photos, video, referral links, one h1, no sideways scroll, next train Thu Dec 10: pass. Title
  "Thomaston Christmas Train 2026: Northern Lights".
- **Fixed (every ride, L15):** the hero showed a different picture from its alt text, because R2 was serving round
  1's file under a reused name. All ride photos renamed so R2 and the edge fetch the right pictures.
- **Fixed (every ride, L16):** the picker no longer opens on a day whose departures have all left (found by the
  local check on Elizabethtown at 6 pm Eastern).
- **Fixed:** lede and four answers named December 3 to 6 (past) and pre-fee prices ($70 pair, $1,600 car, an early
  bird price that ended July 31); now dates still to come and the booking page's prices with fees.
- All 64 pages re-rendered and re-checked locally after the renames: 64 of 64 pass.

### 8. Wilmington, Santa Claus Special (Wilmington & Western)
https://www.rallytakesthetrain.com/christmas-train-rides/delaware/santa-claus-special-wilmington
- Schema, 7 photos, referral links, one h1, no sideways scroll, next train Sat Dec 12 (16 departures on 5 days),
  prices match the listing ($29, $28, $25, under 2 free): pass. Title "Wilmington Railroad Santa Claus Special 2026:
  From $25". Hero: Santa at the door of a W&W car; no photographer marks.
- **Fixed (L8):** lede and "When is it" listed December 5 and 6 (past) and said every train had seats (old check);
  now the dates still to come, with December 13's two trains, and Christmas Eve's five.

### 9. Wilmington, Holiday Lights Express (Wilmington & Western)
https://www.rallytakesthetrain.com/christmas-train-rides/delaware/holiday-lights-express-wilmington
- Schema, 7 photos (hero: coaches covered in lights at night), referral links, one h1, no sideways scroll, next
  train Thu Dec 10 (43 departures on 15 days), prices match the listing, no Santa chip (correct, Santa is not on
  this train): pass. Title "Wilmington Holiday Lights Express 2026: From $18".
- **Fixed (L8):** "When is it" listed December 3 to 6; now the nights still to come.
- **Fixed:** "Does the 5:30 pm train run every night" said every night except December 12; the schedule also has no
  5:30 pm train on December 18. Both now named.

### 10. Parrish, North Pole Express (Florida Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/florida/north-pole-express-parrish
- Checked right after #683 merged: the cached page still pointed at the old photo names, so two gallery photos
  were missing and the hero showed round 1's picture (an open car) under round 2's alt text. That is the L15 problem
  on its way out; it clears when the 10 minute page cache turns over. Rechecked below once it had.
- Schema, referral links, one h1, no sideways scroll, next train Wed Dec 9 (23 departures on 12 days): pass. Title
  "Parrish North Pole Express 2026: From $36.50".
- **Fixed (L8):** lede, "When is it" and "Is it sold out" described the Dec 4 check (Excursion Class "down to
  December 4, 5 and 18") and November dates; now the evenings still to come, December 9 to 22.

### 11. Clewiston, Santa Express (Sugar Express)
https://www.rallytakesthetrain.com/christmas-train-rides/florida/santa-express-clewiston
- Schema, referral links, one h1, no sideways scroll, next train Fri Dec 11 (12 departures on 5 days), dates in the
  lede and answers are all still to come, prices match the listing (Deluxe Coach $60 and $50, tables $300 and $340,
  21+ Bay Biscayne seats), seat cards with the railroad's own car photos: pass. Title "Clewiston Santa Express Train
  2026: From $50" ($50 is the child Deluxe Coach seat, the cheapest single seat).
- Hero is the Palmdale dining car with garland: the railroad has no outside Christmas photo 800px or wider.
- Seen while #683's cache turned over: one gallery photo still pointed at a removed old name. Recheck after the
  10 minute page cache.
- No changes needed.

### 12. Sebring, Santa Express (Sugar Express)
https://www.rallytakesthetrain.com/christmas-train-rides/florida/santa-express-sebring
- Schema, referral links, one h1, no sideways scroll, next train Fri Dec 18 (9 departures on 3 days), prices and
  seat cards match the listing: pass. Title "Sebring Christmas Train 2026: Santa Express From $50".
- **Fixed (L8):** lede, "When is it" and "Is it pulled by steam" named December 6 (past; the steam day); now the
  days still to come, December 18 to 20, with a diesel.
- **Fixed:** "Where do you board" sent readers to the railroad's page; it now gives the address the booking page
  lists (100 Blue Streak Boulevard), the same one the steps use.

### 13. Blue Ridge, Holiday Express (Blue Ridge Scenic Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/georgia/holiday-express-blue-ridge
- First page checked on the new code: the photos now load under their `-v2` names and the hero (Santa and Mrs.
  Claus on locomotive 8705) matches its alt text. The L15 fix is live.
- Schema, 7 photos, referral links, one h1, no sideways scroll, next train Sat Dec 12 (25 departures on 8 days):
  pass. Title "Blue Ridge Holiday Express Train 2026: From $46.99".
- **Fixed (L8):** "When is it" still listed December 5 and 6; now the dates still to come, with December 19's
  extra 4 pm train from the schedule.
- **Fixed (L14):** the price answer mentioned open air seats, which the booking page does not sell for this ride;
  now the closed coach prices by age.

### 14. Noblesville, Reindeer Express (Nickel Plate Express)
https://www.rallytakesthetrain.com/christmas-train-rides/indiana/reindeer-express-noblesville
- Sold out, and the page says so everywhere: "Sold out" chip, description "next train Fri Dec 11, sold out",
  picker "0 departures left, sold out for now" with each day marked, seat cards say "Check for returned seats",
  title without a from price. Schema, 12 photos, video, referral links, one h1, no sideways scroll: pass.
- Seat cards and price answer agree (Standard $95 for two or $180 for four, tables $142 to $284, caboose $800).
- **Fixed:** "Is it sold out" cited the December 2 check; now the December 7 check (waitlist only, Dec 11 to 23).

### 15. Hesston, Santa's Candy Cane Express (Hesston Steam Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/indiana/santas-candy-cane-express-hesston
- The ticket bar fix from page 1 is live here: "From $5, next train Sat Dec 12, Get tickets" sits above the
  "Add to plan" bar on the phone.
- Schema, 6 photos, referral links, one h1, no sideways scroll, next train Sat Dec 12, prices ($9 and $5, no
  admission), Central Time noted: pass. Title "Hesston Santa's Candy Cane Express 2026: From $5".
- The hero is the museum's own event header with "Santa's Candy Cane Express" printed across it; it is the only
  Christmas photo the museum has at a usable size, so it stays. The steps' source correctly says "website".
- **Fixed (L8):** lede and "When is it" listed December 5 and 6; they now say the last two days are December 12
  and 13.

### 16. New Haven, Santa Claus Express (Kentucky Railway Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/kentucky/santa-claus-express-new-haven
- Sold out, shown consistently: chip, description, picker (every day marked), seat cards "Check for returned seats".
  Schema, 6 photos, video, referral links, one h1, no sideways scroll: pass. Title "New Haven Santa Claus Express
  2026: From $28".
- **Fixed (L8):** the lede and two answers still said the last two seats were on the December 6 train (past) and
  listed December 5 and 6 times; now they match the sold-out calendar (checked December 4) and list only the
  departures still to come. Source: our own calendar check, not FareHarbor's API.

### 17. New Haven, North Pole Express (Kentucky Railway Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/kentucky/north-pole-express-new-haven
- Sold out, shown consistently. Schema, 7 photos, video, referral links, one h1, no sideways scroll: pass.
  Title "New Haven Santa Train 2026: North Pole Express From $28".
- **Fixed (L17):** the hero, cropped on a phone, showed mostly a conductor's back. The museum's photo of Santa and
  Mrs. Claus at the car door now leads, and the share image was remade from it (new file name).
- **Fixed (L8):** lede and "Is it sold out" listed December 5 and 6; now the nights still to come, from the
  December 4 calendar check.

### 18. New Haven, Brunch with Santa (Kentucky Railway Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/kentucky/brunch-with-santa-new-haven
- Schema, 4 photos (hero: Santa and Mrs. Claus with a conductor at the train), referral links, one h1, no sideways
  scroll, both Sundays (Dec 13 and 20) still to come, prices $73 and $58: pass. Title "New Haven Brunch with Santa
  Train 2026: From $58".
- **Fixed (L10):** the "Santa on board" chip; Santa meets families at the brunch at The Legacy at Log Still, not
  on the train (status.json `santa: false`).

### 19. Versailles, Santa's Holiday Express (Bluegrass Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/kentucky/santas-holiday-express-versailles
- Sold out, shown consistently on the page. Schema, 10 photos (hero: Santa and Mrs. Claus on the caboose),
  referral links, one h1, no sideways scroll, seat cards (First Class $25 and $23, Coach $20 and $18): pass.
  Title "Versailles Christmas Train 2026: Santa Train, From $18".
- **Fixed (L18):** "Is it sold out" said "Almost, one seat remained" while the lede (updated in round 2 from the
  December 7 listing check) says sold out; now both say sold out, waitlist only.

### 20. Walkersville, Santa Trains (Walkersville Southern Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/maryland/santa-trains-walkersville
- Schema, 7 photos (hero: Santa at a round car window), referral links, one h1, no sideways scroll, next train
  Sat Dec 12 (20 departures on 5 days), seat cards match the listing: pass. Title "Walkersville Santa Train 2026:
  From $28".
- **Fixed (L8, L14):** lede and "When is it" listed December 5 and 6 and missed the 2:00 pm train and three of
  Christmas Eve's trains; price answers quoted a $29 senior fare and a $50 parlor seat that the booking page no
  longer sells. Now the days and times still to come and the booking page's prices (coach $30 and $28, table
  $150, cabooses $500 and $600, lounge car $850).

### 21. Walkersville, Christmas Lights Train
https://www.rallytakesthetrain.com/christmas-train-rides/maryland/christmas-lights-train-walkersville
- Schema, 6 photos (hero: lit switcher locomotive at night), referral links, one h1, no sideways scroll, next
  train Fri Dec 11, seat cards: pass. Title "Walkersville Christmas Lights Train 2026: From $28".
- **Fixed (L10):** "Santa on board" chip on a lights train whose listing does not mention Santa (the story itself
  says to book the Santa Train for Santa).
- **Fixed (L8):** lede and "When is it" listed December 4; now the two Fridays still to come.

### 22. Adams, The Tinseliner (Berkshire Scenic Railway Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/massachusetts/tinseliner-adams
- Schema, 5 photos (hero: Santa in the aisle), referral links, one h1, no sideways scroll, next train Sun Dec 13,
  seat cards with fees (table $127.20, First Class $37.10 and $21.20, Coach $26.50 and $19.08): pass. Title "The
  Tinseliner 2026: Adams Christmas Train From $19.08". The story does not mention car 41 (damaged in the museum's
  October 24 fire), so nothing there is stale.
- **Fixed (code):** the picker heading read "Pick a Adams day and time"; it now uses "an" before a vowel.
- **Fixed (L8):** lede and "When is it" listed December 5 and 6 and old times; now the two days still to come with
  their times from the schedule (Dec 13: 11:30, 1:30, 3:30, 5:00; Dec 19: 11:30, 1:00, 3:00, 5:00).

### 23. Coldwater, Christmas Express (Little River Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/michigan/christmas-express-coldwater
- Sold out, shown consistently (chip, description, picker, "Check for returned seats"). Schema, 8 photos (hero:
  steam locomotive 110 in lights), referral links, one h1, no sideways scroll, Steam chip: pass. Title "Coldwater
  Christmas Express Train 2026: From $15".
- **Fixed (L8):** "When does it run" listed December 5 and 6 and the wrong December 13 times; "Is it sold out"
  cited December 2. Now the last two days (Dec 12 and 13, 1:00 and 4:00 pm) and the December 7 check.

### 24. Gulfport, The Polar Experience (TrainTastic)
https://www.rallytakesthetrain.com/christmas-train-rides/mississippi/polar-experience-gulfport
- Schema, 5 photos (hero: the outdoor train in the light tunnel), referral links, one h1, no sideways scroll:
  pass. Title "Gulfport Polar Experience 2026: From $20".
- **Fixed (L20):** the picker and description said "few seats left" with December 10, 13 and 20 sold out, from the
  December 4 check; the December 7 listing check showed every night open and a new Tuesday, December 22. Calendar
  data updated (schedules.json, status.json): now 5 departures on 5 days, next train Thu Dec 10.
- **Fixed (L8):** "When is it" listed December 6 and said the Sundays were sold out; now the five nights still to
  come.

### 25. Gulfport, Holiday Lights at TrainTastic
https://www.rallytakesthetrain.com/christmas-train-rides/mississippi/holiday-lights-gulfport
- Schema, 7 photos (hero: the lit open-car train at the station), referral links, one h1, no sideways scroll,
  prices ($25, 2 and under free): pass.
- **Fixed (L22):** the picker offered Saturday, December 12, while the story said there is no event that night.
  The booking calendar (read in the Claude browser on December 7) shows December 11, 18, 19 and 26 only, so
  December 12 is gone from the calendar data.
- **Fixed (L8):** lede and "When is it" listed December 4 and 5; now the four nights still to come.
- **Fixed (L21):** title now names Gulfport: "Christmas Train Mississippi 2026: Gulfport, From $25".

### 26. Lincoln NH, Santa Express (Granite State Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/new-hampshire/santa-express-lincoln
- Schema, 5 photos (hero: Santa and Mrs. Claus by the dining car in snow), referral links, one h1, no sideways
  scroll, next train Fri Dec 11 (12 departures on 8 days), schedule answers match the picker, prices with fees:
  pass. Title "Lincoln NH Santa Express Train 2026: From $26.96".
- **Fixed:** the lede's "every December date was bookable" came from the December 2 check and can no longer be
  confirmed from the listing page, so it is removed; the picker shows what is open.

### 27. Richland and Tuckahoe, Seashore Lines Santa Express (Cape May Seashore Lines)
https://www.rallytakesthetrain.com/christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe
- Schema, 8 photos (hero: Santa beside a Seashore Lines car), referral links, one h1, no sideways scroll, next
  train Fri Dec 11 (18 departures on 7 days), prices ($38.95, $34.95, under 2 free): pass. Title "Tuckahoe
  Christmas Train 2026: Santa Express From $34.95".
- **Fixed (L8):** lede and "When is it" listed December 5 and 6; now the trains still to come from each station.

### 28. Woodstown, Santa Claus Special (Woodstown Central Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/new-jersey/woodstown-central-railroad-christmas-trains
- Schema, 5 photos (hero: Santa waving in a decorated car), referral links, one h1, no sideways scroll, next train
  Fri Dec 11: pass. Title "Woodstown Santa Claus Special Train 2026: From $35".
- **Fixed (L8, L14, L18):** "When is it" listed December 4 and 6 and said December 12 was open, against the lede's
  December 7 check (coach full on December 12 and 13); the price answer said "$45 a seat". Now the dates still to
  come with the December 7 coach availability, and coach by age ($45, $35, $5 toddlers).
- Left as is: the picker still offers December 12 and 13, because private tables and the caboose may still be
  open on those days; coach being full is said in the answer.

### 29. Corinth, Candy Cane Express (Saratoga Corinth and Hudson Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/new-york/candy-cane-express-corinth
- Schema, 9 photos (hero: the observation car with Santa in the snow), referral links, one h1, no sideways scroll,
  seat cards with the railroad's car photos, next train Wed Dec 9: pass. Title "Candy Cane Express Corinth 2026:
  From $35".
- **Fixed (L10):** the "Santa on board" chip was missing although Santa rides this train (story and listing);
  status.json `santa: true`.
- **Fixed (L8, L14):** "When is it" listed December 4 to 6; the price answer had last year's $40 and $30 coach
  fares. Now the dates still to come and the booking page's prices, which match the seat cards.

### 30. Arcade, Santa's Wonderland Express (Arcade and Attica Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/new-york/santas-wonderland-express-arcade
- Schema, 8 photos (hero: families walking to the lit depot at night), referral links, one h1, no sideways scroll,
  Steam and Santa chips: pass. Title "Arcade Santa's Wonderland Express 2026: From $33".
- **Fixed (L20):** the picker offered 32 departures on 8 days while the lede (December 7 listing check) says nearly
  every train is sold out. The status line already said "no online seats on 9 days" but carried no sold dates, so
  nothing on the page was marked. Calendar data now marks those days sold and keeps only the 6:00 pm train on
  December 11 and the evening trains on December 13.
- **Fixed (L18):** "When is it" said only December 6 had seats; now it matches the lede.

### 31. Milford, Santa Claus Express (Cooperstown and Charlotte Valley Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/new-york/santa-claus-express-milford
- Schema, 5 photos (hero: Santa handing out a gift at a table), referral links, one h1, no sideways scroll, next
  train Sat Dec 12 (8 departures on 4 days), prices ($32, $27, under 2 free): pass. Title "Milford NY Santa Claus
  Express 2026: From $27".
- **Fixed:** the heading said "Santa Claus Express in Milford to Cooperstown"; the ride is a 10-mile round trip
  from Milford with no stop, so the town is now Milford (status.json `town`; the page address stays the same).
- **Fixed (L8, L23):** "When is it" listed December 5 and 6; now the days still to come. December 5 and 6 are now
  marked sold in the data (see L23).

### 32. Gowanda, Santa Express (New York and Lake Erie Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/new-york/santa-express-train-ride-gowanda
- Schema, 8 photos, video, referral links, one h1, no sideways scroll, next train Sat Dec 12, seat cards (table
  for 4 at $88, the same as two adults and two children): pass. Title "Gowanda Santa Express Train 2026: From $20".
- **Fixed (L7):** two photos carry photographers' marks: the hero ("RA Durfee", small, bottom right) and the tunnel
  photo ("Marc Glucksman, River Rail Photo"); both are now credited in the caption and the ImageObject.
- **Fixed (L8):** "When is it" listed December 5 and 6; now the last two days and their times.

### 33. Lebanon OH, North Pole Express (Lebanon Mason Monroe Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/ohio/north-pole-express-lebanon
- Schema, 9 photos (hero: red coaches by a lit tree and signal tower), referral links, one h1, no sideways scroll,
  next train Thu Dec 10 (36 departures on 13 days), seat cards: pass. Title "North Pole Express Lebanon Ohio
  2026: From $40".
- **Fixed (L8):** "When is it" said every day from December 10 to 23; the schedule has no train on Saturday,
  December 12, and listed December 3 to 6 (past).
- **Fixed (L14):** the price answer said Coach "from $40" and Deluxe "$50", the child prices; now adult and child
  prices for both classes, matching the seat cards.

### 34. Mount Perry, Santa Train (Zanesville and Western Scenic Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/ohio/santa-train-mount-perry
- Schema, 6 photos (hero: the lit coach, open car and caboose at night), referral links, one h1, no sideways
  scroll, next train Sat Dec 12 (24 departures on 4 days), seat cards ($10 and $7, $3 off with a toy or food
  donation), dogs and portable toilet answers: pass. Title "Mount Perry Santa Train 2026: From $7" ($7 is the
  regular youth ticket, not the donation price).
- **Fixed (L8):** lede and "When is it" listed December 5 and 6; now the days still to come.

### Photos in R2 (after #687, December 7)
- Ran `/christmas-train-rides/photos/warm/<ride>` for all 64 rides, one at a time. Every ride now reports every
  photo file in R2 with none missing (1,648 files; most rides had 0 to 8 of 20 to 37 in R2 before, Springdale
  had all 17). Nine rides hit the site's security check during the pass and were rerun.
- Live check on Thomaston Santa Express: the photo viewer steps through all 8 photos and each one loads; a photo
  request now answers `x-rtt-trains: photo-r2`.

### 35. Portland, Holiday Express (Oregon Rail Heritage Foundation)
https://www.rallytakesthetrain.com/christmas-train-rides/oregon/holiday-express-portland
- Schema, 9 photos (hero: steam locomotive in lights at the Heritage Center), video, referral links, one h1, no
  sideways scroll, Steam chip, next train Fri Dec 11 (57 departures on 11 days): pass. Title "Portland Holiday
  Express Train 2026: From $25".
- **Fixed (L8):** lede claimed every date from December 4 still had trains (old check) and "When is it" started at
  November 27; now the dates still to come.

### 36. Garibaldi, Candy Cane Express (Oregon Coast Scenic Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/oregon/candy-cane-express-garibaldi
- Schema, 11 photos (hero: the steam train in lights at dusk), video, referral links, one h1, no sideways scroll,
  seat cards (indoor $42 and $32, covered outdoor, caboose; peak prices noted), next train Fri Dec 11: pass. Title
  "Candy Cane Express Oregon 2026: Garibaldi Train, From $23".
- **Fixed (L8):** lede and "When is it" listed December 4 to 6 as bookable; now the days still to come.

### 37. McEwen, Christmas Trains (Sumpter Valley Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/oregon/christmas-trains-mcewen
- Schema, 7 photos (hero: locomotive 19 with a wreath), referral links, one h1, no sideways scroll: pass.
- **Fixed (L20):** the lede (December 7 listing check) says no December availability is left, but the picker
  offered 6 departures with nothing marked sold. December 11 to 13 are now marked sold out in the calendar data, so
  the page says "sold out" in the chip, description and picker.
- **Fixed (L18):** two answers said December 5 and 6 still had seats (both past) and cited the December 2 check;
  now they match the lede.

### 38. West Chester, Santa's Express (West Chester Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santas-express-west-chester
- Schema, 8 photos (hero: Santa on locomotive 7706), referral links, one h1, no sideways scroll: pass. Title
  "Santa's Express West Chester PA 2026: From $20".
- **Fixed (L20):** the railroad's own site (read December 7 in round 1) marks every Santa's Express train sold
  out, but the page offered 16 departures; all four days are now marked sold, with a new answer about the
  day-of waiting list at the ticket window.
- **Fixed (L10):** the "Santa on board" chip was missing though Santa rides the whole trip.

### 39. Muddy Creek Forks, Christmas City Express (Ma and Pa Railroad Heritage Village)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/christmas-city-express-muddy-creek-forks
- Schema, the one photo, referral links, one h1, no sideways scroll, next train Sat Dec 12, prices ($20 and $15):
  pass. Title "Muddy Creek Forks Christmas Train 2026: From $15".
- The only usable photo is the railroad's daytime shot of locomotive 82 (its Christmas photos are 300px,
  illustrations or collages); kept as the hero.
- **Fixed (L8):** "When is it" listed December 5 and 6; now the days still to come.
- Noted for later: the picker shows six times on each day, a mix of the Saturday evening programs and the daytime
  sessions; the booking calendar is the source for exact times.

### 40. New Freedom, Santa Express (Northern Central Railway of York)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santa-express-new-freedom
- Schema, 12 photos (hero: Santa in a coach full of families), video, referral links, one h1, no sideways scroll,
  next train Fri Dec 11 (52 departures on 8 days), seat cards with car photos: pass. Title "New Freedom Christmas
  Train 2026: From $29.99".
- **Fixed (L26):** every seat card said "child 3 to 12"; the listing sells child tickets for 2 to 12.
- **Fixed (L8, L14):** "When is it" listed December 5 and 6; the price answer said adults "12 and up" (the listing
  says 13). Both now match the listing.

### 41. Scranton, North Pole Limited (The Iron Horse Society, Steamtown)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/north-pole-limited-scranton
- Schema, 8 photos (hero: the steam locomotive in green lights with families on the platform), referral links, one
  h1, no sideways scroll, Steam chip, December 13 marked sold out in the picker: pass. Title "Scranton North Pole
  Limited Santa Train 2026: From $20" ($20 is the child ticket; the $7.50 infant ticket is not a seat price).
- **Fixed (L8):** "When is it" listed December 6; now the days still to come, noting December 13 is sold out.

### 42. Hollidaysburg, Santa Express (Everett Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santa-express-hollidaysburg
- Schema, 12 photos (hero: the steam locomotive with a wreath), video, referral links, one h1, no sideways scroll,
  next train Fri Dec 11 (22 departures on 6 days), seat cards with car photos (First Class $49, Coach $32, $28,
  $24): pass. Title "Hollidaysburg Santa Express Train 2026: From $24".
- No "Steam" chip: the railroad says steam "when available" and may use a diesel, so leaving it off is right.
- **Fixed (L8):** "When is it" listed December 5 and 6; now the days still to come.

### 43. Winnsboro, Santa's North Pole Express (South Carolina Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/south-carolina/santas-north-pole-express-winnsboro
- Schema, 9 photos (hero: Santa with sleigh bells at a car door), referral links, one h1, no sideways scroll, seat
  cards (dining car $30, coach $25): pass. Title "Winnsboro Santa's North Pole Express 2026: From $25".
- **Fixed (L27):** my L23 sweep had marked December 12 sold; the December 7 check says it is on sale. Reverted.
- **Fixed (L8):** lede and "When is it" listed December 5; now the two Saturdays still to come.

### 44. Winnsboro, Santa's Twilight Express (South Carolina Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/south-carolina/santas-twilight-express-winnsboro
- Schema, 6 photos, referral links, one h1, no sideways scroll: pass. Title "Winnsboro Christmas Train 2026: From
  $32".
- **Fixed (L20):** the picker marked December 19 sold out (December 4 check), but the December 7 check in the lede
  found one seat each on December 18 and 19 (December 11 and 12 waitlisted). December 19 is open again.
- **Fixed (L18):** "Is it sold out" named December 4 (past) and the December 2 seats; now the December 7 check.
- **Fixed (L17):** the hero was a black and white crowd shot; the decorated dining car (where half the evening is
  spent) now leads, with a new share image under a new name.

### 45. Chattanooga, North Pole Limited (Tennessee Valley Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/tennessee/north-pole-limited-chattanooga
- Schema, 11 photos, video, referral links, one h1, no sideways scroll, seat cards (private tables priced per party,
  Traditional $38): pass. Title "Chattanooga North Pole Limited 2026: From $38".
- **Fixed (L20, L22):** the lede (older check) said December 18 had seats; the calendar data (December 4) said
  December 19 was full. Read the booking calendar in the browser on December 7: open 11, 19, 21, 22, 23; full 10,
  12, 13, 18, 20. Calendar data, lede and both date answers now match it.

### 46. Chattanooga, Christmas Dinner Train (Tennessee Valley Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/tennessee/christmas-dinner-train-chattanooga
- Schema, 11 photos, video, referral links, one h1, no sideways scroll, seat cards priced per table: pass.
- **Fixed (L28):** the lede and "When is it" gave dates read from the Valentine's Dinner Train item. Read the
  Christmas Dinner Train calendar on December 7: tables only on December 11; 13, 18 to 22, 27, 30 and January 3
  full; no trains on December 10 or 12 (removed from the calendar data). The wrong source link is gone.
- **Fixed:** the page said sold out for now; December 11 is open again.

### 47. Chattanooga, Holiday Lights Train (Tennessee Valley Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/tennessee/holiday-lights-train-chattanooga
- Schema, 9 photos, video, referral links, one h1, no sideways scroll, every date December 26 to January 10 in the
  picker, no Santa chip (correct, no Santa): pass. Title "Chattanooga Christmas Train 2026: Holiday Lights From $17".
- **Fixed (L29):** hero was the same photo as the North Pole Limited's; now the lit car at the East Chattanooga
  platform. Sweep: New Haven evening now leads with the conductor punching a family's ticket (the brunch keeps
  Santa), and Thomaston Santa leads with Santa beside a boy in antlers (the lights train keeps locomotive 2019).

### 48. Delano, Santa's Hiwassee Holiday (Tennessee Valley Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano
- Schema, 12 photos (hero: Santa talking with riders in a dome car), video, referral links, one h1, no sideways
  scroll, seat cards (Holly Class dome $45, Mistletoe $30), picker 22 departures on 6 days: pass. Booking item
  confirmed as "Hiwassee Holiday" (L28). Title "Delano Hiwassee Holiday Train 2026: From $30".
- **Fixed (L8):** lede and "When is it" listed December 5 and 6; now the six days still to come, all open on the
  December 7 calendar, with departure times in the answer.

### 49. Knoxville, Christmas Lantern Express (Three Rivers Rambler)
https://www.rallytakesthetrain.com/christmas-train-rides/tennessee/christmas-lantern-express-knoxville
- Schema, 8 photos (hero: Santa on steam locomotive 154), referral links, one h1, no sideways scroll, every day
  sold out in the picker, Sold out chip: pass. Booking calendar read on December 7: still all unavailable.
- **Fixed (L8, L18):** lede listed December 5 and 6 and the sold-out answer was dated December 2; both now give the
  December 7 check and the days still to come. The Delano alternative now names its open days.

### 50. Romney, North Pole Express (Potomac Eagle Scenic Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/west-virginia/north-pole-express-romney
- Schema, 12 photos (hero: Santa ringing a bell in a garlanded coach), video, referral links, one h1, no sideways
  scroll, seat cards (First Class $87/$77 with family of four $328, Standard $77/$67), picker 51 departures on 17
  days: pass. Booking item confirmed as "North Pole Express, Standard Coach" (L28).
- **Fixed (L8):** lede and "When is it" started at December 4; now the days still to come, all open on the
  December 7 calendar, and the answer says no trains run December 24 to 26.

### 51. North Freedom, Santa Express (Mid-Continent Railway Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/wisconsin/santa-express-north-freedom
- Schema, 6 photos (hero: Santa and Mrs. Claus with a family in a lit coach), video, referral links, one h1, no
  sideways scroll: pass. Booking item confirmed as "Santa Express" (L28).
- **Fixed (L20):** the lede said sold out but the picker offered 7 departures on December 12 (December 4 data). The
  December 7 calendar shows December 12 unavailable, so the day is marked sold and the page reads sold out.
- **Fixed (L14):** no "Santa on board" chip; the Santa flag is now set.
- **Fixed (L30):** the sold-out rule in the build.
- **Fixed (L8):** the lede named December 5 and 6 and the Holiday Flyer's December 5; now the December 7 check.

### 52. Los Angeles, Holiday Lights Train Ride (Griffith Park and Southern Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/california/holiday-lights-train-ride-los-angeles
- Schema, referral links, one h1, no sideways scroll, "Runs today" chip, picker 86 departures on 25 nights with
  December 24, 25 and 31 left out: pass. Booking item confirmed as "Holiday Light Festival - GENERAL" (L28); every
  open night on the December 7 calendar matches the picker.
- **Fixed (L21, L25):** the title said from $17.17 and the lede said $10. Both are true (the railroad's "starting
  at $10" is before fees; the booking page showed $17.17 with fees for December 7), so the lede and price answer
  now say both.
- **Fixed:** dropped a photo of a tender lettered Travel Town Railroad, a different ride.
- **Open:** every photo is a daytime shot. The only lights photos (booking listing) are 298 pixels wide and the
  railroad's page has only a poster, so there is nothing big enough for the hero.

### 53. Nelsonville, Santa Train (Hocking Valley Scenic Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/ohio/santa-train-nelsonville
- Schema, 6 photos (hero: locomotive 701 in lights in the snow), video, referral links, one h1, no sideways scroll:
  pass. Booking item confirmed as "Santa Train" (L28).
- **Fixed (L20):** the picker still offered December 19 at 2 pm (December 4 data). On the December 7 calendar every
  remaining day is unavailable, so the page reads sold out online, and the lede says so.
- **Fixed (L8):** "When is it" listed December 3, 4 and 5; now the trains still to come.

### 54. Utica, The Polar Express (Adirondack Railroad)
https://www.rallytakesthetrain.com/christmas-train-rides/new-york/polar-express-train-ride-utica
- Schema, 8 photos, referral links, one h1, no sideways scroll, three seat cards: pass. Booking item confirmed as
  "Polar Express | Utica - North Pole Round Trip" (L28). The live card's "child 3 to 12" is fixed by the L26 sweep
  on this branch (2 to 12).
- **Fixed (L31):** the picker listed 44 departures, each show twice; now 1:30, 4:30 and 7:00 pm shows only, as
  sold on the booking calendar.
- **Fixed (L14):** Santa boards and visits each family (booking page), so the Santa flag is set.
- **Fixed:** the lede now names the nine days still to come; ticket line from the December 7 calendar.
- L31 sweep: three other rides have trains 30 minutes apart (Silverhill Arctic Express, East Windsor Winterfest,
  St. Paul). Those are short rides that really leave every half hour, so they stay.

### 55. Santa Cruz, Holiday Lights Train (Roaring Camp Railroads)
https://www.rallytakesthetrain.com/christmas-train-rides/california/santa-cruz-holiday-lights-train
- Schema, 7 photos (hero: locomotive 2641 in lights at the Boardwalk), video, referral links, one h1, no sideways
  scroll, seat cards with fee-inclusive prices and the $10 Boardwalk card, Santa chip: pass. Booking item confirmed
  as "Holiday Lights Train - Standard Class Canopy Covered Cars" (L28).
- **Fixed (L20):** December 12 showed two open trains; on the December 7 Standard Class calendar it has none.
- **Fixed (L8):** "When is it" listed December 5 and 6; now the evenings still to come.

### 56. North Judson, Santa Trains (Hoosier Valley Railroad Museum)
https://www.rallytakesthetrain.com/christmas-train-rides/indiana/santa-trains-north-judson
- Schema, 7 photos, referral links, one h1, no sideways scroll, Central Time noted, seat cards (Coach, Economy
  Coach) with First Class marked sold out, picker 10 departures on 2 Saturdays: pass. Booking item confirmed as
  "Santa Train" (L28); both Saturdays open on December 7.
- **Fixed (L8):** lede and "When is it" listed December 5; now December 12 and 19.
- **Kept:** the hero is the decorated private car, which is First Class (sold out). It is the only Christmas photo;
  the others are summer locomotives, a motor car at night and a plain coach.

### 57. Star, Carolina Christmas Train (Aberdeen Carolina & Western Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/north-carolina/carolina-christmas-train-aberdeen
- Schema, 10 photos (hero: a lit car with Santa in the end window), referral links, one h1 naming Star, no sideways
  scroll, three seat cards at $60, picker 26 departures on 8 days: pass. Both booking items (afternoon and evening
  "Sugar & Spice", morning "Merry & Bright") confirmed and open on all their days on December 7.
- **Fixed (L22):** the title said "Aberdeen Christmas Train" with no hint that the train boards in Star, 100 Russell
  Drive. People search "aberdeen christmas train", so the title keeps the word and adds "Boards in Star". The URL
  keeps "aberdeen"; changing it would lose the page's search history.

### 58. Bellefonte, Candy Cane Express (Bellefonte Historical Railroad Society)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/candy-cane-express-bellefonte
- Schema, 6 photos (hero: rail diesel cars in lights at the station), referral links, one h1, no sideways scroll:
  pass. Booking item confirmed as "Candy Cane Express" (L28).
- **Fixed (L20):** the picker gave a 6 pm train on all three days; the booking calendar and the "When is it" answer
  have it on December 19 only. Removed from December 13 and 20.
- **Fixed (L20):** on December 7 December 19 was waitlist only (now marked sold) and the other two days had one
  seat each (4 pm on the 13th, noon on the 20th). Ticket line, few-left flag and lede now say so.

### 59. Nashville, Georgia, Santa Train (Azalea Sprinter)
https://www.rallytakesthetrain.com/christmas-train-rides/georgia/santa-train-nashville
- Schema, 4 photos, referral links, one h1, no sideways scroll, three seat cards (Club Car, Coach, private caboose):
  pass. Booking item confirmed as "Santa Train" (L28).
- **Fixed (L20):** the calendar data gave four trains a day; the booking calendar and the "When is it" answer have
  three on December 12 and 19 and two on December 13. On December 7 only 8:30 am on December 12 had seats, so
  December 13 and 19 are marked sold and the lede and answer give the December 7 check.
- **Open:** the picker cannot mark a single departure full, so December 12 still offers 11:00 am and 1:30 pm,
  which were waitlist only. Worth a per-departure sold flag in the Worker later.

### 60. Williams, The Polar Express (Grand Canyon Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/arizona/polar-express-train-ride-williams
- Schema, 10 photos (hero: conductor and chef taking a golden ticket), video, referral links, one h1, no sideways
  scroll, "Runs today" chip, picker 48 departures on 24 nights: pass. Booking item "Polar Express 2026" matches the
  picker night for night (no trains December 8, 25, 31 or January 1).
- **Fixed:** the answers had no "When is it" question, the first thing parents ask. Added, with prices.

### 61. Elizabethtown, Santa Express (Stone Gables Estate)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santa-express-elizabethtown
- Schema, 8 photos (hero: Santa waving from a yellow coach), referral links, one h1, no sideways scroll, answers
  for daytime ($25) and 5:00 pm Light Train ($35): pass. Both booking items confirmed by title (L28).
- **Fixed (L20):** read both calendars on December 7. A day is full only when both trains are: December 11, 12, 18,
  19 and 26 (the picker had only 11 and 12). Ticket line updated.
- **Open (Worker):** at 6:20 pm Eastern the chip still said "Runs today" after the last 5:00 pm train had left,
  while the picker had already dropped today (L19). The chip checks the day only; it could use the same
  last-departure test as the picker.

### 62. Williamsport, Santa Express (Williamsport/Lycoming Chamber of Commerce)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santa-express-williamsport
- Schema, 3 photos (hero: Santa, Mrs. Claus and friends at a silver and purple car), referral links, one h1, no
  sideways scroll: pass. Booking item confirmed as "Santa Express Train Excursions" (L28).
- **Fixed (L20):** "When is it" promised a 5:00 pm train that is not on the booking calendar, and the picker had the
  3:15 pm train on December 12 instead of December 19. Both now match the December 7 calendar.
- **Added:** the free goodie bags for ages 3 to 10 (booking page), a parent question the page did not answer.

### 63. Gettysburg, Santa Express (Gettysburg Scenic Railway)
https://www.rallytakesthetrain.com/christmas-train-rides/pennsylvania/santa-express-gettysburg
- Schema, 7 photos (hero: Santa greeting a child at night), referral links, one h1, no sideways scroll: pass.
  Booking item confirmed as "Santa Express" (L28).
- **Fixed (L20):** December 18 showed sold out; on the December 7 calendar it is open. December 19 and 20 are full.
- **Fixed (L8):** "When is it" listed December 4 and 5; now the four trains still to come with their times.

### 64. Cottonwood, Holiday Hoedown Christmas Train (Blazin' M Ranch)
https://www.rallytakesthetrain.com/christmas-train-rides/arizona/holiday-hoedown-christmas-train-cottonwood
- Schema, 8 photos (hero: the train under lit arches), video, referral links, one h1, no sideways scroll, seat cards
  (VIP, General Admission with kids 2 to 12), picker 15 nights: pass. Booking item confirmed as "Holiday Hoedown
  2026" (L28); its calendar matches the picker night for night.
- **Fixed (L25):** the price answer said kids 3 to 12, against the booking page and the seat card (2 to 12).
- **Fixed (L8):** "When is it" said 22 nights from November 27; now the 15 nights still to come.

## Round 3 done (pages 34 to 64)
Every ride page has now had a live check. Open items for Matt:
- The picker cannot mark one departure full on a day that still has others (page 59). A per-departure sold flag
  in the Worker would fix it.
- The "Runs today" chip stays on after the day's last train has left (page 61). It could use the picker's test.
- Griffith Park has no lights photo large enough for the hero (page 52).
- The email popup and cookie banner notes from earlier pages still stand.
