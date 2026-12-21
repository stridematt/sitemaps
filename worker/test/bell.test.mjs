// The Christmas Live notification bell (src/bell/). Run: node test/bell.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { BELL_JS, BELL_JS_PATH, BELL_JS_PREFIX, BELL_LOADER, bellInject, bellAsset, bellLive, BELL_LIVE_PATH, bellNearHubs, bellLiveJson } from "../src/bell/index.js";
import { globeIndex } from "../src/livelink.js";
import { bellMin } from "../scripts/build_bell.mjs";
import { siteDiet, SITE_DIET } from "../src/index.js";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const page = `<html lang="en"><head><title>x</title></head><body><header id="header"></header><main>x</main></body></html>`;

// the generated file
{
  assert.equal(BELL_JS, bellMin(), "bell-assets.js matches bell.js (run node scripts/build_bell.mjs after editing it)");
  new Function(BELL_JS);
  // Dec 9 2026: 39,000 to 40,000 for the anchor ad watch (lift follows the ad the moment it moves; about 400 bytes compressed),
  // then to 41,000 for the slim card on phones (a card that opens by itself is one line; about 300 bytes compressed)
  // Dec 19 2026: to 44,500 for the bell's place at the top right on phones (Matt: it was in the way of the ads at the
  // bottom), after the watch on the old AdSense anchor ad came out
  // and to 45,000 the same day for its polish there (alignment, the glide, the chat greeting, a phone on its side)
  // and to 46,600 for the bell inside the phone header (Matt: "Let's do it and see how it works")
  assert.ok(BELL_JS.length < 47900, "the bell stays small: " + BELL_JS.length);
  // Dec 8 2026: a Santa hat on the bell; on phones it shakes inside a pulsing ring until it has been pressed
  assert.ok(/<svg viewBox="-2 -8 28 32"[^>]*>.*fill="#e63946".*<\/svg>/.test(BELL_JS), "the bell wears its hat");
  // Dec 18 2026: the shake and the pulsing ring are for every screen now, not phones only (outside any @media)
  assert.ok(/\}\.rtb-b:before\{[^}]*\}\.rtb\.in:not\(\.seen\):not\(\.hd\) \.rtb-b:before\{animation:rtb-pulse [^}]*infinite\}\.rtb\.in:not\(\.seen\) \.rtb-b svg\{animation:rtb-shake [^}]*infinite\}\.rtb\.q/.test(BELL_JS), "every screen: pulse and shake");
  assert.ok(/prefers-reduced-motion:reduce\)\{[^@]*animation:none!important/.test(BELL_JS), "not for visitors who ask for less motion");
  assert.ok(!/[\u2013\u2014]|magical/i.test(BELL_JS), "voice: no dashes");
  console.log("ok bell asset", BELL_JS.length, "characters");
}
// injection
{
  const a = bellInject(page, "/our-story");
  assert.ok(a.includes('id="rtt-bell0"') && a.indexOf('id="rtt-bell0"') < a.indexOf("</head>"), "in <head>");
  assert.equal(bellInject(a, "/our-story"), a, "once");
  for (const p of ["/cart", "/checkout/x", "/config", "/account", "/commerce/orders"]) assert.equal(bellInject(page, p), page, "not on " + p);
  assert.equal(bellInject("<p>no head</p>", "/x"), "<p>no head</p>");
  assert.ok(BELL_LOADER.includes(BELL_JS_PATH) && BELL_JS_PATH.startsWith(BELL_JS_PREFIX) && /^\/rtt\/bell\.[a-z0-9]+\.js$/.test(BELL_JS_PATH));
  assert.ok(BELL_LOADER.length < 1500 && BELL_LOADER.includes("data-rtt-inline"), "the loader stays in the page");
  for (const [sig] of SITE_DIET) assert.ok(!BELL_LOADER.includes(sig), "no diet signature: " + sig);
  const d = siteDiet(page, "/our-story");
  assert.ok(d.includes('id="rtt-bell0"'), "every page gets it");
  assert.equal(siteDiet(d, "/our-story"), d, "siteDiet stays idempotent");
  assert.ok(!siteDiet(page, "/cart").includes('id="rtt-bell0"'));
  console.log("ok bell injection");
}
// the script's address
{
  const r = bellAsset(BELL_JS_PATH, "GET");
  assert.equal(await r.text(), BELL_JS);
  assert.match(r.headers.get("cache-control"), /immutable/);
  assert.match(r.headers.get("content-type"), /javascript/);
  assert.match(bellAsset("/rtt/bell.old.js", "GET").headers.get("cache-control"), /max-age=600/, "an older name is not kept a year");
  assert.equal(await bellAsset(BELL_JS_PATH, "HEAD").text(), "");
  console.log("ok bell asset route");
}
// the card's live numbers and newest videos (/rtt/bell-live.json), from the globe list the Worker keeps
const GLOBE = { totals: { posts: 3848, countries: 54 }, cities: [
  { hub: "richmond-ca", city: "Richmond", cc: "CA", lat: 49.17, lng: -123.14, n: 7 }, { hub: "gallatin-tn", city: "Gallatin", cc: "US", lat: 36.39, lng: -86.45, n: 2 },
  { hub: "sacramento-ca", city: "Sacramento", cc: "US", lat: 38.58, lng: -121.49, n: 4 }, { hub: "nixa-mo", city: "Nixa", cc: "US", lat: 37.04, lng: -93.29, n: 1 },
  { hub: "no-map-tx", city: "No Map", cc: "US", n: 2 }, { hub: "empty-ca", city: "Empty", cc: "US", lat: 1, lng: 1, n: 0 }],
  latest: [{ id: "18141416065647805", hub: "richmond-ca", city: "Richmond" }, { id: "18141416065647806", hub: "richmond-ca", city: "Richmond" }, { id: "x<script>", hub: "nixa-mo", city: "Nixa" },
    { id: "17999000808104636", hub: "gallatin-tn" }, { id: "17918694168589704", hub: "sacramento-ca", city: "Sacramento" }, { id: "18112428118956349", hub: "nixa-mo", city: "Nixa" }] };
{
  const L = bellLive(globeIndex(GLOBE));
  assert.deepEqual(L, { ok: 1, v: 3848, c: 4, n: 54, latest: [{ id: "18141416065647805", hub: "richmond-ca", city: "Richmond" }, { id: "17999000808104636", hub: "gallatin-tn", city: "Gallatin" }, { id: "17918694168589704", hub: "sacramento-ca", city: "Sacramento" }] },
    "three newest videos, one per city, numeric ids only, the city's name from the list when the video has none; the cities are the ones on the globe (a place on the map, with videos)");
  assert.deepEqual(bellLive(null), { ok: 0 });
  // Dec 8 2026: the trains running this weekend ride along, for the card on the Christmas Live page
  assert.equal(bellLive(globeIndex(GLOBE), 193).t, 193);
  assert.deepEqual(bellLive(null, 193), { ok: 0, t: 193 });
  assert.ok(!("t" in bellLive(globeIndex(GLOBE), 0)));
  // Dec 9 2026: and the events hub's total, for the card on the trains hub
  assert.equal(bellLive(globeIndex(GLOBE), 193, 30234).e, 30234);
  assert.deepEqual(bellLive(null, 0, 30234), { ok: 0, e: 30234 });
  assert.ok(!("e" in bellLive(globeIndex(GLOBE), 193)));
  // Dec 9 2026, local: the visitor's city, the videos from the cities closest to them first, the videos near them, the
  // trains and events near them this weekend; and the cities with a new video in the last 24 hours (the badge)
  {
    const G = globeIndex(GLOBE), me = { lat: 38.6, lng: -121.5 };   // Sacramento
    assert.deepEqual(bellNearHubs(G, me, 120).map((h) => h.hub), ["sacramento-ca"], "the cities with videos within 120 miles, closest first");
    assert.deepEqual(bellNearHubs(G, { lat: 37.5, lng: -90 }, 400).map((h) => h.hub), ["nixa-mo", "gallatin-tn"]);
    assert.deepEqual(bellNearHubs(G, null), []); assert.deepEqual(bellNearHubs(null, me), []);
    const L = bellLive(G, 193, 30234, { where: "Sacramento", vids: [{ id: "17900000000000001", hub: "sacramento-ca", city: "Sacramento" }, null, { id: "bad", hub: "nixa-mo", city: "Nixa" }], nv: 4, tn: 7, ew: 214, er: 25 });
    assert.deepEqual(L.latest.map((x) => x.hub + ":" + x.id), ["sacramento-ca:17900000000000001", "richmond-ca:18141416065647805", "gallatin-tn:17999000808104636"], "the local video first, then the newest from other cities");
    assert.deepEqual([L.where, L.nv, L.tn, L.ew, L.er, L.t, L.e], ["Sacramento", 4, 7, 214, 25, 193, 30234]);
    const far = bellLive(G, 193, 30234, { where: "Nome", vids: [], nv: 0, tn: 0, ew: 0 });
    assert.ok(!("nv" in far) && !("tn" in far) && !("ew" in far) && far.where === "Nome", "nothing near: no local numbers");
    assert.ok(!("where" in bellLive(G, 193, 30234, null)));
    assert.equal(bellLive(G, 0, 0, { where: '<b>"x"', vids: [] }).where, "bx", "the city's name is plain text");
    const now = Date.parse("2026-12-09T12:00:00Z"), G2 = globeIndex({ ...GLOBE, cities: GLOBE.cities.map((c, i) => ({ ...c, latest: ["2026-12-09T04:00:00Z", "2026-12-08T13:00:00Z", "2026-12-08T11:00:00Z", "2026-12-01T00:00:00Z"][i] })) });
    assert.equal(bellLive(G2, 0, 0, null, now).nw, 2, "cities with a new video in the last 24 hours");
    assert.ok(!("nw" in bellLive(G, 0, 0, null, now)));
  }
  // the answer for one visitor, with what the route reads handed in
  {
    const G = globeIndex(GLOBE), calls = [];
    const d = { getGlobe: async () => G, getTrains: async () => ({ uniq: [1, 2, 3] }), getLive: async () => ({ total: 30234 }), day: () => "2026-12-09",
      weekendN: (T) => T.uniq.length * 10, weekendNearN: (T, day, me, mi) => (calls.push([day, me.lat, mi]), 7), totalEvents: (lv) => lv.total,
      nearAll: async () => ({ ok: 1, ev: { wk: 214, r: 25 } }),
      fetch: async (u) => ({ ok: true, json: async () => ({ posts: [{ id: "17900000000000001", hub: "sacramento-ca" }] }) }) };
    const rq = (cf) => ({ url: "https://www.rallytakesthetrain.com/rtt/bell-live.json", cf });
    const j = await bellLiveJson(rq({ latitude: "38.6", longitude: "-121.5", city: "Sacramento", country: "US" }), {}, {}, d);
    assert.deepEqual([j.ok, j.t, j.e, j.where, j.tn, j.ew, j.er, j.nv, j.latest[0].hub], [1, 30, 30234, "Sacramento", 7, 214, 25, 4, "sacramento-ca"]);
    assert.deepEqual(calls[0], ["2026-12-09", 38.6, 100]);
    // another country: the videos and trains near them, not the U.S. events answer; no place at all: the plain answer
    let asked = 0; const j2 = await bellLiveJson(rq({ latitude: 49.2, longitude: -123.1, city: "Vancouver", country: "CA" }), {}, {}, { ...d, nearAll: async () => (asked++, { ok: 1, ev: { wk: 9 } }) });
    assert.ok(asked === 0 && !("ew" in j2) && j2.where === "Vancouver" && j2.latest[0].hub === "richmond-ca");
    const j3 = await bellLiveJson(rq(undefined), {}, {}, d);
    assert.ok(j3.ok === 1 && !("where" in j3) && !("tn" in j3) && j3.t === 30);
    // a part that throws or never answers is left out; the rest still comes
    const j4 = await bellLiveJson(rq({ latitude: 38.6, longitude: -121.5, city: "Sacramento", country: "US" }), {}, {}, { ...d, getTrains: () => { throw new Error("x"); }, nearAll: async () => { throw new Error("y"); }, fetch: async () => { throw new Error("z"); } });
    assert.ok(j4.ok === 1 && j4.e === 30234 && !("t" in j4) && !("tn" in j4) && !("ew" in j4) && j4.latest.length === 3 && !("nv" in j4));
    const j5 = await bellLiveJson(rq({ latitude: 38.6, longitude: -121.5 }), {}, {}, { ...d, getGlobe: async () => null });
    assert.deepEqual(j5, { ok: 0, t: 30, e: 30234, tn: 7, ew: 214, er: 25 });
  }
  assert.equal(BELL_LIVE_PATH, "/rtt/bell-live.json");
  assert.ok(BELL_JS.includes(BELL_LIVE_PATH) && BELL_JS.includes("/rtt/live-thumb/"));
  console.log("ok bell live numbers");
}
// the loader in a browser
function load(ls, opt = {}) {
  const dom = new JSDOM(bellInject(page, "/our-story"), { url: "https://www.rallytakesthetrain.com/our-story", runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { for (const k in ls) w.localStorage.setItem(k, ls[k]); if (opt.chrome) w.chrome = {}; } });
  return dom.window;
}
{
  let w = load({});
  assert.equal(w.__rtlAsk, 1, "the old invite card is retired");
  // Dec 9 2026: and the site-wide Christmas Live pop-up, by its own "already shown" marks
  assert.equal(w.__rtlp, 1, "the pop-up does not start on this page");
  assert.equal(w.localStorage.getItem("rtl-promo-live"), "1", "and the footer block no longer loads embed.js for it");
  assert.equal(w.localStorage.getItem("rtl-ask-n"), "2", "the footer block stops loading embed.js for the old card");
  assert.equal(w.localStorage.getItem("rtl-bell-n"), null);
  // jsdom never fires load for a script it will not fetch: the tag is what matters
  await wait(2700);
  assert.ok(w.document.querySelector(`script[src="${BELL_JS_PATH}"]`), "the bell loads a moment after the page has loaded");
  w.close();
  w = load({ "rtl-ask-n": "2" });
  assert.equal(w.localStorage.getItem("rtl-bell-n"), "2", "a No thanks on the old card carries over (no card opening by itself)");
  w.close();
  w = load({ "rtl-ask-n": "2" }, { chrome: true });
  assert.equal(w.localStorage.getItem("rtl-bell-n"), null, "Chrome: the old count only recorded the card that closed by itself");
  w.close();
  w = load({ "rtl-ask-n": "1" });
  w.localStorage.setItem("rtl-ask-n", "2");   // second page view: nothing more is carried over
  assert.equal(w.localStorage.getItem("rtl-bell-n"), null);
  w.close();
  // Dec 9 2026: the bell loads for everyone, also after notifications are on, a reminder is saved or "No thanks"
  for (const k of ["rg-push", "rg-rem", "rtl-bell-off"]) {
    w = load({ [k]: "1" });
    await wait(2700);
    assert.ok(w.document.querySelector("script[src*='/rtt/bell.']"), k + ": the bell still loads");
    assert.equal(w.__rtlAsk, 1);
    w.close();
  }
  console.log("ok bell loader");
}
// the bell in a browser
async function bell(setup, path = "/our-story", html = page, after = 60) {
  const events = [];
  const dom = new JSDOM(html, { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    // by default the visitor has pressed the bell a moment ago: no card opening by itself and no unread badge, so each
    // test below starts from a quiet bell; the tests of those two take the marks away again
    beforeParse(w) { w.gtag = (a, name, p) => events.push(name + (p && (p.state || p.method || p.source || p.answer) ? ":" + (p.state || p.method || p.source || p.answer) : ""));
      w.localStorage.setItem("rtl-bell-t", String(Date.now())); w.localStorage.setItem("rtl-bell-s", String(Date.now())); setup && setup(w); } });
  const w = dom.window; w.eval(BELL_JS); await wait(after);
  w.document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("a")) e.preventDefault(); });   // jsdom cannot follow links
  return { w, d: w.document, events, q: (s) => w.document.querySelector(s), click: (s) => w.document.querySelector(s).dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })) };
}
// Dec 18 2026 (Matt: "update the bell to not auto open on the site"): a follow-up only rings the bell; no card opens by
// itself, and a press on the bell opens the card it rang for
async function rang(t) {
  assert.ok(!t.q(".rtb.open"), "no card opens by itself");
  t.click(".rtb-b"); await wait(30);
  assert.ok(t.q(".rtn"), "a press on the bell opens it");
}
const push = (perm, answer) => (w) => {
  let p = perm; const N = function () {};
  Object.defineProperty(N, "permission", { get: () => p });
  N.requestPermission = () => { w.__asked = (w.__asked || 0) + 1; p = answer; return Promise.resolve(answer); };
  w.__perm = (v) => { p = v; answer = v; };
  w.Notification = N; w.PushManager = function () {};
  const reg = { pushManager: { subscribe: async () => ({ endpoint: "https://fcm.googleapis.com/fcm/send/x" }) } };
  Object.defineProperty(w.navigator, "serviceWorker", { value: { register: async () => reg, ready: Promise.resolve(reg) }, configurable: true });
  w.fetch = async (u, o) => { (w.__calls = w.__calls || []).push(String(u) + (o ? " " + o.body : "")); return { ok: true, json: async () => ({ key: "BGtSk7T2YR1g4_75nHraAumSpAfJBiW3nfzzuK7Ysn1N1EuQwf0uWZoCRTAITHGLmfYcC5OpOEFZoLZtW1w29qg" }) }; };
};
{
  // a browser that can take notifications: the bell, the card, and the question only after a press
  let t = await bell(push("default", "granted"));
  const b = t.q(".rtb-b");
  assert.ok(b && b.getAttribute("aria-label") === "Get Christmas Live notifications" && t.q(".rtb-tip").textContent === "Get Christmas Live notifications", "a bell with a tooltip");
  assert.ok(!t.q(".rtn"), "no card until the bell is pressed");
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  assert.equal(b.getAttribute("aria-expanded"), "true");
  assert.ok(t.q(".rtb").classList.contains("seen"), "pressed: the phone pulse stops");
  assert.ok(t.q(".rtn .rtn-i svg") && !t.q(".rtn-i img") && (BELL_JS.match(/img\/book\//g) || []).length === 1, "the card's circle is the bell in its hat, not a picture to download (the one picture in the bell is the book's cover in its own row, loaded lazily)");
  // Dec 14 2026: the book has a standing row under the card's heading, to Amazon with the Associates tag
  { const bk = t.q(".rtn a.rtn-bk");
    assert.ok(bk && bk.href.startsWith("https://www.amazon.com/dp/") && bk.href.includes("tag=rallytakesthe-20") && bk.target === "_blank" && /sponsored/.test(bk.rel) && /noopener/.test(bk.rel), "the book's row goes to Amazon, tagged");
    assert.match(bk.textContent, /Gift Rally Takes the Train/); assert.match(bk.textContent, /opens in a new tab/);
    assert.ok(bk.querySelector("img").getAttribute("loading") === "lazy" && bk.querySelector("img").alt === "", "its cover is decoration and loads lazily");
    assert.ok(!/[–—!]/.test(bk.textContent), "voice"); assert.ok(/\.rtn\.mini \.rtn-bk\{display:none/.test(BELL_JS), "not in the short phone card that opens by itself"); }
  // Dec 8 2026: the card says what Christmas Live is and links to it twice (the title and "Watch now")
  assert.match(t.q(".rtn b").textContent, /^Watch Christmas happen in real time on Christmas Live$/);
  assert.match(t.q(".rtn-d").textContent, /more than 700 cities around the world\. See what an event is like before you go\./);
  for (const a of [t.q(".rtn b a"), t.q("a.rtn-w")]) assert.match(a.getAttribute("href"), /^\/christmas-live-around-the-world\?utm_source=site&utm_medium=notify-invite&utm_campaign=christmas-live$/);
  // Dec 9 2026: Watch Christmas Live is the gold button, first; Turn on notifications is the outline button under it
  assert.equal(t.q("a.rtn-w").textContent, "Watch Christmas Live");
  assert.ok(t.q(".rtn-b1 a.rtn-w.rtn-g") && t.d.querySelectorAll("a.rtn-w").length === 1, "one gold button, and it goes to Christmas Live");
  assert.ok(t.q(".rtn-y").classList.contains("rtn-o") && t.q(".rtn-y").textContent === "Turn on notifications", "notifications: the second button, in outline");
  assert.ok(t.q(".rtn-b1").compareDocumentPosition(t.q(".rtn-y")) & 4, "in that order");
  assert.equal(t.w.__asked || 0, 0, "opening the card never asks the browser");
  t.click(".rtn-y"); await wait(30);
  assert.equal(t.w.__asked, 1);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1");
  assert.ok(t.w.__calls.some((c) => /\/sub /.test(c) && /"endpoint":"https:\/\/fcm/.test(c) && /"tzo":/.test(c)), "the subscription is saved with rally-push");
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  assert.deepEqual(t.events.filter((e) => e !== "live_push_invite_test"), ["live_push_bell_click:ask", "live_push_invite_click:site_bell", "live_push_invite_answer:site_bell", "live_push_invite_on:site_bell", "live_notifications_on:site_bell"]);
  // Dec 9 2026: proof that the browser is connected: one notification is sent to this subscription straight away
  assert.ok(t.w.__calls.some((c) => /\/test /.test(c) && /"endpoint":"https:\/\/fcm/.test(c)), "rally-push is asked to send one now");
  assert.match(t.q(".rtn-t").textContent, /we just sent one to this browser/);
  t.w.close();

  // the browser does not say yes: the card stays, with what to do next
  t = await bell(push("default", "default"));
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(30);
  assert.ok(t.q(".rtb.open") || t.q(".rtn"), "the card is still there");
  assert.match(t.q(".rtn-t").textContent, /Your browser hid the question\. Look for a bell icon at the end of the address bar/, "an answer of nothing inside a second is the browser hiding the question");
  assert.equal(t.q(".rtn-y").disabled, false);
  assert.equal(t.w.localStorage.getItem("rg-push"), null);
  assert.ok(t.events.some((e) => e.startsWith("live_push_invite_fail")), "counted");
  // ... and the card carries on by itself once the visitor allows it from the address bar
  t.w.__perm("granted"); await wait(1800);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1", "allowed from the address bar: subscribed without another press");
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  t.w.close();
  t = await bell(push("default", "default"));
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(30);
  t.click(".rtn-x");
  assert.equal(t.q(".rtb-b").getAttribute("aria-expanded"), "false");
  assert.ok(t.q(".rtb"), "closing the card keeps the bell");
  t.w.close();

  // the two network steps try twice: one failed save does not lose the visitor
  t = await bell((w) => { push("default", "granted")(w); const f = w.fetch; let n = 0; w.fetch = async (u, o) => /\/sub$/.test(String(u)) && !n++ ? { ok: false, status: 500, json: async () => ({}) } : f(u, o); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(1200);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1", "saved on the second try");
  t.w.close();
  // the browser cannot reach its push service, twice: the card says so, stays, and the failure is counted with its step
  t = await bell((w) => { push("default", "granted")(w); const reg = { pushManager: { subscribe: async () => { throw Object.assign(new Error("Registration failed - push service error"), { name: "AbortError" }); }, getSubscription: async () => null } };
    Object.defineProperty(w.navigator, "serviceWorker", { value: { register: async () => reg, ready: Promise.resolve(reg) }, configurable: true }); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(1200);
  assert.match(t.q(".rtn-t").textContent, /could not reach its notification service/);
  assert.equal(t.w.localStorage.getItem("rg-push"), null);
  assert.equal(t.q(".rtn-y").disabled, false);
  assert.ok(t.events.some((e) => e.startsWith("live_push_invite_fail")));
  t.w.close();

  // Blocked in the browser (Dec 9 2026). The card opens like any other: Watch Christmas Live in gold, Turn on
  // notifications under it. A press on that cannot ask (the browser will not), so the card gives the way back as two
  // numbered steps in that browser's words, says it is waiting, and offers the calendar reminder. No button to press again.
  const chrome = (w) => { Object.defineProperty(w.navigator, "userAgent", { value: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36", configurable: true }); w.outerHeight = w.innerHeight + 90; };
  t = await bell((w) => { chrome(w); push("denied", "denied")(w); });
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "blocked");
  assert.ok(t.q(".rtn-b1 a.rtn-g") && t.q(".rtn-y.rtn-o") && !t.q(".rtn-s") && !t.q(".rtb-pt"), "the same card to start with");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ub"), null);
  t.click(".rtn-y"); await wait(20);
  assert.equal(t.w.__asked || 0, 0, "a blocked browser is not asked");
  assert.match(t.q(".rtn-t").textContent, /^Chrome is blocking notifications from this site, so it cannot ask you\. Two steps fix that:$/);
  assert.deepEqual([...t.d.querySelectorAll(".rtn-s li")].map((li) => li.textContent.replace(/\s+/g, " ")),
    ["Click the icon at the left of the address bar.", "Turn on Notifications. If it is not listed there, choose Site settings and set Notifications to Allow."]);
  assert.ok(t.q(".rtn-s li .rtn-ic svg"), "a drawing of the icon to click");
  assert.match(t.q(".rtn-wt").textContent, /Waiting for you to allow them\. This card carries on by itself\./);
  assert.ok(!t.q(".rtn-y") && t.q(".rtn-k") && !t.q("a.rtn-c") && t.q(".rtn-b1 a.rtn-g"), "nothing to press that cannot work; the calendar is one press away");
  assert.match(t.q(".rtb-pt").textContent, /Click the icon up here, at the left of the address bar/, "Chrome on a computer: an arrow under the address bar");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ub"), "1", "a mark for the tab, in case the browser asks for a reload");
  assert.ok(t.events.includes("live_push_invite_click:site_bell") || t.events.includes("live_push_invite_click:blocked"), String(t.events));
  t.click(".rtn-k");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "calendar");
  assert.ok(!t.q(".rtb-pt"), "the arrow goes with the steps");
  assert.equal(t.d.querySelectorAll("a.rtn-c").length, 2);
  assert.match(t.q('a.rtn-c[data-cal="google"]').href, /^https:\/\/calendar\.google\.com\/calendar\/render\?action=TEMPLATE&text=Christmas%20Live/);
  assert.match(decodeURIComponent(t.q('a.rtn-c[data-cal="ics"]').href), /RRULE:FREQ=DAILY;COUNT=\d+\r\nSUMMARY:Christmas Live: new videos today/);
  t.click(".rtn-n"); await wait(600);
  assert.equal(t.w.localStorage.getItem("rtl-bell-off"), "1");
  assert.ok(t.q(".rtb.open") && t.q(".rtn").getAttribute("data-state") === "nav", "No thanks: the card stays, as a way to Christmas Live");
  t.w.close();

  // Dec 9 2026 (Matt: "when the user says no thanks to notifications do not close the tool tip, keep it open and just
  // drop the notification part so we can keep them navigating from it ... add an x to close it ... never auto close it")
  const fast = (w) => { const st = w.setTimeout; w.setTimeout = (f, ms, ...a) => st(f, ms >= 5000 ? 40 : ms, ...a); };   // long timers run at once: nothing may close the card
  t = await bell((w) => { fast(w); push("default", "granted")(w); });
  t.click(".rtb-b"); t.click(".rtn-n"); await wait(700);
  assert.equal(t.w.localStorage.getItem("rtl-bell-off"), "1", "no more asking");
  assert.ok(t.q(".rtb.open"), "still open");
  assert.ok(!t.q(".rtn-t") && !t.q(".rtn-y") && !t.q(".rtn-n") && !t.q(".rtn-k"), "the notification line and its buttons are gone");
  assert.ok(t.q(".rtn b a") && t.q(".rtn-d") && t.q(".rtn-b1 a.rtn-w.rtn-g") && t.q(".rtn-x"), "the title, the numbers, the gold Watch Christmas Live and the x stay");
  assert.equal(t.w.__asked || 0, 0);
  assert.ok(t.events.includes("live_push_invite_close:no_thanks"));
  t.click("a.rtn-w");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-go"), "1", "and it still leads to Christmas Live (with its follow-up)");
  t.click(".rtn-x"); await wait(1300);
  assert.ok(t.q(".rtb") && !t.q(".rtb.open"), "the x closes the card; the bell stays on this page");
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "nav", "and opens the same card, without the notification part");
  assert.ok(t.events.includes("live_push_bell_click:nav"));
  t.w.close();
  // never closes by itself: after turning notifications on ...
  t = await bell((w) => { fast(w); push("default", "granted")(w); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(700);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1");
  assert.ok(t.q(".rtb.open") && /Notifications are on/.test(t.q(".rtn-t").textContent), "turned on: the card is still there");
  t.click(".rtn-x"); await wait(1700);
  // Dec 9 2026: a subscriber keeps the bell, as a way to Christmas Live: no glow, "What's new", and the card without the notification part
  assert.ok(t.q(".rtb.q") && !t.q(".rtb.open"), "closed with the x: the bell stays, quietly");
  assert.equal(t.q(".rtb-l").textContent, "What\u2019s new");
  assert.equal(t.q(".rtb-b").getAttribute("aria-label"), "See what\u2019s new on Christmas Live");
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "nav");
  t.w.close();
  // ... and after saving a calendar reminder
  t = await bell((w) => { fast(w); });
  t.click(".rtb-b"); t.click(".rtn-k"); t.click("a.rtn-c"); await wait(700);
  assert.equal(t.w.localStorage.getItem("rg-rem"), "1");
  assert.ok(t.q(".rtb.open") && /Save the event in your calendar/.test(t.q(".rtn-t").textContent));
  t.w.close();
  // the arrow is only drawn where it lands under the icon: not beside a side panel, not on a phone, not in another browser
  t = await bell((w) => { chrome(w); w.outerWidth = w.innerWidth + 320; push("denied", "denied")(w); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(20);
  assert.ok(t.q(".rtn-s") && !t.q(".rtb-pt"));
  t.click(".rtn-x"); t.w.close();
  t = await bell((w) => { w.outerHeight = w.innerHeight + 90; push("denied", "denied")(w); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(20);
  assert.match(t.q(".rtn-t").textContent, /^Your browser is blocking notifications/);
  assert.ok(t.q(".rtn-s") && !t.q(".rtn-ic") && !t.q(".rtb-pt"));
  t.w.close();

  // blocked, the steps showing, then allowed in the browser's own settings while the card is open: it carries on by itself
  t = await bell((w) => { chrome(w); push("denied", "denied")(w); });
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(20);
  t.w.__perm("granted"); await wait(1800);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1", "subscribed without another press");
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  assert.ok(!t.q(".rtb-pt") && !t.q(".rtn-s"), "the steps and the arrow are gone");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ub"), null);
  assert.ok(t.events.includes("live_push_invite_unblock"), String(t.events));
  t.w.close();
  // ... but never for a visitor who has only opened the card: allowed elsewhere, the card just becomes the plain question
  t = await bell(push("denied", "denied"));
  t.click(".rtb-b");
  t.w.__perm("granted"); await wait(1800);
  assert.equal(t.w.localStorage.getItem("rg-push"), null);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  t.w.close();
  // blocked, then reset to "ask" in the browser: the card goes back to the plain question
  t = await bell(push("denied", "denied"));
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(20);
  t.w.__perm("default"); await wait(1800);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  assert.ok(t.q(".rtn-y") && !t.q(".rtn-s"));
  assert.equal(t.w.__asked || 0, 0);
  t.w.close();
  // Chrome asks for a page reload after the setting is changed: on the reloaded page the card opens and finishes by itself
  t = await bell((w) => { push("granted", "granted")(w); w.sessionStorage.setItem("rtl-bell-ub", "1"); }, "/our-story", page, 900);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1", "allowed, reloaded: subscribed with no press at all");
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ub"), null, "the mark is used once");
  t.w.close();
  // still blocked after a reload: nothing opens by itself, and the mark waits
  t = await bell((w) => { push("denied", "denied")(w); w.sessionStorage.setItem("rtl-bell-ub", "1"); }, "/our-story", page, 900);
  assert.ok(t.q(".rtb") && !t.q(".rtn"));
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ub"), "1");
  t.w.close();
  // the browser says no to the question itself: the same steps
  t = await bell(push("default", "denied"));
  t.click(".rtb-b"); t.click(".rtn-y"); await wait(30);
  assert.ok(t.q(".rtn-s") && t.q(".rtn-wt") && !t.q(".rtn-y"));
  t.w.close();

  // no notifications in this browser (an iPhone in Safari, an in-app browser): what to do, with the calendar one press away
  t = await bell(null);
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "nopush");
  assert.ok(!t.q(".rtn-y") && t.q(".rtn-k") && !t.q("a.rtn-c"));
  t.click(".rtn-k");
  t.q("a.rtn-c").addEventListener("click", (e) => e.preventDefault());
  t.click("a.rtn-c");
  assert.equal(t.w.localStorage.getItem("rg-rem"), "1");
  assert.match(t.q(".rtn-t").textContent, /Save the event in your calendar/);
  t.w.close();

  // "Watch now" is a link to the page, not a calendar reminder; the globe page itself does not get it
  t = await bell(push("default", "default"));
  t.click(".rtb-b");
  t.q("a.rtn-w").addEventListener("click", (e) => e.preventDefault());
  t.click("a.rtn-w");
  assert.equal(t.w.localStorage.getItem("rg-rem"), null);
  assert.ok(t.events.includes("live_push_invite_globe_click"), String(t.events));
  t.w.close();
  t = await bell(push("default", "default"), "/christmas-live-around-the-world");
  t.click(".rtb-b");
  assert.ok(t.q(".rtn-d") && t.q(".rtn-y") && !t.q("a.rtn-w"));
  t.w.close();

  // Dec 8 2026, the redesigned card: the three newest videos to tap, today's numbers, one gold button
  const LIVE3 = bellLive(globeIndex(GLOBE));
  const withLive = (perm, answer, ok = true) => (w) => { if (perm) push(perm, answer)(w); const f = w.fetch;
    w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? (w.__liveAsked = (w.__liveAsked || 0) + 1, ok ? { ok: true, json: async () => LIVE3 } : Promise.reject(new Error("offline"))) : f(u, o); };
  t = await bell(withLive("default", "granted"));
  assert.equal(t.w.__liveAsked || 0, 0, "nothing is asked for until the card opens");
  t.click(".rtb-b");
  assert.equal(t.d.querySelectorAll(".rtn-v i").length, 3, "the videos' places are held while they load");
  await wait(30);
  assert.deepEqual([...t.d.querySelectorAll(".rtn-v a")].map((a) => a.getAttribute("href").split("&")[0] + " " + a.querySelector("img").getAttribute("src") + " " + a.textContent),
    ["/christmas-live-around-the-world?city=richmond-ca /rtt/live-thumb/18141416065647805.webp Richmond", "/christmas-live-around-the-world?city=gallatin-tn /rtt/live-thumb/17999000808104636.webp Gallatin", "/christmas-live-around-the-world?city=sacramento-ca /rtt/live-thumb/17918694168589704.webp Sacramento"]);
  assert.match(t.q(".rtn-d").textContent, /^3,848 videos from 4 cities in 54 countries\. See what an event is like before you go\.$/);
  assert.match(t.q(".rtn-e").textContent, /Live: new videos every day/);
  t.q(".rtn-v a").addEventListener("click", (e) => e.preventDefault());
  t.click(".rtn-v a");
  assert.ok(t.events.includes("live_push_invite_globe_click"));
  t.click(".rtn-y"); await wait(30);
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  assert.equal(t.q(".rtn-b").textContent, "Watch Christmas Live", "turned on: the gold button to the page stays");
  assert.equal(t.q(".rtn-b:last-child").textContent, "", "and the notification buttons are done with");
  assert.ok(t.q(".rtn-v a"), "the videos stay");
  // kept for the visit: a second card on the next page does not ask again
  assert.ok(JSON.parse(t.w.sessionStorage.getItem("rtl-bell-live")).d.latest.length === 3);
  t.w.close();
  // the numbers cannot be had: the card carries on without the videos row
  t = await bell(withLive("default", "granted", false));
  t.click(".rtb-b"); await wait(30);
  assert.ok(!t.q(".rtn-v") && /more than 700 cities/.test(t.q(".rtn-d").textContent) && t.q(".rtn-y"));
  t.w.close();
  // an iPhone in Safari cannot turn notifications on from the card: the gold button to Christmas Live is there all the same
  t = await bell(null);
  t.click(".rtb-b");
  assert.ok(t.q(".rtn-b").firstChild.matches("a.rtn-w.rtn-g") && t.d.querySelectorAll("a.rtn-w").length === 1 && !t.q(".rtn-y"));
  t.w.close();

  // Dec 8 2026, the trains follow-up: a press on a link to Christmas Live in the card leaves a mark for the tab ...
  t = await bell(withLive("default", "granted"));
  t.click(".rtb-b"); await wait(30);
  t.click("a.rtn-w");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-go"), "1");
  t.w.close();
  // ... and on the Christmas Live page the bell rings again and says it, for a subscriber too, once
  const LIVE_T = { ...LIVE3, t: 193 };
  const trainsSetup = (lv, subscribed = true) => (w) => { push("granted", "granted")(w); if (subscribed) w.localStorage.setItem("rg-push", "1"); w.sessionStorage.setItem("rtl-bell-go", "1");
    w.performance.now = () => 9e3; const f = w.fetch; w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? { ok: true, json: async () => lv } : f(u, o); };
  t = await bell(trainsSetup(LIVE_T), "/christmas-live-around-the-world", page, 1700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "the bell is there, the card not yet");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-go"), null, "the mark is used once");
  assert.equal(t.q(".rtb-tip").textContent, "Christmas trains sell out fast");
  assert.ok(t.q(".rtb").classList.contains("ring") && t.q(".rtb").classList.contains("tip"), "it rings and says it");
  await wait(3500); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "trains");
  assert.equal(t.q(".rtn b").textContent, "Christmas trains sell out fast");
  assert.equal(t.q(".rtn-d").textContent, "There are 193 Christmas trains running this weekend. See if there is a Christmas train available near you.");
  assert.equal(t.q("a.rtn-tr").getAttribute("href"), "/christmas-train-rides?utm_source=site&utm_medium=bell&utm_campaign=christmas-trains");
  assert.equal(t.q(".rtb-tip").textContent, "See what\u2019s new on Christmas Live", "the label is the bell's own again (a subscriber's)");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ev"), null);
  t.click("a.rtn-tr");
  assert.ok(t.events.includes("live_bell_trains_view") && t.events.includes("live_bell_trains_click"), String(t.events));
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ev"), "1", "on to the trains hub: a mark for the events card there");
  t.click(".rtn-l"); await wait(1000);
  assert.ok(t.q(".rtb.q") && !t.q(".rtb.open"), "Not now: the card closes, the bell stays");
  assert.equal(t.w.localStorage.getItem("rtl-bell-off"), null, "and it is not a No thanks");
  t.w.close();
  // no number to be had: the same card without one; one train: singular
  t = await bell(trainsSetup({ ok: 0 }), "/christmas-live-around-the-world", page, 3700); await rang(t);
  assert.equal(t.q(".rtn-d").textContent, "Christmas trains are running this weekend. See if there is a Christmas train available near you.");
  t.w.close();
  t = await bell(trainsSetup({ ...LIVE3, t: 1 }), "/christmas-live-around-the-world", page, 3700); await rang(t);
  assert.match(t.q(".rtn-d").textContent, /^There is 1 Christmas train running this weekend\./);
  t.w.close();
  // a visitor who has not turned notifications on keeps the bell after the trains card, and the bell opens its own card again
  t = await bell(trainsSetup(LIVE_T, false), "/christmas-live-around-the-world", page, 3700); await rang(t);
  t.click(".rtn-x"); await wait(600);
  assert.ok(t.q(".rtb"));
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  t.w.close();
  // not from the bell, or on another page: no follow-up
  t = await bell((w) => { push("default", "default")(w); w.performance.now = () => 9e3; }, "/our-story", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "another page, no mark: no follow-up"); t.w.close();
  t = await bell((w) => { push("default", "default")(w); w.sessionStorage.setItem("rtl-bell-go", "1"); w.performance.now = () => 9e3; }, "/our-story", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && t.w.sessionStorage.getItem("rtl-bell-go") === "1", "the mark waits for the Christmas Live page"); t.w.close();

  // Dec 9 2026, the next step: sent to the trains hub by the trains card, the bell rings there ten seconds in and says
  // "Have plans this weekend?", for a subscriber too, once. The number is the events hub's total, rounded down ("30,000+").
  const LIVE_E = { ...LIVE3, t: 193, e: 30234 };
  const eventsSetup = (lv, at = 9e3, subscribed = true) => (w) => { push("granted", "granted")(w); if (subscribed) w.localStorage.setItem("rg-push", "1"); w.sessionStorage.setItem("rtl-bell-ev", "1");
    w.performance.now = () => at; const f = w.fetch; w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? { ok: true, json: async () => lv } : f(u, o); };
  t = await bell(eventsSetup(LIVE_E), "/christmas-train-rides", page, 1700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "the bell is there, the card not yet");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-ev"), null, "the mark is used once");
  assert.equal(t.q(".rtb-tip").textContent, "Have plans this weekend?");
  assert.ok(t.q(".rtb").classList.contains("ring") && t.q(".rtb").classList.contains("tip"), "it rings and says it");
  await wait(3500); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "events");
  assert.equal(t.q(".rtn b").textContent, "Have plans this weekend?");
  assert.equal(t.q(".rtn-d").textContent, "We have 30,000+ Christmas events for you to pick from.");
  assert.equal(t.q("a.rtn-tr").textContent, "Find Christmas events near you");
  assert.equal(t.q("a.rtn-tr").getAttribute("href"), "/christmas-events-for-kids?utm_source=site&utm_medium=bell&utm_campaign=christmas-events");
  assert.ok(!t.q(".rtn-y") && !t.q("a.rtn-w"), "one thing to do");
  t.click("a.rtn-tr");
  assert.ok(t.events.includes("live_bell_events_view") && t.events.includes("live_bell_events_click"), String(t.events));
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-gf"), "1", "on to the events hub: a mark for the gifts card there");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-cd"), null);
  t.click(".rtn-l"); await wait(1000);
  assert.ok(t.events.includes("live_bell_events_close:not_now"), String(t.events));
  assert.ok(t.q(".rtb.q") && !t.q(".rtb.open"), "Not now: the card closes, the bell stays");
  t.w.close();
  // ten seconds into the page, not five: four seconds in, the trains card would be ringing by now, this one is not
  t = await bell(eventsSetup(LIVE_E, 4e3), "/christmas-train-rides", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && !t.q(".rtb").classList.contains("ring") && t.q(".rtb-tip").textContent === "See what\u2019s new on Christmas Live");
  t.w.close();
  // no number to be had: the same card without one
  t = await bell(eventsSetup({ ok: 0 }), "/christmas-train-rides", page, 3700); await rang(t);
  assert.equal(t.q(".rtn-d").textContent, "We have thousands of Christmas events for you to pick from.");
  t.w.close();
  // Dec 9 2026 (Matt: "first page->live->christmas train->christmas events, christmas gifts"): sent to the events hub by
  // the events card, the bell rings there ten seconds in with the gifts card, and its button leaves the countdown's mark
  const gfSetup = (at = 9e3) => (w) => { push("granted", "granted")(w); w.localStorage.setItem("rg-push", "1"); w.sessionStorage.setItem("rtl-bell-gf", "1");
    w.performance.now = () => at; const f = w.fetch; w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? { ok: true, json: async () => LIVE_E } : f(u, o); };
  t = await bell(gfSetup(), "/christmas-events-for-kids", page, 1700);
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-gf"), null, "the mark is used once");
  assert.equal(t.q(".rtb-tip").textContent, "Still need a Christmas gift?");
  assert.ok(t.q(".rtb").classList.contains("ring") && !t.q(".rtn"));
  await wait(3500); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "gifts");
  assert.equal(t.q(".rtn b").textContent, "Still need a Christmas gift?");
  assert.match(t.q(".rtn-e").textContent, /^(\d+ days to Christmas|Christmas is almost here)$/);
  assert.equal(t.q(".rtn-d").textContent, "See the best Christmas gifts for kids, picked by age from 1 to 10. Trains, books, STEM, art and stocking stuffers.");
  assert.equal(t.q("a.rtn-tr").textContent, "Find Christmas gifts for kids");
  assert.equal(t.q("a.rtn-tr").getAttribute("href"), "/best-christmas-gifts-for-kids?utm_source=site&utm_medium=bell&utm_campaign=christmas-gifts");
  assert.ok(!t.q(".rtn-y") && !t.q("a.rtn-w"), "one thing to do");
  t.click("a.rtn-tr");
  assert.ok(t.events.includes("live_bell_gifts_view") && t.events.includes("live_bell_gifts_click"), String(t.events));
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-cd"), "1", "on to the gifts hub: a mark for the countdown card there");
  t.w.close();
  // ten seconds in; only on the events hub, not on a city's page; and the countdown's mark does nothing on the events hub now
  t = await bell(gfSetup(4e3), "/christmas-events-for-kids", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && !t.q(".rtb").classList.contains("ring")); t.w.close();
  t = await bell((w) => { push("default", "default")(w); w.sessionStorage.setItem("rtl-bell-gf", "1"); w.performance.now = () => 9e3; }, "/christmas-events/austin-tx", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && t.w.sessionStorage.getItem("rtl-bell-gf") === "1"); t.w.close();
  // The last step: sent to the gifts hub by the gifts card, the bell rings there ten seconds in and says
  // "Join our Christmas countdown" (YouTube, today's Advent calendar door), with a button to the Christmas Eve tracker
  const cdSetup = (at = 9e3) => (w) => { push("granted", "granted")(w); w.localStorage.setItem("rg-push", "1"); w.sessionStorage.setItem("rtl-bell-cd", "1");
    w.performance.now = () => at; const f = w.fetch; w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? { ok: true, json: async () => LIVE_E } : f(u, o); };
  t = await bell(cdSetup(), "/best-christmas-gifts-for-kids", page, 1700);
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-cd"), null, "the mark is used once");
  assert.equal(t.q(".rtb-tip").textContent, "Join our Christmas countdown");
  assert.ok(t.q(".rtb").classList.contains("ring") && !t.q(".rtn"));
  await wait(3500); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "countdown");
  assert.equal(t.q(".rtn b").textContent, "Join our Christmas countdown");
  assert.match(t.q(".rtn-e").textContent, /^(\d+ days to Christmas|Christmas is almost here)$/);
  assert.equal(t.q(".rtn-d").textContent, "Join us. Subscribe on YouTube and open your Advent calendar door for today.");
  assert.equal(t.q("a.rtn-tr").textContent, "Join the countdown");
  assert.equal(t.q("a.rtn-tr").getAttribute("href"), "/christmas-eve-tracker?utm_source=site&utm_medium=bell&utm_campaign=christmas-countdown");
  t.click("a.rtn-tr");
  assert.ok(t.events.includes("live_bell_countdown_view") && t.events.includes("live_bell_countdown_click"), String(t.events));
  assert.ok(!["rtl-bell-go", "rtl-bell-ev", "rtl-bell-gf", "rtl-bell-cd"].some((k) => t.w.sessionStorage.getItem(k)), "the chain ends here");
  t.click(".rtn-x"); await wait(1000);
  assert.ok(t.events.includes("live_bell_countdown_close:x") && t.q(".rtb") && !t.q(".rtb.open"));
  t.w.close();
  // ten seconds in, like the events card; and only on the gifts hub, not on the events hub (the mark waits)
  t = await bell(cdSetup(4e3), "/best-christmas-gifts-for-kids", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && !t.q(".rtb").classList.contains("ring")); t.w.close();
  t = await bell((w) => { push("default", "default")(w); w.localStorage.setItem("rtl-bell-v", "ltegc"); w.sessionStorage.setItem("rtl-bell-cd", "1"); w.performance.now = () => 9e3; }, "/christmas-events-for-kids", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && t.w.sessionStorage.getItem("rtl-bell-cd") === "1"); t.w.close();
  // the mark waits for the trains hub, and the Christmas Live mark does nothing there
  t = await bell((w) => { push("default", "default")(w); w.sessionStorage.setItem("rtl-bell-ev", "1"); w.performance.now = () => 9e3; }, "/christmas-live-around-the-world", page, 3700);
  assert.ok(t.q(".rtb") && t.w.sessionStorage.getItem("rtl-bell-ev") === "1", "the trains hub's mark is not used on another page");
  assert.equal(t.q(".rtn"), null, "Dec 18 2026: on Christmas Live no card opens by itself, not even its own follow-up"); t.w.close();

  // Dec 9 2026, the sleigh: once per visitor, on a computer with a mouse, Santa's sleigh flies in from the far side of the
  // screen to the bell, and the bell rings when it lands. One element, moved by the browser's own animation.
  const desk = (hover = true, calm = false) => (w) => { push("default", "default")(w);
    w.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) ? calm : hover });
    w.HTMLElement.prototype.getBoundingClientRect = function () { return this.classList.contains("rtb-b") ? { left: 850, top: 20, right: 1000, bottom: 60, width: 150, height: 40 } : { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }; };
    w.Element.prototype.animate = function (kf, o) { w.__fly = { el: this, kf, o }; return (w.__anim = {}); }; };
  t = await bell(desk(), "/our-story", page, 1100);
  assert.ok(t.w.__fly && t.q(".rtb-fly svg") && t.q(".rtb-fly").getAttribute("aria-hidden") === "true", "the sleigh flies");
  assert.equal(t.w.localStorage.getItem("rtl-bell-fly"), "1", "once per visitor");
  assert.ok(t.w.__fly.o.duration <= 3500 && t.w.__fly.kf.every((k) => Object.keys(k).join() === "transform,opacity"), "transform and opacity only, about three seconds");
  assert.match(t.w.__fly.kf[0].transform, /^translate\(-260px,/, "the bell is on the right: it comes in from the left");
  assert.match(t.w.__fly.kf.at(-1).transform, /^translate\(925px,40px\)/, "and ends on the bell");
  assert.equal(t.w.__fly.kf.at(-1).opacity, 0);
  assert.ok(t.events.includes("live_push_bell_sleigh"));
  t.q(".rtb").classList.remove("ring"); t.w.__anim.onfinish();
  assert.ok(!t.q(".rtb-fly") && t.q(".rtb").classList.contains("ring"), "landed: the sleigh is gone and the bell rings");
  t.w.close();
  // the bell on the left (no header button to sit beside): the sleigh comes from the right, facing left
  t = await bell((w) => { desk()(w); w.HTMLElement.prototype.getBoundingClientRect = function () { return this.classList.contains("rtb-b") ? { left: 16, top: 700, right: 68, bottom: 752, width: 52, height: 52 } : { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }; }; }, "/our-story", page, 1100);
  assert.match(t.w.__fly.kf[0].transform, /^translate\(1284px,.*scale\(-1,1\)$/);
  t.w.close();
  // not a second time, not without a mouse, not for reduced motion, not on a follow-up page, not on a phone
  t = await bell((w) => { desk()(w); w.localStorage.setItem("rtl-bell-fly", "1"); }, "/our-story", page, 1100); assert.ok(!t.w.__fly && t.q(".rtb")); t.w.close();
  t = await bell(desk(false), "/our-story", page, 1100); assert.ok(!t.w.__fly && !t.w.localStorage.getItem("rtl-bell-fly"), "touch only: no sleigh, and it is not used up"); t.w.close();
  t = await bell(desk(true, true), "/our-story", page, 1100); assert.ok(!t.w.__fly, "reduced motion"); t.w.close();
  t = await bell((w) => { desk()(w); w.sessionStorage.setItem("rtl-bell-go", "1"); }, "/christmas-live-around-the-world", page, 1100); assert.ok(!t.w.__fly, "follow-up page"); t.w.close();
  t = await bell((w) => { desk()(w); w.innerWidth = 390; }, "/our-story", page, 1100); assert.ok(!t.w.__fly, "a phone"); t.w.close();

  // not shown: already on, a reminder saved, No thanks, the kids view, checkout
  // Dec 9 2026: already on, a reminder saved, "No thanks": the bell is there for them too, as a way to Christmas Live
  for (const k of ["rg-push", "rg-rem", "rtl-bell-off"]) { t = await bell((w) => { push("granted", "granted")(w); w.localStorage.setItem(k, "1"); }); assert.ok(t.q(".rtb.q"), k);
    assert.equal(t.q(".rtb-l").textContent, "What\u2019s new"); t.click(".rtb-b"); assert.equal(t.q(".rtn").getAttribute("data-state"), "nav", k); assert.ok(!t.q(".rtn-y") && !t.q(".rtn-n") && t.q(".rtn-b1 a.rtn-g")); assert.equal(t.w.__asked || 0, 0);
    assert.ok(!t.w.document.documentElement.classList.contains("rtb-ask"), "no Get notifications button in the phone menu for them"); t.w.close(); }
  // Dec 9 2026 (Matt's phone: "on mobile bell is hidden when you hide google ads move it up"). A collapsed anchor ad is
  // a pinned bar 25px tall with a tab sticking out 25px above it at the left, over the bell. The bell clears the tab,
  // whether the tab has a box of its own or not (then it steps up until nothing pinned is under it).
  const adPage = page.replace("<main>x</main>", '<main>x</main><ins id="ad" style="position:fixed"><div id="tab"></div></ins>');
  const anchor = (tabBox, shown = true) => (w) => {
    push("default", "default")(w); w.innerWidth = 780; w.innerHeight = 800;   // Dec 19 2026: a small tablet. On a phone the bell is at the top now (below).
    const box = (l, tp, wd, h) => ({ left: l, top: tp, width: wd, height: h, right: l + wd, bottom: tp + h });
    w.Element.prototype.getBoundingClientRect = function () {
      if (this.id === "ad") return box(0, 775, 390, 25);
      if (this.id === "tab") return tabBox ? box(0, 750, 57, 25) : box(0, 0, 0, 0);
      if (this.classList.contains("rtb")) { const b = parseFloat(this.style.bottom) || 16; return box(16, 800 - b - 58, 58, 58); }
      return box(0, 0, 0, 0);
    };
    w.document.elementFromPoint = (x, y) => !shown ? null : y >= 750 && y < 775 && x <= 57 ? w.document.getElementById("tab") : y >= 775 ? w.document.getElementById("ad") : null;
  };
  t = await bell(anchor(true), "/our-story", adPage); assert.equal(t.q(".rtb").style.bottom, "60px", "10px above the tab"); t.w.close();
  t = await bell(anchor(false), "/our-story", adPage); assert.equal(t.q(".rtb").style.bottom, "63px", "stepped up clear of a tab with no box"); t.w.close();
  t = await bell(anchor(true, false), "/our-story", adPage); assert.equal(t.q(".rtb").style.bottom, "", "nothing pinned: where it was"); t.w.close();
  // Dec 19 2026 (Matt: "can we move the bell on mobile to the top right corner of the screen on mobile under the header
  // (or under the rail tip on city guides) it is interfereing iwth the ads"). A phone: top right, 8px under whatever is
  // pinned to the top (the header; on a city guide the rail and its tip), never at the bottom, and it follows the
  // header when that slides away on a scroll.
  {
    const topPage = page.replace("<main>x</main>", '<header id="header"></header><div class="rhj" style="position:fixed"></div><div class="rhj__tip is-on" style="position:fixed"></div><main>x</main>');
    const phone = (rects) => (w) => { push("default", "default")(w); w.innerWidth = 390; w.innerHeight = 800; w.__rects = rects;
      const box = (l, tp, wd, h) => ({ left: l, top: tp, width: wd, height: h, right: l + wd, bottom: tp + h });
      w.Element.prototype.getBoundingClientRect = function () { const r = w.__rects; if (this.id === "header") return box(0, r.h[0], 390, r.h[1]); if (this.classList.contains("rhj__tip")) return r.tip ? box(12, r.tip[0], 366, r.tip[1]) : box(0, 0, 0, 0); if (this.classList.contains("rhj")) return r.rail ? box(0, r.rail[0], 390, r.rail[1]) : box(0, 0, 0, 0); return box(0, 0, 0, 0); };
      w.document.elementFromPoint = () => null; };
    t = await bell(phone({ h: [0, 60] }), "/our-story", topPage); let b = t.q(".rtb");
    assert.ok(b.classList.contains("tp") && !b.classList.contains("hd"), "a phone: the top right corner"); assert.equal(b.style.getPropertyValue("--rtb-top"), "68px", "8px under the header"); assert.equal(b.style.bottom, "", "nothing of it is set at the bottom");
    t.w.__rects = { h: [-60, 60] }; t.w.dispatchEvent(new t.w.Event("scroll")); await wait(60); assert.equal(b.style.getPropertyValue("--rtb-top"), "8px", "the header slid away: the bell rises with it");
    t.w.close();
    t = await bell(phone({ h: [0, 60], rail: [60, 48] }), "/california-events/los-angeles/best-christmas-activities", topPage); assert.equal(t.q(".rtb").style.getPropertyValue("--rtb-top"), "116px", "a city guide: under the rail"); t.w.close();
    t = await bell(phone({ h: [0, 60], rail: [60, 48], tip: [120, 130] }), "/california-events/los-angeles/best-christmas-activities", topPage); assert.equal(t.q(".rtb").style.getPropertyValue("--rtb-top"), "258px", "and under the rail's tip while it shows"); t.w.close();
    assert.ok(/\.rtb\.tp\{left:auto;right:calc\(16px \+ env\(safe-area-inset-right,0px\)\);bottom:auto!important;top:var\(--rtb-top,74px\);width:48px;height:48px;z-index:99999990;/.test(BELL_JS), "lined up with the menu button, and under the chat greeting (99999999)");
    assert.ok(/top \.22s ease-out\}\.rtb\.tp\.in\{transform:none\}/.test(BELL_JS), "it glides when the rail appears");
    assert.ok(/\.rtb\.tp\{left:auto;right:calc\(16px/.test(BELL_JS) && /\.rtb\.tp \.rtn\{position:fixed;left:10px;right:10px;width:auto;top:calc\(var\(--rtb-top,74px\) \+ 56px\);bottom:auto!important/.test(BELL_JS), "its card opens downward from it, not at the bottom");
    assert.ok(!/adsbygoogle/.test(BELL_JS), "the watch on the old AdSense anchor ad is gone");
    // at the top of a page it never sits on a control that is already in that corner ("Pause the snow"): just under it
    t = await bell((w) => { phone({ h: [0, 60] })(w);
      const g = w.Element.prototype.getBoundingClientRect; w.Element.prototype.getBoundingClientRect = function () { return this.id === "snow" ? { left: 330, top: 90, width: 40, height: 40, right: 370, bottom: 130 } : g.call(this); };
      w.document.elementFromPoint = (x, y) => (x >= 330 && x <= 370 && y >= 90 && y <= 130 ? w.document.getElementById("snow") : null); }, "/christmas-events-for-kids", topPage.replace("<main>x</main>", '<main>x</main><button id="snow"></button>'));
    assert.equal(t.q(".rtb").style.getPropertyValue("--rtb-top"), "138px", "8px under the Pause the snow button");
    t.w.pageYOffset = 400; t.w.dispatchEvent(new t.w.Event("scroll")); await wait(60); assert.equal(t.q(".rtb").style.getPropertyValue("--rtb-top"), "68px", "down the page it is back under the header, and does not hop as links pass under it");
    t.w.close();
    // Dec 19 2026, 5:08 AM (Matt: "nothing should pop out on mobile it should just shake", and of the in-header option:
    // "Let's do it and see how it works"). With the phone header's menu button on the page, the bell sits IN the header
    // row just left of it, level with it, and the search box gives up the room. No label pops out on a phone.
    {
      const ihPage = topPage.replace('<header id="header"></header>', '<header id="header"><div class="header-display-mobile"><button class="rtt-ss-btn rtt-ss-btn--m"></button><div class="header-burger" id="bg"></div></div></header>');
      t = await bell((w) => { phone({ h: [0, 115] })(w); const g = w.Element.prototype.getBoundingClientRect; w.Element.prototype.getBoundingClientRect = function () { return this.id === "bg" ? (w.__bg || { left: 329, top: 62, width: 44, height: 44, right: 373, bottom: 106 }) : g.call(this); }; }, "/our-story", ihPage);
      const b2 = t.q(".rtb"), root = t.w.document.documentElement;
      assert.ok(b2.classList.contains("tp") && b2.classList.contains("ih") && root.classList.contains("rtb-ih"), "in the header row");
      assert.equal(b2.style.getPropertyValue("--rtb-left"), "281px", "8px left of the menu button (40px wide)"); assert.equal(b2.style.getPropertyValue("--rtb-top"), "64px", "level with the menu button");
      t.w.__bg = { left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 }; t.w.dispatchEvent(new t.w.Event("scroll")); await wait(60);
      assert.ok(!b2.classList.contains("ih") && !root.classList.contains("rtb-ih"), "no menu button to sit beside: back under the header, and the search box has its room again"); assert.equal(b2.style.getPropertyValue("--rtb-top"), "123px");
      // its card hangs from it: a tap anywhere else on the page puts it away
      t.w.__bg = null; t.w.dispatchEvent(new t.w.Event("scroll")); await wait(60); t.click(".rtb-b"); await wait(60); assert.ok(b2.classList.contains("open"), "open");
      t.q(".rtn").dispatchEvent(new t.w.MouseEvent("click", { bubbles: true })); await wait(30); assert.ok(b2.classList.contains("open"), "a tap inside the card keeps it");
      t.w.document.querySelector("main").dispatchEvent(new t.w.MouseEvent("click", { bubbles: true })); await wait(60); assert.ok(!b2.classList.contains("open"), "a tap outside closes it");
      t.w.close();
      assert.ok(BELL_JS.includes(".rtb.tp .rtb-tip{display:none!important}"), "nothing pops out beside the bell on a phone");
      assert.ok(BELL_JS.includes("html.rtb-ih #header .header-display-mobile .rtt-ss-btn--m{width:calc(100% - 46px)!important;"), "the search box ends 46px sooner");
      // a phone on its side, 800px wide or more, has the computer's header: the bell goes after "More" in the menu row
      // and the search box is left alone
      const widePage = topPage.replace('<header id="header"></header>', '<header id="header"><div class="rtt-hn-more"><button id="mr"></button></div></header>');
      t = await bell((w) => { phone({ h: [0, 160] })(w); w.innerWidth = 844; w.innerHeight = 390; const g = w.Element.prototype.getBoundingClientRect; w.Element.prototype.getBoundingClientRect = function () { return this.id === "mr" ? { left: 683, top: 117, width: 44, height: 40, right: 727, bottom: 157 } : g.call(this); }; }, "/our-story", widePage);
      t.w.dispatchEvent(new t.w.Event("scroll")); await wait(60);
      const b3 = t.q(".rtb"); assert.ok(b3.classList.contains("ih"), "in the header on its side"); assert.equal(b3.style.getPropertyValue("--rtb-left"), "737px", "right after More"); assert.equal(b3.style.getPropertyValue("--rtb-top"), "117px");
      assert.ok(!t.w.document.documentElement.classList.contains("rtb-ih"), "the search box keeps its size"); t.w.close();
      assert.ok(/\.rtb\.tp\.ih\{right:auto;left:var\(--rtb-left,0px\);width:40px;height:40px/.test(BELL_JS));
    }
    // a phone on its side: wide but short. It is the top right corner there too (the bottom-left bell ended up over the header).
    t = await bell((w) => { phone({ h: [0, 60] })(w); w.innerWidth = 780; w.innerHeight = 360; }, "/our-story", topPage); assert.ok(t.q(".rtb").classList.contains("tp"), "on its side"); assert.equal(t.q(".rtb").style.getPropertyValue("--rtb-top"), "68px"); t.w.close();
    assert.ok(BELL_JS.includes("html.rhub-dock .rtb.tp:not(.open){visibility:visible!important;pointer-events:auto!important}html.rhub-dock .rhub-bell{display:none!important}"), "on pages with the invite bar the bell is not left in the bar at the bottom");
  }
  // Dec 9 2026: the phone menu's own "Get notifications" button (src/menu.js). It shows while the bell is asking
  // (html.rtb-ask) and opens the card through the rtl-bell-open event, once the menu has closed.
  t = await bell(push("default", "default"));
  assert.ok(t.w.document.documentElement.classList.contains("rtb-ask"), "asking: the phone menu shows its button");
  t.w.document.body.classList.add("header--menu-open");
  t.w.document.dispatchEvent(new t.w.Event("rtl-bell-open")); await wait(150);
  assert.ok(!t.q(".rtn"), "not while the menu is still open");
  t.w.document.body.classList.remove("header--menu-open"); await wait(250);
  assert.ok(t.q(".rtn") && t.q(".rtn-y"), "the card opens with its notification part");
  assert.ok(t.events.includes("live_push_bell_click:ask"), String(t.events));
  assert.ok(t.w.localStorage.getItem("rtl-bell-s"), "counted as a press on the bell");
  t.click(".rtn-n"); await wait(50);
  assert.ok(!t.w.document.documentElement.classList.contains("rtb-ask"), "No thanks: the menu button goes with it");
  t.w.close();
  t = await bell(null, "/museums/x", page.replace('<html lang="en">', '<html lang="en" class="rtt-kids-mode">')); assert.ok(!t.q(".rtb"), "kids view"); t.w.close();
  t = await bell(null, "/checkout"); assert.ok(!t.q(".rtb"), "checkout"); t.w.close();
  // ---- Dec 9 2026 (Matt: do all four): local numbers, a follow-up for everyone once per visit, and the badge ----
  const LOCAL = { ...LIVE3, t: 193, e: 30234, where: "San Diego", nv: 48, tn: 7, ew: 214, er: 25, nw: 12 };
  const anyone = (lv, at = 9e3, setup) => (w) => { push("default", "default")(w); w.performance.now = () => at; const f = w.fetch;
    w.fetch = async (u, o) => String(u) === "/rtt/bell-live.json" ? (w.__liveAsked = (w.__liveAsked || 0) + 1, { ok: true, json: async () => lv }) : f(u, o); setup && setup(w); };
  // the main card, local: the videos near them in the numbers line, and today's new cities over the title
  t = await bell(anyone(LOCAL));
  t.click(".rtb-b"); await wait(40);
  assert.equal(t.q(".rtn-d").textContent, "3,848 videos from 4 cities, 48 of them near San Diego. See what an event is like before you go.");
  assert.equal(t.q(".rtn-e").textContent, "Live: new videos from 12 cities today");
  t.w.close();
  // the trains hub, straight from a search engine (no mark): ten seconds in, the events card, with the events near them
  t = await bell(anyone(LOCAL), "/christmas-train-rides", page, 1700);
  assert.equal(t.q(".rtb-tip").textContent, "Have plans this weekend?");
  assert.ok(t.q(".rtb").classList.contains("ring") && !t.q(".rtn"));
  await wait(3500); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "events");
  assert.equal(t.q(".rtn-d").textContent, "There are 214 Christmas events within 25 miles of San Diego this weekend.");
  assert.equal(t.w.sessionStorage.getItem("rtl-bell-au"), "1", "one automatic card per visit");
  assert.deepEqual(JSON.parse(t.w.localStorage.getItem("rtl-bell-c")), { events: 1 });
  assert.equal(t.w.localStorage.getItem("rtl-bell-v"), "t", "the trains hub counts as seen");
  assert.ok(t.events.includes("live_bell_events_view"));
  t.click(".rtn-l"); await wait(100);
  assert.ok(t.q(".rtb") && !t.q(".rtb.open"), "Not now closes the card; the bell stays");
  t.w.close();
  // four seconds in: not yet (ten seconds, like the chain's cards)
  t = await bell(anyone(LOCAL, 4e3), "/christmas-train-rides", page, 3700);
  assert.ok(!t.q(".rtn") && !t.q(".rtb").classList.contains("ring")); t.w.close();
  // the same visit, another hub: no second automatic card
  t = await bell(anyone(LOCAL, 9e3, (w) => w.sessionStorage.setItem("rtl-bell-au", "1")), "/christmas-events-for-kids", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "capped at one per visit"); t.w.close();
  // events already seen: the trains hub offers the gifts, then the countdown; a card shown twice by itself is not shown a third time
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "e")), "/christmas-train-rides", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "gifts"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "eg")), "/christmas-train-rides", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "countdown"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-c", '{"events":2}')), "/christmas-train-rides", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "gifts", "events had its two turns"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => { w.localStorage.setItem("rtl-bell-v", "egc"); }), "/christmas-train-rides", page, 3700);
  assert.ok(!t.q(".rtn"), "everything seen: nothing"); t.w.close();
  // the events hub: the gifts, then the countdown; the trains card says the trains near them
  t = await bell(anyone(LOCAL), "/christmas-events-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "gifts");
  assert.equal(t.w.localStorage.getItem("rtl-bell-v"), "e"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "g")), "/christmas-events-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "countdown"); t.w.close();
  // the gifts hub: the countdown first, then round to the trains; a gift guide counts as the gifts section seen
  t = await bell(anyone(LOCAL), "/best-christmas-gifts-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "countdown");
  assert.equal(t.w.localStorage.getItem("rtl-bell-v"), "g"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "c")), "/best-christmas-gifts-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "trains"); t.w.close();
  t = await bell(anyone(LOCAL), "/gift-guides/best-train-gifts", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && t.w.localStorage.getItem("rtl-bell-v") === "g"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "gc")), "/christmas-events-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "trains");
  assert.equal(t.q(".rtn-d").textContent, "7 Christmas trains run within 100 miles of San Diego this weekend. See the times and tickets.");
  t.w.close();
  t = await bell(anyone({ ...LOCAL, tn: 1, where: "" }, 9e3, (w) => w.localStorage.setItem("rtl-bell-v", "gc")), "/christmas-events-for-kids", page, 3700); await rang(t);
  assert.equal(t.q(".rtn-d").textContent, "1 Christmas train runs near you this weekend. See the times and tickets."); t.w.close();
  // a ride's own page, a city's page: no automatic card (the hubs only)
  t = await bell(anyone(LOCAL), "/christmas-train-rides/ohio/polar-express-train-ride-dennison", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn")); t.w.close();
  // the Christmas Live page: the trains near them, for a subscriber too
  t = await bell(anyone(LOCAL), "/christmas-live-around-the-world", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "Dec 18 2026: nothing opens by itself on Christmas Live"); t.w.close();
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.setItem("rg-push", "1")), "/christmas-live-around-the-world", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn"), "nor for a subscriber"); t.w.close();

  // the badge: a visitor who was here before (first seen more than six hours ago) sees how many cities have new videos today
  const old = String(Date.now() - 8 * 3600e3);
  t = await bell(anyone(LOCAL, 3e3, (w) => { w.localStorage.setItem("rtl-bell-f", old); w.localStorage.removeItem("rtl-bell-s"); }), "/our-story", page, 1700);
  assert.equal(t.q(".rtb-b .rtb-n").textContent, "12");
  assert.equal(t.q(".rtb-b").getAttribute("aria-label"), "Get Christmas Live notifications. New videos from 12 cities today");
  assert.equal(t.w.__liveAsked, 1);
  t.click(".rtb-b");
  assert.ok(!t.q(".rtb-n") && +t.w.localStorage.getItem("rtl-bell-s") > 0, "opening the card clears it and remembers");
  assert.equal(t.q(".rtb-b").getAttribute("aria-label"), "Get Christmas Live notifications");
  t.w.close();
  // Dec 9 2026 (Matt: "a little icon that makes it look like they have an unread message like a red 1"): a first visit
  // asks the server for nothing and shows a red 1; a press on the bell clears it; a visitor who pressed it an hour ago has none
  t = await bell(anyone(LOCAL, 3e3, (w) => w.localStorage.removeItem("rtl-bell-s")), "/our-story", page, 1700);
  assert.equal(t.q(".rtb-b .rtb-n").textContent, "1");
  assert.ok(!t.w.__liveAsked && +t.w.localStorage.getItem("rtl-bell-f") > 0);
  assert.equal(t.q(".rtb-b").getAttribute("aria-label"), "Get Christmas Live notifications", "the 1 is a cue, not a count: it is not read out");
  t.click(".rtb-b"); assert.ok(!t.q(".rtb-n")); t.w.close();
  t = await bell(anyone(LOCAL, 3e3, (w) => { w.localStorage.setItem("rtl-bell-f", old); w.localStorage.setItem("rtl-bell-s", String(Date.now() - 3600e3)); }), "/our-story", page, 1700);
  assert.ok(!t.q(".rtb-n") && !t.w.__liveAsked); t.w.close();

  // Dec 18 2026 (Matt: "update the bell to not auto open on the site. on desktop just have it shake same on mobile").
  // Until then the card opened by itself about two seconds after the bell arrived (Dec 9). Now, at that moment, the bell
  // only rings and shows its label, at most once every twelve hours; the card opens only for a press on the bell.
  const fresh = (setup) => (w) => { push("default", "granted")(w); w.localStorage.removeItem("rtl-bell-t"); w.localStorage.removeItem("rtl-bell-s"); setup && setup(w); };
  const shook = (t) => t.events.includes("live_bell_shake:ask") || t.events.some((e) => /^live_bell_shake/.test(e));
  t = await bell(fresh(), "/our-story", page, 2800);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && !t.q(".rtb.open"), "no card opens by itself");
  assert.ok(t.q(".rtb").classList.contains("ring") && t.q(".rtb").classList.contains("tip") && shook(t), "it shakes and shows its label");
  assert.ok(+t.w.localStorage.getItem("rtl-bell-t") > 0 && !t.events.includes("live_push_invite_view:ask"));
  assert.equal(t.q(".rtb-n").textContent, "1", "still unread");
  assert.equal(t.w.__asked || 0, 0, "it never asks the browser by itself");
  t.click(".rtb-b"); await wait(80);
  assert.ok(t.q(".rtb.open") && t.q(".rtn").getAttribute("data-state") === "ask" && !t.q(".rtn").classList.contains("mini") && !t.q(".rtb-n"), "a press on the bell: the full card, read");
  t.w.close();
  // not again within twelve hours; again after
  t = await bell(fresh((w) => w.localStorage.setItem("rtl-bell-t", String(Date.now() - 11 * 3600e3))), "/our-story", page, 2800);
  assert.ok(!t.q(".rtn") && !shook(t)); t.w.close();
  t = await bell(fresh((w) => w.localStorage.setItem("rtl-bell-t", String(Date.now() - 13 * 3600e3))), "/our-story", page, 2800);
  assert.ok(!t.q(".rtn") && shook(t)); t.w.close();
  // for a subscriber, after "No thanks", and for a blocked browser: the same, it shakes and waits for a press
  t = await bell(fresh((w) => w.localStorage.setItem("rtl-bell-off", "1")), "/our-story", page, 2800);
  assert.ok(!t.q(".rtn") && shook(t)); t.click(".rtb-b"); await wait(30); assert.equal(t.q(".rtn").getAttribute("data-state"), "nav"); t.w.close();
  t = await bell((w) => { push("denied", "denied")(w); w.localStorage.removeItem("rtl-bell-t"); }, "/our-story", page, 2800);
  assert.ok(!t.q(".rtn") && shook(t)); t.w.close();
  // it waits while the visitor is typing
  t = await bell(fresh(), "/our-story", page.replace("<body>", '<body><input id="qa-in">'), 100);
  t.q("#qa-in").focus(); await wait(2700);
  assert.ok(!shook(t), "typing: not now");
  t.q("#qa-in").blur(); await wait(800);
  assert.ok(shook(t) && !t.q(".rtn"), "done typing: it shakes, still no card"); t.w.close();
  // on a hub, a fresh visitor: the shake, no follow-up on top of it
  t = await bell(anyone(LOCAL, 9e3, (w) => w.localStorage.removeItem("rtl-bell-t")), "/christmas-train-rides", page, 3700); await rang(t);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask", "the bell's own card on this page");
  assert.ok(!t.w.sessionStorage.getItem("rtl-bell-au"), "and no follow-up on top of it"); t.w.close();

  // twice on one page: one bell
  t = await bell(null); t.w.eval(BELL_JS); assert.equal(t.d.querySelectorAll(".rtb").length, 1); t.w.close();
  console.log("ok bell in a browser");
}
