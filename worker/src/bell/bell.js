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
  if (done()) return;

  var PUSH = "https://rally-push.billowing-wave-c5de.workers.dev",
    LIVE = "/christmas-live-around-the-world",
    // the bell in its Santa hat: on the button and in the card's circle (Dec 8, Matt: "replace the image of rally with the bell")
    ICON = '<svg viewBox="-2 -8 28 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></g><g transform="rotate(-10 12 4)"><path d="M6.3 4.6C7-2.6 12.4-6.6 17.4-4.6c3.4 1.4 4.8 4.9 5 8l-2.7.2c-.3-2.2-1.3-3.3-2.8-3.1 1 1.6 1.4 3.1 1.3 4.6z" fill="#e63946"/><rect x="4.6" y="3.4" width="14.8" height="4" rx="2" fill="#fff"/><circle cx="21.3" cy="4.2" r="2.2" fill="#fff"/></g></svg>',
    TIP = "Get Christmas Live notifications",
    ua = navigator.userAgent,
    canPush = "serviceWorker" in navigator && "PushManager" in W && "Notification" in W,
    ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    app = !1;
  try { app = !!navigator.standalone || matchMedia("(display-mode: standalone)").matches; } catch (e) {}
  var ev = function (name, p) { try { W.gtag && W.gtag("event", name, Object.assign({ placement: "site_bell" }, p || {})); } catch (e) {} },
    u8 = function (b) { for (var r = atob((b + "===".slice((b.length + 3) % 4)).replace(/-/g, "+").replace(/_/g, "/")), a = new Uint8Array(r.length), i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; };

  // the browser's own question comes only from here, and this only runs from a press on "Turn on notifications"
  function subscribe(source) {
    return new Promise(function (ok, no) {
      try { var r = Notification.requestPermission(ok); r && r.then && r.then(ok, no); } catch (e) { no(e); }
    }).then(function (perm) {
      ev("live_push_invite_answer", { answer: perm, source: source });
      if (perm !== "granted") throw new Error(perm);
      return navigator.serviceWorker.register("/rtl-sw.js");
    }).then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
      return fetch(PUSH + "/key").then(function (r) { return r.json(); }).then(function (k) {
        return reg.pushManager.subscribe({ userVisibleOnly: !0, applicationServerKey: u8(k.key) });
      });
    }).then(function (sub) {
      return fetch(PUSH + "/sub", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint, tzo: new Date().getTimezoneOffset(), lang: (H.lang || "en").slice(0, 2) }) });
    }).then(function (r) {
      if (!r.ok) throw new Error("save");
      set("rg-push", "1");
      ev("live_push_invite_on", { source: source }); ev("live_notifications_on", { source: source });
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
    + ".rtn{position:absolute;left:0;bottom:62px;box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;width:372px;max-width:calc(100vw - 32px);max-height:calc(100vh - 110px);overflow:auto;padding:14px 40px 14px 14px;border-radius:18px;background:radial-gradient(ellipse at 20% 0,#1d3470," + NAVY + " 70%);border:1px solid " + GOLD + ";box-shadow:0 18px 44px rgba(0,0,0,.45);color:#fff;text-align:left;transform:translateY(16px);opacity:0;visibility:hidden;transition:transform .4s cubic-bezier(.2,1.2,.3,1),opacity .3s,visibility 0s .4s}"
    + ".rtb.open .rtn{transform:none;opacity:1;visibility:visible;transition:transform .4s cubic-bezier(.2,1.2,.3,1),opacity .3s}"
    + ".rtn-i{flex:none;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;border:1px solid " + GOLD + ";background:radial-gradient(ellipse at 30% 0,#2c4c96,#14234c 80%);color:" + GOLD + "}"
    + ".rtn-i svg{width:29px;height:33px;margin-top:-4px;overflow:visible}"
    + ".rtn b{display:block;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;line-height:1.25;color:#fff}"
    + ".rtn b a{color:" + GOLD + "!important;text-decoration:none!important;font-style:italic}"
    + ".rtn-t{display:block;margin:6px 0 10px;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,.86)}"
    + ".rtn-b{display:flex;flex-wrap:wrap;gap:8px}"
    + ".rtn button{margin:0;font:inherit;cursor:pointer;-webkit-appearance:none;appearance:none}"
    + ".rtn-y{min-height:44px;padding:0 16px;border:0;border-radius:999px;background:" + GOLD + ";color:" + NAVY + ";font-weight:900;font-size:14px}"
    + ".rtn-y:disabled{opacity:.6;cursor:default}"
    + ".rtn-n{min-height:44px;padding:0 10px;border:0;background:none;color:rgba(255,255,255,.8);font-weight:700;font-size:13.5px;text-align:left;text-decoration:underline}"
    + ".rtn-d{display:block;margin:5px 0 0;font-size:13.5px;line-height:1.45;color:#fff}"
    + "a.rtn-c,a.rtn-w{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);color:#fff!important;font-weight:800;font-size:13.5px;text-decoration:none!important}"
    + ".rtn-x{position:absolute;top:0;right:0;width:44px;height:44px;padding:0;border:0;background:none;color:#fff;font-size:20px;line-height:44px}"
    + "@media (max-width:759px){.rtb{left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px))}.rtn{max-width:calc(100vw - 20px)}}"
    // phones and tablets (Matt, Dec 8: "it pulses and looks like it is shaking on mobile so they want to click it"): a bigger
    // bell that shakes every few seconds inside a gold ring that keeps pulsing, until the bell has been pressed once on this page
    + "@keyframes rtb-shake{0%,32%,100%{transform:rotate(0)}4%{transform:rotate(20deg)}9%{transform:rotate(-18deg)}14%{transform:rotate(14deg)}19%{transform:rotate(-10deg)}24%{transform:rotate(6deg)}28%{transform:rotate(-3deg)}}"
    + "@keyframes rtb-pulse{0%{transform:scale(1);opacity:.85}80%,100%{transform:scale(1.75);opacity:0}}"
    + "@media (max-width:759px),(hover:none){.rtb,.rtb-b{width:58px;height:58px}.rtb-tip{left:68px}.rtn{bottom:68px}.rtb-b svg{width:37px;height:42px}"
    + ".rtb-b:before{content:'';position:absolute;top:-1px;right:-1px;bottom:-1px;left:-1px;border-radius:50%;border:2px solid " + GOLD + ";opacity:0;pointer-events:none}"
    + ".rtb.in:not(.seen) .rtb-b:before{animation:rtb-pulse 1.9s ease-out 1s infinite}"
    + ".rtb.in:not(.seen) .rtb-b svg{animation:rtb-shake 3.4s ease-in-out 1s infinite}}"
    + "@media (prefers-reduced-motion:reduce){.rtb,.rtn,.rtb-tip{transition:none!important}.rtb.in .rtb-b svg,.rtb.in .rtb-b:before{animation:none!important}}"
    // out of the way of the Christmas Live pop-up and the open phone menu; never on the kids view or on paper
    + "html:has(.rtl.in) .rtb,body.header--menu-open .rtb{opacity:0!important;pointer-events:none!important}"
    + "html.rtt-kids-mode .rtb{display:none!important}@media print{.rtb{display:none}}";

  var wrap = D.createElement("div");
  wrap.className = "rtb";
  wrap.innerHTML = '<button type="button" class="rtb-b" aria-label="' + TIP + '" aria-expanded="false" aria-controls="rtb-card">' + ICON + '</button><span class="rtb-tip" aria-hidden="true">' + TIP + "</span>";
  var bell = wrap.firstChild, card = null, isOpen = !1, gone = !1, how = "", tick = 0, wt = 0;

  // sit just above anything else pinned to the bottom of the screen (a sticky ad, the plan bar)
  function lift() {
    if (gone || D.hidden) return;
    if (done() && !isOpen) return leave();   // turned on from the Christmas Live page's own button
    try {
      wrap.style.pointerEvents = "none";
      for (var hh = W.innerHeight, br = wrap.getBoundingClientRect(), base = W.innerWidth < 760 ? 10 : 16, b = base, k = 0; k < 4; k++) {
        var top = null;
        // the bell's own box, plus the very bottom edge on the first pass. (Dec 8: the first pass only looked at the edge,
        // so a pill floating 10px above it, the owner's "Ads off" note, sat on top of the bell.)
        [hh - b - 8, hh - b - br.height * .35, hh - b - br.height * .7, hh - b - br.height + 8].concat(k ? [] : [hh - 6]).forEach(function (y) {
          [br.left + 12, br.left + 26, br.right - 12].forEach(function (x) {
            for (var pin = null, n = D.elementFromPoint(x, y); n && n !== D.body && n !== H; n = n.parentElement) if (getComputedStyle(n).position === "fixed" && !wrap.contains(n)) pin = n;
            var r = pin && pin.getBoundingClientRect();
            if (r && r.height < hh * .45 && r.top > hh * .25 && (top === null || r.top < top)) top = r.top;
          });
        });
        if (top === null) break;
        b = Math.round(hh - top + 10);
      }
      wrap.style.bottom = b === base ? "" : b + "px";
    } catch (e) {}
    wrap.style.pointerEvents = "";
  }

  function state() { return !canPush ? "nopush" : Notification.permission === "denied" ? "blocked" : "ask"; }
  function say(msg) { var t = card.querySelector(".rtn-t"); if (t) t.textContent = msg; }
  // where the browser is blocking notifications: how to allow them again, in that browser's own words
  function unblock() {
    return ios ? "open the Settings app, tap Notifications, choose Christmas Live and allow notifications"
      : /Firefox/.test(ua) ? "click the icon at the left of the address bar and clear the blocked Notifications permission"
        : /Safari/.test(ua) && !/Chrom|Edg|Android/.test(ua) ? "open the Safari menu, choose Settings, then Websites, then Notifications, and set this site to Allow"
          : /Android/.test(ua) ? "tap the icon at the left of the address bar, then Permissions, then Notifications, and turn them on"
            : "click the icon at the left of the address bar, choose Site settings, and set Notifications to Allow";
  }
  // The card is about notifications in the visitor's own browser in every state (Matt, Dec 8: "i want this to be for
  // notifications in their browsers, not just google calendar"). The calendar reminder is one press away, never the first thing.
  function fill(calendar) {
    var s = state(), text, btns, on = '<button type="button" class="rtn-y">Turn on notifications</button>',
      alt = '<button type="button" class="rtn-n rtn-k">Calendar reminder instead</button>';
    if (calendar) {
      text = "Save a reminder in your calendar. It comes every day at 6:00 pm until Christmas Day.";
      btns = cal();
    } else if (s === "ask") {
      text = "Get one notification a day through Dec 25, when new videos arrive." + (Notification.permission === "granted" ? "" : " Your browser will ask you to allow it.");
      btns = on;
    } else if (s === "blocked") {
      text = "Your browser is blocking notifications from this site. To allow them, " + unblock() + ". Then press Turn on notifications.";
      btns = on + alt;
    } else {
      text = ios && !app ? "On iPhone and iPad, notifications work from your Home Screen. In Safari, open Christmas Live, tap Share, then Add to Home Screen. Open it from your Home Screen and press the bell."
        : "This browser cannot show notifications from websites. Open this page in Chrome, Edge, Firefox or Safari to turn them on.";
      btns = alt;
    }
    // What Christmas Live is, and a way to it, on every card (Matt, Dec 8: "make this notification more descriptive of what
    // christmas live is and link to it so it drives them to the page"). "More than 900 cities" is a floor: on Dec 8 the
    // globe had videos from 922 cities in 54 countries (rally-social /api/globe), and it grows every day.
    var go = LIVE + "?utm_source=site&amp;utm_medium=notify-invite&amp;utm_campaign=christmas-live", onLive = !location.pathname.indexOf(LIVE);
    card.setAttribute("data-state", calendar ? "calendar" : s);
    card.innerHTML = '<span class="rtn-i" aria-hidden="true">' + ICON + '</span><div><b>Watch Christmas happen in real time on <a href="' + go + '">Christmas Live</a></b>'
      + (calendar ? "" : '<span class="rtn-d">Videos from Christmas events in more than 900 cities around the world. See what an event is like before you go.</span>')
      + '<span class="rtn-t" aria-live="polite">' + text + '</span><div class="rtn-b">' + btns
      + (calendar || onLive ? "" : '<a class="rtn-w" href="' + go + '">Watch now</a>')
      + '<button type="button" class="rtn-n">No thanks</button></div></div><button type="button" class="rtn-x" aria-label="Close">&times;</button>';
  }
  // while the card says "blocked": the moment the visitor allows notifications in the browser, carry on without another press
  function watch() {
    clearInterval(wt);
    if (state() !== "blocked") return;
    wt = setInterval(function () {
      if (!isOpen || gone) return clearInterval(wt);
      if (Notification.permission === "denied") return;
      clearInterval(wt);
      if (card.getAttribute("data-state") === "calendar") return;
      fill();
      if (Notification.permission === "granted") turnOn(card.querySelector(".rtn-y"));
    }, 1500);
  }
  function turnOn(y) {
    if (!y || y.disabled) return;
    var source = how === "auto" ? "site_invite" : "site_bell";
    if (Notification.permission === "denied") {   // still blocked: the browser would not ask
      ev("live_push_invite_click", { source: source, answer: "still_blocked" });
      say("Notifications are still blocked. To allow them, " + unblock() + ". Then press Turn on notifications again.");
      return;
    }
    y.disabled = !0; ev("live_push_invite_click", { source: source });
    say("Press Allow when your browser asks. If nothing appears, look for a bell icon in the address bar and choose Allow.");
    subscribe(source).then(function () {
      say("Notifications are on. See you at 6:00 pm for today's new videos.");
      var b = card.querySelector(".rtn-b"); if (b) b.remove();
      setTimeout(leave, 4500);
    }, function () {
      var perm = "default"; try { perm = Notification.permission; } catch (x) {}
      if (perm === "denied") { fill(); watch(); return; }
      y.disabled = !1;
      say(perm === "granted" ? "That did not save. Please press Turn on notifications again." : "Your browser has not allowed notifications yet. If it did not ask, look for a bell icon in the address bar and choose Allow, or press Turn on notifications again.");
    });
  }
  function open(by) {
    if (gone) return;
    if (!card) {
      card = D.createElement("div");
      card.className = "rtn"; card.id = "rtb-card";
      card.setAttribute("role", "region"); card.setAttribute("aria-label", "Christmas Live notifications");
      card.addEventListener("click", onCard);
      wrap.appendChild(card);
    }
    how = by; fill();
    isOpen = !0; wrap.classList.remove("tip"); wrap.classList.add("seen");
    watch();
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (isOpen) wrap.classList.add("open"); }); });
    bell.setAttribute("aria-expanded", "true");
  }
  function close(method) {
    if (!isOpen) return;
    isOpen = !1; wrap.classList.remove("open"); bell.setAttribute("aria-expanded", "false");
    if (method) ev("live_push_invite_close", { method: method });
  }
  function leave() {
    if (gone) return;
    gone = !0; close(); wrap.classList.remove("in"); clearTimeout(tick); clearInterval(wt);
    setTimeout(function () { wrap.remove(); }, 500);
  }
  function onCard(e) {
    var t = e.target, c;
    if (t.closest(".rtn-x")) { close("x"); bell.focus(); return; }
    if (t.closest(".rtn-k")) { ev("live_push_bell_calendar", { calendar: "open" }); return fill(!0); }
    if (t.closest(".rtn-n")) {
      // "No thanks" puts the bell away for good; the Christmas Live page keeps its own reminder button
      set("rtl-bell-off", "1"); ev("live_push_invite_close", { method: "no_thanks" });
      return leave();
    }
    if ((c = t.closest("a.rtn-c"))) {
      set("rg-rem", "1"); ev("live_push_bell_calendar", { calendar: c.getAttribute("data-cal") });
      say("Save the event in your calendar and you are set. See you at 6:00 pm.");
      setTimeout(leave, 6e3);
      return;
    }
    if ((c = t.closest("b a,a.rtn-w"))) return ev("live_push_invite_globe_click", { link: c.className ? "watch_now" : "title" });
    turnOn(t.closest(".rtn-y"));
  }

  bell.addEventListener("click", function () {
    if (isOpen) return close("bell");
    ev("live_push_bell_click", { state: state() });
    open("bell");
  });
  D.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && isOpen && !gone) { close("esc"); bell.focus(); }
  });

  function start() {
    if (W.__rtlBell || !D.body) return;
    W.__rtlBell = 1;
    D.head.appendChild(st); D.body.appendChild(wrap);
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add("in"); }); });
    // Look every second for the first half minute, then every 3 seconds. (Dec 8: the plan bar arrives after the bell on a
    // phone, and with a look every 5 seconds the bell could sit behind it for that long.)
    var looks = 0;
    (function look() { if (gone) return; lift(); tick = setTimeout(look, ++looks < 30 ? 1e3 : 3e3); })();
    W.addEventListener("resize", lift);
    var pv = 1;
    try {
      pv = (+sessionStorage.getItem("rtl-bell-pv") || 0) + 1; sessionStorage.setItem("rtl-bell-pv", String(pv));
      // say what the bell is once per visit, for phones where there is nothing to hover
      if (pv === 1) { setTimeout(function () { if (!isOpen && !gone) wrap.classList.add("tip"); }, 900); setTimeout(function () { wrap.classList.remove("tip"); }, 7e3); }
    } catch (e) {}

    // the invite: the card opens by itself at most twice, three days apart, once the visitor has settled in.
    // It only shows the card. The browser's question still waits for a press on "Turn on notifications".
    try {
      if (!canPush || Notification.permission !== "default") return;
      if (+get("rtl-bell-n") >= 2 || now - (+get("rtl-bell-t") || 0) < 3 * 864e5) return;
      if (location.pathname.indexOf(LIVE) && pv < 3 && !get("rtl-promo-live") && !get("rg-in")) return;
    } catch (e) { return; }
    var lastBusy = 0, tries = 0, poll = setInterval(function () {
      if (gone || isOpen || done()) return clearInterval(poll);
      var busy = [].some.call(D.querySelectorAll('.rtl,.rgm,#rxp.on,[aria-modal="true"],[role="dialog"],[data-rtl-hold]'), function (el) {
        if (el.hasAttribute("data-rtl-hold")) return !0;
        var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        return r.width > 40 && r.height > 40 && r.bottom > 0 && r.top < W.innerHeight && cs.visibility !== "hidden" && +cs.opacity > .1;
      });
      if (busy) { lastBusy = Date.now(); return; }
      if (D.hidden || performance.now() < 2e4 || Date.now() - lastBusy < 2e4) return;
      if (++tries > 90) return clearInterval(poll);
      var a = D.activeElement;
      if (/google_vignette/.test(location.hash) || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
      clearInterval(poll);
      set("rtl-bell-n", String((+get("rtl-bell-n") || 0) + 1)); set("rtl-bell-t", String(Date.now()));
      ev("live_push_invite_view", { placement: "site_invite" });
      open("auto");
    }, 1e3);
  }
  start();
})();
