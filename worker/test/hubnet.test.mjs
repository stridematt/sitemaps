import assert from "node:assert/strict";
import { citySeo, seoSwap, hubSeo, HUB_MORE_JS, hubCopy, hubNumbersHtml, hubWeekendHtml, hubNetworkLd, networkLine, llmsNetwork, netWeekendPick, hubMd, netOk } from "../src/hubnet.js";
const N = { day: "2026-12-03", wk: ["2026-12-05", "2026-12-06"], events: 30198, cities: 3276, countries: 46, free: 9120, weekend: 6400, trains: 412, trainStates: 47, churches: 20907, eveCities: 1839, guides: 55,
  list: Array.from({ length: 6 }, (_, i) => ({ slug: "ev-" + i, name: "Event & " + i, city: "City" + i, st: "TX", s: "2026-12-05", e: i ? "2026-12-06" : "2026-12-05", free: i % 2 })) };
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };
t("netOk", () => { assert.ok(netOk(N)); assert.ok(!netOk({ ...N, events: 10 })); });
t("numbers strip", () => { const h = hubNumbersHtml(N); assert.match(h, /30,198<\/b> Christmas events/); assert.match(h, /href="\/christmas-train-rides"/); assert.match(h, /20,907<\/b> churches/); assert.match(h, /\?w=wk#find/); assert.match(h, /datetime="2026-12-03"/); assert.ok(!/[—–!]/.test(h.replace(/<!--.*?-->/g, ""))); });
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
t("network line", () => { const h = networkLine(N); assert.ok(!/Christmas events/.test(h) && !h.includes("christmas-events-for-kids")); /* Dec 29 2026: the events hub is gone */ assert.match(h, /412 Christmas train rides/); assert.equal(networkLine({}), ""); });
t("llms block placement", () => { const src = "# Rally\n\nintro\n\nA full index of every page is below.\n## A\n"; const o = llmsNetwork(src, N); assert.ok(o.indexOf("## Christmas network by the numbers") < o.indexOf("A full index")); assert.equal(llmsNetwork(o, N), o); });
t("weekend pick: one per city, indexable only", () => { const rows = [{ slug: "a", city: "X", st: "TX" }, { slug: "b", city: "X", st: "TX" }, { slug: "c", city: "Y", st: "CA" }, { slug: "d", city: "Z" }]; const p = netWeekendPick(rows, (s) => s !== "c"); assert.deepEqual(p.map((x) => x.slug), ["a", "d"]); });
t("hub md", () => { const m = hubMd(N); assert.match(m, /^# Christmas events for kids/); assert.match(m, /Christmas events this weekend/); assert.match(m, /\[Event & 0\]\(https:\/\/www\.rallytakesthetrain\.com\/christmas-events\/ev-0\)/); assert.ok(!m.includes("## x")); });
t("hub copy: steps, plain words, one set of numbers, FAQ on page and in schema", () => {
  const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Where can I find Christmas events near me for kids, families and couples?", acceptedAnswer: { "@type": "Answer", text: "old" } }, { "@type": "Question", name: "Q2", acceptedAnswer: { "@type": "Answer", text: "a" } }] }] };
  const src = `<html><head><meta name="description" content="old" /><meta property="og:description" content="old"/></head><body><p class="rtt-lp__eyebrow">Christmas 2026 in 111 countries, confirmed on every host&rsquo;s own page</p><p class="rtt-lp__lede">old lede</p>`
    + `<label class="xn-label" for="xn-q">Where in the world are you celebrating?</label><input placeholder="City, state or country"><ul class="xn-hints" id="xn-hints" role="list"><li>Near me</li></ul>`
    + `<h2 class="xn-res__h" id="xn-head" tabindex="-1">Christmas around the world</h2><p class="xn-res__sub" id="xn-sub">old</p>`
    + `<p class="rtt-hx__p">17,208 events confirmed for 2026, 6,608 of them free. Pick what you're in the mood for, then search your city: every city guide can filter by kind.</p>`
    + `<div class="rtt-lp__faq"><details><summary>Where can I find Christmas events near me for kids, families and couples?</summary><p>old</p></details><details><summary>Q2</summary><p>a</p></details></div>`
    + `<script type="application/ld+json">${JSON.stringify(ld)}</script><script>setHead('Christmas around the world', "x");</script></body></html>`;
  const o = hubCopy(src, N);
  const d = o.match(/<meta name="description" content="([^"]*)"/)[1]; assert.ok(d.length <= 160, d.length); assert.match(d, /Christmas events near you this weekend \(Sat, Dec 5 and Sun, Dec 6\)/);
  assert.match(o, /<ol class="xn-how"/); assert.match(o, /placeholder="Town, city, state or ZIP code"/); assert.match(o, />Christmas events near you<\/h2>/);
  assert.ok(!o.includes("17,208")); assert.match(o, /9,120 of the 30,198 events are free/); assert.match(o, /setHead\('Christmas events near you'/);
  assert.equal((o.match(/<details>/g) || []).length, 5); assert.match(o, /href="\/christmas-live-around-the-world"/); assert.match(o, /<summary>What Christmas events are on this weekend near me\?<\/summary>/);
  const J = JSON.parse(o.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]); const me = J["@graph"][0].mainEntity;
  assert.deepEqual(me.map((q) => q.name), ["Where can I find Christmas events near me for kids, families and couples?", "What Christmas events are on this weekend near me?", "Are there free Christmas events near me?", "Can I watch Christmas events live online?", "Q2"]);
  assert.match(me[0].acceptedAnswer.text, /ZIP code/);
  // the visible answers match the schema's (Google wants FAQ markup to match what readers see)
  for (const q of me) { const v = o.match(new RegExp("<summary>" + q.name.replace(/[?]/g, "\\?") + "</summary><p>([\\s\\S]*?)</p>")); assert.ok(v, q.name); assert.equal(v[1].replace(/<[^>]+>/g, "").replace(/&#39;|&rsquo;/g, "'"), q.acceptedAnswer.text); }
  assert.equal(hubCopy(o, N), o);   // once only
  assert.ok(!/[—–!]|magical/i.test(o.replace(/<style[\s\S]*?<\/style>/g, "")));
});
{ const { JSDOM } = await import("jsdom");
  const row = (nm) => `<li class="xn-item"><span class="xn-row__t"><a class="xn-row" href="/x"><span class="xn-row__n">${nm}</span></a></span></li>`;
  const pop = (k) => '<h3 class="xn-grp">Popular around the world</h3><ul class="xn-list xn-list--pop" role="list">' + Array.from({ length: k }, (_, i) => row("City " + i)).join("") + "</ul>";
  const dom = new JSDOM(`<!doctype html><body><div id="xn-out"><h3 class="xn-grp">Near you</h3><ul class="xn-list">${row("A") + row("B") + row("C") + row("D") + row("E")}</ul>${pop(12)}</div><section data-tr-now><ul data-tr-now-list>${Array.from({ length: 8 }, (_, i) => `<li><a class="rtt-tr__row" href="/e"><span class="rtt-tr__nm">Event ${i}</span></a></li>`).join("")}</ul></section><section class="xn-aud"><h3 class="xn-grp">Newly updated and fact-checked city guides</h3><p>x</p></section><ul class="xn-list" id="fc">${Array.from({ length: 10 }, (_, i) => row("Guide " + i)).join("")}</ul><ul class="rtt-hx__kinds">${Array.from({ length: 9 }, (_, i) => `<li class="rtt-hx__kind"><a href="#find"><h3 class="rtt-hx__kh">Kind ${i}</h3></a></li>`).join("")}</ul><script>${HUB_MORE_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")}</script></body>`, { runScripts: "dangerously" });
  await new Promise((r) => setTimeout(r, 50));
  const d = dom.window.document, popUl = d.querySelector(".xn-list--pop");
  t("teaser: Popular shows 3, a Show 9 more cities button with the next names", () => {
    assert.equal(popUl.querySelectorAll("li:not(.xn-cut)").length, 3); const b = popUl.nextElementSibling;
    assert.equal(b.className, "xn-morebtn"); assert.match(b.textContent, /Show 9 more cities/); assert.match(b.textContent, /known Christmas cities: City 3, City 4 and more/);
    b.click(); assert.equal(popUl.querySelectorAll(".xn-cut").length, 0); assert.match(b.textContent, /Show fewer/); b.click(); assert.equal(popUl.querySelectorAll(".xn-cut").length, 9);
    assert.equal(d.querySelector(".xn-list:not(.xn-list--pop)").querySelectorAll(".xn-cut").length, 0);   // Near you stays whole
    const nw = d.querySelector("[data-tr-now-list]"); assert.equal(nw.querySelectorAll(".xn-cut").length, 5); assert.match(nw.nextElementSibling.textContent, /Show 5 more events on today/);
  });
  d.getElementById("xn-out").innerHTML = pop(6); await new Promise((r) => setTimeout(r, 150));
  t("teaser: the fact-checked guides and the kinds fold too", () => {
    assert.equal(d.getElementById("fc").querySelectorAll(".xn-cut").length, 7); assert.match(d.getElementById("fc").nextElementSibling.textContent, /Show 7 more cities.*Every city guide we fact-checked this week: Guide 3, Guide 4/);
    const k = d.querySelector(".rtt-hx__kinds"); assert.equal(k.querySelectorAll(".xn-cut").length, 6); assert.match(k.nextElementSibling.textContent, /Show 6 more kinds of events/);
  });
  t("teaser: a redrawn list is folded again", () => { const u = d.querySelector(".xn-list--pop"); assert.equal(u.querySelectorAll(".xn-cut").length, 3); assert.match(u.nextElementSibling.textContent, /Show 3 more cities/); });
}
t("seo: today and this weekend with exact dates, within Google's lengths", () => {
  const fri = hubSeo({ day: "2026-12-04", wk: ["2026-12-05", "2026-12-06"], today: 1650, weekend: 7813 });
  assert.equal(fri.title, "Christmas Events Near Me Today & This Weekend: Dec 4 to 6"); assert.match(fri.desc, /^1,650 Christmas events near you today \(Fri, Dec 4\) and 7,813 this weekend \(Dec 5 and 6\)/);
  assert.equal(hubSeo({ day: "2026-12-05", wk: ["2026-12-05", "2026-12-06"], weekend: 7813 }).title, "Christmas Events Near Me Today & Tomorrow: Dec 5 & 6");
  assert.equal(hubSeo({ day: "2026-12-06", wk: ["2026-12-06"] }).title, "Christmas Events Near Me Today, Sunday Dec 6");
  assert.equal(hubSeo({ day: "2026-12-08", wk: ["2026-12-12", "2026-12-13"] }).title, "Christmas Events Near Me This Weekend, Dec 12 & 13");
  assert.match(hubSeo({ day: "2026-11-27", wk: ["2026-11-28", "2026-11-29"] }).title, /Nov 27 to 29$/);
  for (const d of ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-31"]) { const r = hubSeo({ day: d, wk: ["2026-12-05", "2026-12-06"], today: 12345, weekend: 23456 }); assert.ok(r.title.length <= 60 && r.desc.length <= 158, d + " " + r.title.length + " " + r.desc.length); assert.ok(!/[—–!]/.test(r.title + r.desc)); }
});
t("city guides: this weekend with dates and the guide's counts, within Google's lengths", () => {
  const h = citySeo({ city: "Houston", day: "2026-12-04", wk: ["2026-12-05", "2026-12-06"], today: 18, weekend: 25, free: 4 });
  assert.equal(h.title, "Houston Christmas Events & Activities Today & This Weekend"); assert.match(h.desc, /^25 Christmas events and things to do in Houston this weekend \(Dec 5 & 6\), 4 free, plus 18 today\. Santa, parades/);
  assert.equal(citySeo({ city: "Houston", day: "2026-12-04", wk: ["2026-12-05", "2026-12-06"], weekend: 25 }).title, "Houston Christmas Events & Activities This Weekend");   // nothing on today
  assert.equal(citySeo({ city: "Frankfurt", day: "2026-12-08", wk: ["2026-12-12", "2026-12-13"], today: 5, weekend: 9, mk: 1 }).title, "Frankfurt Christmas Market & Events Today & This Weekend");
  assert.equal(citySeo({ city: "Frankfurt", day: "2026-12-08", wk: ["2026-12-12", "2026-12-13"], today: 0, weekend: 9, mk: 1 }).title, "Frankfurt Christmas Market & Events This Weekend");
  assert.equal(citySeo({ city: "Houston", day: "2026-12-05", wk: ["2026-12-05", "2026-12-06"], weekend: 25 }).title, "Christmas Events & Activities in Houston Today & Tomorrow");
  assert.equal(citySeo({ city: "Houston", day: "2026-12-06", wk: ["2026-12-06"], today: 9 }).title, "Christmas Events & Activities in Houston Today, Sunday Dec 6");
  for (const city of ["Colorado Springs", "Salt Lake City", "Virginia Beach", "Oklahoma City"]) for (const d of ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-08"]) { const r = citySeo({ city, day: d, wk: d === "2026-12-06" ? ["2026-12-06"] : d === "2026-12-08" ? ["2026-12-12", "2026-12-13"] : ["2026-12-05", "2026-12-06"], today: 123, weekend: 456, free: 78 }); assert.ok(r.title.length <= 60 && r.desc.length <= 158, city + d); assert.ok(r.title.includes(city)); }
  const o = seoSwap('<title>Old</title><meta property="og:title" content="Old"/><meta name="description" content="Old" />', h); assert.ok(o.includes("<title>Houston Christmas Events &amp; Activities Today &amp; This Weekend</title>") && !o.includes('"Old"'));
});
console.log(n, "tests passed");

// Dec 4 2026: the French guide's weekend title and description
{
  const { frCitySeo } = await import("../src/hubnet.js");
  const fri = frCitySeo({ city: "Paris", aV: "à Paris", day: "2026-12-04", wk: ["2026-12-05", "2026-12-06"], today: 31, weekend: 58, free: 20 });
  if (!/^Noël à Paris ce week-end \(5 et 6 décembre\)/.test(fri.title) || fri.title.length > 60) throw new Error("fr title " + fri.title);
  if (!/samedi 5 et dimanche 6 décembre/.test(fri.desc) || fri.desc.length > 158 || !/ \?/.test(fri.desc)) throw new Error("fr desc " + fri.desc);
  const sun = frCitySeo({ city: "Paris", aV: "à Paris", day: "2026-12-06", wk: ["2026-12-06"], today: 31, weekend: 0, free: 5 });
  if (!/aujourd’hui, dimanche 6 décembre/.test(sun.title)) throw new Error("fr sunday " + sun.title);
  const jan = frCitySeo({ city: "Paris", aV: "à Paris", day: "2026-12-28", wk: ["2027-01-02", "2027-01-03"], today: 1, weekend: 2, free: 1 });
  if (!/\(2 et 3 janvier\)/.test(jan.title) || !/1 sortie aujourd’hui/.test(jan.desc) || !/1 gratuite\b/.test(jan.desc)) throw new Error("fr plurals " + jan.title + " | " + jan.desc);
  console.log("ok   French guide: weekend title and description with the dates, French plurals and spacing");
}
