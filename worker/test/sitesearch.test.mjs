import "./xmas-on.mjs";   // Dec 30 2026: Christmas is off in search (SS_XMAS_ON); this file checks the Christmas search, kept working for 2027
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { buildGuides, matchGuides, ssInject, SS_JS, SS_LOADER, siteSearchJson, searchLog, searchRequest, addLive, offersFor, trending, ssBlocked, SS_TRAINS_FIRST } from "../src/sitesearch.js";
const require = createRequire(import.meta.url);

// ---- guides index and matching ----
const live = {
  cities: {
    "/christmas-events/london-uk": [69, 7, "London", "United Kingdom", "", 1, [], 51.5, -0.13],
    "/christmas-events/london-on": [28, 6, "London", "Canada", "", 1, [], 42.98, -81.25],
    "/christmas-events/london-ky": [3, 1, "London", "United States", "", 1, [], 37.13, -84.08],
    "/christmas-events/manchester-uk": [38, 2, "Manchester", "United Kingdom", "", 1, [], 53.48, -2.24],
    "/christmas-events/austin-tx": [120, 40, "Austin", "United States", "", 1, [], 30.27, -97.74],
    "/christmas-events/portland-or": [80, 30, "Portland", "United States", "", 1, [], 45.52, -122.68],
    "/christmas-events/portland-me": [20, 9, "Portland", "United States", "", 1, [], 43.66, -70.26],
    "/christmas-events/new-york-city-ny": [300, 90, "New York City", "United States", "", 1, [], 40.71, -74.0],
    "/christmas-events/navidad-con-ninos-lima-pe": [9, 1, "Lima", "Peru", "", 1, [], -12.05, -77.04]
  },
  guides: {
    "/christmas-events/texas": { kind: "state", name: "Texas", e: 900, f: 300 },
    "/christmas-events/weihnachten-mit-kindern-deutschland": { kind: "country", name: "Germany", e: 1600, f: 300 },
    "/christmas-events/christmas-in-germany-with-kids": { kind: "country", name: "Germany", e: 400, f: 90 }
  }
};
const moves = { to: new Map([["/christmas-events/london-uk", "/united-kingdom-events/london/best-christmas-activities"], ["/christmas-events/london-on", "/ontario-events/london/best-christmas-activities"]]) };
const G = buildGuides(live, moves);
assert.ok(!G.some((g) => /navidad|weihnachten/.test(g.u)), "other-language guides are left out");
const top = (q) => matchGuides(G, q.split(" "))[0];
assert.equal(top("london").e.u, "/united-kingdom-events/london/best-christmas-activities", "biggest London first, at its moved address");
assert.equal(top("london").e.label, "London, UK");
assert.equal(top("london ontario").e.u, "/ontario-events/london/best-christmas-activities", "province name picks London, Ontario");
assert.equal(top("london on").e.u, "/ontario-events/london/best-christmas-activities");
assert.equal(top("london ky").e.u, "/christmas-events/london-ky");
assert.equal(top("portland maine").e.u, "/christmas-events/portland-me");
assert.equal(top("portland or").e.u, "/christmas-events/portland-or");
assert.equal(top("santa austin").e.u, "/christmas-events/austin-tx");
assert.deepEqual([...top("santa austin").used], [1], "the place words are used, the rest is left for the kind");
assert.equal(top("manch").e.u, "/christmas-events/manchester-uk", "typeahead on a name start");
assert.equal(top("new york city").e.label, "New York City, NY");
assert.equal(top("texas").e.u, "/christmas-events/texas");
assert.equal(top("germany").e.u, "/christmas-events/christmas-in-germany-with-kids", "the English country guide");
assert.equal(matchGuides(G, ["zzz"]).length, 0);
assert.equal(top("manchster").e.label, "Manchester, UK", "one typo");
assert.equal(top("londn").e.label, "London, UK", "a missing letter");
assert.equal(top("nyc").e.label, "New York City, NY", "nicknames");
assert.equal(top("new york").e.label, "New York City, NY", "whole words beat a shorter name inside them");
assert.equal(top("saint louis") ? 1 : 0, 0);   // no St. Louis in the stub
assert.equal(matchGuides(G, ["santa"]).length, 0, "a kind of event alone is not a place");
assert.equal(top("texas").e.u, "/christmas-events/texas", "a state name opens the state guide");
assert.ok(top("zoo lights austin").exact, "other words do not stop the place from being the place");

// ---- page injection ----
const page = (lang) => `<!doctype html><html lang="${lang}"><head></head><body><header><div class="header-display-desktop"></div></header></body></html>`;
assert.ok(ssInject(page("en-US"), "/christmas-events/austin-tx").includes('id="rtt-ss0"'));
assert.ok(!ssInject(page("de-DE"), "/weihnachten-mit-kindern/frankfurt").includes('id="rtt-ss0"'), "English pages only");
assert.ok(!ssInject(page("en-US"), "/christmas-events/weihnachten-mit-kindern-deutschland").includes('id="rtt-ss0"'), "German guide, even before its lang tag is set");
assert.ok(!ssInject(page("en-US"), "/weihnachten-mit-kindern/frankfurt").includes('id="rtt-ss0"'));
// Dec 9 2026 (Matt): the events hub gets the header search too, so its header matches the trains hub's
assert.ok(ssInject(page("en-US"), "/christmas-events-for-kids").includes('id="rtt-ss0"') && /<html[^>]*class="[^"]*rtt-ss-on/.test(ssInject(page("en-US"), "/christmas-events-for-kids")), "on the events hub too");
assert.ok(!ssInject(page("en-US"), "/checkout").includes('id="rtt-ss0"'));
const once = ssInject(ssInject(page("en-US"), "/x"), "/x");
assert.equal((once.match(/id="rtt-ss0"/g) || []).length, 1, "added once");
assert.ok(SS_LOADER.length < 10000, "loader stays small");   // Dec 14 2026: 10000 with the shimmer, the typing line and the idle prefetch (about 3.6 KB gzipped)

// ---- the server answer with stubbed data ----
{
  globalThis.caches = { default: { match: async () => null, put: async () => {} } };
  const ctx = { waitUntil() {} };
  const deps = { getLive: async () => live, loadMoves: async () => moves, getServices: async () => null };
  const env = {};   // no databases: guides still answer
  const j = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=santa%20london%20ontario"), env, ctx, deps);
  assert.equal(j.ok, 1);
  assert.equal(j.place.u, "/ontario-events/london/best-christmas-activities");
  assert.equal(j.kind, "santa");
  assert.equal(j.g[0].u, "/ontario-events/london/best-christmas-activities");
  // a guide with no coordinates in live.json gets them from its page's place in the database
  live.cities["/christmas-events/glasgow-uk"] = [33, 9, "Glasgow", "United Kingdom", "", 1, []];
  const db = { prepare: (sql) => ({ bind: (...b) => ({ first: async () => (b.includes("/christmas-events/glasgow-uk") ? { lat: 55.86, lng: -4.25 } : null), all: async () => ({ results: [] }) }) }) };
  const gl = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=glasgow"), { EVENTS_DB: db }, ctx, { ...deps, getLive: async () => ({ ...live, generated: "x2" }) });
  assert.equal(gl.place && gl.place.nm, "Glasgow, UK", "a place without stored coordinates is still the place");
  const z = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=77002"), env, ctx, deps);
  assert.equal(z.place && z.place.zip, "77002", "a ZIP code is a place");
  const e = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q="), env, ctx, deps);
  assert.deepEqual(e.g, []);
}

