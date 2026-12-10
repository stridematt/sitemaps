// Illinois this-weekend page (wk-cities/illinois-il.js, Dec 10 2026, Illinois pass 2: the state guide).
// Run: node test/wk-city-illinois-il.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/illinois-il";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "IL"];
const BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]], SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]];
const EV = [ev("a", "light-up-the-park-chatham-il", "Light Up the Park in Chatham", BOTH("18:00", "21:00"), false, "Thursday through Sunday to December 27, 6 to 9 pm", "62629", "Chatham"),
  ev("b", "holiday-glow-at-allerton-park-monticello-il", "Holiday GLOW at Allerton Park in Monticello", BOTH("17:00", "21:00"), false, "Nightly through December 31, 5 to 9 pm", "61856", "Monticello"),
  ev("c", "folepis-winter-wonderland-east-peoria-il", "Folepi&rsquo;s Winter Wonderland in East Peoria", BOTH("17:00", "23:00"), false, "Nightly to January 3, 2027", "61611", "East Peoria"),
  ev("d", "all-aglow-at-nicholas-conservatory-and-gardens-rockford-il", "All Aglow at Nicholas Conservatory and Gardens in Rockford", BOTH("17:00", "23:00"), true, "Dusk to dawn to January 10, 2027", "61107", "Rockford"),
  ev("e", "kankakee-christmas-parade-il", "Kankakee Christmas Parade", SAT("16:30", ""), false, "Saturday, December 12, 2026, 4:30 pm", "60901", "Kankakee"),
  ev("f", "santa-at-nickel-plate-station-edwardsville-il", "Santa at Nickel Plate Station in Edwardsville", SAT("13:00", "16:00"), true, "Saturdays 1 to 4 pm to December 19", "62025", "Edwardsville"),
  ev("g", "holiday-in-whoville-champaign-il", "Holiday in Whoville in Champaign", SUN("12:00", "17:00"), false, "Sunday, December 13, 2026, noon to 5 pm", "61820", "Champaign")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("61107", "Rockford"), "Rockford and Northern Illinois");
assert.equal(C.areas("60115", "DeKalb"), "Rockford and Northern Illinois");
assert.equal(C.areas("61602", "Peoria"), "Peoria, Normal and the Quad Cities");
assert.equal(C.areas("61761", "Normal"), "Peoria, Normal and the Quad Cities");
assert.equal(C.areas("62523", "Decatur"), "Champaign, Springfield and Kankakee");
assert.equal(C.areas("60901", "Kankakee"), "Champaign, Springfield and Kankakee");
assert.equal(C.areas("62220", "Belleville"), "Metro East and Southern Illinois");
assert.equal(C.areas("60137", "Glen Ellyn"), "Chicago and the Suburbs");
assert.ok(C.poolTop === 50 && C.pool.length === 8 && C.pool.includes("/christmas-events/chicago-il") && C.pool.includes("/christmas-events/north-shore-il"), "state pool: every Illinois guide, capped");
assert.equal(C.state, "/christmas-events/illinois", "state is the old state page, never the state guide (Missouri lesson)");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
