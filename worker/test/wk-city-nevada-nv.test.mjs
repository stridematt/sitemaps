// Nevada this-weekend page (wk-cities/nevada-nv.js, Dec 10 2026, state autopilot; docs/nevada-regions.md).
// Run: node test/wk-city-nevada-nv.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-08:00", rows[rows.length - 1][0], zip, town, "NV"];
const EV = [ev("a", "christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv", "Christmas at the Farm at Moapa Valley Corn Maze in Logandale", [["2026-12-11", "16:00", "21:00"], ["2026-12-12", "16:00", "21:00"]], false, "Fridays and Saturdays to December 19, 2026, 4 to 9 pm", "89021", "Logandale"),
  ev("b", "33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv", "33rd Annual Holiday Cactus Garden Lights at Ethel M Chocolates in Henderson", [["2026-11-05", "17:00", "22:00", "2026-12-23"]], false, "Nightly Nov 5 to Jan 3, 5 to 10 pm", "89014", "Henderson"),
  ev("c", "santa-at-the-village-at-lake-las-vegas-henderson-nv", "Santa at the Village at Lake Las Vegas in Henderson", [["2026-12-12", "16:00", "19:00"]], true, "Saturday, December 12, 2026, 4 to 7 pm", "89011", "Henderson"),
  ev("d", "santa-train-carson-city-nv", "Santa Train in Carson City", [["2026-12-12", "10:00", "15:00"], ["2026-12-13", "10:00", "15:00"]], false, "Sat and Sun, Dec 12 and 13, every 30 minutes from 10 am to 3 pm", "89701", "Carson City")];
const BASE = "/christmas-events/nevada-nv";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("89030", "North Las Vegas"), "Las Vegas Valley");
assert.equal(C.areas("89027", "Mesquite"), "Mesquite and Moapa Valley");
assert.equal(C.poolTop, 50);
assert.deepEqual(C.pool, ["/christmas-events/las-vegas-nv", "/christmas-events/reno-nv"]);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Arizona|, AZ\b|, UT\b/.test(p), "nothing from another state");
console.log("ok   Nevada this-weekend page");