// ---- experiences to book: one per seller, and a price from the seller's own price list ----
{
  const res = [
    { id: "fareharbor:pat:1", name: "Santa Pat Visit for 1-5", place: "Austin", price: "", co: "pat", cur: "USD", bs: "person", lo: 25, lat: 30.27, lng: -97.74, nx: "2026-12-07", img: "AbCdEfGhIjKl" },
    { id: "fareharbor:pat:2", name: "Santa Pat Visit for 6-10", place: "Austin", price: "", co: "pat", cur: "USD", bs: "person", lo: 25, lat: 30.27, lng: -97.74, nx: "2026-12-07" },
    { id: "fareharbor:boat:9", name: "Lights Cruise", place: "Austin", price: "", co: "boat", cur: "GBP", bs: "group", lo: 120, lat: 30.3, lng: -97.7, nx: "2026-12-08" },
    { id: "fareharbor:eu:3", name: "Weihnachtsmarkt Walk", place: "Austin", price: "$30 adults", co: "eu", cur: "EUR", bs: "person", lo: 18.5, lat: 30.2, lng: -97.8, nx: "2026-12-09" }];
  let sqlSeen = "";
  let vRes = [];
  const db = { prepare: (sql) => ({ bind: () => ({ all: async () => { if (/provider = 'viator'/.test(sql)) return { results: vRes }; sqlSeen = sql; return { results: res }; } }) }) };
  const x = await offersFor({ OFFERS_DB: db }, ["santa"], { lat: 30.27, lng: -97.74 }, "", "2026-12-06");
  assert.equal(x.length, 3, "three sellers");
  assert.deepEqual(x.map((o) => o.nm), ["Santa Pat Visit for 1-5", "Lights Cruise", "Weihnachtsmarkt Walk"], "one listing per seller, nearest first");
  assert.equal(x[0].price, "From $25");
  assert.equal(x[1].price, "From \u00a3120 per group");
  assert.equal(x[2].price, "$30 adults", "a written price wins");
  assert.match(x[0].img, /^https:\/\/cdn\.filestackcontent\.com\/resize=width:160,height:160,fit:crop\/AbCdEfGhIjKl$/);
  assert.ok(!("co" in x[0]), "the seller key stays on the server");
  assert.match(sqlSeen, /LIMIT 40/);
  assert.match(sqlSeen, /NOT LIKE '% nonxmas %'/, "the Christmas group skips offers that aren't Christmas");
  const tr = await offersFor({ OFFERS_DB: db }, [], { lat: 30.27, lng: -97.74 }, "", "2026-12-06", { trains: 1, skip: ["pat"] });
  assert.match(sqlSeen, /LIKE '% train %'/, "the trains group reads train offers, Christmas or not");
  assert.ok(!tr.some((o) => /Santa Pat/.test(o.nm)), "never a seller already shown above");
  // Dec 7 2026: the third card goes to a Viator tour when one matches; FareHarbor keeps the first two
  vRes = [{ id: "viator:9p1:9P1", pv: "viator", name: "Santa Trolley Tour", place: "Austin", price: "", co: "9p1", cur: "USD", bs: "person", lo: 40, lat: 30.27, lng: -97.74, nx: "2026-12-07", img: "https://media.tacdn.com/a.jpg" }];
  const xv = await offersFor({ OFFERS_DB: db }, ["santa"], { lat: 30.27, lng: -97.74 }, "", "2026-12-06");
  assert.deepEqual(xv.map((o) => o.nm), ["Santa Pat Visit for 1-5", "Lights Cruise", "Santa Trolley Tour"]);
  assert.equal(xv[2].img, "https://media.tacdn.com/a.jpg");
  vRes = [];
}

// ---- Christmas Live badges ----
{
  const cities = [{ hub: "boston-ma", city: "Boston", n: 24, lat: 42.36, lng: -71.06 }, { hub: "weihnachten-mit-kindern-aalen", city: "Aalen", n: 3, lat: 48.84, lng: 10.09 }, { hub: "san-antonio-tx", city: "San Antonio", n: 5, lat: 29.42, lng: -98.49 }];
  const G = { list: cities, by: new Map(cities.map((c) => [c.hub, c])) };
  const asked = [];
  const out = { g: [{ u: "/christmas-events/boston-ma", nm: "Boston, MA" }, { u: "/weihnachten-mit-kindern/aalen", nm: "Aalen" }, { u: "/christmas-events/fresno-ca", nm: "Fresno, CA" }],
    ev: [{ u: "/christmas-events/paca-the-halls-at-alamo-ranch-alpacas-san-antonio-tx" }, { u: "/christmas-events/riverwalk-lights-san-antonio-tx" }, { u: "/christmas-events/tree-lighting-fresno-ca" }] };
  await addLive(out, null, { getGlobe: async () => G, livePages: async (h) => { asked.push(h); return new Set(["paca-the-halls-at-alamo-ranch-alpacas-san-antonio-tx"]); } });
  assert.equal(out.g[0].lv, "boston-ma"); assert.equal(out.g[0].lvn, 24);
  assert.equal(out.g[1].lv, "weihnachten-mit-kindern-aalen", "guides on other paths match too");
  assert.ok(!out.g[2].lv, "no badge without videos");
  assert.equal(out.ev[0].lv, "san-antonio-tx", "an event with its own video");
  assert.ok(!out.ev[1].lv, "not every event in a city with videos");
  assert.ok(!out.ev[2].lv);
  assert.deepEqual(asked, ["san-antonio-tx"], "only cities with videos are asked");
  const none = { g: [{ u: "/christmas-events/boston-ma" }], ev: [] };
  await addLive(none, null, {}); assert.ok(!none.g[0].lv, "nothing without the globe");
  const slow = { g: [{ u: "/christmas-events/boston-ma" }], ev: [] };
  await addLive(slow, null, { getGlobe: () => new Promise(() => {}) }); assert.ok(!slow.g[0].lv, "a slow globe never holds search up");
}

