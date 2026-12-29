# The Christmas section on the home page, Christmas 2026

Taken off the home page on Dec 29 2026, with "Happening today" and "Christmas trains this weekend" under it. Rally's
Christmas Eve Express, the dark blue panel that sat inside it, is in `../christmas-eve-express-2026`.

| File | What |
|---|---|
| `section.html.txt` | "Christmas magic for kids, wherever you are": words, styles and code in one file. Rename a copy to `.html` to open it |
| `happening-today.html.txt` | A still copy of the two lists, for the look |
| `stop.html.txt` | "Christmas magic", the second stop in the "Five stops on this page" row |
| `computer-*.jpg`, `phone-*.jpg` | How each part looked |
| `image-rally-in-the-wreath.jpg` | The wreath picture (940 px copy; the original is on Cloudinary, `Rally_Takes_The_Train_Christmas.png`) |

## Bring it back

**The quick way.** The section is still in the home page's Squarespace block ("HOME 04, Seasonal section"), and the two lists
are still made by `trHomeLayer` in `worker/src/trains.js`. In `worker/src/hometrains.js` set `HOME_SEASON_ON` to `true`: the
section, both lists, and the "Christmas magic" stop are back. Set `HOME_EVE_ON` to `true` as well for the Christmas Eve Express.

**If that Squarespace block was changed or deleted.** Paste `section.html.txt` into a Code Block on the home page, put
`stop.html.txt` back as the second item of the stops row, and set `HOME_SEASON_ON` to `true`. The Worker adds the two lists
right after the section.

## Good to know

- The block picks its version by date: Christmas Nov 1 to Jan 6, Halloween Sep 1 to Oct 31, and "Take your kids to see real
  trains" the rest of the year. While `HOME_SEASON_ON` is `false`, none of the three shows. Turn it on before Sep 1 to
  have the Halloween one.
- The numbers in the text (30,265 events, 3,527 cities, 111 countries) are from Dec 2026. Update them.
- The two lists fill in by themselves from the live events and trains, for the town of the visitor.
- The styles were saved from a browser, so colors and sizes are written the way a browser writes them.
