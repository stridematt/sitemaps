// Idaho this-weekend page (wk-cities/idaho-id.js, Dec 10 2026, state autopilot; docs/idaho-regions.md). Since Idaho pass 2
// (Dec 10 2026) it pools the Boise and Treasure Valley guide. Run: node test/wk-city-idaho-id.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-07:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "ID"];
const EV = [ev("a", "journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id", "Journey to the North Pole Holiday Light Show Cruise in Coeur d’Alene", [["2026-12-12", "16:30", ""], ["2026-12-13", "16:30", ""]], false, "Daily to December 31, 2026", "83814", "Coeur d’Alene", "-08:00"),
  ev("b", "white-christmas-at-the-palace-theatre-chubbuck-id", "White Christmas at the Palace Theatre in Chubbuck", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "17:00", "20:00"]], false, "To December 23, 2026", "83202", "Chubbuck"),
  ev("c", "childrens-winterland-festival-meridian-id", "Children’s Winterland Festival in Meridian", [["2026-12-12", "10:00", "14:00"]], true, "Saturday, December 12, 2026, 10 am to 2 pm", "83642", "Meridian"),
  ev("d", "lava-lights-winter-nights-lava-hot-springs-id", "Lava Lights Winter Nights in Lava Hot Springs", [["2026-12-12", "12:00", "19:00"]], false, "Saturday, December 12, 2026, noon to 7 pm", "83246", "Lava Hot Springs")];
const BASE = "/christmas-events/idaho-id";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("83854", "Post Falls"), "North Idaho");
assert.equal(C.areas("83201", "Pocatello"), "Eastern Idaho");
assert.equal(C.placeWord, "state");
assert.ok(C.poolTop === 50 && C.pool.length === 1 && C.pool[0] === "/christmas-events/treasure-valley-id", "state pool takes in the Boise guide, capped at 50");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Jakarta|Indonesia|Nevada|, NV\b|, UT\b/.test(p), "nothing from another state or Indonesia");
console.log("ok   Idaho this-weekend page");
