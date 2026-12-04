import assert from "node:assert";
import { BA, BA_META, bookAhead, baHtml, baLink, baItems, baAvail, baFromRows, baWhen } from "../src/bookahead.js";
import { maskOf } from "../src/offers.js";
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
// every pick has its facts; filters, badges and the price line
for (const [, [, items]] of Object.entries(BA)) for (const it of items) assert.ok(BA_META[it[1]], "no facts for " + it[1]);
assert.ok(/data-ba-k="lights"/.test(o) && /data-ba-k="under30"/.test(o), "NYC gets filter chips");
assert.ok(!/class="rtt-ba__bar"/.test(baHtml("/texas-events/austin/best-christmas-activities", "2026-12-04")), "one pick: no filters");
assert.ok(o.includes(">Lowest price<"), "cheapest per-person pick is marked");
assert.ok(/<b>\$21<\/b>a person/.test(o), "price leads with the number");
assert.ok(/<b>\$225<\/b>a carriage<span class="rtt-ba__grp">One price for your group/.test(o), "group prices say so");
assert.ok(/<li>Open after Christmas<\/li>/.test(o));
// open dates: only bookable days, unknown guide is a 404, a failed call is skipped
{
  const calls = [];
  const fake = async (url) => { calls.push(url); if (url.includes("item_pks=128260")) throw new Error("down");
    return new Response(JSON.stringify({ availabilities: [{ date: "2026-12-06", status: "bookable" }, { date: "2026-12-05", status: "calltobook" }, { date: "2026-12-05", status: "bookable" }] })); };
  const r = await baAvail(new Request("https://x.test/__rtt/ba-avail?p=" + encodeURIComponent(NY)), null, fake, Date.parse("2026-12-04T20:00:00Z"));
  const j = await r.json();
  assert.deepEqual(j.items["725436"].dates, ["2026-12-05", "2026-12-06"]);
  assert.ok(!("128260" in j.items));
  assert.ok(calls.every((c) => c.startsWith("https://fareharbor.com/api/embed/") && c.includes("start_date=2026-12-04")));
  assert.equal((await baAvail(new Request("https://x.test/__rtt/ba-avail?p=/nope"), null, fake)).status, 404);
}
// guides fed from rally-offers: only visible offers, reviewed first, dates from the calendar, city from the path
{
  const now = Date.parse("2026-12-04T20:00:00Z");
  const row = (item, extra = {}) => ({ id: "fareharbor:co:" + item, provider: "fareharbor", company: "co", item: String(item), name: "Pick " + item, operator: "Op", place: "Town", tz: "America/Chicago", kinds: "lights", basis: "person", price_text: "$20 a person", price_low: 20, tier: "auto", base: "2026-12-04", mask: maskOf("2026-12-04", ["2026-12-05", "2026-12-20"]), next_open: "2026-12-05", last_open: "2026-12-20", checked_at: "2026-12-04T19:00:00Z", fails: 0, pstatus: "on", pfails: 0, ...extra });
  const g = baFromRows("/texas-events/el-paso/best-christmas-activities", [row(1), row(2, { tier: "reviewed", next_open: "2026-12-10" }), row(3, { checked_at: "2026-12-01T00:00:00Z" })], now);
  assert.equal(g.city, "El Paso");
  assert.deepEqual(g.items.map((x) => x[1]), [2, 1], "reviewed first, stale left out");
  assert.equal(g.items[1][5], "Dec 5 to 20");
  const h = baHtml("/texas-events/el-paso/best-christmas-activities", "2026-12-04", g);
  assert.ok(h.includes("to book ahead in El Paso") && h.includes('data-ba="2"'));
  assert.equal(baFromRows("/x/y/z", [row(4, { mask: maskOf("2026-12-04", ["2026-12-03"]) })], now), null, "nothing open: no section");
  assert.equal(baWhen("2026-12-28", "2027-01-03"), "Dec 28 to Jan 3");
}
console.log("ok book ahead", Object.keys(BA).length, "guides,", ids.size, "picks");
