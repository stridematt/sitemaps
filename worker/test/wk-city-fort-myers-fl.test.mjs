// Fort Myers's this-weekend page (wk-cities/fort-myers-fl.js). Run: node test/wk-city-fort-myers-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/fort-myers-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["fo-a", "holiday-house-christmas-stroll-in-fort-myers-fort-myers-fl", "Holiday House Christmas Stroll in Fort Myers", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Fort Myers", "FL"],
  ["fo-b", "naples-christmas-parade-naples-fl", "Naples Christmas Parade", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34102", "Naples", "FL"],
  ["fo-c", "punta-gorda-boat-parade-punta-gorda-fl", "Punta Gorda Boat Parade", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "Punta Gorda", "FL"],
  ["fo-d", "johnsonville-night-lights-in-the-garden-in-naples-naples-fl", "Johnsonville Night Lights in the Garden in Naples", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "34112", "Naples", "FL"],
  ["fo-e", "santa-s-dolphin-and-wildlife-cruise-fort-myers-fl", "Santa's Dolphin and Wildlife Cruise", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33908", "Fort Myers", "FL"],
  ["fo-f", "the-nutcracker-with-gulf-coast-symphony-and-gulfshore-ballet-in-fort-m-fort-myers-fl", "The Nutcracker with Gulf Coast Symphony and Gulfshore Ballet in Fort Myers", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33919", "Fort Myers", "FL"],
  ["fo-g", "christmas-village-at-cape-christian-cape-coral-fl", "Christmas Village at Cape Christian", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33991", "Cape Coral", "FL"],
  ["fo-h", "holiday-boat-a-long-cape-coral-fl", "Holiday Boat-a-Long", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33904", "Cape Coral", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Fort Myers's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("33901", C.areas("33901", "Fort Myers")), "Downtown Fort Myers");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("leegov.com"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Fort Myers this-weekend page");
