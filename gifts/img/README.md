# Gift hub images

Source files for the gift hub header photo. They are **served from R2**, not from GitHub Pages or the footer:

- Bucket `rally-event-images`, key `events/<name>.jpg`
- Public URL `https://www.rallytakesthetrain.com/img/events/<name>.jpg` (rtt-images Worker, one-year immutable cache, same origin)
- File names must match `[a-z0-9-]+.jpg`

Upload (from the repo root, after `git pull`):

```
for f in 960 560 wide; do npx wrangler r2 object put "rally-event-images/events/gift-hub-family-$f.jpg" --file "gifts/img/gift-hub-family-$f.jpg" --content-type image/jpeg --remote; done
```

If a photo changes, use a new file name (the cache is immutable).

## Widget script (gifts/public/inject.js)

The widget script is also served from R2, as `https://www.rallytakesthetrain.com/img/events/gift-hub-widget.js` (cached 5 minutes,
revalidated). The Squarespace footer only holds the small loader in `gifts/public/loader.html`, which does nothing outside the
gift guide pages. To release a new widget version, after the PR is merged and pulled:

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler r2 object put rally-event-images/events/gift-hub-widget.js --file gifts/public/inject.js --content-type "application/javascript; charset=utf-8" --remote
```

Dec 4 2026 release: age guide cards are now equal height and mobile first, every card has a Save button, and the age pages carry a gift list banner, an "Add all to my Amazon cart" block and a sidebar box (see `docs/gift-search.md`). After uploading, hard reload an age page (the file is cached for 5 minutes) and check that the cards line up, Save fills the heart, and the cart link opens Amazon.

No footer edit is needed for a release. (The rtt-images Worker must have been deployed once with the `.js` change in `images-worker/`.)


## Site-wide gift finder card (teaser)

`gifts/public/teaser.js` is a 4 KB card that sends a parent from any Christmas page to the finder with the age already chosen (`/best-christmas-gifts-for-kids?age=N#rgs`). It makes no network requests and stores nothing.

Release (same pattern as the widget):

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler r2 object put rally-event-images/events/gift-hub-teaser.js --file gifts/public/teaser.js --content-type "application/javascript; charset=utf-8" --remote
```

Where it shows: the home page, `/christmas-*` pages (except trackers and church services), coloring pages, Santa train pages and Christmas blog posts, Oct 15 to Dec 25 only. To put it anywhere else, add a code block containing `<div data-rtt-gift-finder></div>` (optional `data-age="5"` and `data-title="..."`). Add `?rtt_gf=1` to any URL to preview it outside the season.

The footer loader (`gifts/public/loader.html`) decides what to load: the full widget on gift pages, the teaser on the pages above, nothing elsewhere.

## Hub hero

`gifts/hero/hero.html` is the hero at the top of `/best-christmas-gifts-for-kids`: the family photo, the three trust points, the byline with an updated date, and the stats, with no animation and no scripts. It lives in the Squarespace page's code block, in place of the old snow banner (`<header class="rhh ...">`) and the old `<div class="rh-intro">`. The widget header under it no longer shows the photo, so the photo appears once. Change the "Updated" date and the "Dec 4" stat together when the guide is refreshed.
