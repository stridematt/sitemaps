// Dec 19 2026: a sponsored booking button on a city guide card keeps its own wording and commission note (mdCardCta)
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const cal = JSON.stringify({ n: "Pershing Square Holiday Ice Rink", d: [["2026-11-12", "", "", "2027-01-03"]] }).replace(/"/g, "&quot;");
const card = (book) => `<html><head></head><body><section class="rtt-pe-ride" id="ev-x" data-cal="${cal}"><p class="rtt-pe-ride__op"><span class="rtt-pe-tag">Ice skating</span></p><h3><a class="rtt-evp-h" href="/christmas-events/x">Pershing Square Holiday Ice Rink</a></h3>${book}</section></body></html>`;
const sp = M.mdCardCta(card(`<a class="rtt-pe-ride__book" href="https://fareharbor.com/embeds/book/x/items/1/" target="_blank" rel="noopener sponsored" data-ke-skip="" data-no-rbo=""><span class="rtt-xb"><span>Book skate tickets</span><small>Skate rental included. We earn a small commission when you book here.</small></span></a>`), "2026-12-19");
assert.ok(sp.includes('<span class="rtt-cta__h">Book skate tickets</span>'), sp);
assert.ok(sp.includes("We earn a small commission when you book here.") && !sp.includes("Photos, prices and directions"));
assert.ok(/rel="noopener sponsored" data-ke-skip="" data-no-rbo=""/.test(sp), "the link keeps its attributes");
const plain = M.mdCardCta(card(`<a class="rtt-pe-ride__book" href="/christmas-events/x" data-rtt-evp="x"><span class="rtt-xb"><span>See photos, dates and full details</span><small>Hours, prices and directions</small></span></a>`), "2026-12-19");
assert.ok(!plain.includes(">See photos, dates and full details<") && plain.includes("rtt-cta__h"), "an ordinary card still gets the generated label");
console.log("ok sponsored cta");
