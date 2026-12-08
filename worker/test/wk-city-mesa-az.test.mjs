// Mesa's this-weekend page (wk-cities/mesa-az.js). Run: node test/wk-city-mesa-az.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/mesa-az";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["me-a", "mesa-temple-lights-in-mesa-mesa-az", "Mesa Temple Lights in Mesa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85204", "Mesa", "AZ"],
  ["me-b", "winter-wonderland-ice-rink-at-merry-main-street-in-mesa-mesa-az", "Winter Wonderland Ice Rink at Merry Main Street in Mesa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85201", "Mesa", "AZ"],
  ["me-c", "mesa-santa-express-in-mesa-mesa-az", "Mesa Santa Express in Mesa", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85203", "Mesa", "AZ"],
  ["me-d", "vertuccio-farms-christmas-fest-in-mesa-mesa-az", "Vertuccio Farms Christmas Fest in Mesa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85212", "Mesa", "AZ"],
  ["me-e", "ballet-etudes-40-mesa-az", "Ballet Etudes: 40", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "", "Mesa", "AZ"],
  ["me-f", "cirque-musica-holiday-wonderland-in-mesa-mesa-az", "Cirque Musica Holiday Wonderland in Mesa", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85201", "Mesa", "AZ"],
  ["me-g", "holiday-movies-on-the-plaza-in-mesa-mesa-az", "Holiday Movies on the Plaza in Mesa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "", "Mesa", "AZ"],
  ["me-h", "cookies-mesa-az", "Cookies &", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85201", "Mesa", "AZ"]];
const p = commonChecks(assert, BASE, EV);
// Mesa's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("85201", C.areas("85201", "Mesa")), "Downtown Mesa");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("valleymetro.org"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Mesa this-weekend page");
