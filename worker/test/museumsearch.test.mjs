// Dec 29 2026 (Matt: "ok connect to search"): train museums in the site search come from the museum database
// (src/museum-search.js, tools/museum-db). The whole answer, with the real museum data, guides and U.S. place list.
import assert from "node:assert/strict"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import { DatabaseSync } from "node:sqlite"; import { createRequire } from "node:module";
import { siteSearchJson, SS_JS, SS_LOADER } from "../src/sitesearch.js"; import { MUSEUMS } from "../src/museum-index.js";
const rd = (p) => fs.readFileSync(new URL(p, import.meta.url)), liveAll = JSON.parse(rd("../../tools/truth/live.json"));
const d = new DatabaseSync(":memory:"); d.exec(gunzipSync(rd("../../tools/museum-db/out/museums.sql.gz")).toString());
const CITY = { denver: [39.74, -104.99], chicago: [41.88, -87.63], "santa-fe": [35.69, -105.94], "new-york": [40.71, -74.0], boston: [42.36, -71.06], "san-diego": [32.72, -117.16], "kansas-city": [39.1, -94.58], austin: [30.27, -97.74], strasburg: [39.98, -76.18] }, log = console.log; console.log = (...a) => { if (!/^ss |^viator|^near/.test(String(a[0]))) log(...a); };
const mk = (mode) => { let n = 0; const run = (sql, b) => { if (!/\bmu_/.test(sql)) return { results: [] }; n++; if (mode === "down") throw new Error("D1_ERROR"); if (mode === "empty") return { results: [] }; return { results: d.prepare(sql).all(...b) }; };
  const st = (sql, b = []) => ({ bind: (...x) => st(sql, x), all: async () => { if (mode === "lag") await new Promise((r) => setTimeout(r, 100)); if (mode === "slow" && /\bmu_/.test(sql)) await new Promise((r) => setTimeout(r, 3000)); return run(sql, b); }, first: async () => { const k = Object.keys(CITY).find((c) => JSON.stringify(b).includes(c)); return k ? { lat: CITY[k][0], lng: CITY[k][1] } : null; } }); return { prepare: (s) => st(s), count: () => n }; };
globalThis.caches = { default: { match: async () => null, put: async (k, r) => { mk.cc = r.headers.get("cache-control"); } } };
const geo = async (sh) => { try { return JSON.parse(rd(`../../tools/geo/us/${sh}.json`)); } catch (e) { return {}; } };
const S = (q, db = good, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?" + (cf.near ? "near=1&" : "") + "q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); return siteSearchJson(r, { EVENTS_DB: db }, { waitUntil() {} }, { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map() }), getServices: async () => null, geo }); };
const good = mk("ok"), first = (r) => r.mu[0] && r.mu[0].u;

