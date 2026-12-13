// The email pop-up v10 (src/popup/). Run: node test/popup.test.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";
import { POPUP_JS, POPUP_JS_PATH, POPUP_ON, POPUP_OFF_JS, POPUP_SERVED, POPUP_JS_PREFIX, POPUP_LOADER, POPUP_GUARD, POPUP_IMG_NAMES, POPUP_IMG_PREFIX, popupInject, popupGuard, popupAsset, popupImage, popupNear, popupTrain, popupNearJson, popupClosest, popupPlace, popupGo, afBook, AF_BOOK, AF_BOOK_URL } from "../src/popup/index.js";
import { popupMin } from "../scripts/build_popup.mjs";
import { siteDiet, SITE_DIET } from "../src/index.js";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// the opening of the v8 pop-up as it is in Squarespace's footer code injection (Dec 9 2026), and a stand-in for the rest
const V8 = `<script type="text/javascript">
// Runs once the page is ready, so it works from Code Injection (header or footer) or a Code Block.
(function (run) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run(); })(function () {
  'use strict';

  /* ============================== SETTINGS ============================== */
  var CFG = {
    hook:        'https://hooks.zapier.com/hooks/catch/29219243/49kh13v/',
  };
  window.__v8ran = 1;
  var x = { popup_name: 'christmas_weekly_alerts' };
});
</script>`;
const page = (lang = "en", body = "<main>x</main>") => `<html lang="${lang}-US"><head><title>x</title></head><body>${body}${V8}</body></html>`;