// ---- the search log and find-it-for-me requests ----
{
  const ran = [];
  const db = { prepare: (sql) => ({ bind: (...b) => ({ sql, b, first: async () => ({ n: /COUNT/.test(sql) ? 0 : 0 }), run: async () => { ran.push({ sql, b }); return {}; } }) }), batch: async (st) => { st.forEach((x) => ran.push({ sql: x.sql, b: x.b })); return []; } };
  const env = { OFFERS_DB: db }, ctx = { waitUntil: (p) => p };
  const post = (path, body, origin = "https://www.rallytakesthetrain.com") => new Request("https://www.rallytakesthetrain.com" + path, { method: "POST", headers: { origin }, body: JSON.stringify(body) });
  let r = await searchLog(post("/rtt/search-log", { q: "Santa  London", ev: "view", results: 7 }), env, ctx);
  assert.equal(r.status, 204);
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(ran.some((x) => /INSERT INTO search_log/.test(x.sql) && x.b[1] === "santa london"), "a finished search is kept, tidied");
  ran.length = 0;
  await searchLog(post("/rtt/search-log", { q: "me@example.com", ev: "view" }), env, ctx);
  await searchLog(post("/rtt/search-log", { q: "santa", ev: "view" }, "https://evil.example"), env, ctx);
  await searchLog(post("/rtt/search-log", { q: "santa", ev: "drop table" }), env, ctx);
  await new Promise((z) => setTimeout(z, 5));
  assert.equal(ran.length, 0, "no emails, no other sites, no unknown events");
  await searchLog(post("/rtt/search-log", { q: "polar express", ev: "pick", url: "/christmas-train-rides/x", type: "train" }), env, ctx);
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(ran.some((x) => /search_picks/.test(x.sql)), "the opened result is kept");
  assert.ok(ran.some((x) => /INSERT INTO search_live/.test(x.sql) && x.b[0] === "pick" && x.b[1] === "polar express" && x.b[6] === "/christmas-train-rides/x"), "and the live feed gets the event with what was opened (Dec 14 2026)");
  // requests
  const hooks = [];
  const okReq = { email: "parent@example.com", wants: "Santa train near Fort Worth on Dec 19", q: "santa train fort worth", page: "/christmas-events/austin-tx", nl: 0, hp: "", t: 9000 };
  globalThis.fetch = async (u, o) => { hooks.push({ u: String(u), body: String(o && o.body) }); return new Response("ok"); };
  ran.length = 0;
  r = await searchRequest(post("/rtt/search-request", okReq), env, ctx, "https://hooks.example/x");
  assert.equal((await r.json()).ok, 1);
  assert.ok(ran.some((x) => /INSERT INTO search_requests/.test(x.sql) && x.b[0] === "parent@example.com"), "the request is kept");
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(hooks.length === 1 && /lead_source=search_request/.test(hooks[0].body) && /newsletter=no/.test(hooks[0].body), "and sent to the lead hook, reply only");
  assert.ok(/tags=search-request/.test(hooks[0].body), "search requests keep their own tag");
  hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { ...okReq, page: "/experiences", wants: "Experiences hub: tell me when next season opens", nl: 1, src: "experiences" }), env, ctx, "https://hooks.example/x");
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(hooks.length === 1 && /lead_source=experiences/.test(hooks[0].body) && /tags=experiences/.test(hooks[0].body) && /list=experiences/.test(hooks[0].body) && /newsletter=yes/.test(hooks[0].body), "the experiences box arrives tagged experiences");
  hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { ...okReq, src: "made-up" }), env, ctx, "https://hooks.example/x");
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(/lead_source=search_request/.test(hooks[0].body), "an unknown source falls back to search request");
  // Dec 16 2026: the search wall's email unlock, no "wants", tagged search-unlock, newsletter yes
  hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { email: "parent@example.com", src: "search_unlock", q: "houston", place: "Houston, TX", page: "/christmas-events-for-kids", nl: 1, hp: "", t: 1200 }), env, ctx, "https://hooks.example/x");
  assert.equal((await r.json()).ok, 1, "the unlock needs no wants");
  await new Promise((z) => setTimeout(z, 5));
  assert.ok(hooks.length === 1 && /lead_source=search-unlock/.test(hooks[0].body) && /tags=search-unlock/.test(hooks[0].body) && /list=search-unlock/.test(hooks[0].body) && /source=search\+unlock/.test(hooks[0].body), "the unlock arrives tagged search-unlock");
  assert.ok(/newsletter=yes/.test(hooks[0].body) && /consent=search_unlock_form/.test(hooks[0].body) && /search_query=houston/.test(hooks[0].body) && /search_wants=Unlocked\+3\+more\+searches/.test(hooks[0].body), "with consent, the search and what it unlocked");
  hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { ...okReq, wants: "", src: "search_unlock", t: 300 }), env, ctx, "https://hooks.example/x");
  await new Promise((z) => setTimeout(z, 5));
  assert.equal(hooks.length, 0, "an unlock sent faster than a person can type is thanked and dropped");
  hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { ...okReq, wants: "" }), env, ctx, "https://hooks.example/x");
  assert.equal(r.status, 400, "a plain request still needs wants");
  r = await searchRequest(post("/rtt/search-request", { ...okReq, email: "nope" }), env, ctx, "");
  assert.equal(r.status, 400);
  ran.length = 0; hooks.length = 0;
  r = await searchRequest(post("/rtt/search-request", { ...okReq, hp: "bot" }), env, ctx, "https://hooks.example/x");
  assert.equal((await r.json()).ok, 1); assert.equal(ran.length + hooks.length, 0, "a bot is thanked and ignored");
  r = await searchRequest(post("/rtt/search-request", { ...okReq, t: 200 }), env, ctx, "https://hooks.example/x");
  assert.equal(ran.length + hooks.length, 0, "too fast to be a person");
  r = await searchRequest(post("/rtt/search-request", okReq, "https://evil.example"), env, ctx, "");
  assert.equal(r.status, 403);
}

// ---- the sheet in a simulated browser ----
const { JSDOM } = require("jsdom");
const html = `<!doctype html><html lang="en-US"><head></head><body><div id="siteWrapper"><header id="header"><div class="header-display-desktop"><div class="header-actions header-actions--right"><a href="/login">Login</a></div></div>
<div class="header-display-mobile"><div class="header-burger"><button>Menu</button></div></div></header><main><a id="before" href="/a">A link</a></main></div>${SS_LOADER}</body></html>`;
const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events/austin-tx", pretendToBeVisual: true });
const { window } = dom, d = window.document;
const sample = { ok: 1, q: "santa austin", place: { nm: "Austin, TX", u: "/christmas-events/austin-tx", n: 120, f: 40 }, kind: "santa", g: [{ u: "/christmas-events/austin-tx", nm: "Austin, TX", n: 120, f: 40, k: "city" }],
  ev: [{ u: "/christmas-events/santa-at-zilker", nm: "Santa at Zilker", city: "Austin", st: "TX", mi: 2, d: "2026-12-12", e: "2026-12-12", free: 1, one: 1 }],
  tr: [{ u: "/christmas-train-rides/x", nm: "Austin Steam Train Santa", town: "Cedar Park", st: "TX", mi: 18, d: "2026-12-13", low: 35 }], ch: [], ex: [{ u: "/__rtt/book/fh%3Aa%3A1", nm: "Lights cruise", place: "Lady Bird Lake", price: "$25", d: "2026-12-12" }] };
