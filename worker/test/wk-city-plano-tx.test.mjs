// Plano's this-weekend page (wk-cities/plano-tx.js). Run: node test/wk-city-plano-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/plano-tx";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["pl-a", "deerfield-holiday-lights-2026-plano-tx", "Deerfield Holiday Lights 2026", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "75024", "Plano", "TX"],
  ["pl-b", "christmas-in-the-frisco-tx", "Christmas in the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "75034", "Frisco", "TX"],
  ["pl-c", "merry-main-street-in-frisco-frisco-tx", "Merry Main Street in Frisco", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "75034", "Frisco", "TX"],
  ["pl-d", "holidays-at-the-heard-mckinney-tx", "Holidays at the Heard", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "75069", "McKinney", "TX"],
  ["pl-e", "skate-the-square-outdoor-ice-rink-at-frisco-square-frisco-tx", "Skate the Square Outdoor Ice Rink at Frisco Square", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "75034", "Frisco", "TX"],
  ["pl-f", "holiday-lights-in-downtown-allen-in-allen-allen-tx", "Holiday Lights in Downtown Allen in Allen", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "75013", "Allen", "TX"],
  ["pl-g", "2026-red-white-and-plano-tx", "2026 Red, White, and", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "75074", "Plano", "TX"],
  ["pl-h", "gingerbread-lane-at-legacy-hall-in-plano-plano-tx", "Gingerbread Lane at Legacy Hall in Plano", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "75024", "Plano", "TX"]];
const p = commonChecks(assert, BASE, EV);
// Plano's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("75024", C.areas("75024", "Plano")), "Legacy and West Plano");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("dart.org"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Plano this-weekend page");
