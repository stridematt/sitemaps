// Vermont this-weekend page (wk-cities/vermont-vt.js, Dec 10 2026, state autopilot; docs/vermont-regions.md).
// Run: node test/wk-city-vermont-vt.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "VT"];
const EV = [ev("a", "woodstock-wassail-weekend-vt", "Woodstock Wassail Weekend", [["2026-12-11", "", ""], ["2026-12-12", "10:00", ""], ["2026-12-13", "", ""]], false, "December 11 to 13, 2026", "05091", "Woodstock"),
  ev("c", "cozy-up-at-khl-montpelier-vt", "Cozy Up at KHL in Montpelier", [["2026-12-13", "10:30", "12:00"]], false, "Saturday morning", "05602", "Montpelier")];
const BASE = "/christmas-events/vermont-vt";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("05641", "Barre"), "Central Vermont");
assert.equal(C.areas("05401", "Burlington"), "Burlington and the north");
assert.equal(C.pool, undefined, "no other Vermont guide to pool");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|, VA\b|, NH\b/.test(p), "nothing from another state");
assert.ok(M.RTT_NOINDEX.has("/christmas-events/woodstock-wassail-weekend-vt") && M.RTT_NOINDEX.has("/christmas-events/winter-celebration-on-the-farm-billings-farm-woodstock-vt"), "the new event pages stay noindex");
console.log("ok   Vermont this-weekend page");
