// Las Vegas's this-weekend page (wk-cities/las-vegas-nv.js). Run: node test/wk-city-las-vegas-nv.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/las-vegas-nv";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["la-a", "glittering-lights-at-las-vegas-motor-speedway-in-las-vegas-las-vegas-nv", "Glittering Lights at Las Vegas Motor Speedway in Las Vegas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "89115", "Las Vegas", "NV"],
  ["la-b", "downtown-summerlin-holiday-parade-in-las-vegas-las-vegas-nv", "Downtown Summerlin Holiday Parade in Las Vegas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "89135", "Las Vegas", "NV"],
  ["la-c", "santa-train-at-the-nevada-state-railroad-museum-boulder-city-nv", "Santa Train at the Nevada State Railroad Museum", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "89005", "Boulder City", "NV"],
  ["la-d", "holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv", "Holiday Cactus Garden Lights at Ethel M Chocolates", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "89014", "Henderson", "NV"],
  ["la-e", "magical-forest-at-opportunity-village-in-las-vegas-las-vegas-nv", "Magical Forest at Opportunity Village in Las Vegas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "89146", "Las Vegas", "NV"],
  ["la-f", "enchant-las-vegas-in-las-vegas-las-vegas-nv", "Enchant Las Vegas in Las Vegas", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "89135", "Las Vegas", "NV"],
  ["la-g", "rock-rink-and-holiday-train-at-downtown-summerlin-in-las-vegas-las-vegas-nv", "Rock Rink and Holiday Train at Downtown Summerlin in Las Vegas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "89135", "Las Vegas", "NV"],
  ["la-h", "george-balanchine-s-the-nutcracker-in-las-vegas-las-vegas-nv", "George Balanchine's The Nutcracker in Las Vegas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "89106", "Las Vegas", "NV"]];
const p = commonChecks(assert, BASE, EV);
// Las Vegas's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("89135", C.areas("89135", "Las Vegas")), "Summerlin and the West");
assert.equal(C.areas("89074", "Henderson"), "Henderson and the Southeast", "Henderson suburb cards (Nevada pass 2)");
assert.equal(C.areas("89031", "North Las Vegas"), "North Las Vegas and the Northwest", "North Las Vegas suburb cards (Nevada pass 2)");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("rtcsnv.com"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Las Vegas this-weekend page");
