// Aurora's this-weekend page (wk-cities/aurora-co.js). Run: node test/wk-city-aurora-co.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/aurora-co";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["au-a", "christmas-at-gaylord-rockies-in-aurora-aurora-co", "Christmas at Gaylord Rockies in Aurora", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "80019", "Aurora", "CO"],
  ["au-b", "holiday-tree-lighting-in-aurora-aurora-co", "Holiday Tree Lighting in Aurora", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "80012", "Aurora", "CO"],
  ["au-c", "a-christmas-carol-live-radio-play-in-aurora-aurora-co", "A Christmas Carol Live Radio Play in Aurora", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "80013", "Aurora", "CO"],
  ["au-d", "delaney-farm-open-days-in-aurora-aurora-co", "DeLaney Farm Open Days in Aurora", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "", "Aurora", "CO"],
  ["au-e", "christmas-party-at-cherry-creek-state-park-in-aurora-aurora-co", "Christmas Party at Cherry Creek State Park in Aurora", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "80111", "Aurora", "CO"],
  ["au-f", "elf-training-academy-in-aurora-aurora-co", "Elf Training Academy in Aurora", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "80019", "Aurora", "CO"],
  ["au-g", "santa-en-espa-ol-aurora-co", "Santa en Español", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "80010", "Aurora", "CO"],
  ["au-h", "snapshots-with-aurora-co", "Snapshots with", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "80016", "Aurora", "CO"]];
const p = commonChecks(assert, BASE, EV);
// Aurora's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("80019", C.areas("80019", "Aurora")), "Gaylord Rockies and the Northeast");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("rtd-denver.com"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Aurora this-weekend page");
