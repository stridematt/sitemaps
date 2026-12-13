/* The Christmas gift pop-up: "Gift Rally Takes the Train this Christmas" (Dec 13 2026). Source for giftpop-assets.js
   (node scripts/build_giftpop.mjs). What it does and why: src/giftpop/index.js and docs/gift-popup.md. */
(function () {
  var W = window, D = document, E = D.documentElement;
  try { if (W.top !== W || W.__rgp1) return; } catch (e) { return; }
  var CFG = {
    tag: 'rallytakesthe-20',                       // Amazon Associates, on every link
    book: 'https://www.amazon.com/dp/B0BLJG8VKL',  // paperback
    kindle: 'https://www.amazon.com/dp/B0HN8Z34LP',
    ku: 'https://www.amazon.com/gp/kindle/ku/gift_landing',
    cover: 'https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_520/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png',
    ga4: 'G-XZGK9M350Q',
    delaySeconds: 10,
    showEnds: '2026-12-26T00:00:00',               // the copy says Christmas: it retires itself
    snoozeDays: [3, 10]                            // closed once: 3 days; twice: 10 days; three times: never again
  };
  var now = Date.now(), path = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(cart|checkout|commerce|account|config|s|shop|ad-free)(\/|$)/.test(path) || now > Date.parse(CFG.showEnds)) return;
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
  var K = { snooze: 'rgp-snooze', closes: 'rgp-closes', clicked: 'rgp-clicked', seen: 'rgp-seen' };
  var quiet = LS.get('rtt_notrack') === '1';
  if (LS.get(K.clicked) || SS.get(K.seen) || now < (+LS.get(K.snooze) || 0) || (+LS.get(K.closes) || 0) >= 3) return;

  function phone() { return W.matchMedia('(max-width:719px)').matches; }
  function link(u, place) { return u + '?tag=' + CFG.tag + '&utm_source=rallytakesthetrain&utm_medium=popup&utm_campaign=christmas_gift_' + place; }
  var t0 = now, shownAt = 0;
  function track(name, extra) {
    if (quiet) return;
    var p = { popup_name: 'christmas_book_gift', popup_device: phone() ? 'mobile' : 'desktop', page_path: path, time_on_page_s: Math.round((Date.now() - t0) / 1000) }, k;
    for (k in extra || {}) p[k] = extra[k];
    try { W.dataLayer = W.dataLayer || []; var o = { event: 'rgp_' + name }; for (k in p) o[k] = p[k]; W.dataLayer.push(o); } catch (e) { }
    try { if (W.gtag) { p.send_to = CFG.ga4; W.gtag('event', 'giftpop_' + name, p); } } catch (e) { }
  }

  var CSS = '#rgp{--paper:#fffaf1;--ink:#24301f;--soft:#5f574e;--line:#e6dccd;--red:#c8102e;--red2:#a50d26;--green:#1f3b2d;--gold:#c9a35a;--sand:#f5ecdc;position:fixed;inset:0;z-index:2147483000;display:none;align-items:flex-end;justify-content:center;background:rgba(18,26,20,0);transition:background .35s;font-family:inherit;-webkit-font-smoothing:antialiased}'
    + '#rgp *{box-sizing:border-box}#rgp.on{display:flex}#rgp.in{background:rgba(18,26,20,.55)}'
    + '#rgp .rgp-c{position:relative;width:100%;max-height:calc(100% - 24px);overflow-y:auto;overscroll-behavior:contain;background:var(--paper);color:var(--ink);border-radius:24px 24px 0 0;box-shadow:0 -12px 44px -10px rgba(0,0,0,.5);transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.9,.25,1);padding-bottom:env(safe-area-inset-bottom,0px)}'
    + '#rgp.in .rgp-c{transform:none}#rgp .rgp-c:focus{outline:none}'
    + '#rgp .rgp-top{position:relative;padding:26px 20px 22px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,#2c5340 0%,#1f3b2d 55%,#162b21 100%);overflow:hidden}'
    + '#rgp .rgp-top::before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.9) 1px,transparent 1.6px),radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.4px);background-size:74px 74px,46px 46px;background-position:12px 8px,30px 28px;opacity:.35}'
    + '#rgp .rgp-top::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:repeating-linear-gradient(90deg,var(--gold) 0 14px,transparent 14px 22px)}'
    + '#rgp .rgp-cv{position:relative;display:block;width:168px;height:168px;margin:0 auto;border-radius:10px;background:#e9e2d6;box-shadow:0 18px 34px -12px rgba(0,0,0,.7),0 0 0 4px #fffaf1,0 0 0 5px var(--gold);transform:rotate(-3deg);overflow:hidden}'
    + '#rgp .rgp-cv img{display:block;width:100%;height:100%;object-fit:cover}'
    + '#rgp .rgp-rb{position:absolute;top:14px;left:50%;margin-left:-132px;z-index:1;padding:6px 11px;border-radius:99px;background:var(--red);color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 6px 14px -6px rgba(0,0,0,.6);transform:rotate(-7deg)}'
    + '#rgp .rgp-x{position:absolute;top:10px;right:10px;z-index:2;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(255,250,241,.94);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25)}'
    + '#rgp .rgp-x svg{width:17px;height:17px}#rgp .rgp-x:focus-visible{outline:3px solid #fff;outline-offset:2px}'
    + '#rgp .rgp-b{padding:20px 20px 18px;text-align:center}'
    + '#rgp .rgp-k{margin:0 0 6px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--red)}'
    + '#rgp .rgp-h{margin:0;font-family:Fraunces,Georgia,"Times New Roman",serif;font-size:28px;line-height:1.1;font-weight:600;letter-spacing:-.01em;color:var(--green);text-wrap:balance}'
    + '#rgp .rgp-h em{font-style:italic}'
    + '#rgp .rgp-p{margin:10px auto 0;max-width:34em;font-size:15px;line-height:1.5;color:var(--soft)}'
    + '#rgp .rgp-go{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;margin:16px 0 0;padding:10px 16px;border-radius:14px;background:var(--red);color:#fff;text-decoration:none;box-shadow:0 12px 24px -10px rgba(200,16,46,.75)}'
    + '#rgp .rgp-go b{font-size:17px;line-height:1.2;font-weight:800;color:#fff}#rgp .rgp-go small{margin-top:2px;font-size:12.5px;color:#fff;opacity:.92}'
    + '#rgp .rgp-go:hover{background:var(--red2)}#rgp a:focus-visible{outline:3px solid var(--green);outline-offset:3px}'
    + '#rgp .rgp-two{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:9px 0 0}'
    + '#rgp .rgp-alt{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:62px;padding:9px 8px;border:1.5px solid var(--green);border-radius:14px;background:#fff;text-decoration:none}'
    + '#rgp .rgp-alt b{font-size:14.5px;line-height:1.25;font-weight:800;color:var(--green)}#rgp .rgp-alt small{margin-top:2px;font-size:12px;line-height:1.3;color:var(--soft)}'
    + '#rgp .rgp-alt:hover{background:var(--green)}#rgp .rgp-alt:hover b,#rgp .rgp-alt:hover small{color:#fff}'
    + '#rgp .rgp-no{display:inline-block;margin:10px 0 0;padding:10px 12px;border:0;background:none;color:var(--soft);font:inherit;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
    + '#rgp .rgp-no:focus-visible{outline:2px solid var(--green);outline-offset:2px;border-radius:4px}'
    + '#rgp .rgp-f{margin:2px 0 0;font-size:11.5px;line-height:1.45;color:#6b6157}'
    + '#rgp .rgp-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}'
    + '#rgp h2,#rgp p{padding:0;max-width:none;text-transform:none;letter-spacing:normal;text-indent:0;background:none;border:0;box-shadow:none}#rgp .rgp-k{letter-spacing:.12em;text-transform:uppercase}#rgp .rgp-p{max-width:34em}#rgp a{border:0}'
    + '@media (min-width:720px){#rgp{align-items:center;padding:24px}#rgp .rgp-c{width:460px;max-height:calc(100vh - 48px);border-radius:24px;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);transform:translateY(18px) scale(.96);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.25,1),opacity .25s}#rgp.in .rgp-c{opacity:1}#rgp .rgp-cv{width:190px;height:190px}#rgp .rgp-rb{margin-left:-146px}#rgp .rgp-b{padding:22px 28px 20px}#rgp .rgp-h{font-size:31px}}'
    + '@media (max-height:640px) and (max-width:719px){#rgp .rgp-top{padding:18px 20px 16px}#rgp .rgp-cv{width:120px;height:120px}#rgp .rgp-rb{margin-left:-108px}#rgp .rgp-h{font-size:24px}#rgp .rgp-b{padding-top:14px}}'
    + '@media (prefers-reduced-motion:reduce){#rgp,#rgp .rgp-c{transition:none}}';
  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var NEW = '<span class="rgp-sr"> (opens Amazon in a new tab)</span>';
  function a(cls, href, go, inner) { return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="sponsored noopener" data-rgp-go="' + go + '">' + inner + NEW + '</a>'; }
  function html() {
    return '<div class="rgp-c" role="dialog" aria-modal="true" aria-labelledby="rgp-h" aria-describedby="rgp-p" tabindex="-1">'
      + '<button type="button" class="rgp-x" aria-label="Close">' + X + '</button>'
      + '<div class="rgp-top"><span class="rgp-rb" aria-hidden="true">Christmas gift</span>'
      + '<span class="rgp-cv"><img src="' + CFG.cover + '" width="190" height="190" alt="The cover of Rally Takes the Train" decoding="async"></span></div>'
      + '<div class="rgp-b"><p class="rgp-k">From our family to yours</p>'
      + '<h2 class="rgp-h" id="rgp-h">Gift <em>Rally Takes the Train</em> this Christmas</h2>'
      + '<p class="rgp-p" id="rgp-p">The corgi picture book Kelsey wrote in memory of her mom. Every page is hand painted in watercolor, for little ones up to age 5 and the grandparents who love them.</p>'
      + a('rgp-go', link(CFG.book, 'paperback'), 'paperback', '<b>Gift the book on Amazon</b><small>The paperback, a gift to unwrap</small>')
      + '<div class="rgp-two">'
      + a('rgp-alt', link(CFG.kindle, 'kindle'), 'kindle', '<b>Get it on Kindle</b><small>See inside for free</small>')
      + a('rgp-alt', link(CFG.ku, 'kindle_unlimited_gift'), 'kindle_unlimited_gift', '<b>Gift Kindle Unlimited</b><small>Unlimited reading for someone you love</small>')
      + '</div>'
      + '<button type="button" class="rgp-no">Not now</button>'
      + '<p class="rgp-f">As an Amazon Associate we earn from qualifying purchases.</p></div></div>';
  }

  var root = D.createElement('div'); root.id = 'rgp'; root.setAttribute('lang', 'en');
  var open = false, last = null, hushed = [], prevOverflow = null;
  // anything else already asking for the visitor's attention: wait for it
  function busy() {
    return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'), function (el) {
      if (root.contains(el)) return false;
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
  function show() {
    if (open || !D.body) return;
    if (busy() || D.hidden) { setTimeout(show, 4000); return; }
    open = true; shownAt = Date.now(); SS.set(K.seen, '1');
    var st = D.createElement('style'); st.id = 'rgp-css'; st.textContent = CSS; D.head.appendChild(st);
    root.innerHTML = html(); D.body.appendChild(root);
    last = D.activeElement;
    root.classList.add('on'); lock(true); inert(true);
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { root.classList.add('in'); }); });
    setTimeout(function () { try { root.querySelector('.rgp-c').focus({ preventScroll: true }); } catch (e) { } }, 60);
    track('view', {});
  }
  function hide(how, clicked) {
    if (!open) return;
    open = false; root.classList.remove('in'); lock(false); inert(false);
    setTimeout(function () { if (!open) { root.classList.remove('on'); root.innerHTML = ''; } }, 400);
    if (clicked) LS.set(K.clicked, String(Date.now()));
    else {
      var n = (+LS.get(K.closes) || 0) + 1;
      LS.set(K.closes, String(n));
      LS.set(K.snooze, String(Date.now() + (CFG.snoozeDays[Math.min(n, CFG.snoozeDays.length) - 1] || 30) * 864e5));
      track('dismiss', { method: how, close_count: n, time_in_popup_ms: Date.now() - shownAt });
    }
    if (last && last.focus) try { last.focus({ preventScroll: true }); } catch (e) { }
  }
  root.addEventListener('click', function (e) {
    var t = e.target, go = t.closest && t.closest('[data-rgp-go]');
    if (go) { track('click', { destination: go.getAttribute('data-rgp-go'), link_url: go.href, store: 'amazon', time_in_popup_ms: Date.now() - shownAt }); hide('link', true); return; }
    if (t === root) { hide('backdrop'); return; }
    if (t.closest && t.closest('.rgp-x')) { hide('close'); return; }
    if (t.closest && t.closest('.rgp-no')) hide('not_now');
  });
  D.addEventListener('keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { hide('escape'); return; }
    if (e.key === 'Tab') {
      var f = [].slice.call(root.querySelectorAll('button,a[href]')), first = f[0], end = f[f.length - 1];
      if (e.shiftKey && (D.activeElement === first || D.activeElement === root.querySelector('.rgp-c'))) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && D.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });
  W.addEventListener('pageshow', function (e) { if (e.persisted && !open) { lock(false); inert(false); } });
  function start() { setTimeout(show, CFG.delaySeconds * 1000); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
