// Toledo and Northwest Ohio this-weekend page (wk-cities/toledo-area-oh.js, Dec 10 2026, Ohio pass 2). Run: node test/wk-city-toledo-area-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/toledo-area-oh";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "OH"];
const EV = [ev("a", "holidays-at-the-manor-house-toledo-oh", "Holidays at the Manor House at Wildwood Preserve", [["2026-12-12", "10:00", "20:00"], ["2026-12-13", "10:00", "20:00"]], true, "Through Sunday, December 13, 2026", "43615", "Toledo"),
  ev("b", "lights-before-christmas-toledo-oh", "Lights Before Christmas in Toledo", [["2026-12-12", "15:00", "21:00"], ["2026-12-13", "15:00", "21:00"]], false, "Nightly through December 31, 2026", "43614", "Toledo"),
  ev("c", "handmade-holiday-cards-maumee-oh", "Handmade Holiday Cards in Maumee", [["2026-12-12", "10:00", "11:00"]], true, "Saturday, December 12, 2026", "43537", "Maumee"),
  ev("d", "merry-and-bright-holiday-nights-at-sauder-village-archbold-oh", "Merry and Bright Holiday Nights at Sauder Village", [["2026-12-12", "18:00", "21:00"]], false, "Saturday, December 12, 2026", "43502", "Archbold"),
  ev("e", "donuts-with-santa-findlay-oh", "Donuts with Santa in Findlay", [["2026-12-12", "08:00", "12:00"]], false, "Saturday, December 12, 2026", "45840", "Findlay")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("43537", "Maumee"), "Toledo, Maumee and Perrysburg");
assert.equal(C.areas("45840", "Findlay"), "Findlay and the south");
assert.equal(C.areas("43502", "Archbold"), "Archbold and the west");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Toledo and Northwest Ohio Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
