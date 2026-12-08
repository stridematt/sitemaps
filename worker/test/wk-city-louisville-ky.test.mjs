// Louisville's this-weekend page (wk-cities/louisville-ky.js). Run: node test/wk-city-louisville-ky.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/louisville-ky";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["lo-a", "lights-under-louisville-in-louisville-louisville-ky", "Lights Under Louisville in Louisville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "40213", "Louisville", "KY"],
  ["lo-b", "santa-claus-express-and-north-pole-express-at-kentucky-railway-museum-new-haven-ky", "Santa Claus Express and North Pole Express at Kentucky Railway Museum", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "40051", "New Haven", "KY"],
  ["lo-c", "gardens-aglimmer-in-louisville-louisville-ky", "Gardens Aglimmer in Louisville", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "40206", "Louisville", "KY"],
  ["lo-d", "christmas-at-kentucky-kingdom-in-louisville-louisville-ky", "Christmas at Kentucky Kingdom in Louisville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "40209", "Louisville", "KY"],
  ["lo-e", "the-brown-forman-louisville-ky", "The Brown-Forman", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "40202", "Louisville", "KY"],
  ["lo-f", "cookies-with-louisville-ky", "Cookies with", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "40202", "Louisville", "KY"],
  ["lo-g", "yuletide-at-yew-dell-crestwood-ky", "Yuletide at Yew Dell", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Crestwood", "KY"],
  ["lo-h", "gingerbread-extraveganza-new-albany-ky", "Gingerbread Extraveganza", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "47150", "New Albany", "KY"]];
const p = commonChecks(assert, BASE, EV);
// Louisville's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("40203", C.areas("40203", "Louisville")), "Old Louisville");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridetarc.org"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|detroitmi\.gov|wichitatransit\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Louisville this-weekend page");
