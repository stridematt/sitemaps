import assert from "node:assert";
import fs from "node:fs";
import { planPast } from "../src/index.js";
const h = fs.readFileSync("/home/claude/knoxville-tn/new_stored.html", "utf8");
const a = planPast(h, "2026-12-03"), b = planPast(h, "2026-12-14");
const lis = (x) => (x.match(/<li\b/g) || []).length;
assert.equal(planPast(h, "2026-12-01"), h);                  // nothing over yet: page unchanged
assert.ok(lis(b) < lis(a));                                   // stops for events over by Dec 14 are gone
assert.ok(b.includes('class="rtt-pl__past"') && !a.includes('class="rtt-pl__past"'));
assert.equal(planPast(b, "2026-12-14"), b);                   // runs twice, same page
assert.equal((b.match(/<section class="rtt-pe-ride/g) || []).length, (h.match(/<section class="rtt-pe-ride/g) || []).length);   // cards untouched
console.log("ok plan past", lis(a) - lis(b), "items dropped by Dec 14");
