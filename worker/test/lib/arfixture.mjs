// Shared fixtures for the Arkansas guides' this-weekend tests (wk-cities/<key>-ar.js, Dec 10 2026, state autopilot;
// docs/arkansas-regions.md; copied from ksfixture.mjs). The clock is Dec 9 2026 1 pm Eastern (wkfixture); the weekend is Dec 12 and 13.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "AR"];
export const G = {
  "northwest-arkansas": [ev("a", "bentonville-christmas-parade-ar", "Bentonville Christmas Parade", [["2026-12-12", "18:00", ""]], false, "Saturday, December 12, 2026, 6 pm", "72712", "Bentonville"),
    ev("b", "lights-of-the-ozarks-fayetteville-ar", "Lights of the Ozarks", [["2026-11-20", "17:00", "", "2027-01-01"]], true, "Nightly to January 1, 2027, 5 pm to 1 am", "72701", "Fayetteville"),
    ev("c", "rogers-historical-museum-holiday-open-house-ar", "Rogers Historical Museum Holiday Open House", [["2026-12-12", "10:00", "14:00"]], true, "Saturday, December 12, 2026, 10 am to 2 pm", "72756", "Rogers"),
    ev("d", "the-snowman-a-family-concert-fayetteville-ar", "The Snowman: A Family Concert in Fayetteville", [["2026-12-13", "14:00", ""]], false, "Sunday, December 13, 2026, 2 pm", "72701", "Fayetteville"),
    ev("e", "winter-mini-festival-at-springdale-public-library-ar", "Winter Mini Festival at Springdale Public Library", [["2026-12-12", "10:30", "12:00"]], false, "Saturday, December 12, 2026, 10:30 am to noon", "72764", "Springdale")],
  "fort-smith-area": [ev("a", "van-buren-christmas-parade-ar", "Van Buren Christmas Parade", [["2026-12-12", "18:00", "20:00"]], true, "Saturday, December 12, 2026, 6 to 8 pm", "72956", "Van Buren"),
    ev("b", "van-burens-christmas-at-the-parks-ar", "Van Buren&rsquo;s Christmas at the Parks", [["2026-11-20", "", "", "2027-01-01"]], false, "November 20, 2026 to January 1, 2027", "72956", "Van Buren"),
    ev("c", "fort-smith-public-library-24th-annual-holiday-open-house-ar", "Fort Smith Public Library 24th Annual Holiday Open House", [["2026-12-13", "13:00", "17:00"]], true, "Sunday, December 13, 2026, 1 to 5 pm", "72903", "Fort Smith"),
    ev("d", "holiday-in-whoville-van-buren-ar", "Holiday in Whoville in Van Buren", [["2026-12-12", "10:00", "15:00"]], false, "Saturday, December 12, 2026, 10 am to 3 pm", "72956", "Van Buren")],
  "arkansas": [ev("a", "van-buren-christmas-parade-ar", "Van Buren Christmas Parade", [["2026-12-12", "18:00", "20:00"]], true, "Saturday, December 12, 2026, 6 to 8 pm", "72956", "Van Buren"),
    ev("b", "holiday-lights-hot-springs-ar", "Holiday Lights at Garvan Woodland Gardens", [["2026-11-21", "17:00", "", "2026-12-31"]], false, "Nightly to December 31, 2026, 5 to 9:30 pm", "71913", "Hot Springs"),
    ev("c", "christmas-at-the-park-jonesboro-ar", "Christmas at the Park in Jonesboro", [["2026-11-26", "17:30", "20:30", "2026-12-17"]], false, "Nightly to December 24, 2026, from 5:30 pm", "72401", "Jonesboro"),
    ev("d", "west-memphis-christmas-parade-ar", "West Memphis Christmas Parade", [["2026-12-12", "10:30", ""]], false, "Saturday, December 12, 2026, 10:30 am", "72301", "West Memphis")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ar`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|Kansas\b|, AZ\b|, VA\b|, KS\b/.test(p.replace(/Arkansas/g, "")), k + ": nothing from another state");
  assert.ok(!/buenos-aires|navidad-con-ninos|cordoba-ar|rosario-ar/.test(p), k + ": nothing from Argentina");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
