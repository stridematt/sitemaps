// The Clarksville guide's this-weekend page (wk-cities/clarksville-area-tn.js, Dec 10 2026, Tennessee pass 3).
// Run: node test/wk-city-clarksville-area-tn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/clarksville-area-tn";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "TN"];
const EV = [ev("a", "drive-thru-christmas-light-show-clarksville-tn", "Drive Thru Christmas Light Show in Clarksville", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "21:00"]], false, "Nightly through January 2, 2027", "37040", "Clarksville"),
  ev("b", "the-snowflake-special-experience-clarksville-tn", "The Snowflake Special Experience in Clarksville", [["2026-12-12", "10:30", ""]], false, "Saturday, December 12, 2026, 10:30 am", "37040", "Clarksville"),
  ev("c", "christmas-on-the-cumberland-clarksville-tn", "Christmas on the Cumberland in Clarksville", [["2026-12-12", "17:00", "23:00"], ["2026-12-13", "17:00", "22:00"]], true, "Nightly through January 2, 2027", "37040", "Clarksville"),
  ev("d", "a-christmas-of-kindness-sensory-friendly-visit-with-santa-clarksville-tn", "A Christmas of Kindness: Sensory Friendly Visit with Santa in Clarksville", [["2026-12-12", "17:00", "19:00"]], true, "Monday, December 14, 2026, 5 to 7 pm", "37043", "Clarksville")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.placeWord, "city");
assert.equal(C.areas("37043", "Clarksville"), "Around Clarksville");
assert.equal(C.state, "/christmas-events/tennessee", "state is the old state page, never the state guide");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name) || C.wkLandmark.re.test(dsc), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
