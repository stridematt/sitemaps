// Hampton Roads this-weekend page (wk-cities/hampton-roads-va.js), a region guide. Run: node test/wk-city-hampton-roads-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/hampton-roads-va";
await loadAllMoves(); freezeClock();
// events from the region guide (checked on the hosts' pages Dec 8 and 9 2026), with weekend dates so every part of the page shows
const EV = [["hr-a", "celebration-in-lights-newport-news-va", "Celebration in Lights at Newport News Park", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "22:00"]], false, "Nightly through January 1, 2027, 5:30 to 10 pm", "2026-12-12T17:30:00-05:00", "2027-01-01", "23603", "Newport News", "VA"],
  ["hr-b", "christmas-town-at-busch-gardens-williamsburg-va", "Christmas Town at Busch Gardens Williamsburg", [["2026-12-12", "12:00", "22:00"], ["2026-12-13", "14:00", "22:00"]], false, "Every day in December", "2026-12-12T12:00:00-05:00", "2027-01-03", "23185", "Williamsburg", "VA"],
  ["hr-c", "grand-illumination-at-colonial-williamsburg-va", "Grand Illumination at Colonial Williamsburg", [["2026-12-12", "17:00", "19:00"]], true, "Saturdays, December 12 and 19, 2026, 5 to 7 pm", "2026-12-12T17:00:00-05:00", "2026-12-19T19:00:00-05:00", "23185", "Williamsburg", "VA"],
  ["hr-d", "suffolk-holiday-parade-va", "Suffolk Holiday Parade", [["2026-12-12", "19:00", ""]], true, "Saturday, December 12, 2026, at 7 pm", "2026-12-12T19:00:00-05:00", "2026-12-12", "23434", "Suffolk", "VA"],
  ["hr-e", "smithfield-christmas-parade-va", "Smithfield Christmas Parade", [["2026-12-12", "10:30", "12:00"]], true, "Saturday, December 12, 2026, 10:30 am to noon", "2026-12-12T10:30:00-05:00", "2026-12-12T12:00:00-05:00", "23430", "Smithfield", "VA"],
  ["hr-f", "deck-the-hall-and-fa-la-la-land-chesapeake-va", "Deck the Hall and Fa La La Land at Chesapeake City Hall", [["2026-12-12", "16:00", ""], ["2026-12-13", "", "22:00"]], false, "Nightly through January 2, 2027", "2026-12-12T16:00:00-05:00", "2027-01-02", "23322", "Chesapeake", "VA"],
  ["hr-g", "free-pictures-with-santa-claus-in-downtown-franklin-va", "Free Pictures with Santa in Downtown Franklin", [["2026-12-13", "12:00", "17:00"]], true, "Sunday, December 13, 2026, noon to 5 pm", "2026-12-13T12:00:00-05:00", "2026-12-13T17:00:00-05:00", "23851", "Franklin", "VA"],
  ["hr-h", "lights-at-the-fountain-newport-news-va", "Lights at the Fountain at City Center", [["2026-12-12", "17:00", ""], ["2026-12-13", "17:00", ""]], true, "Nightly through January 1, 2027, from 5 pm", "2026-12-12T17:00:00-05:00", "2027-01-01", "23606", "Newport News", "VA"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("23185", "Williamsburg"), "Williamsburg, Yorktown and Poquoson");
assert.equal(C.areas("23662", "Poquoson"), "Williamsburg, Yorktown and Poquoson");
assert.equal(C.areas("23669", "Hampton"), "Newport News and Hampton");
assert.equal(C.areas("23704", "Portsmouth"), "Chesapeake and Portsmouth");
assert.equal(C.areas("23430", "Smithfield"), "Suffolk and Smithfield");
assert.equal(C.areas("23827", "Boykins"), "Franklin and Southampton County");
assert.ok(p.includes("gohrt.com"), "the local transit note");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Hampton Roads Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   Hampton Roads this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 2], "Hampton Roads"); assert.equal(nm[nm.length - 1], "This weekend");
  console.log("ok   Hampton Roads weekend breadcrumb"); }
// Dec 9 2026 (Search Console): the weekend description leads with the Newport News Park lights (Celebration in Lights), not the guide's Christmas Town
{ const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(/like Newport News Park Lights/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   Hampton Roads weekend description lead"); }
if (process.env.SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1], "|", (p.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
