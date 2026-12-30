// Dec 30 2026 (Matt: "improve search"): what the search log showed going wrong, fixed. See docs/site-search.md.
import assert from "node:assert/strict"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import { DatabaseSync } from "node:sqlite"; import { createRequire } from "node:module";
import { siteSearchJson, pagesFor, routeFor } from "../src/sitesearch.js"; import { museumRescue } from "../src/museum-search.js"; import { MUSEUMS } from "../src/museum-index.js";
const rd = (p) => fs.readFileSync(new URL(p, import.meta.url)), liveAll = JSON.parse(rd("../../tools/truth/live.json"));
const d = new DatabaseSync(":memory:"); d.exec(gunzipSync(rd("../../tools/museum-db/out/museums.sql.gz")).toString());
const CITY = { denver: [39.74, -104.99], chicago: [41.88, -87.63], "santa-fe": [35.69, -105.94], "new-york": [40.71, -74.0], boston: [42.36, -71.06], "san-diego": [32.72, -117.16], "kansas-city": [39.1, -94.58], austin: [30.27, -97.74], strasburg: [39.98, -76.18] }, log = console.log; console.log = (...a) => { if (!/^ss |^viator|^near/.test(String(a[0]))) log(...a); };
const mk = (mode) => { let n = 0; const run = (sql, b) => { if (!/\bmu_/.test(sql)) return { results: [] }; n++; if (mode === "down") throw new Error("D1_ERROR"); if (mode === "empty") return { results: [] }; return { results: d.prepare(sql).all(...b) }; };
  const st = (sql, b = []) => ({ bind: (...x) => st(sql, x), all: async () => { if (mode === "lag") await new Promise((r) => setTimeout(r, 100)); if (mode === "slow" && /\bmu_/.test(sql)) await new Promise((r) => setTimeout(r, 3000)); return run(sql, b); }, first: async () => { const k = Object.keys(CITY).find((c) => JSON.stringify(b).includes(c)); return k ? { lat: CITY[k][0], lng: CITY[k][1] } : null; } }); return { prepare: (s) => st(s), count: () => n }; };
globalThis.caches = { default: { match: async () => null, put: async (k, r) => { mk.cc = r.headers.get("cache-control"); } } };
const geo = async (sh) => { try { return JSON.parse(rd(`../../tools/geo/us/${sh}.json`)); } catch (e) { return {}; } };
const DEPS = { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map() }), getServices: async () => null, geo };
const S = (q, db = good, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?" + (cf.near ? "near=1&" : "") + "q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); return siteSearchJson(r, { EVENTS_DB: db }, { waitUntil() {} }, DEPS); };
const good = mk("ok"), first = (r) => r.mu[0] && r.mu[0].u;

// rides to book: a pretend offers database with one ride at Durango, one far away, one by name
const OFF = [{ id: "fh:durango", name: "Cascade Canyon Express", place: "Durango", co: "dsng", lat: 37.27, lng: -107.88, kinds: "train nonxmas" }, { id: "fh:far", name: "Railbikes along Pudding Creek", place: "Fort Bragg", co: "skunk", lat: 39.44, lng: -123.8, kinds: "train nonxmas" }, { id: "fh:dinner", name: "Valentine's Dinner Train", place: "Chattanooga", co: "tvrm", lat: 35.06, lng: -85.2, kinds: "train food nonxmas" }];
const offers = { prepare: (sql) => ({ bind: (...b) => ({ all: async () => { if (!/FROM offers o JOIN offer_avail/.test(sql) || /provider = 'viator'/.test(sql)) return { results: [] };
  let R = OFF; if (/o\.lat BETWEEN/.test(sql)) R = R.filter((o) => o.lat >= b[1] && o.lat <= b[2] && o.lng >= b[3] && o.lng <= b[4]); else R = R.filter((o) => b.slice(1).every((w) => (o.name + " " + o.place + " " + o.kinds).toLowerCase().includes(String(w).replace(/%/g, ""))));
  return { results: R.map((o) => ({ ...o, pv: "fareharbor", price: "From $20", img: "", dur: "", cur: "USD", bs: "", lo: 20, nx: "2027-01-02" })) }; }, first: async () => null }), all: async () => ({ results: [] }), first: async () => null }) };
const SO = (q, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); return siteSearchJson(r, { EVENTS_DB: good, OFFERS_DB: offers }, { waitUntil() {} }, DEPS); };

// 1. Amtrak routes by name open their guide and are not read as a town
for (const [q, u] of [["coast starlight", "coast-starlight"], ["city of new orleans", "city-of-new-orleans"], ["amtrak cardinal", "cardinal"], ["surfliner", "pacific-surfliner"], ["lake shore limited with kids", "lake-shore-limited"], ["empire builder", "empire-builder"]]) {
  const r = await S(q); assert.equal(r.pg[0] && r.pg[0].u, "/blog/" + u + "-with-kids", q); assert.equal(r.place, null, q + " is a route, not " + JSON.stringify(r.place)); }
