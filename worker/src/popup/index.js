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

function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const POPUP_JS_PREFIX = "/rtt/popup.";
export const POPUP_JS_PATH = POPUP_JS_PREFIX + fnv(POPUP_JS) + ".js";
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

/* ---------- the loader on every page ---------- */
// data-rtt-inline: the Worker's externalize step leaves it alone. defer: it runs after the page is read and before
// DOMContentLoaded, which is when the old pop-up's script starts, so the flag is always set in time.
export const POPUP_LOADER = `<script id="rtt-pop0" src="${POPUP_JS_PATH}" defer data-rtt-inline></script>`;
const SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free)(\/|$)/;
export function popupInject(html, path) {
  if (!html) return html;
  let out = popupGuard(html);
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (SKIP.test(p) || out.includes('id="rtt-pop0"')) return out;
  const h = out.indexOf("</head>");
  return h < 0 ? out : out.slice(0, h) + POPUP_LOADER + out.slice(h);
}

/* ---------- the script ---------- */
// named by its content, so kept a year; an older name (from a page cached before a change) gets today's script, briefly
export function popupAsset(pathname, method) {
  return new Response(method === "HEAD" ? null : POPUP_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "x-content-type-options": "nosniff", "cache-control": pathname === POPUP_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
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
// d: { nearAll(request), getGlobe(), nearHubs(G, me), getTrains(), trBk(t) } so the route can be tested without the network
export async function popupNearJson(request, env, ctx, d) {
  const cap = (fn, ms = 1500) => Promise.race([new Promise((r) => r(fn())).catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]);
  const cf = (request && request.cf) || {};
  const me = cf.latitude != null && isFinite(+cf.latitude) && isFinite(+cf.longitude) ? { lat: +cf.latitude, lng: +cf.longitude } : null;
  const us = me && (!cf.country || cf.country === "US");
  const [na, G, T] = await Promise.all([
    us ? cap(() => d.nearAll(request, env, ctx), 2500) : null,
    me ? cap(() => d.getGlobe(ctx), 2000) : null,
    us && d.getTrains ? cap(() => d.getTrains(ctx, env), 2000) : null
  ]);
  let hubs = []; try { hubs = me && G ? d.nearHubs(G, me, 120) : []; } catch (e) { hubs = []; }
  const bookable = T && T.byPage && d.trBk ? (u) => { const t = T.byPage.get(u); return !!(t && d.trBk(t)); } : null;
  return popupNear(cf, na, hubs, bookable);
}
