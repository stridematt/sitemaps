/* The Christmas gift pop-up, v3: "Order Rally Takes the Train today, get it before Christmas" (Dec 13 2026). Source for
   giftpop-assets.js (node scripts/build_giftpop.mjs). What it does and why: src/giftpop/index.js, docs/gift-popup.md. */
(function () {
  var W = window, D = document, E = D.documentElement;
  try { if (W.top !== W || W.__rgp1) return; } catch (e) { return; }
  var CFG = {
    tag: 'rallytakesthe-20',                       // Amazon Associates, on every link
    book: 'https://www.amazon.com/dp/B0BLJG8VKL',  // paperback
    kindle: 'https://www.amazon.com/dp/B0HN8Z34LP',
    ku: 'https://www.amazon.com/gp/kindle/ku/gift_landing',
    cover: 'https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_360/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png',
    // the homepage's "Turn a few pages with Rally": the first 7 of 25 pages (Squarespace image ids), with what each says
    // w_1000 is the exact address the homepage uses (same file, already in the browser's cache from there); w_640 for small, plain screens
    img: ['https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_', '/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F'],
    pages: [
      ['0551a307-5c32-4379-8cf6-a94bdd4b60ca', 'Rally the corgi stretched out on the floor beside his dog bed and a packed suitcase, early in the morning. Text: It was quite early to be out of bed, but Rally the Corgi had a big journey ahead.'],
      ['30651d11-7c89-4ec4-b0c5-ef84d0a41633', 'Rally from behind as he imagines his turtle toy, green bone and ball. Text: A suitcase must mean they are going away! So he packed his favorite things to make sure they could play.'],
      ['b77eac05-3d55-437d-a16b-b8a5c5f37bd4', 'Rally and his family walk toward a red train at the Santa Fe Depot in San Diego. Text: A train, a train! Rally ran forward with glee. Imagine all of the things they would see!'],
      ['722ede49-6223-45c8-ad5c-264e98c0102d', 'Rally carried up the steps of the red train car by his dad. Text: Little legs and some very big stairs, meant he needed a boost from his Dad who cares.'],
      ['a3124c40-0942-4759-8595-8734d23109af', 'Rally trots down the aisle between red train seats. Text: First it was time to find their seat. Look at all these people he could meet!'],
      ['06a3ff94-ea39-4ac3-ae87-7444421617be', 'A passenger on a red train seat reaches down toward Rally. Text: Hands reached down to pet his head. Oh, look a corgi! all the kids said.'],
      ['c2002757-e8ff-4432-9d69-41387ed7c77f', 'Rally walks down the train aisle, leaving a trail of shed fur. Text: As he walked down the aisle he did not mean to litter, but he left a trail of furry corgi glitter.']
    ],
    ga4: 'G-XZGK9M350Q',
    // first time, counted from when the page started loading (not from when this script arrived): at 7 seconds if they
    // have scrolled a little (300px, or 15% of a short page), and at 10 seconds whatever happens. Never sooner than 3
    // seconds after this script starts, so it does not open the instant a slow page finishes.
    // (Dec 13, Matt: "it didn't show for me": it was 15 seconds after the script arrived and 15% of the page, and on
    // the long guides that is thousands of pixels, so it came 16 to 19 seconds in.)
    // Dec 14 2026 (Matt: "the pop up is happening too fast. i just closed it myself. make it a little softer"): it was 7
    // seconds if scrolled and 10 regardless. Now 20 seconds if they have read a way down (600px, or 30% of a short page)
    // and 30 seconds regardless, and never in the first 5 seconds after this script starts.
    firstSeconds: 20, firstScrollPx: 600, firstScroll: 0.3, firstMax: 30, firstMin: 5,
    // second time, once they are engaged: on a later page of the visit (after 10 seconds there), or on the same page
    // 45 seconds after tucking it away and half way down, or (computers) when the mouse leaves for the tabs
    againPageSeconds: 20, againSeconds: 90, againScroll: 0.5, exitSeconds: 20,
    afterOtherSeconds: 8,                          // something else was just open (the bell's card, an email gate): give them this long before ours
    // Dec 14 2026 (Matt: "for the pop up lets keep it closed and just let them tap or click it to open since we have so
    // much going on with the page"): the card no longer opens by itself. The corner tab ("Get the book") is the way in.
    // true brings back the timed first and second showings and the exit-intent one, exactly as they were (their
    // timings are above and still tested).
    auto: false,
    tabSeconds: 3,                                 // the corner tab ("Get the book") comes up this long after the page is ready
    titleSeconds: 2.2,                             // how long the book rests on its title page before turning it by itself
    bellHoldSeconds: 30,                           // after the card is tucked away, the Christmas Live bell waits this long before opening its own card
    orderBy: '2026-12-22T00:00:00',                // until then: "order today, get it before Christmas"; after: Kindle first
    christmas: '2026-12-25T00:00:00',
    showEnds: '2026-12-26T00:00:00',               // the copy says Christmas: it retires itself
    snoozeDays: [3, 10]                            // the corner tab closed once: 3 days; twice: 10 days; three times: never again
  };
  var now = Date.now(), path = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(cart|checkout|commerce|account|config|s|shop|ad-free)(\/|$)/.test(path) || now > Date.parse(CFG.showEnds)) return;
  // not on the Christmas train pages (Matt, Dec 13 2026): the same test as GIFTPOP_TRAINS in index.js
  if (/^\/(christmas-train-rides|christmas-trains-europe|santa-trains[a-z-]*|weihnachtszuege|adventzuege|trains-de-noel|treni-di-natale)(\/|$)|^\/blog\/christmas-train-ride/.test(path)) return;
  // Dec 13 2026 (Matt: "i also want it shown on all pages and all languages (you dont need to translate it) outside of
  // christmas trains"): every language gets the card, in English. The card says lang="en" so screen readers read it right.
  W.__rgp1 = 1;
  if (E.classList.contains('rtt-kids-mode')) return;

  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  var SS = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } } };
  // this browser: snooze, closes, clicked. This visit: shows (how many times the card opened), tab (1 tucked in the
  // corner, x closed), tabAt (when it was tucked away), p1 (the page number it first opened on), pages
  var K = { snooze: 'rgp-snooze', closes: 'rgp-closes', clicked: 'rgp-clicked', shows: 'rgp-shows', tab: 'rgp-tab', tabAt: 'rgp-tab-at', p1: 'rgp-p1', pages: 'rgp-pages' };
  var quiet = LS.get('rtt_notrack') === '1';
  if (/[?&]rgp=show\b/.test(location.search)) { try { [K.snooze, K.closes, K.clicked].forEach(function (k) { localStorage.removeItem(k); }); [K.shows, K.tab, K.tabAt, K.p1, K.pages].forEach(function (k) { sessionStorage.removeItem(k); }); } catch (e) { } }
  if (LS.get(K.clicked) || SS.get(K.tab) === 'x' || now < (+LS.get(K.snooze) || 0) || (+LS.get(K.closes) || 0) >= 3) return;
  var pages = (+SS.get(K.pages) || 0) + 1; SS.set(K.pages, String(pages));
  var shows = +SS.get(K.shows) || 0;

  function phone() { return W.matchMedia('(max-width:719px)').matches || W.matchMedia('(max-height:520px)').matches; }
  function link(u, place) { return u + '?tag=' + CFG.tag + '&utm_source=rallytakesthetrain&utm_medium=popup&utm_campaign=christmas_gift_' + place; }
  var auto = CFG.auto || W.__rgpAuto === 1;   // window.__rgpAuto = 1 before this script runs: the old opening by itself, for the tests and for trying it
  var small = false;   // phones: the card first comes up as a small sheet that leaves the page usable; Look inside opens the rest
  var t0 = now, shownAt = 0, trigger = '', maxScroll = 0, maxPx = 0;
  // how long the page had been loading when this script started (capped: a tab opened in the background can sit for minutes)
  var lead = 0; try { lead = Math.max(0, Math.min(8000, W.performance.now())) || 0; } catch (e) { lead = 0; }
  var force = /[?&]rgp=show\b/.test(location.search);   // ?rgp=show: open it now, whatever this browser has stored (for checking it)
  function scrolled() {
    var y = W.scrollY || 0, h = E.scrollHeight - W.innerHeight, p = h > 0 ? y / h : 1;
    if (p > maxScroll) maxScroll = p;
    if (y > maxPx) maxPx = y;
    return maxScroll;
  }
  function track(name, extra) {
    if (quiet) return;
    var p = { popup_name: 'christmas_book_gift', popup_copy: 'v3', popup_device: phone() ? 'mobile' : 'desktop', popup_state: small ? 'small' : 'full', page_path: path, session_page: pages, show_number: shows, popup_trigger: trigger, engagement_type: trigger || '(none)', lead_source: 'christmas gift pop-up', scroll_pct: Math.round(maxScroll * 100), time_on_page_s: Math.round((Date.now() - t0) / 1000) }, k;
    for (k in extra || {}) p[k] = extra[k];
    try { W.dataLayer = W.dataLayer || []; var o = { event: 'rgp_' + name }; for (k in p) o[k] = p[k]; W.dataLayer.push(o); } catch (e) { }
    try { if (W.gtag) { p.send_to = CFG.ga4; W.gtag('event', 'giftpop_' + name, p); } } catch (e) { }
  }

  var CSS = '#rgp,#rgp-m{--paper:#fffaf1;--ink:#24301f;--soft:#5f574e;--line:#e6dccd;--red:#c8102e;--red2:#a50d26;--green:#1f3b2d;--gold:#c9a35a;--sand:#f5ecdc;font-family:inherit;-webkit-font-smoothing:antialiased}'
    + '#rgp *,#rgp-m,#rgp-m *{box-sizing:border-box}'
    + '#rgp{position:fixed;inset:0;z-index:2147483000;display:none;align-items:flex-end;justify-content:center;background:rgba(18,26,20,0);transition:background .6s ease}'
    + '#rgp.on{display:flex}#rgp.in{background:rgba(18,26,20,.42)}'
    + '#rgp .rgp-c{position:relative;width:100%;max-height:calc(100% - 20px);max-height:calc(100dvh - 20px - var(--sit,0px));overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scroll-padding-bottom:96px;background:var(--paper);color:var(--ink);border-radius:22px 22px 0 0;box-shadow:0 -12px 44px -10px rgba(0,0,0,.5);transform:translateY(100%);transition:transform .7s cubic-bezier(.22,.8,.26,1);padding-bottom:env(safe-area-inset-bottom,0px)}'
    + '#rgp.in .rgp-c{transform:none}#rgp .rgp-c:focus{outline:none}'
    // the urgency bar
    + '#rgp .rgp-u{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1px 9px;margin:0;padding:9px 52px 9px 52px;background:var(--red);color:#fff;font-size:13.5px;line-height:1.3;text-align:center}'
    + '#rgp .rgp-u b{font-weight:800;color:#fff;text-transform:uppercase;letter-spacing:.06em;font-size:12.5px}#rgp .rgp-u span{color:#fff}'
    + '#rgp .rgp-dot{width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 0 0 rgba(255,255,255,.7);animation:rgp-pulse 1.6s 3}'
    + '@keyframes rgp-pulse{70%{box-shadow:0 0 0 9px rgba(255,255,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}'
    + '#rgp .rgp-x{position:absolute;top:0;right:4px;z-index:3;width:44px;height:44px;padding:0;border:0;background:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:10px}'
    + '#rgp .rgp-x svg{width:18px;height:18px}#rgp .rgp-x:focus-visible{outline:3px solid #fff;outline-offset:-4px}'
    // the cover and the headline, side by side
    + '#rgp .rgp-hd{position:relative;display:flex;align-items:center;gap:14px;padding:13px 16px 13px 18px;background:radial-gradient(120% 120% at 20% 0%,#2c5340 0%,#1f3b2d 55%,#162b21 100%);overflow:hidden}'
    + '#rgp .rgp-hd::before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.9) 1px,transparent 1.6px),radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.4px);background-size:74px 74px,46px 46px;background-position:12px 8px,30px 28px;opacity:.3}'
    + '#rgp .rgp-cv{position:relative;flex:none;display:block;width:84px;height:84px;border-radius:8px;background:#e9e2d6;box-shadow:0 14px 26px -10px rgba(0,0,0,.7),0 0 0 3px #fffaf1,0 0 0 4px var(--gold);transform:rotate(-3deg);overflow:hidden}'
    + '#rgp .rgp-cv img{display:block;width:100%;height:100%;object-fit:cover}'
    + '#rgp .rgp-ht{position:relative;min-width:0;flex:1 1 auto;text-align:left}'
    + '#rgp .rgp-st{display:flex;align-items:center;flex-wrap:wrap;gap:2px 7px;margin:0 0 4px;font-size:12px;line-height:1.2;font-weight:800;color:#f3e3bd}'
    + '#rgp .rgp-st i{display:inline-flex;gap:1px}#rgp .rgp-st svg{width:14px;height:14px;fill:#e9c675}'
    + '#rgp .rgp-h{margin:0;font-family:Fraunces,Georgia,"Times New Roman",serif;font-size:20px;line-height:1.12;font-weight:600;letter-spacing:-.01em;color:#fff;text-wrap:balance}'
    + '#rgp .rgp-h em{font-style:italic;color:#fff}'
    + '#rgp .rgp-b{padding:14px 18px 12px;text-align:center}'
    + '#rgp .rgp-p{margin:0 auto;max-width:34em;font-size:14.5px;line-height:1.45;color:var(--soft)}'
    + '#rgp .rgp-sy .rgp-p+.rgp-p{margin-top:8px}#rgp .rgp-os{display:inline-block;padding:12px 6px;margin:-8px 0;color:var(--green);font-weight:800;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}#rgp .rgp-k{margin:0 0 7px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--red)}'
    + '#rgp .rgp-who{margin:12px 0 0}#rgp .rgp-who ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:6px}'
    + '#rgp .rgp-who li{margin:0;padding:6px 11px;border-radius:99px;background:var(--sand);border:1px solid var(--line);font-size:13px;line-height:1.2;font-weight:700;color:var(--green)}#rgp .rgp-who li::before,#rgp .rgp-who li::marker{content:none}'
    + '#rgp .rgp-rvw{margin:12px -18px 0}#rgp .rgp-rvs{display:flex;align-items:stretch;gap:10px;padding:2px 18px 8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding:0 18px;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}#rgp .rgp-rvs::-webkit-scrollbar{display:none}#rgp .rgp-rvs:focus-visible{outline:3px solid var(--green);outline-offset:-3px;border-radius:14px}#rgp .rgp-rvs .rgp-rv{flex:none;width:86%;max-width:380px;margin:0;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:center}#rgp .rgp-rd{display:flex;justify-content:center;gap:6px;margin:0;padding:0}#rgp .rgp-rd i{width:7px;height:7px;border-radius:50%;background:#d9cdb8;transition:background .2s,width .2s}#rgp .rgp-rd i.on{width:18px;border-radius:99px;background:var(--red)}#rgp .rgp-rv{margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#fff;border:1px solid var(--line)}'
    + '#rgp .rgp-rv blockquote{margin:0;padding:0;border:0;background:none;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:15px;line-height:1.38;color:var(--ink)}'
    + '#rgp .rgp-rv figcaption{margin:5px 0 0;font-size:12px;font-weight:700;color:var(--soft)}'
    // look inside: the homepage's book, one page at a time (its phone form), with the homepage's page curl
    + '#rgp .rgp-lk{margin:0;padding:14px 18px 0;text-align:center}#rgp .rgp-mini{display:none}#rgp .rgp-lk .rgp-k{margin-bottom:8px}#rgp .rgp-lk .rgp-k span{display:block;margin-top:2px;font-size:13px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--soft)}'
    + '#rgp .rgp-stage{position:relative;padding:4px 0 6px}'
    + '#rgp .rgp-book{position:relative;margin:0 auto;width:100%;max-width:430px;aspect-ratio:1/1;perspective:1800px;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:pan-y}'
    + '#rgp .rgp-book:focus-visible{outline:3px solid var(--green);outline-offset:5px;border-radius:12px}'
    + '#rgp .rgp-base{position:absolute;inset:0;z-index:1}'
    + '#rgp .rgp-leaf{position:absolute;inset:0;z-index:10;transform-origin:left center;transform-style:preserve-3d}'
    + '#rgp .rgp-leaf.is-flipped{transform:rotateY(-180deg)}#rgp .rgp-leaf.is-flipped:not(.is-peeling){visibility:hidden}'
    + '#rgp .rgp-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}#rgp .rgp-back{transform:rotateY(180deg)}'
    + '#rgp .rgp-leaf.is-peeling{transition:none!important;transform:none!important}#rgp .rgp-leaf.is-peeling>.rgp-face{visibility:hidden}'
    + '#rgp .rgp-curl{position:absolute;inset:0;pointer-events:none;clip-path:inset(-200px 0 -200px 0);-webkit-clip-path:inset(-200px 0 -200px 0)}'
    + '#rgp .rgp-curl-front,#rgp .rgp-curl-under,#rgp .rgp-curl-flap,#rgp .rgp-curl-clip,#rgp .rgp-curl-back{position:absolute;inset:0}'
    + '#rgp .rgp-curl-flap{transform-origin:0 0;will-change:transform}#rgp .rgp-curl-back{transform:scaleX(-1)}'
    + '#rgp .rgp-curl-band{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none}'
    + '#rgp .rgp-curl-shade{background:linear-gradient(to right,rgba(30,20,12,.34) 0,rgba(30,20,12,.1) 7px,rgba(255,255,255,.34) 20px,rgba(255,255,255,.1) 40px,rgba(255,255,255,0) 64px,rgba(30,20,12,.07) 100%)}'
    + '#rgp .rgp-curl-cast{background:linear-gradient(to right,rgba(30,20,12,.42) 0,rgba(30,20,12,.16) 34%,rgba(30,20,12,0) 100%)}'
    + '#rgp .rgp-pg{position:absolute;inset:0;margin:0;padding:0;display:flex;flex-direction:column;overflow:hidden;background:#fffdf8;border-radius:10px;box-shadow:0 0 0 1px rgba(43,38,34,.06),0 18px 40px -26px rgba(43,38,34,.5)}'
    + '#rgp .rgp-pg img{display:block;width:100%!important;height:100%!important;max-width:100%!important;object-fit:cover;background:#f7efe0;flex:1 1 auto;min-height:0;-webkit-user-drag:none}'
    + '#rgp .rgp-pg--blank{background:#f7efe0}'
    + '#rgp .rgp-pg--cta{justify-content:center;align-items:center;text-align:center;padding:22px;background:#2b2622}'
    + '#rgp .rgp-pg--cta .rgp-pk{margin:0 0 10px;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:16px;color:#f8c9c0}'
    + '#rgp .rgp-pg--cta .rgp-pt{margin:0;max-width:11em;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:27px;line-height:1.06;letter-spacing:-.015em;color:#fbf5ea}'
    + '#rgp .rgp-pb{display:inline-flex;align-items:center;justify-content:center;min-height:48px;margin-top:20px;padding:0 26px;border-radius:999px;background:var(--red);color:#fff;font-size:15.5px;font-weight:800;text-decoration:none}#rgp .rgp-pb:hover{background:var(--red2)}#rgp .rgp-pb:focus-visible{outline:3px solid #fbf5ea;outline-offset:3px}'
    + '#rgp .rgp-bc{display:flex;align-items:center;justify-content:center;gap:14px;margin:12px 0 0}'
    + '#rgp .rgp-bb{display:grid;place-items:center;width:46px;height:46px;margin:0;padding:0;border-radius:50%;border:1px solid rgba(43,38,34,.14);background:#fff;color:var(--ink);cursor:pointer;box-shadow:0 10px 24px -14px rgba(43,38,34,.4);min-width:0}'
    + '#rgp .rgp-bb[disabled]{opacity:.35;cursor:default}#rgp .rgp-bb svg{width:19px;height:19px}#rgp .rgp-bb--p svg{transform:rotate(180deg)}#rgp .rgp-bb:focus-visible{outline:3px solid var(--green);outline-offset:3px}'
    + '#rgp .rgp-bl{min-width:150px;text-align:center;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:17px;color:var(--soft)}'
    // the order button stays in view
    + '#rgp .rgp-cta{position:sticky;bottom:0;z-index:3;margin:10px -18px 0;padding:10px 18px calc(8px + env(safe-area-inset-bottom,0px));background:linear-gradient(rgba(255,250,241,0),var(--paper) 10px)}'
    + '#rgp .rgp-go{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;margin:0;padding:9px 16px;border-radius:14px;background:var(--red);color:#fff;text-decoration:none;box-shadow:0 12px 24px -10px rgba(200,16,46,.75)}'
    + '#rgp .rgp-go b{font-size:17.5px;line-height:1.2;font-weight:800;color:#fff}#rgp .rgp-go small{margin-top:2px;font-size:12.5px;color:#fff;opacity:.94}'
    + '#rgp .rgp-go:hover{background:var(--red2)}#rgp .rgp-go:active,#rgp .rgp-alt:active,#rgp .rgp-pb:active{transform:scale(.98)}#rgp a,#rgp button,#rgp-m button{-webkit-tap-highlight-color:transparent;touch-action:manipulation}#rgp a:focus-visible{outline:3px solid var(--green);outline-offset:3px}'
    + '#rgp .rgp-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0}'
    + '#rgp .rgp-alt{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:56px;padding:8px 8px;border:1.5px solid var(--green);border-radius:13px;background:#fff;text-decoration:none}'
    + '#rgp .rgp-alt b{font-size:14px;line-height:1.25;font-weight:800;color:var(--green)}#rgp .rgp-alt small{margin-top:1px;font-size:12px;line-height:1.3;color:var(--soft)}'
    + '#rgp .rgp-alt:hover{background:var(--green)}#rgp .rgp-alt:hover b,#rgp .rgp-alt:hover small{color:#fff}'
    + '#rgp .rgp-no{display:inline-block;min-height:44px;min-width:88px;margin:4px 0 0;padding:10px 14px;border:0;background:none;color:var(--soft);font:inherit;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
    + '#rgp .rgp-no:focus-visible{outline:2px solid var(--green);outline-offset:2px;border-radius:4px}'
    + '#rgp .rgp-f{margin:0;font-size:12px;line-height:1.45;color:#6b6157}'
    + '#rgp .rgp-sr,#rgp-m .rgp-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}'
    + '#rgp h2,#rgp .rgp-b p,#rgp .rgp-st{padding:0;max-width:none;text-transform:none;letter-spacing:normal;text-indent:0;background:none;border:0;box-shadow:none}#rgp .rgp-k{letter-spacing:.1em;text-transform:uppercase}#rgp .rgp-p{max-width:34em}#rgp a{border:0}'
    // tucked in the corner
    + '#rgp-m{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147481400;display:flex;align-items:center;max-width:calc(100% - 88px);min-height:58px;padding:5px 2px 5px 5px;background:var(--paper);color:var(--ink);border-radius:18px;box-shadow:0 12px 30px -8px rgba(18,26,20,.5),0 0 0 1px rgba(201,163,90,.55);transform:translateY(150%);opacity:0;transition:transform .5s cubic-bezier(.2,1.1,.3,1),opacity .3s,bottom .3s}'
    + '#rgp-m.in{transform:none;opacity:1}#rgp-m[hidden]{display:none}'
    + '#rgp-m .rgp-mo{display:flex;align-items:center;gap:10px;min-width:0;margin:0;padding:0 4px 0 0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:14px;width:auto;height:auto;text-transform:none;letter-spacing:normal}'
    + '#rgp-m .rgp-mc{flex:none;width:46px;height:46px;border-radius:10px;overflow:hidden;background:#e9e2d6;box-shadow:0 0 0 2px #fff,0 0 0 3px var(--gold)}#rgp-m .rgp-mc img{display:block;width:100%;height:100%;object-fit:cover}'
    + '#rgp-m .rgp-mt{min-width:0}#rgp-m .rgp-mt b{display:block;font-size:14.5px;line-height:1.2;font-weight:800;color:var(--green);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#rgp-m .rgp-mt span{display:block;margin-top:2px;font-size:12.5px;line-height:1.2;font-weight:800;color:var(--red);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#rgp-m .rgp-mx{flex:none;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:none;color:#6b6157;display:flex;align-items:center;justify-content:center;cursor:pointer;min-width:0}'
    + '#rgp-m .rgp-mx svg{width:14px;height:14px}#rgp-m .rgp-mx:hover{color:var(--ink)}#rgp-m button:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    // phones: the small sheet. The page behind stays usable; nothing is dimmed or locked.
    + '#rgp.sm{background:none!important;pointer-events:none}#rgp.sm .rgp-c{pointer-events:auto;max-height:none;overflow:visible;box-shadow:0 -10px 34px -8px rgba(0,0,0,.45),0 0 0 1px rgba(201,163,90,.45)}'
    + '#rgp.sm .rgp-hd,#rgp.sm .rgp-lk,#rgp.sm .rgp-b{display:none}'
    + '#rgp.sm .rgp-u{padding-top:7px;padding-bottom:7px;font-size:12.5px;border-radius:22px 22px 0 0}#rgp.sm .rgp-u b{font-size:12px}'
    + '#rgp.sm .rgp-mini{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px 12px;padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px))}'
    + '#rgp .rgp-mini .rgp-cv{width:58px;height:58px;border-radius:6px;transform:rotate(-3deg);box-shadow:0 8px 16px -8px rgba(0,0,0,.6),0 0 0 2px #fff,0 0 0 3px var(--gold)}'
    + '#rgp .rgp-mi{min-width:0;text-align:left}#rgp .rgp-mh{margin:0;font-family:Fraunces,Georgia,serif;font-size:18.5px;line-height:1.15;font-weight:600;color:var(--green);text-wrap:balance}#rgp .rgp-mh em{font-style:italic}'
    + '#rgp .rgp-mini .rgp-st{margin:4px 0 0;color:var(--soft);font-size:12px}#rgp .rgp-mini .rgp-st svg{fill:var(--gold)}'
    + '#rgp .rgp-mb{grid-column:1/-1;display:grid;grid-template-columns:1.25fr 1fr;gap:8px}#rgp .rgp-mb .rgp-go{min-height:48px;padding:6px 10px}#rgp .rgp-mb .rgp-go b{font-size:16px}'
    + '#rgp .rgp-ex{min-height:48px;margin:0;padding:6px 10px;border:1.5px solid var(--green);border-radius:14px;background:#fff;color:var(--green);font:inherit;font-size:15px;font-weight:800;cursor:pointer}#rgp .rgp-ex:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    + '@media (min-width:720px){#rgp{align-items:center;padding:24px}#rgp .rgp-c{width:480px;max-height:calc(100vh - 48px);border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);transform:translateY(14px) scale(.98);opacity:0;transition:transform .6s cubic-bezier(.22,.8,.26,1),opacity .5s ease}#rgp.in .rgp-c{opacity:1}#rgp .rgp-hd{padding:22px 24px 22px 26px;gap:20px}#rgp .rgp-cv{width:140px;height:140px}#rgp .rgp-h{font-size:26px}#rgp .rgp-b{padding:16px 26px 14px}#rgp .rgp-cta{margin-left:-26px;margin-right:-26px;padding-left:26px;padding-right:26px}#rgp .rgp-rvw{margin-left:-26px;margin-right:-26px}#rgp .rgp-rvs{padding-left:26px;padding-right:26px;scroll-padding:0 26px}#rgp-m{right:20px;bottom:20px;max-width:calc(100% - 40px);min-height:0}#rgp .rgp-lk{padding:16px 26px 0}}'
    + '@media (min-width:720px) and (max-width:919px){#rgp .rgp-c{width:600px}#rgp .rgp-book{max-width:400px}#rgp.sm .rgp-c{width:440px}}'
    + '@media (min-width:920px) and (min-height:521px){#rgp .rgp-c{width:min(960px,calc(100vw - 48px));height:min(600px,calc(100vh - 48px));max-height:none;overflow:hidden;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);grid-template-rows:auto auto minmax(0,1fr)}#rgp .rgp-u{grid-column:1/-1;grid-row:1}#rgp .rgp-lk{grid-column:1;grid-row:2/4;display:flex;flex-direction:column;justify-content:center;padding:18px 26px;background:var(--sand);border-right:1px solid var(--line);min-height:0}#rgp .rgp-book{max-width:min(360px,calc(100vh - 290px))}#rgp .rgp-bc{margin-top:10px}#rgp .rgp-hd{grid-column:2;grid-row:2;padding:16px 56px 16px 24px}#rgp .rgp-hd .rgp-cv{display:none}#rgp .rgp-h{font-size:27px}#rgp .rgp-b{grid-column:2;grid-row:3;min-height:0;overflow-y:auto;overscroll-behavior:contain;scroll-padding-bottom:96px;padding:14px 24px 12px}#rgp .rgp-cta{margin-left:-24px;margin-right:-24px;padding-left:24px;padding-right:24px}#rgp .rgp-rvw{margin-left:-24px;margin-right:-24px}#rgp .rgp-rvs{padding-left:24px;padding-right:24px;scroll-padding:0 24px}#rgp .rgp-who li{padding:5px 10px;font-size:12.5px}#rgp .rgp-p{font-size:14px}}'
    + '@media (max-width:919px),(max-height:520px){#rgp .rgp-c{text-align:center;--gx:18px}#rgp .rgp-b{display:contents}#rgp .rgp-sy{margin:14px var(--gx) 0}#rgp .rgp-who{margin:12px var(--gx) 0}#rgp .rgp-rvw{margin:12px 0 0}#rgp .rgp-rvs{padding:2px var(--gx) 8px;scroll-padding:0 var(--gx)}#rgp .rgp-cta{margin:10px 0 0;padding-left:var(--gx);padding-right:var(--gx)}#rgp .rgp-two{margin:0 var(--gx)}#rgp .rgp-f{margin:0 var(--gx) 12px}}'
    + '@media (min-width:720px) and (max-width:919px) and (min-height:521px){#rgp .rgp-c{--gx:26px}}'
    + '@media (max-width:359px){#rgp .rgp-hd .rgp-cv{width:72px;height:72px}#rgp .rgp-h{font-size:18.5px}#rgp .rgp-mh{font-size:17px}#rgp-m .rgp-mo{gap:8px;padding-right:0}#rgp-m .rgp-mc{width:40px;height:40px}#rgp-m .rgp-mt b{font-size:13.5px}#rgp-m .rgp-mt span{font-size:12px;letter-spacing:-.02em}#rgp-m{padding-left:4px}#rgp-m .rgp-mo{min-height:44px}}'
    + '@media (max-height:620px) and (max-width:719px){#rgp .rgp-rv blockquote{font-size:14px}#rgp .rgp-hd .rgp-cv{width:72px;height:72px}}'
    + '@media (prefers-reduced-motion:reduce){#rgp,#rgp .rgp-c,#rgp-m{transition:none}#rgp .rgp-dot{animation:none}}';
  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z"/></svg>';
  var NEW = '<span class="rgp-sr"> (opens Amazon in a new tab)</span>';
  var REVIEWS = [
    ['The view from the train as it approaches the tunnel’s end, emerging from darkness, is an artistic triumph.', 'Kirkus Reviews'],
    ['This is one book my daughter requests to reread multiple times in one sitting… the perfect read-aloud for the dog-loving child.', 'Kathryn Bettendorf, Reedsy Discovery']
  ];
  var WHO = ['Grandkids', 'Toddlers and preschoolers', 'Kids who love trains', 'Dog and corgi lovers', 'A new baby', 'Grandparents'];
  var early = now < Date.parse(CFG.orderBy);        // the paperback can still arrive in time
  var days = Math.max(1, Math.ceil((Date.parse(CFG.christmas) - now) / 864e5));
  var left = days === 1 ? 'Christmas is tomorrow' : days + ' days until Christmas';
  function a(cls, href, go, inner) { return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="sponsored noopener" data-rgp-go="' + go + '">' + inner + NEW + '</a>'; }
  function img(px) { return '<img src="' + CFG.cover + '" width="' + px + '" height="' + px + '" alt="' + (px > 60 ? 'The cover of Rally Takes the Train' : '') + '" decoding="async">'; }
  function html(again) {
    var paper = a(early ? 'rgp-go' : 'rgp-alt', link(CFG.book, 'paperback'), 'paperback', early ? '<b>Order now on Amazon</b><small>So it arrives before Christmas</small>' : '<b>Order the paperback</b><small>A gift worth the wait</small>');
    var kindle = a(early ? 'rgp-alt' : 'rgp-go', link(CFG.kindle, 'kindle'), 'kindle', early ? '<b>Read it free on Kindle</b><small>Included with Kindle Unlimited</small>' : '<b>Read it today on Kindle</b><small>Free with Kindle Unlimited, ready in a minute</small>');
    var ku = a('rgp-alt', link(CFG.ku, 'kindle_unlimited_gift'), 'kindle_unlimited_gift', '<b>Gift Kindle Unlimited</b><small>Not a member? Give it, Rally included</small>');
    var h = early
      ? (again ? 'Still thinking of someone? Order <em>Rally Takes the Train</em> now so it arrives before Christmas' : 'Order <em>Rally Takes the Train</em> now so it arrives before Christmas')
      : 'Still need a gift? Send <em>Rally Takes the Train</em> today';
    return '<div class="rgp-c" role="dialog" aria-modal="true" aria-labelledby="rgp-h" aria-describedby="rgp-p" tabindex="-1">'
      + '<button type="button" class="rgp-x" aria-label="Close">' + X + '</button>'
      + '<p class="rgp-u"><span class="rgp-dot" aria-hidden="true"></span><b>' + left + '</b><span>' + (early ? 'Order now so it arrives before Christmas' : 'The Kindle edition arrives today') + '</span></p>'
      + '<div class="rgp-mini"><span class="rgp-cv">' + img(140) + '</span><div class="rgp-mi"><p class="rgp-mh">' + (early ? 'Gift <em>Rally Takes the Train</em> this Christmas' : 'Send <em>Rally Takes the Train</em> today') + '</p>'
      + '<p class="rgp-st"><i role="img" aria-label="5 out of 5 stars">' + STAR + STAR + STAR + STAR + STAR + '</i>Reedsy “Must Read”</p></div>'
      + '<div class="rgp-mb">' + a('rgp-go', link(early ? CFG.book : CFG.kindle, early ? 'paperback' : 'kindle'), early ? 'paperback' : 'kindle', '<b>' + (early ? 'Order now' : 'Get it on Kindle') + '</b>')
      + '<button type="button" class="rgp-ex" aria-expanded="false">Look inside</button></div></div>'
      + '<div class="rgp-hd"><span class="rgp-cv">' + img(140) + '</span><div class="rgp-ht">'
      + '<p class="rgp-st"><i role="img" aria-label="5 out of 5 stars">' + STAR + STAR + STAR + STAR + STAR + '</i>Reedsy Discovery “Must Read”</p>'
      + '<h2 class="rgp-h" id="rgp-h">' + h + '</h2></div></div>'
      + look()
      + '<div class="rgp-b">'
      + '<div class="rgp-sy"><p class="rgp-k">The book that inspired this site</p>'
      + '<p class="rgp-p" id="rgp-p">Kelsey’s mom talked about this story for years. She passed away in 2021 before she could write it, so Kelsey wrote it for her, in memory of her parents and of Rally, our real corgi.</p>'
      + '<p class="rgp-p">Rally rides the train up the coast to his grand-paw-rents and finds his courage in a dark tunnel. A 5-minute rhyming read-aloud, painted in real watercolor. <a class="rgp-os" href="/our-story" data-rgp-in="our_story">Read our story</a></p></div>'
      + '<div class="rgp-who"><p class="rgp-k" id="rgp-w">Who is on your list?</p><ul aria-labelledby="rgp-w">' + WHO.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>'
      // the reviews, side by side to swipe through (Matt, Dec 13: "instead of stacking let them scroll reviews"); no link to Kirkus
      + '<section class="rgp-rvw" aria-label="Reviews"><div class="rgp-rvs" tabindex="0" role="group" aria-label="Reviews. Swipe or use the arrow keys to read the next one.">'
      + REVIEWS.map(function (r) { return '<figure class="rgp-rv"><blockquote>“' + r[0] + '”</blockquote><figcaption>' + r[1] + '</figcaption></figure>'; }).join('')
      + '</div><p class="rgp-rd" aria-hidden="true">' + REVIEWS.map(function (r, n) { return '<i' + (n ? '' : ' class="on"') + '></i>'; }).join('') + '</p></section>'
      + '<div class="rgp-cta">' + (early ? paper : kindle) + '</div><div class="rgp-two">' + (early ? kindle : paper) + ku + '</div>'
      + '<button type="button" class="rgp-no">Not now</button>'
      + '<p class="rgp-f">' + (early ? 'Amazon shows your delivery date at checkout. ' : '') + 'As an Amazon Associate we earn from qualifying purchases.</p></div></div>';
  }
  // look inside: the homepage's book ("Turn a few pages with Rally"), in its one-page phone form. The page curl is the
  // homepage's own: the corner is carried from the bottom right, up and over to the left; the paper folds along the
  // line halfway between where the corner started and where it is now; what lies beyond the fold is hidden on the
  // front and shown, mirrored across the fold, as the back of the page; shading along the fold makes it read as a curve.
  function look() {
    var ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    return '<section class="rgp-lk" aria-labelledby="rgp-lh"><p class="rgp-k" id="rgp-lh">Look inside <span>Tap or swipe to turn the page</span></p>'
      + '<div class="rgp-stage"><div class="rgp-book" data-rgp-book tabindex="0" role="group" aria-roledescription="book" aria-label="Rally Takes the Train, the first 7 of 25 pages. Left and right arrow keys turn the page."></div></div>'
      + '<div class="rgp-bc"><button type="button" class="rgp-bb rgp-bb--p" data-rgp-turn="-1" aria-label="Previous page">' + ARR + '</button>'
      + '<span class="rgp-bl" data-rgp-label aria-live="polite"></span>'
      + '<button type="button" class="rgp-bb" data-rgp-turn="1" aria-label="Next page">' + ARR + '</button></div></section>';
  }
  var turned = false, ended = false, invite = null, wired = false;
  // how far they read (Matt, Dec 13: "i want to see how many pages they flip through in google analytics").
  // giftpop_page_turn: once for each page the first time it comes up (method page_2 ... page_7, then last_page).
  // giftpop_preview_done: once when the card closes, with how far they got (method read_3_pages, read_all_7).
  // `method` is a custom dimension the property already has; `value` is the page number, for averages.
  var farthest = 1, told = 1;
  function readSoFar() {
    if (farthest <= told) return;
    told = farthest;
    var n = Math.min(farthest, 7);
    track('preview_done', { method: farthest >= 8 ? 'read_all_7' : 'read_' + n + '_pages', pages_read: n, value: n });
  }
  function wire() {
    var book = root.querySelector('[data-rgp-book]'), label = root.querySelector('[data-rgp-label]'), btns = root.querySelectorAll('[data-rgp-turn]');
    if (!book) return;
    var prevB = btns[0], nextB = btns[1], still = false;
    try { still = W.matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) { }
    if (!W.requestAnimationFrame) still = true;
    function el(cls, parent) { var d = D.createElement('div'); d.className = cls; if (parent) parent.appendChild(d); return d; }
    function fig(inner, cls) { var f = D.createElement('figure'); f.className = 'rgp-pg' + (cls ? ' ' + cls : ''); f.innerHTML = inner; return f; }
    function pic(file, alt) { var u = function (w) { return CFG.img[0] + w + CFG.img[1] + file; }; return '<img data-src="' + u(1000) + '" data-srcset="' + u(640) + ' 640w, ' + u(1000) + ' 1000w" sizes="(min-width:720px) 430px, 92vw" width="1000" height="1000" alt="' + alt + '" decoding="async">'; }
    function leaf(front) {
      var l = el('rgp-leaf'), f = el('rgp-face rgp-front', l), b = el('rgp-face rgp-back', l), bl = fig('', 'rgp-pg--blank');
      f.appendChild(front); bl.setAttribute('aria-hidden', 'true'); b.appendChild(bl);
      return l;
    }
    // the book opens on its title page (Rally's portrait under the hand-lettered title), as the homepage's does, and
    // turns that first page by itself (Matt, Dec 13: "for the first page have it be like the homepage and make this the
    // first. also make the first page auto turn")
    var leaves = [], labels = ['Title page'], state = 0, busy = false, touched = false;
    leaves.push(leaf(fig(pic('b740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png', 'Title page of Rally Takes the Train: a watercolor portrait of Rally the corgi under the hand-lettered title. Written by Kelsey Lizee Cecil, illustrated by Leslie Dunn.'))));
    CFG.pages.forEach(function (pg, i) {
      leaves.push(leaf(fig(pic(pg[0] + '%2FRally%2BTakes%2BThe%2BTrain%2BPage%2B' + (i + 1) + '.png', 'Page ' + (i + 1) + ': ' + pg[1]))));
      labels.push('Page ' + (i + 1) + ' of ' + CFG.pages.length);
    });
    leaves.push(leaf(fig('<p class="rgp-pk">That is 7 of 25 pages</p><p class="rgp-pt">See who is waiting at the station</p>'
      + a('rgp-pb', link(early ? CFG.book : CFG.kindle, 'preview_end'), 'preview_end', early ? 'Order the book' : 'Get it on Kindle'), 'rgp-pg--cta')));
    labels.push('The rest of the ride');
    var base = el('rgp-base', book), bb = fig('', 'rgp-pg--blank'); bb.setAttribute('aria-hidden', 'true'); base.appendChild(bb);
    leaves.forEach(function (l) { book.appendChild(l); });

    // only the pages that can be seen or are about to be seen are painted and loaded
    function cull(lo, hi) {
      leaves.forEach(function (l, i) {
        var on = i >= lo - 2 && i <= hi + 1;
        l.style.visibility = on ? '' : 'hidden';
        if (on) [].forEach.call(l.querySelectorAll('img[data-src]'), function (im) { im.setAttribute('srcset', im.getAttribute('data-srcset')); im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); im.removeAttribute('data-srcset'); });
      });
    }
    function render() {
      cull(state, state);
      leaves.forEach(function (l, i) {
        var flipped = i < state;
        l.style.transition = 'none';
        l.classList.toggle('is-flipped', flipped);
        l.style.zIndex = flipped ? (10 + i) : (10 + leaves.length - i);
        void l.offsetWidth; l.style.transition = '';
        // the page out of sight is out of reach of the keyboard and screen readers too
        if (i === state) l.removeAttribute('aria-hidden'); else l.setAttribute('aria-hidden', 'true');
        [].forEach.call(l.querySelectorAll('a'), function (x) { if (i === state) x.removeAttribute('tabindex'); else x.setAttribute('tabindex', '-1'); });
      });
      label.textContent = labels[state];
      prevB.disabled = state === 0; nextB.disabled = state === leaves.length - 1;
    }
    function cut(pts, M, n, sign) {   // keep the part of a polygon on one side of the fold
      var out = [], k = pts.length;
      for (var i = 0; i < k; i++) {
        var p = pts[i], q = pts[(i + 1) % k];
        var da = sign * ((p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]), db = sign * ((q[0] - M[0]) * n[0] + (q[1] - M[1]) * n[1]);
        if (da >= 0) out.push(p);
        if ((da >= 0) !== (db >= 0)) { var t = da / (da - db); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      }
      return out;
    }
    function poly(pts) { return pts.length < 3 ? 'polygon(0 0, 0 0, 0 0)' : 'polygon(' + pts.map(function (p) { return p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px'; }).join(',') + ')'; }
    function copyOf(pg) {
      var c = pg.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      [].forEach.call(c.querySelectorAll('[id]'), function (n) { n.removeAttribute('id'); });
      [].forEach.call(c.querySelectorAll('a,button'), function (n) { n.setAttribute('tabindex', '-1'); n.removeAttribute('data-rgp-go'); });
      return c;
    }
    function makeCurl(l) {
      var wrap = el('rgp-curl'), front = el('rgp-curl-front', wrap);
      front.appendChild(copyOf(l.querySelector('.rgp-front .rgp-pg')));
      var under = el('rgp-curl-under', wrap), cast = el('rgp-curl-band rgp-curl-cast', under);
      var flap = el('rgp-curl-flap', wrap), clip = el('rgp-curl-clip', flap), back = el('rgp-curl-back', clip);
      back.appendChild(copyOf(l.querySelector('.rgp-back .rgp-pg')));
      var shade = el('rgp-curl-band rgp-curl-shade', clip);
      var Wd = l.offsetWidth, H = l.offsetHeight, S = Wd + H;
      l.appendChild(wrap);
      var rect = [[0, 0], [Wd, 0], [Wd, H], [0, H]], lift = Math.min(Wd, H) * 0.3;
      cast.style.height = shade.style.height = (2 * S) + 'px';
      return {
        wrap: wrap,
        pose: function (q) {   // q: 0 = flat, 1 = turned over
          if (q < 0.004) { front.style.clipPath = front.style.webkitClipPath = 'none'; flap.style.visibility = under.style.visibility = 'hidden'; return; }
          flap.style.visibility = under.style.visibility = 'visible';
          var th = Math.PI * q, cx = Wd * Math.cos(th), cy = H - lift * Math.sin(th);
          var dx = Wd - cx, dy = H - cy, L = Math.sqrt(dx * dx + dy * dy) || 1;
          var n = [dx / L, dy / L], M = [(Wd + cx) / 2, (H + cy) / 2];
          var keep = poly(cut(rect, M, n, -1)), gone = poly(cut(rect, M, n, 1));
          front.style.clipPath = front.style.webkitClipPath = keep;
          under.style.clipPath = under.style.webkitClipPath = gone;
          clip.style.clipPath = clip.style.webkitClipPath = gone;
          var mn = M[0] * n[0] + M[1] * n[1];
          flap.style.transform = 'matrix(' + [1 - 2 * n[0] * n[0], -2 * n[0] * n[1], -2 * n[0] * n[1], 1 - 2 * n[1] * n[1], 2 * mn * n[0], 2 * mn * n[1]].map(function (v) { return v.toFixed(5); }).join(',') + ')';
          var up = Math.sin(th), band = 'translate(' + M[0].toFixed(1) + 'px,' + M[1].toFixed(1) + 'px) rotate(' + Math.atan2(n[1], n[0]).toFixed(4) + 'rad) translateY(' + (-S) + 'px)';
          shade.style.transform = band; shade.style.width = (L / 2 + 2).toFixed(1) + 'px';
          cast.style.transform = band; cast.style.width = Math.min(L / 2, Wd * (0.1 + 0.2 * up)).toFixed(1) + 'px';
          cast.style.opacity = (0.35 + 0.65 * up).toFixed(3);
          flap.style.filter = 'drop-shadow(0 ' + (2 + 6 * up).toFixed(1) + 'px ' + (4 + 16 * up).toFixed(1) + 'px rgba(43,30,20,' + (0.18 + 0.2 * up).toFixed(3) + '))';
        }
      };
    }
    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function curl(l, path, dur, onDone) {
      var c = makeCurl(l), t0 = null;
      l.classList.add('is-peeling'); l.style.zIndex = 60;
      function frame(nowT) {
        if (t0 === null) t0 = nowT;
        var p = Math.min(1, (nowT - t0) / dur);
        c.pose(path(p));
        if (p < 1 && open) W.requestAnimationFrame(frame);
        else { if (c.wrap.parentNode) c.wrap.parentNode.removeChild(c.wrap); l.classList.remove('is-peeling'); onDone(); }
      }
      c.pose(path(0));
      W.requestAnimationFrame(frame);
    }
    // lift the corner of the page a little and let it fall back: an invitation to turn it
    function peek() {
      if (busy || touched || still || !open || state >= leaves.length - 1) return;
      var l = leaves[state], z = l.style.zIndex;
      busy = true;
      curl(l, function (p) { return 0.15 * Math.sin(Math.PI * p) * (1 - 0.25 * p); }, 1500, function () { l.style.zIndex = z; busy = false; });
    }
    function turn(dir, auto) {
      if (busy) return;
      var next = state + dir;
      if (next < 0 || next > leaves.length - 1) return;
      var l = leaves[dir > 0 ? state : state - 1];
      busy = true;
      cull(Math.min(state, next), Math.max(state, next));
      state = next;
      if (state > farthest) { farthest = state; track('page_turn', { method: state >= 8 ? 'last_page' : 'page_' + state, page_number: state, value: state, time_in_popup_ms: Date.now() - shownAt }); }
      if (!turned && !auto) { turned = true; track('preview', { time_in_popup_ms: Date.now() - shownAt }); }
      if (state === leaves.length - 1 && !ended) { ended = true; track('preview_end', { time_in_popup_ms: Date.now() - shownAt }); }
      if (still) { render(); busy = false; return; }
      // set the final state underneath at once, then run the peel on top
      l.style.transition = 'none'; l.classList.toggle('is-flipped', dir > 0); void l.offsetWidth;
      label.textContent = labels[state];
      prevB.disabled = state === 0; nextB.disabled = state === leaves.length - 1;
      curl(l, function (p) { return dir > 0 ? ease(p) : 1 - ease(p); }, 1150, function () { l.style.transition = ''; render(); busy = false; });
    }
    prevB.addEventListener('click', function () { touched = true; turn(-1); });
    nextB.addEventListener('click', function () { touched = true; turn(1); });
    book.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); touched = true; turn(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); touched = true; turn(-1); }
    });
    // tap the right half to go forward, the left third to go back (the link on the last page still works)
    book.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) return;
      var r = book.getBoundingClientRect();
      touched = true;
      turn(state === 0 || e.clientX - r.left > r.width / 3 ? 1 : -1);   // nothing before the title page: a tap there goes forward
    });
    var sx = null, sy = null;
    book.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    book.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { touched = true; turn(dx < 0 ? 1 : -1); }
      sx = sy = null;
    }, { passive: true });
    render();
    // once the book can be seen: a moment on the title page, then it turns to page 1 by itself, then lifts the corner
    // of page 1 as an invitation (the homepage's sequence). Not if they have already touched it, and not without motion.
    invite = function () {
      if (still) return;
      setTimeout(function () {
        if (!open || touched || state !== 0) return;
        turn(1, true);
        setTimeout(function () { if (state === 1) peek(); }, 4200);
      }, CFG.titleSeconds * 1000);
    };
    if (!small) invite();
    var rvs = root.querySelector('.rgp-rvs'), rd = root.querySelectorAll('.rgp-rd i'), seen = false;
    if (rvs) rvs.addEventListener('scroll', function () {
      var f = rvs.querySelector('.rgp-rv'), st = f ? f.getBoundingClientRect().width + 10 : 300, end = rvs.scrollLeft > rvs.scrollWidth - rvs.clientWidth - 8, at = end ? rd.length - 1 : Math.round(rvs.scrollLeft / st);
      [].forEach.call(rd, function (d, n) { d.classList.toggle('on', n === at); });
      if (!seen && rvs.scrollLeft > 60) { seen = true; track('reviews', { time_in_popup_ms: Date.now() - shownAt }); }
    }, { passive: true });
  }
  function tabHtml() {
    return '<button type="button" class="rgp-mo" aria-haspopup="dialog"><span class="rgp-mc">' + img(46) + '</span><span class="rgp-mt"><b>Get the book</b><span>' + left + '</span></span><span class="rgp-sr">Open: get Rally Takes the Train</span></button>'
      + '<button type="button" class="rgp-mx" aria-label="Close">' + X + '</button>';
  }

  var root = D.createElement('div'); root.id = 'rgp'; root.setAttribute('lang', 'en');
  var tab = D.createElement('div'); tab.id = 'rgp-m'; tab.setAttribute('lang', 'en'); tab.setAttribute('role', 'region'); tab.setAttribute('aria-label', 'Gift Rally Takes the Train'); tab.hidden = true;
  var open = false, done = false, mounted = false, last = null, hushed = [], prevOverflow = null, tabAt = +SS.get(K.tabAt) || 0, liftTimer = null, holdTimer = null, busyAt = 0;
  function mount() {
    if (mounted) return; mounted = true;
    var st = D.createElement('style'); st.id = 'rgp-css'; st.textContent = CSS; D.head.appendChild(st);
    D.body.appendChild(tab); D.body.appendChild(root);
  }
  // anything else already asking for the visitor's attention: wait for it
  function busy() {
    var f = D.activeElement;
    if (f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName) && !root.contains(f)) return true;   // they are typing
    return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.rtb.open,.rtl,.rgm,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'), function (el) {
      if (root.contains(el)) return false;
      // the Christmas Live bell: its full card is in the way; the slim strip it opens by itself on a first visit is not
      // (it stays until closed, so waiting for it would mean never showing), and neither is the bell's short label
      if (el.classList.contains('rtb')) { var c = el.querySelector('.rtn'), ch = c ? c.getBoundingClientRect().height : 0; return ch > 140; }
      var r = el.getBoundingClientRect(), s = getComputedStyle(el);
      return r.width > 40 && r.height > 40 && s.display !== 'none' && s.visibility !== 'hidden' && (s.opacity === '' || +s.opacity > 0.1);
    });
  }
  function inert(on) {
    if (on) [].forEach.call(D.body.children, function (el) { if (el === root || el.inert || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return; el.inert = true; el.setAttribute('aria-hidden', 'true'); hushed.push(el); });
    else { hushed.forEach(function (el) { el.inert = false; el.removeAttribute('aria-hidden'); }); hushed = []; }
  }
  function lock(on) {
    var s = E.style;
    if (on) { if (prevOverflow === null) prevOverflow = s.overflow; s.overflow = 'hidden'; }
    else if (prevOverflow !== null) { s.overflow = prevOverflow; prevOverflow = null; }
  }
  // the corner tab sits above whatever is already pinned to the bottom right (an anchor ad, the Christmas Live bell)
  function lift() {
    if (tab.hidden) return;
    try {
      var vh = W.innerHeight, top = null;
      tab.style.visibility = 'hidden';
      // look where the tab rests: near its right end and near its left, at the screen's edge and a little above it
      // (the bell's strip floats 10px off the bottom)
      var w = Math.min(tab.offsetWidth || 240, W.innerWidth - 20), els = [];
      if (D.elementsFromPoint) [W.innerWidth - 40, W.innerWidth - w + 10].forEach(function (x) { [vh - 6, vh - 22, vh - 44].forEach(function (y) { els = els.concat(D.elementsFromPoint(x, y)); }); });
      tab.style.visibility = '';
      els.forEach(function (el) {
        for (var n = el; n && n !== D.body && n !== E; n = n.parentElement) {
          if (n === tab || n === root) return;
          var s = getComputedStyle(n);
          if (+s.opacity < 0.1 || s.visibility === 'hidden') return;   // there, but not showing (the bell's closed card)
          if (s.position === 'fixed' || s.position === 'sticky') {
            var r = n.getBoundingClientRect(), t = Math.min(r.top, el.getBoundingClientRect().top), h = vh - t;
            if (h > 0 && h < vh * 0.4 && t > vh * 0.5 && (top === null || t < top)) top = t;
            return;
          }
        }
      });
      tab.style.bottom = top === null ? '' : Math.round(vh - top + 10) + 'px';
    } catch (e) { }
  }
  function sit() {
    if (!open) return;
    try {
      var vh = W.innerHeight, vw = W.innerWidth, top = null, els = [];
      if (!phone() || !D.elementsFromPoint) { root.style.paddingBottom = ''; root.style.setProperty('--sit', '0px'); return; }
      root.style.visibility = 'hidden';
      [vw * 0.25, vw * 0.5, vw * 0.75].forEach(function (x) { [vh - 6, vh - 30].forEach(function (y) { els = els.concat(D.elementsFromPoint(x, y)); }); });
      root.style.visibility = '';
      els.forEach(function (el) {
        for (var n = el; n && n !== D.body && n !== E; n = n.parentElement) {
          if (n === tab || n === root) return;
          var s = getComputedStyle(n);
          if (+s.opacity < 0.1 || s.visibility === 'hidden') return;
          if (s.position === 'fixed' || s.position === 'sticky') {
            var r = el.getBoundingClientRect(), t = r.top, h = vh - t;
            if (r.width >= vw * 0.6 && h > 0 && h < vh * 0.3 && t > vh * 0.5 && (top === null || t < top)) top = t;   // wide things only: not the bell
            return;
          }
        }
      });
      var px = top === null ? '' : Math.round(vh - top) + 'px';
      root.style.paddingBottom = px; root.style.setProperty('--sit', px || '0px');
    } catch (e) { root.style.visibility = ''; }
  }
  function showTab(focus) {
    if (done) return;
    mount(); tab.innerHTML = tabHtml(); tab.hidden = false;
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { tab.classList.add('in'); lift(); }); });
    clearInterval(liftTimer); liftTimer = setInterval(lift, 1500);
    if (focus) setTimeout(function () { try { tab.querySelector('.rgp-mo').focus({ preventScroll: true }); } catch (e) { } }, 80);
  }
  function hideTab() { tab.classList.remove('in'); clearInterval(liftTimer); tab.hidden = true; }
  function show(why) {
    if (open || done || !D.body) return;
    open = true; trigger = why; shownAt = Date.now();
    if (why !== 'tab') { shows++; SS.set(K.shows, String(shows)); if (shows === 1) SS.set(K.p1, String(pages)); }
    mount(); hideTab();
    root.innerHTML = html(why === 'again' || why === 'exit_intent');
    last = D.activeElement;
    clearTimeout(holdTimer); root.setAttribute('data-rtl-hold', '');
    // phones: by itself it comes up small (Matt, Dec 13: "make it smaller on mobile so it is expandable if they are
    // interested so it is less intrusive"). A tap on the corner tab is interest already: that opens the whole card.
    small = phone() && why !== 'tab';
    root.classList.toggle('sm', small);
    root.classList.add('on');
    var card = root.querySelector('.rgp-c');
    sit();   // measured now, before the page goes inert
    if (small) { card.setAttribute('role', 'region'); card.removeAttribute('aria-modal'); card.removeAttribute('aria-labelledby'); card.removeAttribute('aria-describedby'); card.setAttribute('aria-label', 'Gift Rally Takes the Train'); }
    else { lock(true); inert(true); setTimeout(function () { try { card.focus({ preventScroll: true }); } catch (e) { } }, 60); }
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { root.classList.add('in'); }); });
    swipe(); wired = false; if (!small) { wired = true; wire(); }
    track('view', {});
  }
  function expand() {
    if (!open || !small) return;
    small = false; root.classList.remove('sm');
    var card = root.querySelector('.rgp-c');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.removeAttribute('aria-label'); card.setAttribute('aria-labelledby', 'rgp-h'); card.setAttribute('aria-describedby', 'rgp-p');
    lock(true); inert(true);
    if (!wired) { wired = true; wire(); }
    setTimeout(function () { try { card.focus({ preventScroll: true }); } catch (e) { } if (invite) invite(); }, 80);
    track('expand', { time_in_popup_ms: Date.now() - shownAt });
  }
  // closing the card tucks it into the corner; only the corner tab's X is a "no"
  function hide(how, clicked) {
    if (!open) return;
    open = false; root.classList.remove('in'); lock(false); inert(false); root.style.paddingBottom = ''; root.style.setProperty('--sit', '0px');
    clearTimeout(holdTimer); holdTimer = setTimeout(function () { if (!open) root.removeAttribute('data-rtl-hold'); }, CFG.bellHoldSeconds * 1000);
    setTimeout(function () { if (!open) { root.classList.remove('on'); root.innerHTML = ''; } }, 400);
    readSoFar();
    if (clicked) { done = true; LS.set(K.clicked, String(Date.now())); hideTab(); return; }
    tabAt = Date.now(); SS.set(K.tab, '1'); SS.set(K.tabAt, String(tabAt));
    track('minimize', { method: how, time_in_popup_ms: Date.now() - shownAt });
    showTab(true);
  }
  function dismiss() {
    done = true; hideTab(); SS.set(K.tab, 'x');
    var n = (+LS.get(K.closes) || 0) + 1;
    LS.set(K.closes, String(n));
    LS.set(K.snooze, String(Date.now() + (CFG.snoozeDays[Math.min(n, CFG.snoozeDays.length) - 1] || 30) * 864e5));
    track('dismiss', { method: 'tab_close', close_count: n });
  }
  // phones: pull the card down to tuck it away
  function swipe() {
    var c = root.querySelector('.rgp-c'), hd = root.querySelector('.rgp-hd'), y0 = null;
    if (!c || !hd) return;
    hd.addEventListener('touchstart', function (e) { y0 = c.scrollTop > 0 ? null : e.touches[0].clientY; }, { passive: true });
    hd.addEventListener('touchmove', function (e) { if (y0 === null) return; var dy = e.touches[0].clientY - y0; if (dy > 0) c.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    hd.addEventListener('touchend', function (e) { if (y0 === null) return; var dy = ((e.changedTouches[0] || {}).clientY || 0) - y0; y0 = null; c.style.transform = ''; if (dy > 80) hide('swipe'); });
    // the small sheet: pull it up to open it, push it down to tuck it away
    var mi = root.querySelector('.rgp-mini'), m0 = null;
    if (mi) {
      mi.addEventListener('touchstart', function (e) { m0 = e.touches[0].clientY; }, { passive: true });
      mi.addEventListener('touchend', function (e) { if (m0 === null) return; var dy = ((e.changedTouches[0] || {}).clientY || 0) - m0; m0 = null; if (dy < -40) expand(); else if (dy > 50) hide('swipe'); });
    }
  }
  root.addEventListener('click', function (e) {
    var t = e.target, go = t.closest && t.closest('[data-rgp-go]');
    var into = t.closest && t.closest('[data-rgp-in]');
    if (into) { track('link', { destination: into.getAttribute('data-rgp-in'), link_url: into.href, time_in_popup_ms: Date.now() - shownAt }); hide('link_' + into.getAttribute('data-rgp-in')); return; }
    if (go) { track('click', { destination: go.getAttribute('data-rgp-go'), placement: 'giftpop_' + go.getAttribute('data-rgp-go'), link_url: go.href, store: 'amazon', time_in_popup_ms: Date.now() - shownAt }); hide('link', true); return; }
    if (t === root) { if (!small) hide('backdrop'); return; }
    if (t.closest && t.closest('.rgp-ex')) { expand(); return; }
    if (t.closest && t.closest('.rgp-x')) { hide('close'); return; }
    if (t.closest && t.closest('.rgp-no')) hide('not_now');
  });
  tab.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest && t.closest('.rgp-mx')) { dismiss(); return; }
    if (t.closest && t.closest('.rgp-mo')) { track('tab_open', {}); show('tab'); }
  });
  D.addEventListener('keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { hide('escape'); return; }
    if (e.key === 'Tab' && !small) {
      var f = [].slice.call(root.querySelectorAll('button:not([hidden]):not([disabled]),a[href]:not([tabindex="-1"]),.rgp-book,.rgp-rvs')), first = f[0], end = f[f.length - 1];
      if (e.shiftKey && (D.activeElement === first || D.activeElement === root.querySelector('.rgp-c'))) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && D.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });
  W.addEventListener('pagehide', function () { if (open) readSoFar(); });   // they left with the card open
  W.addEventListener('pageshow', function (e) { if (e.persisted && !open) { lock(false); inert(false); } });
  W.addEventListener('resize', lift);

  // when to open it by itself: once a second, look at how the visit is going
  function tick() {
    // other languages still have the older email pop-up: if it (or anything else) opens while ours is up, ours steps aside
    if (open) { if (small) sit(); if (Date.now() - shownAt > 1500 && busy()) hide('yield'); return; }   // sit() only while small: once the page is inert it cannot be measured
    if (!auto || done || shows >= 2) return;
    if (D.hidden || busy()) { busyAt = Date.now(); return; }
    if (busyAt && Date.now() - busyAt < CFG.afterOtherSeconds * 1000) return;
    var on = (Date.now() - t0) / 1000, sc = scrolled();
    if (shows === 0) {
      var all = on + lead / 1000;
      if (on >= CFG.firstMin && ((all >= CFG.firstSeconds && (sc >= CFG.firstScroll || maxPx >= CFG.firstScrollPx)) || all >= CFG.firstMax)) show('first');
      return;
    }
    var p1 = +SS.get(K.p1) || pages;
    if (pages > p1 ? on >= CFG.againPageSeconds : (tabAt && (Date.now() - tabAt) / 1000 >= CFG.againSeconds && sc >= CFG.againScroll)) show('again');
  }
  function start() {
    // Dec 14 2026 (Matt: "can the get the book be in the bottom right hand corner for them to see and open it"): the
    // corner tab is there from the first page, a few seconds in, before the card has ever opened. A tap opens the card.
    setTimeout(function () { if (!open && !done) showTab(false); }, shows > 0 || SS.get(K.tab) === '1' ? 1200 : CFG.tabSeconds * 1000);
    W.addEventListener('scroll', scrolled, { passive: true });
    setInterval(tick, 1000);
    if (force) setTimeout(function () { show('forced'); }, 800);
    // computers: the mouse heads for the tabs after they have seen it once
    if (!phone()) D.addEventListener('mouseout', function (e) {
      if (!auto || e.relatedTarget || e.clientY > 4 || done || open || shows !== 1 || !tabAt || Date.now() - tabAt < CFG.exitSeconds * 1000 || busy() || (busyAt && Date.now() - busyAt < CFG.afterOtherSeconds * 1000)) return;
      show('exit_intent');
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
