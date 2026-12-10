// Wisconsin this-weekend page (wk-cities/wisconsin-wi.js, Dec 10 2026, Wisconsin pass 2: the state guide).
// Run: node test/wk-city-wisconsin-wi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/wisconsin-wi";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "WI"];
const BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]], SAT = (a, b) => [["2026-12-12", a, b]];
const EV = [ev("a", "schoolhouse-christmas-trolley-express-eau-claire-wi", "Schoolhouse Christmas Trolley Express in Eau Claire", BOTH("12:00", "15:00"), false, "Weekends through December 20, 2026", "54703", "Eau Claire"),
  ev("b", "tree-of-light-in-downtown-wisconsin-dells-wi", "Tree of Light in Downtown Wisconsin Dells", BOTH("16:30", "23:00"), true, "Every night, 4:30 to 11 pm, through mid-January 2027", "53965", "Wisconsin Dells"),
  ev("c", "saturdays-with-santa-and-free-wagon-rides-in-downtown-baraboo-wi", "Saturdays with Santa and Free Wagon Rides in Downtown Baraboo", SAT("11:00", "14:00"), true, "Saturdays, 11 am to 2 pm", "53913", "Baraboo"),
  ev("d", "wakanda-wonderland-at-the-russell-j-rassbach-heritage-museum-menomonie-wi", "Wakanda Wonderland at the Russell J. Rassbach Heritage Museum in Menomonie", SAT("13:00", "19:00"), true, "Saturday, December 12, 2026, 1 to 7 pm", "54751", "Menomonie"),
  ev("e", "history-for-the-holiday-self-guided-christmas-tours-at-the-octagon-watertown-wi", "History for the Holiday Self-Guided Christmas Tours at the Octagon House Museum in Watertown", BOTH("11:00", "15:00"), false, "December 12 and 13, 2026, 11 am to 3 pm", "53094", "Watertown"),
  ev("f", "santa-at-kenosha-history-center-wi", "Santa at Kenosha History Center", SAT("10:00", "14:00"), true, "Saturdays, December 12 and 19, 2026, 10 am to 2 pm", "53140", "Kenosha")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("54729", "Chippewa Falls"), "Eau Claire, Hudson and the west");
assert.equal(C.areas("54650", "Onalaska"), "Eau Claire, Hudson and the west");
assert.equal(C.areas("53913", "Baraboo"), "Madison, Baraboo and the Dells");
assert.equal(C.areas("53140", "Kenosha"), "Kenosha, Watertown and Milwaukee");
assert.equal(C.areas("54913", "Appleton"), "Green Bay and the Fox Cities");
assert.equal(C.areas("53511", "Beloit"), "Janesville, Beloit and Lake Geneva");
assert.ok(C.poolTop === 50 && C.pool.length === 4 && C.pool.includes("/christmas-events/madison-wi") && C.wkLeave.bases.includes("/christmas-events/milwaukee-wi"), "state pool (every Wisconsin guide), capped, Milwaukee left to its own weekend page");
assert.equal(C.state, "/christmas-events/wisconsin", "state is the old state page, never the state guide (Missouri lesson)");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
