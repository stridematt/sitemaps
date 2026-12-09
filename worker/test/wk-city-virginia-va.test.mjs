// Virginia state flagship this-weekend page (wk-cities/virginia-va.js). Run: node test/wk-city-virginia-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/virginia-va";
await loadAllMoves(); freezeClock();
// events from the state guide (checked on the hosts' pages Dec 9 2026), with weekend dates so every part of the page shows
const EV = [["va-a", "light-up-the-tracks-ashland-va", "Light Up the Tracks in Downtown Ashland", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], true, "Nightly from dusk through January 1, 2027", "2026-12-12", "2027-01-01", "23005", "Ashland", "VA"],
  ["va-b", "winter-wander-at-boars-head-resort-charlottesville-va", "Winter Wander at Boar's Head Resort", [["2026-12-12", "16:30", "21:00"], ["2026-12-13", "16:30", "21:00"]], false, "Select nights through January 2, 2027", "2026-12-12T16:30:00-05:00", "2027-01-02", "22903", "Charlottesville", "VA"],
  ["va-c", "dominion-energy-gardenfest-of-lights-richmond-va", "Dominion Energy GardenFest of Lights", [["2026-12-12", "16:00", "22:00"], ["2026-12-13", "16:00", "22:00"]], false, "Nightly through January 3, 2027", "2026-12-12T16:00:00-05:00", "2027-01-03", "23228", "Richmond", "VA"],
  ["va-d", "historic-fredericksburg-foundation-candlelight-tour-va", "Historic Fredericksburg Foundation Candlelight Tour", [["2026-12-12", "11:00", "16:00"], ["2026-12-13", "12:00", "16:00"]], false, "December 12 and 13, 2026", "2026-12-12T11:00:00-05:00", "2026-12-13T16:00:00-05:00", "22401", "Fredericksburg", "VA"],
  ["va-e", "community-holiday-light-show-ballou-park-danville-va", "Community Holiday Light Show at Ballou Park", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "Nightly, December 10 to 23, 2026", "2026-12-12T18:00:00-05:00", "2026-12-23", "24541", "Danville", "VA"],
  ["va-f", "christmas-market-ashland-va", "Christmas Market at the Hanover Arts and Activities Center", [["2026-12-12", "11:00", "17:00"]], true, "Saturday, December 12, 11 am to 5 pm", "2026-12-12T11:00:00-05:00", "2026-12-12T17:00:00-05:00", "23005", "Ashland", "VA"],
  ["va-g", "sensory-santa-richmond-va", "Sensory Santa at Stony Point Fashion Park", [["2026-12-13", "11:00", "14:00"]], false, "Sunday, December 13, 2026, 11 am to 2 pm", "2026-12-13T11:00:00-05:00", "2026-12-13T14:00:00-05:00", "23235", "Richmond", "VA"],
  ["va-h", "lynnhaven-inlet-christmas-boat-parade-virginia-beach-va", "Lynnhaven Inlet Christmas Boat Parade", [["2026-12-12", "17:00", "18:00"]], true, "Saturday, December 12, 2026, 5 to 6 pm", "2026-12-12T17:00:00-05:00", "2026-12-12T18:00:00-05:00", "23451", "Virginia Beach", "VA"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("23005", "Ashland"), "Richmond and Ashland");
assert.equal(C.areas("22903", "Charlottesville"), "Charlottesville and the Shenandoah Valley");
assert.equal(C.areas("22401", "Fredericksburg"), "Fredericksburg and Spotsylvania");
assert.equal(C.areas("24541", "Danville"), "Roanoke, Lynchburg and Danville");
assert.equal(C.areas("23451", "Virginia Beach"), "Hampton Roads and Virginia Beach");
assert.equal(C.areas("22314", "Alexandria"), "Northern Virginia");
assert.ok(p.includes("amtrak.com"), "the travel note");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Virginia Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   Virginia this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 1], "This weekend");
  console.log("ok   Virginia weekend breadcrumb: " + nm.join(" > ")); }
// Dec 9 2026 (Search Console): the weekend description leads with the Candlelight Tour, not the guide's Monticello and Winter Wander
{ const dsc = ((p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "").replace(/&#x27;|&#39;/g, "'");
  assert.ok(/like Fredericksburg Candlelight Tour/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   Virginia weekend description lead"); }
if (process.env.SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1], "|", (p.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
if (process.env.SHOW) console.log([...p.matchAll(/"@type":"Question","name":"([^"]*)"/g)].map((m) => m[1]).join("\n"));
