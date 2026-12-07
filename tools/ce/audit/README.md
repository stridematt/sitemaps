# Audit tools for the Christmas Eve pages

Look at a page the way a visitor and a crawler get it, before and after a change, without deploying anything.

| File | What it does |
|---|---|
| `flow_audit.js` | Paste into the browser console on the live site: checks one hub > country > state > city > church flow |
| `compose_nyc.sh` | Every NYC-connected page composed locally exactly as the Worker serves it (raw Squarespace page + this repo's renderer + `tools/ce/out/*.sql`), into `$OUT` (default `/tmp/rv`) |
| `axe.mjs` | axe-core, WCAG 2.1/2.2 A and AA plus best practice, at 390px |
| `overflow.mjs` | Sideways scrolling, small tap targets and text under 12px, at 320 and 1280 |
| `shot.mjs` | Screenshot of a whole page or one element, at any width, optionally with a query string |
| `lib/browser.mjs` | Shared launch: only Squarespace, its CDN, fonts, YouTube thumbnails and Cloudinary load |

## Setup (once)

```
cd tools/ce/audit && npm i            # axe-core and playwright
npx playwright install chromium       # or set CHROME_PATH=/path/to/chrome
```

## Use

```
python3 tools/ce/build_sql.py --check && python3 tools/ce/profiles_sql.py     # the out files the pages read
OUT=/tmp/rv bash tools/ce/audit/compose_nyc.sh                                 # c_<church>.html, g_<guide>.html, g_state.html
cd tools/ce/audit
node axe.mjs /tmp/rv/*.html          # expect "violations 1" per page: the moderate "region" note from the site-wide Christmas Live strip
node overflow.mjs /tmp/rv/*.html     # expect only "done"
node shot.mjs /tmp/rv/g_new-york-ny.html 390 /tmp/rv/nyc-390.png
node shot.mjs /tmp/rv/g_new-york-ny.html 1280 /tmp/rv/nyc-1280.png
node shot.mjs /tmp/rv/g_new-york-ny.html 390 /tmp/rv/soon.png '#cg-next' '?rtt-now=2026-12-24T15:10'   # "Starting soon" on Christmas Eve
node shot.mjs /tmp/rv/c_grace-church-new-york-ny.html 390 /tmp/rv/grace-hero.png '.cp-hero'
```

Then open the PNGs and look. Fixed site headers appear in the middle of full-page screenshots; that is how the
screenshot is taken, not the layout. Ads do not load locally, so ad slots are empty space.

One page by hand:

```
curl -s https://rally-takes-the-train-site.squarespace.com/churches/<church_id> -o /tmp/raw.html
curl -s https://rally-takes-the-train-site.squarespace.com/christmas-eve-services/new-york-ny -o /tmp/banner.html
node --no-warnings tools/ce/page/compose.mjs <church_id> /tmp/raw.html /tmp/banner.html /tmp/out.html
node --no-warnings tools/ce/page/compose_guide.mjs new-york-ny catholic /tmp/raw-guide.html /tmp/out.html   # a guide ("" for no tradition)
node --no-warnings tools/ce/page/compose_guide.mjs state-ny "" /tmp/raw-state.html /tmp/out.html             # the New York state page
```
