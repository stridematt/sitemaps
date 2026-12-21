/* The invite group card and the share-link helper (served at /rtt/group.<hash>.js; see index.js for the story).
   Written as plain ES2017 inside String.raw: no backticks and no dollar-brace inside, so the text is the script as is. */
export const GROUP_JS = String.raw`(function(){
"use strict";
if (window.__rgi) return; window.__rgi = 1;
var d = document, w = window, html = d.documentElement, L = null;
try { L = w.localStorage; L.setItem("rgi-t", "1"); L.removeItem("rgi-t"); } catch (e) { L = null; }
var API = "/rtt/group/", PATH = location.pathname.replace(/\/+$/, "") || "/";
/* what kind of page this is: event, guide, train, exp (the experiences page) or gift (no group, see giftCard) */
var S = null;
var KIND = (function () { var s = d.getElementById("rtt-grp0"), k = s && s.getAttribute("data-kind"); if (k) return k;
  return PATH === "/christmas-live-around-the-world" ? "live" : /^\/gift-guides\//.test(PATH) ? "gift" : /^\/christmas-train-rides\//.test(PATH) ? "train" : PATH === "/experiences" ? "exp" : /^\/christmas-events\//.test(PATH) ? "event" : "guide"; })();
var LIVE = KIND === "live";
var GROUPS = KIND !== "gift" && !LIVE;
function phone() { try { return w.matchMedia("(max-width:759px)").matches; } catch (e) { return false; } }
function get(k, def) { try { var v = L && L.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function put(k, v) { try { L && L.setItem(k, JSON.stringify(v)); } catch (e) {} }
function rnd(n) { var a = "abcdefghijkmnpqrstuvwxyz23456789", s = "", c = w.crypto && w.crypto.getRandomValues ? w.crypto.getRandomValues(new Uint8Array(n)) : null; for (var i = 0; i < n; i++) s += a[(c ? c[i] : Math.floor(Math.random() * 256)) % 32]; return s; }
var DEV = get("rgi-dev", ""); if (!/^[a-z0-9]{12,32}$/.test(DEV)) { DEV = rnd(20); put("rgi-dev", DEV); }
/* Dec 15 2026 (Matt: "improve google analytics for share. i want to know exactly what is going on with this feature"):
   every event carries the same five facts, so any report can be cut the same way: the kind of page (inv_kind), who this
   visitor is (inv_role: sender, or friend if they arrived by an invite link), how many shares deep the link was
   (inv_depth: 0 for a sender, 1 for their friend, 2 for a friend of that friend), the group's size when known
   (inv_size) and whether they have said I'm in (inv_joined). */
var T0 = Date.now(), ROLE = "sender", DEPTH = 0;
function secs() { return Math.round((Date.now() - T0) / 1000); }
function ga(n, p) {
  try {
    var o = { inv_kind: KIND, inv_role: ROLE, inv_depth: DEPTH, inv_joined: typeof S === "object" && S && S.mine ? 1 : 0 };
    if (typeof S === "object" && S && S.people && S.people.length) o.inv_size = S.people.length;
    for (var k in (p || {})) o[k] = p[k];
    if (w.gtag) w.gtag("event", n, o);
  } catch (e) {}
}
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function $(s, r) { return (r || d).querySelector(s); }
function api(op, q, body) {
  var u = API + op + (q ? "?" + Object.keys(q).filter(function (k) { return q[k] != null && q[k] !== ""; }).map(function (k) { return k + "=" + encodeURIComponent(q[k]); }).join("&") : "");
  return fetch(u, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" } : { credentials: "same-origin", cache: "no-store" })
    .then(function (r) { return r.json().catch(function () { return { ok: 0 }; }); }).catch(function () { return { ok: 0 }; });
}
function cleanName(s) { var t = String(s || "").trim().split(/[\s,.;:!?\/\\()\[\]{}<>"@#$%^&*+=|~_0-9]+/).filter(Boolean)[0] || ""; t = t.replace(/[^A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff'\u2019-]/g, "").slice(0, 20); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; }
function names(list) { return list.length < 2 ? (list[0] || "") : list.slice(0, -1).join(", ") + " and " + list[list.length - 1]; }

/* ---------- what the page says about itself ---------- */
function pageTitle() {
  if (KIND === "exp") return "a Christmas experience";
  var ev = KIND === "train" ? ldEvent() : null;
  var h = $("main h1") || $("article h1") || $("h1"), t = ev && ev.name ? ev.name : h ? h.textContent : (d.title || "");
  return t.replace(/\s+/g, " ").replace(/\s*\(\s*20\d\d\s*\)\s*$/, "").replace(/\s+(?:for|in)\s+20\d\d\s*$/i, "").replace(/\s*\b20\d\d\b\s*$/, "").replace(/[:,\s]+$/, "").trim().slice(0, 120);
}
function ldEvent() {
  try {
    var ss = d.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < ss.length; i++) {
      var j = JSON.parse(ss[i].textContent), list = [].concat(j && j["@graph"] ? j["@graph"] : j);
      for (var k = 0; k < list.length; k++) { var x = list[k]; if (x && /Event$/.test([].concat(x["@type"] || "").join(" ")) && x.startDate) return x; }
    }
  } catch (e) {}
  return null;
}
function pageEvent() {
  if (KIND !== "event" && KIND !== "train") return null;   /* a guide lists many events: no single date */
  var out = ldEvent();
  if (!out) return null;
  var loc = out.location || {}, place = (Array.isArray(loc) ? loc[0] : loc) || {};
  return { start: String(out.startDate || ""), end: String(out.endDate || ""), place: place.name || "", addr: place.address && (place.address.streetAddress ? [place.address.streetAddress, place.address.addressLocality, place.address.addressRegion].filter(Boolean).join(", ") : typeof place.address === "string" ? place.address : "") || "" };
}
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function dayOf(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ""); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
function when(ev) {
  if (!ev) return ""; var a = dayOf(ev.start), b = dayOf(ev.end);
  if (!a) return ""; var s = MON[a.m - 1] + " " + a.d;
  if (b && (b.y !== a.y || b.m !== a.m || b.d !== a.d)) s += " to " + MON[b.m - 1] + " " + b.d;
  return s;
}

/* ---------- the group id for this page (sender side) ---------- */
function myGroups() { return get("rgi-groups", {}); }
function saveGroup(g, o) { var m = myGroups(); m[g] = Object.assign(m[g] || {}, o, { path: PATH }); put("rgi-groups", m); }
function gForPage() {
  var m = myGroups(), best = null;
  for (var g in m) if (m[g] && m[g].path === PATH && (!best || (m[g].t || 0) > (m[best].t || 0))) best = g;
  if (best) return best;
  var own = get("rgi-own", {}); if (!own[PATH]) { own[PATH] = rnd(10); put("rgi-own", own); }
  return own[PATH];
}
var claimed = {};
function claim(g, name) {
  if (claimed[g]) return; claimed[g] = 1;
  saveGroup(g, { own: 1, t: Date.now(), title: pageTitle() });
  api("claim", null, { g: g, path: PATH, name: name || "", title: pageTitle(), dev: DEV });
}
// Add &g=<id> after #inv=<name> in a link or a message, in plain, encoded and double-encoded form.
function nextDepth(g) { var m = myGroups()[g]; return m && m.d ? Math.min(9, m.d + 1) : 1; }
function addG(s) {
  if (!GROUPS) return s;
  if (typeof s !== "string" || !/inv(=|%3D|%253D)/i.test(s) || /[&]g=|%26g%3D|%2526g%253D/i.test(s)) return s;
  var g = gForPage(), name = "";
  var m = /#inv=([^&\s"'<>#]*)/.exec(s) || /%23inv%3D([^&\s"'%]*(?:%(?!26|20|0A|0D)[0-9A-F]{2}[^&\s"'%]*)*)/i.exec(s);
  try { name = m ? decodeURIComponent(decodeURIComponent(m[1])) : ""; } catch (e) { name = ""; }
  /* a friend passing the link on adds how deep it now is (&d=2, 3 ...); the first sender's links stay as they were */
  var nd = nextDepth(g), dp = nd > 1 ? "&d=" + nd : "", de = nd > 1 ? "%26d%3D" + nd : "", dd = nd > 1 ? "%2526d%253D" + nd : "";
  var t = s.replace(/(#inv=[^&\s"'<>#]*)/g, "$1&g=" + g + dp)
    .replace(/(%23inv%3D(?:(?!%26|%20|%0A|%0D|&|\s|"|')[^])*)/gi, "$1%26g%3D" + g + de)
    .replace(/(%2523inv%253D(?:(?!%2526|%2520|%250A|&|\s|"|')[^])*)/gi, "$1%2526g%253D" + g + dd);
  if (t !== s) claim(g, cleanName(name) || cleanName(($(".ris input") || {}).value));
  return t;
}
function wrapShare() {
  var n = w.navigator;
  if (n.share && !n.share.__rgi) { var s0 = n.share.bind(n), s1 = function (o) { try { if (o) { o = Object.assign({}, o); if (o.url) o.url = addG(o.url); if (o.text) o.text = addG(o.text); } } catch (e) {} ga("invite_share_start", { method: "native" }); return s0(o).then(function (v) { ga("invite_share_done", { method: "native" }); unlock("native"); return v; }, function (e) { ga("invite_share_cancel", { method: "native", reason: e && e.name === "AbortError" ? "closed" : "error" }); throw e; }); }; s1.__rgi = 1; try { n.share = s1; } catch (e) {} }
  if (n.clipboard && n.clipboard.writeText && !n.clipboard.writeText.__rgi) { var c0 = n.clipboard.writeText.bind(n.clipboard), c1 = function (t) { return c0(addG(t)); }; c1.__rgi = 1; try { n.clipboard.writeText = c1; } catch (e) {} }
  if (!w.open.__rgi) { var o0 = w.open, o1 = function (u) { var a = [].slice.call(arguments); if (typeof u === "string") a[0] = addG(u); return o0.apply(w, a); }; o1.__rgi = 1; w.open = o1; }
  d.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(".ris a[href], .ris button, .rtt-iv a[href]") : null; if (!t) return;
    if (t.tagName === "A") { var h = t.getAttribute("href"), h2 = addG(h); if (h2 !== h) t.setAttribute("href", h2); }
    var ta = $(".ris textarea"); if (ta && ta.value) { var v2 = addG(ta.value); if (v2 !== ta.value) ta.value = v2; }
  }, true);
}

/* ---------- the card ---------- */
var CSS = ".rgi{position:fixed;inset:0;z-index:2147483200;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}"
 + ".rgi__bg{position:absolute;inset:0;background:rgba(11,21,48,.55);animation:rgi-fade .25s ease}"
 + ".rgi__c{position:relative;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 40px);overflow:auto;background:#fffaf1;color:#24301f;border-radius:24px;border:2px solid #f2c14e;box-shadow:0 30px 70px -20px rgba(11,21,48,.6);padding:22px 20px 18px;animation:rgi-up .35s cubic-bezier(.2,.9,.25,1.1)}"
 + "@media (max-width:759px){.rgi{align-items:flex-end}.rgi__c{width:100%;max-height:92dvh;border-radius:24px 24px 0 0;border-width:2px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom))}.rgi__c:before{content:'';display:block;width:44px;height:5px;border-radius:3px;background:#e3d6bd;margin:-6px auto 12px}}"
 + "@keyframes rgi-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}@keyframes rgi-fade{from{opacity:0}}"
 + ".rgi__x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#5b4636;font-size:26px;line-height:44px;cursor:pointer}"
 + ".rgi__x:focus-visible,.rgi button:focus-visible,.rgi a:focus-visible,.rgi input:focus-visible{outline:3px solid #c8102e;outline-offset:2px}"
 + ".rgi__eb{margin:0 0 6px;font:800 12px/1.2 Nunito,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#c8102e}"
 + ".rgi__h{margin:0 40px 6px 0;font:800 23px/1.2 Fraunces,Georgia,serif;color:#0b1530}"
 + ".rgi__m{margin:0 0 14px;font:600 15px/1.4 Nunito,system-ui,sans-serif;color:#5b4636}"
 + ".rgi__g{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:12px;border-radius:16px;background:#fff;border:1px solid #efe3cc}"
 + ".rgi__av{display:flex;flex:none}.rgi__av span{display:flex;align-items:center;justify-content:center;width:38px;height:38px;margin-left:-10px;border-radius:50%;border:2px solid #fff;color:#fff;font:800 16px/1 Nunito,system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.15)}.rgi__av span:first-child{margin-left:0}"
 + ".rgi__av .more{background:#0b1530;font-size:13px}"
 + ".rgi__gt{flex:1;min-width:0;font:700 15.5px/1.35 Nunito,system-ui,sans-serif;color:#24301f}.rgi__gt b{color:#0b1530}"
 + ".rgi__live{display:inline-flex;align-items:center;gap:6px;margin-top:3px;font:700 12px/1 Nunito,system-ui,sans-serif;color:#2b7a4b}.rgi__live i{width:8px;height:8px;border-radius:50%;background:#2fbf71;animation:rgi-pulse 1.6s ease-out infinite}"
 + "@keyframes rgi-pulse{0%{box-shadow:0 0 0 0 rgba(47,191,113,.6)}100%{box-shadow:0 0 0 8px rgba(47,191,113,0)}}"
 + ".rgi__chips{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 14px;padding:0;list-style:none}.rgi__chips li{padding:5px 11px;border-radius:999px;background:#f6ecd8;font:700 13.5px/1.2 Nunito,system-ui,sans-serif;color:#24301f}.rgi__chips li.me{background:#0b1530;color:#fff}.rgi__chips li.new{animation:rgi-pop .6s cubic-bezier(.2,1.6,.4,1)}"
 + "@keyframes rgi-pop{0%{transform:scale(.4)}60%{transform:scale(1.15)}100%{transform:scale(1)}}"
 + ".rgi__f{display:flex;gap:8px;margin:0 0 6px}.rgi__f label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}"
 + ".rgi__in{flex:1;min-width:0;height:54px;padding:0 16px;border-radius:14px;border:2px solid #d9c7a3;background:#fff;font:700 17px/1 Nunito,system-ui,sans-serif;color:#0b1530}.rgi__in::placeholder{color:#8a7a62}"
 + ".rgi__b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:0 20px;border:0;border-radius:14px;background:#c8102e;color:#fff;font:800 17px/1 Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 18px -8px rgba(200,16,46,.8);text-decoration:none;-webkit-tap-highlight-color:transparent}"
 + ".rgi__b svg{width:20px;height:20px;flex:none}.rgi__b:active{transform:scale(.98)}.rgi__b[disabled]{opacity:.6}"
 + ".rgi__b.gold{background:#f2c14e;color:#0b1530;box-shadow:0 8px 18px -8px rgba(160,110,0,.8)}.rgi__b.wide{width:100%}"
 + ".rgi__b.line{background:#fff;color:#0b1530;border:2px solid #0b1530;box-shadow:none}"
 + ".rgi__row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0}.rgi__row .rgi__b,.rgi__cal .rgi__b{min-height:50px;padding:0 10px;font-size:15.5px;white-space:nowrap}.rgi__row .rgi__b:only-child{grid-column:1 / -1}"
 + ".rgi__note{margin:6px 0 12px;font:600 12.5px/1.4 Nunito,system-ui,sans-serif;color:#7a6a52}"
 + ".rgi__err{margin:4px 0 8px;font:700 14px/1.3 Nunito,system-ui,sans-serif;color:#a1111f}"
 + ".rgi__sk{display:block;width:100%;margin:10px 0 0;padding:12px;border:0;background:none;font:800 15px/1 Nunito,system-ui,sans-serif;color:#5b4636;text-decoration:underline;cursor:pointer}"
 + ".rgi__cal{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0}"
 + ".rgi__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}"
 + ".rgi__fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit}.rgi__fx i{position:absolute;top:-12px;width:9px;height:9px;border-radius:2px;animation:rgi-fall 1.6s ease-in forwards}"
 + "@keyframes rgi-fall{to{transform:translateY(420px) rotate(320deg);opacity:0}}"
 + ".rgi-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));z-index:2147483100;transform:translateX(-50%);display:flex;align-items:center;gap:12px;max-width:calc(100vw - 24px);padding:12px 14px 12px 16px;border-radius:16px;background:#0b1530;color:#fff;border:1px solid #f2c14e;box-shadow:0 16px 40px -12px rgba(0,0,0,.5);font:700 15px/1.3 Nunito,system-ui,sans-serif;animation:rgi-up .35s ease}"
 + ".rgi-toast a{color:#f2c14e;font-weight:800;white-space:nowrap}.rgi-toast button{width:36px;height:36px;border:0;background:none;color:#fff;font-size:22px;cursor:pointer}"
 + "html.rgi-open,html.rgh-open{overflow:hidden}"
 + ".rgh-q{display:inline-flex;align-items:center;gap:6px;min-height:40px;margin:2px 0 0;padding:0 2px;border:0;background:none;color:#8b1a2b;font:800 14px/1.2 Nunito,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:transparent}"
 + ".rgh-q i{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#8b1a2b;color:#fff;font:900 13px/1 Nunito,system-ui,sans-serif;font-style:normal;text-decoration:none}"
 + ".rgh-q:focus-visible{outline:3px solid #c8102e;outline-offset:2px;border-radius:6px}"
 + ".rgh{position:fixed;inset:0;z-index:2147483400;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}"
 + ".rgh__bg{position:absolute;inset:0;background:rgba(11,21,48,.6);animation:rgi-fade .2s ease}"
 + ".rgh__c{position:relative;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 40px);overflow:auto;overscroll-behavior:contain;background:#fffaf1;color:#24301f;border-radius:24px;border:2px solid #f2c14e;box-shadow:0 30px 70px -20px rgba(11,21,48,.6);padding:22px 20px 18px;animation:rgi-up .3s cubic-bezier(.2,.9,.25,1.1);transition:transform .2s ease}"
 + "@media (max-width:759px){.rgh{align-items:flex-end}.rgh__c{width:100%;max-height:90dvh;border-radius:24px 24px 0 0;border-width:2px 0 0;padding:14px 18px calc(16px + env(safe-area-inset-bottom))}.rgh__c:before{content:'';display:block;width:44px;height:5px;border-radius:3px;background:#e3d6bd;margin:0 auto 12px}}"
 + ".rgh__x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#5b4636;font-size:26px;line-height:44px;cursor:pointer}"
 + ".rgh button:focus-visible{outline:3px solid #c8102e;outline-offset:2px}"
 + ".rgh__t{margin:2px 44px 12px 0;font:800 24px/1.15 Fraunces,Georgia,serif;color:#0b1530;letter-spacing:-.01em}"
 + ".rgh-sl{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;margin:0 -20px;outline:0}.rgh-sl::-webkit-scrollbar{display:none}"
 + ".rgh-s{flex:0 0 100%;box-sizing:border-box;padding:0 20px;scroll-snap-align:center;scroll-snap-stop:always}"
 /* the picture: the site's own night sky, ending in a snow hill that runs into the paper of the sheet */
 + ".rgh-art{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;height:clamp(176px,30dvh,236px);border-radius:18px 18px 0 0;background:#14224d url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 60' preserveAspectRatio='none'%3E%3Cpath d='M0 60V36C70 12 130 46 210 28S340 10 400 32V60z' fill='%23fffaf1'/%3E%3C/svg%3E\") bottom/100% 44px no-repeat;padding:16px 14px 40px;box-sizing:border-box}"
 + ".rgh-sh{margin:2px 0 4px;font:800 21px/1.2 Fraunces,Georgia,serif;color:#0b1530}.rgh-sp{margin:0;min-height:2.8em;font:600 15.5px/1.4 Nunito,system-ui,sans-serif;color:#5b4636}"
 + ".rgh-phone{width:min(268px,88%);transform:rotate(-1.5deg)}.rgh-from{margin:0 0 4px 12px;font:700 11.5px/1 Nunito,system-ui,sans-serif;color:#aebbe0}"
 + ".rgh-bub{position:relative;padding:10px 12px;border-radius:18px 18px 18px 5px;background:#34c759;color:#fff;font:700 13.5px/1.35 Nunito,system-ui,sans-serif;text-align:left}"
 + ".rgh-lk{display:flex;align-items:center;gap:8px;margin-top:8px;padding:7px;border-radius:11px;background:#fff;color:#0b1530}.rgh-lki{display:flex;align-items:center;justify-content:center;flex:none;width:34px;height:34px;border-radius:8px;background:#c8102e;color:#fff}.rgh-lki svg{width:18px;height:18px}"
 + ".rgh-lkt{min-width:0;display:flex;flex-direction:column}.rgh-lkt b{font:800 12.5px/1.25 Nunito,system-ui,sans-serif;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.rgh-lkt small{font:600 11px/1.3 Nunito,system-ui,sans-serif;color:#7a6a52}"
 + ".rgh-mini{width:min(256px,84%);padding:12px 14px;border-radius:14px;background:#fffaf1;text-align:left;transform:rotate(1.2deg)}"
 + ".rgh-eb{margin:0 0 2px;font:700 12px/1.2 Nunito,system-ui,sans-serif;color:#c8102e}.rgh-mh{display:flex;align-items:center;gap:6px;margin:0 0 9px;font:800 16px/1.2 Fraunces,Georgia,serif;color:#0b1530}.rgh-mh svg{width:18px;height:18px;color:#c8102e}"
 + ".rgh-row{display:flex;gap:6px}.rgh-in{flex:1;padding:9px 10px;border-radius:9px;border:2px solid #d9c7a3;background:#fff;font:700 13px/1 Nunito,system-ui,sans-serif;color:#0b1530}"
 + ".rgh-btn{display:inline-flex;align-items:center;justify-content:center;padding:9px 14px;border-radius:9px;background:#c8102e;color:#fff;font:800 13px/1 Nunito,system-ui,sans-serif}"
 + ".rgh-ln{display:flex;align-items:center;gap:8px;margin:6px 0 0}.rgh-ln i{width:14px;height:14px;border-radius:4px;border:2px solid #d9c7a3;flex:none}.rgh-ln i.on{background:#2b7a4b;border-color:#2b7a4b}.rgh-ln b{display:block;height:9px;width:78%;border-radius:5px;background:#efe3cc}"
 + ".rgh-grp{display:flex;align-items:center;gap:10px;transform:rotate(-1.2deg)}.rgh-grp .rgi__av span{width:32px;height:32px;font-size:14px;border-color:#fffaf1}.rgh-gl{margin:0;font:700 13px/1.3 Nunito,system-ui,sans-serif;color:#24301f}.rgh-gl b{color:#0b1530}"
 + ".rgh-toast{display:flex;align-items:center;gap:9px;width:min(240px,80%);margin-left:10%;padding:8px 10px;border-radius:12px;background:#fff;text-align:left;transform:rotate(1.5deg)}"
 + ".rgh-s.on .rgh-toast{animation:rgh-in .5s cubic-bezier(.2,1.3,.4,1) .45s both}@keyframes rgh-in{from{transform:translateY(14px) rotate(1.5deg);opacity:0}}"
 + ".rgh-toast span{display:flex;flex-direction:column;min-width:0}.rgh-toast b{font:800 13px/1.2 Nunito,system-ui,sans-serif;color:#0b1530}.rgh-toast small{font:600 11px/1.25 Nunito,system-ui,sans-serif;color:#7a6a52;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
 + ".rgh-bell{flex:none;width:30px;height:30px;border-radius:50%;background:#0b1530 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23f2c14e'%3E%3Cpath d='M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0z'/%3E%3C/svg%3E\") center/18px no-repeat}"
 /* the line: three stops on a track, and the red engine rolls to the stop you are on */
 + ".rgh-nav{margin:4px 0 0}"
 + ".rgh-dots{position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;padding-top:58px;margin:0 0 8px}"
 + ".rgh-dots:before{content:'';position:absolute;left:22px;right:22px;top:61px;height:10px;background:repeating-linear-gradient(90deg,#cbb992 0 3px,transparent 3px 13px)}"
 + ".rgh-dots:after{content:'';position:absolute;left:22px;right:22px;top:64.5px;height:3px;border-radius:2px;background:#0b1530}"
 + ".rgh-dots button{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-height:46px;margin:0;padding:0 0 6px;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;font:700 12.5px/1.15 Nunito,system-ui,sans-serif;color:#7a6a52}"
 + ".rgh-dots button:first-of-type{align-items:flex-start;padding-left:14px}.rgh-dots button:last-of-type{align-items:flex-end;padding-right:14px}.rgh-dots button:first-of-type span{margin-left:-14px}.rgh-dots button:last-of-type span{margin-right:-14px}"
 + ".rgh-dots i{display:block;box-sizing:border-box;width:16px;height:16px;border-radius:50%;border:3px solid #0b1530;background:#fffaf1}"
 + ".rgh-dots [aria-current]{color:#0b1530;font-weight:800}.rgh-dots [aria-current] i{background:#c8102e}"
 + ".rgh-train{position:absolute;z-index:2;top:9px;left:22px;width:60px;height:56.4px;margin-left:-30px;pointer-events:none;transition:left .6s cubic-bezier(.5,0,.15,1)}.rgh-dots[data-at='1'] .rgh-train{left:50%}.rgh-dots[data-at='2'] .rgh-train{left:calc(100% - 22px)}"
 + ".rgh-next{display:flex;width:100%;min-height:54px}"
 + "@media (prefers-reduced-motion:reduce){.rgh-s.on .rgh-toast{animation:none}.rgh-train{transition:none}}"
 + ".rgh{overscroll-behavior:contain;touch-action:manipulation}.rgh__bg{touch-action:none}.rgh button{touch-action:manipulation}.rgh-art{cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}"
 + ".rgh-sl.rgh-nudge .rgh-s{animation:rgh-nudge .8s cubic-bezier(.3,0,.3,1)}@keyframes rgh-nudge{0%,100%{transform:none}45%{transform:translateX(-34px)}}"
 + ".rgr-note{margin:8px 0 2px;padding:9px 12px;border-radius:12px;background:linear-gradient(180deg,#fff3c9,#fde6a2);border:1.5px solid #e3b95a;color:#3d2a00;font:600 13.5px/1.35 Nunito,system-ui,sans-serif;text-align:left}.rgr-note b{font-weight:900;color:#7a0c1e}"
 + ".rgw{position:fixed;inset:0;z-index:2147483500;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;overscroll-behavior:contain}"
 + ".rgw__bg{position:absolute;inset:0;background:rgba(11,21,48,.72);animation:rgi-fade .2s ease;touch-action:none}"
 + ".rgw__c{position:relative;box-sizing:border-box;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 40px);overflow:auto;background:#14224d;color:#fff;border-radius:24px;border:2px solid #f2c14e;padding:26px 20px 18px;text-align:center;animation:rgi-up .35s cubic-bezier(.2,.9,.25,1.1)}"
 + "@media (max-width:759px){.rgw{align-items:flex-end}.rgw__c{width:100%;max-height:92dvh;border-radius:24px 24px 0 0;border-width:2px 0 0;padding:24px 18px calc(16px + env(safe-area-inset-bottom))}}"
 + ".rgw .rgh__x{color:#cdd6ea}.rgw button:focus-visible,.rgw a:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}"
 + ".rgw__h{margin:0 36px 8px;font:800 25px/1.12 Fraunces,Georgia,serif;color:#ffe08a;letter-spacing:-.01em}"
 + ".rgw__p{margin:0 auto 16px;max-width:34ch;font:600 15.5px/1.4 Nunito,system-ui,sans-serif;color:#dfe6f7}"
 /* the golden ticket: Rally's engine on the stub, the code on the ticket, a punched edge between them */
 + ".rgw-tk{position:relative;display:flex;align-items:stretch;margin:0 0 16px;border-radius:14px;background:linear-gradient(135deg,#ffe9a3,#f2c14e 55%,#e0a92e);color:#3d2a00;text-align:left;transform:rotate(-1.2deg);animation:rgw-pop .55s cubic-bezier(.2,1.5,.4,1) .15s both}"
 + "@keyframes rgw-pop{from{transform:rotate(-6deg) scale(.7);opacity:0}}"
 + ".rgw-tk:before,.rgw-tk:after{content:'';position:absolute;left:76px;width:16px;height:16px;border-radius:50%;background:#14224d}.rgw-tk:before{top:-8px}.rgw-tk:after{bottom:-8px}"
 + ".rgw-tk__a{flex:none;display:flex;align-items:center;justify-content:center;width:84px;border-right:2px dashed rgba(61,42,0,.45)}"
 + ".rgw-tk__a .rgh-train{position:static;width:58px;height:54.5px;margin:0;transition:none}"
 + ".rgw-tk__b{flex:1;min-width:0;padding:12px 12px 12px 16px}.rgw-tk__b span{display:block;font:800 12.5px/1.2 Nunito,system-ui,sans-serif;color:#7a5a00}"
 + ".rgw-code{display:block;margin:3px 0 4px;font:900 clamp(15px,5.3vw,25px)/1.1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.02em;white-space:nowrap;color:#7a0c1e;cursor:pointer;-webkit-user-select:all;user-select:all;}"
 + ".rgw-tk__b small{display:block;font:700 12.5px/1.25 Nunito,system-ui,sans-serif;color:#5c4300}"
 + ".rgw .rgi__b{text-decoration:none;box-sizing:border-box}.rgw-go{display:flex;min-height:56px;font-size:17px}.rgw-cp{margin-top:8px;min-height:48px;background:transparent!important;color:#ffe08a!important;border:2px solid rgba(242,193,78,.7)!important}"
 + ".rgw__n{margin:12px 0 0;font:600 12.5px/1.4 Nunito,system-ui,sans-serif;color:#aebbe0}"
 + "@media (max-height:600px){.rgw__h{font-size:23px}.rgw__p{font-size:14.5px;margin-bottom:10px}.rgw-tk{margin-bottom:10px}.rgw-go{min-height:50px}.rgw-cp{min-height:44px}}"
 + "@media (prefers-reduced-motion:reduce){.rgw-tk{animation:none}}"
 + ".rgh__c{box-sizing:border-box}.rgh .rgi__sr{bottom:0;left:0;margin:0}"
 + "@media (max-width:340px){.rgh-art>*{zoom:.84}.rgh-art>.rgh-phone{zoom:.76}}"
 + "@media (max-width:759px){.rgh-sl{margin:0 -18px}.rgh-s{padding:0 18px}}"
 /* short phones (iPhone SE and smaller) and phones on their side: keep every step on one screen, no scrolling */
 + "@media (max-height:600px){.rgh-art{height:138px;padding:10px 12px 32px;background-size:100% 34px}.rgh-art>*{zoom:.88}.rgh__t{font-size:21px;margin-bottom:8px}.rgh-sp{font-size:15px}.rgh-nav{margin-top:2px}.rgh-next{min-height:50px}.rgh-dots{padding-top:46px}.rgh-dots:before{top:49px}.rgh-dots:after{top:52.5px}.rgh-train{top:7px;width:50px;height:47px;margin-left:-25px}}"
 + "@media (max-height:480px) and (orientation:landscape){.rgh .rgh__c{max-height:100dvh;padding-top:8px;padding-bottom:calc(8px + env(safe-area-inset-bottom))}.rgh__c:before{margin-bottom:4px!important}.rgh__t{font-size:19px;margin-bottom:6px}.rgh__x{top:0}.rgh-s{display:grid;grid-template-columns:44% 1fr;column-gap:16px}.rgh-art{grid-row:1 / span 2;height:122px;border-radius:14px;background-image:none;padding:8px}.rgh-art>*{zoom:.74}.rgh-sh{align-self:end;margin:0 0 3px;font-size:18px}.rgh-sp{align-self:start;min-height:0;font-size:14px}.rgh-nav{margin-top:0}.rgh-dots{margin-bottom:2px;padding-top:44px}.rgh-dots:before{top:47px}.rgh-dots:after{top:50.5px}.rgh-train{top:8px;width:46px;height:43.2px;margin-left:-23px}.rgh-next{min-height:46px}}"
 + ".rgh__pv{display:flex;gap:7px;align-items:center;justify-content:center;margin:10px 0 0;font:600 12.5px/1.35 Nunito,system-ui,sans-serif;color:#7a6a52;text-align:center}.rgh__pv svg{flex:none;width:14px;height:14px}"
 + "@media (prefers-reduced-motion:reduce){.rgi__c,.rgi__bg,.rgi__chips li.new,.rgi__live i,.rgi-toast,.rgi__fx{animation:none!important}.rgi__fx{display:none}}";
var COLORS = ["#c8102e", "#0b1530", "#2b7a4b", "#8a5a00", "#6a3fa0", "#0a66c2", "#b3261e", "#1f5a3a"];
function color(n) { var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0; return COLORS[h % COLORS.length]; }
var ICON = {
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="9" width="17" height="4" rx="1"/><path d="M5 13v7h14v-7M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>'
};
var HOWBTN = '<button type="button" class="rgh-q" data-a="how"><i aria-hidden="true">?</i>How this works</button>';
function addCss() { if ($("#rgi-css")) return; var s = d.createElement("style"); s.id = "rgi-css"; s.textContent = CSS; d.head.appendChild(s); }

S = { g: "", from: "", title: "", ev: null, people: [], mine: null, open: false, poll: 0, pollEnd: 0, view: "join", last: null, joinedNow: false };
function others() { return S.people.filter(function (p) { return !p.me; }).map(function (p) { return p.n || "A friend"; }); }
function groupLine() {
  var o = S.people.filter(function (p) { return !p.me; }).map(function (p) { return p.n || "A friend"; }), me = S.people.some(function (p) { return p.me; });
  var all = me ? o.concat(["you"]) : o, n = all.length;
  if (!n) return "Be the first to say you are in.";
  if (n === 1) return me ? "<b>You</b> are in." : "<b>" + esc(all[0]) + "</b> is in.";
  if (n <= 4) return "<b>" + esc(names(all)) + "</b> are in.";
  return "<b>" + esc(o.slice(0, 2).join(", ")) + "</b>" + (me ? ", <b>you</b>" : "") + " and <b>" + (n - (me ? 3 : 2)) + " others</b> are in.";
}
function avatars() {
  var list = S.people.slice(0, 5), h = "";
  for (var i = 0; i < list.length; i++) { var nm = list[i].me ? (S.mine || "You") : (list[i].n || "?"); h += '<span style="background:' + color(nm) + '">' + esc(nm.charAt(0).toUpperCase()) + "</span>"; }
  if (S.people.length > 5) h += '<span class="more">+' + (S.people.length - 5) + "</span>";
  return '<div class="rgi__av" aria-hidden="true">' + h + "</div>";
}
function chips(fresh) {
  return '<ul class="rgi__chips" aria-label="Who is in">' + S.people.map(function (p) {
    var nm = p.me ? "You" : (p.n || "A friend"); return '<li class="' + (p.me ? "me" : "") + (fresh && fresh[nm] ? " new" : "") + '">' + esc(nm) + (p.host ? " (invited you)" : "") + "</li>";
  }).join("") + "</ul>";
}
function link(g, myName) {
  var who = cleanName(myName) || S.mine || S.from || "";
  return location.origin + PATH + "?utm_source=native&utm_medium=share&utm_campaign=invite_group&utm_content=" + KIND + "#inv=" + encodeURIComponent(who) + "&g=" + g + "&d=" + Math.min(9, DEPTH + 1);
}
function shareText() {
  var o = others(), t = S.title || "this";
  var w2 = when(S.ev);
  var who = o.length ? names(o.slice(0, 3)) + (o.length > 3 ? " and " + (o.length - 3) + " more" : "") + " and I" : "I";
  if (KIND === "exp") return who + " want to book a Christmas experience together. Want to come? Tap I'm in here and help us pick:";
  var verb = o.length ? (KIND === "train" ? " are riding " : " are going to ") : (KIND === "train" ? "'m riding " : "'m going to ");
  return who + verb + the(t) + (w2 ? " (" + w2 + ")" : "") + ". Want to come with us? Tap I'm in here:";
}
function the(t) { return KIND === "train" && !/^the\b/i.test(t) ? "the " + t : t; }
function heading() {
  var f = S.from ? esc(S.from) : "";
  if (KIND === "exp") return f ? f + " wants to book a Christmas experience with you" : "Book a Christmas experience together";
  if (KIND === "train") return f ? f + " invited you to ride " + esc(the(S.title || "a Christmas train")) : "Ride " + esc(the(S.title || "a Christmas train")) + " together";
  return (f ? f + " invited you to " : "Join us at ") + esc(S.title || "this Christmas event");
}
function render(fresh) {
  var c = $(".rgi__c"); if (!c) return;
  if (!GROUPS) return renderGift(c);
  var joined = !!S.mine || S.view === "joined";
  var w2 = when(S.ev), meta = [w2, S.ev && S.ev.place].filter(Boolean).join(" \u00b7 ");
  var h = '<button type="button" class="rgi__x" aria-label="Close">\u00d7</button>';
  if (!joined) {
    h += '<p class="rgi__eb">You\u2019re invited</p>'
      + '<h2 class="rgi__h" id="rgi-h">' + heading() + "</h2>"
      + (KIND === "exp" ? '<p class="rgi__m">Say you are in, then pick one together from the list.</p>' : "")
      + (meta ? '<p class="rgi__m">' + esc(meta) + "</p>" : "")
      + '<div class="rgi__g">' + avatars() + '<div class="rgi__gt">' + groupLine() + '<br><span class="rgi__live"><i></i>Updates as people say yes</span></div></div>'
      + (S.people.length > 1 ? chips(fresh) : "")
      + '<form class="rgi__f" novalidate><label for="rgi-name">Your first name</label><input class="rgi__in" id="rgi-name" name="n" autocomplete="given-name" autocapitalize="words" maxlength="20" placeholder="Your first name" enterkeyhint="go"><button class="rgi__b" type="submit">I\u2019m in</button></form>'
      + '<p class="rgi__err" role="alert" hidden></p>'
      + '<p class="rgi__note">Only first names are shown, to people who have this link. ' + HOWBTN + "</p>"
      + '<button type="button" class="rgi__sk" data-a="details">' + (KIND === "exp" ? "See the experiences first" : "See the details first") + "</button>";
  } else {
    var nm = S.mine || "";
    h += '<p class="rgi__eb">' + (S.joinedNow ? "See you there" : "Your group") + "</p>"
      + '<h2 class="rgi__h" id="rgi-h">' + (S.joinedNow ? "You\u2019re in" + (nm ? ", " + esc(nm) : "") : esc(S.title || "Your Christmas plan")) + "</h2>"
      + '<p class="rgi__m">' + (S.joinedNow ? (KIND === "exp" ? "Now pick one together from the list." : esc(S.title) + (w2 ? " \u00b7 " + esc(w2) : "")) : esc(meta || "")) + "</p>"
      + '<div class="rgi__g">' + avatars() + '<div class="rgi__gt">' + groupLine() + '<br><span class="rgi__live"><i></i>Updates as people say yes</span></div></div>'
      + chips(fresh)
      + '<button type="button" class="rgi__b wide" data-a="invite">' + ICON.share + "<span>Invite someone else</span></button>"
      + '<div class="rgi__row">'
      + (S.from && S.from !== nm ? '<button type="button" class="rgi__b line" data-a="tell">' + ICON.msg + "<span>Tell " + esc(S.from) + "</span></button>" : "")
      + (S.ev ? '<button type="button" class="rgi__b gold" data-a="cal" aria-expanded="false" aria-controls="rgi-cal">' + ICON.cal + "<span>Add to calendar</span></button>" : "")
      + "</div>"
      + (S.ev ? '<div class="rgi__cal" id="rgi-cal" hidden><a class="rgi__b line" data-a="gcal" target="_blank" rel="noopener" href="' + esc(gcal()) + '">Google</a><button type="button" class="rgi__b line" data-a="ics">Apple, Outlook</button></div>' : "")
      + '<p class="rgi__note">' + HOWBTN + "</p>"
      + '<button type="button" class="rgi__sk" data-a="details">' + (KIND === "exp" ? "Pick an experience" : "See the details") + "</button>";
  }
  h += '<p class="rgi__sr" aria-live="polite" id="rgi-live"></p><div class="rgi__fx" aria-hidden="true"></div>';
  c.innerHTML = h;
  c.setAttribute("aria-labelledby", "rgi-h");
  var x = $(".rgi__x", c); x.onclick = function () { dismiss("x"); };
  var f = $(".rgi__f", c); if (f) f.onsubmit = function (e) { e.preventDefault(); join($("#rgi-name").value); };
  [].forEach.call(c.querySelectorAll("[data-a]"), function (b) { b.addEventListener("click", act); });
}
/* gift guides: no group, a card that says who sent it and makes the next step easy */
function renderGift(c) {
  var list = !!$("#rgs-bar");
  c.innerHTML = '<button type="button" class="rgi__x" aria-label="Close">\u00d7</button>'
    + '<p class="rgi__eb">Sent to you</p>'
    + '<h2 class="rgi__h" id="rgi-h">' + (S.from ? esc(S.from) + " sent you a gift guide" : "A gift guide for you") + "</h2>"
    + '<p class="rgi__m"><b>' + esc(S.title || "Christmas gifts for kids") + "</b></p>"
    + '<div class="rgi__g"><span class="rgh__demo" style="margin:0;padding:0;border:0;background:none"><span class="gift">' + ICON.gift + '</span></span><div class="rgi__gt">Picked by parents for families with little ones, with prices and where to buy. Have a look, then send it on to anyone else shopping this year.</div></div>'
    + '<button type="button" class="rgi__b wide" data-a="details">Open the gift guide</button>'
    + '<div class="rgi__row"><button type="button" class="rgi__b line" data-a="gsend">' + ICON.share + "<span>Send to a friend</span></button>"
    + (list ? '<button type="button" class="rgi__b gold" data-a="glist">' + ICON.gift + "<span>Start a gift list</span></button>" : "") + "</div>"
    + '<p class="rgi__note">' + HOWBTN + "</p>";
  c.setAttribute("aria-labelledby", "rgi-h");
  $(".rgi__x", c).onclick = function () { dismiss("x"); };
  [].forEach.call(c.querySelectorAll("[data-a]"), function (b) { b.addEventListener("click", act); });
}
function openSheet(name) {
  var go = $(".rib__go");
  if (go) { go.click(); if (name) setTimeout(function () { var inp = $(".ris input"); if (inp) { inp.value = name; inp.dispatchEvent(new Event("input", { bubbles: true })); } }, 250); return true; }
  return false;
}
function act(e) {
  var a = e.currentTarget.getAttribute("data-a");
  if (a === "how") { help("card"); return; }
  if (a === "details") { ga("invite_details", { secs: secs() }); close(); }
  else if (a === "invite") reinvite();
  else if (a === "gsend") { ga("invite_gift_send", {}); close(); if (!openSheet()) { var u = location.origin + PATH + "?utm_source=copy&utm_medium=share&utm_campaign=invite_gift"; (w.navigator.share && phone() ? w.navigator.share({ title: S.title, url: u }) : w.navigator.clipboard.writeText(u).then(function () { toast("Link copied. Paste it to a friend."); })).catch(function () {}); } }
  else if (a === "glist") { ga("invite_gift_list", {}); close(); var gb = $("#rgs-bar"); gb && setTimeout(function () { (gb.matches("button,a") ? gb : ($("button,a", gb) || gb)).click(); }, 150); }
  else if (a === "tell") tell();
  else if (a === "cal") { var p = $("#rgi-cal"), b = e.currentTarget, o = p.hidden; p.hidden = !o; b.setAttribute("aria-expanded", String(o)); if (o) { var f = $("a,button", p); f && f.focus(); } }
  else if (a === "gcal") ga("invite_calendar", { type: "google" });
  else if (a === "ics") { ga("invite_calendar", { type: "ics" }); ics(); }
}
function ymd(o, add) { var x = new Date(Date.UTC(o.y, o.m - 1, o.d + (add || 0))); return x.getUTCFullYear() + String(x.getUTCMonth() + 1).padStart(2, "0") + String(x.getUTCDate()).padStart(2, "0"); }
function gcal() {
  var a = dayOf(S.ev && S.ev.start); if (!a) return "#";
  var q = "action=TEMPLATE&text=" + encodeURIComponent(S.title) + "&dates=" + ymd(a) + "/" + ymd(a, 1)
    + "&details=" + encodeURIComponent((others().length ? "With " + names(others()) + ". " : "") + "Details: " + location.origin + PATH)
    + "&location=" + encodeURIComponent([S.ev.place, S.ev.addr].filter(Boolean).join(", "));
  return "https://calendar.google.com/calendar/render?" + q;
}
function ics() {
  var a = dayOf(S.ev && S.ev.start); if (!a) return;
  var e = function (s) { return String(s || "").replace(/[\\,;]/g, function (c) { return "\\" + c; }).replace(/\n/g, "\\n"); };
  var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rally Takes the Train//Invite//EN", "BEGIN:VEVENT", "UID:" + S.g + "-" + DEV + "@rallytakesthetrain.com",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", "DTSTART;VALUE=DATE:" + ymd(a), "DTEND;VALUE=DATE:" + ymd(a, 1),
    "SUMMARY:" + e(S.title), "LOCATION:" + e([S.ev.place, S.ev.addr].filter(Boolean).join(", ")),
    "DESCRIPTION:" + e((others().length ? "With " + names(others()) + ". " : "") + "Details: " + location.origin + PATH), "URL:" + location.origin + PATH, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  var u = URL.createObjectURL(new Blob([body], { type: "text/calendar" })), l = d.createElement("a");
  l.href = u; l.download = (S.title || "christmas-event").replace(/[^A-Za-z0-9]+/g, "-").slice(0, 60) + ".ics"; d.body.appendChild(l); l.click(); l.remove();
  setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
}
function reinvite() {
  var g = S.g, url = link(g), text = shareText();
  saveGroup(g, { t: Date.now(), title: S.title });
  ga("invite_reshare", { method: w.navigator.share && phone() ? "native" : $(".rib__go") ? "sheet" : "copy" });
  if (w.navigator.share && phone()) {
    w.navigator.share({ title: S.title, text: text, url: url }).catch(function () {});
    return;
  }
  if ($(".rib__go")) { close(); openSheet(S.mine); return; }
  var full = text + " " + url;
  (w.navigator.clipboard ? w.navigator.clipboard.writeText(full) : Promise.reject()).then(function () { toast("Link copied. Paste it to a friend."); }, function () { w.prompt("Copy this and send it to a friend", full); });
}
function tell() {
  var t = (KIND === "exp" ? "I\u2019m in. Let\u2019s pick a Christmas experience together." : "I\u2019m in. Let\u2019s " + (KIND === "train" ? "ride " + the(S.title) : "go to " + S.title) + " together.") + (others().length > 1 ? " " + names(others().filter(function (n) { return n !== S.from; })) + " " + (others().length > 2 ? "are" : "is") + " coming too." : "");
  ga("invite_tell", { method: w.navigator.share && phone() ? "native" : /iPhone|iPad|Android/i.test(navigator.userAgent) ? "sms" : "copy" });
  var url = link(S.g);
  if (w.navigator.share && phone()) { w.navigator.share({ text: t, url: url }).catch(function () {}); return; }
  if (/iPhone|iPad|Android/i.test(navigator.userAgent)) { location.href = "sms:?&body=" + encodeURIComponent(t + " " + url); return; }
  (w.navigator.clipboard ? w.navigator.clipboard.writeText(t + " " + url) : Promise.reject()).then(function () { toast("Message copied. Paste it to " + S.from + "."); }, function () {});
}
function confetti() {
  var fx = $(".rgi__fx"); if (!fx || (w.matchMedia && w.matchMedia("(prefers-reduced-motion:reduce)").matches)) return;
  var cs = ["#c8102e", "#f2c14e", "#2fbf71", "#0b1530", "#fff"], h = "";
  for (var i = 0; i < 28; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;background:" + cs[i % cs.length] + ";animation-delay:" + (Math.random() * .4).toFixed(2) + "s;animation-duration:" + (1.2 + Math.random() * .8).toFixed(2) + 's"></i>';
  fx.innerHTML = h; setTimeout(function () { fx.innerHTML = ""; }, 2600);
}
function apply(r, announce) {
  if (!r || !r.ok) return false;
  var before = {}; S.people.forEach(function (p) { before[p.me ? "You" : (p.n || "A friend")] = 1; });
  S.g = r.g; S.people = r.people || []; S.mine = r.mine || S.mine; if (!S.title && r.title) S.title = r.title; if (!S.from && r.from) S.from = r.from;
  var sig = S.people.map(function (p) { return (p.me ? "*" : "") + p.n; }).join("|");
  if (sig === S.last && announce !== "force") return true;
  S.last = sig;
  var fresh = {}, added = [];
  S.people.forEach(function (p) { var k = p.me ? "You" : (p.n || "A friend"); if (!before[k] && Object.keys(before).length) { fresh[k] = 1; if (!p.me) added.push(k); } });
  var ae = d.activeElement, focusName = ae && ae.id === "rgi-name" ? ae.value : null, focusAct = ae && ae.getAttribute ? ae.getAttribute("data-a") : null;
  var typed = $("#rgi-name") ? $("#rgi-name").value : "";
  render(fresh);
  var ni = $("#rgi-name"); if (ni && typed) ni.value = typed;
  if (focusName !== null && ni) ni.focus(); else if (focusAct) { var fb = $('[data-a="' + focusAct + '"]'); fb && fb.focus(); }
  if (announce !== "force" && added.length) { ga("invite_live_update", { added: added.length }); var lv = $("#rgi-live"); if (lv) lv.textContent = names(added) + (added.length > 1 ? " are" : " is") + " in."; }
  return true;
}
function join(raw) {
  var n = cleanName(raw), err = $(".rgi__err"), btn = $(".rgi__f button");
  if (String(raw || "").trim() && !n) { ga("invite_join_error", { error: "name_typed" }); err.textContent = "Please use your first name, letters only."; err.hidden = false; return; }
  if (btn) btn.disabled = true;
  api("join", null, { g: S.g, path: PATH, from: S.from, name: n, title: S.title, dev: DEV }).then(function (r) {
    if (btn) btn.disabled = false;
    if (!r || !r.ok) { ga("invite_join_error", { error: (r && r.error) || "network" }); err.textContent = r && r.error === "name" ? "Please use your first name, letters only." : r && r.error === "full" ? "This group is full. You can still go and invite your own friends." : "That did not go through. Please try again."; err.hidden = false; return; }
    S.mine = r.mine || n || "Friend"; S.joinedNow = true; S.view = "joined";
    saveGroup(r.g, { t: Date.now(), title: S.title, name: S.mine, joined: 1 });
    ga("invite_join", { has_name: n ? 1 : 0, secs: secs(), inv_size: (r.people || []).length });
    apply(r, "force"); confetti();
    var b = $('[data-a="invite"]'); b && b.focus();
  });
}
function refresh() {
  if (!S.open || d.visibilityState === "hidden") return;
  api("g", { path: PATH, g: S.g, from: S.from, dev: DEV }).then(function (r) { if (S.open) apply(r); });
}
function startPoll() { stopPoll(); S.pollEnd = Date.now() + 15 * 60000; S.poll = setInterval(function () { if (Date.now() > S.pollEnd) stopPoll(); else refresh(); }, 8000); }
function stopPoll() { if (S.poll) clearInterval(S.poll); S.poll = 0; }
var lastFocus = null;
function open() {
  addCss();
  if ($(".rgi")) return;
  lastFocus = d.activeElement;
  var box = d.createElement("div"); box.className = "rgi";
  box.innerHTML = '<div class="rgi__bg"></div><div class="rgi__c" role="dialog" aria-modal="true"></div>';
  d.body.appendChild(box); html.classList.add("rgi-open"); S.open = true;
  $(".rgi__bg", box).onclick = function () { dismiss("outside"); };
  box.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); dismiss("escape"); return; }
    if (e.key !== "Tab") return;
    var f = [].filter.call(box.querySelectorAll("button,a[href],input"), function (x) { return !x.disabled && x.offsetParent !== null; }); if (!f.length) return;
    if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  render();
  setTimeout(function () { var t = $("#rgi-name") || $(".rgi__b") || $(".rgi__x"); if (t && !phone()) t.focus(); else { var c = $(".rgi__c"); if (c) { c.setAttribute("tabindex", "-1"); c.focus({ preventScroll: true }); } } }, 60);
  if (GROUPS) { startPoll(); d.addEventListener("visibilitychange", refresh); }
}
function dismiss(how) { ga("invite_dismiss", { inv_how: how, secs: secs() }); close(); }
function close() {
  var b = $(".rgi"); if (!b) return;
  b.remove(); html.classList.remove("rgi-open"); S.open = false; stopPoll();
  try { if (lastFocus && lastFocus.focus) lastFocus.focus(); } catch (e) {}
}
function toast(msg, href, cta) {
  addCss(); var t = $(".rgi-toast"); if (t) t.remove();
  t = d.createElement("div"); t.className = "rgi-toast"; t.setAttribute("role", "status");
  t.innerHTML = "<span>" + esc(msg) + "</span>" + (href ? '<a href="' + esc(href) + '">' + esc(cta || "See") + "</a>" : "") + '<button type="button" aria-label="Close">\u00d7</button>';
  d.body.appendChild(t); $("button", t).onclick = function () { t.remove(); };
  setTimeout(function () { t && t.parentNode && t.remove(); }, 9000);
}

/* ---------- "How this works" (Dec 15 2026, Matt: "i want users to understand how this feature works ... mobile friendly,
   most importantly"): a button in the share sheet and on the card opens a short sheet, three steps and a privacy line ---------- */
/* Dec 15 2026 (Matt: "make this 10x better on mobile"): a three card walkthrough you swipe through, each card a picture of
   what actually happens (the message your friend gets, the I'm in card, the group and the bell), one short line each, and
   it ends on "Send it now" so learning how it works turns straight into a share. Native scroll snapping, so swiping feels
   like the phone's own; dots, Next and arrow keys too. Fits one phone screen with no scrolling. */
function short(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "\u2026" : s; }
function helpSlides() {
  var tap = /^(gift|train|exp)$/.test(KIND) ? "Send" : "Invite";
  var title = esc(short(LIVE ? "Christmas Live Around the World" : KIND === "exp" ? "Christmas Experiences to Book Near You" : pageTitle() || "Christmas near you", 46));
  var me = esc(S.mine || "Matt");
  var bubble = LIVE ? "Watch Christmas live around the world with us:" : !GROUPS ? "Found this gift guide for the kids. Thought you would like it:" : KIND === "exp" ? "Want to book a Christmas experience together? Tap I\u2019m in:" : KIND === "train" ? "Want to ride this Christmas train with us? Tap I\u2019m in:" : "Want to come with us? Tap I\u2019m in:";
  var art1 = '<div class="rgh-phone"><div class="rgh-from">' + me + '</div><div class="rgh-bub">' + esc(bubble) + '<span class="rgh-lk"><span class="rgh-lki">' + (GROUPS || LIVE ? ICON.share : ICON.gift) + '</span><span class="rgh-lkt"><b>' + title + "</b><small>rallytakesthetrain.com</small></span></span></div></div>";
  var av = function (list) { var h = ""; for (var i = 0; i < list.length; i++) h += '<span style="background:' + color(list[i]) + '">' + list[i].charAt(0) + "</span>"; return '<div class="rgi__av" aria-hidden="true">' + h + "</div>"; };
  if (LIVE) return [
    { k: "Share", h: "Share Christmas Live", p: "Tap Share and send it to grandparents, cousins and friends, any way you like.", art: art1 },
    { k: "They watch", h: "They watch with you", p: "It opens on Christmas videos from cities all over the world. Free, no sign up.", art: '<div class="rgh-mini"><p class="rgh-eb">Christmas Live</p><p class="rgh-mh">Around the world, right now</p><span class="rgh-btn">Hop on Rally\u2019s train</span></div>' },
    { k: "Every day", h: "New videos every day", p: "Come back together each day until Christmas. On Christmas Eve Rally rides the whole world, live.", art: '<div class="rgh-mini"><p class="rgh-mh">Until Christmas</p><span class="rgh-ln"><i class="on"></i><b></b></span><span class="rgh-ln"><i class="on"></i><b style="width:62%"></b></span><span class="rgh-ln"><i></i><b style="width:48%"></b></span></div>' }
  ];
  if (!GROUPS) return [
    { k: "Send", h: "Send the guide", p: "Tap " + tap + " and pick a friend. A text, WhatsApp or email, whatever you use.", art: art1 },
    { k: "It opens", h: "They see it is from you", p: "The guide opens with your name on it, ready to browse.", art: '<div class="rgh-mini"><p class="rgh-eb">Sent to you</p><p class="rgh-mh">' + me + ' sent you a gift guide</p><span class="rgh-btn">Open the gift guide</span></div>' },
    { k: "Shop", h: "Shop together", p: "They can start a gift list for the kids, or send the guide on.", art: '<div class="rgh-mini"><p class="rgh-mh">' + ICON.gift + ' Gift list</p><span class="rgh-ln"><i></i><b></b></span><span class="rgh-ln"><i class="on"></i><b style="width:62%"></b></span><span class="rgh-ln"><i></i><b style="width:48%"></b></span></div>' }
  ];
  return [
    { k: "Send", h: "Send it to a friend", p: "Tap " + tap + " and pick anyone. Your first name goes with it, so they know it is you.", art: art1 },
    { k: "I\u2019m in", h: "They tap I\u2019m in", p: "No app and no sign up. Just their first name and one tap.", art: '<div class="rgh-mini"><p class="rgh-eb">You\u2019re invited</p><p class="rgh-mh">' + me + " invited you</p>" + '<span class="rgh-row"><span class="rgh-in">Sarah</span><span class="rgh-btn">I\u2019m in</span></span></div>' },
    { k: "Who\u2019s coming", h: "Everyone sees who is coming", p: "The list fills in live, and you get a note in the bell each time a friend says yes.", art: '<div class="rgh-mini rgh-grp">' + av([S.mine || "Matt", "Jess", "Sarah"]) + '<p class="rgh-gl"><b>' + me + ", Jess and Sarah</b> are in.</p></div>" + '<div class="rgh-toast"><span class="rgh-bell" aria-hidden="true"></span><span><b>Sarah is in</b><small>' + title + "</small></span></div>" }
  ];
}
var TRAIN = '<svg class="rgh-train" viewBox="0 0 46 27" aria-hidden="true" focusable="false"><path d="M30 2h5v9h-5z" fill="#7a0c1e"/><path d="M28 1h9v3h-9z" fill="#0b1530"/><rect x="2" y="3" width="16" height="17" rx="2.5" fill="#c8102e"/><path d="M0 3.5h20" stroke="#7a0c1e" stroke-width="3" stroke-linecap="round"/><rect x="5.5" y="7" width="9" height="7" rx="1.5" fill="#fffaf1"/><rect x="16" y="10" width="23" height="10" rx="4" fill="#c8102e"/><path d="M16 14.5h23" stroke="#f2c14e" stroke-width="2"/><path d="M39 20l6 0-6-7z" fill="#7a0c1e"/><circle cx="10" cy="21" r="5" fill="#0b1530"/><circle cx="10" cy="21" r="1.6" fill="#f2c14e"/><circle cx="24" cy="22" r="4" fill="#0b1530"/><circle cx="34" cy="22" r="4" fill="#0b1530"/></svg>';
function helpHtml(from) {
  var sl = helpSlides(), n = sl.length;
  var cta = from === "sheet" ? "Back to sending" : from === "card" ? "Got it" : (GROUPS ? "Invite a friend now" : LIVE ? "Share it now" : "Send it now");
  return '<button type="button" class="rgh__x" aria-label="Close">\u00d7</button>'
    + '<h2 class="rgh__t" id="rgh-h">' + (LIVE ? "Watch Christmas together" : !GROUPS ? "Pick gifts together" : KIND === "train" ? "Ride together" : KIND === "exp" ? "Book it together" : "Plan it together") + "</h2>"
    + '<div class="rgh-sl" tabindex="0" aria-label="How it works, ' + n + ' steps">'
    + sl.map(function (s, i) { return '<section class="rgh-s" role="group" aria-roledescription="step" aria-label="Step ' + (i + 1) + " of " + n + '"><div class="rgh-art" aria-hidden="true">' + s.art + '</div><h3 class="rgh-sh">' + s.h + '</h3><p class="rgh-sp">' + s.p + "</p></section>"; }).join("")
    + "</div>"
    + '<div class="rgh-nav"><div class="rgh-dots" data-at="0">' + TRAIN + sl.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Step ' + (i + 1) + ": " + s.h + '"' + (i ? "" : ' aria-current="step"') + "><i></i><span>" + s.k + "</span></button>"; }).join("") + "</div>"
    + '<button type="button" class="rgi__b rgh-next" data-h="next">Next</button></div>'
    + '<p class="rgh__pv">' + (GROUPS ? "Only first names are shown, to people with the link." : (LIVE ? "No sign up, and nothing about you goes with the link." : "No sign up. Only your first name goes with the link.")) + "</p>"
    + '<p class="rgi__sr" aria-live="polite" id="rgh-live"></p>'
    + '<template id="rgh-cta">' + cta + "</template>";
}
var helpFrom = null, helpCtx = "", helpPop = null, helpStep = 0, helpSeen = {}, helpHow = "", helpT = 0;
function help(from) {
  addCss(); if ($(".rgh")) return;
  helpFrom = d.activeElement; helpCtx = from || "sheet"; helpHow = ""; helpT = Date.now();
  var box = d.createElement("div"); box.className = "rgh";
  box.innerHTML = '<div class="rgh__bg"></div><div class="rgh__c" role="dialog" aria-modal="true" aria-labelledby="rgh-h" tabindex="-1">' + helpHtml(helpCtx) + "</div>";
  d.body.appendChild(box); html.classList.add("rgh-open");
  ga("invite_help_open", { inv_from: helpCtx }); helpStep = 0; helpSeen = {};
  var c = $(".rgh__c", box), sl = $(".rgh-sl", box), dots = [].slice.call(box.querySelectorAll(".rgh-dots button")), next = $(".rgh-next", box), n = dots.length, cur = 0, seenAll = false;
  var ctaText = ($("#rgh-cta", box) || {}).innerHTML || "Got it";
  var shut = function () { helpClose(); };
  /* Dec 15 2026 (Matt: "improve mobile ux"): tap the picture to move on (its left third goes back), like a story; the
     phone's back button closes the sheet instead of leaving the page; the first time, the steps nudge sideways once to
     show they swipe; a short buzz on each step where the phone has one; the page behind cannot scroll or zoom. */
  sl.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest(".rgh-art") : null; if (!a) return;
    var r = a.getBoundingClientRect(), back = e.clientX - r.left < r.width * .3;
    if (back ? cur > 0 : cur < n - 1) { ga("invite_help_tap", { dir: back ? "back" : "next", inv_step: cur + 1 }); go(cur + (back ? -1 : 1)); }
  });
  try { if (KIND !== "exp" && w.history && history.pushState) { history.pushState({ rgh: 1 }, ""); helpPop = function () { helpPop = null; helpHow = "back"; helpClose(); }; w.addEventListener("popstate", helpPop); } } catch (e) {}
  if (phone() && !reduced() && !get("rgh-seen", 0)) { put("rgh-seen", 1); setTimeout(function () { if ($(".rgh") && cur === 0) { sl.classList.add("rgh-nudge"); setTimeout(function () { sl.classList.remove("rgh-nudge"); }, 900); } }, 900); }
  var buzzed = false;
  function go(i, instant) { i = Math.max(0, Math.min(n - 1, i)); var x = i * sl.clientWidth; if (sl.scrollTo) sl.scrollTo({ left: x, behavior: instant || reduced() ? "auto" : "smooth" }); else sl.scrollLeft = x; mark(i); }
  function mark(i) {
    if (i === cur && next.getAttribute("data-i") === String(i)) return;
    if (buzzed) { try { w.navigator.vibrate && w.navigator.vibrate(8); } catch (e) {} } buzzed = true;
    helpStep = i; if (!helpSeen[i]) { helpSeen[i] = 1; ga("invite_help_step", { inv_step: i + 1, inv_from: helpCtx }); }
    cur = i; next.setAttribute("data-i", String(i)); dots[0].parentNode.setAttribute("data-at", String(i));
    dots.forEach(function (b, k) { if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    var last = i === n - 1; next.textContent = last ? ctaText : "Next"; next.classList.toggle("rgh-go", last);
    if (last && !seenAll) { seenAll = true; ga("invite_help_done", { inv_from: helpCtx, secs: Math.round((Date.now() - helpT) / 1000) }); }
    var lv = $("#rgh-live", box); if (lv) lv.textContent = "Step " + (i + 1) + " of " + n + ". " + ($(".rgh-sh", sl.children[i]) || {}).textContent;
    [].forEach.call(sl.children, function (s, k) { s.classList.toggle("on", k === i); });
  }
  var st = 0; sl.addEventListener("scroll", function () { clearTimeout(st); st = setTimeout(function () { mark(Math.round(sl.scrollLeft / Math.max(1, sl.clientWidth))); }, 60); }, { passive: true });
  dots.forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-i")); }); });
  next.addEventListener("click", function () {
    if (cur < n - 1) { go(cur + 1); return; }
    ga("invite_help_cta", { inv_from: helpCtx }); helpHow = "cta";
    shut();
    if (helpCtx === "bar") setTimeout(function () { if (!openSheet()) { var t = $(".rib__tx") || $(".rib__go"); t && t.click(); } }, 120);
  });
  mark(0); sl.children[0].classList.add("on");
  $(".rgh__bg", box).onclick = function () { helpHow = "outside"; shut(); }; $(".rgh__x", box).onclick = function () { helpHow = "x"; shut(); };
  /* keep the share sheet underneath from reacting to taps and keys meant for this one */
  ["click", "pointerdown", "mousedown", "touchstart", "touchend"].forEach(function (ev) { box.addEventListener(ev, function (e) { e.stopPropagation(); }, false); });
  box.addEventListener("keydown", function (e) {
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); helpHow = "escape"; shut(); return; }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { if (e.target && e.target.tagName === "INPUT") return; e.preventDefault(); go(cur + (e.key === "ArrowRight" ? 1 : -1)); return; }
    if (e.key !== "Tab") return;
    var f = [].filter.call(box.querySelectorAll("button,[tabindex='0']"), function (x) { return x.offsetParent !== null; }); if (!f.length) return;
    if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  /* drag down to close on phones (only a mostly downward drag, so sideways swipes stay with the steps) */
  var y0 = null, x0 = 0, dy = 0, down = false;
  c.addEventListener("touchstart", function (e) { y0 = c.scrollTop <= 0 ? e.touches[0].clientY : null; x0 = e.touches[0].clientX; dy = 0; down = false; }, { passive: true });
  c.addEventListener("touchmove", function (e) { if (y0 === null) return; var my = e.touches[0].clientY - y0, mx = Math.abs(e.touches[0].clientX - x0); if (!down && (my < 8 || mx > my)) { if (mx > 10) y0 = null; return; } down = true; dy = Math.max(0, my); c.style.transform = "translateY(" + dy + "px)"; }, { passive: true });
  c.addEventListener("touchend", function () { if (y0 === null) return; if (dy > 90) { helpHow = "drag"; shut(); } else c.style.transform = ""; y0 = null; });
  setTimeout(function () { if (phone()) c.focus({ preventScroll: true }); else next.focus(); }, 60);
}
function reduced() { try { return w.matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) { return false; } }
function helpClose() {
  var b = $(".rgh"); if (!b) return;
  b.remove(); html.classList.remove("rgh-open");
  ga("invite_help_close", { inv_how: helpHow || "other", inv_step: helpStep + 1, inv_from: helpCtx, secs: Math.round((Date.now() - helpT) / 1000) });
  /* closed with the X, a swipe or the button: take our entry back out of the phone's history */
  if (helpPop) { w.removeEventListener("popstate", helpPop); helpPop = null; try { if (history.state && history.state.rgh) history.back(); } catch (e) {} }
  try { if (helpFrom && helpFrom.focus && d.contains(helpFrom)) helpFrom.focus(); } catch (e) {}
}
/* the share sheet from the bar: add "How this works" under its heading whenever it is built */
function sheetHelp() {
  var p = $(".ris .ris__p") || $(".ris .ris__h"); if (!p || $(".ris .rgh-q")) return;
  addCss();
  var b = d.createElement("button"); b.type = "button"; b.className = "rgh-q"; b.innerHTML = '<i aria-hidden="true">?</i>How this works';
  b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); help("sheet"); });
  p.parentNode.insertBefore(b, p.nextSibling);
}
function watchSheet() { var both = function () { sheetHelp(); sheetReward(); sheetSocial(); }; both(); try { new MutationObserver(both).observe(d.body, { childList: true, subtree: true }); } catch (e) {} }
w.rttInviteHelp = help;
if (w.__rghWant) { w.__rghWant = 0; setTimeout(function () { help("bar"); }, 0); }

/* ---------- landing: #inv=Name&g=id, or #grp=id (from an alert) ---------- */
function landing() {
  var h = location.hash.replace(/^#/, ""), q = {};
  h.split("&").forEach(function (kv) { var i = kv.indexOf("="); if (i > 0) { var k = kv.slice(0, i), v = kv.slice(i + 1); try { v = decodeURIComponent(v); } catch (e) {} q[k] = v; } });
  if ((!("inv" in q) && !q.grp) || LIVE) return false;   /* Christmas Live has no landing card: the page is the point */
  var g = /^[a-z0-9]{8,16}$/.test(q.g || q.grp || "") ? (q.g || q.grp) : "";
  S.from = cleanName(q.inv || ""); S.g = g; S.title = pageTitle(); S.ev = pageEvent();
  var mine = g && myGroups()[g];
  if (mine && mine.name) { S.mine = mine.name; S.view = "joined"; }
  /* an alert (#grp=) brings back someone already in the group: they keep the role and depth they had */
  if ("inv" in q) { DEPTH = /^[1-9]$/.test(q.d || "") ? +q.d : 1; ROLE = mine && mine.own ? "sender" : "friend"; if (ROLE === "sender") DEPTH = 0; else if (g) saveGroup(g, { d: DEPTH }); }
  else if (mine) { ROLE = mine.own ? "sender" : "friend"; DEPTH = mine.own ? 0 : (mine.d || 1); }
  var src = (/[?&]utm_source=([a-z0-9_-]{1,20})/i.exec(location.search) || [])[1] || "none";
  ga("invite_land", { has_group: g ? 1 : 0, view: q.grp ? "alert" : "link", method: src, returning: mine ? 1 : 0 });
  if (!GROUPS) { open(); ga("invite_card_view", { view: "gift" }); return true; }
  api("g", { path: PATH, g: g, from: S.from, title: S.title, dev: DEV }).then(function (r) {
    /* no group service (not set up yet, or down): give the page back its old "Matt invited you" card */
    if (!r || !r.ok) { html.classList.remove("rgi-land"); ga("invite_land_fallback", { method: src }); return; }
    if (r.mine) { S.mine = r.mine; S.view = "joined"; }
    if (S.g && S.mine) saveGroup(S.g, { t: Date.now(), title: S.title, name: S.mine, joined: 1 });
    open();
    apply(r, "force");
    ga("invite_card_view", { view: S.mine ? "joined" : "join" });
  });
  return true;
}

/* ---------- "Sarah is in": alerts for people in a group, on their next visit ---------- */
function alerts() {
  var m = myGroups(); if (!Object.keys(m).length && !Object.keys(get("rgi-own", {})).length) return;
  var since = get("rgi-since", ""), seen = get("rgi-seen", {});
  api("mine", { dev: DEV, since: since }).then(function (r) {
    if (!r || !r.ok) return; put("rgi-since", r.now);
    var list = (r.joins || []).filter(function (x) { var k = x.g + "|" + x.n + "|" + x.t; if (seen[k]) return false; seen[k] = 1; return true; }).reverse();
    put("rgi-seen", seen);
    if (!list.length) return;
    list.forEach(function (x, i) {
      var who = x.n || "A friend", title = x.title || "your Christmas plan", href = x.path + "#grp=" + x.g;
      var msg = who + " is in for " + title;
      ga("invite_alert", { where: html.classList.contains("rhub-on") ? "bell" : "toast" });
      try { w.dispatchEvent(new CustomEvent("rhub-note", { detail: { id: "rgi-" + x.g + "-" + i, title: msg, cta: "See group", href: href } })); } catch (e) {}
      if (!html.classList.contains("rhub-on") && i === list.length - 1) toast(list.length > 1 ? names(list.map(function (y) { return y.n || "A friend"; }).slice(0, 3)) + " said yes to your invites" : msg, href, "See who is going");
    });
  });
}

/* ---------- the bar and the share sheet (built by the footer script): who sees them, opens them, and which channel they pick ---------- */
/* ---------- the reward for sharing (Dec 16 2026, Matt: "add a reward if they share ... after they share give them promo
   code RALLYFREE4LIFE and have link: /ad-free ... make it epic") ----------
   The reward is the Christmas Event Lifetime Pass (every ad gone, for life; Matt renamed it Dec 16: "share and get
   christmas event lifetime pass for free", then the same day "change it to 20% off lifetime pass when you share not
   free"). Sharing by any channel unlocks the code; it is
   kept on this device (rgr-won), and the gold pill on the bar then reads "Your pass code" and opens this again. */
var CODE = "SHARE20", PASS = "/ad-free", rwPend = null;
function won() { return get("rgr-won", null); }
function pillWon() { var g = $(".rgr-tab"); if (g) { g.classList.add("is-won"); g.setAttribute("aria-label", "Your pass code"); var s = $("span", g); if (s) s.textContent = "Your pass code"; } }
function unlock(method) {
  if (won()) return;
  put("rgr-won", { t: Date.now(), m: method }); pillWon();
  ga("invite_reward_unlock", { method: method });
  setTimeout(function () { reward("unlock"); }, 350);
}
/* a channel button takes them to another app: give the reward when they come back (or after a moment where the page never left) */
function pend(method) {
  if (won() || rwPend) return;
  var done = false, fire = function () { if (done) return; done = true; rwPend = null; d.removeEventListener("visibilitychange", vis); unlock(method); };
  var vis = function () { if (!d.hidden) setTimeout(fire, 500); };
  rwPend = method;
  if (/copy/.test(method)) { setTimeout(fire, 900); return; }
  d.addEventListener("visibilitychange", vis);
  setTimeout(function () { if (!d.hidden) fire(); }, 4500);
}
function reward(from) {
  addCss();
  if (!won()) {   /* the pill before sharing: straight to the share sheet, which says what they get */
    ga("invite_reward_click", { inv_from: from });
    if (!openSheet()) { var u = location.origin + PATH; (w.navigator.share ? w.navigator.share({ title: pageTitle(), url: u }) : w.navigator.clipboard.writeText(u).then(function () { unlock("copy"); })).catch(function () {}); }
    return;
  }
  if ($(".rgw")) return;
  var back = d.activeElement, first = from === "unlock";
  var box = d.createElement("div"); box.className = "rgw";
  box.innerHTML = '<div class="rgw__bg"></div><div class="rgw__c" role="dialog" aria-modal="true" aria-labelledby="rgw-h" tabindex="-1">'
    + '<div class="rgi__fx" aria-hidden="true"></div><button type="button" class="rgh__x" aria-label="Close">\u00d7</button>'
    + '<h2 class="rgw__h" id="rgw-h">' + (first ? "You unlocked 20% off" : "Your pass code") + "</h2>"
    + '<p class="rgw__p">' + (first ? "Thank you for sharing. " : "") + "This code takes 20% off the Christmas Event Lifetime Pass: every ad gone, on every page, for life.</p>"
    + '<div class="rgw-tk"><div class="rgw-tk__a" aria-hidden="true">' + TRAIN + '</div><div class="rgw-tk__b"><span>Your code</span><b class="rgw-code">' + CODE + '</b><small>20% off the Christmas Event Lifetime Pass.</small></div></div>'
    + '<a class="rgi__b wide rgw-go" href="' + PASS + '" target="_blank" rel="noopener">Copy code and get the pass</a>'
    + '<button type="button" class="rgi__b line wide rgw-cp">Copy code</button>'
    + '<p class="rgw__n">Paste the code at checkout. It is saved here: tap Your pass code on the bar any time.</p>'
    + '<p class="rgi__sr" aria-live="polite" id="rgw-live"></p></div>';
  d.body.appendChild(box); html.classList.add("rgh-open");
  ga("invite_reward_view", { inv_from: from });
  var c = $(".rgw__c", box), shut = function () { box.remove(); html.classList.remove("rgh-open"); try { back && back.focus && d.contains(back) && back.focus(); } catch (e) {} };
  var copy = function (say) { try { w.navigator.clipboard.writeText(CODE).then(function () { var b = $(".rgw-cp", box); if (b) b.textContent = "Copied"; var lv = $("#rgw-live", box); if (lv && say) lv.textContent = "Code copied"; }, function () {}); } catch (e) {} };
  $(".rgw__bg", box).onclick = shut; $(".rgh__x", box).onclick = shut;
  $(".rgw-cp", box).onclick = function () { ga("invite_reward_copy", {}); copy(1); };
  $(".rgw-code", box).onclick = function () { ga("invite_reward_copy", { target: "code" }); copy(1); };
  $(".rgw-go", box).addEventListener("click", function () { ga("invite_reward_go", {}); copy(0); });
  ["click", "pointerdown", "mousedown", "touchstart", "touchend"].forEach(function (ev) { box.addEventListener(ev, function (e) { e.stopPropagation(); }, false); });
  box.addEventListener("keydown", function (e) {
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); shut(); return; }
    if (e.key !== "Tab") return;
    var f = [].filter.call(box.querySelectorAll("button,a[href]"), function (x) { return x.offsetParent !== null; }); if (!f.length) return;
    if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  if (first) confettiIn(box);
  setTimeout(function () { if (phone()) c.focus({ preventScroll: true }); else $(".rgw-go", box).focus(); }, 60);
}
function confettiIn(box) {
  var fx = $(".rgi__fx", box); if (!fx || reduced()) return;
  var cs = ["#c8102e", "#f2c14e", "#2fbf71", "#0b1530", "#fff"], h = "";
  for (var i = 0; i < 36; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;background:" + cs[i % cs.length] + ";animation-delay:" + (Math.random() * .5).toFixed(2) + "s;animation-duration:" + (1.5 + Math.random()).toFixed(2) + 's"></i>';
  fx.innerHTML = h; setTimeout(function () { fx.innerHTML = ""; }, 3000);
}
/* the share sheet says what sharing gets them, right under its heading */
function sheetReward() {
  var p = $(".ris .ris__p") || $(".ris .ris__h"); if (!p || $(".ris .rgr-note")) return;
  addCss();
  var n = d.createElement("p"); n.className = "rgr-note";
  n.innerHTML = won() ? "<b>20% off unlocked.</b> Your code is on the bar." : "<b>Share and get 20% off the Christmas Event Lifetime Pass.</b> Every ad gone, for life. Your code appears as soon as you share.";
  p.parentNode.insertBefore(n, p.nextSibling);
}
/* ---------- social networks on the share sheet (Dec 16 2026, Matt: "put next door first and the other social media
   networks on invite so we get social sharing") ----------
   The footer script builds the sheet with the networks behind "More". Here Nextdoor is added and put first, and the
   networks are brought onto the sheet itself: one row of the biggest, then the ways to send it to one person, then the rest. */
var NET_ORDER = ["nextdoor", "facebook", "instagram", "tiktok", "share", "whatsapp", "sms", "email", "pinterest", "x", "threads", "reddit", "linkedin", "bluesky", "copy", "copymsg"];
function sheetSocial() {
  var g = $(".ris .ris__g:not(.ris__g--more)"); if (!g || g.getAttribute("data-rgn")) return;
  var tpl = $(".ris__n[data-net]", g); if (!tpl) return;
  g.setAttribute("data-rgn", "1");
  var nd = d.createElement("button"); nd.type = "button"; nd.className = "ris__n"; nd.setAttribute("data-net", "nextdoor");
  nd.innerHTML = '<span class="ris__i" style="background:#1f7a3d"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10v9h11v-9"/><path d="M10 19v-5h4v5"/></svg></span><span>Nextdoor</span>';
  nd.addEventListener("click", function (e) {
    e.preventDefault();
    var nm = cleanName(($(".ris input") || {}).value), ta = $(".ris textarea"), msg = ((ta && ta.value) || "").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    var u = location.origin + PATH + "?utm_source=nextdoor&utm_medium=share&utm_campaign=invite_bar&utm_content=" + KIND + "#inv=" + encodeURIComponent(nm || "A neighbor");
    if (LIVE) { u = liveUrl("nextdoor"); msg = liveMsg(); }
    try { if (w.gtag) w.gtag("event", "share", { method: "nextdoor", content_type: KIND, item_id: PATH, with_name: nm ? 1 : 0, placement: "invite_sheet" }); } catch (x) {}
    w.open("https://nextdoor.com/sharekit/?source=rallytakesthetrain&body=" + encodeURIComponent((msg ? msg + " " : "") + u), "_blank", "noopener");
  });
  var by = {}; [].forEach.call(d.querySelectorAll(".ris .ris__g .ris__n[data-net]"), function (b) { by[b.getAttribute("data-net")] = b; });
  by.nextdoor = nd;
  var rest = [].filter.call(g.children, function (b) { return NET_ORDER.indexOf(b.getAttribute && b.getAttribute("data-net")) < 0; });   /* More, and anything new */
  NET_ORDER.forEach(function (k) { if (by[k]) g.appendChild(by[k]); });
  rest.forEach(function (b) { g.appendChild(b); });
}
w.rttInviteReward = reward;
if (w.__rgrWant) { w.__rgrWant = 0; setTimeout(function () { reward("bar"); }, 0); }
function track() {
  var seen = false, tries = 0, iv = setInterval(function () {
    var r = $(".rib"); tries++;
    if (r && !seen) { var cs = w.getComputedStyle(r); if (cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity > .5 && r.getBoundingClientRect().height > 0) { seen = true; ga("invite_bar_view", {}); } }
    if (seen || tries > 90) clearInterval(iv);
  }, 1000);
  d.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest(".rgh-tab,.rgr-tab,.rgh-q,.rgh,.rgw,.rgi")) return;
    var b;
    if (t.closest(".rib")) {
      if (t.closest(".rib__x")) ga("invite_bar_close", {});
      else if ((b = t.closest(".rib__go,.rib__tx"))) ga("invite_bar_click", { target: b.className.indexOf("rib__go") >= 0 ? "button" : "words" });
      return;
    }
    if (t.closest(".rhub-inv button")) { ga("invite_bar_click", { target: "inpage" }); return; }
    if ((b = t.closest(".ris button, .ris a[href]"))) {
      if (b.className.indexOf("ris__x") >= 0) { ga("invite_sheet_close", {}); return; }
      var lab = (b.textContent || "").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 24); if (!lab) return;
      var nm = $(".ris input");
      var mth = lab.replace(/[^a-z0-9]+/g, "_");
      if (!/^(share|more)$/.test(mth) || !w.navigator.share) pend(mth);
      ga("invite_share_click", { method: mth, with_name: nm && nm.value.trim() ? 1 : 0, big: b.className.indexOf("ris__big") >= 0 ? 1 : 0 });
    }
  }, true);
}
/* ---------- Christmas Live: the bar and its share sheet, built here (Dec 17 2026; see LIVE_PATH in index.js) ----------
   Same markup and class names as the footer script's bar and sheet, so the loader adds How it works and the gold pill,
   the phone hub docks the bell in it, and the sheet gets the reward note, "How this works", Nextdoor and the network
   order from the functions above. On a phone the Share button opens the phone's own share sheet. */
/* Dec 17 2026 (Matt: "make it better"): the message carries the page's own live numbers ("from 742 cities ... 4,167
   videos"); the sender's first name rides on the link, so family see "Matt shared Christmas Live with you" on the bar
   and are asked to pass it on; the page's own Share button opens this same share; and the computer sheet has the other
   networks too. */
var LIVE_TXT = "Share Christmas Live with family", LIVE_MSG = "Watch Christmas live around the world with us. New videos every day until Christmas:";
function liveNum(k) { var b = $('.stats b[data-k="' + k + '"]'), v = b ? +(b.getAttribute("data-v") || 0) : 0; return v > 0 ? v.toLocaleString("en-US") : ""; }
function liveMsg() { var c = liveNum("c"), p = liveNum("p"); return c && p ? "Watch Christmas live from " + c + " cities around the world with us. " + p + " videos, and new ones every day until Christmas:" : LIVE_MSG; }
function liveName() { var i = $(".ris.rgl .ris__nm"), n = i ? i.value : ""; if (!i) { try { n = localStorage.getItem("rib-name-v1") || ""; } catch (e) {} } return cleanName(n); }
function liveUrl(src) { var n = liveName(); return location.origin + PATH + "?utm_source=" + src + "&utm_medium=share&utm_campaign=invite_bar&utm_content=live" + (n ? "#inv=" + encodeURIComponent(n) : ""); }
function liveCss() {
  if ($("#rgl-css")) return; var s = d.createElement("style"); s.id = "rgl-css";
  s.textContent = ".rib.rgl{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;width:min(600px,calc(100vw - 16px));font-family:Nunito,system-ui,-apple-system,sans-serif}"
    + ".rib.rgl .rib__in{display:flex;align-items:center;gap:9px;padding:7px 7px 7px 8px;border-radius:26px;background:linear-gradient(#fffdf7,#fff6e6);border:1.5px solid #f2c14e;box-shadow:0 12px 28px -10px rgba(11,21,48,.55)}"
    + ".rib.rgl .rib__ic{flex:none;width:42px;height:42px;border-radius:50%;overflow:hidden;background:#fff;border:1px solid #f2c14e}.rib.rgl .rib__ic img{display:block;width:100%;height:100%;object-fit:cover}"
    + ".rib.rgl .rib__tx{display:block;margin:0;padding:0;border:0;background:none;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}"
    + ".rib.rgl .rib__t{display:block;color:#7a0c1e;font:800 14px/1.22 Nunito,system-ui,sans-serif}.rib.rgl .rib__s{display:none}"
    + ".rib.rgl .rib__go{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;height:44px;padding:0 16px;border:0;border-radius:999px;background:#c8102e;color:#fff;font:800 15px/1 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}.rib.rgl .rib__go svg{width:18px;height:18px}"
    + ".rib.rgl .rib__x{flex:none;width:32px;height:44px;margin:0;padding:0;border:0;background:none;color:#7a6a52;font-size:22px;line-height:1;cursor:pointer}"
    + ".rib.rgl button:focus-visible{outline:3px solid #c8102e;outline-offset:2px}"
    + "@media (max-width:759px){.rib.rgl .rib__go{padding:0;width:44px}.rib.rgl .rib__go span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.rib.rgl .rib__t{font-size:13.5px}}"
    + ".ris.rgl{position:fixed;inset:0;z-index:2147483200;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,-apple-system,sans-serif}"
    + ".ris.rgl[hidden]{display:none}.ris.rgl .rgl__bg{position:absolute;inset:0;background:rgba(11,21,48,.6)}"
    + ".ris.rgl .ris__b{position:relative;box-sizing:border-box;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 40px);overflow:auto;padding:20px;border-radius:24px;border:2px solid #f2c14e;background:#fffaf1;color:#24301f}"
    + "@media (max-width:759px){.ris.rgl{align-items:flex-end}.ris.rgl .ris__b{width:100%;max-height:92dvh;border-radius:24px 24px 0 0;border-width:2px 0 0;padding:18px 18px calc(16px + env(safe-area-inset-bottom))}}"
    + ".ris.rgl .ris__hd{position:relative;padding-right:44px}.ris.rgl .ris__h{margin:0 0 4px;font:800 23px/1.15 Fraunces,Georgia,serif;color:#7a0c1e}.ris.rgl .ris__p{margin:0;font:600 14.5px/1.4 Nunito,system-ui,sans-serif;color:#5b4636}"
    + ".ris.rgl .ris__x{position:absolute;top:-8px;right:-8px;width:44px;height:44px;border:0;border-radius:50%;background:none;color:#5b4636;font-size:26px;cursor:pointer}"
    + ".ris.rgl .ris__g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}"
    + ".ris.rgl .ris__n{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:72px;margin:0;padding:10px 2px 8px;border:1.5px solid #efe3cc;border-radius:14px;background:#fff;color:#24301f;font:700 12.5px/1.15 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}"
    + ".ris.rgl .ris__i{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;color:#fff}.ris.rgl .ris__i svg{width:20px;height:20px}"
    + ".ris.rgl .ris__ml{display:block;margin:14px 0 5px;font:800 13px/1.2 Nunito,system-ui,sans-serif;color:#24301f}.ris.rgl .ris__ml i{font-style:normal;font-weight:600;color:#7a6a52}"
    + ".ris.rgl .ris__nm{box-sizing:border-box;width:100%;height:46px;padding:0 12px;border:2px solid #d9c7a3;border-radius:12px;background:#fff;color:#0b1530;font:700 16px/1 Nunito,system-ui,sans-serif}.ris.rgl .ris__nm:focus{outline:0;border-color:#c8102e}"
    + ".rib.rgl .rib__s.on{display:block;margin-top:1px;color:#6b5a4a;font:700 12.5px/1.2 Nunito,system-ui,sans-serif}"
    + ".ris.rgl button:focus-visible{outline:3px solid #c8102e;outline-offset:2px}";
  d.head.appendChild(s);
}
function liveShare(from) {
  if (phone() && w.navigator.share) { w.navigator.share({ title: "Christmas Live Around the World", text: liveMsg(), url: liveUrl("native") }).catch(function () {}); try { w.gtag && w.gtag("event", "share", { method: "native", content_type: "live", item_id: PATH, placement: from }); } catch (e) {} return; }
  liveSheet();
}
function liveSheet() {
  var s = $(".ris.rgl"); if (s) { s.hidden = false; var f = $(".ris__n", s); f && f.focus(); return; }
  var back = d.activeElement, ic = function (bg, path) { return '<span class="ris__i" style="background:' + bg + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + "</svg></span>"; };
  var nets = [["facebook", "Facebook", "#1877f2", '<path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6H14v-6h2.5l.5-3.5h-3V8.6c0-.4.2-.6.6-.6z" fill="currentColor" stroke="none"/>'],
    ["whatsapp", "WhatsApp", "#25d366", '<path d="M4.5 19.5 5.6 16A7.5 7.5 0 1 1 8 18.4z"/>'], ["sms", "Text", "#34c759", '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>'],
    ["email", "Email", "#7a0c1e", '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'], ["x", "X", "#111", '<path d="M5 5l14 14M19 5 5 19"/>'],
    ["pinterest", "Pinterest", "#bd081c", '<path d="M12 4v10M9 20l3-12"/><circle cx="12" cy="9" r="5"/>'], ["threads", "Threads", "#111", '<circle cx="12" cy="12" r="4"/><path d="M16 12c0 5-2 8-5 8a8 8 0 1 1 7-12"/>'],
    ["reddit", "Reddit", "#ff4500", '<circle cx="12" cy="13" r="6"/><path d="M9.5 13h.01M14.5 13h.01M9.5 16c1.5 1 3.5 1 5 0M12 7l1-3 3 1"/>'], ["linkedin", "LinkedIn", "#0a66c2", '<path d="M7 10v7M7 7v.01M11 17v-4a2.5 2.5 0 0 1 5 0v4M11 10v7"/>'],
    ["bluesky", "Bluesky", "#0085ff", '<path d="M4 7c3 0 6 3 8 6 2-3 5-6 8-6 0 4-1 7-4 7 2 1 2 4-1 4-2 0-3-2-3-4 0 2-1 4-3 4-3 0-3-3-1-4-3 0-4-3-4-7z"/>'], ["telegram", "Telegram", "#229ed9", '<path d="m4 12 16-7-3 15-5-4-3 3v-5l8-6"/>'],
    ["copy", "Copy link", "#5b4636", '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>']];
  s = d.createElement("div"); s.className = "ris rgl"; s.setAttribute("role", "dialog"); s.setAttribute("aria-modal", "true"); s.setAttribute("aria-labelledby", "rgl-h");
  s.innerHTML = '<div class="rgl__bg"></div><div class="ris__b"><div class="ris__hd"><div><p class="ris__h" id="rgl-h">' + LIVE_TXT + '</p><p class="ris__p">Send it to grandparents, cousins and friends, so they can watch Christmas around the world with you.</p></div><button type="button" class="ris__x" aria-label="Close">\u00d7</button></div>'
    + '<label class="ris__ml" for="rgl-nm">Your first name <i>optional, so they know it is you</i></label><input class="ris__nm" id="rgl-nm" type="text" maxlength="20" autocomplete="given-name" autocapitalize="words">'
    + '<div class="ris__g">' + nets.map(function (n) { return '<button type="button" class="ris__n" data-net="' + n[0] + '">' + ic(n[2], n[3]) + "<span>" + n[1] + "</span></button>"; }).join("") + "</div></div>";
  var shut = function () { s.hidden = true; try { back && back.focus && back.focus(); } catch (e) {} };
  $(".rgl__bg", s).onclick = shut; $(".ris__x", s).onclick = shut;
  s.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); shut(); } });
  var E = encodeURIComponent;
  [].forEach.call(s.querySelectorAll(".ris__n"), function (b) { b.addEventListener("click", function () {
    var n = b.getAttribute("data-net"), u = liveUrl(n), t = liveMsg();
    try { var nm0 = liveName(); if (nm0) localStorage.setItem("rib-name-v1", nm0); } catch (e) {}
    try { w.gtag && w.gtag("event", "share", { method: n, content_type: "live", item_id: PATH, placement: "invite_sheet" }); } catch (e) {}
    if (n === "copy") { try { w.navigator.clipboard.writeText(u).then(function () { var sp = $("span:last-child", b); if (sp) sp.textContent = "Copied"; }, function () {}); } catch (e) {} return; }
    var href = n === "pinterest" ? "https://www.pinterest.com/pin/create/button/?url=" + E(u) + "&description=" + E(t) : n === "threads" ? "https://www.threads.net/intent/post?text=" + E(t + " " + u)
      : n === "reddit" ? "https://www.reddit.com/submit?url=" + E(u) + "&title=" + E("Christmas Live Around the World") : n === "linkedin" ? "https://www.linkedin.com/sharing/share-offsite/?url=" + E(u)
      : n === "bluesky" ? "https://bsky.app/intent/compose?text=" + E(t + " " + u) : n === "telegram" ? "https://t.me/share/url?url=" + E(u) + "&text=" + E(t)
      : n === "facebook" ? "https://www.facebook.com/sharer/sharer.php?u=" + E(u) : n === "whatsapp" ? "https://wa.me/?text=" + E(t + " " + u) : n === "x" ? "https://twitter.com/intent/tweet?text=" + E(t) + "&url=" + E(u)
      : n === "sms" ? "sms:?&body=" + E(t + " " + u) : "mailto:?subject=" + E("Christmas Live Around the World") + "&body=" + E(t + "\n\n" + u);
    if (n === "sms" || n === "email") location.href = href; else w.open(href, "_blank", "noopener");
  }); });
  d.body.appendChild(s);
  try { var nm = cleanName(localStorage.getItem("rib-name-v1") || ""); if (nm) $(".ris__nm", s).value = nm; } catch (e) {}
  var f = $(".ris__n", s); f && f.focus();
}
function liveBar() {
  if (!LIVE || $(".rib")) return;
  try { if (sessionStorage.getItem("rgl-x")) return; } catch (e) {}
  liveCss();
  var b = d.createElement("div"); b.className = "rib rgl"; b.setAttribute("role", "region"); b.setAttribute("aria-label", LIVE_TXT);
  b.innerHTML = '<div class="rib__in"><span class="rib__ic" aria-hidden="true"><img src="https://www.rallytakesthetrain.com/img/book/image/upload/f_auto,q_auto,c_fill,w_104,h_104/v1791955306/Rally_Takes_The_Train_Christmas.png" alt="" width="52" height="52"></span>'
    + '<button type="button" class="rib__tx"><span class="rib__t">' + LIVE_TXT + '</span><span class="rib__s"></span></button>'
    + '<button type="button" class="rib__go" aria-haspopup="dialog" aria-label="' + LIVE_TXT + '">' + ICON.share + "<span>Share</span></button>"
    + '<button type="button" class="rib__x" aria-label="Close">\u00d7</button></div>';
  /* arrived by a family member's link: say who sent it, and ask them to pass it on */
  var from = cleanName((/(?:^|[#&])inv=([^&]*)/.exec(location.hash) || [])[1] ? decodeURIComponent((/(?:^|[#&])inv=([^&]*)/.exec(location.hash) || [])[1]) : "");
  if (from) { ROLE = "friend"; DEPTH = 1; $(".rib__t", b).textContent = from + " shared Christmas Live with you"; var sub = $(".rib__s", b); sub.textContent = "Pass it on to your family"; sub.className = "rib__s on";
    ga("invite_land", { view: "link", method: (/[?&]utm_source=([a-z0-9_-]{1,20})/i.exec(location.search) || [])[1] || "none", has_group: 0 }); }
  /* the page's own Share button opens this same share, so it earns the same reward */
  d.addEventListener("click", function (e) { var k = e.target && e.target.closest ? e.target.closest(".ksh") : null; if (!k) return; e.preventDefault(); e.stopImmediatePropagation(); ga("invite_bar_click", { target: "page_button" }); liveShare("page"); }, true);
  $(".rib__tx", b).addEventListener("click", function () { liveShare("words"); });
  $(".rib__go", b).addEventListener("click", function () { liveShare("button"); });
  $(".rib__x", b).addEventListener("click", function () { b.remove(); try { sessionStorage.setItem("rgl-x", "1"); } catch (e) {} });
  d.body.appendChild(b);
  /* on a computer the "My Christmas plan" bar sits in the same spot: stay just above it while it is showing */
  var place = function () { if (!d.contains(b)) return; var r = $(".rpl-bar"), up = 0;
    if (r && !phone()) { var cs = w.getComputedStyle(r), bx = r.getBoundingClientRect(); if (cs.display !== "none" && cs.visibility !== "hidden" && bx.height > 0 && bx.top < w.innerHeight) up = Math.round(w.innerHeight - bx.top + 10); }
    var v = up ? up + "px" : ""; if (b.style.bottom !== v) b.style.bottom = v; };
  place(); setInterval(place, 1500);
}
liveBar();
wrapShare(); track();
watchSheet();
if (!landing()) setTimeout(alerts, 400);
w.addEventListener("hashchange", function () { if (!S.open) landing(); });
})();`;
