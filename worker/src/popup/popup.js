/* Email pop-up v10, the visitor's side (served at /rtt/popup.<hash>.js; src/popup/index.js explains the whole thing).
   Built into popup-assets.js by scripts/build_popup.mjs. English pages only; other languages keep the v8 pop-up. */
(function () {
  var W = window, D = document, H = D.documentElement;
  try { if (W.top !== W || W.__rxp10) return; } catch (e) { return; }

  /* ============================== SETTINGS ============================== */
  var CFG = {
    hook: 'https://hooks.zapier.com/hooks/catch/29219243/49kh13v/',   // same hook as v8 and the event forms
    privacyPath: '/privacy',
    ga4: 'G-XZGK9M350Q',
    adsSendTo: '',              // Google Ads conversion, e.g. 'AW-18500435134/AbCdEfGh123'. Blank = off (as in v8)
    leadValue: 1, currency: 'USD',
    formEnds: '2026-12-22T23:59:00',   // the last weekly email goes out before Christmas: stop asking after this
    showEnds: '2026-12-26T00:00:00',   // the bar (book, trains, Christmas Live) stays until Christmas is over
    peekSeconds: 6,             // the bar slides in after this long on the page...
    peekScroll: 0.25,           // ...or once a quarter of the page is read, whichever comes first
    snoozeDays: [3, 10],        // after the 1st and 2nd "not now"; after the 3rd the bar stops for good
    img: '/rtt/popup/img/',
    copy: 'v10_family'
  };
  var LINKS = [
    { id: 'book', t: 'Get the book', s: 'Rally Takes the Train on Amazon', href: 'https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL', ext: 1 },
    { id: 'trains', t: 'Find a Christmas train', s: 'Holiday train rides near you', href: '/christmas-train-rides' },
    { id: 'events', t: 'Find a Christmas event', s: 'Lights, Santa, shows and more', href: '/christmas-events-for-kids' },
    { id: 'live', t: 'Watch Christmas live', s: 'Happening now around the world', href: '/christmas-live-around-the-world' }
  ];
  /* ===================================================================== */

  var NOW = Date.now();
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(cart|checkout|commerce|account|config|s|shop|ad-free)(\/|$)/.test(path)) return;
  if (NOW > Date.parse(CFG.showEnds)) return;
  // the page's own language, the way v8 reads it: ?lang=, the content's lang (city pages mark it on a div), <html lang>
  function pageLang() {
    var q = (location.search.match(/[?&]lang=([a-z-]+)/i) || [])[1]; if (q) return q;
    var c = D.querySelector('#page div[lang], main div[lang], article div[lang], section[lang], [data-ke-lang]');
    return (c && (c.getAttribute('lang') || c.getAttribute('data-ke-lang'))) || H.getAttribute('lang') || 'en';
  }
  if (!/^en\b/i.test(pageLang())) return;                  // every other language keeps the v8 pop-up
  W.__rxp10 = 1;                                            // from here on the v8 script stands down (popupGuard)
  if (H.classList.contains('rtt-kids-mode')) return;       // the museum kids view: no sign-up asks

  /* ---------- storage: the same keys as v8, so a sign-up or a "no thanks" carries over ---------- */
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var SS = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var K = { done: 'rxp-subscribed', snooze: 'rxp-snooze', closes: 'rxp10-closes', views: 'rxp-views' };
  function qp(k) { try { return new URLSearchParams(location.search).get(k) || ''; } catch (e) { return ''; } }
  function ck(k) { var m = D.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function uid() { return 'rxp-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }
  function phone() { return W.matchMedia('(max-width:719px)').matches; }
  function fold(x) { return String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function num(n) { return Number(n).toLocaleString('en-US'); }

  if (/email|newsletter/i.test(qp('utm_medium'))) LS.set(K.done, '1');      // came from our emails: already signed up
  function siteSubscribed() {
    if (LS.get(K.done) === '1' || H.classList.contains('ke-subd')) return true;
    return ['ke-unlocked-v1', 'ke-sub-v1', 'ke-sent-v1', 'rta-sub-v1', 'rha-sub-v1'].some(function (k) { return !!LS.get(k); }) || /(?:^|; )ke-unlocked-v1=/.test(D.cookie);
  }
  function unlockSite() {   // one email unlocks the whole site: the keys the event forms and the Christmas Eve tracker write
    LS.set('ke-unlocked-v1', 'email'); LS.set('ke-sub-v1', '1'); LS.set(K.done, '1');
    try { D.cookie = 'ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax'; D.cookie = 'ke-sub-v1=1;path=/;max-age=31536000;SameSite=Lax'; } catch (e) {}
    H.classList.add('ke-subd');
  }
  var noTrack = LS.get('rtt_notrack') === '1';
  var subscribed = siteSubscribed();
  var formOpen = NOW <= Date.parse(CFG.formEnds);
  function snoozed() { return NOW < (+LS.get(K.snooze) || 0) || (+LS.get(K.closes) || 0) >= 3; }
  // signed up already, or said no: nothing, unless they open it themselves (a #christmas-alerts link)
  var quiet = subscribed || snoozed() || SS.get('rxp10') === 'gone';

  /* ---------- the city ---------- */
  // 1) the page's own city (a Denver guide asks about Denver), 2) a city they typed before, 3) Cloudflare's guess
  function pageCity() {
    var m = path.match(/^\/christmas-events\/([a-z0-9-]+)$/) || path.match(/^\/[a-z0-9-]+-events\/([a-z0-9-]+)(?:\/|$)/);
    if (!m) return null;
    var slug = m[1], me = null;
    try { me = W.__keGeo && W.__keGeo.P && W.__keGeo.P[slug]; } catch (e) {}
    if (me) return me[2] === 'c' ? { city: me[0], st: me[3] || '' } : null;
    var r = slug.match(/^(?:christmas-)?([a-z-]+?)-([a-z]{2})$/);
    if (!r || /^(?:north|south|new|west|rhode)$/.test(r[1])) return null;
    return { city: r[1].split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '), st: r[2].toUpperCase() };
  }
  var PG = pageCity(), saved = LS.get('ke-city'); if (saved && /^[\[{]/.test(saved)) saved = '';
  var C = { city: '', st: '', src: 'none' }, GEO = null;
  if (PG) C = { city: PG.city, st: PG.st, src: 'page' }; else if (saved) C = { city: saved, st: '', src: 'saved' };
  function useGeo(j) {
    GEO = j && j.ok ? j : null;
    if (GEO && GEO.where && C.src === 'none') C = { city: GEO.where, st: GEO.cc === 'US' || GEO.cc === 'CA' || GEO.cc === 'AU' ? GEO.st || '' : '', src: 'ip' };
  }
  // the "near you" block only when it is about the city on screen
  function local() { return !!(GEO && GEO.where && (C.src === 'ip' || C.src === 'gps' || fold(GEO.where) === fold(C.city))); }
  function canLocate() { return !!(navigator.geolocation && W.isSecureContext !== false); }
  function cityLabel() { return C.city ? C.city + (C.st && C.st.length <= 3 ? ', ' + C.st : '') : ''; }

  /* ---------- analytics: GA4 + GTM (+ Ads, Meta, TikTok on a lead), as v8 ---------- */
  var S = { t0: NOW, openedAt: 0, trigger: '', engaged: false, maxScroll: 0 };
  var pageNum = 1; try { pageNum = (+SS.get('rxp-pages') || 0) + 1; SS.set('rxp-pages', String(pageNum)); } catch (e) {}
  function base() {
    return { popup_name: 'christmas_weekly_alerts', popup_copy: CFG.copy, popup_variant: 'peek', popup_device: phone() ? 'mobile' : 'desktop', popup_lang: 'en',
      session_page: pageNum, popup_trigger: S.trigger, page_type: PG ? 'city' : /^\/christmas-events/.test(path) ? 'christmas_events' : 'other',
      page_city: PG ? PG.city : '(none)', city_source: C.src,
      // the property's existing custom dimensions (GA4 557888753): Popup engagement type, Lead source
      engagement_type: S.trigger || '(none)', lead_source: 'site-wide christmas pop-up', has_local: local() && !!(GEO.ev && GEO.ev.n), scroll_pct: S.maxScroll,
      time_on_page_s: Math.round((Date.now() - S.t0) / 1000), popup_view_number: +LS.get(K.views) || 0 };
  }
  function track(name, extra, ga) {
    if (noTrack) return;
    var p = base(), k; for (k in extra || {}) p[k] = extra[k];
    try { W.dataLayer = W.dataLayer || []; var dl = { event: 'rxp_' + name }; for (k in p) dl[k] = p[k]; W.dataLayer.push(dl); } catch (e) {}
    try { if (W.gtag) { var g = {}; for (k in p) g[k] = p[k]; g.send_to = CFG.ga4; W.gtag('event', ga || 'popup_' + name, g); } } catch (e) {}
  }

  /* ---------- styles (mobile first) ---------- */
  var CSS = ''
    + '#rxp-peek,#rxp{--paper:#fffaf1;--ink:#24301f;--soft:#5f574e;--line:#e6dccd;--red:#c8102e;--red2:#a50d26;--green:#1f3b2d;--gold:#c9a35a;--sand:#f5ecdc;font-family:inherit;-webkit-font-smoothing:antialiased}'
    + '#rxp-peek *,#rxp *{box-sizing:border-box}'
    // the bar
    + '#rxp-peek{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147482000;display:flex;align-items:center;gap:4px;padding:6px 4px 6px 6px;min-height:64px;background:var(--paper);color:var(--ink);border-radius:20px;box-shadow:0 12px 32px -8px rgba(18,26,20,.45),0 0 0 1px rgba(201,163,90,.45);transform:translateY(140%);opacity:0;transition:transform .5s cubic-bezier(.2,1.1,.3,1),opacity .3s,bottom .3s}'
    + '#rxp-peek.in{transform:none;opacity:1}'
    + '#rxp-peek[hidden]{display:none}'
    + '.rxp-pk{flex:1 1 auto;min-width:0;height:auto;display:flex;align-items:center;gap:11px;padding:2px 4px 2px 0;margin:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:16px}'
    + '.rxp-pk:focus-visible,.rxp-pkx:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    + '.rxp-av{position:relative;flex:none;width:50px;height:50px;border-radius:50%;overflow:hidden;background:#e9e2d6;box-shadow:0 0 0 2px #fff,0 0 0 3px var(--gold)}'
    + '.rxp-av img{display:block;width:100%;height:100%;object-fit:cover}'
    + '.rxp-pt{min-width:0;flex:1 1 auto}'
    + '.rxp-pt b{display:block;font-size:15px;line-height:1.25;font-weight:800;color:var(--green);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.rxp-pt span{display:block;margin-top:2px;font-size:13.5px;line-height:1.3;color:var(--soft);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.rxp-pt span em{font-style:normal;font-weight:800;color:var(--red)}'
    + '.rxp-up{flex:none;width:34px;height:34px;border-radius:50%;background:var(--red);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px -6px rgba(200,16,46,.8)}'
    + '.rxp-up svg{width:16px;height:16px}'
    + '.rxp-pkx{flex:none;width:44px!important;height:44px!important;margin:0;padding:0;border:0;border-radius:50%;background:none;color:#6b6157;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.rxp-pkx svg{width:15px;height:15px}'
    + '.rxp-pkx:hover{background:#f1e8d8;color:var(--ink)}'
    // the card: a bottom sheet on phones
    + '#rxp{position:fixed;inset:0;z-index:2147483000;display:none;align-items:flex-end;justify-content:center;background:rgba(18,26,20,0);transition:background .3s}'
    + '#rxp.on{display:flex}#rxp.in{background:rgba(18,26,20,.5)}'
    + '.rxp-sh{position:relative;width:100%;max-height:calc(100% - 28px);display:flex;flex-direction:column;background:var(--paper);color:var(--ink);border-radius:22px 22px 0 0;box-shadow:0 -10px 40px -10px rgba(0,0,0,.45);transform:translateY(100%);transition:transform .42s cubic-bezier(.2,.9,.25,1);overflow:hidden}'
    + '#rxp.in .rxp-sh{transform:none}'
    + '.rxp-sh:focus{outline:none}'
    + '.rxp-sc{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:env(safe-area-inset-bottom,0px)}'
    + '.rxp-hero{position:relative;margin:0;height:200px;background:#e9e2d6;touch-action:pan-x}'
    + '.rxp-hero img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 40%}'
    + '.rxp-hero::after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,rgba(16,24,18,.78))}'
    + '.rxp-grab{position:absolute;top:8px;left:50%;z-index:2;width:44px;height:5px;margin-left:-22px;border-radius:9px;background:rgba(255,255,255,.85)}'
    + '.rxp-ht{position:absolute;left:20px;right:20px;bottom:14px;z-index:1;color:#fff}'
    + '.rxp-h{margin:0;color:#fff;font-family:Fraunces,Georgia,"Times New Roman",serif;font-size:27px;line-height:1.1;font-weight:600;letter-spacing:-.01em;text-wrap:balance;text-shadow:0 2px 12px rgba(0,0,0,.35)}'
    + '.rxp-hs{margin:4px 0 0;color:#fff;font-size:14.5px;line-height:1.35;opacity:.95}'
    + '.rxp-min{position:absolute;top:10px;right:10px;z-index:2;width:44px!important;height:44px!important;padding:0;border:0;border-radius:50%;background:rgba(255,250,241,.94);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.2)}'
    + '.rxp-min svg{width:18px;height:18px}.rxp-min:focus-visible{outline:3px solid #fff;outline-offset:2px}'
    + '.rxp-in{padding:16px 18px 6px}'
    + '.rxp-p{margin:0;font-size:15px;line-height:1.5;color:var(--soft)}.rxp-in .rxp-p+.rxp-p{margin-top:8px}'
    + '.rxp-more{display:inline;margin:0;padding:6px 0;border:0;background:none;white-space:nowrap;color:var(--green);font:inherit;font-size:14.5px;font-weight:800;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
    + '.rxp-more:focus-visible{outline:2px solid var(--green);outline-offset:2px;border-radius:3px}'
    + '.rxp-sec{margin:14px 18px 0}'
    + '.rxp-k{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--red)}'
    + '.rxp-k i{font-style:normal;margin-left:auto;padding:3px 8px;border-radius:99px;background:var(--sand);color:var(--green);letter-spacing:0;text-transform:none;font-size:12px}'
    + '.rxp-near{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:16px;background:#fff;overflow:hidden}'
    + '.rxp-near li+li{border-top:1px solid var(--line)}'
    + '.rxp-near a{display:flex;align-items:center;gap:11px;min-height:56px;padding:10px 12px;color:var(--ink);text-decoration:none}'
    + '.rxp-near a:hover{background:#fffaf1}.rxp-near a:focus-visible{outline:3px solid var(--green);outline-offset:-3px}'
    + '.rxp-nt{flex:1 1 auto;min-width:0}.rxp-nt b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14.5px;line-height:1.3;color:var(--green)}'
    + '.rxp-nt small{display:block;margin-top:1px;font-size:12.5px;line-height:1.35;color:var(--soft)}'
    + '.rxp-tag{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:6px;background:#e7f1ea;color:#1f5a35;font-weight:800;font-size:11px;vertical-align:1px}'
    + '.rxp-tag--bk{background:#fdeaea;color:var(--red2)}'
    + '.rxp-f{margin:16px 18px 0;padding:16px 14px 12px;border-radius:18px;background:var(--sand);border:1px solid var(--line)}'
    + '.rxp-fh{margin:0 0 3px;font-size:17px;line-height:1.25;font-weight:800;color:var(--green)}'
    + '.rxp-fs{margin:0 0 12px;font-size:13.5px;line-height:1.45;color:var(--soft)}'
    + '.rxp-l{display:block;margin:0 0 5px 2px;font-size:12.5px;font-weight:700;color:var(--ink)}'
    + '.rxp-i{display:block;width:100%!important;height:52px!important;margin:0 0 10px;padding:0 15px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1.5px solid #8e8273;border-radius:13px;-webkit-appearance:none;appearance:none}'
    + '.rxp-i::placeholder{color:#7a6f64;opacity:1}'
    + '.rxp-i:focus{outline:none;border-color:var(--green);box-shadow:0 0 0 4px rgba(31,59,45,.14)}'
    + '.rxp-i[aria-invalid="true"]{border-color:var(--red);box-shadow:0 0 0 4px rgba(200,16,46,.1)}'
    + '.rxp-city{display:flex;align-items:center;gap:6px;margin:-2px 0 10px 2px;font-size:13.5px;color:var(--ink)}'
    + '.rxp-city button{margin:0 0 0 2px;padding:8px 4px;border:0;background:none;color:var(--green);font:inherit;font-weight:800;text-decoration:underline;text-underline-offset:2px;cursor:pointer}'
    + '.rxp-b{display:flex;align-items:center;justify-content:center;width:100%!important;min-height:54px;margin:2px 0 0;padding:12px 16px;border:0;border-radius:13px;background:var(--red);color:#fff;font:inherit;font-size:16.5px;font-weight:800;cursor:pointer;box-shadow:0 10px 22px -10px rgba(200,16,46,.75)}'
    + '.rxp-b:hover{background:var(--red2)}.rxp-b:focus-visible{outline:3px solid var(--green);outline-offset:3px}.rxp-b[disabled]{opacity:.85;cursor:default}'
    + '.rxp-loc{display:flex;align-items:center;justify-content:center;width:100%!important;min-height:46px;margin:0 0 10px;padding:10px 14px;border:1.5px solid var(--green);border-radius:13px;background:#fff;color:var(--green);font:inherit;font-size:15px;font-weight:800;cursor:pointer}'
    + '.rxp-loc:hover{background:#eef4ef}.rxp-loc:focus-visible,.rxp-loc-l:focus-visible,.rxp-go:focus-visible{outline:3px solid var(--green);outline-offset:2px}.rxp-loc[disabled]{opacity:.7;cursor:default}'
    + '.rxp-ask .rxp-p{margin:0 0 10px;font-size:14.5px}.rxp-ask .rxp-loc{margin:0}'
    + '.rxp-go{display:flex;align-items:center;justify-content:center;min-height:48px;margin:10px 0 0;padding:10px 14px;border-radius:13px;background:var(--green);color:#fff;font-size:15px;font-weight:800;text-align:center;text-decoration:none}'
    + '.rxp-go:hover{background:#163024;color:#fff}'
    + '.rxp-not{margin:8px 0 0;font-size:13.5px;color:var(--soft);text-align:center}'
    + '.rxp-loc-l{margin:0;padding:6px 2px;border:0;background:none;color:var(--green);font:inherit;font-weight:800;text-decoration:underline;text-underline-offset:2px;cursor:pointer}'
    + '.rxp-e{margin:8px 0 0;font-size:13px;color:var(--red);text-align:center}.rxp-e:empty{display:none}'
    + '.rxp-fine{margin:8px 0 0;font-size:12px;line-height:1.5;color:#6b6157;text-align:center}'
    + '.rxp-fine a{color:inherit;text-decoration:underline;text-underline-offset:2px}'
    + '.rxp-hp{position:absolute!important;left:-10000px!important;width:1px!important;height:1px!important;opacity:0!important}'
    + '.rxp-ok{margin:16px 18px 0;padding:18px 14px;border-radius:18px;background:#eef6f0;border:1px solid #cfe3d5;text-align:center}'
    + '.rxp-ok[hidden],.rxp-f[hidden]{display:none}'
    + '.rxp-ok h3{margin:0 0 4px;font-family:Fraunces,Georgia,serif;font-size:23px;line-height:1.15;font-weight:600;color:var(--green)}.rxp-ok h3:focus{outline:none}'
    + '.rxp-ok p{margin:0;font-size:14px;line-height:1.45;color:var(--soft)}'
    + '.rxp-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '.rxp-tile{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;height:100%;min-height:68px;padding:11px 10px;border-radius:14px;background:#fff;border:1.5px solid var(--green);color:var(--ink);text-align:center;text-decoration:none}'
    + '.rxp-tile:hover{background:var(--green)}.rxp-tile:hover b,.rxp-tile:hover small{color:#fff}.rxp-tile:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    + '.rxp-tile b{font-size:14.5px;line-height:1.25;font-weight:800;color:var(--green)}.rxp-tile small{font-size:12px;line-height:1.35;color:var(--soft)}'
    + '.rxp-share .rxp-p{margin:0 0 10px;font-size:14.5px}.rxp-sharebtn{width:100%!important;margin:0 0 8px;border:0;cursor:pointer;font-family:inherit}'
    + '.rxp-nets{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'
    + '.rxp-net{display:flex;align-items:center;justify-content:center;width:100%!important;min-height:44px;padding:8px 6px;border:1.5px solid var(--green);border-radius:12px;background:#fff;color:var(--green);font:inherit;font-size:14px;font-weight:800;text-align:center;text-decoration:none;cursor:pointer}'
    + '.rxp-net:hover{background:var(--green);color:#fff}.rxp-net:focus-visible{outline:3px solid var(--green);outline-offset:2px}'
    + '.rxp-copied{margin:6px 0 0;font-size:13px;color:var(--green);text-align:center}.rxp-copied:empty{display:none}'
    + '.rxp-end{height:18px}'
    + '.rxp-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}'
    // computers: the bar is a card in the bottom right corner and the card opens from it
    + '@media (min-width:720px){'
    + '#rxp-peek{left:auto;right:20px;bottom:20px;width:400px}'
    + '#rxp{align-items:flex-end;justify-content:flex-end;padding:20px}#rxp.in{background:rgba(18,26,20,.28)}'
    + '.rxp-sh{width:440px;max-height:calc(100vh - 40px);border-radius:22px;transform:translateY(24px) scale(.97);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.25,1),opacity .25s}'
    + '#rxp.in .rxp-sh{opacity:1}.rxp-grab{display:none}.rxp-hero{height:210px}}'
    + '@media (max-height:640px) and (max-width:719px){.rxp-hero{height:150px}.rxp-h{font-size:24px}}'
    + '@media (prefers-reduced-motion:reduce){#rxp-peek,#rxp,.rxp-sh{transition:none}}';

  // every .rxp- rule gets #rxp (or #rxp-peek) in front: stronger than the site's own heading, paragraph and link styles
  var PEEK_CLS = /^\.rxp-(pk|pkx|av|pt|up)\b/;
  function scope(css) {
    return RESET + css.replace(/(^|[{}])([^{}@]+)\{/g, function (m, pre, sel) {
      return pre + sel.split(',').map(function (x) { x = x.trim(); return x.indexOf('.rxp-') === 0 ? (PEEK_CLS.test(x) ? '#rxp-peek ' : '#rxp ') + x : x; }).join(',') + '{';
    });
  }
  var RESET = '#rxp h2,#rxp h3,#rxp p,#rxp ul,#rxp li,#rxp figure,#rxp-peek b,#rxp-peek span{margin:0;padding:0;max-width:none;text-transform:none;letter-spacing:normal;text-indent:0;background:none;border:0;box-shadow:none}'
    + '#rxp a,#rxp-peek a{text-decoration:none;border:0;box-shadow:none}#rxp ul{list-style:none}#rxp li::before,#rxp li::marker{content:none}'
    + '#rxp button,#rxp input,#rxp-peek button{font-family:inherit;text-transform:none;letter-spacing:normal;min-width:0;width:auto;height:auto}';
  var ico = {
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  /* ---------- words that use what we know about where they are ---------- */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function when(d, day) {
    if (!d) return '';
    var t = new Date(d + 'T12:00:00Z'); if (isNaN(t)) return '';
    var tom = day ? new Date(new Date(day + 'T12:00:00Z').getTime() + 864e5).toISOString().slice(0, 10) : '';
    return d === day ? 'Today' : d === tom ? 'Tomorrow' : WD[t.getUTCDay()] + ', ' + MON[t.getUTCMonth()] + ' ' + t.getUTCDate();
  }
  function peekLine() {
    var E = local() && GEO.ev, where = cityLabel();
    if (!formOpen) return 'Merry Christmas from our family to yours';
    if (E && E.wk >= 3) return '<em>' + num(E.wk) + ' Christmas events</em> near ' + esc(GEO.where) + ' this weekend';
    if (E && E.n >= 3) return '<em>' + num(E.n) + ' Christmas events</em> coming up near ' + esc(GEO.where);
    if (where) return 'Our picks for Christmas in ' + esc(C.city) + ', every week';
    return 'Our picks for the best Christmas near you';
  }

  /* ---------- build ---------- */
  var img = function (n) { return CFG.img + n; };
  var peek = D.createElement('div');
  peek.id = 'rxp-peek'; peek.hidden = true;
  peek.setAttribute('role', 'region'); peek.setAttribute('aria-label', 'A hello from Matt and Kelsey');
  var root = D.createElement('div');
  root.id = 'rxp'; root.className = 'v10'; root.setAttribute('lang', 'en');

  function peekHtml() {
    return '<button type="button" class="rxp-pk" aria-expanded="false" aria-controls="rxp">'
      + '<span class="rxp-av"><img src="' + img('family-avatar-96.webp') + '" srcset="' + img('family-avatar-96.webp') + ' 1x, ' + img('family-avatar-192.webp') + ' 2x" width="50" height="50" alt="" decoding="async"></span>'
      + '<span class="rxp-pt"><b>Hi, we’re Matt and Kelsey</b><span>' + peekLine() + '</span></span>'
      + '<span class="rxp-up" aria-hidden="true">' + ico.up + '</span></button>'
      + '<button type="button" class="rxp-pkx" aria-label="Not now">' + ico.x + '</button>';
  }
  // no list for this visitor (outside the U.S., or the page is about another city): offer to look around them
  function askHtml() {
    if (!canLocate() || C.src === 'gps') return '';
    return '<section class="rxp-sec rxp-ask" aria-labelledby="rxp-ah"><h3 class="rxp-k" id="rxp-ah">Christmas events near you</h3>'
      + '<p class="rxp-p">Share your location and we\u2019ll show you what\u2019s on near you this week, and fill in your city.</p>'
      + '<button type="button" class="rxp-loc" data-rxp-loc>Share my location</button></section>';
  }
  function nearHtml() {
    if (!local()) return askHtml();
    var E = GEO.ev, T = GEO.tr, L = GEO.live, rows = [];
    (E && E.top || []).forEach(function (e) {
      var bits = [when(e.nx, E.day), e.mi >= 2 ? e.mi + ' mi' : e.city].filter(Boolean).join(' · ');
      rows.push('<li><a href="' + esc(e.u) + '" data-rxp-go="near_event"><span class="rxp-nt"><b>' + esc(e.nm) + '</b><small>' + esc(bits) + (e.free ? ' <span class="rxp-tag">Free</span>' : '') + '</small></span></a></li>');
    });
    if (T && T.u) rows.push('<li><a href="' + esc(T.u) + '" data-rxp-go="near_train"><span class="rxp-nt"><b>' + esc(T.nm) + '</b><small>' + esc(['Christmas train', T.mi != null ? T.mi + ' mi' : T.town].filter(Boolean).join(' · ')) + (T.bk ? ' <span class="rxp-tag rxp-tag--bk">Book instantly</span>' : '') + '</small></span></a></li>');
    if (L && L.hub) rows.push('<li><a href="/christmas-live-around-the-world?city=' + esc(L.hub) + '" data-rxp-go="near_live"><span class="rxp-nt"><b>Christmas live in ' + esc(L.city) + '</b><small>' + (L.n > 1 ? num(L.n) + ' videos filmed near you' : 'Videos filmed near you') + '</small></span></a></li>');
    if (!rows.length) return askHtml();
    var cnt = E && E.wk >= 3 ? num(E.wk) + ' this weekend' : E && E.n ? num(E.n) + ' coming up' : '';
    return '<section class="rxp-sec" aria-labelledby="rxp-nh"><h3 class="rxp-k" id="rxp-nh">' + (formOpen && !subscribed ? 'This week near ' : 'Near ') + esc(GEO.where) + (cnt ? '<i>' + cnt + '</i>' : '') + '</h3><ul class="rxp-near">' + rows.join('') + '</ul>'
      + (GEO.go ? '<a class="rxp-go" href="' + esc(GEO.go) + '" data-rxp-go="near_all">See all Christmas events near ' + esc(GEO.where) + '</a>' : '')
      + (C.src !== 'gps' && canLocate() ? '<p class="rxp-not">Not quite where you are? <button type="button" class="rxp-loc-l" data-rxp-loc>Share my location</button></p>' : '')
      + '</section>';
  }
  function tileSub(x) {
    var E = local() && GEO.ev;
    if (x.id === 'events' && E && E.wk >= 3) return num(E.wk) + ' this weekend near you';
    if (x.id === 'trains' && local() && GEO.tr && GEO.tr.n) return GEO.tr.n === 1 ? 'One running near you' : GEO.tr.n + ' running near you';
    if (x.id === 'live' && local() && GEO.live) return 'Videos from ' + GEO.live.city + ' and the world';
    return x.s;
  }
  function tilesHtml() {
    return '<section class="rxp-sec" aria-labelledby="rxp-th"><h3 class="rxp-k" id="rxp-th">Explore Rally Takes the Train</h3><ul class="rxp-tiles">' + LINKS.map(function (x) {
      var href = x.id === 'events' && local() && GEO.go ? GEO.go : x.href;
      return '<li><a class="rxp-tile" href="' + esc(href) + '" data-rxp-go="' + x.id + '"' + (x.ext ? ' target="_blank" rel="noopener"' : '') + '><b>' + esc(x.t) + '</b><small>' + esc(tileSub(x)) + (x.ext ? '<span class="rxp-sr"> (opens in a new tab)</span>' : '') + '</small></a></li>';
    }).join('') + '</ul></section>';
  }
  // Dec 9 2026 (Matt: "add share to this pop up so that people can share rally takes the train on any social network").
  // Phones and most browsers: "Share" opens the device's own share sheet (every app they have). Plus plain text buttons
  // (no icons) for the big networks, email and copying the link. Each link carries utm tags so shares show in GA4.
  var SHARE = { url: 'https://www.rallytakesthetrain.com/', title: 'Rally Takes the Train',
    text: 'Rally Takes the Train: a corgi picture book Kelsey wrote in memory of her mom, and the best Christmas events near you.',
    img: 'https://www.rallytakesthetrain.com/rtt/popup/img/family-hero-960.jpg' };
  function shareUrl(net) { return SHARE.url + '?utm_source=' + net + '&utm_medium=social&utm_campaign=popup_share'; }
  var NETS = [
    ['facebook', 'Facebook', function (u) { return 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u); }],
    ['x', 'X', function (u) { return 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(SHARE.text) + '&url=' + encodeURIComponent(u); }],
    ['pinterest', 'Pinterest', function (u) { return 'https://www.pinterest.com/pin/create/button/?url=' + encodeURIComponent(u) + '&media=' + encodeURIComponent(SHARE.img) + '&description=' + encodeURIComponent(SHARE.text); }],
    ['whatsapp', 'WhatsApp', function (u) { return 'https://wa.me/?text=' + encodeURIComponent(SHARE.text + ' ' + u); }],
    ['email', 'Email', function (u) { return 'mailto:?subject=' + encodeURIComponent(SHARE.title) + '&body=' + encodeURIComponent(SHARE.text + '\n\n' + u); }]
  ];
  function shareHtml() {
    return '<section class="rxp-sec rxp-share" aria-labelledby="rxp-sh2"><h3 class="rxp-k" id="rxp-sh2">Share Rally Takes the Train</h3>'
      + '<p class="rxp-p">Know a family who would love this? Pass it on.</p>'
      + (navigator.share ? '<button type="button" class="rxp-go rxp-sharebtn" data-rxp-share="native">Share</button>' : '')
      + '<ul class="rxp-nets">' + NETS.map(function (n) {
        return '<li><a class="rxp-net" href="' + esc(n[2](shareUrl(n[0]))) + '" data-rxp-share="' + n[0] + '"' + (n[0] === 'email' ? '' : ' target="_blank" rel="noopener"') + '>' + n[1] + (n[0] === 'email' ? '' : '<span class="rxp-sr"> (opens in a new tab)</span>') + '</a></li>';
      }).join('') + '<li><button type="button" class="rxp-net" data-rxp-share="copy">Copy link</button></li></ul>'
      + '<p class="rxp-copied" role="status" aria-live="polite"></p></section>';
  }
  function share(b, e) {
    var how = b.getAttribute('data-rxp-share'), done = function (ok) { track('share', { method: how, content_type: 'website', item_id: 'rallytakesthetrain', result: ok ? 'shared' : 'cancelled' }, ok ? 'share' : 'popup_share_cancel'); };
    if (how === 'native') {
      e.preventDefault();
      navigator.share({ title: SHARE.title, text: SHARE.text, url: shareUrl('native_share') }).then(function () { done(true); }, function () { done(false); });
      return;
    }
    if (how === 'copy') {
      e.preventDefault();
      var u = shareUrl('copy_link'), say = root.querySelector('.rxp-copied');
      var ok = function () { b.textContent = 'Link copied'; if (say) say.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; if (say) say.textContent = ''; }, 2500); done(true); };
      try { navigator.clipboard.writeText(u).then(ok, function () { W.prompt('Copy this link', u); done(true); }); } catch (x) { W.prompt('Copy this link', u); done(true); }
      return;
    }
    done(true);   // the network's own page opens in a new tab
  }
  function formHtml() {
    if (!formOpen) return '';
    var lab = cityLabel();
    return '<form class="rxp-f" novalidate' + (subscribed ? ' hidden' : '') + '>'
      + '<h3 class="rxp-fh">Get our picks every week</h3>'
      + '<p class="rxp-fs">' + (lab ? 'The best Christmas events in and around ' + esc(C.city) : 'The best Christmas events near you') + ', in one email a week until Christmas.</p>'
      + '<label class="rxp-l" for="rxp-em">Email</label>'
      + '<input class="rxp-i" id="rxp-em" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" enterkeyhint="send" placeholder="name@example.com" aria-describedby="rxp-err" required>'
      + '<div class="rxp-cw"' + (lab ? ' hidden' : '') + '><label class="rxp-l" for="rxp-ct">Your city</label><input class="rxp-i" id="rxp-ct" name="city" type="text" autocomplete="address-level2" placeholder="e.g. Denver" value="' + esc(C.city) + '" enterkeyhint="send" aria-describedby="rxp-err" required></div>'
      + (lab ? '<p class="rxp-city"><span>Events near <b>' + esc(lab) + '</b>' + (C.src === 'gps' ? ' (your location)' : '') + '</span><button type="button" class="rxp-cc" aria-label="Change city, now ' + esc(lab) + '">Change</button></p>' : '')
      + (C.src !== 'gps' && canLocate() ? '<button type="button" class="rxp-loc rxp-loc--f" data-rxp-loc>' + (lab ? 'Not right? Share my location' : 'Share my location') + '</button>' : '')
      + '<input class="rxp-hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">'
      + '<button class="rxp-b" type="submit">Send me the weekly picks</button>'
      + '<p class="rxp-e" id="rxp-err" role="alert"></p>'
      + '<p class="rxp-fine">Free. One email a week, and it stops after Christmas. Unsubscribe anytime. <a href="' + CFG.privacyPath + '" target="_blank" rel="noopener">Privacy policy<span class="rxp-sr"> (opens in a new tab)</span></a></p>'
      + '</form>'
      + '<div class="rxp-ok" role="status"' + (subscribed ? '' : ' hidden') + '><h3 tabindex="-1">You’re on the list. Merry Christmas.</h3><p>' + (subscribed ? 'Thank you for being here. Where would you like to go?' : 'Your first email comes this week. Where would you like to go first?') + '</p></div>';
  }
  function sheetHtml() {
    return '<div class="rxp-sh" role="dialog" aria-modal="true" aria-labelledby="rxp-h" tabindex="-1"><div class="rxp-sc">'
      + '<figure class="rxp-hero"><span class="rxp-grab" aria-hidden="true"></span>'
      + '<picture><source type="image/webp" srcset="' + img('family-hero-480.webp') + ' 480w, ' + img('family-hero-960.webp') + ' 960w" sizes="(min-width:720px) 440px, 100vw"><img src="' + img('family-hero-960.jpg') + '" width="960" height="480" alt="Matt and Kelsey with Holden and Clara on the beach beside a Christmas tree" decoding="async"></picture>'
      + '<figcaption class="rxp-ht"><h2 class="rxp-h" id="rxp-h">Hi, we’re Matt and Kelsey</h2><p class="rxp-hs">and these are our two kids, Holden and Clara</p></figcaption>'
      + '<button type="button" class="rxp-min" aria-label="Minimize">' + ico.down + '</button></figure>'
      // Dec 9 2026 (Matt: lead with the story, "make it better and more authentic")
      + '<div class="rxp-in"><p class="rxp-p">Rally Takes the Train began with a dream of Kelsey\u2019s mom: a picture book about our corgi, Rally, taking the train up the Southern California coast to meet his grandparents. She never got the chance to write it, so Kelsey wrote it for her, in her memory. Everything here grew from that book and carries her memory on.</p>'
      + '<p class="rxp-p">We\u2019re parents and Christmas lovers. This Christmas we hope to share Rally\u2019s book with families everywhere and help you find the best Christmas events near you. <a class="rxp-more" href="/our-story" data-rxp-go="our_story">Read our story</a></p></div>'
      + formHtml() + nearHtml() + tilesHtml() + shareHtml() + '<div class="rxp-end"></div></div></div>';
  }

  /* ---------- the bar ---------- */
  var mounted = false, peekShown = false, isOpen = false, lastFocus = null, liftT = null;
  function mount() {
    if (mounted) return; mounted = true;
    var st = D.createElement('style'); st.id = 'rxp10-css'; st.textContent = scope(CSS); D.head.appendChild(st);
    D.body.appendChild(peek); D.body.appendChild(root);
  }
  // keep the bar above anything pinned to the bottom of the screen (a Google anchor ad, the cookie line, the plan bar)
  function lift() {
    if (!peekShown || peek.hidden) return;
    try {
      var hh = W.innerHeight, x = W.innerWidth - 40, top = null;
      if (phone()) x = W.innerWidth / 2;
      peek.style.visibility = 'hidden';
      var els = D.elementsFromPoint ? D.elementsFromPoint(x, hh - 6) : [];
      peek.style.visibility = '';
      els.forEach(function (el) {
        for (var n = el; n && n !== D.body && n !== H; n = n.parentElement) {
          if (n === peek || n === root) return;
          var cs = getComputedStyle(n);
          if (cs.position === 'fixed' || cs.position === 'sticky') {
            var r = n.getBoundingClientRect();
            if (r.height > 0 && r.height < hh * .4 && r.top > hh * .5 && (top === null || r.top < top)) top = r.top;
            return;
          }
        }
      });
      peek.style.bottom = top === null ? '' : Math.round(hh - top + 10) + 'px';
    } catch (e) {}
  }
  // another dialog on screen (the events gate, the ad-free offer, a Squarespace lightbox or pop-up): wait for it, as v8 did
  function otherModal() {
    return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'), function (el) {
      if (root.contains(el)) return false;
      var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return r.width > 40 && r.height > 40 && cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.1;
    });
  }
  var retryT = null;
  function showPeek(trigger) {
    if (peekShown || isOpen || !D.body) return;
    if (otherModal()) { clearTimeout(retryT); retryT = setTimeout(function () { showPeek(trigger); }, 4000); return; }
    mount(); peekShown = true; S.trigger = trigger;
    peek.innerHTML = peekHtml(); peek.hidden = false;
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { peek.classList.add('in'); lift(); }); });
    clearInterval(liftT); liftT = setInterval(lift, 1500);
    if (SS.get('rxp10') !== 'min') track('peek_view', {});
    SS.set('rxp10', 'min');
  }
  function hidePeek() { peek.classList.remove('in'); clearInterval(liftT); setTimeout(function () { if (!peek.classList.contains('in')) peek.hidden = true; }, 400); }
  peek.addEventListener('click', function (e) {
    if (e.target.closest('.rxp-pkx')) { dismiss('peek_close'); return; }
    if (e.target.closest('.rxp-pk')) open('tap');
  });
  function dismiss(method) {
    hidePeek(); peekShown = false; SS.set('rxp10', 'gone');
    if (subscribed) return;
    var n = (+LS.get(K.closes) || 0) + 1; LS.set(K.closes, String(n));
    LS.set(K.snooze, String(Date.now() + (CFG.snoozeDays[Math.min(n, CFG.snoozeDays.length) - 1] || 30) * 864e5));
    track('dismiss', { method: method, close_count: n, opened: !!S.openedAt, engaged: S.engaged });
  }

  /* ---------- the card ---------- */
  var inerted = [];
  function setInert(on) {
    if (on) [].forEach.call(D.body.children, function (el) {
      if (el === root || el.inert || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      el.inert = true; el.setAttribute('aria-hidden', 'true'); inerted.push(el);
    });
    else { inerted.forEach(function (el) { el.inert = false; el.removeAttribute('aria-hidden'); }); inerted = []; }
  }
  var prevOverflow = null;
  function lockScroll(on) {
    var st = H.style;
    if (on) { if (prevOverflow === null) prevOverflow = st.overflow; st.overflow = 'hidden'; }
    else if (prevOverflow !== null) { st.overflow = prevOverflow; prevOverflow = null; }
  }
  function open(trigger) {
    if (isOpen) return;
    mount(); isOpen = true; S.trigger = trigger; S.openedAt = Date.now();
    LS.set(K.views, String((+LS.get(K.views) || 0) + 1));
    lastFocus = D.activeElement;
    root.innerHTML = sheetHtml(); wire();
    peek.classList.remove('in'); var pb = peek.querySelector('.rxp-pk'); if (pb) pb.setAttribute('aria-expanded', 'true');
    root.classList.add('on'); lockScroll(true); setInert(true);
    W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { root.classList.add('in'); }); });
    setTimeout(function () { try { root.querySelector('.rxp-sh').focus({ preventScroll: true }); } catch (e) {} }, 60);
    SS.set('rxp10', 'min');
    track('open', { local_rows: root.querySelectorAll('.rxp-near li').length });
    try { if (!noTrack && W.fbq) W.fbq('trackCustom', 'PopupView', { popup: 'christmas_weekly_alerts', lang: 'en', copy: CFG.copy }); } catch (e) {}
  }
  // closing the card puts it back in the bar (not a "no thanks"); the bar's own X is the "no thanks"
  function collapse(method) {
    if (!isOpen) return;
    isOpen = false; root.classList.remove('in');
    setTimeout(function () { if (!isOpen) { root.classList.remove('on'); root.innerHTML = ''; } }, 380);
    lockScroll(false); setInert(false);
    track('collapse', { method: method, engaged: S.engaged, time_in_popup_ms: Date.now() - S.openedAt });
    if (subscribed && formOpen) { hidePeek(); peekShown = false; SS.set('rxp10', 'gone'); }
    else { if (!peekShown) { showPeek('collapse'); } else { peek.classList.add('in'); lift(); } var pb = peek.querySelector('.rxp-pk'); if (pb) { pb.setAttribute('aria-expanded', 'false'); try { pb.focus({ preventScroll: true }); } catch (e) {} } }
    if (!peekShown && lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  var form, em, ct, hp, btn, err;
  function wire() {
    var sh = root.querySelector('.rxp-sh');
    root.querySelector('.rxp-min').addEventListener('click', function () { collapse('minimize'); });
    root.addEventListener('mousedown', function (e) { if (e.target === root) collapse('backdrop'); });
    [].forEach.call(root.querySelectorAll('[data-rxp-share]'), function (b) { b.addEventListener('click', function (e) { share(b, e); }); });
    // swipe the photo down to tuck the card away (phones)
    var hero = root.querySelector('.rxp-hero'), y0 = null;
    hero.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener('touchmove', function (e) { if (y0 === null) return; var dy = e.touches[0].clientY - y0; if (dy > 0) sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (y0 === null) return; var dy = (e.changedTouches[0] || {}).clientY - y0; y0 = null; sh.style.transform = ''; if (dy > 90) collapse('swipe'); });
    [].forEach.call(root.querySelectorAll('[data-rxp-go]'), function (a) {
      a.addEventListener('click', function () {
        var dest = a.getAttribute('data-rxp-go');
        track('link', { destination: dest, placement: 'popup_' + dest, link_url: a.href, after_signup: subscribed, time_in_popup_ms: Date.now() - S.openedAt }, 'popup_link_click');
        // they found something: no bar on the next pages of this visit
        if (!subscribed) SS.set('rxp10', 'gone');
        if (a.target === '_blank') collapse('link_' + dest);
      });
    });
    [].forEach.call(root.querySelectorAll('[data-rxp-loc]'), function (b) { b.addEventListener('click', function () { locate(b); }); });
    form = root.querySelector('form'); if (!form) return;
    em = form.querySelector('#rxp-em'); ct = form.querySelector('#rxp-ct'); hp = form.querySelector('.rxp-hp');
    btn = form.querySelector('.rxp-b'); err = form.querySelector('.rxp-e');
    var cc = form.querySelector('.rxp-cc');
    if (cc) cc.addEventListener('click', function () {
      var w = form.querySelector('.rxp-cw'); w.hidden = false; cc.parentNode.hidden = true;
      ct.focus(); ct.select(); C.src = C.src === 'none' ? 'typed' : C.src; track('city_change', {});
    });
    [em, ct].forEach(function (inp) {
      inp.addEventListener('input', function () {
        inp.removeAttribute('aria-invalid'); err.textContent = '';
        if (S.engaged) return; S.engaged = true;
        track('engage', { field: inp.name, time_in_popup_ms: Date.now() - S.openedAt });
      });
    });
    form.addEventListener('submit', submit);
  }
  // the "lose the ads" offer after a sign-up carries "Get the book on Amazon" (afBook in src/popup/index.js)
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#rtt-af-ask .gb'); if (!a) return;
    track('book_gift', { placement: 'adfree_offer', store: 'amazon', link_url: a.href }, 'adfree_offer_book_click');
  });
  /* ---------- share my location ---------- */
  // The browser asks the visitor; the point goes to the Worker, which answers with the closest city in the events
  // directory and what is on around it (rounded to about 1 km, kept nowhere). A "no" opens the city box instead.
  function cityBox(msg) {
    if (!form) return;
    var w = form.querySelector('.rxp-cw'), line = form.querySelector('.rxp-city');
    if (w) w.hidden = false; if (line) line.hidden = true;
    if (msg && err) err.textContent = msg;
    try { ct.focus(); ct.select(); } catch (e) {}
  }
  function redraw(focusSel) {
    var keep = em ? em.value : '';
    root.innerHTML = sheetHtml(); wire();
    if (em && keep) em.value = keep;
    var f = focusSel && root.querySelector(focusSel);
    if (f) { try { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  }
  function locate(btn) {
    var label = btn.textContent, t0 = Date.now();
    var back = function (msg) { btn.disabled = false; btn.textContent = label; cityBox(msg); };
    if (!canLocate()) { back('Type your city and we\u2019ll do the rest.'); return; }
    btn.disabled = true; btn.textContent = 'Finding you\u2026';
    track('locate_ask', {});
    navigator.geolocation.getCurrentPosition(function (pos) {
      var q = '?lat=' + pos.coords.latitude.toFixed(2) + '&lng=' + pos.coords.longitude.toFixed(2);
      fetch('/rtt/popup/near.json' + q, { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j || !j.ok || !j.where) { track('locate', { result: 'no_city' }); back('We could not place you. Type your city instead.'); return; }
        GEO = j; C = { city: j.where, st: /^(US|CA|AU)$/.test(j.cc || '') ? j.st || '' : '', src: 'gps' };
        LS.set('ke-city', C.city);
        track('locate', { result: 'ok', has_events: !!(j.ev && j.ev.n), ms: Date.now() - t0 });
        redraw(root.querySelector('.rxp-f') && !subscribed && formOpen ? '#rxp-em' : '.rxp-go');
        var go = root.querySelector('.rxp-go'); if (go) try { go.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
      }, function () { track('locate', { result: 'error' }); back('We could not place you. Type your city instead.'); });
    }, function (e) {
      track('locate', { result: e && e.code === 1 ? 'denied' : 'failed' });
      back(e && e.code === 1 ? 'No problem. Type your city instead.' : 'We could not find you. Type your city instead.');
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  }
  D.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') { collapse('escape'); return; }
    if (e.key === 'Tab') {
      var f = [].filter.call(root.querySelectorAll('button,input:not(.rxp-hp),a[href]'), function (n) { return n.offsetParent !== null && !n.disabled; });
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (D.activeElement === a || D.activeElement === root.querySelector('.rxp-sh'))) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  /* ---------- sign-up: the same lead as v8 (same hook, same columns), plus where the city came from ---------- */
  function fail(inp, msg, field) { inp.setAttribute('aria-invalid', 'true'); err.textContent = msg; inp.focus(); track('error', { field: field }); }
  function submit(e) {
    e.preventDefault();
    var email = em.value.trim().toLowerCase(), city = ct.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(em, 'Please enter a valid email.', 'email');
    if (city.length < 2) { var w = form.querySelector('.rxp-cw'); if (w) w.hidden = false; return fail(ct, 'Please add your city.', 'city'); }
    if (hp.value) return finish();
    if (fold(city) !== fold(C.city)) C.src = 'typed';
    btn.disabled = true; btn.textContent = 'One moment…';
    var leadId = uid(), cc = (GEO && GEO.cc) || '', st = C.src === 'typed' ? '' : C.st || '';
    var b = null;
    try { if (W.__keGeo && typeof W.__keGeo.payload === 'function') { b = W.__keGeo.payload({ email: email, city: city, lang: 'en', country: cc, state: st, source: 'site-wide christmas pop-up', list: 'christmas-weekly-event-alerts', event: '', friend: false }); if (!(b instanceof URLSearchParams)) b = new URLSearchParams(b); } } catch (x) { b = null; }
    if (!b) b = new URLSearchParams();
    var add = function (k, v) { if (v !== undefined && v !== null && v !== '') b.set(k, v); };
    var fill = function (k, v) { if (!b.get(k)) add(k, v); };
    add('email', email); add('city', city);
    fill('lang', 'en'); fill('locale', H.getAttribute('lang') || 'en-US'); fill('country', cc); fill('state', st);
    fill('page', location.pathname); fill('page_url', location.origin + location.pathname); fill('page_title', D.title);
    var slug = (path.match(/^\/christmas-events\/([a-z0-9-]+)$/) || [])[1] || '';
    if (slug) add('page_slug', slug);   // what the research agent uses to find the page to update (as v8)
    if (PG) { fill('page_city', PG.city); fill('page_region', PG.st); add('city_matches_page', fold(city) === fold(PG.city) ? 'yes' : 'no'); add('city_edited', fold(city) === fold(PG.city) ? 'no' : 'yes'); }
    if (PG && (!b.get('page_type') || b.get('page_type') === 'other')) add('page_type', 'city');
    add('popup_page_type', path === '/christmas-eve-tracker' ? 'christmas_eve_express' : PG ? 'christmas_events_city' : /^\/christmas-events/.test(path) ? 'christmas_events_hub' : 'other');
    add('city_prefilled', C.src === 'none' ? 'no' : C.src === 'typed' ? 'edited' : 'yes');
    add('list', 'christmas-weekly-event-alerts'); add('subscribe', 'christmas-weekly-alerts'); add('source', 'site-wide christmas pop-up');
    add('popup_trigger', S.trigger); add('popup_variant', 'peek'); add('popup_copy', CFG.copy); add('popup_locale', 'en');
    add('city_source', C.src); if (GEO && GEO.exact) add('location_shared', 'yes'); if (GEO) { add('geo_city', GEO.where); add('geo_region', GEO.st); add('geo_country', GEO.cc); }
    add('privacy_policy', location.origin + CFG.privacyPath); add('device', phone() ? 'mobile' : 'desktop');
    add('time_on_page_s', Math.round((Date.now() - S.t0) / 1000)); add('time_in_popup_s', Math.round((Date.now() - S.openedAt) / 1000));
    add('popup_view_number', LS.get(K.views));
    add('consent', 'The best Christmas events near you, in one email a week until Christmas. Free. One email a week, and it stops after Christmas. Unsubscribe anytime.');
    add('lead_id', leadId); add('submitted_at', new Date().toISOString()); add('referrer', D.referrer); add('user_agent', navigator.userAgent);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid'].forEach(function (k) { add(k, qp(k)); });
    add('ga_client_id', (ck('_ga').match(/\d+\.\d+$/) || [''])[0]); add('fbp', ck('_fbp')); add('fbc', ck('_fbc')); add('ttp', ck('_ttp'));
    LS.set('ke-city', city);
    var sent = false;
    function go() { if (sent) return; sent = true; finish(); }
    try { fetch(CFG.hook, { method: 'POST', mode: 'no-cors', body: b, keepalive: true }).then(go, go); } catch (x) { try { navigator.sendBeacon(CFG.hook, b); } catch (y) {} go(); }
    setTimeout(go, 1800);
    var conv = { lead_id: leadId, value: CFG.leadValue, currency: CFG.currency, time_in_popup_ms: Date.now() - S.openedAt, city_source: C.src };
    var firstLead = !LS.get('ke-lead-sent'); if (firstLead) LS.set('ke-lead-sent', String(Date.now()));
    conv.first_lead = firstLead;
    if (noTrack) return;
    try { if (W.gtag) W.gtag('set', 'user_data', { email: email, address: { city: city } }); } catch (x) {}
    track('lead', conv, firstLead ? 'generate_popup_lead' : 'popup_repeat_lead');
    if (!firstLead) return;
    try { if (W.gtag && CFG.adsSendTo) W.gtag('event', 'conversion', { send_to: CFG.adsSendTo, value: CFG.leadValue, currency: CFG.currency, transaction_id: leadId }); } catch (x) {}
    try { if (W.fbq) W.fbq('track', 'Lead', { content_name: 'Christmas weekly alerts', content_category: 'en', value: CFG.leadValue, currency: CFG.currency }, { eventID: leadId }); } catch (x) {}
    try { if (W.ttq) W.ttq.track('SubmitForm', { content_name: 'Christmas weekly alerts', value: CFG.leadValue, currency: CFG.currency }, { event_id: leadId }); } catch (x) {}
  }
  function finish() {
    unlockSite(); subscribed = true;
    var f = root.querySelector('.rxp-f'), ok = root.querySelector('.rxp-ok');
    if (f) f.hidden = true;
    if (ok) { ok.hidden = false; try { ok.querySelector('h3').focus({ preventScroll: true }); ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }
    track('stay', { next: 'link_tiles' });
  }

  /* ---------- when the bar comes in ---------- */
  var geoWait = null;
  function getGeo(cb) {
    if (GEO !== null || !W.fetch) { cb(); return; }
    if (geoWait) { geoWait.push(cb); return; }
    geoWait = [cb];
    var done = function (j) { if (GEO === null) useGeo(j); var w = geoWait; geoWait = []; w.forEach(function (f) { f(); }); };
    fetch('/rtt/popup/near.json', { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(done, function () { done(null); });
    setTimeout(function () { if (GEO === null) { GEO = false; done(null); } }, 2500);   // never wait long for it
  }
  function start() {
    // a link or button anywhere can open the card: href="#christmas-alerts" or data-rxp-open (as in v8)
    D.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#christmas-alerts"],[data-rxp-open]');
      if (!a || root.contains(a)) return; e.preventDefault(); getGeo(function () { open('link_click'); });
    });
    if (quiet || !D.body) return;
    var fired = false;
    var go = function (tr) { if (fired) return; fired = true; removeEventListener('scroll', onScroll); getGeo(function () { showPeek(tr); }); };
    // a visitor who saw the bar earlier in this visit gets it back at once, as they left it
    if (SS.get('rxp10') === 'min') { go('resume'); }
    else {
      setTimeout(function () { go('timer'); }, CFG.peekSeconds * 1000);
      setTimeout(function () { getGeo(function () {}); }, 1500);   // warm the local answer before the bar needs it
    }
    function onScroll() {
      var h = H.scrollHeight - W.innerHeight, p = h > 0 ? Math.round(W.scrollY / h * 100) : 100;
      if (p > S.maxScroll) S.maxScroll = p;
      if (p >= CFG.peekScroll * 100 && Date.now() - S.t0 > 2500) go('scroll');
    }
    addEventListener('scroll', onScroll, { passive: true });
    // computers: once a visit, heading for the address bar opens the card itself (the best-converting moment in v8)
    if (!phone()) D.addEventListener('mouseout', function onOut(e) {
      if (e.relatedTarget || e.clientY > 4 || Date.now() - S.t0 < 8000 || isOpen || SS.get('rxp10-xi') || !formOpen || subscribed) return;
      if (otherModal()) return; SS.set('rxp10-xi', '1'); D.removeEventListener('mouseout', onOut); getGeo(function () { open('exit_intent'); });
    });
    addEventListener('resize', lift);
  }
  // back/forward cache: never hand back a page whose scrolling is locked
  addEventListener('pageshow', function (e) { if (e.persisted && !isOpen) { lockScroll(false); setInert(false); } });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
