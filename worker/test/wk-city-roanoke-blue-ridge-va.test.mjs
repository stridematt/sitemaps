// Roanoke and the Blue Ridge this-weekend page (wk-cities/roanoke-blue-ridge-va.js), a region guide. Run: node test/wk-city-roanoke-blue-ridge-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/roanoke-blue-ridge-va";
await loadAllMoves(); freezeClock();
// events from the region guide (checked on the hosts' pages Dec 8 2026), with weekend dates so every part of the page shows
const EV = [["br-a", "dickens-of-a-christmas-roanoke-christmas-parade-va", "City of Roanoke Christmas Parade at Dickens of a Christmas", [["2026-12-12", "18:00", "22:00"]], true, "Saturday, December 12, 2026, 6 to 10 pm", "2026-12-12T18:00:00-05:00", "2026-12-12T22:00:00-05:00", "24011", "Roanoke", "VA"],
  ["br-b", "illuminights-at-explore-park-roanoke-va", "Illuminights at Explore Park", [["2026-11-21", "17:00", "", "2027-01-03"]], false, "Select nights to January 3, 2027", "2026-11-21T17:00:00-05:00", "2027-01-03", "24014", "Roanoke", "VA"],
  ["br-c", "salem-holiday-market-va", "Salem Holiday Market", [["2026-12-12", "09:00", "16:00"], ["2026-12-13", "10:00", "16:00"]], true, "December 12 and 13, 2026", "2026-12-12T09:00:00-05:00", "2026-12-13T16:00:00-05:00", "24153", "Salem", "VA"],
  ["br-d", "land-of-lights-rocky-mount-va", "Land of Lights", [["2026-11-26", "17:00", "21:00", "2026-12-25"]], true, "Nightly to December 25, 2026", "2026-11-26T17:00:00-05:00", "2026-12-25T21:00:00-05:00", "24151", "Rocky Mount", "VA"],
  ["br-e", "the-gift-christmas-at-thomas-road-lynchburg-va", "The Gift: Christmas at Thomas Road", [["2026-12-12", "11:00", ""], ["2026-12-13", "16:00", ""]], false, "December 12 and 13, 2026", "2026-12-12T11:00:00-05:00", "2026-12-13", "24502", "Lynchburg", "VA"],
  ["br-f", "breakfast-with-santa-bedford-va", "Breakfast with Santa at Bedford Central Library", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10 am to noon", "2026-12-12T10:00:00-05:00", "2026-12-12T12:00:00-05:00", "24523", "Bedford", "VA"],
  ["br-g", "yuletide-at-historic-smithfield-blacksburg-va", "Yuletide at Historic Smithfield", [["2026-12-12", "11:00", "15:00"]], false, "Saturday, December 12, 2026, 11 am to 3 pm", "2026-12-12T11:00:00-05:00", "2026-12-12T15:00:00-05:00", "24060", "Blacksburg", "VA"],
  ["br-h", "the-grinch-at-main-roanoke-va", "Meet the Gri-NCH at Main", [["2026-12-12", "10:00", "11:00"]], true, "Saturday, December 12, 2026, 10 to 11 am", "2026-12-12T10:00:00-05:00", "2026-12-12T11:00:00-05:00", "24016", "Roanoke", "VA"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("24153", "Salem"), "Roanoke, Salem and Vinton");
assert.equal(C.areas("24502", "Lynchburg"), "Lynchburg and Forest");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("valleymetro.com"), "the local transit note");
// Dec 9 2026 (Search Console): the heading and title say "the Roanoke Area", not the four-line region name
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in the Roanoke Area Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
// Dec 9 2026 (Matt): no bookable offers -> Viator's search widget for the city in the booking slot
assert.ok(p.includes('data-vi-search-term="Roanoke, Virginia"') && p.includes('data-vi-widget-ref="W-ee67ff2c-6488-4e1e-83bb-0b0d8e7f0a0b"'), "Viator widget when there are no offers");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
assert.ok(p.includes('data-vi-travel-date-from="2026-12-1'), "the widget searches the weekend's dates");
console.log("ok   Roanoke and the Blue Ridge this-weekend page");
// Dec 9 2026 (Matt: "make sure the breadcrumb path is perfect"): the trail names the guide as the guide does
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 2], "Roanoke and the Blue Ridge"); assert.equal(nm[nm.length - 1], "This weekend");
  assert.match(p, /<a href="\/virginia-events\/roanoke-blue-ridge\/best-christmas-activities">Roanoke and the Blue Ridge<\/a><span aria-hidden="true">\/<\/span><span>This weekend<\/span><\/nav>/);
  console.log("ok   Roanoke weekend breadcrumb"); }
