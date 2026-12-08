// Springfield's this-weekend page (wk-cities/springfield-mo.js). Run: node test/wk-city-springfield-mo.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/springfield-mo";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sp-a", "bagwell-lights-in-springfield-springfield-mo", "Bagwell Lights in Springfield", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Springfield", "MO"],
  ["sp-b", "gardens-aglow-in-springfield-springfield-mo", "Gardens Aglow in Springfield", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "65807", "Springfield", "MO"],
  ["sp-c", "sea-of-springfield-mo", "Sea of", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "65807", "Springfield", "MO"],
  ["sp-d", "santa-s-wonderland-at-bass-pro-shops-in-springfield-springfield-mo", "Santa's Wonderland at Bass Pro Shops in Springfield", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "65807", "Springfield", "MO"],
  ["sp-e", "free-carriage-rides-at-park-central-square-in-springfield-springfield-mo", "Free Carriage Rides at Park Central Square in Springfield", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "65806", "Springfield", "MO"],
  ["sp-f", "springfield-ballet-s-the-nutcracker-in-springfield-springfield-mo", "Springfield Ballet's The Nutcracker in Springfield", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "65806", "Springfield", "MO"],
  ["sp-g", "santa-and-springfield-mo", "Santa and", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "65806", "Springfield", "MO"],
  ["sp-h", "light-the-bolivar-mo", "Light the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "65613", "Bolivar", "MO"]];
const p = commonChecks(assert, BASE, EV);
// Springfield's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("65807", C.areas("65807", "Springfield")), "South Springfield");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("cityutilities.net"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Springfield this-weekend page");
