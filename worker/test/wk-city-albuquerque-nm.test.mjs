// Albuquerque's this-weekend page (wk-cities/albuquerque-nm.js). Run: node test/wk-city-albuquerque-nm.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/albuquerque-nm";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["al-a", "river-of-albuquerque-nm", "River of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "87104", "Albuquerque", "NM"],
  ["al-b", "trolley-of-albuquerque-nm", "Trolley of", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "87104", "Albuquerque", "NM"],
  ["al-c", "old-town-cookie-crawl-in-albuquerque-albuquerque-nm", "Old Town Cookie Crawl in Albuquerque", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "87104", "Albuquerque", "NM"],
  ["al-d", "rail-yards-holiday-market-in-albuquerque-albuquerque-nm", "Rail Yards Holiday Market in Albuquerque", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "87102", "Albuquerque", "NM"],
  ["al-e", "mariachi-christmas-in-albuquerque-albuquerque-nm", "Mariachi Christmas in Albuquerque", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "87106", "Albuquerque", "NM"],
  ["al-f", "polar-express-pajama-party-in-albuquerque-albuquerque-nm", "Polar Express Pajama Party in Albuquerque", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "87102", "Albuquerque", "NM"],
  ["al-g", "pablo-s-holiday-express-at-sky-railway-lamy-nm", "Pablo’s Holiday Express at Sky Railway", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "87540", "Lamy", "NM"],
  ["al-h", "winter-wonderland-nm-at-expo-new-mexico-in-albuquerque-albuquerque-nm", "Winter Wonderland NM at EXPO New Mexico in Albuquerque", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "87108", "Albuquerque", "NM"]];
const p = commonChecks(assert, BASE, EV);
// Albuquerque's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("87104", C.areas("87104", "Albuquerque")), "Downtown and Old Town");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("cabq.gov"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Albuquerque this-weekend page");
