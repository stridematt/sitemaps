// San Antonio's this-weekend page (wk-cities/san-antonio-tx.js). Run: node test/wk-city-san-antonio-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/san-antonio-tx";
await loadAllMoves(); freezeClock();
const EV = [
  ["s-a", "holiday-lights-on-the-river-walk-san-antonio-tx", "Holiday Lights on the River Walk", [["2026-11-27", "17:30", "23:00", "2027-01-11"]], true, "Friday, November 27, 2026 to Monday, January 11, 2027", "2026-11-27T17:30:00-06:00", "2027-01-11T23:00:00-06:00", "78205", "San Antonio", "TX"],
  ["s-b", "cowboy-santa-at-the-alamo-san-antonio-tx", "Cowboy Santa at the Alamo", [["2026-12-12", "10:00", "14:00"]], true, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "78205", "San Antonio", "TX"],
  ["s-c", "tamale-festival-at-pullman-market-san-antonio-tx", "Tamale Festival at Pullman Market", [["2026-12-12", "11:00", "17:00"]], true, "Saturday, December 12, 2026, 11:00 am to 5:00 pm", "2026-12-12T11:00:00-06:00", "2026-12-12T17:00:00-06:00", "78215", "San Antonio", "TX"],
  ["s-d", "zoo-lights-powered-by-cps-energy-san-antonio-tx", "Zoo Lights powered by CPS Energy", [["2026-11-14", "18:00", "22:00", "2027-01-03"]], false, "Saturday, November 14, 2026 to Sunday, January 3, 2027", "2026-11-14T18:00:00-06:00", "2027-01-03T22:00:00-06:00", "78212", "San Antonio", "TX"],
  ["s-e", "holiday-in-the-park-san-antonio-tx", "Holiday in the Park at Six Flags Fiesta Texas", [["2026-11-21", "17:00", "22:00", "2027-01-04"]], false, "Saturday, November 21, 2026 to Monday, January 4, 2027", "2026-11-21T17:00:00-06:00", "2027-01-04T22:00:00-06:00", "78257", "San Antonio", "TX"],
  ["s-f", "the-light-park-san-antonio-tx", "The Light Park at Wolff Stadium", [["2026-11-26", "18:00", "22:00", "2027-01-03"]], false, "Thursday, November 26, 2026 to Sunday, January 3, 2027", "2026-11-26T18:00:00-06:00", "2027-01-03T22:00:00-06:00", "78227", "San Antonio", "TX"],
  ["s-g", "ice-featuring-rudolph-san-antonio-tx", "ice! featuring Rudolph the Red-Nosed Reindeer", [["2026-11-23", "10:00", "21:00", "2027-01-03"]], false, "Monday, November 23, 2026 to Sunday, January 3, 2027", "2026-11-23T10:00:00-06:00", "2027-01-03T21:00:00-06:00", "78261", "San Antonio", "TX"],
  ["s-h", "helotes-hill-country-christmas-parade-helotes-tx", "Helotes Hill Country Christmas Parade", [["2026-12-12", "18:00", "20:00"]], true, "Saturday, December 12, 2026, 6:00 to 8:00 pm", "2026-12-12T18:00:00-06:00", "2026-12-12T20:00:00-06:00", "78023", "Helotes", "TX"]];
const p = commonChecks(assert, BASE, EV);
// San Antonio's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("78215", "San Antonio"), "Downtown"); assert.equal(C.hood("78215", "Downtown"), "the Pearl and the Museum Reach");
assert.equal(C.hood("78205", "Downtown"), "the River Walk and the Alamo"); assert.equal(C.areas("78130", "New Braunfels"), "Beyond San Antonio");
assert.equal(C.areas("78224", "San Antonio"), "West and South Side"); assert.equal(C.areas("", "San Antonio"), "Downtown");
assert.ok(p.includes("viainfo.net"), "the VIA note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindl|transitchicago|ridemetro|Galveston/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from New York, Chicago or Houston on the page");
console.log("ok   San Antonio this-weekend page");
