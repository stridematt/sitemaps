# My Christmas plan (Create Your Christmas), Christmas 2026

Families added events, Christmas train rides and Christmas Eve services to one plan, picked their days, then put the plan in
their calendar or sent it to family. Free, no account. Matt took it off the whole site on Dec 29 2026, to be worked on for
Christmas 2027. This folder keeps the code, the 15 languages, the pictures and how it worked, exactly as it was on that day.

| File | What |
|---|---|
| `pictures/` | How it works, the bar and the Add buttons, the plan, and Plan it for me, on a computer and a phone (sample events) |
| `how-it-works.md` | The full write-up: every feature, where the buttons were, languages, accessibility, the GA4 events, next ideas |
| `code/plan-core.js.txt` | The planner itself (239 KB) |
| `code/plan.js.txt` | What put the planner on every page and served it, and `/rtt/plan/ev.json` (one event as a plan item) |
| `code/header-link.txt` | "Start my Christmas plan" in the header, under More and in the phone menu |
| `code/weekend-page-button.txt` | "Add to my plan" on the today and this-weekend pages |
| `code/gift-list-row.txt` | The plan row in the gift list on the gift pages |
| `code/phone-hub-v12.js.txt` | The phone bar with Invite a friend. Its bell had "Add this event to my plan" and "My Christmas plan" |
| `languages/` | The 15 language files. The live ones are Squarespace files; do not delete those there |

## How it worked, in short

1. The Worker added a small script to the end of every page. It loaded the planner only for a visitor who had a plan, opened a
   shared plan link, or pressed one of the plan links or buttons.
2. The planner found the events on the page, put a + on each one, and showed the bar at the bottom on every page from then on.
3. The plan was kept in the visitor's own browser (`localStorage`, `rtt-plan-v1`). Nothing about it is stored on our side, except
   a count of how often each event was added (`plan_counts` in the offers database), used by "What families are picking".
4. A shared link carried the plan in its address (`?plan=`).

## Bring it back

The code is still in the Worker, switched off. In `worker/src/plan.js` set `PLAN_ON` to `true`. That one switch brings back
the bar, the Add buttons, the plan links in the header and phone menu, the weekend page buttons, the gift list row, the phone
bell rows and the shared links. Then:

- Put the words back where they were changed: "Your Christmas planner without ads" (`worker/src/pass-one.js`) and "Build your
  family's Christmas plan" (`worker/src/pass-price.js`), both on the ad-free pass.
- Update what is tied to 2026: the "Order gifts by" day (`giftBy`, 12-17).
- Run `cd worker && npx wrangler deploy --dry-run` (the checks Cloudflare runs before it publishes) and `node test/plan.test.mjs && node test/plannav.test.mjs && node test/trainnav.test.mjs`. The last one checks
  that the plan is off, so change that check.
- A visitor who had a plan in 2026 may still have it in the browser, with last year's events. Decide whether to clear it.

If the Worker code was deleted by then, start from the files in `code/`.

## To decide for 2027

- Families were not using it much (Matt, Dec 3 2026), so look at the numbers first. In GA4: `plan_nav_start`, `plan_add`,
  `plan_open`, `plan_calendar_add`, `plan_share`.
- The bar covered links at the bottom of small laptops and phones. Give it a place of its own.
- Not on Christmas train pages or Christmas Live: Matt took it off both in Dec 2026, one for the ticket buttons and one for speed.
- The same planner could plan train trips all year. It already reads any page with events.
