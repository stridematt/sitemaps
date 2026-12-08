// Denver's this-weekend page (wk-cities/denver-co.js). Run: node test/wk-city-denver-co.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/denver-co";
await loadAllMoves(); freezeClock();
const EV = [
  ["d-a", "zoo-lights-denver-co", "Zoo Lights in Denver", [["2026-11-23", "16:30", "21:00", "2027-01-03"]], false, "Monday, November 23, 2026 to Sunday, January 3, 2027", "2026-11-23T16:30:00-07:00", "2027-01-03T21:00:00-07:00", "80205", "Denver", "CO"],
  ["d-b", "denver-christkindlmarket-denver-co", "Denver Christkindlmarket", [["2026-11-20", "11:00", "21:00", "2026-12-23"]], true, "Friday, November 20 to Wednesday, December 23, 2026", "2026-11-20T11:00:00-07:00", "2026-12-23T21:00:00-07:00", "80204", "Denver", "CO"],
  ["d-c", "merry-market-at-mcgregor-square-denver-co", "Merry Market at McGregor Square", [["2026-11-27", "10:00", "20:00", "2026-12-20"]], true, "Friday, November 27 to Sunday, December 20, 2026", "2026-11-27T10:00:00-07:00", "2026-12-20T20:00:00-07:00", "80202", "Denver", "CO"],
  ["d-d", "blossoms-of-light-denver-co", "Blossoms of Light", [["2026-11-20", "16:30", "21:00", "2027-01-10"]], false, "Friday, November 20, 2026 to Sunday, January 10, 2027", "2026-11-20T16:30:00-07:00", "2027-01-10T21:00:00-07:00", "80206", "Denver", "CO"],
  ["d-e", "the-rink-at-belmar-lakewood-co", "The RINK at Belmar", [["2026-11-26", "12:00", "21:00", "2027-01-03"]], false, "Thursday, November 26, 2026 to Sunday, January 3, 2027", "2026-11-26T12:00:00-07:00", "2027-01-03T21:00:00-07:00", "80226", "Lakewood", "CO"],
  ["d-f", "englewood-holiday-express-at-belleview-park-englewood-co", "Englewood Holiday Express at Belleview Park", [["2026-12-12", "10:00", "14:00"]], true, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "80110", "Englewood", "CO"],
  ["d-g", "georgetown-christmas-market-co", "66th Annual Georgetown Christmas Market", [["2026-12-13", "10:00", "16:00"]], true, "Sunday, December 13, 2026, 10:00 am to 4:00 pm", "2026-12-13T10:00:00-07:00", "2026-12-13T16:00:00-07:00", "80444", "Georgetown", "CO"],
  ["d-h", "brunch-with-father-christmas-denver-co", "Brunch with Father Christmas", [["2026-12-12", "10:00", "12:00"]], false, "Saturday, December 12, 2026, 10:00 am to noon", "2026-12-12T10:00:00-07:00", "2026-12-12T12:00:00-07:00", "80246", "Denver", "CO"]];
const p = commonChecks(assert, BASE, EV);
// Denver's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("80202", "Denver"), "Downtown"); assert.equal(C.hood("80202", "Downtown"), "Union Station and LoDo");
assert.equal(C.areas("80205", "Denver"), "City Park and Cherry Creek"); assert.equal(C.areas("80226", "Lakewood"), "West and North Denver");
assert.equal(C.areas("80110", "Englewood"), "South Suburbs"); assert.equal(C.areas("80444", "Georgetown"), "Around Denver");
assert.equal(C.areas("", "Golden"), "Around Denver"); assert.equal(C.areas("", "Littleton"), "South Suburbs");
assert.ok(p.includes("rtd-denver.com"), "the RTD note");
assert.ok(!/Manhattan|borough|Rockefeller|transitchicago|ridemetro|Houston Zoo/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Denver this-weekend page");
