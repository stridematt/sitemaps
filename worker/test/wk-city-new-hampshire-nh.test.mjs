// New Hampshire this-weekend page (wk-cities/new-hampshire-nh.js, Dec 10 2026, state autopilot; docs/new-hampshire-regions.md).
// Run: node test/wk-city-new-hampshire-nh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NH"];
const EV = [ev("a", "astronaut-santa-day-concord-nh", "Astronaut Santa Day in Concord", [["2026-12-13", "11:00", "16:00"]], false, "Sunday, December 13, 2026, 11 am to 4 pm", "03301", "Concord"),
  ev("b", "gift-of-lights-loudon-nh", "Gift of Lights in Loudon", [["2026-11-26", "16:30", "", "2027-01-03"]], false, "Nightly to January 3, 2027, from 4:30 pm", "03307", "Loudon"),
  ev("c", "inn-to-inn-cookie-tour-jackson-nh", "Inn to Inn Cookie Tour in Jackson", [["2026-12-12", "11:00", "15:00"], ["2026-12-13", "11:00", "15:00"]], false, "Sat Dec 12 and Sun Dec 13, 11 am to 3 pm", "03846", "Jackson"),
  ev("d", "family-polar-express-party-manchester-nh", "Family Polar Express Party in Manchester", [["2026-12-12", "10:00", "11:00"]], false, "Saturday, December 12, 2026, 10 to 11 am", "03104", "Manchester"),
  ev("e", "36th-annual-gingerbread-house-contest-portsmouth-nh", "36th Annual Gingerbread House Contest in Portsmouth", [["2026-11-27", "10:00", "", "2026-12-30"]], true, "To December 30, 2026", "03801", "Portsmouth")];
const BASE = "/christmas-events/new-hampshire-nh";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("03846", "Jackson"), "White Mountains");
assert.equal(C.areas("03038", "Derry"), "Nashua and Derry");
assert.equal(C.areas("03801", "Portsmouth"), "Seacoast");
assert.equal(C.pool, undefined, "no other New Hampshire guide to pool");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Utah|, VA\b|, UT\b/.test(p), "nothing from another state");
console.log("ok   New Hampshire this-weekend page");
