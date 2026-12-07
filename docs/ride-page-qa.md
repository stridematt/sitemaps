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

## Pages
