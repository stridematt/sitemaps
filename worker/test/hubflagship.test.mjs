// The hub finder links moved city pages at their new address and lists every flagship city under "Near you".
import assert from "node:assert/strict";
import { hubFlagshipData, hubFlagshipJs, EXT_PAGES } from "../src/index.js";
const mv = { to: new Map([["/christmas-events/chicago-il", "/illinois-events/chicago/best-christmas-activities"], ["/christmas-events/new-york-ny", "/new-york-events/new-york-city/best-christmas-activities"]]) };
const D = hubFlagshipData({ c: [], p: [] }, mv);
assert.equal(D.mv["chicago-il"], "/illinois-events/chicago/best-christmas-activities");
assert.ok(D.fx.includes("/california-events/los-angeles/best-christmas-activities"));
assert.equal(D.fx.length, EXT_PAGES.size);
const src = "p.page = pick(p.pages); p.url = BASE + p.page.s;\nesc(pg ? BASE + pg.s : p.url)\nt2 = gc.list.slice().sort(function (a, b) { return (b.flag || 0) - (a.flag || 0) || b.n - a.n || byName(a, b); }).slice(0, 2);";
const js = hubFlagshipJs(src);
assert.ok(!js.includes("p.url = BASE + p.page.s;") && js.includes("D.mv[p.page.s]") && js.includes("D.mv[pg.s]") && js.includes("Math.max(2, fxn)"));
// run the patched lines: three US flagships beat bigger plain cities; links are the new addresses
const BASE = "/christmas-events/", byName = (a, b) => a.name.localeCompare(b.name);
const pick = (x) => x[0];
const mk = (name, s, n, flag) => { const p = { name, pages: [{ s }], n, flag }; eval(js.split("\n")[0]); return p; };
const gc = { list: [mk("Houston", "houston-tx", 300), mk("New York City", "new-york-ny", 60, 1), mk("Los Angeles", "los-angeles-ca", 85), mk("Chicago", "chicago-il", 115), mk("Dallas", "dallas-tx", 200)] };
D.mv["los-angeles-ca"] = "/california-events/los-angeles/best-christmas-activities";
gc.list = gc.list.map((p) => mk(p.name, p.pages[0].s, p.n, p.flag));
let t2; eval(js.split("\n")[2]);
assert.deepEqual(t2.map((p) => p.name), ["New York City", "Chicago", "Los Angeles"]);
assert.ok(t2.every((p) => !p.url.startsWith("/christmas-events/")));
assert.equal(gc.list[0].url, "/christmas-events/houston-tx");
// a country with no flagship still gets its top two
const one = { list: [mk("A", "a", 5), mk("B", "b", 9), mk("C", "c", 1)] };
{ const gc = one; let t2; eval(js.split("\n")[2]); assert.deepEqual(t2.map((p) => p.name), ["B", "A"]); }
console.log("ok hub flagships\n1 passed");
