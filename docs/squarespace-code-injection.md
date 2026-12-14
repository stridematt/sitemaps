# Squarespace code injection: what lives outside this repo

A lot of the live site runs from Squarespace's site-wide **Code Injection**, not from this repo or the Worker. This is
the map of it, read from the admin on Dec 7 2026, so an agent knows a feature exists before building it again.

**Where:** Squarespace admin (Matt's Chrome, `https://rally-takes-the-train-site.squarespace.com`) > Pages > Website
Tools > Code Injection (`/config/pages/code-injection`). Five boxes; the first two are used:

| Box | Size (Dec 7) | What |
|---|---|---|
| HEADER | about 322 KB, 75 comment-labelled blocks | runs in `<head>` on every page |
| FOOTER | about 319 KB, 39 blocks | runs before `</body>` on every page |
| Lock page, Order confirmation (2 boxes) | empty | |
| Order confirmation page | 666 characters | Google Customer Reviews opt-in (Merchant Center 5870828577) |

Every block starts with an HTML comment that says what it is, when it was added and how to undo it. Read the comment
before touching a block.

## How to read and edit it safely

- The boxes are CodeMirror 5 editors. In the admin tab: `const E = [...document.querySelectorAll('.CodeMirror')].map((e) => e.CodeMirror)`;
  `E[0]` is HEADER, `E[1]` is FOOTER. `E[0].getValue()` gives the whole text.
- **Change one block, never the whole box.** Find the block by its comment, compute its start and end in the text, and
  use `E[0].replaceRange(newText, E[0].posFromIndex(start), E[0].posFromIndex(end))`. Check every string you replace
  occurs exactly once inside the block first.
- Before saving, parse the script: `new Function(js)` on the block's script body. Then click Save (the button only
  appears after a change). Reload the page and read the value back to confirm it saved.
- The live pages pick a change up within about 10 minutes (the Worker caches finished pages; flagship guides and
  weekend pages are cached 5 to 10 minutes).
- The browser tool shows only about 1,000 characters of any result, so read long text in slices.
- **Only one agent edits code injection at a time.** Two agents saving the same box overwrite each other with no error.
  Prefer moving a feature into the Worker (as Stay22 was on Dec 7, `wkStay22`) so no city build needs this box.
- Many HEADER and FOOTER scripts are also found by the Worker's `externalize` step on flagship pages and served as
  `/rtt/s/<hash>.js|css` files; the source of truth is still this box.

**Dec 14 2026:** nine dead blocks were removed (Thanksgiving translations and pop-up styles, Black Friday Kindle
pop-up, auto ad note v6, ad-free Christmas sale, Halloween inline widgets, plan loader v1, Stay22 test, mobile tap fix).
The tables below still list some of them; the boxes as they are now, and each removed block, are in
`backups/code-injection/2026-12-14/` (docs/origin-slimming.md, section 3).

## HEADER blocks (in order, Dec 7 2026)

