# Ride seat status: how it stays honest

Christmas train seats change every day. Days sell out, returned seats reopen days, and a page checked on Monday is
wrong by Friday. Two things handle that.

**In Cloudflare, automatically (Matt, December 7, 2026).** The Worker never reads the booking sites. It ages what
the pages claim instead (`trAge` in `worker/src/trains.js`):
- Every picker says when seats were last checked on the railroad's booking calendar.
- For three days after a check (`TR_STALE_DAYS`), full days and full single departures are shown as recorded.
- After that, they stay bookable and are marked "Full Dec 7" instead of "Sold out", the picker says the check is
  old and that returned seats are common, a sold-out ride's chip reads "Sold out on Dec 7", and the schema says
  LimitedAvailability rather than SoldOut.

**A fresh read, when Matt asks for one.** The steps below read every booking calendar again in the built-in browser,
as a visitor would, and write the results with `tools/trains/apply_recheck.py`. A new check resets the three days.

## Rules (never break)
- Read the calendars in the built-in browser (Claude's browser pane), as a visitor would. Never call any
  `fareharbor.com/api/` address, including the calendar JSON (FHDN Affiliate Agreement 3(b)), and never script around
  a bot check. Stop and report if a page asks you to prove you are human.
- Load gently: one tab, a few seconds between pages. Never WebFetch railroad sites.
- Change only ticket status. Prices, times and stories are a separate QA job.
- Open a pull request based on `main`; never merge it, force-push or delete branches. Confirm it is green and
  mergeable before telling Matt it is ready.
- No long dashes or exclamation marks in anything written to the site.

## Steps
1. Clone or update `stridematt/sitemaps`, branch `rides/seat-recheck-<YYYY-MM-DD>` from `origin/main`.
2. For each ride in `tools/trains/recheck_items.json`, open each item's calendar for every month that still has
   days in the ride's calendar data:
   `https://fareharbor.com/embeds/book/<company>/items/<item>/calendar/<YYYY>/<MM>/?full-items=yes&flow=no`
   - Confirm the item's title belongs to this ride (lesson L28: the Chattanooga dinner train once took its dates from
     the Valentine's train). Write the title into `recheck_items.json` the first time; if it is wrong, drop the item.
   - Read the day cells: a green box with a date is open; a grey box is full (waitlist or sold out); a plain number
     with no box has no trains. A ride with several items (two classes, morning and evening) is open on a day if any
     item is.
   - For a ride whose days have more than one departure, click each open day and read the times. "Waitlist",
     "Sold out" or no "Available" means that departure is full. Note "1 spot left" or "2 spots left" days as few.
3. Write the results to a JSON file in the shape shown at the top of `tools/trains/apply_recheck.py` and run
   `python3 tools/trains/apply_recheck.py <file>`. It updates `schedules.json`, `status.json` and `trains.json`,
   holds back any ride whose calendar did not cover every remaining day (REVIEW lines), and prints the changes.
4. Read the REVIEW lines and look at those calendars again. Days the railroad has added or dropped need a person, so
   list them in the pull request rather than guessing.
5. Search the changed rides' stories (`tools/trains/stories/*.json`) for ledes and answers that state seat status
   ("still had seats", "sold out", "only ... had", "waitlist"). Where the new check contradicts one, rewrite that
   sentence with the new date, using the same wording style, then copy the stories into trains.json:
   `python3 -c "import json,sys;sys.path.insert(0,'tools/trains');import build_trains as B;T=json.load(open('tools/trains/trains.json'));B.apply_stories(T['trains'],T.get('states'));json.dump(T,open('tools/trains/trains.json','w'),indent=1,ensure_ascii=False)"`
6. Run `node worker/test/trains.test.mjs` (needs `worker/node_modules`; `npm ci` in `worker/` if missing).
7. Commit with the session attribution lines, push, open the pull request with
   `gh api repos/stridematt/sitemaps/pulls -f title=... -f head=... -f base=main -F body=@file`, wait for the
   `validate` check and confirm `mergeable_state` is `clean`.
8. Tell Matt in a few lines: the PR link, how many rides changed, which days opened or filled, and any REVIEW rides.

