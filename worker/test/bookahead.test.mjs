import assert from "node:assert";
import { BA, bookAhead, baHtml, baLink, baItems } from "../src/bookahead.js";
import { EXT_PAGES } from "../src/index.js";

// every guide with picks is a live flagship (EXT_PAGES), so the hook runs there
for (const p of Object.keys(BA)) assert.ok(EXT_PAGES.has(p), "not a flagship: " + p);

// item shape, links and copy rules
const ids = new Set();
for (const [p, [city, items]] of Object.entries(BA)) {
  assert.ok(city && items.length, p);
  for (const it of items) {
    assert.equal(it.length, 11, p + " " + it[2]);
    const [co, id, name, , , , until, price, low, blurb] = it;
    assert.ok(/^[a-z0-9-]+$/.test(co) && Number.isInteger(id), name);
    assert.ok(!ids.has(id), "duplicate item " + id); ids.add(id);
    assert.ok(/^\d{4}-\d\d-\d\d$/.test(until), name);
    assert.ok(typeof low === "number" && low > 0, name);
    for (const s of [name, price, blurb]) { assert.ok(!/[–—!]/.test(s), "dash or exclamation: " + s); }
  }
}
assert.equal(baLink("x", 1), "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&bookable-only=yes&full-items=yes&marketplace=yes&flow=no");

// insertion: after trains, before the count box, once
const NY = "/new-york-events/new-york-city/best-christmas-activities";
const page = `<p>intro</p><section class="h rtt-plan rtt-plan--train" id="rtt-trains">t</section> <section class="rtt-conf rtt-conf--found">n</section><h2 class="rtt-fp__h rtt-fp__h--free">Free</h2>`;
const o = bookAhead(page, NY, "2026-12-04");
assert.ok(o.indexOf('id="rtt-book"') > o.indexOf('id="rtt-trains"') && o.indexOf('id="rtt-book"') < o.indexOf("rtt-conf--found"));
assert.equal(bookAhead(o, NY, "2026-12-04"), o);                          // never twice
assert.equal((o.match(/rel="sponsored noopener"/g) || []).length, BA[NY][1].length);
assert.ok(o.includes("data-ke-skip") && o.includes("may earn a commission"));
assert.ok(o.includes("<details class=\"rtt-ba__more\">"));                 // more than 3 fold away
// the JSON-LD parses and has one TouristTrip per card
const ld = JSON.parse(o.match(/<script type="application\/ld\+json" id="rtt-ba-ld">(.*?)<\/script>/)[1]);
assert.equal(ld.itemListElement.length, BA[NY][1].length);
assert.ok(ld.itemListElement.every((x) => x.item["@type"] === "TouristTrip" && x.item.offers.priceCurrency === "USD"));

// past items drop off; a guide with nothing left gets nothing
assert.ok(baItems(NY, "2026-12-07").items.every((it) => it[6] >= "2026-12-07"));
assert.equal(baHtml(NY, "2027-02-01"), "");
assert.equal(bookAhead(page, NY, "2027-02-01"), page);
// pages without picks are untouched; no anchor means no insert
assert.equal(bookAhead(page, "/illinois-events/chicago/best-christmas-activities", "2026-12-04"), page);
assert.equal(bookAhead("<p>x</p>", NY, "2026-12-04"), "<p>x</p>");
console.log("ok book ahead", Object.keys(BA).length, "guides,", ids.size, "picks");
