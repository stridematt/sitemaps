// new mexico this-weekend page (wk-cities/new-mexico-nm.js, Dec 10 2026, state autopilot). Run: node test/wk-city-new-mexico-nm.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-07:00", rows[rows.length - 1][0], zip, town, "NM"];
const EV = [
  ev("a", "50th-annual-las-posadas-on-the-santa-fe-plaza-nm", "50th Annual Las Posadas on the Santa Fe Plaza", [["2026-12-13", "17:30", "19:00"]], false, "Sunday, December 13, 2026, 5:30 to 7 pm", "87501", "Santa Fe"),
  ev("b", "christmas-on-the-pecos-boat-tours-carlsbad-nm", "Christmas on the Pecos Boat Tours in Carlsbad", [["2026-12-12", "18:00", "21:30"], ["2026-12-13", "18:00", "21:30"]], false, "Nightly through December 31, 2026 (closed December 24)", "88220", "Carlsbad"),
  ev("c", "luminaria-walk-at-north-mesa-stables-los-alamos-nm", "Luminaria Walk at North Mesa Stables in Los Alamos", [["2026-12-12", "17:00", "20:00"]], true, "Saturday, December 12, 2026, 5 to 8 pm", "87544", "Los Alamos"),
  ev("d", "skate-dona-ana-las-cruces-nm", "Skate Dona Ana in Las Cruces", [["2026-11-20", "", "", "2027-02-15"]], false, "November 20, 2026 to February 15, 2027", "88005", "Las Cruces"),
];
const BASE = "/christmas-events/new-mexico-nm";
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.placeWord, "state");
assert.ok(C.poolTop === 50 && C.pool.length === 1 && C.pool.includes("/christmas-events/albuquerque-nm"), "state pool: the Albuquerque guide, capped");
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("87124", "Rio Rancho"), "The Albuquerque area");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead " + dsc);
assert.ok(!/Virginia|Oklahoma|Mississippi|, OK\b|, TX\b/.test(p), "nothing from another state");
console.log("ok   New Mexico this-weekend page");
