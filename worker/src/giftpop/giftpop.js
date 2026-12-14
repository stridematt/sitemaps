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
    cover: 'https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_360/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png',
    // the homepage's "Turn a few pages with Rally": the first 7 of 25 pages (Squarespace image ids), with what each says
    // w_1000 is the exact address the homepage uses (same file, already in the browser's cache from there); w_640 for small, plain screens
    img: ['https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_', '/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F'],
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
    firstSeconds: 7, firstScrollPx: 300, firstScroll: 0.15, firstMax: 10, firstMin: 3,
    // second time, once they are engaged: on a later page of the visit (after 10 seconds there), or on the same page
    // 45 seconds after tucking it away and half way down, or (computers) when the mouse leaves for the tabs
    againPageSeconds: 10, againSeconds: 45, againScroll: 0.5,
    afterOtherSeconds: 8,                          // something else was just open (the bell's card, an email gate): give them this long before ours
    bellHoldSeconds: 30,                           // after the card is tucked away, the Christmas Live bell waits this long before opening its own card
    orderBy: '2026-12-22T00:00:00',                // until then: "order today, get it before Christmas"; after: Kindle first
    christmas: '2026-12-25T00:00:00',
    showEnds: '2026-12-26T00:00:00',               // the copy says Christmas: it retires itself
    snoozeDays: [3, 10]                            // the corner tab closed once: 3 days; twice: 10 days; three times: never again
  };
  var now = Date.now(), path = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(cart|checkout|commerce|account|config|s|shop|ad-free)(\/|$)/.test(path) || now > Date.parse(CFG.showEnds)) return;
  // not on the Christmas train pages (Matt, Dec 13 2026): the same test as GIFTPOP_TRAINS in index.js
  if (/^\/(christmas-train-rides|christmas-trains-europe|santa-trains[a-z-]*)(\/|$)|^\/blog\/christmas-train-ride/.test(path)) return;
  function lang() {
    var q = (location.search.match(/[?&]lang=([a-z-]+)/i) || [])[1]; if (q) return q;
    var t = D.querySelector('#page div[lang], main div[lang], article div[lang], section[lang], [data-ke-lang]');
    return (t && (t.getAttribute('lang') || t.getAttribute('data-ke-lang'))) || E.getAttribute('lang') || 'en';
  }
  if (!/^en\b/i.test(lang())) return;              // the book links are the English edition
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

  function phone() { return W.matchMedia('(max-width:719px)').matches; }
  function link(u, place) { return u + '?tag=' + CFG.tag + '&utm_source=rallytakesthetrain&utm_medium=popup&utm_campaign=christmas_gift_' + place; }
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
    var p = { popup_name: 'christmas_book_gift', popup_copy: 'v3', popup_device: phone() ? 'mobile' : 'desktop', page_path: path, session_page: pages, show_number: shows, popup_trigger: trigger, engagement_type: trigger || '(none)', lead_source: 'christmas gift pop-up', scroll_pct: Math.round(maxScroll * 100), time_on_page_s: Math.round((Date.now() - t0) / 1000) }, k;
    for (k in extra || {}) p[k] = extra[k];
    try { W.dataLayer = W.dataLayer || []; var o = { event: 'rgp_' + name }; for (k in p) o[k] = p[k]; W.dataLayer.push(o); } catch (e) { }
    try { if (W.gtag) { p.send_to = CFG.ga4; W.gtag('event', 'giftpop_' + name, p); } } catch (e) { }
  }

  var CSS = '#rgp,#rgp-m{--paper:#fffaf1;--ink:#24301f;--soft:#5f574e;--line:#e6dccd;--red:#c8102e;--red2:#a50d26;--green:#1f3b2d;--gold:#c9a35a;--sand:#f5ecdc;font-family:inherit;-webkit-font-smoothing:antialiased}'
    + '#rgp *,#rgp-m,#rgp-m *{box-sizing:border-box}'
    + '#rgp{position:fixed;inset:0;z-index:2147483000;display:none;align-items:flex-end;justify-content:center;background:rgba(18,26,20,0);transition:background .35s}'
    + '#rgp.on{display:flex}#rgp.in{background:rgba(18,26,20,.55)}'
    + '#rgp .rgp-c{position:relative;width:100%;max-height:calc(100% - 20px);max-height:calc(100dvh - 20px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scroll-padding-bottom:96px;background:var(--paper);color:var(--ink);border-radius:22px 22px 0 0;box-shadow:0 -12px 44px -10px rgba(0,0,0,.5);transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.9,.25,1);padding-bottom:env(safe-area-inset-bottom,0px)}'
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
    + '#rgp .rgp-sy .rgp-p+.rgp-p{margin-top:8px}#rgp .rgp-os{display:inline-block;padding:4px 0;color:var(--green);font-weight:800;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}#rgp .rgp-k{margin:0 0 7px;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--red)}'
    + '#rgp .rgp-who{margin:12px 0 0}#rgp .rgp-who ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:6px}'
    + '#rgp .rgp-who li{margin:0;padding:6px 11px;border-radius:99px;background:var(--sand);border:1px solid var(--line);font-size:13px;line-height:1.2;font-weight:700;color:var(--green)}#rgp .rgp-who li::before,#rgp .rgp-who li::marker{content:none}'
    + '#rgp .rgp-rv{margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#fff;border:1px solid var(--line)}'
    + '#rgp .rgp-rv blockquote{margin:0;padding:0;border:0;background:none;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:15px;line-height:1.38;color:var(--ink)}'
    + '#rgp .rgp-rv figcaption{margin:5px 0 0;font-size:12px;font-weight:700;color:var(--soft)}'
    // look inside
    + '#rgp .rgp-lk{margin:0 -18px 12px}#rgp .rgp-lk .rgp-k{margin-bottom:8px}#rgp .rgp-lk .rgp-k span{display:block;margin-top:2px;font-size:13px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--soft)}#rgp .rgp-ld{display:flex;justify-content:center;gap:6px;margin:0;padding:0}#rgp .rgp-ld i{width:7px;height:7px;border-radius:50%;background:#d9cdb8;transition:background .2s,width .2s}#rgp .rgp-ld i.on{width:18px;border-radius:99px;background:var(--red)}#rgp .rgp-ld i.rgp-lde{background:#b9c7bd}#rgp .rgp-ld i.rgp-lde.on{background:var(--green)}#rgp .rgp-lw{position:relative}'
    + '#rgp .rgp-ls{list-style:none;display:flex;gap:10px;margin:0;padding:2px 18px 10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding:0 18px;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}'
    + '#rgp .rgp-ls::-webkit-scrollbar{display:none}#rgp .rgp-ls:focus-visible{outline:3px solid var(--green);outline-offset:-3px}'
    + '#rgp .rgp-ls li{position:relative;flex:none;width:84%;max-width:360px;cursor:pointer;aspect-ratio:1/1;margin:0;padding:0;scroll-snap-align:start;border-radius:12px;overflow:hidden;background:#efe7d8;box-shadow:0 8px 18px -10px rgba(0,0,0,.45),0 0 0 1px var(--line)}#rgp .rgp-ls li::before,#rgp .rgp-ls li::marker{content:none}'
    + '#rgp .rgp-ls img{display:block;width:100%;height:100%;object-fit:cover}'
    + '#rgp .rgp-ls li>span{position:absolute;right:8px;bottom:8px;padding:3px 8px;border-radius:99px;background:rgba(31,59,45,.9);color:#fff;font-size:12px;font-weight:800}'
    + '#rgp .rgp-le{background:var(--green)!important}#rgp .rgp-lg{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;height:100%;padding:16px;text-decoration:none;text-align:center}'
    + '#rgp .rgp-lg b{font-family:Fraunces,Georgia,serif;font-size:21px;line-height:1.15;font-weight:600;color:#fff}#rgp .rgp-lg small{font-size:13.5px;line-height:1.35;color:#f3e3bd}'
    + '#rgp .rgp-lg i{margin-top:8px;padding:10px 18px;border-radius:12px;background:var(--red);color:#fff;font-style:normal;font-size:15px;font-weight:800}#rgp .rgp-lg:focus-visible{outline:3px solid #fff;outline-offset:-6px}'
    + '#rgp .rgp-la{position:absolute;top:50%;z-index:2;width:44px;height:44px;margin:-27px 0 0;padding:0;border:0;border-radius:50%;background:rgba(255,250,241,.96);color:var(--green);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
    + '#rgp .rgp-la[hidden]{display:none}#rgp .rgp-la svg{width:18px;height:18px}#rgp .rgp-la--n{right:8px}#rgp .rgp-la--p{left:8px}#rgp .rgp-la--p svg{transform:rotate(180deg)}#rgp .rgp-la:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    // the order button stays in view
    + '#rgp .rgp-cta{position:sticky;bottom:0;z-index:3;margin:10px -18px 0;padding:10px 18px calc(8px + env(safe-area-inset-bottom,0px));background:linear-gradient(rgba(255,250,241,0),var(--paper) 10px)}'
    + '#rgp .rgp-go{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;margin:0;padding:9px 16px;border-radius:14px;background:var(--red);color:#fff;text-decoration:none;box-shadow:0 12px 24px -10px rgba(200,16,46,.75)}'
    + '#rgp .rgp-go b{font-size:17.5px;line-height:1.2;font-weight:800;color:#fff}#rgp .rgp-go small{margin-top:2px;font-size:12.5px;color:#fff;opacity:.94}'
    + '#rgp .rgp-go:hover{background:var(--red2)}#rgp .rgp-go:active,#rgp .rgp-alt:active,#rgp .rgp-lg i:active{transform:scale(.98)}#rgp a,#rgp button,#rgp-m button{-webkit-tap-highlight-color:transparent;touch-action:manipulation}#rgp a:focus-visible{outline:3px solid var(--green);outline-offset:3px}'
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
    + '@media (min-width:720px){#rgp{align-items:center;padding:24px}#rgp .rgp-c{width:480px;max-height:calc(100vh - 48px);border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);transform:translateY(18px) scale(.96);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.25,1),opacity .25s}#rgp.in .rgp-c{opacity:1}#rgp .rgp-hd{padding:22px 24px 22px 26px;gap:20px}#rgp .rgp-cv{width:140px;height:140px}#rgp .rgp-h{font-size:26px}#rgp .rgp-b{padding:16px 26px 14px}#rgp .rgp-cta{margin-left:-26px;margin-right:-26px;padding-left:26px;padding-right:26px}#rgp .rgp-lk{margin-left:-26px;margin-right:-26px}#rgp .rgp-ls{padding-left:26px;padding-right:26px;scroll-padding:0 26px}#rgp .rgp-ls li{width:250px}#rgp-m{right:20px;bottom:20px;max-width:calc(100% - 40px);min-height:0}}'
    + '@media (max-width:359px){#rgp .rgp-cv{width:72px;height:72px}#rgp .rgp-h{font-size:18.5px}#rgp-m .rgp-mo{gap:8px;padding-right:0}#rgp-m .rgp-mc{width:40px;height:40px}#rgp-m .rgp-mt b{font-size:13.5px}#rgp-m .rgp-mt span{font-size:11.5px}}'
    + '@media (max-height:620px) and (max-width:719px){#rgp .rgp-rv blockquote{font-size:14px}#rgp .rgp-cv{width:72px;height:72px}}'
    + '@media (prefers-reduced-motion:reduce){#rgp,#rgp .rgp-c,#rgp-m{transition:none}#rgp .rgp-dot{animation:none}}';
  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z"/></svg>';
  var NEW = '<span class="rgp-sr"> (opens Amazon in a new tab)</span>';
  var WHO = ['Grandkids', 'Toddlers and preschoolers', 'Kids who love trains', 'Dog and corgi lovers', 'A new baby', 'Grandparents'];
  var early = now < Date.parse(CFG.orderBy);        // the paperback can still arrive in time
  var days = Math.max(1, Math.ceil((Date.parse(CFG.christmas) - now) / 864e5));
  var left = days === 1 ? 'Christmas is tomorrow' : days + ' days until Christmas';
  function a(cls, href, go, inner) { return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="sponsored noopener" data-rgp-go="' + go + '">' + inner + NEW + '</a>'; }
  function img(px) { return '<img src="' + CFG.cover + '" width="' + px + '" height="' + px + '" alt="' + (px > 60 ? 'The cover of Rally Takes the Train' : '') + '" decoding="async">'; }
  function html(again) {
    var paper = a(early ? 'rgp-go' : 'rgp-alt', link(CFG.book, 'paperback'), 'paperback', early ? '<b>Order today on Amazon</b><small>The paperback, in time for Christmas</small>' : '<b>Order the paperback</b><small>A gift worth the wait</small>');
    var kindle = a(early ? 'rgp-alt' : 'rgp-go', link(CFG.kindle, 'kindle'), 'kindle', early ? '<b>Read it free on Kindle</b><small>Included with Kindle Unlimited</small>' : '<b>Read it today on Kindle</b><small>Free with Kindle Unlimited, ready in a minute</small>');
    var ku = a('rgp-alt', link(CFG.ku, 'kindle_unlimited_gift'), 'kindle_unlimited_gift', '<b>Gift Kindle Unlimited</b><small>Not a member? Give it, Rally included</small>');
    var h = early
      ? (again ? 'Still thinking of someone? Order <em>Rally Takes the Train</em> today, get it before Christmas' : 'Order <em>Rally Takes the Train</em> today, get it before Christmas')
      : 'Still need a gift? Send <em>Rally Takes the Train</em> today';
    return '<div class="rgp-c" role="dialog" aria-modal="true" aria-labelledby="rgp-h" aria-describedby="rgp-p" tabindex="-1">'
      + '<button type="button" class="rgp-x" aria-label="Close">' + X + '</button>'
      + '<p class="rgp-u"><span class="rgp-dot" aria-hidden="true"></span><b>' + left + '</b><span>' + (early ? 'Order today, get it before Christmas' : 'The Kindle edition arrives today') + '</span></p>'
      + '<div class="rgp-hd"><span class="rgp-cv">' + img(140) + '</span><div class="rgp-ht">'
      + '<p class="rgp-st"><i role="img" aria-label="5 out of 5 stars">' + STAR + STAR + STAR + STAR + STAR + '</i>Reedsy Discovery “Must Read”</p>'
      + '<h2 class="rgp-h" id="rgp-h">' + h + '</h2></div></div>'
      + '<div class="rgp-b">'
      + look()
      + '<div class="rgp-sy"><p class="rgp-k">The book that inspired this site</p>'
      + '<p class="rgp-p" id="rgp-p">Kelsey’s mom talked about this story for years. She passed away in 2021 before she could write it, so Kelsey wrote it for her, in memory of her parents and of Rally, our real corgi.</p>'
      + '<p class="rgp-p">Rally rides the train up the coast to his grand-paw-rents and finds his courage in a dark tunnel. A 5-minute rhyming read-aloud, painted in real watercolor. <a class="rgp-os" href="/our-story" data-rgp-in="our_story">Read our story</a></p></div>'
      + '<div class="rgp-who"><p class="rgp-k" id="rgp-w">Who is on your list?</p><ul aria-labelledby="rgp-w">' + WHO.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>'
      + '<figure class="rgp-rv"><blockquote>“This is one book my daughter requests to reread multiple times in one sitting… the perfect read-aloud for the dog-loving child.”</blockquote>'
      + '<figcaption>Kathryn Bettendorf, Reedsy Discovery</figcaption></figure>'
      + '<div class="rgp-cta">' + (early ? paper : kindle) + '</div><div class="rgp-two">' + (early ? kindle : paper) + ku + '</div>'
      + '<button type="button" class="rgp-no">Not now</button>'
      + '<p class="rgp-f">' + (early ? 'Amazon shows your delivery date at checkout. ' : '') + 'As an Amazon Associate we earn from qualifying purchases.</p></div></div>';
  }
  // look inside: the homepage's first seven pages, side by side; swipe (or the arrows) to turn them
  function look() {
    var ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    return '<section class="rgp-lk" aria-labelledby="rgp-lh"><p class="rgp-k" id="rgp-lh">Look inside <span>Swipe to read the first 7 pages</span></p><div class="rgp-lw">'
      + '<button type="button" class="rgp-la rgp-la--p" data-rgp-turn="-1" aria-label="Previous page" hidden>' + ARR + '</button>'
      + '<ul class="rgp-ls" tabindex="0" aria-label="Pages 1 to 7 of Rally Takes the Train">'
      + CFG.pages.map(function (pg, i) { var f = pg[0] + '%2FRally%2BTakes%2BThe%2BTrain%2BPage%2B' + (i + 1) + '.png', u = function (w) { return CFG.img[0] + w + CFG.img[1] + f; }; return '<li data-rgp-pg="' + (i + 1) + '"><img src="' + u(1000) + '" srcset="' + u(640) + ' 640w, ' + u(1000) + ' 1000w" sizes="(min-width:720px) 250px, 84vw" width="1000" height="1000" alt="Page ' + (i + 1) + ': ' + pg[1] + '" loading="' + (i < 2 ? 'eager' : 'lazy') + '" decoding="async"><span aria-hidden="true">' + (i + 1) + ' of 25</span></li>'; }).join('')
      + '<li class="rgp-le">' + a('rgp-lg', link(early ? CFG.book : CFG.kindle, 'preview_end'), 'preview_end', '<b>That is 7 of 25 pages</b><small>See who is waiting at the station</small><i>' + (early ? 'Order the book' : 'Get it on Kindle') + '</i>') + '</li>'
      + '</ul><button type="button" class="rgp-la rgp-la--n" data-rgp-turn="1" aria-label="Next page">' + ARR + '</button></div>'
      + '<p class="rgp-ld" aria-hidden="true">' + CFG.pages.map(function (x, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '<i class="rgp-lde"></i></p></section>';
  }
  var turned = false, ended = false;
  function wire() {
    var ls = root.querySelector('.rgp-ls'), prev = root.querySelector('.rgp-la--p'), next = root.querySelector('.rgp-la--n'), dots = root.querySelectorAll('.rgp-ld i'), nudging = false;
    if (!ls) return;
    var step = function () { var li = ls.querySelector('li'); return li ? li.getBoundingClientRect().width + 10 : 250; };
    var go = function (n) { try { ls.scrollBy({ left: step() * n, behavior: 'smooth' }); } catch (e) { ls.scrollLeft += step() * n; } };
    var sync = function () {
      var end = ls.scrollLeft > ls.scrollWidth - ls.clientWidth - 8, at = end ? dots.length - 1 : Math.round(ls.scrollLeft / step());
      prev.hidden = ls.scrollLeft < 8; next.hidden = end;
      [].forEach.call(dots, function (d, i) { d.classList.toggle('on', i === at); });
      if (!turned && !nudging && ls.scrollLeft > 120) { turned = true; track('preview', { time_in_popup_ms: Date.now() - shownAt }); }
      if (end && !ended) { ended = true; track('preview_end', { time_in_popup_ms: Date.now() - shownAt }); }
    };
    ls.addEventListener('scroll', sync, { passive: true });
    [prev, next].forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-rgp-turn')); }); });
    // tap a page to turn it
    ls.addEventListener('click', function (e) { var li = e.target.closest && e.target.closest('li[data-rgp-pg]'); if (li) go(1); });
    // the first time, the pages give a small nudge so it is plain they turn
    var calm = false; try { calm = W.matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) { }
    if (!calm && !turned) setTimeout(function () {
      if (!open || ls.scrollLeft > 4) return;
      nudging = true;
      try { ls.scrollBy({ left: 64, behavior: 'smooth' }); } catch (e) { }
      setTimeout(function () { try { ls.scrollTo({ left: 0, behavior: 'smooth' }); } catch (e) { } setTimeout(function () { nudging = false; }, 600); }, 650);
    }, 1400);
  }
  function tabHtml() {
    return '<button type="button" class="rgp-mo" aria-haspopup="dialog"><span class="rgp-mc">' + img(46) + '</span><span class="rgp-mt"><b>Gift the book</b><span>' + (days === 1 ? 'Christmas is tomorrow' : days + ' days to Christmas') + '</span></span><span class="rgp-sr">Open: gift Rally Takes the Train</span></button>'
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
    root.classList.add('on'); lock(true); inert(true);
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { root.classList.add('in'); }); });
    setTimeout(function () { try { root.querySelector('.rgp-c').focus({ preventScroll: true }); } catch (e) { } }, 60);
    swipe(); wire();
    track('view', {});
  }
  // closing the card tucks it into the corner; only the corner tab's X is a "no"
  function hide(how, clicked) {
    if (!open) return;
    open = false; root.classList.remove('in'); lock(false); inert(false);
    clearTimeout(holdTimer); holdTimer = setTimeout(function () { if (!open) root.removeAttribute('data-rtl-hold'); }, CFG.bellHoldSeconds * 1000);
    setTimeout(function () { if (!open) { root.classList.remove('on'); root.innerHTML = ''; } }, 400);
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
  }
  root.addEventListener('click', function (e) {
    var t = e.target, go = t.closest && t.closest('[data-rgp-go]');
    var into = t.closest && t.closest('[data-rgp-in]');
    if (into) { track('link', { destination: into.getAttribute('data-rgp-in'), link_url: into.href, time_in_popup_ms: Date.now() - shownAt }); hide('link_' + into.getAttribute('data-rgp-in')); return; }
    if (go) { track('click', { destination: go.getAttribute('data-rgp-go'), placement: 'giftpop_' + go.getAttribute('data-rgp-go'), link_url: go.href, store: 'amazon', time_in_popup_ms: Date.now() - shownAt }); hide('link', true); return; }
    if (t === root) { hide('backdrop'); return; }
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
    if (e.key === 'Tab') {
      var f = [].slice.call(root.querySelectorAll('button:not([hidden]),a[href],.rgp-ls')), first = f[0], end = f[f.length - 1];
      if (e.shiftKey && (D.activeElement === first || D.activeElement === root.querySelector('.rgp-c'))) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && D.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });
  W.addEventListener('pageshow', function (e) { if (e.persisted && !open) { lock(false); inert(false); } });
  W.addEventListener('resize', lift);

  // when to open it by itself: once a second, look at how the visit is going
  function tick() {
    if (done || open || shows >= 2) return;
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
    if (SS.get(K.tab) === '1' || shows > 0) setTimeout(function () { if (!open) showTab(false); }, 1200);   // tucked away earlier in the visit: it is still there
    W.addEventListener('scroll', scrolled, { passive: true });
    setInterval(tick, 1000);
    if (force) setTimeout(function () { show('forced'); }, 800);
    // computers: the mouse heads for the tabs after they have seen it once
    if (!phone()) D.addEventListener('mouseout', function (e) {
      if (e.relatedTarget || e.clientY > 4 || done || open || shows !== 1 || !tabAt || Date.now() - tabAt < 5000 || busy() || (busyAt && Date.now() - busyAt < CFG.afterOtherSeconds * 1000)) return;
      show('exit_intent');
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
