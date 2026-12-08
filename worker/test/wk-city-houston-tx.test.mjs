// Houston's this-weekend page (wk-cities/houston-tx.js). Run: node test/wk-city-houston-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/houston-tx";
await loadAllMoves(); freezeClock();
const EV = [
  ["h-a", "txu-energy-presents-zoo-lights-houston-tx", "TXU Energy presents Zoo Lights", [["2026-11-14", "17:30", "22:00", "2027-01-11"]], false, "Saturday, November 14, 2026 to Monday, January 11, 2027", "2026-11-14T17:30:00-06:00", "2027-01-11T22:00:00-06:00", "77030", "Houston", "TX"],
  ["h-b", "breakfast-with-santa-at-the-downtown-aquarium-houston-tx", "Breakfast with Santa at the Downtown Aquarium", [["2026-12-12", "08:30", "10:30"]], false, "Saturday, December 12, 2026, 8:30 to 10:30 am", "2026-12-12T08:30:00-06:00", "2026-12-12T10:30:00-06:00", "77002", "Houston", "TX"],
  ["h-c", "ice-rink-at-discovery-green-houston-tx", "Ice Rink at Discovery Green", [["2026-11-20", "10:00", "22:00", "2027-01-18"]], false, "Friday, November 20, 2026 to Monday, January 18, 2027", "2026-11-20T10:00:00-06:00", "2027-01-18T22:00:00-06:00", "77010", "Houston", "TX"],
  ["h-d", "christmas-village-at-bayou-bend-houston-tx", "Christmas Village at Bayou Bend", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T17:00:00-06:00", "2026-12-13T21:00:00-06:00", "77007", "Houston", "TX"],
  ["h-e", "galaxy-lights-at-space-center-houston-houston-tx", "Galaxy Lights at Space Center Houston", [["2026-11-21", "17:30", "21:30", "2027-01-03"]], false, "Saturday, November 21, 2026 to Sunday, January 3, 2027", "2026-11-21T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "77058", "Houston", "TX"],
  ["h-f", "holiday-in-the-gardens-at-moody-gardens-galveston-tx", "Holiday in the Gardens at Moody Gardens", [["2026-11-14", "17:00", "22:00", "2027-01-03"]], false, "Saturday, November 14, 2026 to Sunday, January 3, 2027", "2026-11-14T17:00:00-06:00", "2027-01-03T22:00:00-06:00", "77554", "Galveston", "TX"],
  ["h-g", "photos-with-santa-at-memorial-city-mall-houston-tx", "Photos with Santa at Memorial City Mall", [["2026-12-12", "11:00", "19:00"], ["2026-12-13", "12:00", "18:00"]], true, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T11:00:00-06:00", "2026-12-13T18:00:00-06:00", "77024", "Houston", "TX"],
  ["h-h", "market-street-in-lights-the-woodlands-tx", "Market Street in Lights", [["2026-11-21", "17:00", "22:00", "2027-01-03"]], true, "Saturday, November 21, 2026 to Sunday, January 3, 2027", "2026-11-21T17:00:00-06:00", "2027-01-03T22:00:00-06:00", "77380", "The Woodlands", "TX"]];
const p = commonChecks(assert, BASE, EV);
// Houston's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("77554", "Galveston"), "Bay Area and Galveston"); assert.equal(C.hood("77554", "Bay Area and Galveston"), "Galveston");
assert.equal(C.hood("77058", "Bay Area and Galveston"), "Clear Lake and Kemah"); assert.equal(C.areas("77380", "The Woodlands"), "Around Houston");
assert.equal(C.areas("", "Kemah"), "Bay Area and Galveston");
assert.ok(p.includes("ridemetro.org"), "the METRO note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindl|transitchicago/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from New York or Chicago on the page");
// Dec 7 2026: the experiences to book and the trains are structured data too (wkLdExtra)
{ const { EMPTY_DATA } = await import("./lib/wkfixture.mjs");
  const xd = { ...EMPTY_DATA, offers: [{ id: "fareharbor:x:1", u: "/__rtt/book/fareharbor%3Ax%3A1", nm: "Holiday Boat Tour", place: "Houston", price: "From $25", days: ["2026-12-12"], bs: "person", lo: 25, cur: "USD", lat: 29.76, lng: -95.36, img: "https://cdn.filestackcontent.com/x", slots: [{ d: "2026-12-12", st: "18:30", id: 9 }] }],
    trainsHtml: '<ul><li><a href="/christmas-train-rides/texas/christmas-train-alvin">The Christmas Train at Victory Camp</a></li></ul>' };
  const p2 = commonChecks(assert, BASE, EV, xd);
  const g = JSON.parse(p2.match(/id="rtt-wk-ld">([\s\S]*?)<\/script>/)[1].replace(/\\u003c/g, "<"))["@graph"];
  const book = g.find((n) => /#book$/.test(n["@id"] || "")), ev = book.itemListElement[0].item;
  assert.equal(ev.startDate, "2026-12-12T18:30:00-06:00"); assert.equal(ev.offers.price, 25); assert.ok(ev.location.geo && ev.subEvent.length === 1);
  assert.ok(g.find((n) => /#trains$/.test(n["@id"] || "")).itemListElement.some((x) => /christmas-train-alvin$/.test(x.url)), "nearby trains listed"); }
console.log("ok   Houston this-weekend page");
