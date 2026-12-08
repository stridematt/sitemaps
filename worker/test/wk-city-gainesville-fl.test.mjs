// Gainesville's this-weekend page (wk-cities/gainesville-fl.js). Run: node test/wk-city-gainesville-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/gainesville-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ga-a", "the-christmas-train-at-kirby-family-farm-in-williston-williston-fl", "The Christmas Train at Kirby Family Farm in Williston", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32696", "Williston", "FL"],
  ["ga-b", "christmas-in-the-williston-fl", "Christmas in the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Williston", "FL"],
  ["ga-c", "light-up-micanopy-holiday-weekend-in-micanopy-micanopy-fl", "Light Up Micanopy Holiday Weekend in Micanopy", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "Micanopy", "FL"],
  ["ga-d", "high-springs-tree-lighting-and-28th-high-springs-fl", "High Springs Tree Lighting and 28th", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32643", "High Springs", "FL"],
  ["ga-e", "nana-s-gingerbread-contest-and-snowy-block-party-in-newberry-in-newber-newberry-fl", "Nana's Gingerbread Contest and Snowy Block Party in Newberry in Newberry", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32669", "Newberry", "FL"],
  ["ga-f", "christmas-doin-s-at-marjorie-s-in-cross-creek-cross-creek-fl", "Christmas Doin's at Marjorie's in Cross Creek", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32640", "Cross Creek", "FL"],
  ["ga-g", "an-evening-of-holiday-magic-at-butler-town-center-in-gainesville-gainesville-fl", "An Evening of Holiday Magic at Butler Town Center in Gainesville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32608", "Gainesville", "FL"],
  ["ga-h", "winter-holiday-crafts-for-kids-in-micanopy-micanopy-fl", "Winter Holiday Crafts for Kids in Micanopy", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32667", "Micanopy", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Gainesville's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("32669", C.areas("32669", "Newberry")), "Newberry, Williston and the West");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("go-rts.com"), "the local transit note");
assert.ok(!/ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Gainesville this-weekend page");
