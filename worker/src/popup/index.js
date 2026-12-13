/* The email pop-up, v10: Matt and Kelsey's family version, served by the Worker (Dec 9 2026, Matt: "use our christmas
   family picture and say, Hi! We're Matt and Kelsey ... drive users to our most valuable pages", then "use r2 for
   images. make this 10 x better. auto detect city based on where they are. make it advanced ... remove downside. we can
   collapse and have them engage if they are interested. make it mobile first").

   Before: "RTT Christmas alerts pop-up v7/v8", an inline script in Squarespace's site-wide footer code injection: a
   modal that covered the page on a timer, on 60% scroll or on exit intent, in 33 languages.

   Now, on English pages:
   - a slim bar at the bottom (the family's faces, "Hi, we're Matt and Kelsey" and one line about what is on near the
     visitor this weekend). It covers nothing; it opens into the full card only when tapped (or, on a computer, once on
     exit intent). Closing the bar counts as a "no thanks" with the same snooze as before (3 days, 10 days, then never).
   - the card: the family photo, a two line hello with "Read our story" for the rest, what is on near the visitor this
     weekend (real events, the closest Christmas train, Christmas Live videos filmed nearby), the email form with the
     city already filled in, and the four ways into the site (the book, trains, events, Christmas Live).
   - where the visitor is comes from Cloudflare (request.cf), read by POPUP_NEAR_PATH; nothing about them is stored.
     The page's own city wins (a Denver guide asks about Denver), then a city they typed before, then Cloudflare's.
   - the photos are in R2 (TR_PHOTOS, bucket rally-event-images, under popup/). A photo missing from R2 is copied there
     from this repo (worker/assets/popup/) the first time it is asked for, so nothing needs uploading by hand.
   Other languages keep the v8 pop-up exactly as it is. Leads go to the same Zapier hook with the same fields, plus
   where the city came from, and the same GA4, Google Ads, Meta and TikTok events (popup_copy "v10_family").

   Safe fallback: popupGuard adds one line to the old pop-up's script ("stop if v10 is running"). v10 sets that flag
   only once it has decided to run, so if its file fails to load, the old pop-up runs as it always has.
   Retire after Christmas: the bar stops asking for emails after Dec 22 and goes away after Dec 26 on its own.
   Full write-up: docs/popup.md. Tests: test/popup.test.mjs. */
import { POPUP_JS } from "./popup-assets.js";
export { POPUP_JS };

/* ---------- on / off ---------- */
// Dec 13 2026 (Matt: "can you turn off this sitewide pop up? It isn't doing anything"): POPUP_ON = false.
// Off, the page still loads /rtt/popup.<hash>.js, but that file is POPUP_OFF_JS: no bar, no card, no form, no
// near.json call. It does the one thing v10 did that must outlive it: on an English page it sets window.__rxp10, so
// the old v8 pop-up in Squarespace's footer keeps standing down (popupGuard) instead of coming back. Its English test
// is v10's own (?lang=, the content's lang, then <html lang>), so other languages keep v8 exactly as before.
// Pages cached with the v10 address get the off file too (popupAsset serves POPUP_SERVED for any /rtt/popup.*.js).
// Turn it back on: POPUP_ON = true, nothing else. docs/popup.md "Off since Dec 13 2026".
export const POPUP_ON = false;
export const POPUP_OFF_JS = '(function(){var w=window,d=document,E=d.documentElement;try{if(w.top!==w)return}catch(e){return}'
  + 'var p=location.pathname.replace(/\\/+$/,"")||"/";if(/^\\/(cart|checkout|commerce|account|config|s|shop|ad-free)(\\/|$)/.test(p))return;'
  + 'var l=(location.search.match(/[?&]lang=([a-z-]+)/i)||[])[1];'
  + 'if(!l){var t=d.querySelector("#page div[lang], main div[lang], article div[lang], section[lang], [data-ke-lang]");'
  + 'l=t&&(t.getAttribute("lang")||t.getAttribute("data-ke-lang"))||E.getAttribute("lang")||"en"}'
  + 'if(/^en\\b/i.test(l))w.__rxp10=1})();';
export const POPUP_SERVED = POPUP_ON ? POPUP_JS : POPUP_OFF_JS;

function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const POPUP_JS_PREFIX = "/rtt/popup.";
export const POPUP_JS_PATH = POPUP_JS_PREFIX + fnv(POPUP_SERVED) + ".js";
export const POPUP_NEAR_PATH = "/rtt/popup/near.json";
export const POPUP_IMG_PREFIX = "/rtt/popup/img/";
export const POPUP_IMG_NAMES = /^family-(?:hero-(?:480|960)\.(?:webp|jpg)|avatar-(?:96|192)\.webp)$/;
const POPUP_IMG_SRC = "https://raw.githubusercontent.com/stridematt/sitemaps/main/worker/assets/popup/";

