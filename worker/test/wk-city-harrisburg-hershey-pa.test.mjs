// Harrisburg, Hershey and York this-weekend page (wk-cities/harrisburg-hershey-pa.js, Dec 10 2026, Pennsylvania pass 2). Run: node test/wk-city-harrisburg-hershey-pa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/harrisburg-hershey-pa";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "PA"];
const EV = [ev("a", "festival-of-trees-at-fort-hunter-harrisburg-pa", "Festival of Trees at Fort Hunter in Harrisburg", [["2026-12-12", "12:30", "16:30"], ["2026-12-13", "12:30", "16:30"]], true, "Saturdays and Sundays, Nov 28 to Dec 20, 2026", "17110", "Harrisburg"),
  ev("b", "breakfast-with-santa-at-whitaker-center-harrisburg-pa", "Breakfast with Santa at Whitaker Center in Harrisburg", [["2026-12-12", "08:30", "11:00"]], false, "Saturday, December 12, 2026", "17101", "Harrisburg"),
  ev("c", "toy-train-exhibit-at-fort-hunter-harrisburg-pa", "Toy Train Exhibit at Fort Hunter in Harrisburg", [["2026-12-12", "12:30", "16:30"], ["2026-12-13", "12:30", "16:30"]], true, "Weekends to December 20, 2026", "17110", "Harrisburg"),
  ev("d", "calling-all-kids-crafty-christmas-creations-hershey-pa", "Calling All Kids. Crafty Christmas Creations in Hershey", [["2026-12-12", "09:30", "13:00"]], false, "Saturdays to December 26, 2026", "17033", "Hershey"),
  ev("e", "mrs-claus-returns-again-mechanicsburg-pa", "Mrs. Claus Returns Again in Mechanicsburg", [["2026-12-12", "12:00", "15:00"]], false, "Saturday, December 12, 2026", "17055", "Mechanicsburg")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("17033", "Hershey"), "Hershey");
assert.equal(C.areas("17055", "Mechanicsburg"), "The West Shore and Cumberland County");
assert.equal(C.areas("17331", "Hanover"), "York County");
assert.equal(C.areas("17110", "Harrisburg"), "Harrisburg and Dauphin County");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Harrisburg, Hershey and York Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
