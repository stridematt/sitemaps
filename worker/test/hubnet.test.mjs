import assert from "node:assert/strict";
import { hubNumbersHtml, hubWeekendHtml, hubNetworkLd, networkLine, llmsNetwork, netWeekendPick, hubMd, netOk } from "../src/hubnet.js";
const N = { day: "2026-12-03", wk: ["2026-12-05", "2026-12-06"], events: 30198, cities: 3276, countries: 46, free: 9120, weekend: 6400, trains: 412, trainStates: 47, churches: 20907, eveCities: 1839, guides: 55,
  list: Array.from({ length: 6 }, (_, i) => ({ slug: "ev-" + i, name: "Event & " + i, city: "City" + i, st: "TX", s: "2026-12-05", e: i ? "2026-12-06" : "2026-12-05", free: i % 2 })) };
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };
t("netOk", () => { assert.ok(netOk(N)); assert.ok(!netOk({ ...N, events: 10 })); });
t("numbers strip", () => { const h = hubNumbersHtml(N); assert.match(h, /30,198<\/b> Christmas events/); assert.match(h, /href="\/christmas-train-rides"/); assert.match(h, /20,907<\/b> churches/); assert.match(h, /datetime="2026-12-03"/); assert.ok(!/[—–!]/.test(h.replace(/<!--.*?-->/g, ""))); });
t("weekend list escapes and dates", () => { const h = hubWeekendHtml(N); assert.match(h, /id="this-weekend"/); assert.match(h, /Event &amp; 0/); assert.match(h, /Sat, Dec 5 to Dec 6|Dec 5 and 6/); assert.equal((h.match(/<li>/g) || []).length, 6); assert.equal(hubWeekendHtml({ ...N, list: N.list.slice(0, 2) }), ""); });
t("ld: dataset, weekend list, org", () => {
  const g = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": "https://www.rallytakesthetrain.com/christmas-events-for-kids#page", hasPart: [{ "@id": "x#countries" }], dateModified: "2026-11-10T02:30:00-08:00" }] };
  const html = `<script type="application/ld+json">${JSON.stringify(g)}</script><script type="application/ld+json">{"@type":"Thing"}</script>`;
  const out = hubNetworkLd(html, N); const J = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const ds = J["@graph"].find((x) => x["@type"] === "Dataset"); assert.ok(ds); assert.equal(ds.variableMeasured.find((v) => v.name === "Christmas events").value, 30198);
  const wl = J["@graph"].find((x) => x["@id"].endsWith("#this-weekend")); assert.equal(wl.itemListElement.length, 6); assert.equal(wl.itemListElement[0].url, "https://www.rallytakesthetrain.com/christmas-events/ev-0");
  const pg = J["@graph"][0]; assert.equal(pg.isBasedOn["@id"], ds["@id"]); assert.equal(pg.hasPart.length, 2); assert.equal(pg.dateModified, "2026-12-03");
  assert.ok(J["@graph"].some((x) => x["@type"] === "Organization" && x.knowsAbout.length > 3));
  assert.equal(hubNetworkLd(out, N).match(/"Dataset"/g).length, 1);   // idempotent
  assert.ok(out.includes('{"@type":"Thing"}'));
});
t("network line", () => { const h = networkLine(N); assert.match(h, /30,198 Christmas events/); assert.match(h, /412 Christmas train rides/); assert.equal(networkLine({}), ""); });
t("llms block placement", () => { const src = "# Rally\n\nintro\n\nA full index of every page is below.\n## A\n"; const o = llmsNetwork(src, N); assert.ok(o.indexOf("## Christmas network by the numbers") < o.indexOf("A full index")); assert.equal(llmsNetwork(o, N), o); });
t("weekend pick: one per city, indexable only", () => { const rows = [{ slug: "a", city: "X", st: "TX" }, { slug: "b", city: "X", st: "TX" }, { slug: "c", city: "Y", st: "CA" }, { slug: "d", city: "Z" }]; const p = netWeekendPick(rows, (s) => s !== "c"); assert.deepEqual(p.map((x) => x.slug), ["a", "d"]); });
t("hub md", () => { const m = hubMd(N); assert.match(m, /^# Christmas events for kids/); assert.match(m, /Christmas events this weekend/); assert.match(m, /\[Event & 0\]\(https:\/\/www\.rallytakesthetrain\.com\/christmas-events\/ev-0\)/); assert.ok(!m.includes("## x")); });
console.log(n, "tests passed");
