// Dec 18 2026 (Matt: "make sure it is included on the pages too"): the weekend count shows in the ride page hero and the
// sticky ticket bar, not only the popup. Dates are in 2037 (same calendar as 2026) so the checks do not depend on today's date.
import assert from "node:assert/strict";
import * as TR from "../src/trains.js";
let n = 0; const ok = (m) => { n++; console.log("ok", m); };
const t = { id: "x", name: "Holiday Express", town: "Portland", st: "OR", tz: "-08:00", exact: true, price_low: 25, fhdn: 1,
  sched: { "2037-12-19": ["10:00", "13:00"], "2037-12-20": ["10:00", "13:00"], "2037-12-26": ["10:00"] }, sold_times: { "2037-12-19": ["10:00"] },
  story: { cp_count: "weekend" }, status_checked: "2037-12-18", book: "https://fareharbor.com/embeds/book/x/items/1/", page: "/christmas-train-rides/oregon/x" };
{ assert.match(TR.trHeroGo(t, "2037-12-18"), /3 trains left this weekend/); ok("hero shows the weekend count"); }
{ assert.match(TR.trStickyBar(t, "2037-12-18"), /3 trains left this weekend/); ok("sticky bar shows the weekend count"); }
{ assert.doesNotMatch(TR.trHeroGo({ ...t, story: {} }, "2037-12-18"), /left this weekend/); ok("ride not opted in: no count"); }
console.log(`${n} checks passed`);
