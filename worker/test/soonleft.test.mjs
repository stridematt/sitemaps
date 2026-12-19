// Trains left on the next two running days (Dec 18 2026, Matt on Portland): the checking popup says how many trains are
// still open, only when some departures on those days are already full. Run: node test/soonleft.test.mjs
import assert from "node:assert/strict";
import * as TR from "../src/trains.js";

let n = 0; const ok = (m) => { n++; console.log("ok", m); };
const base = { id: "or-x", name: "Holiday Express", town: "Portland", railroad: "Oregon Rail Heritage Foundation", st: "OR", tz: "-08:00",
  exact: true, sched: { "2026-12-19": ["10:00", "13:00", "14:30"], "2026-12-20": ["10:00", "13:00", "14:30"], "2026-12-27": ["10:00", "13:00", "14:30"] }, price_low: 25, fhdn: 1,
  book: "https://fareharbor.com/embeds/book/x/items/1/", fh_open: 3, fh_at: Date.now(), fh_next: "2026-12-19", page: "/christmas-train-rides/oregon/x", status_checked: "2026-12-18", cp_count: true };

{ const s = TR.trSoonLeft({ ...base, sold_times: { "2026-12-19": ["10:00", "14:30"], "2026-12-20": ["10:00"] } }, "2026-12-18");
  assert.equal(s.say, "Saturday has 1 train left and Sunday has 2. Book now.");
  ok("weekend with full trains: counts both days"); }

{ assert.equal(TR.trSoonLeft(base, "2026-12-18"), null);
  ok("nothing full: no count line"); }

{ const s = TR.trSoonLeft({ ...base, sold_times: { "2026-12-20": ["10:00", "14:30"] } }, "2026-12-19");
  assert.equal(s.say.split(".")[0].endsWith("has 1"), true);
  ok("second day short is enough to say it"); }

{ const h = TR.trCheckPop({ ...base, sold_times: { "2026-12-19": ["10:00", "14:30"], "2026-12-20": ["10:00"] } }, "2026-12-18");
  assert.match(h, /Saturday has 1 train left and Sunday has 2\. Book now\./);
  ok("popup urgency line uses the count"); }

{ const h = TR.trCheckPop({ ...base, sched: { "2026-12-19": ["10:00", "13:00", "14:30"] }, sold_times: { "2026-12-19": ["10:00"] } }, "2026-12-18");
  assert.match(h, /last day of the season/);
  ok("last day still wins over the count line"); }

{ assert.equal(TR.trSoonLeft({ ...base, status_checked: "2026-12-14", sold_times: { "2026-12-19": ["10:00"] } }, "2026-12-18"), null);
  ok("old seat check: no count line"); }

{ assert.equal(TR.trSoonLeft({ ...base, cp_count: false, sold_times: { "2026-12-19": ["10:00"] } }, "2026-12-18"), null);
  ok("ride not opted in: no count line"); }

console.log(`${n} checks passed`);
