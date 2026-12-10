// Shared fixtures for the South Carolina guides' this-weekend tests (wk-cities/<key>-sc.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "SC"];
export const G = {
  "lowcountry": [ev("a", "aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc", "Aquarium Aglow at the South Carolina Aquarium in Charleston", [["2026-12-11", "17:30", "21:00"], ["2026-12-12", "17:30", "21:00"], ["2026-12-13", "17:30", "21:00"]], false, "Select nights through December 31, 2026, 5:30 to 9 pm", "29401", "Charleston"),
    ev("b", "mount-pleasant-christmas-light-parade-sc", "Mount Pleasant Christmas Light Parade", [["2026-12-13", "17:30", "20:00"]], false, "Sunday, December 13, 2026, 5:30 to 8 pm", "29464", "Mount Pleasant"),
    ev("c", "folly-beach-christmas-parade-on-center-street-sc", "Folly Beach Christmas Parade on Center Street", [["2026-12-12", "12:00", ""]], true, "Saturday, December 12, 2026, noon", "29439", "Folly Beach"),
    ev("d", "summerville-christmas-parade-sc", "Summerville Christmas Parade", [["2026-12-13", "14:00", "16:00"]], false, "Sunday, December 13, 2026, 2 to 4 pm", "29483", "Summerville")],
  "grand-strand": [ev("a", "winter-wonderland-at-the-beach-myrtle-beach-sc", "Winter Wonderland at The Beach in Myrtle Beach", [["2026-11-25", "17:00", "21:00", "2027-01-02"]], false, "Nightly Nov 25, 2026 to Jan 2, 2027, 5 to 9 pm", "29577", "Myrtle Beach"),
    ev("b", "nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc", "Nights of a Thousand Candles at Brookgreen Gardens", [["2026-12-11", "16:00", "21:00"], ["2026-12-12", "16:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], false, "Select evenings through January 3, 2027, 4 to 9 pm", "29576", "Murrells Inlet"),
    ev("c", "conway-chamber-of-commerce-christmas-parade-sc", "Conway Chamber of Commerce Christmas Parade", [["2026-12-12", "10:00", ""]], false, "Saturday, December 12, 2026, 10 am", "29526", "Conway"),
    ev("d", "the-great-christmas-light-show-little-river-sc", "The Great Christmas Light Show in Little River", [["2026-11-23", "17:30", "21:30", "2026-12-30"]], false, "Nightly to December 30, 2026", "29566", "Little River")],
  "midlands": [ev("a", "west-columbia-holiday-parade-of-lights-and-parade-day-sc", "West Columbia Holiday Parade of Lights and Parade Day", [["2026-12-12", "12:00", "19:00"]], true, "Saturday, December 12, 2026, noon to 7 pm", "29169", "West Columbia"),
    ev("b", "fireflies-holiday-lights-columbia-sc", "Fireflies Holiday Lights in Columbia", [["2026-12-11", "18:00", "21:00"], ["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "Every night 6 to 9 pm", "29201", "Columbia"),
    ev("c", "santa-saturdays-columbia-sc", "Santa Saturdays in Columbia", [["2026-12-12", "11:00", "15:00"]], false, "Saturdays December 12 and 19, 2026, 11 am to 3 pm", "29201", "Columbia"),
    ev("d", "santas-village-at-swan-lake-sumter-sc", "Santa’s Village at Swan Lake in Sumter", [["2026-12-11", "18:00", "20:00"], ["2026-12-12", "18:00", "20:00"]], true, "Fridays and Saturdays, 6 to 8 pm", "29150", "Sumter")],
  "south-carolina": [ev("a", "christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc", "Christmas Candlelight Tours at Historic Brattonsville in McConnells", [["2026-12-12", "15:00", "21:00"], ["2026-12-13", "15:00", "21:00"]], false, "Saturday and Sunday, December 12 and 13, 2026, 3 to 9 pm", "29726", "McConnells"),
    ev("b", "magic-of-lights-at-hollywild-animal-preserve-wellford-sc", "Magic of Lights at Hollywild Animal Preserve", [["2026-12-11", "17:30", "22:00"], ["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "21:00"]], false, "Nightly through January 2, 2027, from 5:30 pm", "29385", "Wellford"),
    ev("c", "lake-wylie-holiday-boat-parade-sc", "Lake Wylie Holiday Boat Parade", [["2026-12-12", "18:30", "19:00"]], false, "Saturday, December 12, 2026, 6:30 pm", "29710", "Lake Wylie"),
    ev("d", "free-santa-night-in-the-park-anderson-sc", "Free Santa Night in the Park in Anderson", [["2026-12-12", "16:00", "19:00"]], true, "Saturday, December 12, 2026, 4 to 7 pm", "29624", "Anderson")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-sc`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|, AZ\b|, VA\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
