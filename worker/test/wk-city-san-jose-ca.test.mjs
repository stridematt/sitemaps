// San Jose's this-weekend page (wk-cities/san-jose-ca.js). Run: node test/wk-city-san-jose-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/san-jose-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "christmas-in-the-park-san-jose-ca", "Christmas in the Park:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95113", "San Jose", "CA"],
  ["sa-b", "san-jose-holiday-lights-san-jose-ca", "San Jose Holiday Lights", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95110", "San Jose", "CA"],
  ["sa-c", "holidays-at-filoli-woodside-ca", "Holidays at Filoli", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "94062", "Woodside", "CA"],
  ["sa-d", "winter-wonderland-at-the-santa-cruz-beach-boardwalk-santa-cruz-ca", "Winter Wonderland at the Santa Cruz Beach Boardwalk", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95060", "Santa Cruz", "CA"],
  ["sa-e", "north-pole-nights-at-gilroy-gardens-gilroy-ca", "North Pole Nights at Gilroy Gardens", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95020", "Gilroy", "CA"],
  ["sa-f", "how-san-jose-ca", "How", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95125", "San Jose", "CA"],
  ["sa-g", "snow-san-jose-ca", "Snow", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95128", "San Jose", "CA"],
  ["sa-h", "the-san-jose-ca", "The", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95113", "San Jose", "CA"]];
const p = commonChecks(assert, BASE, EV);
// San Jose's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("95125", C.areas("95125", "San Jose")), "Willow Glen");
assert.ok(C.order.includes(C.areas("", "San Jose")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("vta.org"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|jtafla\.com|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   San Jose this-weekend page");
