// ohio this-weekend page (wk-cities/ohio-oh.js, Dec 10 2026, state autopilot). Run: node test/wk-city-ohio-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/ohio-oh";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "OH"];
const EV = [ev("a", "christmas-at-kingwood-mansfield-oh", "Christmas at Kingwood in Mansfield", [["2026-12-12", "16:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], false, "Most evenings through December 30, 2026", "44906", "Mansfield"),
  ev("b", "lights-before-christmas-toledo-oh", "Lights Before Christmas in Toledo", [["2026-12-12", "15:00", "21:00"], ["2026-12-13", "15:00", "21:00"]], false, "Nightly through December 31, 2026", "43614", "Toledo"),
  ev("c", "woodland-lights-at-countryside-park-dayton-oh", "Woodland Lights at Countryside Park in Dayton", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], true, "December 11 to 13 and 18 to 23, 2026", "45458", "Dayton"),
  ev("e", "memories-of-christmas-past-youngstown-oh", "Memories of Christmas Past in Youngstown", [["2026-12-12", "12:00", "19:00"], ["2026-12-13", "12:00", "16:00"]], false, "Tuesday to Sunday through December 31, 2026", "44502", "Youngstown"),
  ev("d", "the-nativity-story-at-century-village-museum-burton-oh", "The Nativity Story at Century Village Museum in Burton", [["2026-12-12", "18:00", "18:45"], ["2026-12-13", "17:00", "17:45"]], false, "December 11 to 13, 2026", "44021", "Burton")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("43537", "Maumee"), "Toledo and Northwest Ohio");
assert.equal(C.areas("45429", "Kettering"), "Dayton and the Miami Valley");
assert.equal(C.areas("44906", "Mansfield"), "Northeast Ohio");
assert.equal(C.areas("45750", "Marietta"), "Central and Southern Ohio");
assert.ok(C.poolTop === 50 && C.pool.length === 6 && C.pool.includes("/christmas-events/dayton-area-oh") && C.pool.includes("/christmas-events/toledo-area-oh") && C.wkLeave.bases.includes("/christmas-events/columbus-oh"), "state pool (four city guides and the Dayton and Toledo regions), capped, Columbus, Cincinnati and Akron left to their own weekend pages");
assert.ok(C.wkLeave.ids.test("ev-powell-wildlights-in-powell") && !C.wkLeave.ids.test("ev-toledo-lights-before-christmas"), "wkLeave ids");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
