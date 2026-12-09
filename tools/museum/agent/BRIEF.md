# Brief: bring one museum guide to the Colebrookdale standard

Hand this file to an agent that will do one page. It assumes nothing else. The playbook
(`docs/museum-guide-playbook.md`) is the full reference; this brief is the order of work and the definition of done.

You are upgrading one train museum guide on rallytakesthetrain.com (Rally Takes the Train, run by Matt Cecil, who
reviews and merges every pull request). The model page is
https://www.rallytakesthetrain.com/museums/colebrookdale-railroad-boyertown-pennsylvania . Matt's bar: "do not
sacrifice quality", and use Search Console data (Supermetrics) so the title and description win more clicks. You do ONE
page, finish it completely, then stop and report.

## 1. Read first
1. `docs/museum-guide-playbook.md`, the whole file: section 0 (how to start), 3, 3a (the CTR table), 3b, 3c, 8 (the
   checklist, step by step), 9, 9a to 9e.
2. Two finished builder scripts, to see what the post edits look like:
   `tools/museum-posts/arkansas-and-missouri-railroad-springdale.model.py` and
   `tools/museum-posts/tennessee-valley-railroad-museum-chattanooga.model.py` (find and replace edits on the old post
   body; every replacement must match exactly once).
3. If a lead runs the batch: the lead's notes board (one line per note, `- [agent N HH:MM] note`). Read it again before
   any step that touches shared things.

## 2. Claim your page
The order is `tools/museum/agent/queue.txt` (most Search Console impressions first). A page is done when its
`MUSEUM_XMAS` entry in `worker/src/museum-xmas.js` has a `hook` on `origin/main`; skip those.
- In a lead-run batch: walk the queue and `mkdir <shared folder>/claims/<slug>`; the first mkdir that succeeds is yours.
- Working alone: follow `docs/agents/parallel-work.md` (a claim file in `docs/agents/claims/`, first commit on your
  branch). Check open PRs for the same slug first.
Never work on a page you did not claim.

## 3. Workspace
```
git -C <repo> fetch -q origin
git -C <repo> worktree add -q <workdir>/wt-<slug> -b museums/<slug> origin/main     # always from a fresh origin/main
ln -sf <repo>/worker/node_modules <workdir>/wt-<slug>/worker/node_modules           # for tests; remove before committing
```
If `wt-<slug>` already exists (an older round), use `wt3-<slug>`. Scratch files in `/tmp/<slug>/`. Never touch another
agent's worktree.

