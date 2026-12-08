// Minneapolis's this-weekend page (wk-cities/minneapolis-mn.js). Run: node test/wk-city-minneapolis-mn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/minneapolis-mn";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["mi-a", "minneapolis-christmas-light-tour-on-a-heated-holiday-trolley-in-minnea-minneapolis-mn", "Minneapolis Christmas Light Tour on a Heated Holiday Trolley in Minneapolis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55403", "Minneapolis", "MN"],
  ["mi-b", "dr-seuss-s-how-the-grinch-stole-christmas-minneapolis-mn", "Dr. Seuss's How the Grinch Stole Christmas!", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55404", "Minneapolis", "MN"],
  ["mi-c", "a-christmas-carol-in-minneapolis-minneapolis-mn", "A Christmas Carol in Minneapolis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "55415", "Minneapolis", "MN"],
  ["mi-d", "loyce-houlton-s-nutcracker-fantasy-at-the-state-theatre-in-minneapolis-minneapolis-mn", "Loyce Houlton's Nutcracker Fantasy at the State Theatre in Minneapolis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55402", "Minneapolis", "MN"],
  ["mi-e", "home-alone-in-concert-with-the-minnesota-orchestra-in-minneapolis-minneapolis-mn", "Home Alone in Concert with the Minnesota Orchestra in Minneapolis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55403", "Minneapolis", "MN"],
  ["mi-f", "winter-solstice-celebration-at-the-american-swedish-institute-in-minne-minneapolis-mn", "Winter Solstice Celebration at the American Swedish Institute in Minneapolis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "55407", "Minneapolis", "MN"],
  ["mi-g", "santa-reg-visits-midtown-global-market-in-minneapolis-minneapolis-mn", "Santa Reg Visits Midtown Global Market in Minneapolis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55407", "Minneapolis", "MN"],
  ["mi-h", "a-minnesota-nutcracker-in-minneapolis-minneapolis-mn", "A Minnesota Nutcracker in Minneapolis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55455", "Minneapolis", "MN"]];
const p = commonChecks(assert, BASE, EV);
// Minneapolis's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("55402", C.areas("55402", "Minneapolis")), "Downtown and the Mill District");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("metrotransit.org"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Minneapolis this-weekend page");
