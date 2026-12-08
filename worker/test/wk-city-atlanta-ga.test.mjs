// Atlanta's this-weekend page (wk-cities/atlanta-ga.js). Run: node test/wk-city-atlanta-ga.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/atlanta-ga";
await loadAllMoves(); freezeClock();
const EV = [
  ["a-a", "garden-lights-holiday-nights-atlanta-ga", "Garden Lights, Holiday Nights", [["2026-11-14", "17:00", "22:00", "2027-01-10"]], false, "Saturday, November 14, 2026 to Sunday, January 10, 2027", "2026-11-14T17:00:00-05:00", "2027-01-10T22:00:00-05:00", "30309", "Atlanta", "GA"],
  ["a-b", "wintertide-atlanta-ga", "WinterTide at Georgia Aquarium", [["2026-11-13", "10:00", "21:00", "2027-01-03"]], false, "Friday, November 13, 2026 to Sunday, January 3, 2027", "2026-11-13T10:00:00-05:00", "2027-01-03T21:00:00-05:00", "30313", "Atlanta", "GA"],
  ["a-c", "breakfast-with-santa-at-neiman-marcus-atlanta-ga", "Breakfast with Santa at Neiman Marcus Atlanta", [["2026-12-12", "09:00", "11:00"]], false, "Saturday, December 12, 2026, 9:00 to 11:00 am", "2026-12-12T09:00:00-05:00", "2026-12-12T11:00:00-05:00", "30326", "Atlanta", "GA"],
  ["a-d", "winter-wonderland-fernbank-atlanta-ga", "Winter Wonderland at Fernbank Museum", [["2026-11-21", "10:00", "17:00", "2027-01-10"]], false, "Saturday, November 21, 2026 to Sunday, January 10, 2027", "2026-11-21T10:00:00-05:00", "2027-01-10T17:00:00-05:00", "30307", "Atlanta", "GA"],
  ["a-e", "holiday-gift-market-at-the-battery-atlanta-ga", "Holiday Gift Market at The Battery Atlanta", [["2026-12-13", "12:00", "17:00"]], true, "Sunday, December 13, 2026, noon to 5:00 pm", "2026-12-13T12:00:00-05:00", "2026-12-13T17:00:00-05:00", "30339", "Atlanta", "GA"],
  ["a-f", "stone-mountain-christmas-ga", "Stone Mountain Christmas", [["2026-11-07", "17:00", "22:00", "2027-01-03"]], false, "Saturday, November 7, 2026 to Sunday, January 3, 2027", "2026-11-07T17:00:00-05:00", "2027-01-03T22:00:00-05:00", "30083", "Stone Mountain", "GA"],
  ["a-g", "breakfast-with-santa-johns-creek-ga", "Breakfast with Santa in Johns Creek", [["2026-12-12", "08:30", "10:30"]], true, "Saturday, December 12, 2026, 8:30 to 10:30 am", "2026-12-12T08:30:00-05:00", "2026-12-12T10:30:00-05:00", "30022", "Johns Creek", "GA"],
  ["a-h", "night-before-christmas-puppet-show-sandy-springs-ga", "Night before Christmas Puppet Show", [["2026-12-12", "11:00", "12:00"]], true, "Saturday, December 12, 2026, 11:00 am to noon", "2026-12-12T11:00:00-05:00", "2026-12-12T12:00:00-05:00", "30328", "Sandy Springs", "GA"]];
const p = commonChecks(assert, BASE, EV);
// Atlanta's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("30083", "Stone Mountain"), "Around Atlanta"); assert.equal(C.areas("", "Alpharetta"), "North Suburbs");
assert.equal(C.areas("30339", "Atlanta"), "Cobb County"); assert.equal(C.areas("", "Atlanta"), "Midtown");
assert.equal(C.hood("30326", "Buckhead and Perimeter"), "Buckhead"); assert.equal(C.hood("30328", "Buckhead and Perimeter"), "Sandy Springs and Dunwoody");
assert.ok(p.includes("itsmarta.com"), "the MARTA note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindlmarket Chicago|transitchicago|ridemetro/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Atlanta this-weekend page");
