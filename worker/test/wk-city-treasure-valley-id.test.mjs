// Boise and the Treasure Valley this-weekend page (wk-cities/treasure-valley-id.js, Dec 10 2026, Idaho pass 2;
// docs/idaho-regions.md). Run: node test/wk-city-treasure-valley-id.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/treasure-valley-id";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-07:00", rows[rows.length - 1][0], zip, town, "ID"];
const EV = [ev("a", "holidays-on-the-grove-boise-id", "Holidays on the Grove in Boise", [["2026-12-11", "16:00", "20:00"], ["2026-12-12", "16:00", "20:00"]], false, "Fridays and Saturdays to December 19, 2026", "83702", "Boise"),
  ev("b", "winter-garden-aglow-boise-id", "Winter Garden aGlow in Boise", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "17:00", "20:00"]], false, "Most evenings to December 30, 2026", "83712", "Boise"),
  ev("c", "childrens-winterland-festival-meridian-id", "Children’s Winterland Festival in Meridian", [["2026-12-12", "10:00", "14:00"]], true, "Saturday, December 12, 2026, 10 am to 2 pm", "83642", "Meridian"),
  ev("d", "mannheim-steamroller-christmas-nampa-id", "Mannheim Steamroller Christmas in Nampa", [["2026-12-13", "19:00", ""]], false, "Sunday, December 13, 2026, 7 pm", "83687", "Nampa")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("83605", "Caldwell"), "Nampa and Caldwell");
assert.equal(C.areas("83634", "Kuna"), "Meridian, Kuna and Eagle");
assert.equal(C.areas("83702", "Boise"), "Boise");
assert.equal(C.placeWord, "region");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Boise and the Treasure Valley Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
assert.ok(!/Jakarta|Indonesia|Nevada|, NV\b|, UT\b|Virginia/.test(p), "nothing from another state or Indonesia");
console.log("ok   " + C.inName + " this-weekend page");
