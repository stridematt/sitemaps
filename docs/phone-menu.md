# The phone menu and its Christmas Live card: how it is built

Shipped Dec 4 2026 in PR #475 (commits eb5be23 and 9cc1424). Code: `worker/src/menu.js`. Test: `worker/test/menu.test.mjs`. This doc is
written so another agent can change it, or rebuild it from nothing, without asking.

## 1. What Matt asked for and what visitors see

Matt, Dec 4 2026: "mobile optimize the mobile menu. make this Christmas Live button pop and make people want to click
it. make it at bottom of list on accordion menu on mobile. make it pop."

Before: Squarespace's phone menu listed Christmas Live first, as a small red "Free Christmas Live App" pill. The pill
came from the header code injection (`rtl-hb-css`, see [squarespace-code-injection.md](squarespace-code-injection.md)).
The planner's "My Christmas plan" bar sat over the bottom of the open menu.

Now, on phones (under 800px wide), when the menu opens:

```
 Rally Takes the Train            [x]
 Christmas Train Rides              >      main sections (headnav.js puts them first)
 Christmas Events                   >      the current page is red
 Christmas Eve Tracker              >
 Christmas Gifts For Kids           >
 MORE                                      headnav.js heading
 Train Museums                      >
 ...
 ┌─────────────────────────────────────┐
 │ [video  ]  ● FREE CHRISTMAS LIVE APP│   pinned to the bottom, always in view
 │ [LIVE   ]  Watch Christmas happen   │   navy card, gold border, a faint star field
 │ [San José] live around the world     │   a sheen passes over it 3 times, then stops
 │            3,773 videos from 1,147  │
 │            cities. New ones every day│
 │ [         Watch now  →            ] │   gold button, the arrow nudges
 └─────────────────────────────────────┘
```

- The picture is the newest Christmas Live video's thumbnail, with a red blinking LIVE badge and the video's city.
- If the planner knows the visitor's city (`plan.live`, saved when they share their location, see
  [create-your-christmas.md](create-your-christmas.md)), the card reads "Watch Christmas happen live in *Encinitas*"
  and links to `/christmas-live-around-the-world?city=encinitas-ca`.
- The card is hidden on `/christmas-live-around-the-world` itself.
- The planner bar (`#rpl .rpl-bar`), its toast and the phone strip (`.rtl-ms`) are hidden while the menu is open.
- Desktop is untouched by `menu.js` (all its CSS sits inside `@media (max-width:799px)`).

## 2. Where it plugs in

```
Squarespace HTML ─▶ Worker rtt-hreflang (worker/src/index.js) ─▶ siteDiet(html, path)
                     … hnInject(ssInject(menuInject(planInject(siteDietOnly(html, p), p), p), p) …
                                         ^^^^^^^^^^ adds MENU_HTML just before </body>
```

- `menuInject(html, path)` adds `MENU_HTML` (one `<style id="rtt-mm2-css">` and one
  `<script data-cfasync="false" id="rtt-mm2">`) once, just before `</body>`.
- It skips pages with no `header-menu` in the HTML, paths under `/config /cart /checkout /commerce /account /s /api
  /static`, and pages that already have `id="rtt-mm2"`. That keeps `siteDiet` idempotent: a test checks
  `siteDiet(siteDiet(x)) === siteDiet(x)`.
- `MENU_HTML` must not contain any `SITE_DIET` signature (the strings siteDiet strips). The test checks that too.
- `data-cfasync="false"` keeps Cloudflare Rocket Loader from delaying the script.
- Nothing in Squarespace changed. The old header pill code is still in the code injection and is overridden, not removed.

## 3. The Squarespace DOM it works on

```html
<div class="header-menu">                                  <!-- the phone menu overlay, position:fixed -->
  <div class="header-menu-nav-folder" data-folder="root">  <!-- overflow-y:scroll, Squarespace's scroller -->
    <div class="header-menu-nav-folder-content">           <!-- flex column; menu.js calls this fc -->
      <div class="header-menu-nav-wrapper">                <!-- the items; headnav.js reorders these -->
        <div class="container header-menu-nav-item"><a href="/christmas-train-rides">…</a></div>
        …
      </div>
      <div class="user-accounts-link header-menu-nav-item"><a>Login</a></div>  <!-- hidden by headnav.js since Dec 6 -->
    </div>
  </div>
</div>
```