## 4. What you may change (everything else belongs to the lead, or to Matt when alone)
- Your page's Squarespace post body and its publish date.
- Your museum's entry in `MUSEUM_XMAS` (`worker/src/museum-xmas.js`) and in `MUSEUM_HERO` (`worker/src/trains.js`).
- Your rides' lines in `tools/trains/status.json`, `tools/trains/stories/<state>.json`, `tools/trains/museum_fix.json`
  (or the ride's own `museum` in `tools/trains/extra_rides.json` when the ride lives there).
- `tools/museum-posts/<slug>.prev.html`, `<slug>.html`, `<slug>.model.py`.
- A test that pins your page's old title or H1 (`worker/test/lightframe.test.mjs`): update it in the same branch.
In a lead-run batch, report any needed change to shared code (functions in `trains.js` or `museum-lean.js`, other tests,
the playbook) with file, problem, proposed fix and evidence; do not make it.

## 5. Tools
- **Search Console** (Supermetrics MCP `data_query`): `ds_id` "GW", `ds_accounts` "sc-domain:rallytakesthetrain.com",
  `settings` {"report_type":"STANDARD"}, `fields` "query,page,clicks,impressions,ctr,position", `filters`
  `page =@ <slug words>` (and one query per ride page), `date_range_type` last_90_days and last_28_days. Apply the CTR
  table (playbook 3a) to every query with 20 or more impressions.
- **FareHarbor** (no key): `curl -s https://fareharbor.com/api/v1/companies/<co>/items/` and
  `.../items/<pk>/calendar/<yyyy>/<mm>/`. The company shortname and item pk of each ride are in `worker/src/fhdn.js`.
  Fares (the API has none): Firecrawl `firecrawl_scrape` of
  `https://fareharbor.com/embeds/book/<co>/items/<pk>/availability/<availability pk>/book/?full-items=yes&flow=no`,
  `waitFor` 6000. Scrape more than one date when fares may differ by date (Lebanon's Dec 22 and 23 cost $10 more).
- **The railroad's site**: `curl -s -A "Mozilla/5.0 Chrome/131"`, or Firecrawl when that fails.
- **History**: the railroad's own history page plus one authoritative reference (a state encyclopedia, a National
  Register nomination on NPGallery). Never forums, Facebook groups or rail fan sites.
- **Live page**: `curl -s -A "Mozilla/5.0 Chrome/131" "https://www.rallytakesthetrain.com/museums/<slug>?x=$RANDOM"`.
  Its post body: `?format=json`, `item.body`; the stored part runs from `<div class="rtt-post rtt-mu-page` to
  `\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">`. The exact stored body (for hashes) comes from
  `tools/museum/agent/stored.js` in the admin tab.
- **Checks** (all in `tools/museum/`):
  - `python3 tools/museum/audit_page.py <slug> [saved page.html]`: every line must be ok.
  - `node tools/museum/agent/xm.mjs <worktree> <slug>`: title, description, H1, opener, Christmas questions and Events the
    Worker will produce with your entries (before the merge).
  - `node tools/museum/agent/hero.mjs <worktree> <slug> <saved page.html>`: the photo header.
  - `SLUG=<slug> OUT=qa.json node tools/museum/agent/qa.mjs <saved page.html>`: overflow, target sizes, tiny text and axe at
    320 to 1360px with every fold open.
  - `SLUG=<slug> IDS=christmas,story,trips node tools/museum/agent/shot.mjs <saved page.html>`: screenshots; look at them.
  - `node tools/museum/agent/buttons.mjs <slug>`: the live buttons (post alert button, sold-out dialog, quick nav).
- **Images**: FareHarbor item JSON `images[].image_cdn_url`; the railroad's Christmas pages (`og:image`). Look at each and
  check the 21:9 crop at 50% 58% before choosing the header photo.

## 6. Publishing the post (the Squarespace admin tab)
One Chrome tab is signed in to the Squarespace admin. Use only short `javascript_tool` scripts in it; never navigate it,
never open tabs. Steps:
1. `tools/museum/agent/stored.js` with your slug: note the stored body's hash, and save that exact body as
   `tools/museum-posts/<slug>.prev.html` (check `sha256sum` matches).
2. Build `<slug>.html` with your `<slug>.model.py` from `.prev.html`. Commit both and the builder, push.
3. `tools/museum/agent/publish.js` with the full commit sha and both SHA-256s. It refuses when the stored body changed
   since step 1 or the fetched file differs; then start again from step 1 on the new stored body.
Write only to your own post. Script output must be booleans, numbers and short text (URLs and long hex ids get blocked).

## 7. House rules (strict)
No em or en dashes, no exclamation marks (except the kids section, "Rally's Train Explorer", which keeps its own voice:
leave it alone), never "magical", "magic", "unforgettable", "nestled", "boasts", "in the heart of". Facts only from the
railroad's site, FareHarbor, its FAQ or an authoritative history reference, with the date checked. No prices in titles
or descriptions. No Rally book ads on museum pages. Keep every true existing fact, the kids toggle and Rally's Train
Explorer, Museum Verified blocks, verified museums' coloring books, passport and claim boxes. Never merge, force-push,
amend a pushed commit or delete branches. Never print tokens or passwords. Never change account settings without Matt.

## 8. Done means (report each line)
- `MUSEUM_XMAS` entry: `titles`, `h1` (110 characters or fewer), `desc` (158 or fewer), `hook`, `histLine`, a sources
  comment, `why` with the Search Console queries, positions and CTRs (and which were under their CTR line).
- `MUSEUM_HERO` entry with a Christmas photo first (or say why there is none).
- Post published: Christmas cards (or sold-out handling, playbook 9b), projected price lines, "See live pricing" buttons
  to each item's commission link, train-named links to the ride pages, the two-sentence disclosure, FAQ links to the
  fare table, Sources, `publishOn` and the post's JSON-LD `datePublished`/`dateModified` set to now. Builder committed.
- Ride data fixes where FareHarbor disagreed with `trains.json`.
- Tests: the full worker suite, compared with a clean `origin/main` (only failures that also fail there are allowed).
- `audit_page.py` ok on every line except the hook (it needs the merge); `qa.json` no overflow and zero axe violations
  on the post's own parts; screenshots looked at; `buttons.mjs` ok after the merge.
- Branch `museums/<slug>` pushed (full sha). Working alone: open the PR yourself (body: what changed, what you checked,
  the page link) and give Matt the link. In a batch: a line on the board, and the lead opens the PR.
- Anything for the lead or Matt (shared-code bugs, doubts), each with evidence.
