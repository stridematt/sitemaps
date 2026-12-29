# The old train museum hub, /train-museums, until Dec 29 2026

Replaced on Dec 29 2026 by the new hub (`worker/src/museum-hub.js`, `docs/museum-hub.md`). Matt: "store the old version in
a backup on github". Everything needed to see it again or bring it back is here.

| File | What |
|---|---|
| `old-hub.html.txt` | The whole old hub as visitors got it on Dec 29 2026: words, styles, the state map, the finder and its data, every museum link, the bucket list, the region lists, the FAQ and the page's structured data. Rename a copy to `.html` to open it |
| `computer.jpg` | How it looked on a computer (taken that morning; a site pop-up is in front of part of it) |
| `phone.jpg` | How it looked on a phone |

The file is the copy the Worker served, so it already has the live totals in it. The original is the Code Block on the
Squarespace page "Train Museums by State".

## See it

`/train-museums?hub=old` shows the old hub for as long as its Code Block is still on the Squarespace page.

## Bring it back

**The quick way.** In `worker/src/museum-hub.js` set `MUSEUM_HUB_LIVE` to `false`. Everyone gets the old hub again and
the new one moves back to `?hub=new`.

**If the Squarespace block was changed or deleted.** Paste `old-hub.html.txt` into a Code Block on that page. It runs on
its own. Then set `MUSEUM_HUB_LIVE` to `false`.

## Keep in mind

- The new hub reads four things from the old block: the state map tiles, the town list (`rtt-mh-data`), the FAQ and the
  link to every museum. Do not delete the Squarespace block until the new hub carries those itself.
- The code as it stood before launch is commit `b7dfc954` on `main` (the merge of pull request 1624).
