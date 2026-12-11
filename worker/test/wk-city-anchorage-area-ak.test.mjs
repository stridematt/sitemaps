// Anchorage, Eagle River and Girdwood this-weekend page (wk-cities/anchorage-area-ak.js, Dec 10 2026, Alaska pass 2;
// docs/alaska-regions.md). Run: node test/wk-city-anchorage-area-ak.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/anchorage-area-ak";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-09:00", rows[rows.length - 1][0], zip, town, "AK"];
const EV = [ev("a", "nordic-noel-market-girdwood-ak", "Nordic Noel Market in Girdwood", [["2026-12-13", "11:00", "17:00"]], true, "Sunday, December 13, 2026, 11 am to 5 pm", "99587", "Girdwood"),
  ev("b", "brighter-winter-nights-anchorage-ak", "Brighter Winter Nights in Anchorage", [["2026-12-12", "17:00", "20:00"], ["2026-12-13", "17:00", "20:00"]], false, "Dec 3, 2026 to Jan 31, 2027", "99504", "Anchorage"),
  ev("c", "christmas-for-the-animals-artisans-bazaar-anchorage-ak", "Christmas for the Animals + Artisans Bazaar in Anchorage", [["2026-12-13", "10:00", "20:00"]], false, "Sunday, December 13, 2026, 10 am to 8 pm", "99507", "Anchorage"),
  ev("d", "ice-lantern-making-at-eagle-river-nature-center-ak", "Ice Lantern Making at Eagle River Nature Center", [["2026-12-12", "13:00", "15:00"]], true, "Saturday, December 12, 2026, 1 to 3 pm", "99577", "Eagle River")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("99587", "Girdwood"), "Girdwood and Alyeska");
assert.equal(C.areas("99577", "Eagle River"), "Eagle River");
assert.equal(C.areas("99501", "Anchorage"), "Anchorage");
assert.equal(C.placeWord, "region");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Anchorage, Eagle River and Girdwood Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
assert.ok(!/Virginia|Hawaii|, HI\b|, VA\b/.test(p), "nothing from another state");
console.log("ok   " + C.inName + " this-weekend page");