const calls = [];
window.matchMedia = (q) => ({ matches: /pointer:\s*fine|min-width/.test(q) });   // a desktop with a mouse
window.fetch = (u) => { calls.push(String(u)); return Promise.resolve({ ok: true, json: () => Promise.resolve(sample) }); };
window.gtag = (...a) => calls.push("gtag:" + a[1]);
// the script tag for the sheet: run SS_JS directly when the loader asks for it
const origAppend = d.head.appendChild.bind(d.head);
d.head.appendChild = (el) => { if (el.tagName === "SCRIPT" && el.src && el.src.includes("/rtt/ss.")) { window.eval(SS_JS); setTimeout(() => el.onload && el.onload(), 0); return el; } return origAppend(el); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(20);
window.dispatchEvent(new window.Event("load")); await wait(30);
assert.equal(window.RTTSS, undefined, "nothing more loads until a reader reaches for search");
const btns = d.querySelectorAll(".rtt-ss-btn");
assert.equal(btns.length, 2, "one button in the desktop header, one beside the phone menu");
assert.equal(btns[0].getAttribute("aria-haspopup"), "dialog");
assert.ok(btns[1].getAttribute("aria-label").length > 10, "the icon-only button has a name");
btns[0].click();
await wait(30);
const dlg = d.querySelector('[role="dialog"]');
assert.ok(dlg && dlg.getAttribute("aria-modal") === "true" && d.getElementById(dlg.getAttribute("aria-labelledby")), "a labelled modal dialog");
const input = d.getElementById("rtt-ss-q");
assert.equal(d.activeElement, input, "focus goes to the search box");
assert.equal(input.getAttribute("role"), "combobox");
assert.equal(input.getAttribute("aria-controls"), "rtt-ss-l");
assert.ok(d.querySelector('label[for="rtt-ss-q"]'), "the box has a label");
assert.ok(d.getElementById("siteWrapper").hasAttribute("inert"), "the page behind is inert");
assert.ok(d.querySelectorAll('#rtt-ss-l [role="option"]').length >= 6, "popular searches before typing");
assert.ok(calls.includes("gtag:site_search_open"));
// type
input.value = "santa austin"; input.dispatchEvent(new window.Event("input"));
await wait(220);
const opts = [...d.querySelectorAll('#rtt-ss-l [role="option"]')];
assert.ok(calls.some((c) => c.startsWith("/rtt/search.json?q=santa%20austin")), "asks the search endpoint");
assert.ok(opts.length >= 5, "guide, event, train, booking and see-all");
assert.ok(opts.every((o) => o.id && o.getAttribute("aria-selected")), "options have ids and a selected state");
// Dec 14 2026 (Matt): city guides, then events in those cities, come first to drive guide page views; experiences follow
// Dec 14 2026 (Matt): until Christmas a gift guide banner sits above the first result, with the days left
const xmasLeft = (() => { const n = new Date(); return Math.ceil((new Date(n.getFullYear(), 11, 25) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); })();
const gp0 = opts.findIndex((o) => !/^(gift_promo|hotel|decor|flight|car)$/.test(o.getAttribute("data-t")));
assert.equal(opts[0].getAttribute("data-t") === "gift_promo" ? 1 : 0, xmasLeft > 0 ? 1 : 0, "the gift banner leads before Christmas, and only then");
// Dec 14 2026 (Matt: "add a 4th thing under gifts ... still need to decorate?"): the decorations banner follows it
if (xmasLeft > 0) { const dc = opts.find((o) => o.getAttribute("data-t") === "decor"); assert.ok(dc && dc.getAttribute("href") === "/gift-guides/best-christmas-decorations" && /Still need to decorate\?/.test(dc.textContent) && dc.classList.contains("s-gpo"), "the decorations banner, in the gift banner's style"); assert.ok(opts.indexOf(dc) > 0 && opts.indexOf(dc) < gp0, "under the gift banner, above the results"); }
if (xmasLeft > 0) { assert.equal(opts[0].getAttribute("href"), "/best-christmas-gifts-for-kids"); assert.match(opts[0].textContent, /Still need a gift/); assert.match(opts[0].textContent, new RegExp(xmasLeft + " days? left")); }
assert.equal(opts[gp0].getAttribute("data-t"), "guide", "the city guide is the first result");
assert.equal(opts[gp0 + 1].getAttribute("data-t"), "event", "then events in that city");
const bk = opts.find((o) => o.getAttribute("data-t") === "book");
assert.ok(opts.indexOf(bk) > opts.findIndex((o) => o.getAttribute("data-t") === "event"), "experiences to book come after the guides and events");
assert.match(d.querySelector(".s-gx .s-h").textContent, /The Best Christmas Experiences to Book Now/);
assert.ok(bk.classList.contains("s-xp") && /Book/.test(bk.textContent) && /\$25/.test(bk.textContent), "a card with price and a Book button");
assert.equal(bk.getAttribute("rel"), "sponsored nofollow noopener"); assert.equal(bk.getAttribute("target"), "_blank", "booking rows open a new tab (Dec 9 2026)");
assert.ok(bk.querySelector(".s-tg--ad"), "still marked as a partner");
const firstOther = opts.find((o) => !/^(book|hub|gift_promo|hotel|decor|flight|car)$/.test(o.getAttribute("data-t")));
const hubRow = opts.find((o) => o.getAttribute("data-t") === "hub");
assert.ok(hubRow && /^\/experiences(#santa)?$/.test(hubRow.getAttribute("href")), "the experiences group ends with a link to the /experiences hub, at the Santa section for a Santa search (Dec 10 2026)");
assert.equal(input.getAttribute("aria-activedescendant"), firstOther.id, "Enter goes to the city guide at the top");
assert.ok(d.querySelector('#rtt-ss-l [role="group"][aria-labelledby]'), "grouped with labels");
assert.equal(firstOther.getAttribute("data-t"), "guide", "the first row Enter opens is the city guide");
assert.ok(d.querySelector('[data-t="book"][rel~="sponsored"]'), "partner links are marked sponsored");
assert.ok(d.querySelector('[data-t="event"] .s-tg--free'), "free events are flagged");
assert.ok(/Santa near Austin, TX/.test(d.getElementById("rtt-ss-l").textContent), "the kind and place shape the headings");
const k0 = opts.indexOf(firstOther);
input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
assert.equal(input.getAttribute("aria-activedescendant"), opts[k0 + 1].id, "arrow down moves");
for (let k = 0; k < k0 + 1; k++) input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
assert.equal(input.getAttribute("aria-activedescendant"), opts[0].id, "arrow up reaches the top row");
input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
assert.equal(input.getAttribute("aria-activedescendant"), opts[opts.length - 1].id, "and wraps");
await wait(120);
assert.ok(/results? near Austin/.test(d.getElementById("rtt-ss-live").textContent), "the count is announced");
// Dec 7 2026: once the results have settled (1.4 s), the search counts in GA as a search (a key event), even if
// nothing is opened; once per query
{ const n0 = calls.filter((c) => c === "gtag:search").length; await wait(1500);
  assert.equal(calls.filter((c) => c === "gtag:search").length, n0 + 1, "one GA search event per settled query"); }
// date tiles instead of a generic icon, and the event filters
assert.ok(d.querySelector('[data-t="event"] .s-dt'), "events lead with their date");
// filters show once there are 4 or more events
sample.ev = [0, 1, 2, 3, 4].map((k) => ({ u: "/e" + k, nm: "Santa visit " + k, city: "Austin", st: "TX", mi: 3, d: "2026-12-1" + (2 + k), e: "", free: k === 2 ? 1 : 0, one: 1, w: k < 2 ? 1 : 0 }));
input.value = "santa austin tx"; input.dispatchEvent(new window.Event("input")); await wait(220);
const fbar = d.querySelector(".s-fl");
assert.ok(!fbar.hidden && fbar.getAttribute("role") === "group", "filter buttons appear");
d.querySelector('[data-ss-f="free"]').click(); await wait(10);
assert.equal(d.querySelectorAll('#rtt-ss-l [data-t="event"]').length, 1, "Free keeps only free events");
assert.equal(d.querySelector('[data-ss-f="free"]').getAttribute("aria-pressed"), "true");
d.querySelector('[data-ss-f="wk"]').click(); await wait(10);
assert.equal(d.querySelectorAll('#rtt-ss-l [data-t="event"]').length, 2, "This weekend uses the weekend flag");
d.querySelector('[data-ss-f="all"]').click(); await wait(10);
// Escape clears, then closes and gives focus back
input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
assert.equal(input.value, "");
input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
assert.ok(d.querySelector(".s-r").hidden, "closed");
assert.ok(!d.getElementById("siteWrapper").hasAttribute("inert"), "page usable again");
assert.equal(d.activeElement, btns[0], "focus returns to the button");
// the finished search is logged with a beacon once the reader stops
const beacons = [];
window.navigator.sendBeacon = (u, b) => { beacons.push(String(u)); return true; };
input.value = "nutcracker austin"; input.dispatchEvent(new window.Event("input")); await wait(1800);
assert.ok(beacons.includes("/rtt/search-log"), "a view is logged after a pause");
// no results: the find-it-for-me form opens by itself, labelled, and sends
const saved0 = { ...sample };
Object.assign(sample, { g: [], ev: [], tr: [], ch: [], ex: [], place: null, kind: "" });
input.value = "reindeer petting zoo wichita"; input.dispatchEvent(new window.Event("input")); await wait(300);
const form = d.querySelector("#rtt-ss-ask form");
assert.ok(form, "with nothing to show, the request form appears");
assert.equal(d.getElementById("rtt-ss-aw").value, "reindeer petting zoo wichita", "prefilled with what they typed");
assert.ok(d.querySelector('label[for="rtt-ss-ae"]') && d.getElementById("rtt-ss-ae").type === "email");
form.dispatchEvent(new window.Event("submit", { cancelable: true, bubbles: true })); await wait(10);
assert.equal(d.getElementById("rtt-ss-ae").getAttribute("aria-invalid"), "true", "an empty email is flagged");
assert.equal(d.activeElement, d.getElementById("rtt-ss-ae"), "and focused");
d.getElementById("rtt-ss-ae").value = "parent@example.com";
const posts = []; const f0 = window.fetch;
window.fetch = (u, o) => { if (String(u) === "/rtt/search-request") { posts.push(JSON.parse(o.body)); return Promise.resolve({ ok: true, json: () => Promise.resolve({ ok: 1 }) }); } return f0(u, o); };
form.dispatchEvent(new window.Event("submit", { cancelable: true, bubbles: true })); await wait(30);
assert.equal(posts.length, 1); assert.equal(posts[0].email, "parent@example.com"); assert.equal(posts[0].nl, 0, "no newsletter unless ticked");
assert.ok(d.querySelector('#rtt-ss-ask .s-ok[role="status"]') && d.activeElement === d.querySelector(".s-ok"), "thanks, announced and focused");
assert.ok(calls.includes("gtag:generate_lead"));
window.fetch = f0; Object.assign(sample, saved0);
// with results, it is one tap away
input.value = "santa austin tx"; input.dispatchEvent(new window.Event("input")); await wait(250);
assert.ok(d.querySelector("#rtt-ss-ask [data-ss-ask]") && !d.querySelector("#rtt-ss-ask form"), "a quiet ask button under results");
input.value = ""; input.dispatchEvent(new window.Event("input"));
// the "/" shortcut opens it
d.body.dispatchEvent(new window.KeyboardEvent("keydown", { key: "/", bubbles: true }));
await wait(10);
assert.ok(!d.querySelector(".s-r").hidden, "the / shortcut opens search");
assert.ok(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(d.querySelector(".s-r").innerHTML), "no emoji anywhere");
assert.ok(d.querySelectorAll('.s-qk [role="option"] svg').length >= 7, "line icons on the shortcuts");
const hero = d.querySelector('#rtt-ss-l [role="option"]');
assert.ok(hero.classList.contains("s-hero"), "the featured card leads the sheet");
// Dec 29 2026: the sheet opens on trains (SS_TRAINS_FIRST); the Christmas opening is checked when it comes back
if (SS_TRAINS_FIRST) { assert.equal(hero.getAttribute("href"), "/train-museums?show=rides#find"); assert.match(hero.textContent, /Find a train to ride/); }
else { assert.equal(hero.getAttribute("data-ss-lbl"), "Christmas trains and experiences");
  assert.equal(hero.getAttribute("data-ss-q"), "train"); assert.ok(hero.hasAttribute("data-ss-near"), "it searches near the reader");
  assert.match(hero.textContent, /Book near you/); }
assert.ok(!/polar express/i.test(d.querySelector(".s-r").innerHTML), "no Polar Express in the suggestions");
assert.ok(!d.querySelector('.s-qk [data-ss-lbl="Christmas trains"]'), "no second trains shortcut");
// gifts: a shortcut straight to the gifts page, and a top result for gift words
const gq = d.querySelector('.s-qk [data-t="gifts"]');
if (!SS_TRAINS_FIRST) { assert.ok(gq, "a Christmas gifts for kids shortcut");
  assert.equal(gq.getAttribute("href"), "/best-christmas-gifts-for-kids");
  assert.ok(!gq.hasAttribute("data-ss-q"), "it opens the gifts page, not a search"); }
assert.ok(SS_JS.includes("'Santa','hat'"), "Santa has its own icon, so the gift box means gifts");
input.value = "gift ideas for toddlers"; input.dispatchEvent(new window.Event("input")); await wait(300);
const firstOpt = d.querySelector('#rtt-ss-l [role="option"]');
assert.equal(firstOpt.getAttribute("data-t"), "gifts", "the gifts page leads when someone types gift words");
assert.equal(firstOpt.getAttribute("href"), "/best-christmas-gifts-for-kids");
assert.ok(!d.querySelector('#rtt-ss-l [data-t="gift_promo"]'), "no second gift banner on a gift search");
{ const n0 = calls.length; firstOpt.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true })); await wait(20);
  assert.ok(calls.slice(n0).includes("gtag:search_gift_click"), "a gift click sends search_gift_click, the GA4 key event (Dec 14 2026)"); }
input.value = "stocking stuffers"; input.dispatchEvent(new window.Event("input")); await wait(300);
assert.ok(d.querySelector('#rtt-ss-l [data-t="gifts"]'), "stocking stuffers too");
input.value = "santa austin tx"; input.dispatchEvent(new window.Event("input")); await wait(300);
assert.ok(!d.querySelector('#rtt-ss-l [data-t="gifts"]'), "not for other searches");
input.value = ""; input.dispatchEvent(new window.Event("input")); await wait(10);
// a popular shortcut runs in the sheet, near the reader, with a precise-location option
input.value = ""; input.dispatchEvent(new window.Event("input")); await wait(10);
sample.where = "Austin"; sample.place = null; sample.near = true;
window.navigator.geolocation = { getCurrentPosition() {} };
(SS_TRAINS_FIRST ? d.querySelector(".s-nmb,[data-ss-near],.s-r button[aria-pressed]") : d.querySelector('[data-ss-lbl="Santa"]')).click(); await wait(80);
assert.ok(calls.some((c) => (SS_TRAINS_FIRST ? /near=1/ : /q=santa&near=1/).test(c)), "near me asks around the reader");
assert.ok(d.querySelector('[data-t="loc"]'), "offers precise location instead of prompting");
assert.ok(/near Austin/.test(d.getElementById("rtt-ss-l").textContent), "names the approximate place");
// LIVE badges in the sheet: a pill on event rows, a row under the top city card
Object.assign(sample, { q: "boston", place: { nm: "Boston, MA", u: "/christmas-events/boston-ma" }, kind: "", g: [{ u: "/christmas-events/boston-ma", nm: "Boston, MA", n: 64, f: 12, k: "city", lv: "boston-ma", lvn: 24 }],
  ev: [{ u: "/christmas-events/tree-lighting-boston-ma", nm: "Boston Common Tree Lighting", city: "Boston", st: "MA", d: "2026-12-06", lv: "boston-ma" }, { u: "/christmas-events/nutcracker-boston-ma", nm: "The Nutcracker", city: "Boston", st: "MA", d: "2026-12-12" }], tr: [], ch: [], ex: [] });
input.value = "boston live"; input.dispatchEvent(new window.Event("input")); await wait(300);
const lvs = [...d.querySelectorAll('#rtt-ss-l [data-t="live"]')];
assert.equal(lvs.length, 2, "the city and the one event with videos");
assert.ok(lvs[0].classList.contains("s-lvrow") && /Watch live in Boston/.test(lvs[0].textContent) && /24 videos/.test(lvs[0].textContent));
assert.equal(lvs[0].getAttribute("href"), "/christmas-live-around-the-world?city=boston-ma&utm_source=site&utm_medium=search&utm_campaign=christmas-live");
assert.equal(lvs[1].getAttribute("role"), "option"); assert.match(lvs[1].getAttribute("aria-label"), /Watch Boston Common Tree Lighting live/);
assert.ok(lvs[1].closest(".s-lw") && lvs[1].previousElementSibling.getAttribute("data-t") === "event", "the pill sits on its event row, not inside it");
assert.ok(!d.querySelector('#rtt-ss-l a[role="option"] a'), "no link inside a link");
const nut = [...d.querySelectorAll('#rtt-ss-l [data-t="event"]')].find((o) => /Nutcracker/.test(o.textContent));
assert.ok(!nut.closest(".s-lw"), "no badge on an event without videos");
calls.length = 0; lvs[1].dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
assert.ok(calls.includes("gtag:live_header_click"), "counted as a Christmas Live click");
// more train experiences: their own group, after the Christmas trains
Object.assign(sample, { q: "denver", place: null, kind: "", g: [], ev: [], ch: [], ex: [{ u: "/__rtt/book/a", nm: "Santa Lights Cruise", place: "Denver", price: "From $30", d: "2026-12-10" }],
  tr: [{ u: "/christmas-train-rides/y", nm: "Polar Express Georgetown", town: "Georgetown", st: "CO", d: "2026-12-12" }],
  xt: [{ id: "fareharbor:royalgorge:77", u: "/__rtt/book/fareharbor%3Aroyalgorge%3A77", nm: "Royal Gorge Route Railroad", place: "Canon City", price: "From $59", lo: 59, cur: "USD", d: "2026-12-08" }] });
input.value = "denver trains"; input.dispatchEvent(new window.Event("input")); await wait(300);
const heads = [...d.querySelectorAll("#rtt-ss-l .s-h")].map((h) => h.textContent);
assert.ok(heads.some((h) => /More Train Experiences to Book/.test(h)), "the trains group is there");
const ti = heads.findIndex((h) => /More Train Experiences/.test(h)), ci = heads.findIndex((h) => /^Christmas trains/.test(h));
assert.ok(ci > -1 && ti === ci + 1, "right after the Christmas trains");
const tcard = d.querySelector('.s-gt [data-t="book"]');
assert.ok(tcard && /Royal Gorge/.test(tcard.textContent) && tcard.querySelector(".s-tg--ad") && tcard.getAttribute("rel") === "sponsored nofollow noopener");
// Dec 9 2026 (Matt: "for all fareharbor links in search change to open in new tab v.s. use lightframe", "track and
// search fareharbor paid"): a FareHarbor row opens FareHarbor in a new tab through the counted link, there is no booking
// sheet, and the click is one GA4 event, fareharbor_paid_click
{ assert.equal(tcard.getAttribute("target"), "_blank", "a new tab"); assert.ok(tcard.hasAttribute("data-ke-skip") && tcard.hasAttribute("data-no-rbo"), "no email gate or Boarding pass pop-up in the way");
  assert.match(tcard.textContent, /\(opens in a new tab\)/, "and it says so to a screen reader");
  const ga = [], g0 = window.gtag; window.gtag = (...a) => { ga.push(a); g0(...a); };
  const opened = []; window.open = (...a) => { opened.push(a); return null; };
  calls.length = 0;
  const ck = new window.MouseEvent("click", { bubbles: true, cancelable: true }); tcard.dispatchEvent(ck); await wait(30);
  assert.ok(!ck.defaultPrevented, "the browser follows the link itself, so no pop-up blocker is involved");
  assert.equal(opened.length, 0, "a click does not open a second tab from the script");
  assert.ok(!d.querySelector(".s-bk") && !d.querySelector(".s-r iframe"), "no booking sheet");
  assert.ok(tcard.getAttribute("href").startsWith("/__rtt/book/fareharbor%3Aroyalgorge%3A77?from=site_search&g4=yes&back="), "through the counted link, tagged, with FareHarbor's GA4 linking: " + tcard.getAttribute("href"));
  const paid = ga.filter((x) => x[1] === "fareharbor_paid_click");
  assert.equal(paid.length, 1, "one fareharbor_paid_click");
  assert.deepEqual([paid[0][2].from, paid[0][2].offer_id, paid[0][2].partner, paid[0][2].item_name, paid[0][2].search_term, paid[0][2].value, paid[0][2].currency, paid[0][2].link_url],
    ["site_search", "fareharbor:royalgorge:77", "royalgorge", "Royal Gorge Route Railroad", "denver trains", 59, "USD", "/__rtt/book/fareharbor%3Aroyalgorge%3A77"]);
  assert.ok(!calls.some((c) => /gtag:(site_search_book_sheet|site_search_book_new_tab|booking_open|booking_close|select_item)$/.test(c)), "the sheet's events are gone: " + calls.filter((c) => /^gtag:/.test(c)));
  assert.ok(calls.includes("gtag:site_search_select"), "still counted as a search pick");
  assert.ok(!d.querySelector(".s-r").hidden, "search stays open underneath");
  // a second click: the link logged for the pick is still the plain counted link, and the address is not tagged twice
  ga.length = 0; tcard.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true })); await wait(30);
  assert.equal(ga.find((x) => x[1] === "site_search_select")[2].link_url, "/__rtt/book/fareharbor%3Aroyalgorge%3A77");
  assert.equal(tcard.getAttribute("href").split("from=site_search").length, 2, "from once");
  assert.equal(ga.filter((x) => x[1] === "fareharbor_paid_click").length, 1);
  // a middle click is counted and tagged too
  ga.length = 0; const mc = new window.MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 }); tcard.dispatchEvent(mc);
  assert.ok(!mc.defaultPrevented && ga.filter((x) => x[1] === "fareharbor_paid_click").length === 1, "middle click");
  // the keyboard: arrow to the row, Enter opens the new tab from the script
  ga.length = 0;
  for (let k = 0; k < 40 && input.getAttribute("aria-activedescendant") !== tcard.id; k++) input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
  assert.equal(input.getAttribute("aria-activedescendant"), tcard.id);
  d.querySelector(".s-r form").dispatchEvent(new window.Event("submit", { bubbles: true, cancelable: true })); await wait(30);
  assert.equal(opened.length, 1, "Enter opens one tab");
  assert.ok(opened[0][0].startsWith("/__rtt/book/fareharbor%3Aroyalgorge%3A77?from=site_search&g4=yes&back=") && opened[0][1] === "_blank" && /noopener/.test(opened[0][2]), "the same tagged link, in a new tab");
  assert.equal(ga.filter((x) => x[1] === "fareharbor_paid_click").length, 1, "and one event");
  assert.ok(!d.querySelector(".s-r").hidden, "search is still open");
  window.gtag = g0;
  // the served script has no booking sheet left in it
  assert.ok(!/s-bk|bookOpen|bookClose|site_search_book_sheet"|lightframe:'sheet'/.test(SS_JS), "no sheet code"); }
// the find row in the page: a tap opens the sheet with the place already typed
input.value = ""; input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(50); if (!d.querySelector(".s-r").hidden) { input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(50); }
const fr = d.createElement("div"); fr.innerHTML = '<a class="rtt-find__q" href="/christmas-events-for-kids?q=Boston" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="Boston" data-rtt-ss-how="city_top">Search Boston</a>'; d.body.appendChild(fr);
const fq = fr.firstChild; const ev0 = new window.MouseEvent("click", { bubbles: true, cancelable: true });
fq.dispatchEvent(ev0); await wait(300);
assert.ok(ev0.defaultPrevented, "the link stays on the page");
assert.ok(!d.querySelector(".s-r").hidden, "the search sheet opens");
assert.match(input.value, /^Boston /, "with the place typed, ready for more");
assert.equal(fq.getAttribute("aria-expanded"), "true");
input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(50); input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(50);
assert.ok(d.querySelector(".s-r").hidden, "Escape clears, then closes");
assert.equal(fq.getAttribute("aria-expanded"), "false");
assert.equal(d.activeElement, fq, "focus returns to the field");
// Dec 14 2026 (Matt): a Near me button in the search bar fills the results at once, then sharpens them with the device location
{ Object.assign(sample, { q: "", where: "Austin", place: null, near: true, kind: "", g: [{ u: "/christmas-events/austin-tx", nm: "Austin, TX", n: 120, f: 40, k: "city", mi: 3 }], ev: [{ u: "/christmas-events/santa-at-zilker", nm: "Santa at Zilker", city: "Austin", st: "TX", mi: 2, d: "2026-12-12", e: "2026-12-12", free: 1, one: 1 }], tr: [], ch: [], ex: [] });
  let ask = null; window.navigator.geolocation = { getCurrentPosition(ok) { ask = ok; } };
  btns[0].click(); await wait(50);
  const nm = d.querySelector(".s-bar [data-ss-nm]");
  assert.ok(!d.querySelector('#rtt-ss-l [data-ss-lbl="Events near me"]'), "no second Events near me shortcut under the button");
  assert.ok(/Show Christmas events near me/.test(nm.textContent), "the phone label");
  assert.ok(nm && nm.getAttribute("type") === "button" && /near me/i.test(nm.getAttribute("aria-label")), "a labelled Near me button in the bar");
  assert.equal(nm.getAttribute("aria-pressed"), "false");
  const n0 = calls.length; calls.length = n0;
  nm.click(); await wait(80);
  const nc = calls.slice(n0);
  assert.ok(nc.some((c) => /^\/rtt\/search\.json\?q=&near=1$/.test(c)), "results come at once from the approximate location");
  assert.ok(nc.includes("gtag:site_search_near_me"), "the tap is tracked");
  assert.equal(nm.getAttribute("aria-pressed"), "true");
  assert.equal(nm.getAttribute("aria-busy"), "true", "while the device location is asked for");
  assert.ok(d.querySelector('#rtt-ss-l [data-t="guide"]') && d.querySelector('#rtt-ss-l [data-t="event"]'), "guides and events near you fill the list");
  assert.ok(/City guides near you/.test(d.getElementById("rtt-ss-l").textContent));
  assert.equal(nm.querySelector(".s-nmw").textContent, "Near Austin", "the pressed button names the place");
  assert.ok(!nm.querySelector(".s-nmw").hidden && nm.querySelector(".s-nml").hidden);
  assert.ok(/\d\u00a0mi/.test(d.getElementById("rtt-ss-l").textContent) && !/\d mi\b/.test(d.getElementById("rtt-ss-l").textContent), "a distance never breaks from its unit");
  ask({ coords: { latitude: 30.2672, longitude: -97.7431 } }); await wait(80);
  assert.ok(calls.slice(n0).some((c) => /near=1&lat=30\.27&lng=-97\.74/.test(c)), "then again with the precise location");
  assert.ok(!nm.hasAttribute("aria-busy"));
  assert.ok(!d.querySelector('#rtt-ss-l [data-t="loc"]'), "no precise-location row once it is known");
  const n1 = calls.length; nm.click(); await wait(80);
  assert.equal(calls.slice(n1).filter((c) => c.startsWith("/rtt/search.json")).length, 1, "a second tap uses the known location, no second prompt");
  // words already typed stay: "santa" then Near me is Santa near me
  input.value = "santa"; input.dispatchEvent(new window.Event("input")); assert.equal(nm.getAttribute("aria-pressed"), "false", "typing turns it off");
  assert.ok(nm.querySelector(".s-nmw").hidden, "and drops the place name");
  const n2 = calls.length; nm.click(); await wait(80);
  assert.ok(calls.slice(n2).some((c) => /q=santa&near=1&lat=/.test(c)), "Santa near me");
  input.value = ""; input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(30); input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(30); }
// Dec 14 2026 (Matt): the most visible search bar types "Ready for some Christmas magic?" one letter at a time until it
// is clicked; then the bar's own words come back and the sheet says what to type
{ const html2 = `<!doctype html><html lang="en-US"><head></head><body><div id="siteWrapper"><header id="header"><div class="header-display-desktop"><div class="header-actions header-actions--right"><a href="/login">Login</a></div></div></header>
<main><button type="button" class="hp-pill" data-rtt-ss-open data-rtt-ss-how="hub_hero" data-rtt-ss-q="" aria-label="Search"><span class="hp-pill__t"><span class="hp-l">Search a town</span></span></button></main></div>${SS_LOADER}</body></html>`;
  const dom2 = new JSDOM(html2, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids", pretendToBeVisual: true,
    beforeParse(w) { w.Element.prototype.getBoundingClientRect = function () { return { width: 300, height: 40, top: 100, bottom: 140, left: 0, right: 300 }; }; w.matchMedia = (q) => ({ matches: /pointer:\s*fine|min-width/.test(q) }); } });
  const w2 = dom2.window, d2 = w2.document;
  await new Promise((r) => setTimeout(r, 1700));
  const t2 = d2.querySelector(".hp-pill__t");
  assert.ok(t2.classList.contains("rtt-ty") && d2.querySelector(".rtt-ty__x"), "the hub pill types");
  assert.ok(/^Re/.test(d2.querySelector(".rtt-ty__x").textContent) && "Ready for some Christmas magic?".startsWith(d2.querySelector(".rtt-ty__x").textContent), "one letter at a time: " + d2.querySelector(".rtt-ty__x").textContent);
  assert.equal(d2.querySelectorAll(".rtt-ty").length, 1, "only one bar types at a time (the header waits)");
  w2.fetch = () => new Promise(() => {});
  const ce = new w2.MouseEvent("click", { bubbles: true, cancelable: true });
  d2.querySelector(".rtt-ty__x").dispatchEvent(ce);   // a tap right on the typed words still opens search
  assert.ok(ce.defaultPrevented, "the tap on the typed words opens search");
  await new Promise((r) => setTimeout(r, 20));
  assert.ok(!d2.querySelector(".rtt-ty") && d2.querySelector(".hp-l").textContent === "Search a town", "a click puts the bar's own words back");
  assert.ok(d2.documentElement.classList.contains("rtt-ss-seen"));
  w2.close(); }