/* ---------- the old pop-up steps aside when v10 runs ---------- */
// The v8 script (Squarespace footer) starts: (function (run) {...})(function () { 'use strict'; /* === SETTINGS === */
// var CFG = { hook: ... The guard goes right after 'use strict'. A later edit of that block in Squarespace that changes
// this opening simply stops matching: then both could run, which test/popup.test.mjs catches on the saved live pages.
const OLD_SIG = "popup_name: 'christmas_weekly_alerts'";
const OLD_OPEN = /(\}\)\(function \(\) \{\s*'use strict';)(\s*\/\*\s*=+\s*SETTINGS\s*=+\s*\*\/\s*var CFG = \{\s*hook:)/;
export const POPUP_GUARD = " if (window.__rxp10) return;";
export function popupGuard(html) {
  const s = String(html || "");
  if (!s.includes(OLD_SIG) || s.includes(POPUP_GUARD)) return s;
  return s.replace(OLD_OPEN, "$1" + POPUP_GUARD + "$2");
}

/* ---------- the book as a gift, in the "lose the ads" dialog after a sign-up ---------- */
// Dec 9 2026 (Matt: "on the lose the ads part of the pop up after they submit add get the book as a gift for someone
// special for christmas and add a button to" the book on Amazon). That dialog is "RTT post-signup ad-free prompt v2"
// in Squarespace's footer code injection; its markup is one string in its script. The Worker adds the gift section
// inside that string, just above "No thanks, keep the ads", and its style to <head>. A later edit of the block in
// Squarespace that changes the anchor simply stops matching and the dialog shows as before.
export const AF_BOOK_URL = "https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL";
const AF_ANCHOR = '<button type="button" class="no">No thanks, keep the ads</button></div>\';';
// no single quotes, no line breaks: it sits inside a single-quoted JavaScript string
export const AF_BOOK = '<div class="gf"><p class="gk">A gift for someone special</p><p class="gt">Give Rally Takes the Train this Christmas, the corgi picture book that started it all.</p>'
  + '<a class="gb" href="' + AF_BOOK_URL + '" target="_blank" rel="noopener">Get the book on Amazon<span class="gs"> (opens in a new tab)</span></a></div>';
const AF_BOOK_CSS = '<style id="rtt-af-book">'
  + '#rtt-af-ask .gf{margin:18px 0 2px;padding:16px 14px 14px;border-radius:16px;background:#f5ecdc;border:1px solid #e6dccd;text-align:center}'
  + '#rtt-af-ask .gk{margin:0 0 4px!important;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#c8102e}'
  + '#rtt-af-ask .gt{margin:0 0 12px!important;font-size:15px;line-height:1.45;color:#4e4a44}'
  + '#rtt-af-ask .gb{display:flex;align-items:center;justify-content:center;min-height:50px;padding:0 18px;border-radius:13px;background:#1f3b2d;color:#fff!important;font-size:16px;font-weight:800;text-decoration:none!important}'
  + '#rtt-af-ask .gb:hover{background:#163024}#rtt-af-ask .gb:focus-visible{outline:3px solid #1f3b2d;outline-offset:3px}'
  + '#rtt-af-ask .gs{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}'
  + '</style>';
export function afBook(html) {
  const s = String(html || "");
  if (!s.includes(AF_ANCHOR) || s.includes('class="gf"><p class="gk">')) return s;
  let out = s.replace(AF_ANCHOR, AF_BOOK + AF_ANCHOR);
  if (!out.includes('id="rtt-af-book"')) { const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + AF_BOOK_CSS + out.slice(h); }
  return out;
}

/* ---------- the loader on every page ---------- */
// data-rtt-inline: the Worker's externalize step leaves it alone. defer: it runs after the page is read and before
// DOMContentLoaded, which is when the old pop-up's script starts, so the flag is always set in time.
export const POPUP_LOADER = `<script id="rtt-pop0" src="${POPUP_JS_PATH}" defer data-rtt-inline></script>`;
const SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free)(\/|$)/;
export function popupInject(html, path) {
  if (!html) return html;
  let out = afBook(popupGuard(html));
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (SKIP.test(p) || out.includes('id="rtt-pop0"')) return out;
  const h = out.indexOf("</head>");
  return h < 0 ? out : out.slice(0, h) + POPUP_LOADER + out.slice(h);
}

/* ---------- the script ---------- */
// named by its content, so kept a year; an older name (from a page cached before a change) gets today's script, briefly
export function popupAsset(pathname, method) {
  return new Response(method === "HEAD" ? null : POPUP_SERVED, { headers: { "content-type": "application/javascript; charset=utf-8", "x-content-type-options": "nosniff", "cache-control": pathname === POPUP_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
}

/* ---------- the photos, from R2 ---------- */
export async function popupImage(pathname, request, ctx, env, f = fetch) {
  const name = pathname.slice(POPUP_IMG_PREFIX.length);
  if (!POPUP_IMG_NAMES.test(name)) return new Response("Not found", { status: 404 });
  const type = name.endsWith(".jpg") ? "image/jpeg" : "image/webp", key = "popup/" + name, r2 = env && env.TR_PHOTOS;
  const ok = (body, how) => new Response(request.method === "HEAD" ? null : body, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "access-control-allow-origin": "*", "x-rtt-img": how } });
  try { if (r2) { const o = await r2.get(key); if (o) return ok(o.body, "r2"); } } catch (e) { }
  // not in R2 yet: copy it from the repo, keep it, serve it
  try {
    const up = await f(POPUP_IMG_SRC + name, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (!up.ok) throw new Error("source " + up.status);
    const buf = await up.arrayBuffer();
    if (!buf || buf.byteLength < 500) throw new Error("empty");
    if (r2) { const put = r2.put(key, buf, { httpMetadata: { contentType: type, cacheControl: "public, max-age=31536000, immutable" } }).catch(() => { }); if (ctx && ctx.waitUntil) ctx.waitUntil(put); }
    return ok(buf, "seeded");
  } catch (e) {
    console.log("popup img", name, e && e.message);
    return new Response("Not found", { status: 404, headers: { "cache-control": "public, max-age=60" } });
  }
}

/* ---------- what is on near the visitor ---------- */
// One small answer per visitor ("private": the browser may keep it 10 minutes, no shared cache). Built from answers the
// Worker already has: the hub's near.json (events, trains; U.S.), and the Christmas Live cities with videos nearby.
//   where, st, cc   the visitor's city, region code and country, as Cloudflare places them
//   ev   { wk: events this weekend, n: coming up, r: miles, top: [3 events: nm, u, when, mi, free] }
//   tr   the closest Christmas train still running: { nm, u, town, mi, nx }
//   live the closest Christmas Live city with videos: { hub, city, n }
const clean = (s, n = 60) => String(s || "").replace(/[<>"&]/g, "").slice(0, n);
// The train to feature (Matt, Dec 2026: rides that book through FareHarbor earn a commission and go first; Polar Express
// rides earn little and are never featured). bookable(u): the ride at that page has "Book instantly" (trBk, trains.js).
const POLAR = /polar express/i;
export function popupTrain(list, bookable) {
  const l = (Array.isArray(list) ? list : []).filter((t) => t && t.u && !t.sold && !POLAR.test(t.nm || ""));
  if (!l.length) return null;
  const bk = bookable ? l.filter((t) => { try { return bookable(t.u); } catch (e) { return false; } }) : [];
  return bk[0] || l[0];
}
export function popupNear(cf, na, hubs, bookable) {
  const C = cf || {}, out = { ok: 1 };
  if (C.city) out.where = clean(C.city, 40);
  if (C.regionCode) out.st = clean(C.regionCode, 6);
  if (C.country) out.cc = clean(C.country, 2);
  if (na && na.ok) {
    const E = na.ev || {}, list = Array.isArray(E.list) ? E.list : [];
    const pick = list.filter((e) => e && e.u && e.nm).sort((a, b) => (b.w ? 1 : 0) - (a.w ? 1 : 0)).slice(0, 3);
    out.ev = { wk: E.wk || 0, n: E.n || 0, free: E.free || 0, r: E.r || 25, day: na.day || "",
      top: pick.map((e) => ({ nm: clean(e.nm, 80), u: clean(e.u, 160), nx: clean(e.nx, 10), end: clean(e.end, 10), one: e.one ? 1 : 0, mi: e.mi != null ? Math.round(e.mi) : null, free: e.free ? 1 : 0, city: clean(e.city, 40) })) };
    const T = popupTrain(na.tr && na.tr.list, bookable);
    if (T && T.u) out.tr = { nm: clean(T.nm || T.name, 80), u: clean(T.u, 160), town: clean(T.town, 40), mi: T.mi != null ? Math.round(T.mi) : null, nx: clean(T.nx, 10), bk: bookable && bookable(T.u) ? 1 : 0, n: na.tr.n || 0 };
  }
  const H = Array.isArray(hubs) && hubs[0];
  if (H && H.hub && /^[a-z0-9-]+$/.test(H.hub)) out.live = { hub: H.hub, city: clean(H.city, 40), n: hubs.reduce((n, h) => n + (h.n || 0), 0) };
  return out;
}
// Dec 9 2026 (Matt: "i want there to be share location and when they share their location we can take them to events
// and get the correct city for them too"): with ?lat=&lng= (the visitor pressed "Share my location"), the city is the
// closest city in the events directory (places, any country) instead of Cloudflare's guess from the network, and the
// events, trains and Christmas Live videos are around that exact point. Coordinates are rounded to about 1 km and kept
// nowhere. go: the event finder opened on that city.
const PLACE_SQL = `SELECT name, substr(subdivision_iso, 4) AS st, country_iso2 AS cc, lat, lng FROM places
WHERE kind = 'city' AND lat BETWEEN ?1 AND ?2 AND lng BETWEEN ?3 AND ?4 LIMIT 600`;
const RAD = Math.PI / 180;
function mi(a, b) { const dl = (b.lat - a.lat) * RAD, dg = (b.lng - a.lng) * RAD, x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dg / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); }
export function popupClosest(rows, me, maxMi = 40) {
  let best = null, bd = 1e9;
  for (const r of rows || []) { if (r == null || r.lat == null || !r.name) continue; const d = mi(me, { lat: +r.lat, lng: +r.lng }); if (d < bd) { bd = d; best = r; } }
  return best && bd <= maxMi ? { city: String(best.name), st: String(best.st || ""), cc: String(best.cc || ""), mi: Math.round(bd) } : null;
}
export async function popupPlace(db, me) {
  if (!db || !me) return null;
  for (const w of [0.3, 0.8]) {
    try {
      const r = await db.prepare(PLACE_SQL).bind(me.lat - w, me.lat + w, me.lng - w * 1.3, me.lng + w * 1.3).all();
      const c = popupClosest(r.results || [], me, w === 0.3 ? 25 : 60); if (c) return c;
    } catch (e) { console.log("popup place", e && e.message); return null; }
  }
  return null;
}
export function popupGo(city, st, cc) {
  const q = city ? city + (st && /^(US|CA|AU)$/.test(cc || "US") ? ", " + st : "") : "";
  return "/christmas-events-for-kids" + (q ? "?q=" + encodeURIComponent(q) : "");
}
// d: { nearAll(request), getGlobe(), nearHubs(G, me), getTrains(), trBk(t), place(me) } so the route can be tested without the network
export async function popupNearJson(request, env, ctx, d) {
  const cap = (fn, ms = 1500) => Promise.race([new Promise((r) => r(fn())).catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]);
  let cf = (request && request.cf) || {};
  let me = cf.latitude != null && isFinite(+cf.latitude) && isFinite(+cf.longitude) ? { lat: +cf.latitude, lng: +cf.longitude } : null;
  // shared location: the exact point, and the closest city to it
  let exact = null;
  try {
    const u = new URL(request.url), la = parseFloat(u.searchParams.get("lat")), lo = parseFloat(u.searchParams.get("lng"));
    if (isFinite(la) && isFinite(lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) exact = { lat: Math.round(la * 100) / 100, lng: Math.round(lo * 100) / 100 };
  } catch (e) { exact = null; }
  if (exact) {
    me = exact;
    const P = d.place ? await cap(() => d.place(exact), 1500) : null;
    // the place found wins; without one, Cloudflare's city stands but the country is the one the point is in
    cf = P ? { city: P.city, regionCode: P.st, country: P.cc || cf.country, latitude: exact.lat, longitude: exact.lng } : { ...cf, latitude: exact.lat, longitude: exact.lng };
  }
  const us = me && (!cf.country || cf.country === "US");
  const [na, G, T] = await Promise.all([
    us ? cap(() => d.nearAll(request, env, ctx), 2500) : null,
    me ? cap(() => d.getGlobe(ctx), 2000) : null,
    us && d.getTrains ? cap(() => d.getTrains(ctx, env), 2000) : null
  ]);
  let hubs = []; try { hubs = me && G ? d.nearHubs(G, me, 120) : []; } catch (e) { hubs = []; }
  const bookable = T && T.byPage && d.trBk ? (u) => { const t = T.byPage.get(u); return !!(t && d.trBk(t)); } : null;
  const out = popupNear(cf, na, hubs, bookable);
  if (exact) out.exact = 1;
  if (out.where) out.go = popupGo(out.where, out.st, out.cc);
  return out;
}
