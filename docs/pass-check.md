# The pass check: who gets no ads (v2, Dec 16 2026)

Pass holders (the Lifetime Christmas Event Pass) get no AdSense and no Mediavine. This is how the site decides.

## Why v2

Jacob at Mediavine tested with a pass on Dec 16 2026: signing in through the Ad-Free link worked, but "when we sign in
another way, or open the site in a new tab or on a phone, ads sometimes load for the signed-in pass holder." The old
check fetched the whole `/ad-free` page (about 750 KB) in the visitor's browser and gave up after 3 seconds; giving up
meant "not a member", ads loaded, and that answer was kept for 2 minutes.

## How it works now

| Part | Where | What |
|---|---|---|
| Light answer | `worker/src/passcheck.js`, `GET /rtt/pass` | The Worker asks Squarespace for `/ad-free` with the visitor's cookies and answers `{"member":true}`, `false`, or `null` (could not tell). About 20 bytes, never cached. |
| Header script | Squarespace, Code Injection, header, "RTT Ad-Free Season Pass check" (v2) | Decides, and runs `rttAdGate` callbacks (the ad scripts) only for a real "no pass". |
| Mediavine loader | Squarespace header, right after the consent block | If the pass check is missing altogether, a visitor who looks signed in gets no Mediavine. |
| Ad speed-up | Squarespace header, "RTT ad speed-up v1" | No early download of Google's ad file for a visitor who looks signed in. |

The header script, step by step:
1. **Does the visitor look signed in?** Squarespace's sign-in cookie (`SiteUserInfo` or `siteUserCrumb`), or this
   browser held a pass before, or it was at the sign-in window in the last 30 days. If not: ads, straight away, no check.
2. **If so, no ads until the check has really finished.** No timer gives up. It asks `/rtt/pass`; if that is not there
   (Worker not deployed, or a page the Worker does not serve) it reads the full `/ad-free` page, however long it takes.
3. **Could not tell** (`null`, an error, a 5xx): ask again after 1.5, 3, 6 and 12 seconds. Still nothing: no ads on
   this page, nothing saved, and the next page asks again.
4. **Answers kept:** pass holder for the browser session; a signed-in visitor without a pass for 2 minutes (so a new
   buyer goes ad-free right after checkout). Only real answers are kept now.
5. **Signing in on a page that already has ads:** once Squarespace says they are signed in, the script asks; a pass
   holder gets the page again, without ads, as soon as the sign-in window is closed.

## Text and backups

`backups/code-injection/2026-12-16/`: the header block before (`pass-check-v1-before.txt`) and after
(`pass-check-v2-after.txt`), and `edits.json`, the three exact replacements made in Squarespace's header box.
To go back: put the "before" block in place of the "after" block.

The words in the block that the Worker rewrites as pages are served (the $1 label, `noAdTips`) are unchanged.

## Checked

`worker/test/passcheck.test.mjs` (in CI). On a live page with the answers faked, at phone size:

| Case | Ad scripts requested |
|---|---|
| Pass holder, light answer takes 6 s | none from Mediavine or Funding Choices |
| Pass holder, no light answer, full page takes 8 s | none |
| Pass holder, "could not tell" twice, then yes | none |
| Signed in, nothing answers at all | none (5 tries, then no ads) |
| Signed in, no pass | Mediavine, AdSense, Funding Choices |
| Not signed in | Mediavine, AdSense, Funding Choices, and no check is made |

Not checked: a real pass holder's login on a real phone. Mediavine will test again with theirs.

Pages whose scripts are moved into `/rtt/s/` files (city guides, the events hub) pick up the new header script when
they are next rebuilt; a Worker deploy rebuilds them.
