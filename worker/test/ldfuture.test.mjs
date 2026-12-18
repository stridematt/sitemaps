// A node saved with only its first (past) date stays while its card still has dates to come.
import assert from "node:assert/strict";
import { healCity, mdLd } from "../src/index.js";
const card = (id, href, d) => `<section class="rtt-pe-ride" id="${id}" data-cal="${JSON.stringify({ n: id, d }).replace(/"/g, "&quot;")}"><h3>${id}</h3><a class="rtt-evp-h" href="${href}">x</a></section>`;
const node = (id, u, s) => ({ "@type": "Event", "@id": `p#event-${id}`, name: id, url: u, startDate: s, endDate: s });
const ld = { "@context": "https://schema.org", "@graph": [node("run", "/e/run", "2026-11-21T13:30:00-06:00"), node("over", "/e/over", "2026-11-22T10:00:00-06:00"), node("next", "/e/next", "2026-12-10T10:00:00-06:00")] };
const html = "<html><head><title>3 Christmas events for kids</title></head><body>" +
  card("ev-run", "/e/run", [["2026-11-21", "13:30", "16:30", ""], ["2026-12-05", "13:30", "16:30", ""], ["2026-12-20", "13:30", "16:30", ""]]) +
  card("ev-over", "/e/over", [["2026-11-22", "10:00", "", ""]]) +
  card("ev-next", "/e/next", [["2026-12-10", "10:00", "", ""]]) +
  `<script type="application/ld+json">${JSON.stringify(ld)}</script></body></html>`;
const out = healCity(html, "2026-12-03") || html;
const ids = (h) => JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].map((x) => x["@id"]);
const healed = ids(out);
assert.ok(healed.includes("p#event-run"), "run with dates to come keeps its node");
assert.ok(!healed.includes("p#event-over"), "event that is over loses its node");
assert.ok(healed.includes("p#event-next"));
const g = JSON.parse(mdLd(out).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].filter((x) => x.url === "/e/run");
assert.equal(g.length, 3, "mdLd expands the run to a node per date");
// Dec 18 2026: given the day, the nights that have passed get no node (Chicago served 24 ended Events)
const g2 = JSON.parse(mdLd(out, null, null, "2026-12-06").match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].filter((x) => x.url === "/e/run");
assert.equal(g2.length, 1, "only the night still to come keeps a node");
assert.ok(g2[0].startDate.startsWith("2026-12-20"), "the remaining node is the Dec 20 night");
assert.equal(g2[0]["@id"], "p#event-run", "the kept node is the full main node");
console.log("ok future runs keep schema\nok passed nights dropped\n2 passed");
