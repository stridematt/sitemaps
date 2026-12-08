// Memphis's this-weekend page (wk-cities/memphis-tn.js). Run: node test/wk-city-memphis-tn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/memphis-tn";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["me-a", "deck-the-memphis-tn", "Deck the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Memphis", "TN"],
  ["me-b", "memphis-zoo-lantern-festival-in-memphis-memphis-tn", "Memphis Zoo Lantern Festival in Memphis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "38112", "Memphis", "TN"],
  ["me-c", "the-enchanted-forest-festival-of-trees-in-memphis-memphis-tn", "The Enchanted Forest Festival of Trees in Memphis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "38111", "Memphis", "TN"],
  ["me-d", "graceland-christmas-tours-in-memphis-memphis-tn", "Graceland Christmas Tours in Memphis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "38116", "Memphis", "TN"],
  ["me-e", "ballet-memphis-memphis-tn", "Ballet Memphis:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "38103", "Memphis", "TN"],
  ["me-f", "christmas-fiesta-at-dixon-gallery-and-gardens-in-memphis-memphis-tn", "Christmas Fiesta at Dixon Gallery and Gardens in Memphis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "38117", "Memphis", "TN"],
  ["me-g", "christmas-tea-at-chez-philippe-in-memphis-memphis-tn", "Christmas Tea at Chez Philippe in Memphis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Memphis", "TN"],
  ["me-h", "starry-nights-in-memphis-memphis-tn", "Starry Nights in Memphis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "38134", "Memphis", "TN"]];
const p = commonChecks(assert, BASE, EV);
// Memphis's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("38112", C.areas("38112", "Memphis")), "Midtown and Overton Park");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("matatransit.com"), "the local transit note");
assert.ok(!/sportran\.org|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Memphis this-weekend page");
