// Seattle's this-weekend page (wk-cities/seattle-wa.js). Run: node test/wk-city-seattle-wa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/seattle-wa";
await loadAllMoves(); freezeClock();
const EV = [
  ["s-a", "seattle-center-winterfest-seattle-wa", "Seattle Center Winterfest", [["2026-11-27", "10:00", "20:00", "2026-12-31"]], true, "Friday, November 27 to Thursday, December 31, 2026", "2026-11-27T10:00:00-08:00", "2026-12-31T20:00:00-08:00", "98109", "Seattle", "WA"],
  ["s-b", "gingerbread-village-at-sheraton-grand-seattle-wa", "Gingerbread Village at Sheraton Grand Seattle", [["2026-11-27", "09:00", "21:00", "2027-01-01"]], false, "Friday, November 27, 2026 to Friday, January 1, 2027", "2026-11-27T09:00:00-08:00", "2027-01-01T21:00:00-08:00", "98101", "Seattle", "WA"],
  ["s-c", "c-id-santa-at-the-wing-luke-museum-seattle-wa", "C-ID Santa at the Wing Luke Museum", [["2026-12-12", "11:00", "14:00"]], true, "Saturday, December 12, 2026, 11:00 am to 2:00 pm", "2026-12-12T11:00:00-08:00", "2026-12-12T14:00:00-08:00", "98104", "Seattle", "WA"],
  ["s-d", "pathway-of-lights-at-green-lake-park-seattle-wa", "Pathway of Lights at Green Lake Park", [["2026-12-12", "16:00", "19:00"]], true, "Saturday, December 12, 2026, 4:00 to 7:00 pm", "2026-12-12T16:00:00-08:00", "2026-12-12T19:00:00-08:00", "98115", "Seattle", "WA"],
  ["s-e", "garden-d-lights-bellevue-wa", "Garden d'Lights", [["2026-11-28", "16:30", "21:00", "2027-01-03"]], false, "Saturday, November 28, 2026 to Sunday, January 3, 2027", "2026-11-28T16:30:00-08:00", "2027-01-03T21:00:00-08:00", "98005", "Bellevue", "WA"],
  ["s-f", "zoolights-at-point-defiance-tacoma-wa", "ZooLights at Point Defiance Zoo and Aquarium", [["2026-11-27", "17:00", "21:00", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:00:00-08:00", "2027-01-03T21:00:00-08:00", "98407", "Tacoma", "WA"],
  ["s-g", "the-great-gingerbread-bash-seattle-wa", "The Great Gingerbread Bash at Hiawatha Community Center", [["2026-12-13", "12:00", "15:00"]], true, "Sunday, December 13, 2026, noon to 3:00 pm", "2026-12-13T12:00:00-08:00", "2026-12-13T15:00:00-08:00", "98116", "Seattle", "WA"]];
const p = commonChecks(assert, BASE, EV);
// Seattle's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("98109", "Seattle"), "Seattle Center"); assert.equal(C.areas("98004", "Bellevue"), "Eastside");
assert.equal(C.hood("98004", "Eastside"), "Bellevue"); assert.equal(C.hood("98104", "Downtown"), "Pioneer Square");
assert.equal(C.areas("98407", "Tacoma"), "Beyond Seattle"); assert.equal(C.areas("", "Redmond"), "Eastside");
assert.ok(p.includes("soundtransit.org/ride-with-us/service-alerts"), "the Sound Transit note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindl|transitchicago|ridemetro|River Walk/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Seattle this-weekend page");
