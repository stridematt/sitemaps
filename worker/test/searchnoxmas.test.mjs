// Dec 30 2026 (Matt: "the city guides are still in search. We have 410d all those pages so all christmas events,
// christmas eve services everything christmas needs to be removed"). With SS_XMAS_ON off, search answers with train
// museums, train experiences and Rally's pages only. Real guide list, real museum data, and the sheet in a browser.
import assert from "node:assert/strict"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import { DatabaseSync } from "node:sqlite"; import { createRequire } from "node:module";
import { siteSearchJson, SS_JS, SS_LOADER, SS_XMAS_ON, offersFor } from "../src/sitesearch.js";
const rd = (p) => fs.readFileSync(new URL(p, import.meta.url)), liveAll = JSON.parse(rd("../../tools/truth/live.json"));
const d = new DatabaseSync(":memory:"); d.exec(gunzipSync(rd("../../tools/museum-db/out/museums.sql.gz")).toString());
const CITY = { denver: [39.74, -104.99], chicago: [41.88, -87.63], "santa-fe": [35.69, -105.94], "new-york": [40.71, -74.0], boston: [42.36, -71.06], "san-diego": [32.72, -117.16], "kansas-city": [39.1, -94.58], austin: [30.27, -97.74], strasburg: [39.98, -76.18] }, log = console.log; console.log = (...a) => { if (!/^ss |^viator|^near/.test(String(a[0]))) log(...a); };
const mk = (mode) => { let n = 0; const run = (sql, b) => { if (!/\bmu_/.test(sql)) return { results: [] }; n++; if (mode === "down") throw new Error("D1_ERROR"); if (mode === "empty") return { results: [] }; return { results: d.prepare(sql).all(...b) }; };
  const st = (sql, b = []) => ({ bind: (...x) => st(sql, x), all: async () => { if (mode === "lag") await new Promise((r) => setTimeout(r, 100)); if (mode === "slow" && /\bmu_/.test(sql)) await new Promise((r) => setTimeout(r, 3000)); return run(sql, b); }, first: async () => { const k = Object.keys(CITY).find((c) => JSON.stringify(b).includes(c)); return k ? { lat: CITY[k][0], lng: CITY[k][1] } : null; } }); return { prepare: (s) => st(s), count: () => n }; };
globalThis.caches = { default: { match: async () => null, put: async (k, r) => { mk.cc = r.headers.get("cache-control"); } } };
const geo = async (sh) => { try { return JSON.parse(rd(`../../tools/geo/us/${sh}.json`)); } catch (e) { return {}; } };
const S = (q, db = good, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?" + (cf.near ? "near=1&" : "") + "q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); return siteSearchJson(r, { EVENTS_DB: db }, { waitUntil() {} }, { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map() }), getServices: async () => null, geo }); };
const good = mk("ok"), first = (r) => r.mu[0] && r.mu[0].u;

assert.equal(SS_XMAS_ON, false, "Christmas is out of search until Matt turns it back on");
const XMAS = /christmas|santa|holiday|new year|nutcracker|\bevents?\b|city guide|\bchurch|\bservices?\b|decorat|last minute|flight|rental car|hotel/i;
const LINKS = /\/christmas|-events\/|\/churches\/|christmas-eve|\/experiences|christmas-live|best-christmas/;

// ---- the answer ----
const sqls = []; const offers = { prepare: (sql) => ({ bind: () => ({ all: async () => { sqls.push(sql); return { results: [{ id: "fareharbor:tvrail:257118", pv: "fareharbor", name: "Missionary Ridge Local", place: "Chattanooga", price: "", img: "", dur: "", co: "tvrail", cur: "USD", bs: "person", lo: 17, lat: 35.07, lng: -85.2, nx: "2027-01-02" }] }; } }) }) };
const S2 = (q, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?" + (cf.near ? "near=1&" : "") + "q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); let live = 0; return siteSearchJson(r, { EVENTS_DB: good, OFFERS_DB: offers }, { waitUntil() {} }, { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map() }), getServices: async () => { throw new Error("church services were asked for"); }, getGlobe: async () => { throw new Error("Christmas Live was asked for"); }, geo }); };
for (const q of ["denver", "chicago", "santa chicago", "christmas lights austin", "nutcracker", "polar express", "christmas eve service boston", "train rides", "steam train museum", "new york city", "wisconsin", "gifts", "santa"]) {
  const r = await S2(q), where = q + ": " + JSON.stringify(r).slice(0, 300);
  for (const k of ["g", "ev", "tr", "ch", "ex"]) assert.deepEqual(r[k], [], k + " is empty for " + where);
  assert.equal(r.hot, undefined); assert.ok(!r.place || r.place.u === "", "the place has no guide link: " + where); assert.ok(!r.place || (r.place.n == null && r.place.wk == null));
  assert.ok(!LINKS.test(JSON.stringify(r)), "no link to a Christmas page: " + where);
}
{ const r = await S2("denver"); assert.equal(r.place.nm, "Denver, CO", "a city is still a place"); assert.ok(r.mu.length === 3 && r.mu[0].mi < 30, "with its train museums"); assert.equal(r.xt.length, 1, "and train rides to book"); }
{ const r = await S2("", { near: 1, latitude: "38.58", longitude: "-121.49", city: "Sacramento" }); assert.ok(r.mu.length === 3); assert.deepEqual([r.g, r.ev, r.tr, r.ch, r.ex], [[], [], [], [], []]); }
assert.ok(sqls.length && sqls.every((q) => /LIKE '% train %'/.test(q) && /LIKE '% nonxmas %'/.test(q) && !/NOT LIKE '% nonxmas %'/.test(q)), "only train experiences that are not Christmas ones are read");
{ const n = sqls.length; await offersFor({ OFFERS_DB: offers }, ["santa"], null, "santa", "2026-12-30", { keep: 1 }); assert.ok(/NOT LIKE '% nonxmas %'/.test(sqls[n]), "the Christmas lookup itself is untouched, for next year"); }
for (const q of ["santa", "nutcracker", "christmas lights austin"]) { const r = await S2(q); assert.ok(!(r.mu || []).length || !r.mt, q + " does not lead with anything"); }

