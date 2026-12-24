// Christmas Eve times checked against the church calendars of France, the UK and Sweden (src/eve-times.js)
import test from "node:test"; import assert from "node:assert/strict";
import { eveTimes, eveTimesNote, ownTimes, TONGUE } from "../src/eve-times.js"; import { EVE_TIMES } from "../src/eve-times-data.js";
const tg = (d, t, x) => `<time datetime="2026-12-${t}:00${TONGUE[d].off}">${x || TONGUE[d].f(t)}</time>`;
const page = (dir, name, rows) => `<html><head><title>${name}, ${TONGUE[dir].n(rows.length)}</title><meta name="description" content="old"></head><body><div class="cev2"><div class="ch"><section class="hero"><p id="ch-kick">19 novembre 2026</p><p class="ans" id="ch-answer">old</p><aside class="glance"><table><tbody><tr><th scope="row">Q</th><td>${rows.map((r) => tg(dir, r[0])).join(" et ")}</td></tr><tr><th scope="row">Fam</th><td>${tg(dir, rows[0][0])}</td></tr></tbody></table><p class="ok">ok</p></aside></section><section><table class="times"><caption>c</caption><tbody>${rows.map((r) => `<tr><th scope="row">${tg(dir, r[0])}</th><td>${r[1]}</td><td></td></tr>`).join("")}</tbody></table></section><section><h2 id="ch-faq">Q</h2><div class="qa"><div><h3>Heure ?</h3><p>${tg(dir, rows[0][0])}</p></div><div><h3>Famille ?</h3><p>${tg(dir, rows[0][0])}</p></div></div></section><section><h2 id="ch-near">N</h2></section></div></div><script type="application/ld+json">${JSON.stringify({ "@graph": [...rows.map((r, i) => ({ "@type": "Event", "@id": "x#event-" + i, startDate: `2026-12-${r[0]}:00${TONGUE[dir].off}`, name: r[1] })), { "@type": "FAQPage", mainEntity: [{ name: "Heure ?", acceptedAnswer: { text: "old" } }] }] })}</script></body></html>`;
const rows = (h) => [.../<table class="times">[\s\S]*?<\/table>/.exec(h)[0].matchAll(/datetime="2026-12-(2\dT\d\d:\d\d)/g)].map((m) => m[1]);
const lds = (h) => JSON.parse(/ld\+json">([\s\S]*?)<\/script>/.exec(h)[1])["@graph"].filter((x) => x["@type"] === "Event").map((e) => e.startDate.slice(8, 16)).sort();
test("moved, added and gone services: table, answer, title, questions, structured data", () => {
  const o = ownTimes(page("eglises-france", "Saint X", [["24T18:00", "Messe"], ["25T10:00", "Jour"]]), "eglises-france", { n: "Saint X", m: { "24T18:00": "24T17:00" }, a: [["25T00:00", "Minuit"]], o: ["25T10:00"] });
  assert.deepEqual(rows(o), ["24T17:00", "25T00:00"]); assert.deepEqual(lds(o), rows(o)); assert.match(o, /Saint X : 2 célébrations, le jeudi 24 décembre 2026 à <time[^>]*>17 h<\/time> et le vendredi 25 décembre 2026 à <time[^>]*>minuit/);
  assert.doesNotMatch(o, /Famille|<th scope="row">Fam|19 novembre/); assert.match(o, /à 17 h, et non à 18 h/); assert.match(o, /<title>Saint X, 2 célébrations/);
});
test("nothing left in the calendar: the page keeps its times, asks to check first, is not called checked today", () => {
  const o = ownTimes(page("churches-uk", "St Y", [["24T15:30", "Carols"]]), "churches-uk", { n: "St Y", h: 1, o: ["24T15:30"] });
  assert.deepEqual(rows(o), ["24T15:30"]); assert.match(o, /The 3\.30pm service is no longer/); assert.match(o, /19 novembre 2026/); assert.doesNotMatch(o, /class="ok"/);
});
test("a page whose times are not the ones compared stays as it is; lists get moved times", () => {
  const p = page("kyrkor-sverige", "Z kyrka", [["24T11:00", "Bön"]]); assert.equal(ownTimes(p, "kyrkor-sverige", { n: "Z", m: { "24T12:00": "24T13:00" } }), p);
  const [k, c] = Object.entries(EVE_TIMES).find(([k, c]) => k.startsWith("eglises-france/") && c.m), [a, b] = Object.entries(c.m)[0], L = TONGUE["eglises-france"];
  const o = eveTimes(`<li><a href="/${k}">x</a> ${tg("eglises-france", a)}</li><li><a href="/eglises-france/autre-fr">y</a> ${tg("eglises-france", a)}</li>`, "/messes-de-noel-france/x-fr"); assert.ok(o.includes(tg("eglises-france", b)) && o.includes(tg("eglises-france", a)));
  assert.equal(eveTimes("<p>x</p>", "/churches/a"), "<p>x</p>"); assert.equal(eveTimesNote("<p>x</p>", "/churches-uk/none"), "<p>x</p>"); assert.equal(L.f("25T00:00"), "minuit");
});
test("data is well formed", () => { const T = /^2[45]T([01]\d|2[0-3]):[0-5]\d$/; for (const [k, c] of Object.entries(EVE_TIMES)) { assert.match(k, /^(eglises-france|churches-uk|kyrkor-sverige|churches|churches-canada)\/[a-z0-9-]+$/); assert.ok(c.n); for (const t of Object.entries(c.m || {}).flat().concat(c.o || [], (c.a || []).map((a) => a[0]))) assert.match(t, T, k); for (const a of c.a || []) assert.doesNotMatch(a[1], /[–—!<>]/, k); assert.ok(c.m || c.a || c.o, k); } });
test("United States and Canada: the page's own zone and way to write a time; pages with the wrong zone", async () => {
  const { tongueOf, rightZone } = await import("../src/eve-times.js");
  const us = tongueOf("churches", '<caption>Times from the page, in Pacific Time.</caption><time datetime="2026-12-24T16:30:00-08:00">4:30 PM</time>'), ca = tongueOf("churches-canada", '<caption>x, in Eastern Time.</caption><time datetime="2026-12-24T19:00:00-05:00">7 p.m.</time>');
  assert.equal(us.off + us.tz + us.f("24T16:00"), "-08:00 Pacific Time4:00 PM"); assert.equal(ca.off + ca.tz + ca.f("24T19:30") + ca.f("24T16:00"), "-05:00 Eastern Time7:30 p.m.4 p.m."); assert.equal(us.f("25T00:00"), "12:00 AM");
  const k = "/churches-canada/st-michael-anglican-church-canmore-en"; assert.equal(rightZone('datetime="2026-12-24T17:00:00-07:00" Pacific Time', k), 'datetime="2026-12-24T17:00:00-06:00" Mountain Time'); assert.equal(rightZone("Pacific Time", "/churches-canada/a-en"), "Pacific Time");
});