| Offset | id or tag | What (from its comment) |
|---|---|---|
| 0k | `rtt-builtin-redirect` | Built-in domain redirect (Dec 1): rally-takes-the-train-site.squarespace.com visitors and crawlers go to www |
| 1k | `rtt-top-card-css` | Black Friday top card, early render (Nov 26): Kindle+ free trial card on US Christmas event pages |
| 19k | script | Thanksgiving 2026 translations (pop-up and bar), language from `<html lang>` set by the Worker |
| 70k | script | Owner preview v1 (Nov 25): the site owner browses with no ads loading |
| 72k | script | Ad speed-up v1 (Nov 24): preloads Google's ad script and connections |
| 73k | script | Consent v2 (Nov 16): follows the Squarespace cookie banner for analytics and ads |
| 80k | script | Europe: one consent prompt v1 (Nov 24). Since Dec 9 2026 the Worker shows its banner (`#rtt-cc`) as one slim line: `worker/src/cookiebar.js` swaps the banner's words inside this block and adds `<style id="rtt-cc-slim">`. If you edit the banner text here, update `CC_OLD` in that file (until then the old words show in the new shape) |
| 82k | script | After-signup route (Nov 24): weekly-alerts pop-up sends new subscribers on |
| 83k | script | Kids-view ad guard (Nov 24): no ads on the `/museums/` "For kids" view |
| 85k | script | Ad-Free Season Pass check (Nov 24): Squarespace member site pass holders see no ads |
| 90k | script | Ad-blocking recovery v1 (Nov 29): Google Funding Choices |
| 92k | script | Ad-Free sales page v2 (Nov 27) |
| 125k | script | Member menu fix v2 (Nov 24) |
| 128k | script | Pop-up ad-free offer v2 (Nov 24) |
| 135k | style | Post-signup ad-free prompt v2 (Nov 24) |
| 144k | script | Ad-free click tracking (Nov 24) |
| 145k | script | After-signup route, city guides (Nov 24) |
| 148k | script | Mediavine script wrapper (Nov 22); keep directly after the consent block |
| 149k | style | Cookie banner style (Nov 16) |
| 151k | script | SEO: tag archive pages noindex (Nov 10) |
| 151k | script | Language and country signals for international pages (Nov 10) |
| 190k | script | Kids pages pixel guard (COPPA): no Meta, TikTok, Google Ads or GTM on kids-facing pages |
| 191k | script | Pixel delay (Nov 10): Meta, TikTok and Tag Manager load late |
| 193k | script | Google Tag Manager; TikTok Pixel |
| 195k | script | Google tag (gtag.js), GA4 `G-XZGK9M350Q`; "ANALYTICS part 1 of 2" |
| 196k | script | Opt this browser out of tracking (`?notrack=1`) |
| 198k | style | Rally header: solid white, sticky, compact on scroll, seasonal bar (`.rh-bar`), Buy The Book button |
| 225k | script | Hide Christmas event listings the day after they end |
| 230k | meta | AdSense v3 (Nov 24): Auto ads everywhere except the homepage, plus in-article spots |
| 251k | style | AdSense extras v1 (Nov 24): extra manual ad spots |
| 258k | style | House promos v1 (Nov 24): our own promo when Google has no ad |
| 262k | style | Sticky bottom ad spacing v2 (Nov 25) |
| 264k | style | YouTube live card off (Nov 24) |
| 265k | `rtt-vt-loader` | Christmas pages: header, announcement strip and plan bar stay in place during view transitions |
| 268k | style | Thanksgiving pop-up styles (script removed Nov 27) |
| 292k | script | Grief article candle CTA v1 (Nov 26) |
| 304k | `rtl-hb-css` | Christmas Live in the site header (Nov 30). Its script also draws the phone strip at the top of every page (`a.rtl-ms`). Since Dec 9 the Worker rewrites that part of the script on the way out, so the strip says "Remove Ads" and opens `/ad-free` (`worker/src/topstrip.js`). If you edit this script in Squarespace, keep the five strings listed in `STRIP_ADS` or update them there; otherwise the strip goes back to "Free Christmas Live App" |
| 314k | style | Footer fill under the sticky ad (Dec 1) |
| 314k | style | Ad-free pass Christmas sale on `/ad-free` (Dec 1, until Dec 10) |
| 317k | script | Rally house ad, site-wide (restored Dec 3): first in-content ad slot on English pages |
| 320k | script | Stay22 on the moved this-weekend pages (`CITY` table: NYC, Chicago). Superseded by the Worker's `wkStay22` (Dec 7); safe to delete once both cities are checked |
| 323k (last) | `rtt-tapfix-css`, `rtt-tapfix-js`, `rtt-tapfix-css2`, `rtt-tapfix-css3` | RTT mobile tap fix v1 to v3 (Dec 12 2026). A stopgap added in the admin the same day, before the agent had read rule 5 of AGENTS.md; the same fixes ship in the Worker with PR `ux/mobile-tap-fixes` (`hubads.js`, `trains.js` `TR_TAP_CSS`, `livelink.js` `LIVE_TAP_CSS`). **Delete the whole block** (from `<!-- RTT mobile tap fix v1` to `<!-- /RTT mobile tap fix -->`) once that PR is live. Until then both run; they do the same thing, so nothing doubles |

