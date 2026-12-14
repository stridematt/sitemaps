# Squarespace code injection backup, Dec 14 2026

Site-wide HEADER and FOOTER code injection (Squarespace: Website, Website Tools, Code Injection), saved before and
after removing 9 blocks that were dead weight on every page (docs/origin-slimming.md, section 3, rows 1 to 4 and 6 to 10).

| File | What |
|---|---|
| `header-before.html.txt`, `footer-before.html.txt` | The boxes exactly as they were before the change (SHA-256 of the editor text starts `57276bf59a99412c` and `2b66685c6be3fa46`) |
| `header-after.html.txt`, `footer-after.html.txt` | The boxes as saved (`f32b98630398be8c`, `ce01fd71c3be4c73`) |
| `removed/NN-*.html.txt` | Each removed block on its own, NN is its row in docs/origin-slimming.md |

Saved as `.txt` so GitHub Pages does not publish them as pages.

## What was removed

| Row | Box | Block | Size |
|---|---|---|---|
| 1 | HEADER | RTT Thanksgiving 2026 translations | 51.7 K |
| 2 | HEADER | Thanksgiving pop-up styles (the 12 seasonal bar feed rules and `@keyframes rhfeed` were kept, as "RTT seasonal bar feed styles") | 24.7 K |
| 3 | FOOTER | RALLY BLACK FRIDAY KINDLE POPUP | 27.0 K |
| 4 | FOOTER | RTT auto ad note v6 | 23.7 K |
| 6 | HEADER | Ad-free pass Christmas sale (ended Dec 10) | 3.3 K |
| 7 | FOOTER | Rally Halloween train ticket alert, inline widgets | 26.0 K |
| 8 | FOOTER | Rally Takes the Train: Christmas plan (rtt-plan-loader v1) | 7.3 K |
| 9 | HEADER | Stay22 (TEST), replaced by the Worker's `wkStay22` | 2.4 K |
| 10 | HEADER | RTT mobile tap fix v1 to v3, replaced by the Worker (PR #1174) | 2.8 K |

Every page from Squarespace is about 167 K characters smaller (/about: 891,689 to 724,504).

Row 5 (Ad-Free sales page v2) was left in place: it also restyles the sign-up window (`#accountFrame`), which does not
load the /ad-free page's own code injection, so moving it there could change checkout.

## To put a block back

In the Code Injection editor, paste the file from `removed/` back where it was: each block's position is in
`header-before.html.txt` or `footer-before.html.txt` (search for its first line). Or paste a whole `*-before` file over
the box to undo everything.
