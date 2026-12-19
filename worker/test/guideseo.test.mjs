// Dec 19 2026: a guide's description names each event once, and an event ending within four days goes behind the
// ones that run longer (guideSeo tops, guideCardEnds)
import assert from "node:assert/strict";
import fs from "node:fs";
const M = await import("../src/index.js");
const card = (id, n, d) => `<section class="rtt-pe-ride" id="ev-${id}" data-cal="${JSON.stringify({ n, d }).replace(/"/g, "&quot;")}"><h3>${n}</h3></section>`;
const h = card("a", "Holiday Sing-Along", [["2026-12-19", "11:00", "", ""]]) + card("b", "L.A. Zoo Lights", [["2026-11-20", "", "", "2027-01-10"]]) + card("c", "Las Posadas", [["2026-12-16", "", "", ""], ["2026-12-24", "", "", ""]]);
const e = M.guideCardEnds(h);
assert.equal(e.get("holiday sing-along"), "2026-12-19");
assert.equal(e.get("l.a. zoo lights"), "2027-01-10");
assert.equal(e.get("las posadas"), "2026-12-24");
console.log("ok card ends");
assert.deepEqual(M.guideTopsOrder(h, ["Holiday Sing-Along", "L.A. Zoo Lights", "L.A. Zoo Lights", "Las Posadas"], "2026-12-19"), ["L.A. Zoo Lights", "Las Posadas", "Holiday Sing-Along"]);
assert.deepEqual(M.guideTopsOrder(h, ["Christkindlmarket", "Christkindlmarket", "ZooLights"], "2026-12-19"), ["Christkindlmarket", "ZooLights"]);
console.log("ok tops order");
// the stored guides, when they are on disk (fetched from the admin origin): run guideSeo and print the result
for (const c of ["chicago", "los-angeles"]) {
  const f = `/tmp/la2/st-${c}.html`; if (!fs.existsSync(f)) continue;
  const o = M.guideSeo(fs.readFileSync(f, "utf8"));
  const d = (o.match(/<meta name="description" content="([^"]*)/) || [])[1] || "";
  console.log(c, "|", (o.match(/<title>([^<]*)/) || [])[1], "|", d, d.length);
  const names = (d.split(/: /)[1] || "").replace(/\. Dates.*$/, "").split(/, | and /).filter(Boolean);
  assert.equal(new Set(names).size, names.length, "a name twice: " + d);
}
console.log("ok guide seo");