// found, and first
for (const [q, slug] of [["steamtown", "steamtown"], ["steemtown", "steamtown"], ["georgetown loop", "georgetown-loop"], ["illinois railway museum", "illinois-railway-museum"], ["museums boone scenic valley railroad iowa", "boone-and-scenic"], ["museums osceola st croix valley railway", "osceola-and-st"], ["strasburg rail road", "strasburg-rail-road"], ["toy train depot", "toy-train-depot"], ["naugatuck railroad", "railroad-museum-of-new-england"], ["california state railroad museum", "california-state-railroad"]]) { const r = await S(q); assert.ok(first(r)?.includes(slug), `${q}: ${first(r)}`); assert.equal(r.mt, 1, q + " leads"); }
// by what a museum has, with why
{ const r = await S("steam train museum"); assert.ok(r.mu.length >= 4 && r.mt); assert.match(r.mu[0].w, /Steam/); }
{ const r = await S("dog friendly train rides pennsylvania"); assert.ok(r.mu.length >= 3 && r.mu.every((x) => /, PA$/.test(x.town) && /Dog friendly/.test(x.w))); assert.ok(!r.mu.some((x) => /strasburg|steamtown/.test(x.u))); assert.ok(r.mu.some((x) => /with limits: /.test(x.w)), "limits are said"); }
{ const r = await S("does strasburg rail road allow dogs"); assert.match(r.ma.a, /^No\. Pets are not allowed/); assert.match(r.ma.t, /^Dog friendly\? /); assert.equal(r.ma.u, "/museums/strasburg-rail-road-pennsylvania"); assert.ok(!/Dog friendly( ·|$)/.test(r.mu[0].w)); }
{ const r = await S("illinois railway museum hours"); assert.match(r.ma.t, /hours/i); }
{ const r = await S("steam train rides denver"); assert.ok(first(r).includes("colorado-railroad-museum") && r.mu[0].mi < 25); }
assert.ok((await S("sleep in a caboose")).mu.length >= 4);
// Boca Express is gone, closed railroads say so
assert.ok(!MUSEUMS.some((m) => /boca-express/.test(m[0]))); assert.ok(MUSEUMS.length > 600);
{ const r = await S("thunder mountain line"); assert.match(r.mu[0].w, /Closed for good/); assert.equal(r.mu[0].r, 0); }
{ const r = await S("train museum with a playground ohio"); assert.ok(r.mu.length && !r.mt && r.mu.every((x) => /Playground/.test(x.w) && x.mi == null), "none in Ohio: the closest, not first"); }
assert.match((await S("durango silverton")).mu[0].w, /rides cost extra/);
// everything else stays as it was
{ const a = await S("santa chicago"), b = await S("santa chicago", mk("down")); assert.ok(a.xm && a.mu.length && a.mu.every((x) => x.mi < 100), "Dec 30 2026: Christmas is off, so the museums around the city"); assert.ok(!a.mt); assert.deepEqual([a.place, a.g, a.ev, a.tr, a.ch], [b.place, b.g, b.ev, b.tr, b.ch]); }
for (const q of ["chicago", "santa fe", "new york city", "boston", "san diego", "kansas city"]) { const r = await S(q); assert.ok(r.place && !r.mt, q + ": the city guide leads"); assert.ok(r.mu.length <= 3); }
{ const r = await S("pennsylvania"); assert.ok(!r.mt && r.mu.length === 3 && r.mu.every((x) => /, PA$/.test(x.town)), "a state means the whole state"); }
for (const q of ["contact", "wholesale", "ad free", "nutcracker", "gift ideas", "sitemap xml"]) { const r = await S(q); assert.ok(!r.mt && !(r.mu || []).length, q + " is not about museums: " + JSON.stringify(r.mu)); }
{ const r = await S("", good, { near: 1, latitude: "38.58", longitude: "-121.49", city: "Sacramento" }); assert.ok(r.mu.length === 3 && r.mu.every((x) => x.mi < 100), "near you"); }
// the database down, empty or slow: the backup list answers, soon, and is kept a minute only
for (const m of ["down", "empty", "slow"]) { const t = Date.now(), r = await S("steamtown", mk(m)); assert.ok(first(r).includes("steamtown") && r.mt, m); assert.ok(Date.now() - t < 2300, m + " took " + (Date.now() - t)); assert.match(mk.cc, /max-age=60$/, m); }
await S("steamtown"); assert.match(mk.cc, /max-age=1800$/);
// a database 100 ms away: even a search with nothing in the state (two lookups) beats the cutoff with room to spare
for (const q of ["train museum with a playground ohio", "does strasburg rail road allow dogs", "steamtown dogs"]) { const t = Date.now(), r = await S(q, mk("lag")); assert.ok(r.mu[0].w, q + ": from the database"); assert.ok(Date.now() - t < 1200, q + " took " + (Date.now() - t)); }
// how many questions one search asks the database
{ const db = mk("ok"); await S("steamtown", db); const a = db.count(); await S("dog friendly train rides ohio", db); assert.ok(db.count() - a <= 8, "at most 8 reads a search: " + (db.count() - a)); }

// ---- on screen ----
const { JSDOM } = createRequire(import.meta.url)("jsdom");
const w = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body><header id="header"><div class="header-display-desktop"><div class="header-actions header-actions--right"></div></div></header>${SS_LOADER}</body></html>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true }).window, doc = w.document;
w.matchMedia = () => ({ matches: false }); const J = {}; for (const q of ["does strasburg rail road allow dogs", "dog friendly train rides pennsylvania"]) J[q] = await S(q);
w.fetch = (u) => { const q = decodeURIComponent((/[?&]q=([^&]*)/.exec(String(u)) || [])[1] || ""); return Promise.resolve({ ok: true, json: async () => J[q] || { ok: 1, g: [], ev: [], tr: [], ch: [], ex: [], xt: [], pg: [], mu: [] } }); };
const ap = doc.head.appendChild.bind(doc.head); doc.head.appendChild = (el) => { if (el.tagName === "SCRIPT" && /\/rtt\/ss\./.test(el.src)) { w.eval(SS_JS); setTimeout(() => el.onload && el.onload(), 0); return el; } return ap(el); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); await wait(20); doc.querySelector(".rtt-ss-btn").click(); await wait(40); const inp = doc.getElementById("rtt-ss-q");
const type = async (q) => { inp.value = q; inp.dispatchEvent(new w.Event("input")); await wait(320); return [...doc.querySelectorAll('#rtt-ss-l [role="option"]')].filter((o) => /^museum/.test(o.getAttribute("data-t"))); };
{ const o = await type("does strasburg rail road allow dogs"); assert.equal(o[0].getAttribute("data-t"), "museum_answer"); assert.match(o[0].textContent, /No\. Pets are not allowed/); assert.equal(o[1].getAttribute("href"), "/museums/strasburg-rail-road-pennsylvania"); }
{ const o = await type("dog friendly train rides pennsylvania"); assert.ok(o.length >= 3 && o.every((x) => /Dog friendly/.test(x.textContent))); assert.equal(new Set(o.map((x) => x.id)).size, o.length); assert.ok(!/undefined|null|NaN/.test(doc.getElementById("rtt-ss-l").textContent)); }
w.close(); log("museum search in the site search ok");