// ---- the sheet ----
assert.ok(/\bXM=0\b/.test(SS_JS)); new Function(SS_JS);
const { JSDOM } = createRequire(import.meta.url)("jsdom"), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const QS = ["denver", "chicago", "train rides", "gifts", "santa chicago", "decorations", "zzzzqq"], J = {}; for (const q of QS) J[q] = await S2(q); J[""] = await S2("", { near: 1, latitude: "38.58", longitude: "-121.49", city: "Sacramento" });
const w = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body><header id="header"><div class="header-display-desktop"><div class="header-actions header-actions--right"></div></div></header>${SS_LOADER}</body></html>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true }).window, doc = w.document;
w.matchMedia = () => ({ matches: false });
w.fetch = (u) => { u = String(u); const q = decodeURIComponent((/[?&]q=([^&]*)/.exec(u) || [])[1] || "").replace(/\+/g, " "); return Promise.resolve({ ok: true, json: async () => (/search\.json/.test(u) ? J[q] || { ok: 1, q, g: [], ev: [], tr: [], ch: [], ex: [], xt: [], pg: [], mu: [] } : {}) }); };
const ap = doc.head.appendChild.bind(doc.head); doc.head.appendChild = (el) => { if (el.tagName === "SCRIPT" && /\/rtt\/ss\./.test(el.src)) { w.eval(SS_JS); setTimeout(() => el.onload && el.onload(), 0); return el; } return ap(el); };
await wait(20); doc.querySelector(".rtt-ss-btn").click(); await wait(900);
const root = doc.querySelector(".s-r"), inp = doc.getElementById("rtt-ss-q"), list = doc.getElementById("rtt-ss-l");
const shown = () => { const c = root.cloneNode(true); c.querySelectorAll("[hidden],style,script").forEach((e) => e.remove()); return c.textContent.replace(/\s+/g, " "); };
const hrefs = () => [...root.querySelectorAll("a[href],form[action]")].filter((a) => !a.closest("[hidden]")).map((a) => a.getAttribute("href") || a.getAttribute("action"));
const clean = (what, typed) => { const t = typed ? shown().split(typed).join("") : shown(), m = t.match(XMAS); assert.ok(!m, what + " says “" + (m && t.slice(Math.max(0, m.index - 40), m.index + 40)) + "”"); const bad = hrefs().filter((h) => LINKS.test(h) || /christmas-events-for-kids/.test(h)); assert.deepEqual(bad, [], what + " links to a Christmas page"); };
clean("the opening sheet"); assert.equal(doc.getElementById("rtt-ss-h").textContent, "Search train museums, train rides and Rally"); assert.equal(root.querySelector("form").getAttribute("action"), "/train-museums");
assert.ok(shown().includes("Train museums") && shown().includes("Amtrak with kids") && !/Christmas trains/.test(shown()), shown().slice(0, 600));
const type = async (q) => { inp.value = q; inp.dispatchEvent(new w.Event("input")); await wait(450); return [...list.querySelectorAll('[role="option"]')]; };
for (const q of ["denver", "chicago", "train rides", "santa chicago", "decorations"]) { const o = await type(q); clean("“" + q + "”", q); assert.ok(o.every((x) => /^(museum|museum_answer|book|page|all|gifts)$/.test(x.getAttribute("data-t"))), q + ": " + o.map((x) => x.getAttribute("data-t"))); }
{ const o = await type("denver"); assert.equal(o[0].getAttribute("data-t"), "museum", "train museums come first"); assert.match(list.textContent, /Train museums near Denver, CO/); assert.match(list.textContent, /Train Experiences to Book near Denver, CO/);
  const all = o[o.length - 1]; assert.equal(all.getAttribute("data-t"), "all"); assert.equal(all.getAttribute("href"), "/train-museums?q=denver"); assert.match(all.textContent, /^Search all 650 train museums for “denver”/); }
{ const o = await type("gifts"); const g = o.find((x) => x.getAttribute("data-t") === "gifts"); assert.equal(g.getAttribute("href"), "/best-train-gifts-for-kids"); assert.match(g.textContent, /^Train gifts for kids/); }
{ J.zzzzqq.xt = []; await type("zzzzq"); await type("zzzzqq"); assert.match(list.textContent, /No quick matches for “zzzzqq”\. Try a city, a ZIP code or the name of a museum or railroad\./); clean("no matches", "zzzzqq"); assert.match(doc.querySelector(".s-af").textContent, /Also send me train ideas for my area/); assert.equal(doc.getElementById("rtt-ss-aw").placeholder, "For example: a steam train ride near Fort Worth"); }
assert.ok(root.querySelector(".s-fl").hidden, "the event filters stay away");
w.close(); log("search without Christmas ok"); process.exit(0);
