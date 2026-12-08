// Saint Paul's this-weekend page (wk-cities/saint-paul-mn.js). Run: node test/wk-city-saint-paul-mn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/saint-paul-mn";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "north-pole-express-in-saint-paul-saint-paul-mn", "North Pole Express in Saint Paul", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55101", "Saint Paul", "MN"],
  ["sa-b", "santa-s-train-shop-and-caboose-rides-at-jackson-street-roundhouse-in-s-saint-paul-mn", "Santa's Train Shop and Caboose Rides at Jackson Street Roundhouse in Saint Paul", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55130", "Saint Paul", "MN"],
  ["sa-c", "night-trains-saint-paul-mn", "Night Trains:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "55114", "Saint Paul", "MN"],
  ["sa-d", "european-christmas-market-in-saint-paul-saint-paul-mn", "European Christmas Market in Saint Paul", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55101", "Saint Paul", "MN"],
  ["sa-e", "holiday-flower-show-at-como-park-zoo-and-conservatory-in-saint-paul-saint-paul-mn", "Holiday Flower Show at Como Park Zoo and Conservatory in Saint Paul", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55103", "Saint Paul", "MN"],
  ["sa-f", "sundays-at-landmark-saint-paul-mn", "Sundays at Landmark:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "55102", "Saint Paul", "MN"],
  ["sa-g", "glow-holiday-festival-in-saint-paul-saint-paul-mn", "GLOW Holiday Festival in Saint Paul", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "55101", "Saint Paul", "MN"],
  ["sa-h", "grand-meander-in-saint-paul-saint-paul-mn", "Grand Meander in Saint Paul", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "55105", "Saint Paul", "MN"]];
const p = commonChecks(assert, BASE, EV);
// Saint Paul's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("55101", C.areas("55101", "Saint Paul")), "Downtown Saint Paul");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("Green Line light rail"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Saint Paul this-weekend page");
