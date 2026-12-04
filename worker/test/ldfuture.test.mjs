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
console.log("ok future runs keep schema\n1 passed");
