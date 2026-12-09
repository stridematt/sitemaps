// The Christmas Live notification bell (src/bell/). Run: node test/bell.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { BELL_JS, BELL_JS_PATH, BELL_JS_PREFIX, BELL_LOADER, bellInject, bellAsset, bellLive, BELL_LIVE_PATH } from "../src/bell/index.js";
import { globeIndex } from "../src/livelink.js";
import { bellMin } from "../scripts/build_bell.mjs";
import { siteDiet, SITE_DIET } from "../src/index.js";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const page = `<html lang="en"><head><title>x</title></head><body><header id="header"></header><main>x</main></body></html>`;

// the generated file
{
  assert.equal(BELL_JS, bellMin(), "bell-assets.js matches bell.js (run node scripts/build_bell.mjs after editing it)");
  new Function(BELL_JS);
  assert.ok(BELL_JS.length < 29000, "the bell stays small: " + BELL_JS.length);
  // Dec 8 2026: a Santa hat on the bell; on phones it shakes inside a pulsing ring until it has been pressed
  assert.ok(/<svg viewBox="-2 -8 28 32"[^>]*>.*fill="#e63946".*<\/svg>/.test(BELL_JS), "the bell wears its hat");
  assert.ok(/@media \(max-width:759px\),\(hover:none\)\{[^@]*:not\(\.seen\) \.rtb-b:before\{animation:rtb-pulse [^}]*infinite\}[^@]*:not\(\.seen\) \.rtb-b svg\{animation:rtb-shake [^}]*infinite\}/.test(BELL_JS), "phones: pulse and shake");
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
  for (const k of ["rg-push", "rg-rem", "rtl-bell-off"]) {
    w = load({ [k]: "1" });
    await wait(2700);
    assert.ok(!w.document.querySelector("script[src*='/rtt/bell.']"), k + ": nothing loads");
    assert.equal(w.__rtlAsk, 1);
    w.close();
  }
  // Dec 8 2026: come to Christmas Live from the bell's card: the bell loads there for its trains follow-up, even for a subscriber
  {
    const mk = (path, go) => new JSDOM(bellInject(page, path), { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
      beforeParse(x) { x.localStorage.setItem("rg-push", "1"); if (go) x.sessionStorage.setItem("rtl-bell-go", "1"); } }).window;
    w = mk("/christmas-live-around-the-world", true); await wait(2700);
    assert.ok(w.document.querySelector("script[src*='/rtt/bell.']"), "the follow-up loads the bell"); w.close();
    w = mk("/christmas-live-around-the-world", false); await wait(2700);
    assert.ok(!w.document.querySelector("script[src*='/rtt/bell.']"), "not without the mark"); w.close();
    w = mk("/our-story", true); await wait(2700);
    assert.ok(!w.document.querySelector("script[src*='/rtt/bell.']"), "only on the Christmas Live page"); w.close();
  }
  console.log("ok bell loader");
}
// the bell in a browser
async function bell(setup, path = "/our-story", html = page, after = 60) {
  const events = [];
  const dom = new JSDOM(html, { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { w.gtag = (a, name, p) => events.push(name + (p && (p.state || p.method || p.source || p.answer) ? ":" + (p.state || p.method || p.source || p.answer) : "")); setup && setup(w); } });
  const w = dom.window; w.eval(BELL_JS); await wait(after);
  w.document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("a")) e.preventDefault(); });   // jsdom cannot follow links
  return { w, d: w.document, events, q: (s) => w.document.querySelector(s), click: (s) => w.document.querySelector(s).dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })) };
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
  assert.ok(t.q(".rtn .rtn-i svg") && !t.q(".rtn-i img") && !/cloudinary/.test(BELL_JS), "the card's circle is the bell in its hat, not a picture to download");
  // Dec 8 2026: the card says what Christmas Live is and links to it twice (the title and "Watch now")
  assert.match(t.q(".rtn b").textContent, /^Watch Christmas happen in real time on Christmas Live$/);
  assert.match(t.q(".rtn-d").textContent, /more than 700 cities around the world\. See what an event is like before you go\./);
  for (const a of [t.q(".rtn b a"), t.q("a.rtn-w")]) assert.match(a.getAttribute("href"), /^\/christmas-live-around-the-world\?utm_source=site&utm_medium=notify-invite&utm_campaign=christmas-live$/);
  assert.equal(t.q("a.rtn-w").textContent, "Watch now");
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

  // blocked in the browser: the card is still about browser notifications (how to allow them, and Turn on notifications);
  // the calendar reminder is one press away, and No thanks puts the bell away
  t = await bell(push("denied", "denied"));
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "blocked");
  assert.match(t.q(".rtn-t").textContent, /blocking notifications from this site\. To allow them, .*address bar.*Then press Turn on notifications\./);
  assert.ok(t.q(".rtn-y") && t.q(".rtn-k") && !t.q("a.rtn-c"), "Turn on notifications first; no calendar links yet");
  t.click(".rtn-y"); await wait(20);
  assert.equal(t.w.__asked || 0, 0, "a blocked browser is not asked");
  assert.match(t.q(".rtn-t").textContent, /still blocked/);
  t.click(".rtn-k");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "calendar");
  assert.equal(t.d.querySelectorAll("a.rtn-c").length, 2);
  assert.match(t.q('a.rtn-c[data-cal="google"]').href, /^https:\/\/calendar\.google\.com\/calendar\/render\?action=TEMPLATE&text=Christmas%20Live/);
  assert.match(decodeURIComponent(t.q('a.rtn-c[data-cal="ics"]').href), /RRULE:FREQ=DAILY;COUNT=\d+\r\nSUMMARY:Christmas Live: new videos today/);
  t.click(".rtn-n"); await wait(600);
  assert.equal(t.w.localStorage.getItem("rtl-bell-off"), "1");
  assert.ok(!t.q(".rtb"), "gone");
  t.w.close();

  // blocked, then allowed in the browser's own settings while the card is open: it carries on by itself
  t = await bell(push("denied", "denied"));
  t.click(".rtb-b");
  t.w.__perm("granted"); await wait(1800);
  assert.equal(t.w.localStorage.getItem("rg-push"), "1", "subscribed without another press");
  assert.match(t.q(".rtn-t").textContent, /Notifications are on/);
  t.w.close();
  // blocked, then reset to "ask" in the browser: the card goes back to the plain question
  t = await bell(push("denied", "denied"));
  t.click(".rtb-b");
  t.w.__perm("default"); await wait(1800);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  assert.equal(t.w.__asked || 0, 0);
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
  assert.equal(t.q(".rtn-b").textContent, "Watch Christmas Live now", "turned on: the card offers the page instead of a dead end");
  assert.ok(t.q(".rtn-v a"), "the videos stay");
  // kept for the visit: a second card on the next page does not ask again
  assert.ok(JSON.parse(t.w.sessionStorage.getItem("rtl-bell-live")).d.latest.length === 3);
  t.w.close();
  // the numbers cannot be had: the card carries on without the videos row
  t = await bell(withLive("default", "granted", false));
  t.click(".rtb-b"); await wait(30);
  assert.ok(!t.q(".rtn-v") && /more than 700 cities/.test(t.q(".rtn-d").textContent) && t.q(".rtn-y"));
  t.w.close();
  // an iPhone in Safari cannot turn notifications on from the card: "Watch now" is the gold button there
  t = await bell(null);
  t.click(".rtb-b");
  assert.ok(t.q(".rtn-b").firstChild.matches("a.rtn-w.rtn-g") && t.d.querySelectorAll("a.rtn-w").length === 1);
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
  await wait(1900);
  assert.equal(t.q(".rtn").getAttribute("data-state"), "trains");
  assert.equal(t.q(".rtn b").textContent, "Christmas trains sell out fast");
  assert.equal(t.q(".rtn-d").textContent, "There are 193 Christmas trains running this weekend. See if there is a Christmas train available near you.");
  assert.equal(t.q("a.rtn-tr").getAttribute("href"), "/christmas-train-rides?utm_source=site&utm_medium=bell&utm_campaign=christmas-trains");
  assert.equal(t.q(".rtb-tip").textContent, "Get Christmas Live notifications", "the label is the bell's own again");
  t.click("a.rtn-tr");
  assert.ok(t.events.includes("live_bell_trains_view") && t.events.includes("live_bell_trains_click"), String(t.events));
  t.click(".rtn-l"); await wait(1000);
  assert.ok(!t.q(".rtb"), "Not now: a subscriber's bell goes away again");
  assert.equal(t.w.localStorage.getItem("rtl-bell-off"), null, "and it is not a No thanks");
  t.w.close();
  // no number to be had: the same card without one; one train: singular
  t = await bell(trainsSetup({ ok: 0 }), "/christmas-live-around-the-world", page, 3700);
  assert.equal(t.q(".rtn-d").textContent, "Christmas trains are running this weekend. See if there is a Christmas train available near you.");
  t.w.close();
  t = await bell(trainsSetup({ ...LIVE3, t: 1 }), "/christmas-live-around-the-world", page, 3700);
  assert.match(t.q(".rtn-d").textContent, /^There is 1 Christmas train running this weekend\./);
  t.w.close();
  // a visitor who has not turned notifications on keeps the bell after the trains card, and the bell opens its own card again
  t = await bell(trainsSetup(LIVE_T, false), "/christmas-live-around-the-world", page, 3700);
  t.click(".rtn-x"); await wait(600);
  assert.ok(t.q(".rtb"));
  t.click(".rtb-b");
  assert.equal(t.q(".rtn").getAttribute("data-state"), "ask");
  t.w.close();
  // not from the bell, or on another page: no follow-up
  t = await bell((w) => { push("granted", "granted")(w); w.localStorage.setItem("rg-push", "1"); }, "/christmas-live-around-the-world", page, 200);
  assert.ok(!t.q(".rtb")); t.w.close();
  t = await bell((w) => { push("default", "default")(w); w.sessionStorage.setItem("rtl-bell-go", "1"); w.performance.now = () => 9e3; }, "/our-story", page, 3700);
  assert.ok(t.q(".rtb") && !t.q(".rtn") && t.w.sessionStorage.getItem("rtl-bell-go") === "1", "the mark waits for the Christmas Live page"); t.w.close();

  // not shown: already on, a reminder saved, No thanks, the kids view, checkout
  for (const k of ["rg-push", "rg-rem", "rtl-bell-off"]) { t = await bell((w) => w.localStorage.setItem(k, "1")); assert.ok(!t.q(".rtb"), k); t.w.close(); }
  t = await bell(null, "/museums/x", page.replace('<html lang="en">', '<html lang="en" class="rtt-kids-mode">')); assert.ok(!t.q(".rtb"), "kids view"); t.w.close();
  t = await bell(null, "/checkout"); assert.ok(!t.q(".rtb"), "checkout"); t.w.close();
  // twice on one page: one bell
  t = await bell(null); t.w.eval(BELL_JS); assert.equal(t.d.querySelectorAll(".rtb").length, 1); t.w.close();
  console.log("ok bell in a browser");
}
