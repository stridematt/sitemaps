// Dayton and the Miami Valley this-weekend page (wk-cities/dayton-area-oh.js, Dec 10 2026, Ohio pass 2). Run: node test/wk-city-dayton-area-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/dayton-area-oh";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "OH"];
const EV = [ev("a", "legendary-lights-of-historic-clifton-mill-clifton-oh", "Legendary Lights of Historic Clifton Mill", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "Nightly through December 30, 2026", "45316", "Clifton"),
  ev("b", "a-carillon-christmas-dayton-oh", "A Carillon Christmas at Carillon Historical Park", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "21:00"]], false, "Nightly through December 30, 2026", "45409", "Dayton"),
  ev("c", "woodland-lights-at-countryside-park-dayton-oh", "Woodland Lights at Countryside Park in Dayton", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], true, "December 11 to 13 and 18 to 23, 2026", "45458", "Dayton"),
  ev("d", "dayton-holiday-festival-santa-saturdays-dayton-oh", "Dayton Holiday Festival Santa Saturdays at the Dayton Arcade", [["2026-12-12", "10:00", "12:00"]], true, "Saturdays, December 12 and 19, 2026", "45402", "Dayton"),
  ev("e", "free-holiday-film-the-grinch-sidney-oh", "Free Holiday Film: The Grinch in Sidney", [["2026-12-12", "14:00", "17:00"]], true, "Saturday, December 12, 2026", "45365", "Sidney")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("45458", "Dayton"), "Kettering, Centerville and Washington Township", "Woodland Lights (Countryside Park) by ZIP");
assert.equal(C.areas("45316", "Clifton"), "Beavercreek, Fairborn and Clifton");
assert.equal(C.areas("45365", "Sidney"), "Huber Heights to Sidney");
assert.equal(C.areas("45409", "Dayton"), "Downtown Dayton and the city");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Dayton and the Miami Valley Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