// the generated file
{
  assert.equal(POPUP_JS, popupMin(), "popup-assets.js matches popup.js (run node scripts/build_popup.mjs after editing it)");
  new Function(POPUP_JS);
  // Dec 9 2026: 40,000 to 45,000 for Share my location and the share buttons (about 13 KB compressed, cached a year)
  assert.ok(POPUP_JS.length < 45000, "the pop-up stays small: " + POPUP_JS.length);
  assert.ok(!/[–—]|magical/i.test(POPUP_JS), "voice: no dashes, never magical");
  // Dec 9 2026 (Matt: "make sure there are no emojis", then "no icons just buttons")
  assert.ok(!/\p{Extended_Pictographic}/u.test(POPUP_JS), "no emoji");
  assert.ok(POPUP_JS.includes("hooks.zapier.com/hooks/catch/29219243/49kh13v/"), "the same Zapier hook as v8");
  console.log("ok popup asset", POPUP_JS.length, "characters");
}
// the photos: every allowed name is in the repo (the Worker copies them to R2 from there), and nothing else is
{
  const dir = new URL("../assets/popup/", import.meta.url), files = readdirSync(dir);
  for (const f of files) assert.match(f, POPUP_IMG_NAMES, "allowed name: " + f);
  for (const n of ["family-hero-480.webp", "family-hero-960.webp", "family-hero-960.jpg", "family-avatar-96.webp", "family-avatar-192.webp"]) {
    assert.ok(files.includes(n), "in the repo: " + n);
    assert.ok(POPUP_JS.includes(n.replace(/\.(webp|jpg)$/, "")), "used by the script: " + n);
    const b = readFileSync(new URL(n, dir)); assert.ok(b.length > 1000 && b.length < 80000, n + " is small: " + b.length);
  }
  for (const bad of ["../x.jpg", "family-hero-480.png", "other.webp", "family-avatar-96.webp/x"]) assert.ok(!POPUP_IMG_NAMES.test(bad), "refused: " + bad);
  console.log("ok popup photos");
}
// the guard in the v8 script
{
  const g = popupGuard(page());
  assert.ok(g.includes("'use strict'; if (window.__rxp10) return;"), "the guard goes right after 'use strict'");
  assert.equal(popupGuard(g), g, "once");
  assert.equal(popupGuard("<p>nothing</p>"), "<p>nothing</p>");
  // the saved live pages (CI saves fresh copies): the guard must find the real script wherever it is
  const dyn = process.env.RTT_DYN || process.env.DYN;
  if (dyn && existsSync(dyn)) {
    let n = 0;
    for (const f of readdirSync(dyn).filter((x) => x.endsWith(".html"))) {
      const h = readFileSync(dyn + "/" + f, "utf8");
      if (!h.includes("popup_name: 'christmas_weekly_alerts'")) continue;
      assert.ok(popupGuard(h).includes(POPUP_GUARD), "guard fits the live v8 script: " + f); n++;
    }
    console.log("ok popup guard on", n, "saved live pages");
  }
  console.log("ok popup guard");
}
// injection
{
  const a = popupInject(page(), "/our-story");
  assert.ok(a.includes('id="rtt-pop0"') && a.indexOf('id="rtt-pop0"') < a.indexOf("</head>"), "the loader is in <head>");
  assert.ok(a.includes(POPUP_GUARD), "and the v8 script is guarded");
  assert.equal(popupInject(a, "/our-story"), a, "once");
  for (const p of ["/cart", "/checkout/x", "/config", "/account", "/commerce/orders", "/shop", "/ad-free", "/rtt/x"]) assert.ok(!popupInject(page(), p).includes('id="rtt-pop0"'), "not on " + p);
  assert.ok(POPUP_LOADER.includes(POPUP_JS_PATH) && /^\/rtt\/popup\.[a-z0-9]+\.js$/.test(POPUP_JS_PATH) && POPUP_JS_PATH.startsWith(POPUP_JS_PREFIX));
  assert.ok(/\bdefer\b/.test(POPUP_LOADER) && POPUP_LOADER.includes("data-rtt-inline"), "deferred, and it stays in the page");
  for (const [sig] of SITE_DIET) assert.ok(!POPUP_LOADER.includes(sig), "no diet signature: " + sig);
  const d = siteDiet(page(), "/our-story");
  assert.ok(d.includes('id="rtt-pop0"') && d.includes(POPUP_GUARD), "every page gets it through siteDiet");
  assert.equal(siteDiet(d, "/our-story"), d, "siteDiet stays idempotent");
  console.log("ok popup injection");
}
// the book as a gift in the "lose the ads" dialog (Dec 9 2026)
{
  const AF = `<html><head></head><body><script>(function(){var el={};el.innerHTML='<div class="bx"><a class="go" href="/ad-free?buy=post_signup">Remove the ads for $1</a><p class="mi">Secure checkout.</p><button type="button" class="no">No thanks, keep the ads</button></div>';window.__af=el.innerHTML;})();</script></body></html>`;
  const o = afBook(AF);
  assert.ok(o.includes(AF_BOOK) && o.indexOf(AF_BOOK) < o.indexOf('class="no"'), "the gift sits above No thanks");
  assert.ok(o.includes('id="rtt-af-book"') && o.indexOf('id="rtt-af-book"') < o.indexOf("</head>"));
  assert.equal(afBook(o), o, "once");
  assert.ok(!/'|\n/.test(AF_BOOK), "safe inside the script's single-quoted string");
  const dom = new JSDOM(o, { runScripts: "dangerously" });
  assert.ok(dom.window.__af.includes(AF_BOOK_URL) && dom.window.__af.includes("A gift for someone special"), "the script still runs and carries it");
  assert.equal(AF_BOOK_URL, "https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL");
  assert.ok(!/!|\p{Extended_Pictographic}/u.test(AF_BOOK.replace(/<[^>]+>/g, "")), "voice: no exclamation marks, no emoji");
  assert.ok(popupInject(AF.replace("<head></head>", "<head><title>x</title></head>"), "/our-story").includes(AF_BOOK), "every page through popupInject");
  console.log("ok ad-free dialog book gift");
}
// the script's address
{
  const r = popupAsset(POPUP_JS_PATH, "GET");
  assert.equal(await r.text(), POPUP_SERVED);
  assert.match(r.headers.get("cache-control"), /immutable/);
  assert.equal(await popupAsset("/rtt/popup.1eletol.js", "GET").text(), POPUP_SERVED, "a page cached with an older address gets today's file");
  assert.match(popupAsset("/rtt/popup.old.js", "GET").headers.get("cache-control"), /max-age=600/);
  console.log("ok popup asset route");
}
// the photos from R2, copied there from the repo the first time
{
  const store = new Map(), puts = [];
  const r2 = { get: async (k) => (store.has(k) ? { body: store.get(k) } : null), put: async (k, v) => { puts.push(k); store.set(k, v); } };
  const waits = []; const ctx = { waitUntil: (p) => waits.push(p) };
  const req = (m = "GET") => new Request("https://www.rallytakesthetrain.com/x", { method: m });
  let fetched = 0; const f = async (u) => { fetched++; assert.ok(u.endsWith("/worker/assets/popup/family-hero-480.webp")); return new Response(new Uint8Array(2000)); };
  const a = await popupImage(POPUP_IMG_PREFIX + "family-hero-480.webp", req(), ctx, { TR_PHOTOS: r2 }, f);
  await Promise.all(waits);
  assert.equal(a.headers.get("x-rtt-img"), "seeded"); assert.equal(a.headers.get("content-type"), "image/webp");
  assert.deepEqual(puts, ["popup/family-hero-480.webp"], "kept in R2 under popup/");
  const b = await popupImage(POPUP_IMG_PREFIX + "family-hero-480.webp", req(), ctx, { TR_PHOTOS: r2 }, f);
  assert.equal(b.headers.get("x-rtt-img"), "r2"); assert.equal(fetched, 1, "the second time it comes from R2");
  assert.match(b.headers.get("cache-control"), /immutable/);
  assert.equal((await popupImage(POPUP_IMG_PREFIX + "../secret.jpg", req(), ctx, { TR_PHOTOS: r2 }, f)).status, 404);
  const miss = await popupImage(POPUP_IMG_PREFIX + "family-hero-960.jpg", req(), ctx, { TR_PHOTOS: r2 }, async () => new Response("no", { status: 404 }));
  assert.equal(miss.status, 404, "a photo missing everywhere is a plain 404");
  console.log("ok popup photos route");
}
// what is near the visitor
{
  const na = { ok: 1, day: "2026-12-11", ev: { n: 40, wk: 14, free: 6, r: 25, list: [
    { u: "/christmas-events/a", nm: "Tree lighting", nx: "2026-12-11", mi: 2.4, w: 0, free: 1, city: "San Diego" },
    { u: "/christmas-events/b", nm: "Santa <b>brunch</b>", nx: "2026-12-12", mi: 6.1, w: 1, free: 0, city: "La Jolla" },
    { u: "/christmas-events/c", nm: "Lights walk", nx: "2026-12-13", mi: 9, w: 1, free: 1, city: "Del Mar" },
    { u: "/christmas-events/d", nm: "Parade", nx: "2026-12-20", mi: 3, w: 0, free: 1, city: "San Diego" }] },
    tr: { n: 3, list: [{ u: "/christmas-train-rides/ca/polar", nm: "The Polar Express Train Ride", mi: 20 }, { u: "/christmas-train-rides/ca/a", nm: "Holiday Lights Train", mi: 30 }, { u: "/christmas-train-rides/ca/b", nm: "Santa Train", mi: 45 }] } };
  const hubs = [{ hub: "san-diego-ca", city: "San Diego", n: 12 }, { hub: "la-jolla-ca", city: "La Jolla", n: 3 }];
  const j = popupNear({ city: "San Diego", regionCode: "CA", country: "US" }, na, hubs, (u) => u.endsWith("/b"));
  assert.equal(j.where, "San Diego"); assert.equal(j.st, "CA"); assert.equal(j.cc, "US");
  assert.equal(j.ev.wk, 14); assert.equal(j.ev.top.length, 3);
  assert.deepEqual(j.ev.top.slice(0, 2).map((e) => e.u), ["/christmas-events/b", "/christmas-events/c"], "this weekend's events first");
  assert.ok(!JSON.stringify(j).includes("<b>"), "names are cleaned");
  assert.equal(j.tr.u, "/christmas-train-rides/ca/b", "a ride that books on the site (commission) goes first");
  assert.equal(j.tr.bk, 1);
  assert.equal(popupTrain(na.tr.list, null).u, "/christmas-train-rides/ca/a", "never a Polar Express ride");
  assert.equal(popupTrain([{ u: "/x", nm: "The Polar Express" }], null), null);
  assert.deepEqual(j.live, { hub: "san-diego-ca", city: "San Diego", n: 15 });
  const intl = popupNear({ city: "Lyon", regionCode: "ARA", country: "FR" }, null, []);
  assert.deepEqual(intl, { ok: 1, where: "Lyon", st: "ARA", cc: "FR" }, "outside the U.S.: the city only");
  assert.deepEqual(popupNear({}, null, null), { ok: 1 });
  // the route: no location, no lookups; outside the U.S., no event lookup
  let calls = 0; const d = { nearAll: async () => { calls++; return na; }, getGlobe: async () => ({}), nearHubs: () => hubs, getTrains: async () => ({ byPage: new Map([["/christmas-train-rides/ca/b", { id: 1 }]]) }), trBk: () => true };
  assert.deepEqual(await popupNearJson({ cf: {} }, {}, {}, d), { ok: 1 }); assert.equal(calls, 0);
  const fr = await popupNearJson({ cf: { city: "Lyon", country: "FR", latitude: "45.7", longitude: "4.8" } }, {}, {}, d);
  assert.equal(calls, 0); assert.equal(fr.where, "Lyon"); assert.equal(fr.live.hub, "san-diego-ca");
  const us = await popupNearJson({ cf: { city: "San Diego", regionCode: "CA", country: "US", latitude: "32.7", longitude: "-117.1" } }, {}, {}, d);
  assert.equal(calls, 1); assert.equal(us.tr.u, "/christmas-train-rides/ca/b");
  // a part that hangs never holds the answer up
  const slow = { ...d, nearAll: () => new Promise(() => {}) }, t0 = Date.now();
  const s = await popupNearJson({ cf: { city: "X", country: "US", latitude: "1", longitude: "1" } }, {}, {}, slow);
  assert.ok(Date.now() - t0 < 3500 && s.where === "X" && !s.ev);
  console.log("ok popup near");
}
// shared location: the closest city in the directory, and the event finder opened on it
{
  const rows = [{ name: "San Diego", st: "CA", cc: "US", lat: 32.72, lng: -117.16 }, { name: "Encinitas", st: "CA", cc: "US", lat: 33.04, lng: -117.29 }];
  assert.deepEqual(popupClosest(rows, { lat: 33.03, lng: -117.27 }), { city: "Encinitas", st: "CA", cc: "US", mi: 1 });
  assert.equal(popupClosest(rows, { lat: 40, lng: -100 }), null, "nothing close: no guess");
  assert.equal(popupGo("Encinitas", "CA", "US"), "/christmas-events-for-kids?q=Encinitas%2C%20CA");
  assert.equal(popupGo("Lyon", "ARA", "FR"), "/christmas-events-for-kids?q=Lyon");
  const db = { prepare: () => ({ bind: () => ({ all: async () => ({ results: rows }) }) }) };
  assert.equal((await popupPlace(db, { lat: 33.03, lng: -117.27 })).city, "Encinitas");
  let asked = null;
  const d = { place: async (me) => { asked = me; return { city: "Encinitas", st: "CA", cc: "US" }; }, nearAll: async () => ({ ok: 1, day: "2026-12-11", ev: { n: 5, wk: 3, list: [] }, tr: { n: 0, list: [] } }), getGlobe: async () => null, nearHubs: () => [] };
  const j = await popupNearJson({ url: "https://www.rallytakesthetrain.com/rtt/popup/near.json?lat=33.03412&lng=-117.27591", cf: { city: "San Diego", regionCode: "CA", country: "US", latitude: "32.7", longitude: "-117.1" } }, {}, {}, d);
  assert.deepEqual(asked, { lat: 33.03, lng: -117.28 }, "rounded to about 1 km");
  assert.equal(j.where, "Encinitas", "the shared point wins over Cloudflare's guess"); assert.equal(j.exact, 1);
  assert.equal(j.go, "/christmas-events-for-kids?q=Encinitas%2C%20CA"); assert.equal(j.ev.wk, 3);
  const bad = await popupNearJson({ url: "https://x/rtt/popup/near.json?lat=999&lng=1", cf: { city: "San Diego", country: "US" } }, {}, {}, d);
  assert.equal(bad.where, "San Diego"); assert.ok(!bad.exact, "a bad point is ignored");
  console.log("ok popup shared location (server)");
}

// the visitor's side, in a browser
const NEAR = { ok: 1, where: "San Diego", st: "CA", cc: "US", ev: { wk: 14, n: 40, r: 25, day: "2026-12-11", top: [{ nm: "Santa brunch", u: "/christmas-events/b", nx: "2026-12-12", mi: 6, free: 0, city: "La Jolla" }, { nm: "Lights walk", u: "/christmas-events/c", nx: "2026-12-13", mi: 9, free: 1, city: "Del Mar" }] },
  tr: { nm: "Santa Train", u: "/christmas-train-rides/ca/b", mi: 45, bk: 1, n: 3 }, live: { hub: "san-diego-ca", city: "San Diego", n: 15 } };
function browser(html, path, opt = {}) {
  const posts = [], gtag = [];
  const dom = new JSDOM(html, { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) {
      w.fetch = (u, o) => {
        if (String(u).includes("hooks.zapier.com")) { posts.push(o.body); return Promise.resolve(new w.Response("")); }
        if (String(u).includes("/rtt/popup/near.json?lat=")) return Promise.resolve({ ok: true, json: () => Promise.resolve(opt.exact || NEAR) });
        if (String(u).includes("/rtt/popup/near.json")) return Promise.resolve({ ok: true, json: () => Promise.resolve(opt.near || NEAR) });
        return Promise.reject(new Error("no " + u));
      };
      w.gtag = (...a) => gtag.push(a);
      if (opt.resume) w.sessionStorage.setItem("rxp10", "min");
      for (const k in opt.ls || {}) w.localStorage.setItem(k, opt.ls[k]);
      if (opt.mobile) w.matchMedia = (q) => ({ matches: /max-width:719px/.test(q), addListener() {}, removeListener() {} });
      else w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.document.elementsFromPoint = () => [];
      if (opt.share) { w.navigator.share = (o) => { w.__shared = o; return Promise.resolve(); }; Object.defineProperty(w.navigator, "clipboard", { configurable: true, value: { writeText: (t) => { w.__copied = t; return Promise.resolve(); } } }); }
      if (opt.geo !== undefined) Object.defineProperty(w.navigator, "geolocation", { configurable: true, value: { getCurrentPosition: (ok, no) => setTimeout(() => (opt.geo ? ok({ coords: opt.geo }) : no({ code: 1 })), 5) } });
    } });
  // the loader's file, run where the tag is (jsdom does not fetch it)
  const s = dom.window.document.createElement("script"); s.textContent = POPUP_JS; dom.window.document.head.appendChild(s);
  return { dom, w: dom.window, d: dom.window.document, posts, gtag };
}
// English: v10 runs and v8 stands down
{
  const { w, d, posts, gtag } = browser(popupInject(page(), "/our-story"), "/our-story", { resume: true, mobile: true });
  await wait(80);
  assert.equal(w.__rxp10, 1, "v10 set the flag");
  assert.ok(!w.__v8ran, "v8 stood down");
  const peek = d.getElementById("rxp-peek");
  assert.ok(peek && !peek.hidden, "the bar is showing (picked up from earlier in the visit)");
  assert.match(peek.textContent, /Hi, we.re Matt and Kelsey/);
  assert.match(peek.textContent, /14 Christmas events near San Diego this weekend/, "local hook from Cloudflare's city");
  assert.ok(!d.querySelector("#rxp.on"), "the card waits until it is asked for");
  assert.equal(d.documentElement.style.overflow, "", "the page still scrolls");
  // open it
  d.querySelector(".rxp-pk").click(); await wait(30);
  const root = d.getElementById("rxp");
  assert.ok(root.classList.contains("on"), "tapping the bar opens the card");
  assert.equal(d.querySelector(".rxp-sh").getAttribute("role"), "dialog");
  assert.match(root.textContent, /Hi, we.re Matt and Kelsey/); assert.match(root.textContent, /Holden and Clara/);
  // Dec 9 2026: the hello leads with the story (Kelsey's mom's dream, the book as a memorial), then why the site exists
  const hello = d.querySelector(".rxp-in").textContent;
  assert.match(hello, /^Rally Takes the Train began with a dream of Kelsey.s mom: a picture book about our corgi, Rally, taking the train up the Southern California coast to meet his grandparents\. She never got the chance to write it, so Kelsey wrote it for her, in her memory\./);
  assert.match(hello, /parents and Christmas lovers/); assert.match(hello, /best Christmas events near you/);
  assert.equal(d.querySelector(".rxp-more").getAttribute("href"), "/our-story", "Read our story opens the story page");
  // share: the device's share sheet where there is one, the networks, email and copy link, as plain text buttons
  const nets = [...root.querySelectorAll(".rxp-net")].map((a) => a.textContent.replace(/ \(opens in a new tab\)/, ""));
  assert.deepEqual(nets, ["Facebook", "X", "Pinterest", "WhatsApp", "Email", "Copy link"]);
  for (const a of root.querySelectorAll("a.rxp-net")) assert.match(decodeURIComponent(a.href), /rallytakesthetrain\.com\/\?utm_source=[a-z]+&utm_medium=social&utm_campaign=popup_share/, "tagged: " + a.textContent);
  assert.match(root.querySelector('[data-rxp-share="pinterest"]').href, /media=https%3A%2F%2Fwww\.rallytakesthetrain\.com%2Frtt%2Fpopup%2Fimg%2Ffamily-hero-960\.jpg/, "Pinterest gets the family photo");
  root.querySelector('[data-rxp-share="facebook"]').addEventListener("click", (e) => e.preventDefault());
  root.querySelector('[data-rxp-share="facebook"]').click();
  assert.ok(gtag.some((a) => a[1] === "share" && a[2].method === "facebook" && a[2].content_type === "website"), "GA4 share event");
  const near = [...root.querySelectorAll(".rxp-near a")].map((a) => a.getAttribute("href"));
  assert.deepEqual(near, ["/christmas-events/b", "/christmas-events/c", "/christmas-train-rides/ca/b", "/christmas-live-around-the-world?city=san-diego-ca"]);
  assert.match(root.textContent, /Book instantly/);
  const tiles = [...root.querySelectorAll(".rxp-tile")].map((a) => a.getAttribute("href"));
  assert.deepEqual(tiles, ["https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL", "/christmas-train-rides", "/christmas-events-for-kids", "/christmas-live-around-the-world"]);
  assert.equal(root.querySelector(".rxp-tile").getAttribute("target"), "_blank", "the book opens in a new tab");
  assert.ok(d.querySelector(".rxp-cw").hidden && /Events near San Diego, CA/.test(d.querySelector(".rxp-city").textContent), "the city is filled in: one field to type");
  assert.ok(!/!/.test(root.textContent), "voice: no exclamation marks");
  // a bad email
  d.querySelector(".rxp-b").click(); await wait(10);
  assert.equal(d.getElementById("rxp-em").getAttribute("aria-invalid"), "true"); assert.ok(posts.length === 0);
  // sign up
  d.getElementById("rxp-em").value = "Parent@Example.com";
  d.querySelector(".rxp-b").click(); await wait(60);
  assert.equal(posts.length, 1, "one lead to Zapier");
  const p = posts[0];
  assert.equal(p.get("email"), "parent@example.com"); assert.equal(p.get("city"), "San Diego"); assert.equal(p.get("state"), "CA"); assert.equal(p.get("country"), "US");
  assert.equal(p.get("list"), "christmas-weekly-event-alerts"); assert.equal(p.get("popup_copy"), "v10_family"); assert.equal(p.get("city_source"), "ip");
  assert.equal(p.get("geo_city"), "San Diego");
  // every column v8 sent is still there (the Zap and the research agent read them), with the same tags
  for (const k of ["email", "city", "lang", "country", "state", "page", "page_url", "page_title", "list", "subscribe", "source", "popup_trigger", "popup_variant", "popup_copy", "popup_locale", "privacy_policy", "device", "city_prefilled", "popup_page_type", "time_on_page_s", "time_in_popup_s", "consent", "lead_id", "submitted_at", "user_agent"]) assert.ok(p.get(k), "lead column: " + k);
  assert.equal(p.get("source"), "site-wide christmas pop-up"); assert.equal(p.get("subscribe"), "christmas-weekly-alerts");
  const lead = gtag.find((a) => a[0] === "event" && a[1] === "generate_popup_lead")[2];
  assert.equal(lead.send_to, "G-XZGK9M350Q"); assert.equal(lead.lead_source, "site-wide christmas pop-up"); assert.equal(lead.popup_copy, "v10_family");
  assert.ok(Object.keys(lead).length <= 25, "GA4 takes 25 parameters an event: " + Object.keys(lead).length);
  for (const [ev, , q] of gtag.filter((a) => a[0] === "event")) assert.ok(ev.length <= 40 && Object.keys(q).length <= 25, "GA4 limits: " + ev);
  assert.ok(gtag.some((a) => a[0] === "event" && a[1] === "generate_popup_lead"), "GA4 lead event (the ad-free offer listens for it)");
  assert.ok(!d.querySelector(".rxp-ok").hidden && d.querySelector(".rxp-f").hidden, "thank you, with the four ways in below");
  assert.equal(w.localStorage.getItem("ke-sub-v1"), "1", "the whole site unlocks, as in v8");
  // tuck it away: signed up, so the bar goes too
  d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" })); await wait(450);
  assert.ok(!root.classList.contains("on") && d.getElementById("rxp-peek").hidden);
  console.log("ok popup visitor (phone)");
}
// the device's share sheet
{
  const { w, d, gtag } = browser(popupInject(page(), "/our-story"), "/our-story", { resume: true, share: true });
  await wait(80); d.querySelector(".rxp-pk").click(); await wait(20);
  const b = d.querySelector(".rxp-sharebtn"); assert.ok(b && b.textContent === "Share", "a Share button where the device has a share sheet");
  b.click(); await wait(20);
  assert.equal(w.__shared.title, "Rally Takes the Train"); assert.match(w.__shared.url, /utm_source=native_share/);
  assert.ok(gtag.some((a) => a[1] === "share" && a[2].method === "native"));
  d.querySelector('[data-rxp-share="copy"]').click(); await wait(20);
  assert.match(w.__copied, /utm_source=copy_link/); assert.equal(d.querySelector('[data-rxp-share="copy"]').textContent, "Link copied");
  console.log("ok popup share");
}
// a city guide: the page's own city wins, and "near you" stays out when it is about another city
{
  const { w, d } = browser(popupInject(page(), "/christmas-events/denver-co"), "/christmas-events/denver-co", { resume: true });
  await wait(80);
  assert.match(d.getElementById("rxp-peek").textContent, /Christmas in Denver/);
  d.querySelector(".rxp-pk").click(); await wait(20);
  assert.equal(d.querySelectorAll(".rxp-near").length, 0, "no San Diego list on the Denver guide");
  assert.match(d.querySelector(".rxp-city").textContent, /Denver, CO/);
  d.querySelector(".rxp-min").click(); await wait(450);
  assert.ok(!d.getElementById("rxp-peek").hidden && d.getElementById("rxp-peek").classList.contains("in"), "minimize: back to the bar");
  d.querySelector(".rxp-pkx").click(); await wait(10);
  assert.equal(w.localStorage.getItem("rxp10-closes"), "1"); assert.ok(+w.localStorage.getItem("rxp-snooze") > Date.now() + 2 * 864e5, "not now: 3 days");
  console.log("ok popup visitor (city guide)");
}
// other languages: v10 steps aside and v8 runs as before
{
  const { w, d } = browser(popupInject(page("es"), "/christmas-events/navidad-con-ninos-zaragoza"), "/christmas-events/navidad-con-ninos-zaragoza", { resume: true });
  await wait(60);
  assert.ok(!w.__rxp10 && w.__v8ran === 1, "Spanish page: the v8 pop-up runs");
  assert.ok(!d.getElementById("rxp-peek"));
  console.log("ok popup other languages");
}
// if v10's file never loads, v8 still runs (the guard only acts on the flag)
{
  const dom = new JSDOM(popupInject(page(), "/our-story"), { url: "https://www.rallytakesthetrain.com/our-story", runScripts: "dangerously" });
  await wait(30);
  assert.equal(dom.window.__v8ran, 1, "fallback: v8");
  console.log("ok popup fallback");
}
// signed up already, or said no three times: nothing shows by itself, but a #christmas-alerts link still opens the card
{
  for (const ls of [{ "ke-sub-v1": "1" }, { "rxp10-closes": "3" }, { "rxp-snooze": String(Date.now() + 864e5) }]) {
    const { d, w } = browser(popupInject(page("en", '<main><a href="#christmas-alerts" id="ca">alerts</a></main>'), "/our-story"), "/our-story", { resume: true, ls });
    await wait(80);
    assert.ok(w.__rxp10 && !w.__v8ran, "v8 stays off");
    const pk = d.getElementById("rxp-peek"); assert.ok(!pk || pk.hidden, "no bar: " + Object.keys(ls)[0]);
    d.getElementById("ca").click(); await wait(80);
    assert.ok(d.querySelector("#rxp.on"), "the link opens it: " + Object.keys(ls)[0]);
    if (ls["ke-sub-v1"]) assert.ok(d.querySelector(".rxp-f").hidden && !d.querySelector(".rxp-ok").hidden, "signed up: no form, the ways in");
  }
  console.log("ok popup quiet");
}
// share my location (Dec 9 2026, Matt: "when they share their location we can take them to events and get the correct city")
{
  const EX = { ok: 1, exact: 1, where: "Encinitas", st: "CA", cc: "US", go: "/christmas-events-for-kids?q=Encinitas%2C%20CA", ev: { wk: 3, n: 9, day: "2026-12-11", top: [{ nm: "Encinitas Holiday Parade", u: "/christmas-events/e", nx: "2026-12-12", mi: 1, free: 1, city: "Encinitas" }] } };
  const { w, d, posts } = browser(popupInject(page(), "/christmas-events/denver-co"), "/christmas-events/denver-co", { resume: true, geo: { latitude: 33.03412, longitude: -117.27591 }, exact: EX });
  await wait(80);
  d.querySelector(".rxp-pk").click(); await wait(20);
  const btn = d.querySelector(".rxp-loc"); assert.ok(btn, "a Share my location button");
  btn.click(); await wait(80);
  assert.match(d.querySelector(".rxp-city").textContent, /Encinitas, CA \(your location\)/, "the city is theirs now");
  assert.equal(d.querySelector(".rxp-go").getAttribute("href"), "/christmas-events-for-kids?q=Encinitas%2C%20CA", "one tap to their events");
  assert.match(d.querySelector(".rxp-go").textContent, /See all Christmas events near Encinitas/);
  assert.equal(d.querySelector('.rxp-tile[data-rxp-go="events"]').getAttribute("href"), "/christmas-events-for-kids?q=Encinitas%2C%20CA");
  assert.ok(!d.querySelector(".rxp-loc"), "no more asking once shared");
  assert.equal(w.localStorage.getItem("ke-city"), "Encinitas", "the site remembers the city");
  d.getElementById("rxp-em").value = "a@b.co"; d.querySelector(".rxp-b").click(); await wait(60);
  assert.equal(posts[0].get("page_slug"), "denver-co"); assert.equal(posts[0].get("popup_page_type"), "christmas_events_city"); assert.equal(posts[0].get("city_edited"), "yes");
  assert.equal(posts[0].get("city"), "Encinitas"); assert.equal(posts[0].get("city_source"), "gps"); assert.equal(posts[0].get("location_shared"), "yes");
  const no = browser(popupInject(page(), "/our-story"), "/our-story", { resume: true, geo: null });
  await wait(80); no.d.querySelector(".rxp-pk").click(); await wait(20);
  no.d.querySelector(".rxp-loc").click(); await wait(40);
  assert.ok(!no.d.querySelector(".rxp-cw").hidden, "declined: the city box opens");
  assert.match(no.d.getElementById("rxp-err").textContent, /Type your city/);
  console.log("ok popup shared location (visitor)");
}
// Dec 13 2026: the switch. Off: the served file shows nothing, calls nothing, and still keeps v8 away on English pages.
{
  assert.equal(POPUP_SERVED, POPUP_ON ? POPUP_JS : POPUP_OFF_JS);
  new Function(POPUP_OFF_JS);
  assert.ok(!/fetch|hooks\.zapier|rxp-peek|localStorage|createElement/.test(POPUP_OFF_JS), "off: no bar, no form, no calls, nothing stored");
  const run = (url, html) => {
    const dom = new JSDOM(html, { url, runScripts: "outside-only" });
    dom.window.eval(POPUP_OFF_JS);
    return { flag: !!dom.window.__rxp10, body: dom.window.document.body.innerHTML };
  };
  const en = run("https://www.rallytakesthetrain.com/christmas-events/san-diego-ca", '<html lang="en-US"><body><div id="page"><p>x</p></div></body></html>');
  assert.ok(en.flag, "English page: v8 stands down");
  assert.equal(en.body, '<div id="page"><p>x</p></div>', "and nothing is added to the page");
  assert.ok(!run("https://www.rallytakesthetrain.com/weihnachtszuege", '<html lang="en-US"><body><div id="page"><div lang="de">x</div></div></body></html>').flag, "German content: v8 runs as before");
  assert.ok(!run("https://www.rallytakesthetrain.com/x?lang=fr", '<html lang="en-US"><body></body></html>').flag, "?lang=fr: v8 runs as before");
  assert.ok(!run("https://www.rallytakesthetrain.com/cart", '<html lang="en-US"><body></body></html>').flag, "skipped paths untouched");
  // and v8, guarded, really does stop when the flag is set
  const v8 = popupGuard("<script>(function (run) {run()})(function () { 'use strict'; /* === SETTINGS === */ var CFG = { hook: 1, popup_name: 'christmas_weekly_alerts' }; window.__v8ran = 1; });</script>");
  assert.ok(v8.includes(POPUP_GUARD));
  const d2 = new JSDOM('<html lang="en"><body></body></html>', { url: "https://www.rallytakesthetrain.com/", runScripts: "outside-only" });
  d2.window.eval(POPUP_OFF_JS); d2.window.eval(v8.replace(/<\/?script>/g, ""));
  assert.ok(!d2.window.__v8ran, "guarded v8 does not run on an English page while off");
  console.log("ok popup switch (" + (POPUP_ON ? "on" : "off") + ")");
}
console.log("popup tests passed");
// the simulated browsers keep their timers running: end here
process.exit(0);

