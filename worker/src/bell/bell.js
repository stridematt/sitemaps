/* Christmas Live notifications: the bell (Dec 8 2026, Matt: "the notification feature on the site is not working. it is
   just popping up and disappearing. can we add a bell with a tool tip that gets the same function for all users").
   This file is the script the browser runs. scripts/build_bell.mjs minifies it into bell-assets.js, the Worker serves it
   at /rtt/bell.<hash>.js, and the small loader in ../bell.js adds it to a page a moment after the page has loaded.
   What it does is written up in docs/browser-notifications.md. Keep it small: it loads on every page. */
(function () {
  var W = window, D = document, H = D.documentElement, LS, now = Date.now(), END = new Date(2026, 11, 25, 12).getTime();
  try {
    if (W.__rtlBell || W.top !== W) return;
    LS = localStorage;
    if (/^\/(config|cart|checkout|commerce|account)/.test(location.pathname) || now > END || H.classList.contains("rtt-kids-mode")) return;
  } catch (e) { return; }
  var get = function (k) { try { return LS.getItem(k); } catch (e) { return null; } },
    set = function (k, v) { try { LS.setItem(k, v); } catch (e) {} },
    // subscribed, a calendar reminder saved, or "No thanks": the bell is not shown
    done = function () { return get("rg-push") === "1" || get("rg-rem") === "1" || get("rtl-bell-off") === "1"; };
  // Dec 8 2026 (Matt: "if they navigate to the live from the bell ... the bell rings again after 5 seconds on the live page
  // and says Christmas trains sell out fast, there are x trains running this weekend ... and send them to
  // /christmas-train-rides"). A press on any of the card's links to Christmas Live leaves a mark for the tab
  // (sessionStorage rtl-bell-go). On the Christmas Live page that mark, used once, starts the follow-up below (trains).
  // Dec 9 2026 (Matt: "the next step is if they land on christmas trains. 10 seconds later have the bell ring again and
  // say Have plans this weekend? We have 30,000+ christmas events for you to pick from. Find christmas events near you").
  // A press on the trains card's button leaves the next mark (rtl-bell-ev); on the trains hub it starts the events card.
  // Then (Matt, Dec 9: "add another step after christmas events if they get to that page that says join us join our
  // christmas countdown, subscribe on youtube, and open your advent calendar door for today", to /christmas-eve-tracker):
  // a press on the events card's button leaves rtl-bell-cd; on the events hub it starts the countdown card.
  // Later on Dec 9 (Matt: "make sure that the flow of these goes first page->live->christmas train->christmas events,
  // christmas gifts driving the user to those pages"): the gifts card comes after the events card. A press on the events
  // card's button leaves rtl-bell-gf, and on the events hub that starts the gifts card; a press on the gifts card's button
  // leaves rtl-bell-cd, and the countdown card now shows on the gifts hub. So the chain is: any page (Watch Christmas
  // Live), Christmas Live (trains), the trains hub (events), the events hub (gifts), the gifts hub (countdown).
  // STEPS: the card, the page it shows on, the mark that starts it there, its title (also the bell's label as it rings).
  var LIVE = "/christmas-live-around-the-world", TRAINS = "/christmas-train-rides", EVENTS = "/christmas-events-for-kids", GIFTS = "/best-christmas-gifts-for-kids", next = "", pend = "", SS = null,
    STEPS = { trains: [LIVE, "rtl-bell-go", "Christmas trains sell out fast"], events: [TRAINS, "rtl-bell-ev", "Have plans this weekend?"], gifts: [EVENTS, "rtl-bell-gf", "Still need a Christmas gift?"], countdown: [GIFTS, "rtl-bell-cd", "Join our Christmas countdown"] },
    AFTER = { trains: "events", events: "gifts", gifts: "countdown" };
  try {
    SS = sessionStorage;
    for (var sk in STEPS) if (!next && !location.pathname.indexOf(STEPS[sk][0]) && SS.getItem(STEPS[sk][1])) { next = sk; SS.removeItem(STEPS[sk][1]); }
  } catch (e) {}
  // Dec 9 2026 (Matt, on "what can make it even better": do all four). The bell is now on every page for everyone, also
  // after notifications are on, a reminder is saved or "No thanks": those visitors get it as a way to Christmas Live
  // (nav: no notification part), so it no longer disappears for the most engaged visitors.
  // What the visitor has seen, kept for picking the next follow-up card: l Christmas Live, t trains, e events, g gifts, c countdown.
  var PATH = location.pathname.replace(/\/+$/, "") || "/",
    here = PATH === LIVE ? "l" : !PATH.indexOf(TRAINS) ? "t" : !PATH.indexOf("/christmas-events") ? "e" : !PATH.indexOf(GIFTS) || !PATH.indexOf("/gift-guides") ? "g" : PATH === "/christmas-eve-tracker" ? "c" : "",
    vis = get("rtl-bell-v") || "", via = next ? "chain" : "";
  if (here && vis.indexOf(here) < 0) set("rtl-bell-v", vis += here);
  var mark = function (k, v) { try { v ? SS.setItem(k, v) : SS.removeItem(k); } catch (e) {} };

  var PUSH = "https://rally-push.billowing-wave-c5de.workers.dev",
    // the bell in its Santa hat: on the button and in the card's circle (Dec 8, Matt: "replace the image of rally with the bell")
    ICON = '<svg viewBox="-2 -8 28 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></g><g transform="rotate(-10 12 4)"><path d="M6.3 4.6C7-2.6 12.4-6.6 17.4-4.6c3.4 1.4 4.8 4.9 5 8l-2.7.2c-.3-2.2-1.3-3.3-2.8-3.1 1 1.6 1.4 3.1 1.3 4.6z" fill="#e63946"/><rect x="4.6" y="3.4" width="14.8" height="4" rx="2" fill="#fff"/><circle cx="21.3" cy="4.2" r="2.2" fill="#fff"/></g></svg>',
    // Santa's sleigh, for the flight to the bell (fly, below). Drawn here, so there is nothing to download.
    SLEIGH = '<svg viewBox="0 0 170 62" aria-hidden="true"><g fill="#f2c14e"><circle cx="5" cy="44" r="1.6" opacity=".35"/><circle cx="15" cy="38" r="2.2" opacity=".55"/><circle cx="27" cy="45" r="2.8" opacity=".8"/></g><circle cx="47" cy="27" r="9" fill="#8a5a2b"/><circle cx="62" cy="24" r="5.5" fill="#ffd9b8"/><path d="M56 23c0-9 10-11 14-4z" fill="#e63946"/><circle cx="71" cy="18" r="2.4" fill="#fff"/><path d="M57 26c2 7 9 7 11 0z" fill="#fff"/><path d="M34 26c-1 13 6 18 16 18h24c8 0 12-5 12-13h-7c0 4-2 6-6 6H62c-4 0-6-3-6-8z" fill="#e63946"/><path d="M38 52h44c6 0 9-4 9-8M50 44v8M72 44v8" fill="none" stroke="#f2c14e" stroke-width="2.6" stroke-linecap="round"/><path d="M84 32q14-8 24-2M84 32q26-14 48-6" fill="none" stroke="#f2c14e" stroke-width="1.2"/><g id="rtb-rd" fill="#a9713c" stroke="#a9713c" stroke-linecap="round"><ellipse cx="112" cy="32" rx="10" ry="5.5" stroke="none"/><path d="M119 30l5-10 6 1-2 5-5 7z" stroke="none"/><path d="M105 35l-6 9M109 36l-2 10M116 36l3 10M120 34l8 7" stroke-width="2.4" fill="none"/><path d="M125 20l-2-7m2 7l5-6" stroke="#f2c14e" stroke-width="1.6" fill="none"/></g><use href="#rtb-rd" x="27" y="-5"/><circle cx="157.500" cy="16.500" r="2.200" fill="#1a1a1a"/></svg>',
    TIP = "Get Christmas Live notifications", TIP_NAV = "See what\u2019s new on Christmas Live",
    ua = navigator.userAgent,
    canPush = "serviceWorker" in navigator && "PushManager" in W && "Notification" in W,
    ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    phone = ios || /Android/.test(ua),
    // the browser's name, for the card that says it is blocking notifications
    bn = ios ? "Your device" : /Edg\//.test(ua) ? "Edge" : /OPR|Samsung/.test(ua) ? "Your browser" : /Firefox/.test(ua) ? "Firefox" : /Chrom/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Your browser",
    app = !1;
  try { app = !!navigator.standalone || matchMedia("(display-mode: standalone)").matches; } catch (e) {}
  var ev = function (name, p) { try { W.gtag && W.gtag("event", name, Object.assign({ placement: "site_bell" }, p || {})); } catch (e) {} },
    u8 = function (b) { for (var r = atob((b + "===".slice((b.length + 3) % 4)).replace(/-/g, "+").replace(/_/g, "/")), a = new Uint8Array(r.length), i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; };

  // the browser's own question comes only from here, and this only runs from a press on "Turn on notifications"
  // Turning notifications on, one step at a time (Dec 9, Matt: "on chrome when i clicked it i dont think it actually
  // subscribed my browser ... make sure it connects to their browser"). Each step that can fail says which one it was
  // (counted as live_push_invite_fail), the two network steps try twice, and the end is proof: one notification, sent now.
  function stepErr(step, e) { var x = e instanceof Error ? e : new Error(String(e)); if (!x.step) x.step = step; return x; }
  function later(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function post(path, body) { return fetch(PUSH + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); }
  function allow() {
    return new Promise(function (ok, no) {
      var n = 0, iv = 0, end = function (v) { clearInterval(iv); ok(v); };
      try { var r = Notification.requestPermission(end); if (r && r.then) r.then(end, no); } catch (e) { return no(e); }
      // Chrome can hide the question behind an icon in the address bar and never answer here: watch for the answer itself
      iv = setInterval(function () { if (Notification.permission === "granted") end("granted"); else if (++n > 400) clearInterval(iv); }, 700);
    });
  }
  function worker() {
    return navigator.serviceWorker.register("/rtl-sw.js").then(function () {
      return Promise.race([navigator.serviceWorker.ready, later(1e4).then(function () { throw new Error("timeout"); })]);
    });
  }
  function pushSub(reg, again) {
    return fetch(PUSH + "/key").then(function (r) { return r.json(); }).then(function (k) {
      return reg.pushManager.subscribe({ userVisibleOnly: !0, applicationServerKey: u8(k.key) });
    }).catch(function (e) {
      if (again || (e && e.name === "NotAllowedError")) throw e;
      // a subscription left over from another key, or the browser's push service not answering: clear it and try once more
      return reg.pushManager.getSubscription().then(function (x) { return x && x.unsubscribe(); }).catch(function () {}).then(function () { return later(900); }).then(function () { return pushSub(reg, 1); });
    });
  }
  function save(sub, again) {
    return post("/sub", { endpoint: sub.endpoint, tzo: new Date().getTimezoneOffset(), lang: (H.lang || "en").slice(0, 2) }).then(function (r) {
      if (!r.ok) throw new Error("status " + r.status);
      return sub;
    }).catch(function (e) { if (again) throw e; return later(900).then(function () { return save(sub, 1); }); });
  }
  function subscribe(source) {
    return allow().then(function (perm) {
      ev("live_push_invite_answer", { answer: perm, source: source });
      if (perm !== "granted") throw stepErr("permission", perm);
      return worker().catch(function (e) { throw stepErr("worker", e); });
    }).then(function (reg) {
      return pushSub(reg).catch(function (e) { throw stepErr("push", e); });
    }).then(function (sub) {
      return save(sub).catch(function (e) { throw stepErr("save", e); });
    }).then(function (sub) {
      set("rg-push", "1");
      ev("live_push_invite_on", { source: source }); ev("live_notifications_on", { source: source });
      // the proof: rally-push sends one notification to this subscription, now
      post("/test", { endpoint: sub.endpoint }).then(function (r) { return r.json(); }).then(function (x) { ev("live_push_invite_test", { status: x && x.status }); }).catch(function () {});
    });
  }

  // where notifications cannot work: one calendar reminder a day at 6:00 pm until Christmas Day (the same as the globe page's)
  function cal() {
    var d = new Date(), s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 18, 0);
    if (d.getHours() >= 17) s = new Date(s.getTime() + 864e5);
    var n = Math.max(1, Math.round((new Date(2026, 11, 25, 18, 0) - s) / 864e5) + 1),
      p = function (v) { return (v < 10 ? "0" : "") + v; },
      f = function (m) { return s.getFullYear() + p(s.getMonth() + 1) + p(s.getDate()) + "T18" + p(m) + "00"; },
      title = "Christmas Live: new videos today",
      link = "https://www.rallytakesthetrain.com" + LIVE + "?utm_source=calendar&utm_medium=reminder&utm_campaign=christmas-live",
      desc = "New Christmas videos from around the world are on Rally's globe today. " + link,
      rule = "RRULE:FREQ=DAILY;COUNT=" + n,
      ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rally Takes the Train//Christmas Live//EN", "BEGIN:VEVENT", "UID:christmas-live-2026@rallytakesthetrain.com", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", "DTSTART:" + f(0), "DTEND:" + f(10), rule, "SUMMARY:" + title, "DESCRIPTION:" + desc.replace(/,/g, "\\,"), "URL:" + link, "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + title, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n"),
      q = encodeURIComponent;
    return '<a class="rtn-c" data-cal="google" href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=' + q(title) + "&amp;dates=" + f(0) + "/" + f(10) + "&amp;recur=" + q(rule) + "&amp;details=" + q(desc) + '" target="_blank" rel="noopener">Google Calendar</a><a class="rtn-c" data-cal="ics" href="data:text/calendar;charset=utf-8,' + q(ics) + '" download="christmas-live-daily.ics">Apple Calendar or Outlook</a>';
  }

  var NAVY = "#0b1530", GOLD = "#f2c14e", st = D.createElement("style");
  st.textContent = ".rtb{position:fixed;left:16px;bottom:16px;z-index:2147481500;width:52px;height:52px;font-family:Nunito,system-ui,-apple-system,sans-serif;opacity:0;transform:translateY(16px) scale(.8);transition:transform .5s cubic-bezier(.2,1.2,.3,1),opacity .35s,bottom .3s}"
    + ".rtb.in{opacity:1;transform:none}"
    + ".rtb-b{position:relative;display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin:0;padding:0;border-radius:50%;border:1px solid " + GOLD + ";background:radial-gradient(ellipse at 30% 0,#1d3470," + NAVY + " 75%);color:" + GOLD + ";box-shadow:0 8px 22px rgba(0,0,0,.38);cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}"
    + ".rtb-b svg{width:33px;height:38px;margin-top:-5px;overflow:visible;transform-origin:50% 35%}"
    + ".rtb-b:focus-visible,.rtn button:focus-visible,.rtn a:focus-visible{outline:3px solid " + GOLD + ";outline-offset:2px}"
    + ".rtb.in .rtb-b svg{animation:rtb-ring 1.1s ease-in-out .5s 2}"
    + "@keyframes rtb-ring{0%,100%{transform:rotate(0)}20%{transform:rotate(16deg)}40%{transform:rotate(-13deg)}60%{transform:rotate(9deg)}80%{transform:rotate(-5deg)}}"
    + ".rtb-tip{position:absolute;left:62px;top:50%;padding:8px 12px;border-radius:10px;background:" + NAVY + ";border:1px solid " + GOLD + ";color:#fff;font-weight:800;font-size:13.5px;line-height:1.2;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,.3);pointer-events:none;opacity:0;transform:translate(-6px,-50%);transition:opacity .2s,transform .2s}"
    + ".rtb.tip .rtb-tip,.rtb-b:focus-visible+.rtb-tip{opacity:1;transform:translate(0,-50%)}"
    + "@media (hover:hover){.rtb-b:hover+.rtb-tip{opacity:1;transform:translate(0,-50%)}}"
    + ".rtb.open .rtb-tip{opacity:0!important}"
    // The card (Dec 8, Matt: "you are an expert mobile designer and user engagement specialist. make this better"): it shows
    // Christmas Live itself. A red "live" dot, the three newest videos to tap, today's numbers, then one gold button.
    + ".rtn{position:absolute;left:0;bottom:62px;box-sizing:border-box;width:372px;max-width:calc(100vw - 32px);max-height:calc(100vh - 110px);overflow:auto;overscroll-behavior:contain;padding:16px;border-radius:20px;background:radial-gradient(ellipse at 20% 0,#1d3470," + NAVY + " 70%);border:1px solid " + GOLD + ";box-shadow:0 18px 44px rgba(0,0,0,.45);color:#fff;text-align:left;transform:translateY(16px);opacity:0;visibility:hidden;transition:transform .4s cubic-bezier(.2,1.2,.3,1),opacity .3s,visibility 0s .4s}"
    + ".rtb.open .rtn{transform:none;opacity:1;visibility:visible;transition:transform .4s cubic-bezier(.2,1.2,.3,1),opacity .3s}"
    + ".rtn-h{display:flex;gap:11px;align-items:center;padding-right:30px}"
    + ".rtn-i{flex:none;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;border:1px solid " + GOLD + ";background:radial-gradient(ellipse at 30% 0,#2c4c96,#14234c 80%);color:" + GOLD + "}"
    + ".rtn-i svg{width:29px;height:33px;margin-top:-4px;overflow:visible}"
    + ".rtn-e{display:flex;align-items:center;gap:6px;margin:0 0 3px;font-weight:900;font-size:11px;line-height:1.2;letter-spacing:.09em;text-transform:uppercase;color:" + GOLD + "}"
    + ".rtn-e i{flex:none;width:8px;height:8px;border-radius:50%;background:#ff4d42;animation:rtn-live 1.4s ease-in-out infinite}"
    + "@keyframes rtn-live{50%{opacity:.3}}"
    + ".rtn b{display:block;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:17px;line-height:1.22;color:#fff}"
    + ".rtn b a{color:" + GOLD + "!important;text-decoration:none!important;font-style:italic}"
    + ".rtn-v{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 0}"
    + ".rtn-v a,.rtn-v i{position:relative;display:block;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#22386f;color:#fff!important;text-decoration:none!important}"
    + ".rtn-v img{display:block;width:100%;height:100%;object-fit:cover}"
    + ".rtn-v span{position:absolute;left:0;right:0;bottom:0;padding:20px 7px 6px;background:linear-gradient(transparent,rgba(5,10,25,.92));font-weight:800;font-size:11.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".rtn-v a:after{content:'';position:absolute;top:42%;left:50%;margin:-9px 0 0 -6px;border-style:solid;border-width:9px 0 9px 15px;border-color:transparent transparent transparent rgba(255,255,255,.94);filter:drop-shadow(0 1px 4px rgba(0,0,0,.7))}"
    + ".rtn-v a:first-child:before{content:'NEW';position:absolute;top:6px;left:6px;z-index:1;padding:3px 6px;border-radius:6px;background:#e0241b;font-weight:900;font-size:10px;line-height:1;letter-spacing:.08em}"
    + ".rtn-d{display:block;margin:10px 0 0;font-size:13.5px;line-height:1.4;color:#fff}"
    + ".rtn a.rtn-bk{display:flex;align-items:center;gap:11px;margin:12px 0 2px;padding:9px 10px;border-radius:14px;background:#fffaf1;border:1px solid " + GOLD + ";color:#24301f!important;text-decoration:none!important;box-shadow:0 6px 16px rgba(0,0,0,.25)}"
    + ".rtn-bk img{flex:none;display:block;width:52px!important;height:52px!important;border-radius:7px;object-fit:cover;background:#e9e2d6;box-shadow:0 0 0 2px #fff,0 0 0 3px #c9a35a}"
    + ".rtn-bk>span{flex:1 1 auto;min-width:0;display:block}.rtn-bk i{display:block;font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#c8102e}"
    + ".rtn-bk strong{display:block;margin-top:1px;font-size:15px;line-height:1.2;font-weight:800;color:#1f3b2d}.rtn-bk small{display:block;margin-top:1px;font-size:12.5px;line-height:1.3;color:#5f574e}"
    + ".rtn-bk em{flex:none;font-style:normal;padding:9px 14px;border-radius:999px;background:#c8102e;color:#fff;font-size:14px;font-weight:800}.rtn a.rtn-bk:hover em{background:#a50d26}.rtn a.rtn-bk:focus-visible{outline:3px solid " + GOLD + ";outline-offset:2px}"
    + ".rtn-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.rtn.mini .rtn-bk{display:none!important}"
    + ".rtn-d strong{font-weight:800;color:" + GOLD + "}"
    + ".rtn-t{display:block;margin:6px 0 12px;font-size:13px;line-height:1.45;color:rgba(255,255,255,.84)}"
    + ".rtn-b{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.rtn-d+.rtn-b{margin-top:12px}"
    + ".rtn button{margin:0;font:inherit;cursor:pointer;-webkit-appearance:none;appearance:none}"
    + ".rtn .rtn-n{min-height:44px;padding:0 10px;border:0;background:none;color:rgba(255,255,255,.8);font-weight:700;font-size:13.5px;text-align:left;text-decoration:underline}"
    + "a.rtn-c,a.rtn-w{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);color:#fff!important;font-weight:800;font-size:13.5px;text-decoration:none!important}"
    + ".rtb.ring .rtb-b svg{animation:rtb-ring 1.1s ease-in-out 2!important}"
    // a count of cities with new videos today, for a visitor who has been here before
    + ".rtb-n{position:absolute;top:-6px;right:-6px;box-sizing:border-box;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#e0241b;color:#fff;font:800 11px/19px Nunito,system-ui,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}"
    // A computer (Dec 9, Matt: "make it more obvious on desktop. maybe put it in the header"): the bell is a labelled
    // button in the site header, beside the Christmas Live button, with a gold glow until it has been pressed. The card
    // drops down from it. Where the header has no room for the words it is the round bell alone; with no header button
    // to sit beside, it is the floating bell.
    + ".rtb-l{display:none}"
    // Dec 9 (Matt, a screenshot of the two side by side: "can you make the size of these buttons match?"): the same
    // height as the Christmas Live button (read from it, --rtb-h; 33px), and its lettering, edge and background.
    // Later that day (Matt: "make the christmas live button and get notification buttons bigger ... previously we made the
    // same size but they get smaller"): the pill is 46px with 16px letters now (src/headnav.js). Everything here follows
    // it: the height (--rtb-h) and the letter size (--rtb-f) are read from the pill, the bell icon and the padding are
    // fractions of the height, so the two stay a pair whatever size the pill is.
    + ".rtb.hd{left:auto;bottom:auto;width:auto;height:var(--rtb-h,33px);transition:transform .5s cubic-bezier(.2,1.2,.3,1),opacity .35s}"
    + ".rtb.hd .rtb-b{width:auto;height:var(--rtb-h,33px);gap:calc(var(--rtb-h,33px)*.18);padding:0 calc(var(--rtb-h,33px)*.46) 0 calc(var(--rtb-h,33px)*.28);border-radius:999px;background:linear-gradient(#1d3470," + NAVY + ");color:#fff;font:800 var(--rtb-f,13px)/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.02em;white-space:nowrap;border-width:calc(var(--rtb-h,33px)*.044);box-shadow:0 6px 18px rgba(11,21,48,.3),0 0 0 4px rgba(242,193,78,.2)}"
    + ".rtb.hd .rtb-b svg{flex:none;width:calc(var(--rtb-h,33px)*.64);height:calc(var(--rtb-h,33px)*.73);margin-top:calc(var(--rtb-h,33px)*-.12);color:" + GOLD + "}"
    + ".rtb.hd .rtb-n{top:-7px;right:-7px;min-width:22px;height:22px;border-radius:11px;font-size:12.5px;line-height:22px}"
    + ".rtb.hd .rtb-l{display:inline}"
    + ".rtb.hd.ic .rtb-b{width:var(--rtb-h,33px);padding:0}.rtb.hd.ic .rtb-l{display:none}"
    + ".rtb.hd .rtb-b:before{display:none}"
    + "@keyframes rtb-glow{0%{box-shadow:0 0 0 0 rgba(242,193,78,.75)}70%,100%{box-shadow:0 0 0 11px rgba(242,193,78,0)}}"
    + ".rtb.hd.in:not(.seen) .rtb-b{animation:rtb-glow 2.2s ease-out 1.2s infinite}"
    + ".rtb.hd.in:not(.seen) .rtb-b svg{animation:rtb-shake 5s ease-in-out 1s infinite}"
    + ".rtb.hd .rtb-tip{left:auto;right:0;top:calc(100% + 10px);transform:translateY(-6px)}"
    + ".rtb.hd.tip .rtb-tip,.rtb.hd .rtb-b:focus-visible+.rtb-tip,.rtb.hd.ic .rtb-b:hover+.rtb-tip{opacity:1;transform:none}"
    + ".rtb.hd:not(.ic):not(.tip) .rtb-b:hover+.rtb-tip{opacity:0}"
    + ".rtb.hd .rtn{left:auto;right:0;bottom:auto;top:calc(100% + 12px);transform:translateY(-12px)}"
    + ".rtb.hd.open .rtn{transform:none}"
    + ".rtn .rtn-y,.rtn a.rtn-g{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 18px;border:0;text-decoration:none!important;border-radius:999px;background:linear-gradient(180deg,#ffd978," + GOLD + ");color:" + NAVY + "!important;font-weight:900;font-size:15px;box-shadow:0 6px 16px rgba(242,193,78,.28)}"
    + ".rtn-y:disabled{opacity:.6;cursor:default}"
    // Dec 9: Watch Christmas Live is the gold button, the full width of the card; turning notifications on is the outline
    // button under it. A blocked browser gets two numbered steps, a "waiting" line, and an arrow under the address bar.
    + ".rtn-b1 a{flex:1 1 100%}.rtn-b+.rtn-t{margin-top:12px}"
    + ".rtn .rtn-y.rtn-o{flex:0 1 auto;min-height:44px;padding:0 14px;border:1px solid " + GOLD + ";background:none;color:#fff!important;font-weight:800;font-size:13.5px;box-shadow:none}"
    + ".rtn-s{margin:-6px 0 8px!important;padding:0 0 0 20px!important;list-style:decimal!important;font-size:13.5px;line-height:1.45;color:#fff}"
    + ".rtn-s li{margin:0 0 5px!important;padding:0 0 0 2px!important;list-style:inherit!important}.rtn-s li::marker{font-weight:900;color:" + GOLD + "}.rtn-s strong{font-weight:800;color:" + GOLD + "}"
    + ".rtn-ic{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;margin:0 1px;border-radius:50%;background:rgba(255,255,255,.2);vertical-align:-6px}.rtn-ic svg{width:14px;height:14px}"
    + ".rtn-wt{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:12.5px;line-height:1.4;color:rgba(255,255,255,.84)}"
    + ".rtn-wt i{flex:none;width:8px;height:8px;border-radius:50%;background:" + GOLD + ";animation:rtn-live 1.4s ease-in-out infinite}"
    + ".rtb-pt{position:fixed;top:10px;left:108px;z-index:2147481501;padding:9px 13px;border-radius:12px;background:" + NAVY + ";border:1px solid " + GOLD + ";color:#fff;font:800 13.5px/1.2 Nunito,system-ui,-apple-system,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.35);pointer-events:none;animation:rtb-pt 1.1s ease-in-out infinite}"
    + ".rtb-pt:before{content:'';position:absolute;top:-10px;left:16px;border-style:solid;border-width:0 8px 10px;border-color:transparent transparent " + GOLD + "}"
    + "@keyframes rtb-pt{50%{transform:translateY(7px)}}"
    // the sleigh: just under the bell, so it flies in behind it; never in the way of a click
    + ".rtb-fly{position:fixed;left:0;top:0;z-index:2147481499;width:230px;pointer-events:none;will-change:transform;filter:drop-shadow(0 3px 4px rgba(11,21,48,.28))}.rtb-fly svg{display:block;width:100%;overflow:visible}"
    + ".rtn-x{position:absolute;top:2px;right:2px;z-index:2;width:44px;height:44px;padding:0;border:0;background:none;color:#fff;font-size:22px;line-height:44px}"
    // A phone: the card is a sheet across the bottom of the screen, where a thumb reaches. It takes the bell's place while it
    // is open, the gold button runs the full width, and a swipe down closes it.
    + "@media (max-width:759px){.rtb{left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px))}"
    + ".rtn{bottom:0!important;width:calc(100vw - 20px);max-width:none;padding:20px 16px 12px;border-radius:22px}"
    + ".rtn:before{content:'';position:absolute;top:8px;left:50%;width:38px;height:4px;margin-left:-19px;border-radius:2px;background:rgba(255,255,255,.32)}"
    + ".rtb.open .rtb-b{opacity:0;pointer-events:none}"
    + ".rtn .rtn-y,.rtn a.rtn-g{flex:1 1 100%;min-height:52px;font-size:16px}"
    // Dec 9 2026 (Matt: "make the mobile experience perfect"): a card that opens by itself on a phone (the invite and the
    // follow-ups) is one slim line where the bell was, about 60px tall instead of 223: the bell, one short line, a short
    // gold button and the x. A tap anywhere else on it opens the whole card (onCard drops .mini), a swipe down closes it.
    // The invite's line is its "Live: new videos from 86 cities today"; a follow-up's is its title. The buttons' short
    // words are their data-s; their aria-label keeps the full words for screen readers.
    + ".rtn.mini{display:flex;align-items:center;gap:10px;padding:10px 44px 10px 10px;border-radius:18px;cursor:pointer}.rtn.mini:before,.rtn.mini .rtn-v,.rtn.mini .rtn-d,.rtn.mini .rtn-t,.rtn.mini .rtn-t~*,.rtn.mini .rtn-s,.rtn.mini .rtn-wt,.rtn.mini .rtn-l,.rtn.mini:has(.rtn-w) b,.rtn.mini:has(.rtn-tr) .rtn-e{display:none}"
    + ".rtn.mini .rtn-h{flex:1 1 auto;min-width:0;padding:0;gap:10px}.rtn.mini .rtn-i{width:36px;height:36px}.rtn.mini .rtn-i svg{width:22px;height:22px}"
    + ".rtn.mini b,.rtn.mini .rtn-e{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin:0;font:800 14px/1.25 Nunito,system-ui,sans-serif;letter-spacing:0;text-transform:none;color:#fff}.rtn.mini .rtn-e i{display:none}"
    + ".rtn.mini .rtn-b{flex:none;flex-wrap:nowrap;margin:0!important}.rtn.mini a.rtn-g{flex:none;min-height:40px;padding:0 14px;font-size:0}.rtn.mini a.rtn-g:after{content:attr(data-s);font-size:14px}.rtn.mini .rtn-x{top:50%;margin-top:-22px}}"
    // phones and tablets (Matt, Dec 8: "it pulses and looks like it is shaking on mobile so they want to click it"): a bigger
    // bell that shakes every few seconds inside a gold ring that keeps pulsing, until the bell has been pressed once on this page
    + "@keyframes rtb-shake{0%,32%,100%{transform:rotate(0)}4%{transform:rotate(20deg)}9%{transform:rotate(-18deg)}14%{transform:rotate(14deg)}19%{transform:rotate(-10deg)}24%{transform:rotate(6deg)}28%{transform:rotate(-3deg)}}"
    + "@keyframes rtb-pulse{0%{transform:scale(1);opacity:.85}80%,100%{transform:scale(1.75);opacity:0}}"
    + "@media (max-width:759px),(hover:none){.rtb,.rtb-b{width:58px;height:58px}.rtb-tip{left:68px}.rtn{bottom:68px}.rtb-b svg{width:37px;height:42px}.rtb-b{transition:opacity .2s}"
    + "}"
    // Dec 19 2026 (Matt, the day after Mediavine's ads went live: "can we move the bell on mobile to the top right corner
    // of the screen on mobile under the header (or under the rail tip on city guides) it is interfereing iwth the ads so
    // I need to move it up"). A phone: the bell sits in the top right corner, just under whatever is pinned to the top of
    // the screen (the cookie bar, the header, a city guide's rail and its tip): .tp, with --rtb-top set by topMode().
    // Its card opens downward from it, across the screen, so nothing of the bell is at the bottom where the ads are.
    // Dec 19 2026, later (Matt: "improve the bell positioning so it is perfect"):
    // - 16px from the right edge (plus the notch's inset when the phone is on its side), so it lines up with the menu
    //   button above it instead of sitting 10px from the edge;
    // - it comes in from above, and glides when what is pinned over it changes (a city guide's rail appearing);
    // - under the chat greeting (z-index 99999999) rather than over it: on a short phone the greeting reaches up to
    //   here, and the bell sat on its close button. Its own card still opens above everything (the phone hub's .open).
    + ".rtb.tp{left:auto;right:calc(16px + env(safe-area-inset-right,0px));bottom:auto!important;top:var(--rtb-top,74px);width:48px;height:48px;z-index:99999990;transform:translateY(-12px) scale(.8);transition:transform .5s cubic-bezier(.2,1.2,.3,1),opacity .35s,top .22s ease-out}.rtb.tp.in{transform:none}"
    + ".rtb.tp .rtb-b{width:48px;height:48px}.rtb.tp .rtb-b svg{width:30px;height:35px}"
    + ".rtb.tp.open .rtb-b{opacity:1;pointer-events:auto}"
    // Dec 19 2026, 5:08 AM (Matt: "nothing should pop out on mobile it should just shake and make peope want to click
    // it"): no label slides out beside the bell on a phone. It shakes; its name stays on the button for screen readers.
    + ".rtb.tp .rtb-tip{display:none!important}"
    // The same message ("Let's do it and see how it works", of the in-header option): on a phone the bell sits IN the
    // header row, between the search box and the menu button (.ih; topMode() gives --rtb-left and --rtb-top). The room
    // comes from the search box, which ends 46px sooner (html.rtb-ih), leaving 8px either side of the bell. Nothing
    // on the page is covered. When the header's menu button cannot be found, the bell is under the header as before.
    + ".rtb.tp.ih{right:auto;left:var(--rtb-left,0px);width:40px;height:40px;transition:transform .5s cubic-bezier(.2,1.2,.3,1),opacity .35s}"
    + ".rtb.tp.ih .rtb-b{width:40px;height:40px}.rtb.tp.ih .rtb-b svg{width:25px;height:29px}"
    + "@keyframes rtb-pulse2{0%{transform:scale(1);opacity:.85}80%,100%{transform:scale(1.35);opacity:0}}.rtb.tp.ih.in:not(.seen) .rtb-b:before{animation-name:rtb-pulse2}"
    // (the phone header is a grid, src/headnav.js; the search box fills its cell, so it is its width that gives way)
    + "html.rtb-ih #header .header-display-mobile .rtt-ss-btn--m{width:calc(100% - 46px)!important;padding:0 8px!important;gap:6px!important}"
    // the word "Search" still fits beside the bell on most phones (a size smaller); on the narrowest the box is its icon
    + "html.rtb-ih #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__s{font-size:15px!important}@media (max-width:374px){html.rtb-ih #header .header-display-mobile .rtt-ss-btn--m{justify-content:center!important}html.rtb-ih #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__s{display:none!important}}"
    + ".rtb.tp .rtn{position:fixed;left:10px;right:10px;width:auto;top:calc(var(--rtb-top,74px) + 56px);bottom:auto!important;max-height:calc(100vh - var(--rtb-top,74px) - 56px - 130px)!important;max-height:calc(100dvh - var(--rtb-top,74px) - 56px - 130px)!important}"
    + ".rtb.tp .rtn:before{display:none}"
    // On pages with the Invite a friend bar, the phone hub in Squarespace's header (rally-mobile-hub) hides this bell and
    // shows a copy of it inside the bar at the bottom of the screen (html.rhub-dock, .rhub-bell). At the top the bell is
    // itself again and the copy is not shown, so no bell is left at the bottom.
    + "@media (max-width:759px){html.rhub-dock .rtb.tp:not(.open){visibility:visible!important;pointer-events:auto!important}html.rhub-dock .rhub-bell{display:none!important}}"
    // Dec 18 2026 (Matt: "update the bell to not auto open on the site. on desktop just have it shake same on mobile"):
    // the shake and the pulsing gold ring are no longer for phones only. Every bell shakes every few seconds until it has
    // been pressed once on the page (.seen); the pill-shaped bell in the header shakes without the round ring.
    + ".rtb-b:before{content:'';position:absolute;top:-1px;right:-1px;bottom:-1px;left:-1px;border-radius:50%;border:2px solid " + GOLD + ";opacity:0;pointer-events:none}"
    + ".rtb.in:not(.seen):not(.hd) .rtb-b:before{animation:rtb-pulse 1.9s ease-out 1s infinite}"
    + ".rtb.in:not(.seen) .rtb-b svg{animation:rtb-shake 3.4s ease-in-out 1s infinite}"
    // the bell as a way to Christmas Live only (notifications on, a reminder saved, or "No thanks"): it stays, quietly
    + ".rtb.q.in .rtb-b,.rtb.q.in .rtb-b svg,.rtb.q.in .rtb-b:before{animation:none!important}"
    + "@media (prefers-reduced-motion:reduce){.rtb,.rtn,.rtb-tip{transition:none!important}.rtb.in .rtb-b svg,.rtb.ring .rtb-b svg,.rtb.in .rtb-b:before,.rtb.hd.in .rtb-b,.rtn-e i,.rtn-wt i,.rtb-pt{animation:none!important}}"
    // out of the way of the Christmas Live pop-up and the open phone menu; never on the kids view or on paper
    + "html:has(.rtl.in) .rtb,body.header--menu-open .rtb{opacity:0!important;pointer-events:none!important}"
    + "html.rtt-kids-mode .rtb{display:none!important}@media print{.rtb,.rtb-pt,.rtb-fly{display:none}}";

  var wrap = D.createElement("div");
  wrap.className = "rtb";
  wrap.innerHTML = '<button type="button" class="rtb-b" aria-label="' + TIP + '" aria-expanded="false" aria-controls="rtb-card">' + ICON + '<span class="rtb-l">Get notifications</span></button><span class="rtb-tip" aria-hidden="true">' + TIP + "</span>";
  var bell = wrap.firstChild, card = null, isOpen = !1, gone = !1, how = "", tick = 0, wt = 0, live = null, asked = 0, waiting = 0, head = !1, ub = 0, pt = null, nav = done() ? 1 : 0, nwN = 0, nwReal = 0,
    GO = LIVE + "?utm_source=site&amp;utm_medium=notify-invite&amp;utm_campaign=christmas-live";

  // The bell's words follow what it is for this visitor: asking ("Get notifications") or a way to Christmas Live
  // ("What's new"). The badge is the number of cities with new videos in the last 24 hours, shown to a visitor who has
  // been here before and has not opened the card since; opening the card clears it.
  function tipText() { return nav ? TIP_NAV : TIP; }
  function label() {
    wrap.classList.toggle("q", !!nav);
    H.classList.toggle("rtb-ask", !nav);   // the phone menu shows its own "Get notifications" button while the bell is asking (src/menu.js)
    wrap.querySelector(".rtb-l").textContent = nav ? "What\u2019s new" : "Get notifications";
    if (!(next && wrap.classList.contains("tip"))) wrap.querySelector(".rtb-tip").textContent = tipText();
    bell.setAttribute("aria-label", tipText() + (nwN && nwReal ? ". New videos from " + nwN + (nwN === 1 ? " city" : " cities") + " today" : ""));
  }
  // Dec 9 (Matt: "add a little icon that makes it look like they have an unread message like a red 1"): every visitor
  // who has not pressed the bell in the last six hours sees a red 1 on it; for a visitor who has been here before it is
  // the real count of cities with new videos today (real). A press on the bell, or on a link in its card, clears it.
  function badge(n, real) {
    var b = wrap.querySelector(".rtb-n"); nwN = n > 0 ? n : 0; nwReal = nwN && real ? 1 : 0;
    if (!nwN) { if (b) b.remove(); }
    else { if (!b) { b = D.createElement("span"); b.className = "rtb-n"; b.setAttribute("aria-hidden", "true"); bell.appendChild(b); } b.textContent = nwN > 99 ? "99+" : String(nwN); }
    label();
  }
  // Dec 9 2026 (Matt: "audit the mobile on the notification bell ... focus on how it interacts with google adsense bottom
  // anchor ads"). Measured at 390px with the real bell and an anchor ad laid out as Google's: the bell sat under the ad
  // for about 2.4 seconds whenever the ad slid in or grew (the bell only looked every 3 seconds after its first half
  // minute), 10px above it once it moved, and it lost track of the bars under a full-screen layer (search, menu). A tap
  // meant for a bell under or touching the ad can land on the ad. Now:
  // - it moves the moment the ad appears, changes size, collapses or comes back, and follows it for half a second;
  // - it aims for where the ad ends up (its own height from the bottom of the screen, plus the collapse tab above it),
  //   not where it is mid-slide, so it is never under the ad on the way;
  // - it keeps 26px clear of the ad and its tab, the same room the plan bar keeps (--rtt-anch-gap), and 10px from
  //   anything else;
  // - while a full-screen layer covers it, it stays where it is.
  var lq = 0, MO = W.MutationObserver && new MutationObserver(soon);
  // run lift now and on each frame for about half a second, to follow an ad (or a bar) that slides
  function soon() {
    if (lq || gone) return;
    var n = lq = 1;   // busy until the last frame, so a change seen meanwhile does not start a second run
    (function f() { lift(); if (++n < 31 && !gone) requestAnimationFrame(f); else lq = 0; })();
  }
  // (Dec 19 2026: the watch on Google's AdSense anchor ad that was here went with AdSense. The probe below finds
  // Mediavine's bottom ad like anything else pinned to the bottom of the screen.)
  // sit just above anything else pinned to the bottom of the screen (a sticky ad, the plan bar)
  function lift() {
    if (gone || D.hidden) return;
    if (!nav && !isOpen && done()) { nav = 1; label(); }   // turned on from the Christmas Live page's own button, or the card just closed
    if (inHeader()) return;
    if (topMode()) return;
    try {
      wrap.style.pointerEvents = "none";
      for (var hh = W.innerHeight, at0 = hh, blind = 0, br = wrap.getBoundingClientRect(), base = W.innerWidth < 760 ? 10 : 16, b = Math.max(base, at0 < hh ? Math.round(hh - at0 + 26) : 0), k = 0; k < 12; k++) {
        var top = null, hit = 0, gap = 10;
        // the bell's own box, plus a little below it: the very bottom edge on the first pass. (Dec 8: the first pass only
        // looked at the edge, so a pill floating 10px above it, the owner's "Ads off" note, sat on top of the bell.)
        [hh - b + 6, hh - b - 8, hh - b - br.height * .35, hh - b - br.height * .7, hh - b - br.height + 8].forEach(function (y) {
          [br.left + 12, br.left + 26, br.right - 12].forEach(function (x) {
            for (var pin = null, at = 0, chain = [], n = D.elementFromPoint(x, y); n && n !== D.body && n !== H; n = n.parentElement) {
              chain.push(n);
              if (getComputedStyle(n).position === "fixed" && !wrap.contains(n)) { pin = n; at = chain.length; }
            }
            var pr = pin && pin.getBoundingClientRect();
            if (pr && pr.height >= hh * .45) { blind = 1; return; }   // a full-screen layer (search, menu): it hides the bars
            if (!pr || pr.top <= hh * .25) return;
            hit = 1;
            // Dec 9 2026 (Matt, a phone screenshot: "on mobile bell is hidden when you hide google ads move it up"). A
            // collapsed Google anchor ad leaves a thin bar with a tab (the arrow that brings it back) sticking out above
            // the bar, right where the bell is. The bar is the pinned element; the tab is a child outside the bar's own
            // box. So the highest box counts, of everything from the element under the point up to the pinned one.
            chain.slice(0, at).forEach(function (el) {
              var r = el.getBoundingClientRect();
              if (r.width > 0 && r.height > 0 && r.height < hh * .45 && r.top > hh * .25 && (top === null || r.top < top)) top = r.top;
            });
          });
        });
        if (!hit) break;
        // no box that says how high it reaches (a tab drawn inside a closed part of the ad): step up until clear of it
        var nb = top === null ? 0 : Math.round(hh - top + gap);
        b = nb > b ? nb : b + 14;
        if (b > hh * .5) { b = base; break; }
      }
      if (blind && !hit) { wrap.style.pointerEvents = ""; return; }   // keep its place until the layer closes
      var nv = b === base ? "" : b + "px";
      // up (out of an ad's way) at once, down with the glide
      if (wrap.style.bottom !== nv) { wrap.style.transitionProperty = b > (parseFloat(wrap.style.bottom) || base) ? "transform,opacity" : ""; wrap.style.bottom = nv; }
      // an open card is never taller than the room above the bell's new place
      if (isOpen && card && W.innerWidth < 760) card.style.maxHeight = Math.max(240, hh - b - 12) + "px";
    } catch (e) {}
    wrap.style.pointerEvents = "";
  }

  // A computer: sit in the site header, just left of its Christmas Live button (.rtt-hn-live, src/headnav.js), in the room
  // between that and the search box. Placed over the header, not in it, so nothing in the header moves.
  // Dec 9 2026 (Matt: "it is flashing a little bit on scroll"). While docked, a scroll only moves the header up or down
  // (src/headnav.js, --rtt-hn-off), so the bell only follows it: its top changes and nothing else. Before, every scroll
  // frame took the bell's classes off and put them back with a forced layout in between (about 1,500 class changes in
  // one scroll down the events hub). The full fit runs again only when the pill or the room beside it changes.
  // A phone (Dec 19 2026): the top right corner, under whatever is pinned to the top of the screen. The lowest bottom edge
  // of: the cookie bar, the site header (it slides away on the way down a page; then the bell rises with it), a city
  // guide's rail and the rail's tip while it shows. Only the top changes on a scroll.
  var tpOn = !1, tpIh = !1, tpAt = -1, TOPS = "#rtt-cc,header#header,.rtl-ms,.rhj,.rhj__tip.is-on";
  function topMode() {
    // a phone, upright or on its side (under 520px tall: there the bottom-left bell had nowhere to go but over the header)
    var on = W.innerWidth < 760 || (W.innerHeight < 520 && W.innerWidth < 1000);
    if (!on) { if (tpOn) { tpOn = tpIh = !1; tpAt = -1; wrap.classList.remove("tp", "ih"); H.classList.remove("rtb-ih"); wrap.style.removeProperty("--rtb-top"); wrap.style.removeProperty("--rtb-left"); } return !1; }
    var y = 0, hh = W.innerHeight;
    // in the header row, just left of the menu button. A phone on its side, 800px wide or more, has the computer's
    // header (src/headnav.js): there the bell goes at the end of the menu row, right after "More".
    var wide = W.innerWidth >= 800, bg = wide ? [].filter.call(D.querySelectorAll("#header .rtt-hn-more>button"), function (el) { return el.getBoundingClientRect().width > 20; })[0] : D.querySelector(".header-display-mobile .header-burger"),
      br = bg && bg.getBoundingClientRect(),
      ih = !!(br && br.width > 20 && br.height > 20 && br.left > 120 && br.bottom > 20 && br.bottom < hh * .5 && (!wide || br.right + 62 < W.innerWidth) && !D.body.classList.contains("header--menu-open"));
    if (ih !== tpIh) { tpIh = ih; tpAt = -1; wrap.classList.toggle("ih", ih); if (!ih) wrap.style.removeProperty("--rtb-left"); }
    H.classList.toggle("rtb-ih", ih && !wide);
    if (ih) {
      if (!tpOn) { tpOn = !0; wrap.classList.remove("hd", "ic"); wrap.style.left = wrap.style.top = wrap.style.bottom = ""; wrap.classList.add("tp"); }
      var ky = Math.round(br.top + (br.height - 40) / 2), kx = Math.round(wide ? br.right + 10 : br.left - 48);
      if (ky * 1e4 + kx !== tpAt) { tpAt = ky * 1e4 + kx; wrap.style.setProperty("--rtb-top", ky + "px"); wrap.style.setProperty("--rtb-left", kx + "px"); }
      return !0;
    }
    try {
      [].forEach.call(D.querySelectorAll(TOPS), function (el) {
        var cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return;
        if (cs.position !== "fixed" && cs.position !== "sticky" && el.id !== "header") return;
        var r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 8 || r.top > hh * .4 || r.height > hh * .6) return;
        if (r.bottom > y) y = r.bottom;
      });
    } catch (e) {}
    y = Math.max(8, Math.min(Math.round(y) + 8, Math.round(hh * .5)));
    // At the very top of a page, never on top of a control that is already in that corner (the "Pause the snow" button
    // on the events hub and the train finder): the bell sits just under it. Only at the top of the page, so the bell
    // does not hop about as links scroll past underneath it.
    if ((W.pageYOffset || 0) < 30) try {
      var pe = wrap.style.pointerEvents, x1 = W.innerWidth - 60, x2 = W.innerWidth - 22; wrap.style.pointerEvents = "none";
      for (var k = 0; k < 3; k++) {
        var hitB = 0;
        [[x1, y + 6], [x2, y + 6], [x1, y + 42], [x2, y + 42]].forEach(function (pt) {
          var n = D.elementFromPoint(pt[0], pt[1]), c = n && n.closest && n.closest("button,a[href],[role=button]"), q = c && c.getBoundingClientRect();
          if (q && q.height < 90 && q.bottom > hitB) hitB = q.bottom;
        });
        if (!hitB || hitB + 8 > hh * .5) break;
        y = Math.round(hitB) + 8;
      }
      wrap.style.pointerEvents = pe;
    } catch (e) { wrap.style.pointerEvents = ""; }
    if (!tpOn) { tpOn = !0; wrap.classList.remove("hd", "ic"); wrap.style.left = wrap.style.top = wrap.style.bottom = ""; wrap.classList.add("tp"); }
    if (y !== tpAt) { tpAt = y; wrap.style.setProperty("--rtb-top", y + "px"); }
    return !0;
  }
  var hk = "", hh0 = 0;
  function inHeader(scrolling) {
    var was = head, at = W.innerWidth >= 800 && D.querySelector(".header-display-desktop .rtt-hn-live"), r = at && at.getBoundingClientRect();
    head = !!(r && r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom < 300);
    if (head && scrolling && hk && wrap.classList.contains("hd") && hk === Math.round(r.left) + "," + Math.round(r.width) + "," + Math.round(r.height)) {
      var t = Math.round(r.top + (r.height - hh0) / 2) + "px";
      if (wrap.style.top !== t) wrap.style.top = t;
      return head;
    }
    hk = "";
    if (head) {
      var sb = D.querySelector(".header-display-desktop .rtt-ss-btn"), sr = sb && sb.getBoundingClientRect(), tl = D.querySelector(".header-display-desktop .header-title"), tr = tl && tl.getBoundingClientRect(),
        from = Math.max(sr && sr.width ? sr.right : 0, tr && tr.width ? tr.right : 0) + 16;
      var pa = at.querySelector("a"), pf = pa && parseFloat(getComputedStyle(pa, "::after").fontSize);
      wrap.classList.add("hd"); wrap.classList.remove("ic"); wrap.style.setProperty("--rtb-h", Math.round(r.height) + "px");
      wrap.style.setProperty("--rtb-f", (pf >= 11 && pf <= 22 ? pf : Math.max(13, Math.round(r.height * .35))) + "px");
      if (r.left - 12 - wrap.offsetWidth < from) wrap.classList.add("ic");
      if (r.left - 12 - wrap.offsetWidth < from) head = !1;
      else { hh0 = wrap.offsetHeight; wrap.style.left = Math.round(r.left - 12 - wrap.offsetWidth) + "px"; wrap.style.top = Math.round(r.top + (r.height - hh0) / 2) + "px"; wrap.style.bottom = "auto"; hk = Math.round(r.left) + "," + Math.round(r.width) + "," + Math.round(r.height); }
    }
    if (!head && (was || wrap.classList.contains("hd"))) { wrap.classList.remove("hd", "ic"); wrap.style.left = wrap.style.top = wrap.style.bottom = ""; }
    return head;
  }
  function state() { return !canPush ? "nopush" : Notification.permission === "denied" ? "blocked" : "ask"; }
  function say(msg) { var t = card.querySelector(".rtn-t"); if (t) t.textContent = msg; }
  // Dec 9 2026 (Matt's screenshot: his Chrome profile blocks notifications for the site, the card said so in a sentence
  // and it read as "it didn't work"). A site cannot lift the browser's block. What it can do: say which browser is
  // blocking, give the way back as two numbered steps in that browser's own words, point at the icon to click (an arrow
  // under the address bar, Chrome and Edge on a computer), and carry on by itself the moment the visitor allows, also
  // after the page reload Chrome asks for (sessionStorage rtl-bell-ub, picked up in start).
  var cr = /Chrom/.test(ua) && !phone;
  function unblock() {
    var ic = cr ? '<span class="rtn-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' + (/Edg\//.test(ua) ? '<path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3"/><rect x="5" y="11" width="14" height="9" rx="2"/>' : '<path d="M3 8h9M18 8h3M3 16h3M12 16h9"/><circle cx="15" cy="8" r="2.6"/><circle cx="9" cy="16" r="2.6"/>') + "</svg></span> " : "";
    return ios ? ["Open the Settings app and tap Notifications.", "Choose Christmas Live and allow notifications."]
      : /Firefox/.test(ua) && !phone ? ["Click the icon at the left of the address bar.", "Clear the blocked Notifications permission."]
        : /Safari/.test(ua) && !/Chrom|Edg|Android/.test(ua) ? ["Open the Safari menu and choose Settings, then Websites.", "Choose Notifications and set this site to Allow."]
          : phone ? ["Tap the icon at the left of the address bar, then Permissions.", "Tap Notifications and turn them on."]
            : ["Click the " + ic + "icon at the left of the address bar.", "Turn on <strong>Notifications</strong>. If it is not listed there, choose Site settings and set Notifications to Allow."];
  }
  // the arrow, only where it lands under the icon: the page as wide as the window (no side panel, not zoomed) and a toolbar showing
  function point(on) {
    if (pt) { pt.remove(); pt = null; }
    if (!on || !cr || W.innerWidth < 800 || Math.abs(W.outerWidth - W.innerWidth) > 20 || W.outerHeight - W.innerHeight < 60) return;
    pt = D.createElement("div"); pt.className = "rtb-pt"; pt.setAttribute("aria-hidden", "true");
    pt.textContent = "Click the icon up here, at the left of the address bar";
    D.body.appendChild(pt);
  }
  function isNext() { return !!STEPS[how]; }
  // The first ring (Dec 9, Matt: "i want them to do the notifications but i really want them to go to christmas live to
  // make this navigational to drive page views and tell the users what to do. make the check out christmas live cta the
  // main one on the first ring"): the gold button, the full width of the card, is Watch Christmas Live. Turning
  // notifications on is the second button, in outline, under it. On the Christmas Live page itself there is nowhere to
  // send them, so notifications are the gold button there. The calendar reminder is one press away, never the first thing.
  // Dec 14 2026 (Matt: "can we add an ad for it as a notification permanently in the bell?"): the book, as a standing
  // row under the heading of every card the bell opens (under the heading, not at the foot: the card's own code and
  // tests count on the buttons being its last child) (not the short phone card that opens by itself). It goes to Amazon
  // with the Associates tag, like the gift pop-up's own button (src/giftpop/), and is counted with it in Google
  // Analytics: giftpop_click, placement bell_book. Until Dec 22 it is the paperback and says it will arrive in time;
  // after that the Kindle edition.
  function bookAd() {
    var d = Math.ceil((new Date(2026, 11, 25) - Date.now()) / 864e5), early = Date.now() < +new Date(2026, 11, 22), kind = early ? "paperback" : "kindle";
    return '<a class="rtn-bk" data-book="' + kind + '" target="_blank" rel="sponsored noopener" href="https://www.amazon.com/dp/' + (early ? "B0BLJG8VKL" : "B0HN8Z34LP") + '?tag=rallytakesthe-20&amp;utm_source=rallytakesthetrain&amp;utm_medium=bell&amp;utm_campaign=christmas_gift_bell">'
      + '<img src="https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_360/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png" width="52" height="52" alt="" loading="lazy" decoding="async">'
      + '<span><i>' + (d > 1 ? d + " days until Christmas" : d === 1 ? "Christmas is tomorrow" : "Merry Christmas") + '</i><strong>Gift Rally Takes the Train</strong><small>'
      + (early ? "Order now so it arrives before Christmas" : "Read it today on Kindle") + '</small></span><em>' + (early ? "Order" : "Read") + '<span class="rtn-sr"> on Amazon (opens in a new tab)</span></em></a>';
  }
  function fill(calendar) {
    if (isNext()) return fillNext();
    var s = state(), onLive = !location.pathname.indexOf(LIVE), text = "", steps = "", btns = "",
      alt = '<button type="button" class="rtn-n rtn-k">Calendar reminder instead</button>';
    if (nav) {
      // after "No thanks": the card stays, without the notification part, so the visitor can still go to Christmas Live
      calendar = !1; s = "nav";
    } else if (calendar) {
      text = "Save a reminder in your calendar. It comes every day at 6:00 pm until Christmas Day.";
      btns = cal();
    } else if (s === "nopush") {
      text = ios && !app ? "On iPhone and iPad, notifications work from your Home Screen. In Safari, open Christmas Live, tap Share, then Add to Home Screen. Open it from your Home Screen and press the bell."
        : "This browser cannot show notifications from websites. Open this page in Chrome, Edge, Firefox or Safari to turn them on.";
      btns = alt;
    } else if (s === "blocked" && ub) {
      // after a press on "Turn on notifications" in a browser that blocks them: the way back, and the card waits
      text = bn + " is blocking notifications from this site, so it cannot ask you. Two steps fix that:";
      steps = '<ol class="rtn-s"><li>' + unblock().join("</li><li>") + '</li></ol><span class="rtn-wt"><i></i>Waiting for you to allow them. This card carries on by itself.</span>';
      btns = alt; mark("rtl-bell-ub", "1");
    } else {
      text = "Get one notification a day through Dec 25, when new videos arrive." + (s === "blocked" ? "" : (Notification.permission === "granted" ? " Y" : " Your browser will ask first, and y") + "ou can turn them off any time.");
      btns = '<button type="button" class="rtn-y' + (onLive ? "" : " rtn-o") + '">Turn on notifications</button>';
    }
    card.setAttribute("data-state", calendar ? "calendar" : s);
    card.innerHTML = '<button type="button" class="rtn-x" aria-label="Close">&times;</button><div class="rtn-h"><span class="rtn-i" aria-hidden="true">' + ICON + '</span><div><span class="rtn-e"><i></i>' + eyebrow() + '</span><b>Watch Christmas happen in real time on <a href="' + GO + '">Christmas Live</a></b></div></div>' + bookAd()
      + (calendar ? "" : '<div class="rtn-v">' + videos() + '</div><span class="rtn-d">' + numbers() + "</span>" + (onLive ? "" : '<div class="rtn-b rtn-b1"><a class="rtn-w rtn-g" data-s="Watch" aria-label="Watch Christmas Live" href="' + GO + '">Watch Christmas Live</a></div>'))
      + (nav ? "" : '<span class="rtn-t" aria-live="polite">' + text + "</span>" + steps + '<div class="rtn-b">' + btns + '<button type="button" class="rtn-n">No thanks</button></div>');
    point(s === "blocked" && ub && !calendar);
  }
  // The follow-ups. On the Christmas Live page: Christmas trains. The number is the trains hub's own count of rides with a
  // departure this weekend (the Worker's /rtt/bell-live.json, t). On the trains hub: Christmas events. The number is the
  // events hub's own total (e), said the way Matt wrote it, rounded down to the thousand ("30,000+" at 30,234 on Dec 9).
  // Without a number each card says the same without one.
  // Local (Dec 9, Matt: "make it local"): where the Worker knows roughly where the visitor is, the trains card counts
  // the trains running this weekend within 100 miles (tn) and the events card the events near them this weekend (ew,
  // within er miles), named after their city (where). Without those, the numbers above.
  function nearTxt(mi) { return live && live.where ? "within " + mi + " miles of " + String(live.where).replace(/[&<>"]/g, "") : "near you"; }
  function fillNext() {
    var tr = how === "trains", evs = how === "events", gf = how === "gifts", n = live && +(tr ? live.t : evs ? live.e : 0) || 0, days = Math.ceil((new Date(2026, 11, 25) - Date.now()) / 864e5),
      tn = live && +live.tn || 0, ew = live && +live.ew || 0, utm = "?utm_source=site&amp;utm_medium=bell&amp;utm_campaign=christmas-",
      bl = tr ? "Find a train near you" : evs ? "Find Christmas events near you" : gf ? "Find Christmas gifts for kids" : "Join the countdown";
    point(); card.setAttribute("data-state", how);
    card.innerHTML = '<button type="button" class="rtn-x" aria-label="Close">&times;</button><div class="rtn-h"><span class="rtn-i" aria-hidden="true">' + ICON + '</span><div><span class="rtn-e"><i></i>'
      + (tr || evs ? "This weekend" : days > 1 ? days + " days to Christmas" : "Christmas is almost here") + "</span><b>" + STEPS[how][2] + '</b></div></div>' + bookAd() + '<span class="rtn-d">'
      + (tr ? (tn ? (tn === 1 ? "<strong>1</strong> Christmas train runs " : "<strong>" + fmt(tn) + "</strong> Christmas trains run ") + nearTxt(100) + " this weekend. See the times and tickets."
          : (n === 1 ? "There is <strong>1</strong> Christmas train" : n ? "There are <strong>" + fmt(n) + "</strong> Christmas trains" : "Christmas trains are") + " running this weekend. See if there is a Christmas train available near you.")
        : evs ? (ew >= 3 ? "There are <strong>" + fmt(ew) + "</strong> Christmas events " + nearTxt(+live.er || 25) + " this weekend."
            : "We have " + (n >= 1e3 ? "<strong>" + fmt(Math.floor(n / 1e3) * 1e3) + "+</strong>" : "thousands of") + " Christmas events for you to pick from.")
          : gf ? "See the best Christmas gifts for kids, picked by age from 1 to 10. Trains, books, STEM, art and stocking stuffers."
            : "Join us. Subscribe on YouTube and open your Advent calendar door for today.")
      + '</span><div class="rtn-b"><a class="rtn-g rtn-tr" href="' + (tr ? TRAINS + utm + "trains" : evs ? EVENTS + utm + "events" : gf ? GIFTS + utm + "gifts" : "/christmas-eve-tracker" + utm + "countdown")
      + '" data-s="' + (tr ? "See trains" : evs ? "See events" : gf ? "See gifts" : "Join") + '" aria-label="' + bl + '">' + bl + '</a><button type="button" class="rtn-n rtn-l">Not now</button></div>';
    ev("live_bell_" + how + "_view", tr ? { trains: tn || n, via: via } : evs ? { events: ew >= 3 ? ew : n, via: via } : { via: via });
  }
  // nothing else in the way: no pop-up, video player or dialog on screen
  function busy() {
    return [].some.call(D.querySelectorAll('.rtl,.rgm,#rxp.on,[aria-modal="true"],[role="dialog"],[data-rtl-hold]'), function (el) {
      if (el.hasAttribute("data-rtl-hold")) return !0;
      var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return r.width > 40 && r.height > 40 && r.bottom > 0 && r.top < W.innerHeight && cs.visibility !== "hidden" && +cs.opacity > .1;
    });
  }
  // The bell rings again and says it (its label, for a moment). Dec 18 2026 (Matt: "update the bell to not auto open on
  // the site"): the card no longer opens by itself. The follow-up waits in the bell (pend), and the next press on the bell
  // opens that card, in full. It waits for a video to be closed.
  function ring(tries) {
    if (gone || !next) return;
    var ae = D.activeElement;   // never while the visitor is typing (the hubs' own search boxes)
    if (isOpen || D.hidden || busy() || (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) { if ((tries || 0) < 180) setTimeout(function () { ring((tries || 0) + 1); }, 1e3); else endNext(); return; }
    var tip = wrap.querySelector(".rtb-tip");
    tip.textContent = STEPS[next][2]; pend = next;
    wrap.classList.remove("ring"); void wrap.offsetWidth; wrap.classList.add("ring", "tip");
    if (via === "auto") {   // one automatic ring per visit, and each follow-up rung by itself twice at most
      mark("rtl-bell-au", "1");
      try { var c = JSON.parse(get("rtl-bell-c") || "{}"); c[next] = (c[next] || 0) + 1; set("rtl-bell-c", JSON.stringify(c)); } catch (e) {}
    }
    ev("live_bell_" + next + "_shake", { via: via });
    loadLive(function () {
      setTimeout(function () { if (!isOpen) { wrap.classList.remove("tip"); tip.textContent = tipText(); } }, 5e3);
    });
  }
  function endNext() { next = ""; }
  // Dec 9 2026 (Matt: "show follow-up cards to everyone, once per visit"): on the four hubs (Christmas Live, trains,
  // events, gifts), a visitor who did not come through the bell also gets one follow-up, the next section after that hub
  // in the chain's order (trains, events, gifts, countdown) that they have not seen yet. One
  // automatic card per visit (sessionStorage rtl-bell-au, shared with the invite), and each card by itself twice at most.
  function autoNext() {
    var order = { l: ["trains", "events", "gifts", "countdown"], t: ["events", "gifts", "countdown"], e: ["gifts", "countdown", "trains"], g: ["countdown", "trains", "events"] }[PATH === LIVE ? "l" : PATH === TRAINS ? "t" : PATH === EVENTS ? "e" : PATH === GIFTS ? "g" : ""],
      to = { trains: "t", events: "e", gifts: "g", countdown: "c" }, c = {}, i;
    try { if (!order || SS.getItem("rtl-bell-au")) return ""; c = JSON.parse(get("rtl-bell-c") || "{}"); } catch (e) { return ""; }
    for (i = 0; i < order.length; i++) if (vis.indexOf(to[order[i]]) < 0 && !(c[order[i]] >= 2)) return order[i];
    return "";
  }
  // Today's numbers and the three newest videos come from the Worker (/rtt/bell-live.json, kept 10 minutes), asked for
  // only when the card opens. Until they arrive the card holds their place; if they do not, it carries on without them.
  // "More than 700 cities" is the line without them: a floor (760 cities on the globe, in 54 countries, on Dec 8).
  function fmt(n) { try { return Number(n).toLocaleString("en-US"); } catch (e) { return String(n); } }
  function numbers() {
    return (!live ? "Videos from Christmas events in more than 700 cities around the world."
      : "<strong>" + fmt(live.v) + "</strong> videos from <strong>" + fmt(live.c) + "</strong> cities"
        + (live.nv && live.where ? ", <strong>" + fmt(live.nv) + "</strong> of them near " + String(live.where).replace(/[&<>"]/g, "") + "." : " in " + fmt(live.n) + " countries.")) + " See what an event is like before you go.";
  }
  function eyebrow() { var n = live && +live.nw || 0; return n > 1 ? "Live: new videos from " + n + " cities today" : "Live: new videos every day"; }
  function videos() {
    if (!live) return "<i></i><i></i><i></i>";
    return live.latest.map(function (x) {
      return '<a href="' + LIVE + "?city=" + encodeURIComponent(x.hub) + '&amp;utm_source=site&amp;utm_medium=notify-invite&amp;utm_campaign=christmas-live"><img src="/rtt/live-thumb/' + x.id + '.webp" alt="" width="240" height="320" decoding="async"><span>' + String(x.city).replace(/[&<>"]/g, "") + "</span></a>";
    }).join("");
  }
  function showLive() {
    var v = card && card.querySelector(".rtn-v"), d = card && card.querySelector(".rtn-d");
    if (!v) return;
    if (!live) return v.remove();
    v.innerHTML = videos(); if (d) d.innerHTML = numbers();
    var e = card.querySelector(".rtn-e"); if (e && !isNext() && e.lastChild) e.lastChild.textContent = eyebrow();
  }
  function loadLive(cb) {
    var fin = function () { showLive(); if (cb) cb(); };
    if (live || asked) return fin();
    asked = 1;
    try { var c = JSON.parse(sessionStorage.getItem("rtl-bell-live") || "null"); if (c && Date.now() - c.t < 6e5) { live = c.d; return fin(); } } catch (e) {}
    if (!W.fetch) return fin();
    fetch("/rtt/bell-live.json").then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok && d.c && d.latest && d.latest.length === 3) { live = d; try { sessionStorage.setItem("rtl-bell-live", JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
      fin();
    }).catch(fin);
  }
  // while the card says "blocked": the moment the visitor allows notifications in the browser, carry on without another press
  function watch() {
    clearInterval(wt);
    if (state() !== "blocked" && !waiting) return;
    wt = setInterval(function () {
      if (!isOpen || gone) return clearInterval(wt);
      var p = Notification.permission, st8 = card.getAttribute("data-state");
      if (p === "granted") {
        clearInterval(wt);
        var go = waiting || ub; waiting = 0;
        if (st8 !== "blocked" && st8 !== "ask") return;
        if (st8 === "blocked" && ub) { mark("rtl-bell-ub"); ev("live_push_invite_unblock", { how: "live" }); }
        ub = 0; fill();
        return go ? turnOn(card.querySelector(".rtn-y")) : void 0;   // only for a visitor who had pressed Turn on notifications
      }
      if (p === "default" && st8 === "blocked") { var w = ub; ub = 0; fill(); waiting = w; }   // unblocked back to "ask": the plain question, and keep watching
    }, 1500);
  }
  function turnOn(y) {
    if (!y || y.disabled) return;
    var source = how === "auto" ? "site_invite" : "site_bell", t0 = Date.now();
    if (Notification.permission === "denied") {   // blocked: the browser would not ask. Show the way back, and wait.
      ev("live_push_invite_click", { source: source, answer: "blocked" });
      ub = 1; fill(); watch();
      return;
    }
    y.disabled = !0; ev("live_push_invite_click", { source: source });
    say("Press Allow when your browser asks. If nothing appears, look for a bell icon at the end of the address bar, click it and choose Allow.");
    subscribe(source).then(function () {
      say("Notifications are on, and we just sent one to this browser so you can see it. If it does not show, check that your browser may show notifications in your device's settings. The next one comes at 6:00 pm.");
      var b = card.querySelector(".rtn-b:last-child");
      if (b) b.innerHTML = "";   // the gold Watch Christmas Live button stays, above
      // Dec 9 (Matt: "never auto close it"): the card stays until the visitor closes it with the x
    }, function (e) {
      var perm = "default", step = e && e.step || "", name = e && e.name || ""; try { perm = Notification.permission; } catch (x) {}
      ev("live_push_invite_fail", { source: source, step: step, error: (name + " " + (e && e.message || "")).slice(0, 80), permission: perm });
      if (perm === "denied") { ub = 1; fill(); watch(); return; }
      y.disabled = !1;
      if (step === "permission") {
        // no answer from the browser. Within a second or two it was the browser, not the visitor: Chrome hid the question.
        say((Date.now() - t0 < 1500 ? "Your browser hid the question." : "Your browser has not allowed notifications yet.") + " Look for a bell icon at the end of the address bar, click it and choose Allow. This card carries on by itself when you do. Or press Turn on notifications again.");
        waiting = 1; watch();
      } else if (step === "push") {
        say(name === "NotAllowedError" ? "This window cannot take notifications (a private window cannot). Open the site in a normal window and press the bell there." : "Your browser could not reach its notification service. Check your connection and press Turn on notifications again.");
      } else {
        say("We could not finish turning notifications on. Please press Turn on notifications again.");
      }
    });
  }
  function open(by, full) {
    if (gone) return;
    if (!card) {
      card = D.createElement("div");
      card.className = "rtn"; card.id = "rtb-card";
      card.setAttribute("role", "region"); card.setAttribute("aria-label", "Christmas Live notifications");
      card.addEventListener("click", onCard);
      // a phone: a swipe down on the sheet closes it
      var y0 = null, opt = { passive: !0 };
      card.addEventListener("touchstart", function (e) { y0 = card.scrollTop <= 0 && W.innerWidth < 760 && !tpOn ? e.touches[0].clientY : null; }, opt);   // (not when the card hangs from the header: there a swipe scrolls it)
      card.addEventListener("touchmove", function (e) { var dy = y0 === null ? 0 : e.touches[0].clientY - y0; if (dy > 0) { card.style.transition = "none"; card.style.transform = "translateY(" + dy + "px)"; } }, opt);
      card.addEventListener("touchend", function (e) { if (y0 === null) return; var dy = e.changedTouches[0].clientY - y0; y0 = null; card.style.transition = card.style.transform = ""; if (dy > 70) close("swipe"); }, opt);
      wrap.appendChild(card);
    }
    how = by; ub = 0; fill(); setTimeout(fit, 380); setTimeout(fit, 1800);
    // a press on the bell is the visitor reading it: no badge and no opening by itself for a while. A card that opened by
    // itself leaves the badge. On a phone that card is short (card.mini): the title and the buttons, not half the screen.
    if (by === "bell" || full) { set("rtl-bell-s", String(Date.now())); set("rtl-bell-t", String(Date.now())); badge(0); }
    card.classList.toggle("mini", by !== "bell" && !full);
    // never taller than the room above whatever is pinned to the bottom of the screen
    try { var wr = wrap.getBoundingClientRect(); card.style.maxHeight = Math.max(240, (head ? W.innerHeight - wr.bottom - 12 : W.innerWidth < 760 ? wr.bottom : wr.top - 10) - 12) + "px"; } catch (e) {}
    loadLive();
    isOpen = !0; wrap.classList.remove("tip"); wrap.classList.add("seen");
    var tp = wrap.querySelector(".rtb-tip"); if (tp) tp.textContent = tipText();   // the bell's own label again
    watch();
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (isOpen) wrap.classList.add("open"); }); });
    bell.setAttribute("aria-expanded", "true");
  }
  // On a phone the card must not run under something else pinned to the screen: Mediavine's small video player sits
  // over the bottom left and covered the videos and the last line. The card ends just above the first thing that is
  // over it (it scrolls inside), unless that would leave it under 200px.
  function fit() {
    if (!card || !isOpen || !tpOn) return;
    card.style.removeProperty("max-height");
    var r = card.getBoundingClientRect(), y, f, el, to = 0;
    for (y = r.top + 200; y < r.bottom - 4 && !to; y += 12) for (f = 1; f < 8; f += 3) { el = D.elementFromPoint(r.left + r.width * f / 8, y); if (el && !wrap.contains(el)) to = y; }
    if (to > r.top + 200) card.style.setProperty("max-height", Math.round(to - r.top - 10) + "px", "important");
  }
  function close(method) {
    if (!isOpen) return;
    isOpen = !1; wrap.classList.remove("open"); bell.setAttribute("aria-expanded", "false");
    point();
    if (method) ev(isNext() ? "live_bell_" + how + "_close" : "live_push_invite_close", { method: method });
    if (isNext()) { how = ""; endNext(); }
    if (!nav && done()) { nav = 1; label(); }
  }
  function onCard(e) {
    var t = e.target, c;
    if (t.closest(".rtn-x")) { close("x"); bell.focus(); return; }
    card.classList.remove("mini");
    if ((c = t.closest("a.rtn-bk"))) return ev("giftpop_click", { placement: "bell_book", destination: c.getAttribute("data-book"), store: "amazon", link_url: c.href, popup_name: "christmas_book_gift" });
    if (t.closest(".rtn-l")) return close("not_now");
    if (t.closest("a.rtn-tr")) {
      // on to the next page of the chain: the trains card leaves the events card's mark, the events card the gifts
      // card's, the gifts card the countdown's
      if (AFTER[how]) mark(STEPS[AFTER[how]][1], "1");
      return ev("live_bell_" + how + "_click", how === "trains" ? { trains: live && +live.t || 0 } : how === "events" ? { events: live && +live.e || 0 } : {});
    }
    if (t.closest(".rtn-k")) { ev("live_push_bell_calendar", { calendar: "open" }); return fill(!0); }
    if (t.closest(".rtn-n")) {
      // Dec 9 2026 (Matt: "when the user says no thanks to notifications do not close the tool tip, keep it open and just
      // drop the notification part so we can keep them navigating from it ... add an x to close it if they want, never
      // auto close it"). "No thanks" still means no more asking (rtl-bell-off: the card never opens by itself again and
      // the bell is not loaded on later pages), but the card stays open on this page without the notification line and
      // buttons: the videos, the numbers and the gold Watch Christmas Live. The x closes it; the bell stays on this page
      // and opens the same card.
      set("rtl-bell-off", "1"); ev("live_push_invite_close", { method: "no_thanks" });
      nav = 1; waiting = ub = 0; clearInterval(wt); mark("rtl-bell-ub"); label();
      fill(); loadLive();
      return;
    }
    if ((c = t.closest("a.rtn-c"))) {
      set("rg-rem", "1"); ev("live_push_bell_calendar", { calendar: c.getAttribute("data-cal") });
      say("Save the event in your calendar and you are set. See you at 6:00 pm.");
      return;   // no closing by itself: the x closes it
    }
    if ((c = t.closest("b a,a.rtn-w,.rtn-v a"))) { mark("rtl-bell-go", "1"); set("rtl-bell-s", String(Date.now())); badge(0); }
    if (c) return ev("live_push_invite_globe_click", { link: /rtn-w/.test(c.className) ? "watch_now" : c.parentNode.className === "rtn-v" ? "video" : "title" });
    turnOn(t.closest(".rtn-y"));
  }

  bell.addEventListener("click", function () {
    if (isOpen) return close("bell");
    ev("live_push_bell_click", { state: nav ? "nav" : state() });
    if (pend) { var p = pend; pend = ""; return open(p, 1); }   // the follow-up the bell rang for
    open("bell");
  });
  // Dec 19 2026: on a phone the card hangs from the bell in the header, so a tap anywhere outside it puts it away, as
  // people expect of a menu. (The sheet it used to be was closed with a swipe down.)
  D.addEventListener("click", function (e) { if (isOpen && tpOn && !gone && !wrap.contains(e.target)) close("outside"); }, !0);
  // a tap on an ad never reaches the page (the ad is its own frame): the page losing focus to a frame is the sign
  W.addEventListener("blur", function () { setTimeout(function () { var a = D.activeElement; if (isOpen && tpOn && !gone && a && a.tagName === "IFRAME" && !wrap.contains(a)) close("outside"); }, 0); });
  D.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && isOpen && !gone) { close("esc"); bell.focus(); }
  });
  // Dec 9 2026 (Matt, asked whether the phone menu should have a "Get notifications" button under its Christmas Live
  // card: "yes"). That button (src/menu.js) closes the menu and sends rtl-bell-open; the card opens as for a press on
  // the bell, once the menu is out of the way (the bell is hidden while the menu is open).
  D.addEventListener("rtl-bell-open", function () {
    var n = 0, go = function () {
      if (gone) return;
      if (D.body.classList.contains("header--menu-open") && ++n < 20) return void setTimeout(go, 100);
      if (isOpen && how === "bell") return;
      ev("live_push_bell_click", { state: nav ? "nav" : state(), from: "menu" });
      open("bell");
    };
    go();
  });

  // Dec 9 2026 (Matt: "on first visit when the bell rings i want there to be an animation that goes across the screen
  // like santas sleigh flying across the screen (on any page to the bell in its direction) on desktop only to point the
  // users eyes to it ... not make it super heavy"). Once per visitor, on a computer with a mouse: the sleigh comes in
  // from the far side of the screen, dips and climbs, shrinks into the bell, and the bell rings. It is the drawing above
  // moved by the browser's own animation (one element, transform and opacity only), and it is gone three seconds later.
  // Not for reduced motion, not while a video or dialog is open, not on the follow-up pages.
  function fly() {
    try {
      if (get("rtl-bell-fly") || next || gone || isOpen || D.hidden || W.innerWidth < 800 || !wrap.animate || !matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches || busy()) return;
      var r = bell.getBoundingClientRect(), vw = W.innerWidth, x1 = r.left + r.width / 2, y1 = r.top + r.height / 2, dir = x1 > vw / 2 ? 1 : -1,
        x0 = dir > 0 ? -260 : vw + 260, y0 = Math.max(140, Math.min(W.innerHeight * .55, 460)), kf = [], i, t, x, y, px, py, a, k;
      if (!r.width) return;
      set("rtl-bell-fly", "1");
      var s = D.createElement("div"); s.className = "rtb-fly"; s.setAttribute("aria-hidden", "true"); s.innerHTML = SLEIGH;
      for (i = 0; i <= 8; i++) {
        t = i / 8; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t * t - Math.sin(t * Math.PI * 2) * 46 * (1 - t);
        a = i ? Math.max(-24, Math.min(24, Math.atan2(y - py, (x - px) * dir) * 57.3)) : 0; k = t > .75 ? 1 - (t - .75) * 2.8 : 1;
        kf.push({ transform: "translate(" + Math.round(x) + "px," + Math.round(y) + "px) translate(-50%,-50%) rotate(" + Math.round(a * dir) + "deg) scale(" + dir * k + "," + k + ")", opacity: t === 1 ? 0 : 1 });
        px = x; py = y;
      }
      D.body.appendChild(s);
      ev("live_push_bell_sleigh");
      s.animate(kf, { duration: 3200, easing: "cubic-bezier(.45,.05,.35,1)", fill: "both" }).onfinish = function () {
        s.remove();
        if (!gone && !isOpen) { wrap.classList.remove("ring"); void wrap.offsetWidth; wrap.classList.add("ring"); }
      };
    } catch (e) {}
  }
  function start() {
    if (W.__rtlBell || !D.body) return;
    W.__rtlBell = 1;
    D.head.appendChild(st); D.body.appendChild(wrap); label();
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add("in"); }); });
    // A reason to press it again (Dec 9): a visitor who has been here before (first seen more than six hours ago) and has
    // not opened the card in the last six hours gets the count of cities with new videos today on the bell. That is the
    // one case where the numbers are asked for before the card opens; a first visit still asks for nothing.
    var first = +get("rtl-bell-f") || 0, unread = now - (+get("rtl-bell-s") || 0) > 216e5;
    if (unread) badge(1);
    if (!first) set("rtl-bell-f", String(now));
    else if (now - first > 216e5 && unread) setTimeout(function () { loadLive(function () { if (live && live.nw > 0 && nwN && !gone) badge(+live.nw, 1); }); }, 1500);
    // Look every second for the first half minute, then every 3 seconds. (Dec 8: the plan bar arrives after the bell on a
    // phone, and with a look every 5 seconds the bell could sit behind it for that long.)
    setTimeout(fly, 900);
    var looks = 0;
    (function look() { if (gone) return; lift(); tick = setTimeout(look, ++looks < 30 ? 1e3 : 3e3); })();
    W.addEventListener("resize", soon);
    // straight away, not at the next look: an ad (or a bar, or the cookie line) added to the page; the anchor ad's height,
    // which the site's own watcher writes to <html> as --rtt-anch every half second; a layer opening or closing (classes
    // on <html> and <body>); and each anchor ad itself (anchorTop)
    if (MO) { MO.observe(D.body, { childList: !0, attributes: !0, attributeFilter: ["class"] }); MO.observe(H, { attributes: !0, attributeFilter: ["style", "class"] }); }
    var sc = 0; W.addEventListener("scroll", function () { if ((head || tpOn) && !sc) sc = requestAnimationFrame(function () { sc = 0; if (tpOn) topMode(); else inHeader(1); }); }, { passive: !0 });
    var pv = 1;
    try {
      pv = (+sessionStorage.getItem("rtl-bell-pv") || 0) + 1; sessionStorage.setItem("rtl-bell-pv", String(pv));
      // say what the bell is once per visit, for phones where there is nothing to hover
      if (pv === 1) { setTimeout(function () { if (!isOpen && !gone && !(head && !wrap.classList.contains("ic"))) wrap.classList.add("tip"); }, 900); setTimeout(function () { wrap.classList.remove("tip"); }, 7e3); }
    } catch (e) {}

    // the invite: the card opens by itself at most twice, three days apart, once the visitor has settled in.
    // It only shows the card. The browser's question still waits for a press on "Turn on notifications".
    // five seconds into the Christmas Live page (the script itself arrives a few seconds in)
    // Allowed in the browser's settings with a page reload on the way (Chrome asks for one): carry on from there.
    var back = 0; try { back = SS.getItem("rtl-bell-ub") && canPush && Notification.permission !== "denied"; } catch (e) {}
    if (back) {
      mark("rtl-bell-ub");
      if (!next) setTimeout(function () {
        if (gone || isOpen || done()) return;
        ev("live_push_invite_unblock", { how: "reload" });
        open("bell");
        if (Notification.permission === "granted") turnOn(card.querySelector(".rtn-y"));
      }, 700);
    }
    // the follow-ups: five seconds into the Christmas Live page, ten into the trains hub (the script itself arrives a few seconds in)
    if (next) return void setTimeout(ring, Math.max(1500, (next === "trains" ? 5e3 : 1e4) - performance.now()));
    // (Superseded Dec 18 2026: it now shakes and shows its label instead of opening.) Dec 9 2026 (Matt: "the new version does not auto open the tool tip. make it auto open it so they can see it and
    // they can close it if they want"). The bell's own card opens by itself for every visitor, about two seconds after
    // the bell arrives (after the sleigh has landed, where it flies), at most once every twelve hours (rtl-bell-t; a
    // press on the bell counts too). It waits while a video or dialog is open or the visitor is typing. This replaces
    // the invite, which only opened for a visitor who could still be asked about notifications, twenty seconds into a
    // third page. On a page where it opens, no follow-up card opens by itself as well.
    // Dec 18 2026 (Matt, after a phone audit of Christmas Live: "turn live new views strip, share with afmily, and ge
    // tbook off this page only"): on Christmas Live itself nothing of the bell's opens by itself. The card told people
    // to "Watch Christmas happen in real time on Christmas Live" while they were on it, and on a phone it floated over
    // the page until closed. The bell in the header and Remind me every day under the globe still open it by hand.
    if (PATH === LIVE) return;
    if (now - (+get("rtl-bell-t") || 0) < 432e5) {
      // a follow-up for a visitor who did not come through the bell, ten seconds in
      var au = autoNext();
      if (au) { next = au; via = "auto"; setTimeout(ring, Math.max(1500, 1e4 - performance.now())); }
      return;
    }
    var tries = 0, t0 = Date.now(), poll = setInterval(function () {
      if (gone || isOpen || Date.now() - (+get("rtl-bell-t") || 0) < 432e5 || ++tries > 120) return clearInterval(poll);   // (pressed by hand meanwhile: seen)
      var a = D.activeElement;
      if (Date.now() - t0 < 1800 || D.hidden || busy() || D.querySelector(".rtb-fly") || /google_vignette/.test(location.hash) || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
      clearInterval(poll);
      set("rtl-bell-n", String((+get("rtl-bell-n") || 0) + 1)); set("rtl-bell-t", String(Date.now()));
      // Dec 18 2026 (Matt: "not auto open ... just have it shake"): the bell rings and says what it is; no card
      ev("live_bell_shake", { placement: "site_invite", state: nav ? "nav" : state() });
      wrap.classList.remove("ring"); void wrap.offsetWidth; wrap.classList.add("ring", "tip");
      setTimeout(function () { wrap.classList.remove("tip"); }, 5e3);
    }, 500);
  }
  start();
})();
