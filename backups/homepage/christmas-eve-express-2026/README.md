# Rally's Christmas Eve Express, home page section, Christmas 2026

Taken off the home page on Dec 29 2026 so the page can lead with train experiences. Everything needed to bring it back
for Christmas 2027 is here.

| File | What |
|---|---|
| `section.html.txt` | The whole section in one file: words, styles and code. Rename a copy to `.html` to open it |
| `computer-before-christmas.jpg`, `phone-before-christmas.jpg` | How it looks while counting down |
| `computer-on-christmas-eve.jpg` | While Rally is on his way |
| `computer-after-christmas.jpg` | After the trip |
| `image-rally-at-the-window.jpg` | The painting at the top on phones (992 px copy; the original is on Cloudinary, `Rally_Takes_The_Christmas_Train.png`) |
| `image-video-cover.jpg` | The cover of the 2026 YouTube video |
| `video-schema.json` | The video's entry in the page's structured data |

## Bring it back

**The quick way.** The section is still in the home page's Squarespace block ("HOME 04, Seasonal section"); the Worker
only leaves it out. In `worker/src/hometrains.js` set `HOME_EVE_ON` to `true`, and the section and its video schema are back.

**If that Squarespace block was changed or deleted.** Paste `section.html.txt` into a Code Block on the home page. It
runs on its own. Then also set `HOME_EVE_ON` to `true`, or the Worker takes it off again. Add `video-schema.json` to the
page's structured data.

## Change before Christmas 2027

1. The YouTube video: `loEZs7TU8jc` is the 2026 stream. It is in the link, the cover picture, `data-yt`, and the `VIDEO` line
   of the reminder form. The words "Christmas Eve Tracker LIVE 2026" are in two labels, and `video-schema.json` has the 2026 dates.
2. The reminder form posts to the Zapier hook used by the Christmas event forms, with
   `list = christmas-eve-youtube-reminder`. Send a test and see that it arrives.
3. The list of what kids can do on the tracker, if the tracker changed.

The countdown needs nothing: it works out the year by itself (leaves Dec 24 at 09:15 UTC, last stop Dec 25 at 11:00 UTC).
To see another day, add `?preview=2027-12-10` or `?preview=2027-12-24T14:00:00Z` to the address of the saved copy.

## Different from the 2026 page

- After the trip, the live page still showed four empty countdown boxes (0, 00, 00, 00). The saved copy hides them
  (last rule in the styles). The Squarespace block still has this mistake.
- `?preview=` was added, and the parts that belong to the rest of the seasonal section were left out.
- The styles were saved from a browser, so colors and sizes are written the way a browser writes them.