The menu is open when `body` has the class `header--menu-open`.

## 4. The script, step by step (`build()`)

1. Guard against running twice with `window.__rttMm2`. Bail out on cart, checkout and account paths.
2. Find the Christmas Live link: `.header-menu .header-menu-nav-item a[href*="christmas-live-around-the-world"]`,
   its item (`.header-menu-nav-item`) and the folder content (`.header-menu-nav-folder-content`). If the item already
   has `data-mm2`, stop.
3. Mark the item `data-mm2="1"`, add class `rtl-mm` (the class the old header code uses, so its leftovers stay
   scoped), and add `rtt-mm2` to `<html>`. Every list style is behind `html.rtt-mm2`, so nothing changes on a page
   where the script didn't find the link.
4. `fc.appendChild(item)`: the item leaves the wrapper and becomes the last child of the folder content, after
   everything else.
5. On the live page, hide the item and stop.
6. Read `plan.live` from `localStorage["rtt-plan-v1"]`, ignored if older than 30 days. Build the link:
   `/christmas-live-around-the-world?[city=<hub>&]utm_source=site&utm_medium=menu&utm_campaign=christmas-live`.
7. Replace the old `<a>` with a new `a.rtl-mmc`. A new element drops all of Squarespace's and the old pill's inline
   behaviour. `data-google-vignette="false"` stops an AdSense interstitial on the click. The `aria-label` holds the
   full sentence, because the visual text is split across spans.
8. `paint(g)` writes the inside. With no data yet it shows "Tree lightings, markets and Santa from cities
   everywhere." and no picture. With data it shows the picture, the city and the counts. All text goes through `esc()`.
9. Track clicks (section 6).
10. Watch `body`'s class with a `MutationObserver`. The first time the menu opens, fetch the globe data, repaint and
    send `live_menu_card_view`. Nothing is fetched for visitors who never open the menu.
11. `build()` runs at DOMContentLoaded, again at 800ms and again at 2.5s, because Squarespace can draw the menu late.
    Step 2's guard makes the repeats free.

### Data: rally-social `/api/globe`

The Christmas Live Worker is `rally-social` (`https://rally-social.billowing-wave-c5de.workers.dev`). It is
dashboard-edited and not in this repo. The script reads:

```js
{ totals: { videos, cities },               // older responses: posts instead of videos
  cities: [{ hub, city, n }],               // used for the city name and, without totals.cities, the count of n>0
  latest: [{ id, thumb, hub, city, event }] }  // the first with id and thumb is the card's video
```

- Thumbnail: `<API>/t/<id>`. `onerror` removes the `<img>`, which leaves the navy box with the LIVE badge.
- Cache: `sessionStorage["rtt-mm-g"] = {t, g}` for 10 minutes, so menu opens on the next pages don't refetch.
- If the request fails, the card keeps the generic text. It never breaks the menu.

## 5. The CSS, and the traps already hit

Everything is in `@media (max-width:799px)`, with a separate `prefers-reduced-motion` block.

- **Pinning the card.** The card item is `position:sticky; bottom:0; margin-top:auto`, inside the flex-column folder
  content, which gets `min-height:100%`. The first build put `overflow-y:auto` on the folder content instead. That
  made it a second scroller taller than the screen, so the card sat below the fold (it measured 621 to 848px on a
  780px screen). Fixed in 9cc1424: let Squarespace's `header-menu-nav-folder` be the only scroller. With
  `min-height:100%` and `margin-top:auto`, the card sits at the bottom when the list is short and sticks there when
  it is long. A white gradient behind the card (`#fff 22%`) keeps the list from showing through.
- **Safe area.** The card's bottom padding is `calc(12px + env(safe-area-inset-bottom))` for the iPhone home bar.
- **The list.** Items other than the card are left aligned, at least 48px tall, with a 1px divider and a CSS chevron
  (`a:after`, a rotated border, `#b8443a`). The active item (`--active`) is red. `.header-menu-nav-item-content` is
  `display:contents`, so the chevron lines up whether or not Squarespace wraps the label.
