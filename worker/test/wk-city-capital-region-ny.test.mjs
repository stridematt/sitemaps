// Albany and the Capital Region this-weekend page (wk-cities/capital-region-ny.js, Dec 10 2026, New York pass 3;
// docs/new-york-regions.md). Run: node test/wk-city-capital-region-ny.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/capital-region-ny";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NY"];
const EV = [ev("a", "a-very-fairy-christmas-village-albany-ny", "A Very Fairy Christmas Village in Altamont", [["2026-12-12", "14:00", "20:00"]], true, "Saturday, December 12, 2026, 2 to 8 pm", "12009", "Altamont"),
  ev("b", "festival-of-trees-schenectady-ny", "Festival of Trees in Schenectady", [["2026-12-12", "10:00", "16:30"], ["2026-12-13", "10:00", "16:30"]], false, "Daily to December 27, 2026, 10 am to 4:30 pm", "12305", "Schenectady"),
  ev("c", "saratoga-springs-youth-ballet-presents-the-nutcracker-ny", "Saratoga Springs Youth Ballet Presents The Nutcracker", [["2026-12-13", "13:00", "14:00"]], false, "Sunday, December 13, 2026, 1 to 2 pm", "12866", "Saratoga Springs"),
  ev("d", "concert-clifton-park-senior-chorus-ny", "Concert: Clifton Park Senior Chorus", [["2026-12-13", "14:00", "15:00"]], true, "Sunday, December 13, 2026, 2 to 3 pm", "12065", "Clifton Park")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("12866", "Saratoga Springs"), "Saratoga Springs and Clifton Park");
assert.equal(C.areas("12305", "Schenectady"), "Schenectady");
assert.equal(C.areas("12207", "Albany"), "Albany and Altamont");
assert.equal(C.placeWord, "region");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Albany and the Capital Region Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
assert.ok(!/Oregon|New Albany|, OR\b|, OH\b|Virginia/.test(p), "nothing from another state's Albany");
console.log("ok   " + C.inName + " this-weekend page");
