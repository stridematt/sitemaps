// Austin's this-weekend page (wk-cities/austin-tx.js). Run: node test/wk-city-austin-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/austin-tx";
await loadAllMoves(); freezeClock();
const EV = [
  ["a-a", "austin-trail-of-lights-austin-tx", "Austin Trail of Lights", [["2026-12-10", "18:00", "22:00", "2026-12-23"]], false, "Thursday, December 10 to Wednesday, December 23, 2026", "2026-12-10T18:00:00-06:00", "2026-12-23T22:00:00-06:00", "78704", "Austin", "TX"],
  ["a-b", "the-nutcracker-austin-tx", "The Nutcracker", [["2026-12-12", "14:00", "16:00"], ["2026-12-13", "14:00", "16:00"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T14:00:00-06:00", "2026-12-13T16:00:00-06:00", "78704", "Austin", "TX"],
  ["a-c", "ice-rodeo-at-four-seasons-hotel-austin-austin-tx", "Ice Rodeo at Four Seasons Hotel Austin", [["2026-11-26", "11:00", "21:00", "2027-01-03"]], false, "Thursday, November 26, 2026 to Sunday, January 3, 2027", "2026-11-26T11:00:00-06:00", "2027-01-03T21:00:00-06:00", "78701", "Austin", "TX"],
  ["a-d", "santa-photos-at-the-domain-austin-tx", "Santa Photos at The Domain", [["2026-11-27", "11:00", "19:00", "2026-12-24"]], false, "Friday, November 27 to Thursday, December 24, 2026", "2026-11-27T11:00:00-06:00", "2026-12-24T19:00:00-06:00", "78758", "Austin", "TX"],
  ["a-e", "mozarts-festival-of-lights-austin-tx", "Mozart's Festival of Lights", [["2026-11-21", "18:00", "23:00", "2027-01-03"]], true, "Saturday, November 21, 2026 to Sunday, January 3, 2027", "2026-11-21T18:00:00-06:00", "2027-01-03T23:00:00-06:00", "78703", "Austin", "TX"],
  ["a-f", "traditional-christmas-at-pioneer-farms-austin-tx", "Traditional Christmas at Pioneer Farms", [["2026-12-12", "10:00", "16:00"]], false, "Saturday, December 12, 2026, 10:00 am to 4:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T16:00:00-06:00", "78754", "Austin", "TX"],
  ["a-g", "lost-pines-christmas-parade-bastrop-tx", "Lost Pines Christmas Parade", [["2026-12-12", "18:00", "20:00"]], true, "Saturday, December 12, 2026, 6:00 to 8:00 pm", "2026-12-12T18:00:00-06:00", "2026-12-12T20:00:00-06:00", "78602", "Bastrop", "TX"]];
const p = commonChecks(assert, BASE, EV);
// Austin's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("78704", "South Austin"), "Zilker and South Congress"); assert.equal(C.hood("78758", "North Austin"), "the Domain");
assert.equal(C.areas("78738", "Bee Cave"), "West Austin"); assert.equal(C.areas("78602", "Bastrop"), "Around Austin");
assert.equal(C.areas("78745", "Sunset Valley"), "South Austin"); assert.equal(C.areas("", "Austin"), "Downtown");
assert.ok(p.includes("capmetro.org"), "the CapMetro note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindl|transitchicago|ridemetro/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Austin this-weekend page");
