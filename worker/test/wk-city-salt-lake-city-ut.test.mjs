// Salt Lake City's this-weekend page (wk-cities/salt-lake-city-ut.js). Run: node test/wk-city-salt-lake-city-ut.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/salt-lake-city-ut";
await loadAllMoves(); freezeClock();
const EV = [
  ["u-a", "hogle-holidays-zoolights-salt-lake-city-ut", "Hogle Holidays (ZooLights)", [["2026-12-03", "17:30", "21:00", "2026-12-23"]], false, "Thursday, December 3 to Wednesday, December 23, 2026", "2026-12-03T17:30:00-07:00", "2026-12-23T21:00:00-07:00", "84108", "Salt Lake City", "UT"],
  ["u-b", "gingerbread-jamboree-at-main-salt-lake-city-ut", "Gingerbread Jamboree at Main", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10:00 am to 12:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T12:00:00-07:00", "84111", "Salt Lake City", "UT"],
  ["u-c", "gallivan-center-ice-rink-salt-lake-city-ut", "Gallivan Center Ice Rink", [["2026-11-17", "12:00", "22:00", "2027-03-08"]], false, "Tuesday, November 17, 2026 to Monday, March 8, 2027", "2026-11-17T12:00:00-07:00", "2027-03-08T22:00:00-07:00", "", "Salt Lake City", "UT"],
  ["u-d", "nutcracker-tea-party-south-jordan-ut", "Nutcracker Tea Party", [["2026-12-12", "14:00", "15:30"]], true, "Saturday, December 12, 2026, 2:00 to 3:30 pm", "2026-12-12T14:00:00-07:00", "2026-12-12T15:30:00-07:00", "84095", "South Jordan", "UT"],
  ["u-e", "a-visit-with-santa-kearns-ut", "A Visit with Santa in Kearns", [["2026-12-12", "11:00", "13:00"]], true, "Saturday, December 12, 2026, 11:00 am to 1:00 pm", "2026-12-12T11:00:00-07:00", "2026-12-12T13:00:00-07:00", "84118", "Kearns", "UT"],
  ["u-f", "luminaria-at-thanksgiving-point-lehi-ut", "Luminaria at Thanksgiving Point", [["2026-11-12", "17:30", "22:00", "2027-01-09"]], false, "Thursday, November 12, 2026 to Saturday, January 9, 2027", "2026-11-12T17:30:00-07:00", "2027-01-09T22:00:00-07:00", "", "Lehi", "UT"],
  ["u-g", "breakfast-with-santa-at-union-station-ogden-ut", "Breakfast with Santa at Union Station", [["2026-12-12", "09:00", "11:00"]], false, "Saturday, December 12, 2026, 9:00 to 11:00 am", "2026-12-12T09:00:00-07:00", "2026-12-12T11:00:00-07:00", "84401", "Ogden", "UT"]];
const p = commonChecks(assert, BASE, EV);
// Salt Lake City's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("", "Salt Lake City"), "Downtown"); assert.equal(C.areas("", "Lehi"), "Utah County"); assert.equal(C.areas("", "Draper"), "South Valley");
assert.equal(C.areas("84401", "Ogden"), "Ogden and Davis County"); assert.equal(C.areas("84060", "Park City"), "Around Salt Lake City"); assert.equal(C.areas(undefined, undefined), "Around Salt Lake City");
assert.equal(C.hood("84101", "Downtown"), "Temple Square and the Gateway"); assert.equal(C.hood("84111", "Downtown"), "Downtown");
assert.ok(p.includes("rideuta.com"), "the UTA note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindlmarket Chicago|ridemetro|River Walk/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Salt Lake City this-weekend page");
