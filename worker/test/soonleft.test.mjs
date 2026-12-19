// Trains left on the next two running days (Dec 18 2026, Matt on Portland): the checking popup says how many trains are
// Dates are in 2037 (same calendar as 2026) so the checks do not depend on today's date.
// still open, only when some departures on those days are already full. Run: node test/soonleft.test.mjs
import assert from "node:assert/strict";
import * as TR from "../src/trains.js";

let n = 0; const ok = (m) => { n++; console.log("ok", m); };
const base = { id: "or-x", name: "Holiday Express", town: "Portland", railroad: "Oregon Rail Heritage Foundation", st: "OR", tz: "-08:00",
  exact: true, sched: { "2037-12-19": ["10:00", "13:00", "14:30"], "2037-12-20": ["10:00", "13:00", "14:30"], "2037-12-27": ["10:00", "13:00", "14:30"] }, price_low: 25, fhdn: 1,
  book: "https://fareharbor.com/embeds/book/x/items/1/", fh_open: 3, fh_at: Date.now(), fh_next: "2037-12-19", page: "/christmas-train-rides/oregon/x", status_checked: "2037-12-18", cp_count: true };

{ const s = TR.trSoonLeft({ ...base, sold_times: { "2037-12-19": ["10:00", "14:30"], "2037-12-20": ["10:00"] } }, "2037-12-18");
  assert.equal(s.say, "Saturday has 1 train left and Sunday has 2. Book now.");
  ok("weekend with full trains: counts both days"); }

{ assert.equal(TR.trSoonLeft(base, "2037-12-18"), null);
  ok("nothing full: no count line"); }

{ const s = TR.trSoonLeft({ ...base, sold_times: { "2037-12-20": ["10:00", "14:30"] } }, "2037-12-19");
  assert.equal(s.say.split(".")[0].endsWith("has 1"), true);
  ok("second day short is enough to say it"); }

{ const h = TR.trCheckPop({ ...base, sold_times: { "2037-12-19": ["10:00", "14:30"], "2037-12-20": ["10:00"] } }, "2037-12-18");
  assert.match(h, /Saturday has 1 train left and Sunday has 2\. Book now\./);
  ok("popup urgency line uses the count"); }

{ const h = TR.trCheckPop({ ...base, sched: { "2037-12-19": ["10:00", "13:00", "14:30"] }, sold_times: { "2037-12-19": ["10:00"] } }, "2037-12-18");
  assert.match(h, /last day of the season/);
  ok("last day still wins over the count line"); }

{ assert.equal(TR.trSoonLeft({ ...base, status_checked: "2037-12-14", sold_times: { "2037-12-19": ["10:00"] } }, "2037-12-18"), null);
  ok("old seat check: no count line"); }

{ assert.equal(TR.trSoonLeft({ ...base, cp_count: false, sold_times: { "2037-12-19": ["10:00"] } }, "2037-12-18"), null);
  ok("ride not opted in: no count line"); }

{ const s = TR.trSoonLeft({ ...base, story: { cp_count: "weekend" }, cp_count: undefined, sold_times: { "2037-12-19": ["10:00", "14:30"], "2037-12-20": ["10:00"] } }, "2037-12-18");
  assert.equal(s.say, "3 trains are left this weekend. Book now.");
  ok("weekend mode adds Saturday and Sunday"); }

{ const s = TR.trSoonLeft({ ...base, status_checked: "2037-12-20", story: { cp_count: "weekend" }, cp_count: undefined, sched: { "2037-12-20": ["10:00", "13:00"] }, sold_times: { "2037-12-20": ["10:00"] } }, "2037-12-20");
  assert.equal(s.say, "1 train is left this weekend. Book now.");
  ok("weekend mode, one train left"); }

{ const s = TR.trSoonLeft({ ...base, cp_count: undefined, status_checked: "2037-12-19", story: { cp_line: { say: "Last 3 nights. Book now.", tag: "Last 3 nights", until: "2037-12-23" } } }, "2037-12-19");
  assert.equal(s.say, "Last 3 nights. Book now."); assert.equal(s.tag, "Last 3 nights");
  assert.equal(TR.trSoonLeft({ ...base, cp_count: undefined, status_checked: "2037-12-24", story: { cp_line: { say: "x", until: "2037-12-23" } } }, "2037-12-24"), null);
  ok("story cp_line is said word for word until its date"); }

console.log(`${n} checks passed`);
