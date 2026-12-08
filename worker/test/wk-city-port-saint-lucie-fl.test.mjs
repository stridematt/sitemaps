// Port St. Lucie's this-weekend page (wk-cities/port-saint-lucie-fl.js). Run: node test/wk-city-port-saint-lucie-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/port-saint-lucie-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["po-a", "pslinlights-at-the-port-district-in-port-st-lucie-port-st-lucie-fl", "PSLinLights at The Port District in Port St. Lucie", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "34952", "Port St. Lucie", "FL"],
  ["po-b", "garden-of-fort-pierce-fl", "Garden of", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34982", "Fort Pierce", "FL"],
  ["po-c", "the-nutcracker-at-the-sunrise-theatre-in-fort-pierce-fort-pierce-fl", "The Nutcracker at the Sunrise Theatre in Fort Pierce", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "34950", "Fort Pierce", "FL"],
  ["po-d", "st-lucie-county-christmas-boat-parade-in-fort-pierce-fort-pierce-fl", "St. Lucie County Christmas Boat Parade in Fort Pierce", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Fort Pierce", "FL"],
  ["po-e", "christmas-at-the-port-st-lucie-fl", "Christmas at the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34952", "Port St. Lucie", "FL"],
  ["po-f", "winter-wonderland-at-the-community-center-in-port-st-lucie-port-st-lucie-fl", "Winter Wonderland at the Community Center in Port St. Lucie", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "34984", "Port St. Lucie", "FL"],
  ["po-g", "pancakes-with-port-st-lucie-fl", "Pancakes with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "34984", "Port St. Lucie", "FL"],
  ["po-h", "cirque-musica-holiday-wonderland-in-fort-pierce-fort-pierce-fl", "Cirque Musica Holiday Wonderland in Fort Pierce", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34950", "Fort Pierce", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Port St. Lucie's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("34952", C.areas("34952", "Port St. Lucie")), "The Port District and the East Side");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("Area Regional Transit"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Port St. Lucie this-weekend page");
