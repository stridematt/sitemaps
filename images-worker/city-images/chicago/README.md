# Chicago guide lead image (Dec 18 2026)

Matt's own design in Canva (line drawing of Cloud Gate, the city skyline and Santa's sleigh; not AI-made), cut to the
four sizes every guide image uses (whole drawing kept, centred on white): social 1200x800, `-16x9` 1200x675,
`-4x3` 1200x900, `-1x1` 1200x1200, with the pipeline's XMP metadata (`pipeline/xmp.py`).

To put it live (Matt runs these):

    cd ~/sitemaps && for f in images-worker/city-images/chicago/*.jpg; do npx wrangler r2 object put "rally-event-images/events/$(basename $f)" --file "$f" --content-type image/jpeg --remote; done
    cd ~/sitemaps && npx wrangler d1 execute rally-events --remote --file images-worker/city-images/chicago/image-row.sql --yes

Check: https://www.rallytakesthetrain.com/img/events/christmas-events-chicago-2026-bean-16x9.jpg loads, and the guide's
`og:image` and `x-rtt-img` header change (about 10 minutes, the image Worker caches rows).
