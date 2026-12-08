// Richmond's this-weekend page (wk-cities/richmond-va.js). Run: node test/wk-city-richmond-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/richmond-va";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ri-a", "dominion-energy-gardenfest-of-lights-in-richmond-richmond-va", "Dominion Energy GardenFest of Lights in Richmond", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23228", "Richmond", "VA"],
  ["ri-b", "legendary-santa-in-richmond-richmond-va", "Legendary Santa in Richmond", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23220", "Richmond", "VA"],
  ["ri-c", "grand-illumination-at-colonial-williamsburg-williamsburg-va", "Grand Illumination at Colonial Williamsburg", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "23185", "Williamsburg", "VA"],
  ["ri-d", "christmas-town-at-busch-gardens-williamsburg-williamsburg-va", "Christmas Town at Busch Gardens Williamsburg", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23185", "Williamsburg", "VA"],
  ["ri-e", "light-up-the-tracks-in-ashland-ashland-va", "Light Up the Tracks in Ashland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23005", "Ashland", "VA"],
  ["ri-f", "winterworld-presented-by-richmond-va", "WinterWorld presented by", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "Richmond", "VA"],
  ["ri-g", "santa-tea-at-the-jefferson-in-richmond-richmond-va", "Santa Tea at The Jefferson in Richmond", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23220", "Richmond", "VA"],
  ["ri-h", "henrico-holiday-express-in-henrico-henrico-va", "Henrico Holiday Express in Henrico", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23233", "Henrico", "VA"]];
const p = commonChecks(assert, BASE, EV);
// Richmond's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("23220", C.areas("23220", "Richmond")), "Downtown and the Fan");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridegrtc.com"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Richmond this-weekend page");
