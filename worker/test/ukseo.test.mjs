import assert from "node:assert/strict";
import { ukCitySeo } from "../src/hubnet.js";
const hl = ["Winter Wonderland", "the Cathedral Christmas Market", "Sleeping Beauty at the Northcott"];
const sun = ukCitySeo({ city: "Exeter", day: "2026-12-06", wk: ["2026-12-06"], today: 14, weekend: 14, free: 3, hl });
assert.equal(sun.title, "Christmas Events for Kids in Exeter Today, Sunday 6 December");
assert.ok(sun.desc.startsWith("14 Christmas events for kids in Exeter today (Sunday 6 December), 3 free: Winter Wonderland"));
const wd = ukCitySeo({ city: "Manchester", day: "2026-12-09", wk: ["2026-12-12", "2026-12-13"], weekend: 31, free: 0, hl: [] });
assert.equal(wd.title, "Christmas Events in Manchester This Weekend, 12 and 13 Dec");
assert.equal(wd.desc, "31 Christmas events for kids in Manchester this weekend (12 and 13 December), with times and prices.");
const ny = ukCitySeo({ city: "Cardiff", day: "2026-12-30", wk: ["2027-01-02", "2027-01-03"], weekend: 9, hl });
assert.ok(/2 and 3 January/.test(ny.title), ny.title);
for (const r of [sun, wd, ny]) { assert.ok(r.title.length <= 60, r.title); assert.ok(r.desc.length <= 158, r.desc); assert.ok(!/[–—!]/.test(r.title + r.desc)); }
console.log("ukseo ok");
