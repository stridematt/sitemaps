// Dec 30 2026 (Matt: "for site wide search i would like to remove the limits on search completely"). Five different
// searches in a row, in a browser, with real results: no wall, no countdown, nothing counted.
import assert from "node:assert/strict"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import { DatabaseSync } from "node:sqlite"; import { createRequire } from "node:module";
import { siteSearchJson, SS_JS, SS_LOADER, SS_PAYWALL_ON } from "../src/sitesearch.js";
const rd = (p) => fs.readFileSync(new URL(p, import.meta.url)), liveAll = JSON.parse(rd("../../tools/truth/live.json"));
const d = new DatabaseSync(":memory:"); d.exec(gunzipSync(rd("../../tools/museum-db/out/museums.sql.gz")).toString());
const CITY = { denver: [39.74, -104.99], chicago: [41.88, -87.63], "santa-fe": [35.69, -105.94], "new-york": [40.71, -74.0], boston: [42.36, -71.06], "san-diego": [32.72, -117.16], "kansas-city": [39.1, -94.58], austin: [30.27, -97.74], strasburg: [39.98, -76.18] }, log = console.log; console.log = (...a) => { if (!/^ss |^viator|^near/.test(String(a[0]))) log(...a); };
const mk = (mode) => { let n = 0; const run = (sql, b) => { if (!/\bmu_/.test(sql)) return { results: [] }; n++; if (mode === "down") throw new Error("D1_ERROR"); if (mode === "empty") return { results: [] }; return { results: d.prepare(sql).all(...b) }; };
  const st = (sql, b = []) => ({ bind: (...x) => st(sql, x), all: async () => { if (mode === "lag") await new Promise((r) => setTimeout(r, 100)); if (mode === "slow" && /\bmu_/.test(sql)) await new Promise((r) => setTimeout(r, 3000)); return run(sql, b); }, first: async () => { const k = Object.keys(CITY).find((c) => JSON.stringify(b).includes(c)); return k ? { lat: CITY[k][0], lng: CITY[k][1] } : null; } }); return { prepare: (s) => st(s), count: () => n }; };
globalThis.caches = { default: { match: async () => null, put: async (k, r) => { mk.cc = r.headers.get("cache-control"); } } };
const geo = async (sh) => { try { return JSON.parse(rd(`../../tools/geo/us/${sh}.json`)); } catch (e) { return {}; } };
const S = (q, db = good, cf = {}) => { const r = new Request("https://www.rallytakesthetrain.com/rtt/search.json?" + (cf.near ? "near=1&" : "") + "q=" + encodeURIComponent(q)); if (cf.latitude) Object.defineProperty(r, "cf", { value: cf }); return siteSearchJson(r, { EVENTS_DB: db }, { waitUntil() {} }, { getLive: async () => liveAll, loadMoves: async () => ({ at: 1, to: new Map() }), getServices: async () => null, geo }); };
const good = mk("ok"), first = (r) => r.mu[0] && r.mu[0].u;

// ---- in a browser: five different searches in a row ----
const { JSDOM } = createRequire(import.meta.url)("jsdom"), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const QS = ["santa chicago", "santa boston", "christmas lights denver", "santa new york city", "steam train museum"], J = {}; for (const q of QS) J[q] = await S(q);
assert.ok(QS.every((q) => (J[q].g || []).length + (J[q].ev || []).length + (J[q].tr || []).length + (J[q].mu || []).length > 0), "each of these has real results");
async function five(js) {
  const w = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body><header id="header"><div class="header-display-desktop"><div class="header-actions header-actions--right"></div></div></header>${SS_LOADER}</body></html>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true }).window, doc = w.document, asked = [];
  w.matchMedia = () => ({ matches: false });
  w.fetch = (u) => { u = String(u); asked.push(u); if (/\/rtt\/pass/.test(u)) return Promise.resolve({ ok: true, json: async () => ({ member: false }) }); const q = decodeURIComponent((/[?&]q=([^&]*)/.exec(u) || [])[1] || "").replace(/\+/g, " "); return Promise.resolve({ ok: true, json: async () => J[q] || { ok: 1, g: [], ev: [], tr: [], ch: [], ex: [], xt: [], pg: [], mu: [] } }); };
  const ap = doc.head.appendChild.bind(doc.head); doc.head.appendChild = (el) => { if (el.tagName === "SCRIPT" && /\/rtt\/ss\./.test(el.src)) { w.eval(js); setTimeout(() => el.onload && el.onload(), 0); return el; } return ap(el); };
  await wait(20); doc.querySelector(".rtt-ss-btn").click(); await wait(60); const inp = doc.getElementById("rtt-ss-q"), list = doc.getElementById("rtt-ss-l"), seen = [];
  for (const q of QS) { inp.value = q; inp.dispatchEvent(new w.Event("input")); await wait(1900); seen.push({ q, wall: !!list.querySelector(".s-pw"), line: (list.querySelector(".s-left") || {}).textContent || "", rows: list.querySelectorAll('[role="option"]').length }); }
  let used = null; try { used = JSON.parse(w.localStorage.getItem("rtt_ss_used")); } catch (e) { }
  w.close(); return { seen, pass: asked.filter((u) => /\/rtt\/pass/.test(u)).length, used };
}
assert.equal(SS_PAYWALL_ON, false, "Dec 30 2026, Matt: remove the limits on search completely");
assert.ok(/\bPW=0\b/.test(SS_JS), "the sheet is built with the limit off");
const free = await five(SS_JS);
assert.ok(free.seen.every((s) => !s.wall && s.rows > 0), "every search shows its results: " + JSON.stringify(free.seen));
assert.ok(free.seen.every((s) => s.line === ""), "no line counting searches down");
assert.equal(free.pass, 0, "nobody is asked whether they hold a pass"); assert.equal(free.used, null, "and nothing is counted in the browser");
// the same five with the limit switched back on stop at the wall, so the check above is a real one
const walled = await five(SS_JS.replace(/\bPW=0\b/, "PW=1"));
assert.ok(walled.seen.some((s) => s.wall), "with the limit on, the wall comes up: " + JSON.stringify(walled.seen)); assert.ok(walled.seen.some((s) => /remaining/.test(s.line)));
console.log("search without limits ok"); process.exit(0);
