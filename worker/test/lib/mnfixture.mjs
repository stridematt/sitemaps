// Shared fixtures for the Minnesota guides' this-weekend tests (wk-cities/<key>-mn.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "MN"];
export const G = {
  "west-metro": [ev("a", "black-family-light-show-minnetonka-mn", "Black Family Light Show in Minnetonka", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "21:00"]], false, "Nightly to January 10, 2027", "55305", "Minnetonka"),
    ev("b", "northern-lights-chaska-mn", "Northern Lights in Chaska", [["2026-12-12", "16:30", "21:30"], ["2026-12-13", "16:30", "21:30"]], false, "Nightly to January 3, 2027, 4:30 to 9:30 pm", "55318", "Chaska"),
    ev("c", "santa-day-at-the-otsego-fire-station-mn", "Santa Day at the Otsego Fire Station", [["2026-12-12", "14:00", "17:30"]], true, "Saturday, December 12, 2026, 2 to 5:30 pm", "55330", "Otsego"),
    ev("d", "holiday-open-house-at-goldfish-swim-school-minnetonka-mn", "Holiday Open House at Goldfish Swim School Minnetonka", [["2026-12-12", "12:00", "14:00"]], true, "Saturday, December 12, 2026, noon to 2 pm", "55345", "Minnetonka")],
  "south-metro": [ev("a", "christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn", "Christmas in the Village at Dakota City Heritage Village in Farmington", [["2026-12-12", "15:00", "20:00"], ["2026-12-13", "15:00", "19:00"]], false, "December 12 and 13, 2026", "55024", "Farmington"),
    ev("b", "trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn", "Trista Lights at Sever’s Drive-Thru Holiday Light Show in Shakopee", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "22:00"]], false, "Nightly to January 3, 2027, 5 to 10 pm", "55379", "Shakopee"),
    ev("c", "christmas-celebration-at-the-pond-house-bloomington-mn", "Christmas Celebration at the Pond House in Bloomington", [["2026-12-12", "13:00", "16:00"]], true, "Saturday, December 12, 2026, 1 to 4 pm", "55420", "Bloomington"),
    ev("d", "cpkc-holiday-train-at-depot-park-in-hastings-mn", "CPKC Holiday Train at Depot Park in Hastings", [["2026-12-12", "20:45", "21:15"]], true, "Saturday, December 12, 2026, 8:45 pm", "55033", "Hastings")],
  "minnesota": [ev("a", "the-nutcracker-a-duluth-tale-mn", "The Nutcracker: A Duluth Tale", [["2026-12-12", "15:00", ""], ["2026-12-13", "15:00", ""]], false, "December 11 to 13, 2026", "55802", "Duluth"),
    ev("b", "bentleyville-tour-of-lights-duluth-mn", "Bentleyville Tour of Lights in Duluth", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "21:00"]], true, "Nightly to December 26, 2026", "55802", "Duluth"),
    ev("c", "stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn", "Stroia Dance Studios presents The Nutcracker in Saint Cloud", [["2026-12-12", "14:00", ""], ["2026-12-13", "14:00", ""]], false, "December 11 to 13, 2026", "56301", "Saint Cloud"),
    ev("d", "wild-santa-5k-and-reindeer-run-duluth-mn", "Wild Santa 5K and Reindeer Run in Duluth", [["2026-12-12", "09:00", "13:00"]], false, "Saturday, December 12, 2026, 9 am", "55806", "Duluth")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-mn`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|, AZ\b|Wisconsin|, WI\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
