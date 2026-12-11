// The hub's A to Z: a town that shares a state's name carries its state code, so a bare state name only ever links to
// that state's guide (Dec 11 2026, Matt). Run: node test/hubstatenames.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const az = (st, path, items) => `<h4 class="xn-az__st" id="st-${st}"><a href="${path}">${st}</a></h4><ul class="xn-az__l" role="list">${items}</ul>`;
const html = `<html><body><script type="application/json" id="xn-data">{"c":[],"p":[[0,0,0,0,0,0,"x:columbus-oh"]]}</script>${az("ohio", "/ohio-events/best-christmas-activities", '<li><a href="/ohio-events/columbus/best-christmas-activities">Delaware</a></li><li><a href="/ohio-events/columbus/best-christmas-activities">Dublin</a></li>')}${az("wyoming", "/wyoming-events/best-christmas-activities", '<li><a href="/wyoming-events/best-christmas-activities">Wyoming</a></li>')}${az("pennsylvania", "/pennsylvania-events/best-christmas-activities", '<li><a href="/pennsylvania-events/best-christmas-activities">Washington</a></li>')}</body></html>`;
const out = M.healHub(html, { cities: { "/christmas-events/columbus-oh": [5, 0, "Columbus", "United States", "/ohio-events/best-christmas-activities", 1, []] }, countries: {}, total: { events: 100, cities: 10, cities_with_events: 10, countries: 1 } });
assert.ok(out.includes(">Delaware, OH</a>"), "Delaware, Ohio is labeled");
assert.ok(out.includes(">Washington, PA</a>"), "Washington, Pennsylvania is labeled");
assert.ok(out.includes(">Dublin</a>"), "other towns unchanged");
assert.ok(out.includes('best-christmas-activities">Wyoming</a>'), "a state's own name in its own section stays");
console.log("ok   hub state-name towns\n1 passed");
