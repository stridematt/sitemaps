// Santa Rosa's this-weekend page (wk-cities/santa-rosa-ca.js). Run: node test/wk-city-santa-rosa-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/santa-rosa-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "a-very-merry-ice-show-at-snoopy-s-home-ice-in-santa-rosa-santa-rosa-ca", "A Very Merry Ice Show at Snoopy's Home Ice in Santa Rosa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95403", "Santa Rosa", "CA"],
  ["sa-b", "historic-railroad-square-horse-and-carriage-rides-in-santa-rosa-santa-rosa-ca", "Historic Railroad Square Horse and Carriage Rides in Santa Rosa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95401", "Santa Rosa", "CA"],
  ["sa-c", "a-magical-cirque-christmas-at-luther-burbank-center-in-santa-rosa-santa-rosa-ca", "A Magical Cirque Christmas at Luther Burbank Center in Santa Rosa", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95403", "Santa Rosa", "CA"],
  ["sa-d", "northern-lights-winter-lights-art-walk-at-luther-burbank-center-in-san-santa-rosa-ca", "Northern Lights Winter Lights Art Walk at Luther Burbank Center in Santa Rosa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95403", "Santa Rosa", "CA"],
  ["sa-e", "weekend-santa-sightings-at-montgomery-village-in-santa-rosa-santa-rosa-ca", "Weekend Santa Sightings at Montgomery Village in Santa Rosa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95405", "Santa Rosa", "CA"],
  ["sa-f", "santa-rosa-symphony-caroling-with-the-symphony-roseland-regional-libra-santa-rosa-ca", "Santa Rosa Symphony: Caroling with the Symphony (Roseland Regional Library)", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95407", "Santa Rosa", "CA"],
  ["sa-g", "gingerbread-doghouse-workshops-in-santa-rosa-santa-rosa-ca", "Gingerbread Doghouse Workshops in Santa Rosa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95403", "Santa Rosa", "CA"],
  ["sa-h", "breakfast-with-healdsburg-ca", "Breakfast with", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95448", "Healdsburg", "CA"]];
const p = commonChecks(assert, BASE, EV);
// Santa Rosa's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("95401", C.areas("95401", "Santa Rosa")), "Railroad Square and Downtown");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sonomamarintrain.org"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Santa Rosa this-weekend page");
