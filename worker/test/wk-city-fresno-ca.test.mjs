// Fresno's this-weekend page (wk-cities/fresno-ca.js). Run: node test/wk-city-fresno-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/fresno-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["fr-a", "christmas-tree-lane-in-fresno-fresno-ca", "Christmas Tree Lane in Fresno", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "93704", "Fresno", "CA"],
  ["fr-b", "christmas-in-the-valley-at-the-fresno-fairgrounds-fresno-ca", "Christmas in the Valley at the Fresno Fairgrounds", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "93702", "Fresno", "CA"],
  ["fr-c", "christmas-at-kearney-fresno-ca", "Christmas at Kearney:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "93706", "Fresno", "CA"],
  ["fr-d", "holiday-family-day-at-fresno-art-museum-in-fresno-fresno-ca", "Holiday FAMily Day at Fresno Art Museum in Fresno", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "93703", "Fresno", "CA"],
  ["fr-e", "laf-nutcracker-in-fresno-fresno-ca", "LAF Nutcracker in Fresno", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "93721", "Fresno", "CA"],
  ["fr-f", "97th-annual-downtown-fresno-christmas-parade-in-fresno-fresno-ca", "97th Annual Downtown Fresno Christmas Parade in Fresno", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "93721", "Fresno", "CA"],
  ["fr-g", "how-the-grinch-ate-christmas-food-festival-fresno-ca", "How the Grinch Ate Christmas Food Festival", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "93720", "Fresno", "CA"],
  ["fr-h", "breakfast-with-kerman-ca", "Breakfast with", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "93630", "Kerman", "CA"]];
const p = commonChecks(assert, BASE, EV);
// Fresno's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("93704", C.areas("93704", "Fresno")), "Central Fresno and the Tower District");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("fresno.gov/transportation/fax"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Fresno this-weekend page");
