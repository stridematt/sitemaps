// South Bend's this-weekend page (wk-cities/south-bend-in.js). Run: node test/wk-city-south-bend-in.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/south-bend-in";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["so-a", "holiday-lights-on-the-diamond-in-south-bend-south-bend-in", "Holiday Lights on the Diamond in South Bend", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46601", "South Bend", "IN"],
  ["so-b", "christmas-at-copshaholm-in-south-bend-south-bend-in", "Christmas at Copshaholm in South Bend", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "46601", "South Bend", "IN"],
  ["so-c", "southold-dance-theater-presents-the-nutcracker-45th-production-anniver-south-bend-in", "Southold Dance Theater Presents The Nutcracker (45th Production Anniversary)", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "46601", "South Bend", "IN"],
  ["so-d", "dtsb-holiday-light-parade-in-south-bend-south-bend-in", "DTSB Holiday Light Parade in South Bend", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46601", "South Bend", "IN"],
  ["so-e", "holiday-pops-with-the-south-bend-symphony-in-south-bend-south-bend-in", "Holiday Pops with the South Bend Symphony in South Bend", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "South Bend", "IN"],
  ["so-f", "michiana-christmas-market-2026-south-bend-in", "Michiana Christmas Market 2026", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "South Bend", "IN"],
  ["so-g", "wigilia-wonders-south-bend-in", "Wigilia & Wonders:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46614", "South Bend", "IN"],
  ["so-h", "dashing-to-the-lakeville-in", "Dashing to the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Lakeville", "IN"]];
const p = commonChecks(assert, BASE, EV);
// South Bend's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("46601", C.areas("46601", "South Bend")), "Downtown South Bend");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sbtranspo.com"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   South Bend this-weekend page");
