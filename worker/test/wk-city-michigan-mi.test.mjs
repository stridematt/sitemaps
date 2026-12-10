// Michigan this-weekend page (wk-cities/michigan-mi.js, Dec 10 2026, state autopilot pass 2). Run: node test/wk-city-michigan-mi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/michigan-mi";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "MI"];
const EV = [ev("a", "winter-wonderland-at-gilmore-car-museum-hickory-corners-mi", "Gilmore Car Museum Winter Wonderland in Hickory Corners", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Select nights to January 3, 2027", "49060", "Hickory Corners"),
  ev("b", "christmas-at-crossroads-holiday-magic-flint-mi", "Christmas at Crossroads Village in Flint", [["2026-12-12", "16:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], false, "Select nights to December 27, 2026", "48506", "Flint"),
  ev("c", "merry-mile-drive-through-lights-marshall-mi", "Merry Mile Drive Through Lights in Marshall", [["2026-12-12", "17:30", "21:00"], ["2026-12-13", "17:30", "21:00"]], false, "Thursday to Sunday to December 20, 2026", "49068", "Marshall"),
  ev("d", "an-old-fashioned-christmas-hartland-mi", "An Old Fashioned Christmas in Hartland", [["2026-12-12", "11:00", "14:00"]], false, "Saturday, December 12, 2026", "48353", "Hartland"),
  ev("e", "battle-creek-winter-wanderland-mi", "Battle Creek Winter Wanderland", [["2026-12-12", "14:00", "20:00"]], false, "Saturday, December 12, 2026", "49017", "Battle Creek")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("48506", "Flint"), "Flint and Frankenmuth");
assert.equal(C.areas("49068", "Marshall"), "Kalamazoo and Battle Creek");
assert.equal(C.areas("48353", "Hartland"), "Livingston County");
assert.equal(C.areas("48161", "Monroe"), "Monroe");
assert.equal(C.areas("48307", "Rochester"), "Metro Detroit");
assert.equal(C.areas("48912", "Lansing"), "Lansing and West Michigan");
assert.equal(C.order[C.order.length - 1], "Around Michigan", "fallback area last");
assert.ok(C.poolTop === 50 && C.pool.length === 5 && C.pool.includes("/christmas-events/oakland-macomb-mi") && C.pool.includes("/christmas-events/wayne-county-mi") && C.wkLeave.bases.includes("/christmas-events/grand-rapids-mi"), "state pool (three city guides and the two metro Detroit regions), capped, Detroit, Grand Rapids and Lansing left to their own weekend pages");
assert.ok(C.wkLeave.ids.test("ev-comstock-park-christmas-lite-show-drive-thru-in-comstock") && !C.wkLeave.ids.test("ev-flint-christmas-at-crossroads-village-in-flint"), "wkLeave ids");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