assert.equal(routeFor(["new", "orleans"]), null); assert.equal(routeFor(["piedmont", "park"]), null); assert.equal(routeFor(["crescent", "city"]), null); assert.equal(routeFor(["empire"]), null);
assert.equal(pagesFor(["surfliner", "san", "diego"])[0].u, "/blog/pacific-surfliner-with-kids");
assert.equal(pagesFor(["contact"])[0].u, "mailto:hello@rallytakesthetrain.com"); assert.equal(pagesFor(["amtrak"])[0].u, "/amtrak-routes-with-kids");
// 2. everyday words are not tiny towns; real towns still are
for (const q of ["harry potter", "winter", "thomas", "photos", "writer"]) { const r = await S(q); assert.equal(r.place, null, q + " read as " + JSON.stringify(r.place)); }
for (const [q, nm] of [["elkin", "Elkin, NC"], ["winnemucca", "Winnemucca, NV"], ["train rides elkin", "Elkin, NC"], ["thomas wv", "Thomas, WV"], ["potter ne", "Potter, NE"]]) { const r = await S(q); assert.equal(r.place && r.place.nm, nm, q); }
// 3. a train word typed part way
{ const r = await S("tra", good, { latitude: "38.58", longitude: "-121.49", city: "Sacramento" }); assert.equal(r.q, "train"); assert.ok(r.mu.length === 3 && r.mu.every((x) => x.mi < 100), "tra: trains near the reader"); }
assert.equal((await S("stea train")).q, "steam train"); assert.equal((await S("trail")).q, "trail"); assert.equal((await S("tracy")).q, "tracy");
// 4. a museum by name: no place read out of its name, and only rides at that museum
{ const r = await SO("durango silverton"); assert.ok(r.mt && /durango/.test(r.mu[0].u)); assert.equal(r.place, null); assert.deepEqual(r.xt.map((x) => x.nm), ["Cascade Canyon Express"]); }
{ const r = await SO("blue ridge scenic railway georgia"); assert.ok(r.mt && /blue-ridge-scenic/.test(r.mu[0].u)); assert.equal(r.place, null); assert.deepEqual(r.xt, [], "no rides from far away"); }
{ const r = await SO("strasburg rail road"); assert.ok(r.mt); assert.deepEqual(r.xt, []); }
// 5. rides by the words typed
{ const r = await SO("dinner train"); assert.deepEqual(r.xt.map((x) => x.nm), ["Valentine's Dinner Train"]); }
// 6. a Christmas search with Christmas off: says so, no rides from anywhere, museums near a named place still
{ const r = await SO("polar express trains what are they"); assert.equal(r.xm, 1); assert.deepEqual(r.xt, []); assert.deepEqual([r.g, r.ev, r.tr, r.ch], [[], [], [], []]); }
{ const r = await SO("santa denver"); assert.equal(r.xm, 1); assert.equal(r.place.nm, "Denver, CO"); assert.ok(r.mu.length); }
for (const q of ["santa cruz", "santa fe", "steam trains", "denver", "coast starlight"]) assert.ok(!(await SO(q)).xm, q);
// 7. a state by itself leads with places you can ride
{ const r = await S("wisconsin"); assert.equal(r.place.nm, "Wisconsin", "no leftover guide in the name"); assert.equal((await S("pennsylvania")).place.nm, "Pennsylvania"); assert.ok(r.mu.length === 3 && r.mu.every((x) => /, WI$/.test(x.town))); assert.ok(!/automotive/.test(r.mu[0].u), r.mu[0].u); }
// 8. old museum addresses go to the museum's page; nothing is guessed
for (const [a, to] of [["boone-scenic-valley-railroad-iowa", "boone-and-scenic-valley-railroad-and-james-h-andrew-railroad-museum-iowa"], ["osceola-st-croix-valley-railway", "osceola-and-st-croix-valley-railway-minnesota"], ["kentucky-railway-museum-new-haven-kentucky", null]])
  { const got = await museumRescue(good, "/museums/" + a); if (to) assert.equal(got, "/museums/" + to, a); else assert.ok(got === null || /kentucky-railway-museum/.test(got), a + " " + got); }
for (const a of ["santa-fe-depot", "railroad-museum", "train-museums-ohio", "steamtown", "x", "union-station-museum", "notarealplace-railway-nowhere"]) assert.equal(await museumRescue(good, "/museums/" + a), null, a);
{ const list = d.prepare("SELECT slug FROM mu_museums LIMIT 40").all(); for (const x of list) assert.equal(await museumRescue(good, "/museums/" + x.slug), null, "a page that exists is left alone"); }
log("better search ok");
