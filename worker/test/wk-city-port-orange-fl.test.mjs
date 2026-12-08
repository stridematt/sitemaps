// Port Orange's this-weekend page (wk-cities/port-orange-fl.js). Run: node test/wk-city-port-orange-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/port-orange-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["po-a", "magic-of-daytona-beach-fl", "Magic of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32114", "Daytona Beach", "FL"],
  ["po-b", "daytona-beach-christmas-parade-in-daytona-beach-daytona-beach-fl", "Daytona Beach Christmas Parade in Daytona Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32114", "Daytona Beach", "FL"],
  ["po-c", "home-for-the-ormond-beach-fl", "HOme for the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32174", "Ormond Beach", "FL"],
  ["po-d", "breakfast-with-ormond-beach-fl", "Breakfast with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32176", "Ormond Beach", "FL"],
  ["po-e", "ormond-ballet-ormond-beach-fl", "Ormond Ballet:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32174", "Ormond Beach", "FL"],
  ["po-f", "christmas-pj-party-in-port-orange-port-orange-fl", "Christmas PJ Party in Port Orange", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32129", "Port Orange", "FL"],
  ["po-g", "movie-in-the-park-new-smyrna-beach-fl", "Movie in the Park:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32168", "New Smyrna Beach", "FL"],
  ["po-h", "holidays-at-the-casements-concert-in-ormond-beach-ormond-beach-fl", "Holidays at The Casements Concert in Ormond Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32176", "Ormond Beach", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Port Orange's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("32129", C.areas("32129", "Port Orange")), "Port Orange");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("votran.org"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Port Orange this-weekend page");
