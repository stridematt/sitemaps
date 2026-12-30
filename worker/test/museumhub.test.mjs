// Dec 29 2026 (Matt: "completely redo the train museum hub", "do it"): the new hub. Its data from the real museum
// database, the rides it features, the page it adds, and the whole thing running in a browser.
import assert from "node:assert/strict"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import { DatabaseSync } from "node:sqlite"; import { createRequire } from "node:module";
import { museumHub, museumHubData, buildHub, pickFeatured, readOldHub, MUSEUM_HUB_LIVE, MH_JS } from "../src/museum-hub.js";
import { museumRides } from "../src/hometrains.js"; import { siteSearchJson } from "../src/sitesearch.js"; import { hubClient } from "../../tools/museum-db/client.mjs";
const rd = (p) => fs.readFileSync(new URL(p, import.meta.url)), log = console.log; console.log = (...a) => { if (!/^hub |^ss /.test(String(a[0]))) log(...a); };
const d = new DatabaseSync(":memory:"); d.exec(gunzipSync(rd("../../tools/museum-db/out/museums.sql.gz")).toString());
// FareHarbor listings as rally-offers holds them (Dec 29 2026), with a few that must not be featured
const OFFERS = [
  ["fareharbor:tvrail:257118", "Missionary Ridge Local", "Tennessee Valley Railroad Museum", "kKvIhr4SamWXvD41EVUo", "", 35.068, -85.206, 17, "2026-12-29", 55],
  ["fareharbor:tvrail:258342", "Exhibit Admission", "Tennessee Valley Railroad Museum", "LFMcG4keT7KG1cuMFOZK", "", 35.068, -85.206, 6, "2026-12-29", 89],
  ["fareharbor:tvrail:275421", "Valentine’s Dinner Train", "Tennessee Valley Railroad Museum", "b5ZeFWmQMmGoiQXgNMC3", "", 35.068, -85.206, 310, "2027-02-05", 7],
  ["fareharbor:brscenic:668016", "4-Hour Train • Closed Coach", "Blue Ridge Scenic Railway", "w5pnS2bQZqEOz1h5i7ci", "4 hours", 34.866, -84.325, 36.99, "2027-01-02", 3],
  ["fareharbor:skunktrain:122327", "Railbikes along Pudding Creek", "Skunk Train", "52NuvVMWT0a1B9MyHSMa", "", 39.446, -123.807, 45.6, "2026-12-29", 62],
  ["fareharbor:mountainrailwv:773129", "Pizza Limited (Elkins-to-Belington Roundtrip)", "Mountain Rail West Virginia", "vK3iGAGQD2Q2ZvQHbGeB", "3 hours", 38.925, -79.851, 70, "2027-01-29", 3],
  ["fareharbor:socalrailway:283745", "Run One Program • Locomotives", "Southern California Railway Museum", "PKl04otS0qyVzRXijzU5", "1 hour", 33.76, -117.232, 424, "2027-01-13", 32],
  ["fareharbor:chattanoogasegwaytours:1", "Chattanooga Segway Tour", "Chattanooga Segway", "aaaaaaaaaaaaaaaaaaaa", "", 35.048, -85.309, 35, "2026-12-30", 80],
  ["fareharbor:uprrmuseum:142567", "Telegraphs, Trains, and Trouble", "Union Pacific Railroad Museum Association", "ynBEFUS4TpSmVSOg7NzY", "2 hours", 41.258, -95.851, 5, "2027-01-13", 15],
  ["fareharbor:uprrmuseum:122952", "Bus Group Museum Tour", "Union Pacific Railroad Museum Association", "Yi8BSx13TiSCUSoINlyZ", "1 hour", 41.258, -95.851, 50, "2027-01-13", 48],
  ["fareharbor:russianriverrailbikes:653862", "Railbike Ride for Two + Boxed Lunch", "Russian River Railbikes", "y4peWRrASZWGRvpnsROm", "", 38.801, -123.012, 144.16, "2027-01-02", 9],
  ["fareharbor:historicrailpark:326630", "RailPark Train Tour Admission", "Historic Rail Park and Train Museum", "", "", 37, -86.438, 14, "2026-12-29", 3],
].map(([id, name, op, img, dur, lat, lng, p, nx, od]) => ({ id, name, op, img, dur, lat, lng, p, nx, od }));
const mk = (mode) => { let n = 0; const st = (sql, b = []) => ({ bind: (...x) => st(sql, x), all: async () => { n++; if (mode === "down") throw new Error("D1_ERROR"); if (mode === "empty") return { results: [] }; return { results: /\bFROM offers\b/.test(sql) ? OFFERS : d.prepare(sql).all(...b) }; } }); return { prepare: (s) => st(s), count: () => n }; };
const store = new Map(); globalThis.caches = { default: { match: async (k) => { const v = store.get(String(k.url || k)); return v ? new Response(v) : null; }, put: async (k, r) => { store.set(String(k.url || k), await r.text()); } } };
const t = async (name, f) => { await f(); log("ok   " + name); };
const NOW = Date.parse("2026-12-29T20:00:00Z"), good = mk("ok"), env = { EVENTS_DB: good, OFFERS_DB: good };
const hub = await buildHub(env, NOW), bySlug = (x) => hub.m.find((m) => m.s.includes(x));

