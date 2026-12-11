// Alaska this-weekend page (wk-cities/alaska-ak.js, Dec 10 2026, state autopilot; docs/alaska-regions.md).
// Run: node test/wk-city-alaska-ak.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/alaska-ak";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-09:00", rows[rows.length - 1][0], zip, town, "AK"];
const EV = [
  ev("a", "winter-solstice-festival-fairbanks-ak", "Winter Solstice Festival in Fairbanks", [["2026-12-11", "", ""], ["2026-12-12", "", ""], ["2026-12-13", "", ""]], true, "December 11 to 19, 2026", "99701", "Fairbanks"),
  ev("b", "colony-christmas-parade-of-lights-palmer-ak", "Colony Christmas Parade of Lights in Palmer", [["2026-12-12", "17:00", ""]], false, "Saturday, December 12, 2026, 5 pm", "99645", "Palmer"),
  ev("c", "bright-up-the-night-palmer-ak", "Bright Up the Night in Palmer", [["2026-12-11", "17:00", "21:00"], ["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Nightly to January 2, 2027, 5 to 9 pm", "99645", "Palmer"),
  ev("d", "christmas-for-the-animals-artisans-bazaar-anchorage-ak", "Christmas for the Animals + Artisans Bazaar in Anchorage", [["2026-12-13", "10:00", "20:00"]], false, "Sunday, December 13, 2026, 10 am to 8 pm", "99507", "Anchorage"),
];
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("99705", "North Pole"), "Fairbanks and North Pole");
assert.equal(C.areas("99587", "Girdwood"), "Girdwood and Seward");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Hawaii|, HI\b|, VA\b/.test(p), "nothing from another state");
assert.ok(C.poolTop === 50 && C.pool.length === 1 && C.pool[0] === "/christmas-events/anchorage-area-ak", "state pool takes in the Anchorage guide, capped at 50");
console.log("ok   Alaska this-weekend page");
