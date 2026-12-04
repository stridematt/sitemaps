// Long runs get one Event node for the whole run; short runs keep a node per date.
import assert from "node:assert/strict";
import { mdLd } from "../src/index.js";
const LD_DATE_CAP = 8;
const card = (id, href, d) => `<section class="rtt-pe-ride" id="${id}" data-cal="${JSON.stringify({ n: id, d }).replace(/"/g, "&quot;")}"><h3>${id}</h3><a class="rtt-evp-h" href="${href}">x</a></section>`;
const dates = (k) => Array.from({ length: k }, (_, i) => [`2026-12-${String(i + 1).padStart(2, "0")}`, "10:00", "12:00"]);
const node = (id, u) => ({ "@type": "Event", "@id": `p#event-${id}`, name: id, url: u, startDate: "2026-12-01T10:00:00-06:00", description: "d" });
const ld = { "@context": "https://schema.org", "@graph": [node("long", "/e/long"), node("short", "/e/short")] };
const html = card("ev-long", "/e/long", dates(LD_DATE_CAP + 5)) + card("ev-short", "/e/short", dates(3)) + `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
const ids = new Map(); const out = mdLd(html, ids);
const g = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
const long = g.filter((x) => x.url === "/e/long"), short = g.filter((x) => x.url === "/e/short");
assert.equal(long.length, 1, "long run: one node");
assert.equal(long[0].startDate, "2026-12-01T10:00:00-06:00");
assert.equal(long[0].endDate, `2026-12-${LD_DATE_CAP + 5}T12:00:00-06:00`);
assert.equal(long[0].description, "d");
assert.equal(ids.get("ev-long"), "p#event-long");
assert.equal(short.length, 3, "short run: a node per date");
console.log("ok long runs capped\n1 passed");
