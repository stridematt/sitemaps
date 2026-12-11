// Wilmington and New Castle County this-weekend page (wk-cities/new-castle-county-de.js, Dec 10 2026, Delaware pass 2;
// docs/delaware-regions.md). Run: node test/wk-city-new-castle-county-de.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/new-castle-county-de";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "DE"];
const EV = [ev("a", "noel-at-nemours-wilmington-de", "Noël at Nemours in Wilmington", [["2026-12-12", "10:00", "20:00"], ["2026-12-13", "10:00", "17:00"]], false, "Tuesday to Sunday to December 30, 2026", "19803", "Wilmington"),
  ev("b", "yuletide-at-winterthur-de", "Yuletide at Winterthur", [["2026-11-21", "10:00", "", "2027-01-03"]], false, "Tuesday to Sunday to January 3, 2027, 10 am to 5 pm", "19735", "Winterthur"),
  ev("c", "a-day-in-old-new-castle-at-historic-new-castle-de", "A Day in Old New Castle at Historic New Castle", [["2026-12-12", "", ""]], false, "Saturday, December 12, 2026", "19720", "New Castle"),
  ev("d", "zoo-lights-and-christmas-nights-townsend-de", "Zoo Lights &amp; Christmas Nights in Townsend", [["2026-12-11", "17:30", "20:00"], ["2026-12-12", "17:30", "20:00"]], false, "Fridays and Saturdays to December 26, 2026", "19734", "Townsend"),
  ev("e", "storybook-time-at-historic-odessa-de", "Storybook Time at Historic Odessa", [["2026-12-19", "11:00", ""]], true, "Saturday, December 19, 2026, 11 am", "19730", "Odessa")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("19735", "Winterthur"), "The Brandywine Valley");
assert.equal(C.areas("19711", "Newark"), "Newark and New Castle");
assert.equal(C.areas("19734", "Townsend"), "Middletown, Odessa and Townsend");
assert.equal(C.placeWord, "region");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Wilmington and New Castle County Today and This Weekend/);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
assert.ok(!/Virginia|Frankfurt|Germany|, VA\b/.test(p), "nothing from another state or from Germany");
console.log("ok   " + C.inName + " this-weekend page");
