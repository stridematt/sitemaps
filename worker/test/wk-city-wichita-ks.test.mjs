// Wichita's this-weekend page (wk-cities/wichita-ks.js). Run: node test/wk-city-wichita-ks.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/wichita-ks";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["wi-a", "illuminations-at-botanica-in-wichita-wichita-ks", "Illuminations at Botanica in Wichita", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Wichita", "KS"],
  ["wi-b", "wild-lights-at-sedgwick-county-zoo-in-wichita-wichita-ks", "Wild Lights at Sedgwick County Zoo in Wichita", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "67212", "Wichita", "KS"],
  ["wi-c", "victorian-christmas-at-old-cowtown-museum-in-wichita-wichita-ks", "Victorian Christmas at Old Cowtown Museum in Wichita", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "", "Wichita", "KS"],
  ["wi-d", "ballet-wichita-s-52nd-wichita-ks", "Ballet Wichita's 52nd", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "67202", "Wichita", "KS"],
  ["wi-e", "the-polar-express-at-the-fox-theatre-hutchinson-ks", "The Polar Express at the Fox Theatre", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "67501", "Hutchinson", "KS"],
  ["wi-f", "watson-s-christmas-express-in-wichita-wichita-ks", "Watson's Christmas Express in Wichita", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "", "Wichita", "KS"],
  ["wi-g", "andover-hometown-christmas-in-andover-andover-ks", "Andover Hometown Christmas in Andover", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "67002", "Andover", "KS"],
  ["wi-h", "music-theatre-wichita-s-christmas-show-in-wichita-wichita-ks", "Music Theatre Wichita's Christmas Show in Wichita", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Wichita", "KS"]];
const p = commonChecks(assert, BASE, EV);
// Wichita's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("67203", C.areas("67203", "Wichita")), "Riverside and the Museums");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("wichitatransit.org"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Wichita this-weekend page");
