// New York State this-weekend page (wk-cities/new-york-state-ny.js, Dec 10 2026, New York pass 2). Run: node test/wk-city-new-york-state-ny.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/new-york-state-ny";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NY"];
const EV = [ev("a", "christmas-village-at-cider-mill-market-endicott-ny", "Christmas Village at Cider Mill in Endicott", [["2026-12-12", "10:00", "20:00"], ["2026-12-13", "11:00", "18:00"]], false, "Fridays to Sundays through December 20, 2026", "13760", "Endicott"),
  ev("b", "bright-nights-at-the-utica-zoo-ny", "Bright Nights at the Utica Zoo", [["2026-12-12", "17:00", "20:00"]], false, "Thursday to Saturday evenings through December 19, 2026, 5 to 8 pm", "13501", "Utica"),
  ev("c", "story-time-with-santa-rochester-ny", "Story Time With Santa in Rochester", [["2026-12-12", "09:30", ""]], false, "Saturdays December 12 and 19 and Sunday December 20, 2026, 9:30 am", "14614", "Rochester"),
  ev("d", "festival-of-trees-schenectady-ny", "Festival of Trees in Schenectady", [["2026-12-12", "10:00", "16:30"], ["2026-12-13", "10:00", "16:30"]], false, "Daily through December 27, 2026, 10 am to 4:30 pm", "12305", "Schenectady"),
  ev("e", "winter-wonderland-binghamton-ny", "Winter Wonderland in Binghamton", [["2026-12-12", "15:30", ""]], false, "Saturday, December 12, 2026, 3:30 pm", "13901", "Binghamton")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("14623", "Henrietta"), "Rochester");
assert.equal(C.areas("12866", "Saratoga Springs"), "Albany and the Hudson Valley");
assert.equal(C.areas("13440", "Rome"), "Utica and the Mohawk Valley");
assert.equal(C.areas("14901", "Elmira"), "Binghamton and the Southern Tier");
assert.equal(C.areas("13088", "Liverpool"), "Syracuse");
assert.equal(C.areas("11793", "Wantagh"), "New York City and Nearby");
assert.ok(C.poolTop === 50 && C.pool.length === 7 && C.pool.includes("/christmas-events/capital-region-ny") && C.pool.includes("/christmas-events/syracuse-ny") && C.pool.includes("/christmas-events/long-island-ny") && C.wkLeave.bases.includes("/christmas-events/new-york-ny"), "state pool (every New York guide), capped, New York City and Buffalo left to their own weekend pages");
assert.ok(C.wkLeave.ids.test("ev-buffalo-poinsettias-after-dark") && !C.wkLeave.ids.test("ev-utica-bright-nights-at-the-utica-zoo"), "wkLeave ids");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