## FOOTER blocks (in order, Dec 7 2026)

| Offset | id or tag | What |
|---|---|---|
| 0k | note | 14 site-wide inline scripts moved to an external file (Nov 10) |
| 1k | noscript | Google Tag Manager (noscript) |
| 1k | style | Sticky buy CTA removed (Nov 16); its script lives in `rtt-site-v1.js` |
| 1k | script | ANALYTICS part 2 of 2: the event layer (GA4 events) |
| 3k | script | Shop schema: Product, Breadcrumb and ItemList |
| 3k | style + script | Christmas train ticket alert, inline widgets |
| 27k | style + script | Halloween train ticket alert, inline widgets |
| 53k | style + script | Outbound pop-up v2 (Nov 10): boarding-pass pop-up on links to other sites |
| 67k | script | Schema additions (Oct 19): social profiles, kelsey@ email, Wikidata ids for the book |
| 78k | script | Schema cleanup: Squarespace's own WebSite, Article and microdata |
| 78k | `ke-gate-css` | Site-wide click gate (Nov 2): outside links ask for an email or an Amazon add-to-cart |
| 111k to 113k | markup | Book flip-through (title page, last page CTA, CTA band) |
| 121k | style | YouTube unlock option on the events filter and map gates (Nov 5) |
| 136k | script | Survey GA4 events (Nov 11): embedded GHL surveys |
| 137k | script | Christmas Eve services: church-sent live updates (Nov 13) |
| 137k | `rtt-city-num` | City page numbers (Nov 14): one visit per city page, unverified listings on screen |
| 211k | `rtt-plan-loader` | Create Your Christmas loader (Christmas pages only; the planner itself is the Worker's `plan-core.js`) |
| 219k | script | Book ads between events (Nov 26): Amazon affiliate cards |
| 262k | script | Black Friday Kindle pop-up (through Nov 28; safe to delete) |
| 289k | `rtt-ft-bf` | Footer links (Nov 27, Nov 30) |
| 290k | `rtt-xn-gifts` | Gift guide line under the Merry Christmas page |
| 292k | script | Auto ad note v6 (Nov 27): a message next to every AdSense auto ad |
| 315k | script | Christmas Live city and event strip |
| 316k | script | Cyber Week top anchor (Nov 28; served by the `rally-cyber` Worker, Nov 29 to Dec 2) |
| 316k | script | Christmas Live home-screen app manifest (Dec 4) |
| near the end | script | RTT Christmas alerts pop-up v8 (Nov 8 and 10). Since Dec 9 English pages get v10 from the Worker ([popup.md](popup.md)); this block stays for the other 32 languages and stands down by itself where v10 runs |
| 317k | script | Christmas Live loader (pop-up from `embed.js`), no vignette on globe links. Since Dec 8 the Worker's bell loader (`worker/src/bell/`) sets `rtl-ask-n = 2` first, so this block loads `embed.js` only until a visitor has seen the pop-up; keep its `rtl-ask-n >= 2` check (docs/browser-notifications.md). Since Dec 9 the pop-up is retired: the bell loader also sets `window.__rtlp` and `rtl-promo-live`, so this block returns at once and never loads `embed.js`. The block can stay; to bring the pop-up back, change the Worker's loader, not this block |
| 318k | `rtt-gift-search` | Gift search box on `/best-christmas-gifts-for-kids` (see docs/gift-search.md) |

To refresh this table, run in the admin tab (prints in 950-character slices):
`const H = [...document.querySelectorAll('.CodeMirror')].map((e) => e.CodeMirror.getValue());` then for each box, list
every `<!-- comment -->` with the id or tag that follows it and its offset in KB.
