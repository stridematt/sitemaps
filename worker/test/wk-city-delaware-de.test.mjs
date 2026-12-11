// Delaware this-weekend page (wk-cities/delaware-de.js, Dec 10 2026, state autopilot; docs/delaware-regions.md).
// Run: node test/wk-city-delaware-de.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "DE"];
const EV = [ev("a", "yuletide-at-winterthur-de", "Yuletide at Winterthur", [["2026-11-21", "10:00", "", "2027-01-03"]], false, "Tuesday to Sunday to January 3, 2027, 10 am to 5 pm", "19735", "Winterthur"),
  ev("b", "gift-of-lights-at-dover-motor-speedway-de", "Gift of Lights at Dover Motor Speedway", [["2026-11-26", "17:00", "", "2027-01-03"]], false, "Nightly to January 3, 2027, from 5 pm", "19901", "Dover"),
  ev("c", "santa-claus-express-wilmington-de", "Santa Claus Express in Wilmington", [["2026-12-12", "12:30", ""], ["2026-12-13", "12:30", ""]], false, "Saturdays and Sundays to December 20, 2026", "19808", "Wilmington"),
  ev("d", "zoo-lights-and-christmas-nights-townsend-de", "Zoo Lights &amp; Christmas Nights in Townsend", [["2026-12-11", "17:30", "20:00"], ["2026-12-12", "17:30", "20:00"]], false, "Fridays and Saturdays to December 26, 2026", "19734", "Townsend"),
  ev("e", "storybook-time-at-historic-odessa-de", "Storybook Time at Historic Odessa", [["2026-12-19", "11:00", ""]], true, "Saturday, December 19, 2026, 11 am", "19730", "Odessa"),
  ev("f", "donuts-with-santa-camden-wyoming-de", "Donuts with Santa in Camden Wyoming", [["2026-12-12", "12:00", "14:50"]], false, "Saturday, December 12, 2026, noon to 2:50 pm", "19934", "Camden Wyoming")];
const BASE = "/christmas-events/delaware-de";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("19734", "Townsend"), "Middletown and Odessa");
assert.equal(C.areas("19934", "Camden Wyoming"), "Dover and Kent County");
assert.equal(C.areas("19950", "Greenwood"), "Sussex County");
assert.ok(C.poolTop === 50 && C.pool.length === 1 && C.pool[0] === "/christmas-events/new-castle-county-de", "state pool takes in the Wilmington guide since pass 2");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Frankfurt|Germany|, VA\b/.test(p), "nothing from another state or from Germany");
// Christmas Live chips: German "-de" hubs never show on a Delaware page; Montenegro's "-me" hubs never on a Maine page
const RF = await import("../src/region-footer.js");
assert.deepEqual(RF.rfLiveCities({ cities: [{ hub: "frankfurt-de", city: "Frankfurt", n: 30 }, { hub: "berlin-de", city: "Berlin", n: 20 }, { hub: "wilmington-de", city: "Wilmington", n: 2 }] }, "-de", "wilmington-de").map((c) => c.hub), ["wilmington-de"]);
assert.deepEqual(RF.rfLiveCities({ cities: [{ hub: "kotor-me", city: "Kotor", n: 9 }, { hub: "portland-me", city: "Portland", n: 3 }] }, "-me", "portland-me").map((c) => c.hub), ["portland-me"]);
console.log("ok   Delaware this-weekend page");
