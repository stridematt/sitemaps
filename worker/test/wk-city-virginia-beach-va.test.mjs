// Virginia Beach's this-weekend page (wk-cities/virginia-beach-va.js). Run: node test/wk-city-virginia-beach-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/virginia-beach-va";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["vi-a", "bayport-credit-union-holiday-trail-of-lights-in-virginia-beach-virginia-beach-va", "BayPort Credit Union Holiday Trail of Lights in Virginia Beach", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Virginia Beach", "VA"],
  ["vi-b", "lynnhaven-inlet-christmas-boat-parade-in-virginia-beach-virginia-beach-va", "Lynnhaven Inlet Christmas Boat Parade in Virginia Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23451", "Virginia Beach", "VA"],
  ["vi-c", "snow-globe-spectacular-at-town-center-in-virginia-beach-virginia-beach-va", "Snow Globe Spectacular at Town Center in Virginia Beach", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "Virginia Beach", "VA"],
  ["vi-d", "cbn-and-virginia-beach-va", "CBN and", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23463", "Virginia Beach", "VA"],
  ["vi-e", "santa-s-mores-and-virginia-beach-va", "Santa, S'mores, and", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23456", "Virginia Beach", "VA"],
  ["vi-f", "breakfast-with-virginia-beach-va", "Breakfast with", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "23451", "Virginia Beach", "VA"],
  ["vi-g", "ballet-virginia-presents-the-nutcracker-in-virginia-beach-virginia-beach-va", "Ballet Virginia presents The Nutcracker in Virginia Beach", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Virginia Beach", "VA"],
  ["vi-h", "bayport-credit-union-santa-s-seaside-cinema-in-virginia-beach-virginia-beach-va", "BayPort Credit Union Santa's Seaside Cinema in Virginia Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Virginia Beach", "VA"]];
const p = commonChecks(assert, BASE, EV);
// Virginia Beach's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("23451", C.areas("23451", "Virginia Beach")), "The Oceanfront");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("gohrt.com"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Virginia Beach this-weekend page");
