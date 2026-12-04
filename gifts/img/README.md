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

No footer edit is needed for a release. (The rtt-images Worker must have been deployed once with the `.js` change in `images-worker/`.)