assert.ok(/Ready for some Christmas magic\?/.test(SS_LOADER) && /matchMedia\('\(prefers-reduced-motion:reduce\)'\)/.test(SS_LOADER), "the line, and none of it with reduced motion");
assert.ok(/Try a city, ZIP code, Santa or trains/.test(SS_JS) && /class="s-tip"/.test(SS_JS), "the sheet says what to type");
// Dec 14 2026 (Matt: "improve search speed and accuracy"): searches from the search log that failed, answered with the
// real guide list and the real U.S. place list
{ const fs = require("fs"); const liveAll = JSON.parse(fs.readFileSync(new URL("../../tools/truth/live.json", import.meta.url), "utf8"));
  const geo = async (sh) => { try { return JSON.parse(fs.readFileSync(new URL(`../../tools/geo/us/${sh}.json`, import.meta.url), "utf8")); } catch (e) { return {}; } };
  const db = { prepare: () => ({ bind: () => ({ first: async () => ({ lat: 40, lng: -100 }), all: async () => ({ results: [] }) }) }) };
  const c0 = globalThis.caches; globalThis.caches = { default: { match: async () => null, put: async () => {} } };
  const S = async (q) => siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=" + encodeURIComponent(q)), { EVENTS_DB: db }, { waitUntil() {} }, { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map([["/christmas-events/dallas-tx", "/texas-events/dallas/best-christmas-activities"]]) }), getServices: async () => null, geo });
  const P = async (q) => { const r = await S(q); return r.place ? r.place.nm : ""; };
  // Dec 16 2026 (Matt: "when someone searches for ad free take them to this link")
  for (const q of ["ad free", "adfree", "ad-free", "no ads", "remove ads", "ads"]) { const r = await S(q); assert.equal(r.pg[0] && r.pg[0].u, "/ad-free", q); assert.ok(r.pg[0].top, q + " is the top card"); assert.equal(r.when, "", q + " is not the Free filter"); assert.equal(r.ev.length + r.g.length + r.ex.length, 0, q + " shows only the page"); }
  assert.notEqual(((await S("free events")).pg[0] || {}).u, "/ad-free", "free events is not ad free");
  assert.equal(await P("salem ma"), "Salem, MA", "a state named after the town is that town, not Salem, OR");
  assert.equal(await P("winnemucca"), "Winnemucca, NV", "a town without a guide is found in the U.S. place list");
  { const sm = await S("salem ma"); assert.equal(sm.geo.nm, "Salem, MA"); assert.ok(Math.abs(sm.geo.lat - 42.58) < 0.01, "where the results are, for the hotel row (Dec 14 2026)"); }
  assert.ok((await S("winnemucca")).g.length > 0, "and answered with the closest guides");
  assert.equal(await P("elkin"), "Elkin, NC", "a real town before a near spelling (it used to answer Elgin, IL)");
  assert.equal(await P("seneca sc christmas"), "Seneca, SC");
  assert.equal(await P("san die"), "San Diego, CA", "typing: one city clearly ahead is the place");
  assert.match(await P("poza rica mx"), /^Poza Rica, Mexico \(Spanish\)$/, "a guide in the city's own language when no English one exists");
  assert.equal(await P("nuernberg de"), "Nuremberg, Germany", "local names of cities abroad");
  assert.equal(await P("oasadena"), "Pasadena, CA", "a typo in the first letter");
  assert.equal(await P("portland me"), "Portland, ME", "me after a place is Maine");
  // Dec 15 2026, from "results nobody opened"
  assert.match(await P("museums lebanon mason monroe railroad ohio"), /Lebanon.*OH/, "a state named late in the words wins");
  { const w = await S("wisconsin"); assert.equal(w.place && w.place.u, "/christmas-events/wisconsin", "a state guide is the top card"); }
  assert.equal((await S("free events")).when, "free", "free turns on the Free filter");
  assert.equal(((await S("about")).ev || []).length, 0, "a page search shows no events");
  assert.equal(await P("santa near me"), "", "near me is still near me");
  assert.equal(await P("things to do in boston"), "Boston, MA");
  assert.equal((await S("nurcracker")).kind, "show", "a kind word typed wrong");
  const dw = await S("texas dallas this weekend"); assert.equal(dw.when, "wk"); assert.match(dw.place.wk || "", /\/this-weekend$/, "the city's weekend page");
  { const c = (await S("contact")).pg[0]; assert.ok(/^mailto:hello@rallytakesthetrain\.com$/.test(c.u) && c.nm === "We would love to connect" && /Please email us at hello@/.test(c.m), "contact: the email (Dec 14 2026)"); }
  assert.equal((await S("about")).pg[0].u, "/our-story", "Rally's own pages");
  assert.equal((await S("registration")).pg[0].u, "/verified-event-badge");
  assert.ok((await S("austin")).t && typeof (await S("austin")).t.all === "number", "timings in the answer");
  globalThis.caches = c0; }