await t("every museum, feature and rare word comes from the database", () => {
  assert.equal(hub.m.length, 650); assert.equal(hub.defs.length, 101); assert.ok(hub.m.every((m) => m.s && m.n && m.st && Array.isArray(m.f)));
  const st = bySlug("steamtown-national"); assert.ok(st.no.dogs && /parking lot/.test(st.no.dogs)); assert.ok(st.f.includes("steam_loco"));
  assert.ok(hub.w.goose.split(".").map((x) => hub.m[parseInt(x, 36)].s).some((s) => /colorado-railroad-museum/.test(s)), "galloping goose");
  assert.ok(hub.w["4-8-4"]); assert.ok(Object.keys(hub.w).length > 4000);
  assert.ok(!JSON.stringify(hub).match(/[\u2013\u2014]/), "no long dashes reach the page");
  const size = JSON.stringify(hub).length; assert.ok(size < 1.1e6, "under 1.1 MB before gzip: " + size);
});
await t("rides: one per museum, the right museum, under the price cap, never a tour that is not theirs", () => {
  assert.equal(hub.booked, 5);
  const tv = bySlug("tennessee-valley-railroad-museum-chattanooga"); assert.equal(tv.bk.n, "Missionary Ridge Local"); assert.equal(tv.bk.p, 17);
  assert.equal(tv.bk.img, "https://cdn.filestackcontent.com/resize=width:720,height:450,fit:crop/kKvIhr4SamWXvD41EVUo");
  assert.equal(bySlug("blue-ridge-scenic").bk.n, "4-Hour Train"); assert.equal(bySlug("blue-ridge-scenic").bk.dur, "4 hours");
  assert.ok(bySlug("skunk-train").bk); assert.ok(bySlug("durbin-and-greenbrier").bk, "a different trading name, at the same spot");
  assert.equal(bySlug("southern-california-railway").bk.p, 424, "no price limit: the drive a locomotive day shows"); assert.equal(bySlug("southern-california-railway").bk.n, "Run One Program"); assert.ok(!bySlug("union-pacific-railroad-museum").bk, "school programs and bus groups");
  assert.ok(!bySlug("historic-railpark").bk, "no photo, not featured"); assert.ok(!hub.m.some((m) => m.bk && /segway/i.test(m.bk.id)));
  assert.ok(hub.m.every((m) => !("sn" in m)));
  const m2 = structuredClone(hub.m).map((m) => { delete m.bk; return m; }); assert.equal(pickFeatured(OFFERS, m2, 0), 5, "the state name is gone, names still match by place"); assert.equal(pickFeatured(OFFERS, structuredClone(m2).map((m) => { delete m.bk; return m; }), 150), 4, "a cap still works if one is set");
});
await t("kept an hour, and a database error serves the last good copy", async () => {
  const db = mk("ok"), e = { EVENTS_DB: db, OFFERS_DB: db };
  const a = await museumHubData(e, null, NOW); assert.equal(a.m.length, 650); await new Promise((r) => setTimeout(r, 60)); const reads = db.count();
  await museumHubData(e, null, NOW + 5 * 6e4); assert.equal(db.count(), reads, "ten minutes from memory");
  await museumHubData(e, null, NOW + 30 * 6e4); assert.equal(db.count(), reads, "an hour from the edge cache");
  await new Promise((r) => setTimeout(r, 60)); const b = await museumHubData({ EVENTS_DB: mk("down") }, null, NOW + 3 * 36e5); assert.equal(b.m.length, 650, "stale beats nothing");
  store.clear(); assert.equal(await museumHubData({ EVENTS_DB: mk("empty") }, null, NOW + 9 * 36e5), null); assert.equal(await museumHubData({}, null, NOW + 12 * 36e5), null);
  const noRides = await buildHub({ EVENTS_DB: mk("ok"), OFFERS_DB: mk("down") }, NOW); assert.equal(noRides.booked, 0); assert.equal(noRides.m.length, 650);
});
await t("/rtt/search.json?hub=1 answers with it", async () => {
  store.clear(); const r = await siteSearchJson(new Request("https://www.rallytakesthetrain.com/rtt/search.json?hub=1"), env, { waitUntil() {} }, {});
  assert.equal(r.ok, 1); assert.equal(r.hub.m.length, 650);
});

