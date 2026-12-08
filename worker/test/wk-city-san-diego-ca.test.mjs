// San Diego's this-weekend page (wk-cities/san-diego-ca.js). Run: node test/wk-city-san-diego-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/san-diego-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "san-san-diego-ca", "San", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "", "San Diego", "CA"],
  ["sa-b", "holidays-at-legoland-carlsbad-ca", "Holidays at LEGOLAND", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92008", "Carlsbad", "CA"],
  ["sa-c", "swiss-san-diego-ca", "Swiss", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "92106", "San Diego", "CA"],
  ["sa-d", "lightshow-spectacular-coronado-ca", "Lightshow Spectacular", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "92118", "Coronado", "CA"],
  ["sa-e", "las-posadas-san-diego-ca", "Las Posadas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92110", "San Diego", "CA"],
  ["sa-f", "polar-san-diego-ca", "Polar", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "92101", "San Diego", "CA"],
  ["sa-g", "north-park-winter-fair-san-diego-ca", "North Park Winter Fair", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "92104", "San Diego", "CA"],
  ["sa-h", "wild-holidays-at-the-safari-park-escondido-ca", "Wild Holidays at the Safari Park", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92027", "Escondido", "CA"]];
const p = commonChecks(assert, BASE, EV);
// San Diego's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("92118", C.areas("92118", "San Diego")), "Coronado");
assert.ok(C.order.includes(C.areas("", "San Diego")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sdmts.com"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   San Diego this-weekend page");
