// Hawaii this-weekend page (wk-cities/hawaii-hi.js, Dec 10 2026, state autopilot; docs/hawaii-regions.md).
// Run: node test/wk-city-hawaii-hi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/hawaii-hi";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-10:00", rows[rows.length - 1][0], zip, town, "HI"];
const EV = [
  ev("a", "photos-with-santa-at-battleship-missouri-memorial-honolulu-hi", "Photos with Santa at Battleship Missouri Memorial in Honolulu", [["2026-12-12", "08:00", "11:00"]], false, "Saturdays December 12 and 19, 2026, 8 to 11 am", "96818", "Honolulu"),
  ev("b", "aiea-christmas-parade-and-family-fun-fair-hi", "Aiea Christmas Parade and Family Fun Fair", [["2026-12-12", "09:00", ""]], false, "Saturday, December 12, 2026, 9 am", "96701", "Aiea"),
  ev("c", "kailua-village-christmas-parade-kailua-kona-hi", "Kailua Village Christmas Parade in Kailua-Kona", [["2026-12-12", "17:30", ""]], false, "Saturday, December 12, 2026, 5:30 pm", "96740", "Kailua-Kona"),
  ev("d", "surf-santa-at-haleiwa-store-lots-hi", "Surf Santa at Haleiwa Store Lots", [["2026-12-13", "12:00", "14:00"]], true, "Sunday, December 13, 2026, noon to 2 pm", "96712", "Haleiwa"),
];
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("96740", "Kailua-Kona"), "Kona and Kauai", "Kailua-Kona is not Windward Oahu");
assert.equal(C.areas("96796", "Waimea"), "Kona and Kauai");
assert.equal(C.areas("96744", "Kaneohe"), "East Honolulu and Windward Oahu");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Alaska|, AK\b|, VA\b/.test(p), "nothing from another state");
assert.ok(!C.pool, "one guide in Hawaii: a plain weekend page");
console.log("ok   Hawaii this-weekend page");
