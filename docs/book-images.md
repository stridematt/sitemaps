# Book pictures (Cloudinary to R2, Dec 21 2026)

Cloudinary switched off the `hxoymedx` account, so every book picture on the site answered 401. The site no longer
uses Cloudinary. The pictures are in R2 (bucket `rally-event-images`, under `book/`) and are served at
`https://www.rallytakesthetrain.com/img/book/...` by the `rtt-hreflang` Worker (`worker/src/bookimg.js`).

## How it works

- **Addresses.** On the way out, the Worker changes `https://res.cloudinary.com/hxoymedx/` (and `cuh5ii34`, the two
  painting films, and `dsbaupchd`, the Light a Candle photo) to `https://www.rallytakesthetrain.com/img/book/` in every
  page, script and data file. Nothing had to be edited in Squarespace, and an old address pasted later still works.
- **Pictures.** `worker/assets/book/` is the master set. A picture missing from R2 is copied there the first time it is
  asked for. The size and crop in the old address (`w_`, `ar_`, `c_fill`, `c_pad`, `f_jpg`) are made once by the Images
  binding and kept in R2 under `book/sizes/`. Sizes go in steps, so made-up widths cannot fill the bucket.
- **Outside scripts.** The house ad, the Christmas Live player and the Squarespace site script carry old addresses
  inside. Their tags point at `/img/book/js/`, which fetches each one and changes the addresses.

## Where the pictures came from

Pages 1 to 7, cover, title page, header, logo, Kelsey and Rally: Squarespace. Pages 8, 10, 11, 12: the files Kelsey
emailed. Page 17 and the Christmas art: Canva. Pages 9, 13, 14, 15, 16: the press PDF (900 px, the rest are 1080).
Coloring and activity thumbnails: rendered from the two PDFs on the site. The phone photos of printed pages (`IMG_5113`
and so on) now show the clean page.

## Adding or replacing one

Put a `.webp` in `worker/assets/book/`, its size in `FILES` and, for an old name, a line in `NAMES`. Give a changed
picture a new name, because sizes are kept in R2 and in browsers for a year.