const OLD = rd("./museumhub.old.html").toString(), PAGE = museumRides(OLD);
await t("the page: added once above the old hub, hidden until asked for, nothing else touched", () => {
  assert.equal(museumHub(PAGE), PAGE); assert.equal(museumHub("<p>x</p>"), "<p>x</p>"); assert.equal(museumHub(OLD.replace(/rtt-mh-tile/g, "x")), OLD.replace(/rtt-mh-tile/g, "x"));
  assert.ok(PAGE.indexOf('id="rtt-mhub"') < PAGE.indexOf('id="rtt-train-museums"')); assert.ok(PAGE.endsWith(OLD.slice(OLD.indexOf("<h2 id=\"faq\">"))), "the old hub is whole");
  assert.equal(MUSEUM_HUB_LIVE, true, "launched Dec 29 2026 (Matt)"); assert.match(PAGE, /<h1>Find a train museum near you<\/h1>/, "Matt's headline"); assert.match(PAGE, /Each of our 650 guides tells the story behind the place/); assert.match(PAGE, /#rtt-mhub\{display:none\}/);
  const o = readOldHub(OLD); assert.equal(o.tiles.length, 51); assert.equal(Object.values(o.by).flat().length, 650); assert.equal(o.faq.length, 3);
  const mine = PAGE.slice(PAGE.indexOf('<div id="rtt-mhub">'), PAGE.indexOf('<article class="rtt-lp"'));
  assert.ok((mine.match(/href="\/museums\/(?!train-museums-)/g) || []).length >= 650, "a link to every museum"); assert.equal((mine.match(/href="\/museums\/train-museums-/g) || []).length, 51);
  assert.ok(!/[\u2013\u2014!]|magical/.test(mine.replace(/<style>[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/<![^>]*>/g, "")), "no dashes, no exclamation marks");
  assert.ok(!/<\/script/i.test(MH_JS)); assert.ok(mine.length < 190e3, "what the page gains: " + mine.length);
});
await t("the browser code in the page is the one made from its sources", async () => { assert.equal(await hubClient(), rd("../src/museum-hub.gen.js").toString(), "run node tools/museum-db/client.mjs"); });

const { JSDOM } = createRequire(import.meta.url)("jsdom");
const open = async (q) => {
  const w = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body><div class="page-section"><div class="section-background"></div><div class="content-wrapper"><div class="fluid-engine" style="display:grid">${PAGE.replace(/<script id="rtt-mhub-js">[\s\S]*?<\/script>/, "")}</div></div></div></body></html>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/train-museums" + q, pretendToBeVisual: true }).window;
  w.fetch = async (u) => { w.asked = String(u); return { json: async () => ({ ok: 1, q: "", hub: structuredClone(hub) }) }; }; w.scrollTo = () => { }; w.matchMedia = () => ({ matches: true }); w.IntersectionObserver = class { observe() { } }; w.CSS = { escape: (x) => x };
  const sent = []; w.gtag = (...a) => sent.push(a); w.eval(MH_JS); await new Promise((r) => setTimeout(r, 250));
  const $ = (i) => w.document.getElementById("mh-" + i), type = (v) => { $("q").value = v; $("q").dispatchEvent(new w.Event("input")); return [...$("list").querySelectorAll(".mh-card")].map((l) => l.querySelector("h3").textContent); };
  return { w, $, type, sent };
};
await t("everyone gets the new hub now", async () => { const { w, $ } = await open(""); assert.equal(w.asked, "/rtt/search.json?hub=1"); assert.equal($("list").querySelectorAll(".mh-card").length, 12); w.close(); });
await t("asleep at ?hub=old: the old hub shows and nothing is fetched", async () => { const { w, $ } = await open("?hub=old"); assert.ok(!w.asked); assert.equal($("list").querySelectorAll(".mh-card").length, 0); assert.ok(!w.document.documentElement.classList.contains("rtt-mhub-on")); w.close(); });
await t("awake at ?hub=new: searches, filters, the map, rides and Quick look", async () => {
  const { w, $, type, sent } = await open("?hub=new"); assert.equal(w.asked, "/rtt/search.json?hub=1");
  assert.equal($("count").textContent, "Good places to start"); assert.equal($("list").querySelectorAll(".mh-card").length, 12); assert.equal($("strip").children.length, 5); assert.ok(!$("feat").hidden);
  assert.match($("stats").textContent, /650 museums/); assert.equal(w.document.querySelector(".fluid-engine").style.display, "block", "no blank stretch under the hub"); assert.equal(w.document.querySelector(".content-wrapper").style.paddingTop, "12px"); assert.equal($("map").children.length, 51); assert.equal($("ideas").children.length, 8);
  for (const [q, first] of [["steemtown", /Steamtown/], ["strasburg rail road", /Strasburg Rail Road/], ["galloping goose", /Colorado Railroad Museum|Ridgway|Durango/], ["train rides near chattanooga", /Lookout Mountain|Tennessee Valley/], ["kansas city", /Belton/], ["thunder mountain line", /Thunder Mountain/]]) assert.match(type(q)[0] || "", first, q);
  type("dog friendly train rides pennsylvania"); assert.match($("count").textContent, /^4 museums in Pennsylvania$/); assert.ok([...$("list").querySelectorAll(".mh-card")].every((l) => /Dog friendly/.test(l.textContent))); assert.ok($("feat").hidden, "results first while searching");
  type("steamtown dogs"); assert.match($("note").textContent, /^Dog friendly: No\. Pets are allowed only in the parking lot/);
  type("train museum with a playground ohio"); assert.match($("note").textContent, /None in Ohio/); assert.ok($("list").querySelectorAll(".mh-card").length > 0);
  type("asdfqwer"); assert.equal($("count").textContent, "No museum matches that");
  // a ride: the photo, the counted link in a new tab, one GA4 event
  type("tennessee valley railroad museum"); const a = $("list").querySelector("a.mh-btn"); assert.match(a.getAttribute("href"), /^\/__rtt\/book\/fareharbor%3Atvrail%3A257118\?from=museum_hub$/); assert.equal(a.target, "_blank"); assert.match(a.rel, /sponsored/); assert.match(a.textContent, /from \$17/);
  a.addEventListener("click", (e) => e.preventDefault()); a.click(); assert.deepEqual(sent[0].slice(0, 2), ["event", "fareharbor_paid_click"]); assert.equal(sent[0][2].from, "museum_hub"); assert.equal(sent[0][2].offer_id, "fareharbor:tvrail:257118");
  assert.match($("list").querySelector("img").src, /^https:\/\/cdn\.filestackcontent\.com\/resize=/);
  // Quick look opens in place
  $("list").querySelector("[data-ql]").click(); assert.match($("list").querySelector(".mh-ql").textContent, /Hours.*Admission/s);
  // filters stack and come off; the map counts with them
  type(""); $("quick").querySelector('[data-k="dogs"]').click(); assert.match($("count").textContent, /^\d+ museums$/); const n = parseInt($("count").textContent);
  $("map").querySelector('[data-s="PA"]').click(); assert.match($("count").textContent, /in Pennsylvania$/); assert.ok(parseInt($("count").textContent) < n);
  assert.equal($("chips").querySelectorAll("button").length, 3); $("chips").querySelector('[data-x="all"]').click(); assert.equal($("count").textContent, "Good places to start");
  assert.ok(!/undefined|NaN|null/.test($("find").textContent + $("strip").textContent)); assert.ok(!/<script/i.test($("list").innerHTML));
  w.close();
});
await t("ads: seven fixed places, never rebuilt by a search", async () => {
  const { w, $, type } = await open("?hub=new"), ads = [...w.document.querySelectorAll("#rtt-mhub aside.rtt-ad.rtt-ad--mv")]; assert.equal(ads.length, 7, "three in the list, one beside it, three between sections");
  assert.ok(ads.every((a, i) => a.getAttribute("aria-label") === "Advertisement " + (i + 1) && !a.classList.contains("mv-ad-slot")), "mediavine.js tags them, so kids mode and Ad Free still switch them off");
  const kids = (i) => $("l" + i).children.length; assert.deepEqual([kids(1), kids(2), kids(3), kids(4)], [4, 8, 0, 0]); assert.ok(!$("ad1").hidden && !$("ad2").hidden && $("ad3").hidden);
  ads.forEach((a, i) => a.setAttribute("data-n", i)); type("steam rides"); type("strasburg rail road"); assert.deepEqual([kids(1), kids(2)], [1, 0]); assert.ok($("ad2").hidden);
  type(""); $("more").click(); assert.deepEqual([kids(1), kids(2), kids(3), kids(4)], [4, 8, 12, 12]); assert.ok(!$("ad3").hidden);
  assert.deepEqual([...w.document.querySelectorAll("#rtt-mhub aside.rtt-ad--mv")].map((a) => a.getAttribute("data-n")), ["0", "1", "2", "3", "4", "5", "6"], "the same seven nodes, in place");
  w.close();
});
await t("for everyone: names, focus, a dialog that holds focus, nothing that moves by itself", async () => {
  const { w, $, type } = await open("?hub=new"), doc = w.document;
  assert.equal(doc.querySelector("#rtt-mhub .mh-skip").getAttribute("href"), "#mh-find"); assert.equal(doc.querySelector('label[for="mh-q"]').textContent, "Search train museums");
  const pa = $("map").querySelector('[data-s="PA"]'); assert.match(pa.textContent, /^PAPennsylvania, \d+ museums$/); assert.ok(!pa.hasAttribute("aria-label"), "what a screen reader says holds what the eye sees");
  assert.equal($("stsel").options.length, 52); $("stsel").value = "OH"; $("stsel").dispatchEvent(new w.Event("change")); assert.match($("count").textContent, /in Ohio$/); assert.equal($("map").querySelector('[data-s="OH"]').getAttribute("aria-pressed"), "true");
  $("chips").querySelector("button").click(); assert.equal(doc.activeElement, $("count"), "focus lands on the count when a tag is removed"); assert.equal($("stsel").value, "");
  type("stea"); assert.match($("sugn").textContent, /^\d suggestions?\. Use the up and down arrow keys\.$/);
  type("tennessee valley railroad museum"); $("f").dispatchEvent(new w.Event("submit", { cancelable: true })); assert.equal(doc.activeElement, $("count"), "and after a search");
  const b = $("list").querySelector("[data-ql]"); assert.match(b.textContent, /^Tennessee Valley Railroad Museum: Quick look$/); b.click(); const b2 = $("list").querySelector("[data-ql]"); assert.equal(b2.getAttribute("aria-expanded"), "true"); assert.ok(doc.getElementById(b2.getAttribute("aria-controls")));
  assert.match($("list").querySelector("a.mh-btn").textContent, /\(opens in a new tab\)/); assert.match($("list").querySelector("a.mh-lk").textContent, /^Full guide: Tennessee Valley/);
  // the phone sheet
  const side = $("side"); assert.equal(side.tagName, "DIV"); assert.equal(side.getAttribute("role"), "region"); $("fbtn").click(); assert.equal(side.getAttribute("role"), "dialog"); assert.equal(side.getAttribute("aria-modal"), "true"); assert.equal($("fbtn").getAttribute("aria-expanded"), "true"); assert.equal(doc.activeElement, $("shx"));
  doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); assert.equal(side.getAttribute("role"), "region"); assert.equal(doc.activeElement, $("fbtn"), "focus goes back to the button that opened it");
  assert.equal($("q").placeholder, "Search a town, a train or a museum"); await new Promise((r) => setTimeout(r, 30)); assert.ok(!/setInterval/.test(MH_JS), "no words that change while someone reads");
  assert.equal(doc.documentElement.style.scrollPaddingTop, "96px"); w.close();
});
await t("the site search hands its words over: /train-museums?q=", async () => {
  { const { w, $ } = await open("?q=steemtown"); assert.match($("list").querySelector(".mh-card h3").textContent, /Steamtown/); w.close(); }
  { const { w, $ } = await open("?q=dog%20friendly%20train%20rides%20pennsylvania"); assert.match($("count").textContent, /^4 museums in Pennsylvania$/); assert.match($("chips").textContent, /Dog friendly/); assert.equal($("q").value, ""); w.close(); }
  { const { w, $ } = await open("?q=near%20me"); assert.equal($("count").textContent, "Good places to start"); w.close(); }
  { const { w, $ } = await open("?q=" + encodeURIComponent('<img src=x onerror=alert(1)>')); assert.ok(!$("find").querySelector("img[src=x]")); w.close(); }
});
await t("the home page's train rides button still lands on rides only", async () => { const { w, $ } = await open("?hub=new&show=rides"); assert.match($("chips").textContent, /Train rides/); assert.ok([...$("list").querySelectorAll(".mh-card")].length > 0); w.close(); });
await t("the database away: a plain message, the state lists still there", async () => {
  const w = new JSDOM(`<body>${PAGE.replace(/<script id="rtt-mhub-js">[\s\S]*?<\/script>/, "")}</body>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/train-museums?hub=new" }).window;
  w.fetch = async () => ({ json: async () => ({ ok: 0 }) }); w.matchMedia = () => ({ matches: true }); w.IntersectionObserver = class { observe() { } }; w.eval(MH_JS); await new Promise((r) => setTimeout(r, 100));
  assert.match(w.document.getElementById("mh-count").textContent, /taking a break/); assert.equal(w.document.querySelectorAll("#mh-states details").length, 51); w.close();
});
log("museum hub ok"); process.exit(0);