- **Specificity.** Squarespace and the header code injection both use `!important`, so the list rules start with
  `html.rtt-mm2 .header-menu …` and use `!important` too. If a rule doesn't take, add specificity. Don't remove theirs.
- **Short screens** (`max-height:640px`): a smaller picture (60×72), a 16px headline, no counts line, 44px rows.
- **Animation.** The card slides in (`rtlmmin`, only when `body.header--menu-open`), the sheen runs 3 times, the LIVE
  dot blinks and the arrow nudges (`rtlgo` from the header code). All of it is off under reduced motion.
- **Contrast.** White on `#13224a` and navy `#0b1530` on gold `#f2c14e` both pass AA. Focus ring: 3px `#172235`.
- **Fonts:** Fraunces for the headline, Nunito for everything else (the site's fonts).
- **No emoji** anywhere (Matt: it looks like AI slop). The arrow is `&rarr;`.

## 6. Tracking (GA4 via `gtag`)

| Event | When | Params |
|---|---|---|
| `live_header_click` | the card is tapped | `placement: "mobile_menu_card"`, `city: <hub or "">` |
| `live_menu_card_view` | the first menu open on a page | `city` |

The old pill sent `live_header_click` with `placement: "mobile_menu"`, so the two can be compared in GA4.

## 7. How it lives with the other header layers

- **`rtl-hb-css` (Squarespace header code injection, Nov 30):** made the old pill and defines `.rtl-rec` and the
  `rtlgo` keyframes, which the card reuses. menu.js runs after it and replaces the pill's link, so the pill never shows.
- **`headnav.js` (Dec 6):** reorders the phone menu (the four main sections, then a "More" heading and the rest) and
  hides Login and the cart in the menu (they moved to the footer). Its `kind()` returns `"live"` for the Christmas Live
  item and puts it in the tail, and menu.js then moves it out of the wrapper to the very bottom. Either script can run
  first: headnav only reorders children of the wrapper, and menu.js takes the item out of the wrapper. If you change
  either one, keep Christmas Live out of headnav's main and More groups.
- **The planner (`plan.js` / `plan-core.js`):** menu.js only reads `rtt-plan-v1` and never writes it. It hides the
  plan bar while the menu is open.
- **`xhsettle.js`, `sitesearch.js`:** they don't touch the phone menu.

## 8. Tests

`worker/test/menu.test.mjs` uses jsdom, with a stubbed `fetch` and `gtag`:

- injected once; skipped on `/cart` and on pages without a menu; no SITE_DIET signatures; siteDiet stays idempotent;
- the card is the last child of the folder content, with the headline, Watch now and the UTM link;
- after `header--menu-open`: the counts ("3,776 videos from 696 cities"), the `/t/123` picture and the city; the click event;
- with `plan.live` saved: `?city=encinitas-ca&` and "live in Encinitas";
- hidden on `/christmas-live-around-the-world`.

Run: `cd ~/sitemaps/worker && node test/menu.test.mjs`. CI runs it in `.github/workflows/worker.yml` (the `menu`
entry in the unit list). If you add a test file, add its name to that list.

## 9. Checking it on the live site before merging

jsdom can't check layout. Look at the real menu at phone size in Matt's Chrome (Claude in Chrome), in a new tab:

1. Push the branch, then load your commit's `menu.js` from jsDelivr: `cdn.jsdelivr.net/gh/stridematt/sitemaps@<sha>/worker/src/menu.js`.
2. On any www.rallytakesthetrain.com page, run this in the page (javascript tool). It builds a 390px iframe of a real
   page, injects the branch's style and script, and opens the menu:

```js
document.body.innerHTML='';const f=document.createElement('iframe');
f.style.cssText='width:390px;height:780px;border:0;display:block;margin:10px auto';
f.src='/christmas-events-for-kids?rtt_ads=off';document.body.appendChild(f);
await new Promise(r=>f.onload=r);await new Promise(r=>setTimeout(r,2500));
const w=f.contentWindow,d=w.document;
const m=await import('https://cdn.jsdelivr.net/gh/stridematt/sitemaps@<sha>/worker/src/menu.js');
const t=d.createElement('div');t.innerHTML=m.MENU_HTML;d.head.appendChild(t.querySelector('style'));
const s=d.createElement('script');s.textContent=t.querySelector('script').textContent;d.body.appendChild(s);
await new Promise(r=>setTimeout(r,500));d.querySelector('.header-burger-btn').click();
await new Promise(r=>setTimeout(r,1800));
const c=d.querySelector('a.rtl-mmc').getBoundingClientRect();[Math.round(c.top),Math.round(c.bottom),w.innerHeight]
```

3. Screenshot or zoom on the iframe. Pass: `bottom <= innerHeight`, the whole card is visible, no item hides behind
   it, and the plan bar is gone. Also try `height:600px` (the short-screen rules).
4. `?rtt_ads=off` keeps ads out of the way. It shows an "Ads off (owner preview)" toast, which is fine.
5. This test doesn't touch localStorage. If you set `rtt-plan-v1` to test the visitor's-city card, put Matt's value
   back afterwards. Close the tab when done.

## 10. Common changes

| Change | Where |
|---|---|
| Card wording | `paint()` in the script: `head`, the counts line `n`, the kicker, "Watch now". Keep the `aria-label` in step 7 matching. Update the test regexes. |
| Colours or size | the `.rtl-mmc*` rules. Check contrast stays AA. |
| A different link or UTM | `href` in `build()`. Update the test's href regex. |
| Show it on desktop too | not this file. The desktop header button belongs to `headnav.js` (`.rtt-hn-live`). |
| A translated card on other-language pages | `paint()` would need a language table keyed on `document.documentElement.lang`, the same way the planner does `PLAN_LABELS` in `plan-core.js`. |
| Rebuild from scratch | follow sections 3 to 5 in order, then run section 8's tests and section 9's live check. |

## 11. Shipping

Branch → PR → CI (`worker.yml`) → **Matt merges**. Before asking him to merge, confirm the PR is mergeable (see
[AGENTS.md](AGENTS.md) section 2). A merge to `main` deploys the Worker through Cloudflare Workers Builds within
minutes, and the change shows on the next uncached page load.

## Dec 11 2026: every link tappable (menu QA)

Matt: "audit and fix our mobile menu to make sure everything is clickable."

Found at 375 x 667 (iPhone SE size): the pinned Christmas Live card (195px) sat over Free Lesson Plans, Our Story and
Blog. A tap where those links showed through opened Christmas Live, and nothing hinted that the list scrolled. At 390 x
844 every link was clear. Also: nothing made room for Google's bottom anchor ad, which sits over everything; the close
button said "Open the menu" and had no `aria-expanded`; the card's LIVE badge and city were 11 and 11.5px.

Now (all in `worker/src/menu.js`):
- **`fit()`** runs on every body class change (the menu opening and closing) and on resize. With the menu open, it
  measures where the last link ends as if the list were scrolled to the top. If the pinned card would start above that,
  it adds `html.rtl-mm-flow`, which makes the card `position:static`: it sits after Blog, and you scroll to it. Otherwise
  the card stays pinned, as asked on Dec 4. Measured on the live menu: 667 and 740px tall phones flow; 844 pins.
- **The card leaves room for the anchor ad:** `.rtl-mm` bottom padding adds `var(--rtt-anch,0px)` (set by the site's
  anchor watcher). With a 100px ad, the pinned card at 844px flows above it, and at 667px every link and the card scroll
  clear of it. Google's ad is never hidden, which would break AdSense policy.
- **The close button:** `aria-expanded` is true or false, and `aria-label` reads "Close the menu" or "Open the menu".
- **Labels:** `.rtl-mmc__live` and `.rtl-mmc__from` are 12px.

How it was checked: a same-origin iframe at 375x667, 360x740 and 390x844, with the menu opened by its own button. For
every link, `elementFromPoint` at its center (and 12px in from each side) must return the link. This was run with the
list at the top and at the bottom, with and without a simulated 100px anchor ad.