assert.ok(/G\.pg=group\('pg','On Rally'/.test(SS_JS) && /'This weekend in '/.test(SS_JS) && /if\(!refilter&&j\.when&&F==='all'\)setF\(j\.when\)/.test(SS_JS), "the sheet shows pages, the weekend page and follows this weekend");
// Dec 14 2026 (Matt: "make it even more engaging"): "Families are searching" keeps only clean, opened searches
{ const rows = [{ q: "san diego", p: 17, place: "San Diego, CA" }, { q: "92078", p: 5, place: "ZIP 92078" }, { q: "this does not exist xyz", p: 3, place: "x" }, { q: "new york", p: 17, place: "New York City, NY" }, { q: "new york city", p: 9, place: "New York City, NY" }, { q: "call me 555 123 4567", p: 4, place: "x" }, { q: "santa", p: 3, place: null, kind: "santa" }, { q: "san marcoos", p: 2, place: "San Marcos, CA" }, { q: "washington tacoma this weekend", p: 2, place: "Tacoma, WA" }];
  const env = { OFFERS_DB: { prepare: (sql) => ({ all: async () => { assert.match(sql, /SUM\(picks\) >= 2/); return { results: rows }; } }) } };
  const H = await trending(env, 1e12);
  assert.deepEqual(H.map((x) => x.nm), ["San Diego", "New York City", "Santa", "San Marcos", "Tacoma"], "the place found, not the words typed; no ZIP codes, test words, phone numbers or the same place twice");
  assert.equal((await trending({}, 1e12 + 1000)).length, 5, "kept for an hour"); }
assert.ok(/function preload\(\)/.test(SS_JS) && /'This weekend near '/.test(SS_JS) && /'Families are searching'/.test(SS_JS) && /function phStart\(\)/.test(SS_JS), "the empty sheet previews this weekend, families' searches and types examples");
assert.ok(/stay22\.com\/allez\/roam\?'\+\['aid=rallytakesthetrain'/.test(SS_JS) && /track\('search_hotel_click',\{placement:'site_search'/.test(SS_JS) && !/'stay22_click'/.test(SS_JS) && /Need a hotel<span class="s-gx2"> for the holidays<\/span>\?/.test(SS_JS) && /s-prw/.test(SS_JS) && /t:'Christmas',dt:'Dec 24 to 26'/.test(SS_JS) && !/Stay22<|\\u00b7 Stay22/.test(SS_JS), "the Stay22 hotel row under the gift banner, counted as its own event, search_hotel_click");
assert.ok(/l\.rel='prefetch'/.test(SS_LOADER) && /saveData/.test(SS_LOADER) && /__rttPreP/.test(SS_LOADER) && /__rttPreP/.test(SS_JS), "the sheet is fetched ahead on good connections, and the near-you answer starts on the first reach (Dec 14 2026)");
// Dec 14 2026 (Matt: "if someone searches sitemap xml or a bot does it say this search is blocked")
{ const R = (ua) => new Request("https://www.rallytakesthetrain.com/rtt/search.json", { headers: ua ? { "user-agent": ua } : {} });
  for (const q of ["sitemap xml", "robots txt", "wp-admin", "/.env", "}}}}}}}}}}", "select * from users", "site map"]) assert.ok(ssBlocked(q, R()), "blocked: " + q);
  for (const q of ["santa austin", "map of san diego", "new york", "st. louis", "92078", "mississippi", "killeen", "a&m"]) assert.ok(!ssBlocked(q, R()), "not blocked: " + q);
  assert.ok(ssBlocked("santa", R("Mozilla/5.0 (compatible; Googlebot/2.1)")), "a crawler is blocked");
  assert.ok(!ssBlocked("santa", R("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1")), "a phone is not");
  const c0 = globalThis.caches; globalThis.caches = { default: { match: async () => null, put: async () => {} } };
  const b = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=sitemap%20xml"), {}, { waitUntil() {} }, { getLive: async () => ({}), loadMoves: async () => null });
  assert.equal(b.blocked, 1, "the answer says blocked");
  globalThis.caches = c0;
  const ran = [], db = { prepare: (sql) => ({ bind: (...x) => ({ run: async () => { ran.push(sql); return {}; } }) }), batch: async (st) => { ran.push("batch"); return []; } };
  await searchLog(new Request("https://www.rallytakesthetrain.com/rtt/search-log", { method: "POST", headers: { origin: "https://www.rallytakesthetrain.com" }, body: JSON.stringify({ q: "sitemap xml", ev: "zero" }) }), { OFFERS_DB: db }, null);
  assert.equal(ran.length, 0, "and it never reaches the search log"); }
assert.ok(/This search is blocked\./.test(SS_JS), "the sheet says so");
assert.ok(/data-ss-more/.test(SS_JS) && /mT=setTimeout\(moreShow,2000\)/.test(SS_JS) && /' more results'\)\+' below'/.test(SS_JS) && /\['train','trains'\]/.test(SS_JS) && /function moreLabel/.test(SS_JS) && /site_search_more_click/.test(SS_JS), "a hint to scroll after 2 seconds without a scroll or tap (Dec 14 2026)");
console.log("sitesearch ok");

// Dec 16 2026 (Matt: "paywall search and only allow 2 free searches ... christmas lifetime pass to get unlimited search")
{ const m = await import("../src/sitesearch.js");
  assert.equal(m.SS_FREE, 2, "two free searches");
  assert.equal(m.SS_PASS_HREF, "/ad-free?buy=search_paywall", "the wall sells the pass");
  assert.ok(/free searches/.test(m.SS_JS) && / remaining\./.test(m.SS_JS) && /Get the Christmas Event Lifetime Pass for unlimited search/.test(m.SS_JS), "the counter line");
  assert.ok(/You have used your/.test(m.SS_JS) && /search_paywall_view/.test(m.SS_JS) && /search_paywall_click/.test(m.SS_JS) && !/search_paywall_click/.test(m.SS_LOADER), "the wall and its GA4 events");
  assert.ok(/rtt-adfree/.test(m.SS_JS) && /\/rtt\/pass/.test(m.SS_JS), "pass holders search without a limit");
  assert.ok(!/[\u2014\u2013]|!<|magic(al)? search/i.test(m.SS_JS.match(/You have used[^']*'|Get the Christmas Event Lifetime Pass[^']*'/g).join(" ")), "voice");
  new Function(m.SS_JS); }

{ const m = await import("../src/sitesearch.js");
  assert.equal(m.SS_BONUS, 3, "an email unlocks 3 more searches");
  assert.ok(/search_unlock/.test(m.SS_JS) && /search_unlock_email/.test(m.SS_JS) && /rtt_ss_bonus/.test(m.SS_JS), "the wall's email unlock"); }

// Dec 16 2026 (Matt: "after their second search show a button that opens a section to enter email to get 3 more searches")
{ const m = await import("../src/sitesearch.js");
  assert.ok(/data-ss-get3/.test(m.SS_JS) && /Get '\+BONUS\+' more free searches/.test(m.SS_JS), "the out-of-searches line has the button");
  assert.ok(/search_unlock_offer/.test(m.SS_JS) && /search_unlock_open/.test(m.SS_JS), "and its GA4 events");
  assert.equal((m.SS_JS.match(/<form class="s-uf"/g) || []).length, 1, "one email form, used in the line and on the wall"); }

// Dec 16 2026 (Matt: "add another button below hotels in search that says need a last minute flight for the holidays?")
{ const m = await import("../src/sitesearch.js");
  assert.ok(m.SS_JS.includes("https://kiwi.tpk.lv/SjZdSmVi") && /last minute <\/span>flight\?/.test(m.SS_JS) && /s-pr-t/.test(m.SS_JS), "the flight card and its link");
  assert.ok(/search_flight_click/.test(m.SS_JS) && /'+ph\+pf\+pd\+'|ph\+pf\+pd/.test(m.SS_JS), "below the hotel card, its own GA4 event");
  assert.ok(m.SS_JS.includes("decor|flight|car)$"), "Enter never opens it");
  assert.ok(m.SS_JS.includes("https://getrentacar.tpk.lv/HtL7PS1C") && /Need a rental car/.test(m.SS_JS) && /search_car_click/.test(m.SS_JS), "the rental car card under it"); }

// Dec 16 2026 (Matt: "auto pull to first result so they still get something but see at least 2 of the promotions")
{ const m = await import("../src/sitesearch.js");
  assert.ok(/function pullFirst\(/.test(m.SS_JS) && /setTimeout\(pullFirst,0\)/.test(m.SS_JS), "results scroll to the first result");
  assert.ok(/tops\[tops\.length-2\]/.test(m.SS_JS), "keeping the last two promo rows in view");
  assert.ok(/s-left--out'\)\)return/.test(m.SS_JS), "never past the Get 3 more offer"); }
