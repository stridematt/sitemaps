// Last day of the season (Dec 18 2026, Matt on Calera): the ride page, sticky bar and checking popup say it is the
// Dates are in 2037 (same calendar as 2026) so the checks do not depend on today's date.
// last day and name the trains still to run, only when one date is left. Run: node test/lastday.test.mjs
import assert from "node:assert/strict";
import * as TR from "../src/trains.js";

let n = 0; const ok = (m) => { n++; console.log("ok", m); };
const base = { id: "al-x", name: "Christmas at the Station", town: "Calera", railroad: "Heart of Dixie Railroad Museum", st: "AL", tz: "-06:00",
  exact: true, dates: ["2037-12-05", "2037-12-12", "2037-12-19"], times: ["10:00", "13:00"], price_low: 20, fhdn: 1,
  book: "https://fareharbor.com/embeds/book/x/items/1/", fh_open: 1, fh_at: Date.now(), fh_next: "2037-12-19", page: "/christmas-train-rides/alabama/x" };

{ const f = TR.trFinalDay(base, "2037-12-18");
  assert.ok(f && f.d === "2037-12-19" && f.say === "10 am and 1 pm" && f.short === "Sat, Dec 19" && !f.today);
  ok("one date left: the last day and both trains"); }

{ assert.equal(TR.trFinalDay({ ...base, dates: ["2037-12-19", "2037-12-20"] }, "2037-12-18"), null);
  ok("two dates left: not the last day"); }

{ assert.equal(TR.trFinalDay({ ...base, sold_dates: ["2037-12-19"] }, "2037-12-18"), null);
  ok("last date sold out: no last day line"); }

{ const h = TR.trHeroGo(base, "2037-12-18", { k: "open" });
  assert.ok(h.includes("Last day Sat, Dec 19") && h.includes("Final trains 10 am and 1 pm") && !h.includes("Next train"));
  const b = TR.trStickyBar(base, "2037-12-18", { k: "open" });
  assert.ok(b.includes("Last day Sat, Dec 19: 10 am and 1 pm"));
  ok("hero and sticky bar say last day and the train times"); }

{ const h = TR.trCheckPop(base, "2037-12-18");
  assert.ok(h.includes('data-variant="last_day"') && h.includes("Last day: seats still open") && h.includes("Last day of the season"));
  assert.ok(h.includes("Saturday, Dec 19 is the last day of the season, with the final trains at 10 am and 1 pm"));
  assert.ok(!/[–—!]/.test(h.match(/rtt-cp__urg[^]*?<\/p>/)[0]), "no dashes or exclamation marks in the line");
  ok("popup: last day heading, tiles and urgency line"); }

{ const h = TR.trCheckPop({ ...base, dates: ["2037-12-19", "2037-12-20"], fh_open: 2 }, "2037-12-18");
  assert.ok(!h.includes("last_day") && !h.includes("last day of the season"));
  ok("popup unchanged while more dates remain"); }

console.log(`${n} passed`);
