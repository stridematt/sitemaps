# Working in this repo (read first, every agent, every session)

This repo runs www.rallytakesthetrain.com behind Squarespace: the `rtt-hreflang` Cloudflare Worker (`worker/`), the
Christmas Eve services database tools (`tools/ce/`), sitemaps and scheduled jobs. Matt (Co-Founder and CTO) is the
owner. He reviews and merges every pull request himself.

The goal of the site: every Christmas event and every Christmas Eve service in the world, found through search.
Every page is judged on schema depth, internal linking, and content that is unique and useful to a family planning
Christmas.

## Where to start

| You are working on | Read this first |
|---|---|
| Christmas Eve services (church pages, city guides, NYC) | [docs/agents/christmas-eve-handoff.md](docs/agents/christmas-eve-handoff.md), then [docs/christmas-eve-services-system.md](docs/christmas-eve-services-system.md) |
| Several agents at once | [docs/agents/parallel-work.md](docs/agents/parallel-work.md) and [docs/agents/claims/](docs/agents/claims/) |
| What Matt asked for, in order, and why things are the way they are | [docs/agents/christmas-eve-log.md](docs/agents/christmas-eve-log.md) |
| Gift guides, gift search, the gift list, gifts in the planner and on Christmas Live | [docs/agents/gifts-handoff.md](docs/agents/gifts-handoff.md), then [docs/gift-search.md](docs/gift-search.md) |
| The Christmas Event Lifetime Pass (price, page, free book), the sitewide pop-up, pass banners and ads in the Christmas Live player, the pass check for Mediavine | [docs/agents/pass-and-ads-handoff.md](docs/agents/pass-and-ads-handoff.md), then [docs/pass-popup.md](docs/pass-popup.md) |
| Christmas grief: the hub /christmas-grief, Kelsey's post /blog/first-christmas-without-mom-or-dad, the Light a Candle wall /light-a-candle (all Squarespace) | [docs/agents/christmas-grief-handoff.md](docs/agents/christmas-grief-handoff.md) |
| International pages, trains, planner | [README.md](README.md) "Start here" |

## Standing rules (from Matt; they apply to every task)

1. **Pull requests:** branch from `origin/main`, open the PR with `gh`, wait for CI, then confirm GitHub says it can be
   merged before asking Matt to merge:
   `gh api repos/stridematt/sitemaps/pulls/<N> --jq '.mergeable,.mergeable_state'` must print `true` and `clean`.
   Rebase on `origin/main` first if it does not. Agents never merge, force-push to `main`, delete branches or edit
   the Worker in the Cloudflare dashboard.
2. **Never commit `worker/deploy/rtt-hreflang.min.js`.** CI rebuilds and commits it on `main`. If `npm run bundle`
   touched it, run `git checkout -- worker/deploy`.
3. **Terminal commands for Matt are written whole** and start with `cd /Users/matt/sitemaps &&` so they work from a
   new terminal window. Database loads after a merge look like:
   `cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/ce/out/<file>.sql --yes`
4. **Every URL you give Matt comes with 5 search keywords** for that page.
5. **No sitewide Squarespace code injection as a shortcut.** Page changes go through the Worker.
6. **Church pages are at least 80% unique** (5-word phrases not found on any other church page on the site). The
   build enforces it: `python3 tools/ce/build_sql.py --check` fails below 80, and so does CI.
7. **Voice on pages:** no dashes (– — or " - " as punctuation), no exclamation marks, never the word "magical". Facts
   only from the church's own site, read this season. Never guess a time.
8. **New pages stay out of Google until Matt reviews them** (noindex), unless he says otherwise.
9. **Never type passwords, API keys or tokens**, and never print them. If something is signed out, stop and say what
   access is needed.

## How changes ship

branch → PR → CI (worker tests, uniqueness gate) → Matt merges → Cloudflare Workers Builds deploys `worker/src` in a
few minutes → Matt runs the D1 load command for any changed `tools/ce/out/*.sql` → check the live page.

CI has one flaky test ("served city page matches runHealer", a timestamp that can cross a minute boundary). Re-run it
before treating it as real. `heal.test.mjs` and `sqsp.test.mjs` also fail on `main` locally for reasons unrelated to
Christmas Eve work.

## Tools that are already here

- Compose any NYC page exactly as the Worker serves it, then check it: [tools/ce/audit/README.md](tools/ce/audit/README.md)
  (`compose_nyc.sh`, `axe.mjs`, `overflow.mjs`, `shot.mjs`).
- Search Console data: the Supermetrics connector (data source `GW`, account `sc-domain:rallytakesthetrain.com`).
- Church research: Firecrawl search and scrape; schedules posted as images are read by opening the image in a browser.
