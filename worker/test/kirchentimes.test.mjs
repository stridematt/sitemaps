// Corrected Christmas Eve times for Mecklenburg-Vorpommern (src/kirchen-times.js)
import test from "node:test";
import assert from "node:assert/strict";
import { kirchenTimes, TIMES } from "../src/kirchen-times.js";
const D = "/kirchen-in-deutschland/", tg = (t) => `<time datetime="2026-12-24T${t}:00+01:00">${t} Uhr</time>`;
const page = (slug, name, ts) => { const say = (f) => ts.length > 1 ? ts.slice(0, -1).map(f).join(", ") + " und " + f(ts[ts.length - 1]) : f(ts[0]);
  return `<html><head><title>${name}: ${ts.length} Gottesdienste</title><meta name="description" content="${ts.length} Gottesdienste, ${ts[0]} Uhr bis ${ts[ts.length - 1]} Uhr"></head><body><div class="cev2"><div class="ch"><p class="ans" id="ch-answer">${ts.length} Gottesdienste um ${say(tg)}, geprüft am 19. November 2026</p><p class="ok">Bestätigt</p><table class="times"><tbody>${ts.map((t) => `<tr><th scope="row">${tg(t)}</th><td>x</td></tr>`).join("")}</tbody></table><h3>Wann ist an Heiligabend 2026 Gottesdienst?</h3><p>In der Nähe: Andere Kirche um ${tg("14:00")}.</p><section><h2 id="ch-near">Nah</h2><a href="${D}andere-de"><b>Andere</b>${tg("14:00")} ${tg("23:00")}</a></section></div></div><script type="application/ld+json">${JSON.stringify({ "@graph": [{ "@type": "WebPage", "@id": D + slug, name }, ...ts.map((t, i) => ({ "@type": "Event", "@id": D + slug + "#event-" + (i + 1), name: "x, " + name, startDate: `2026-12-24T${t}:00+01:00` }))] })}</script></body></html>`; };
const ev = (h) => JSON.parse(/ld\+json">([\s\S]*?)<\/script>/.exec(h)[1])["@graph"].filter((x) => x["@type"] === "Event").map((e) => e.startDate.slice(11, 16)).sort();

test("moved and added times: table, answer, count, description and events, in time order", () => {
  const s = "st-johanniskirche-neubrandenburg-de", o = kirchenTimes(page(s, "St. Johanniskirche", ["14:00", "16:30", "18:00"]), D + s);
  const rows = [.../<tbody>([\s\S]*?)<\/tbody>/.exec(o)[1].matchAll(/>(\d\d:\d\d) Uhr/g)].map((m) => m[1]);
  assert.deepEqual(rows, ["14:30", "16:30", "18:00", "21:30"]); assert.deepEqual(ev(o), rows);
  assert.match(o, /<title>St\. Johanniskirche: 4 Gottesdienste/); assert.match(o, /Heiligabend 2026 Gottesdienst\?/); assert.match(o, /id="kt-note"/); assert.match(o, /geprüft am 24\. Dezember 2026/);
  assert.match(o, /In der Nähe: Andere Kirche um <time[^>]*>14:00 Uhr/); assert.match(o, /<b>Andere<\/b><time[^>]*>14:00 Uhr/);
  assert.equal(kirchenTimes(o, D + s), o, "a second pass changes nothing");
});
test("two services moving at once do not chain (15:30 to 15:00, 17:00 to 16:30)", () => {
  const s = "kirche-dorf-mecklenburg-de"; assert.deepEqual(ev(kirchenTimes(page(s, TIMES[s].name, ["15:30", "17:00"]), D + s)), ["15:00", "16:30"]);
});
test("no longer in the calendar: never called confirmed or freshly checked", () => {
  const s = "dorfkirche-pasenow-woldegk-de", o = kirchenTimes(page(s, TIMES[s].name, ["16:00"]), D + s);
  assert.doesNotMatch(o, /class="ok"|geprüft am 24\. Dezember/); assert.match(o, /nicht mehr im Kalender/);
});
test("a page already updated by hand, and other pages, stay as they are", () => {
  const s = "st-petri-kirche-wolgast-de", p = page(s, TIMES[s].name, ["15:00", "22:00"]); assert.equal(kirchenTimes(p, D + s), p);
  const q = `<a href="${D}${s}"><b>St. Petri</b>${tg("23:00")}</a><a href="${D}x-de">${tg("23:00")}</a>`, o = kirchenTimes(q, D + "y-de");
  assert.equal(o, `<a href="${D}${s}"><b>St. Petri</b>${tg("22:00")}</a><a href="${D}x-de">${tg("23:00")}</a>`);
});
test("German calendars: late service added, cancelled one gone, calendar buttons follow the new time", () => {
  let s = "christuskirche-utting-de", o = kirchenTimes(page(s, "Christuskirche Utting", ["15:00", "16:30", "18:00"]).replace('18:00 Uhr"></head>', '18:00 Uhr, 24. Dezember 2026"></head>').replace("</p><p class", `</p><p>Der späteste Gottesdienst: Christvesper um ${tg("18:00")}.</p><p class`), D + s);
  assert.deepEqual(ev(o), ["15:00", "16:30", "18:00", "22:00"]); assert.match(o, /Der späteste Gottesdienst: Christmette um <time[^>]*>22:00/); assert.match(o, /15:00 Uhr bis 22:00 Uhr/);
  s = "matthaus-kirche-wardenburg-de"; o = kirchenTimes(page(s, "Matthäus-Kirche", ["15:00", "16:15", "18:00"]), D + s);
  assert.deepEqual(ev(o), ["15:00", "16:15"]); assert.match(o, /<title>Matthäus-Kirche: 2 Gottesdienste/); assert.match(o, /entfällt/);
  const c = `<article class="c2-card"><a href="${D}stadtkirche-roth-de">x</a><a class="c2-btn" href="g?dates=20261224T100000Z%2F20261224T110000Z&x">Google, 11:00 Uhr</a><b>${tg("15:00")}</b></article>`;
  o = kirchenTimes(c, "/gottesdienste-heiligabend-deutschland/roth-de"); assert.match(o, /dates=20261224T090000Z%2F20261224T100000Z/); assert.match(o, /Google, 10:00 Uhr/); assert.match(o, /15:00 Uhr/);
});
test("every correction is well formed", () => {
  const T = /^([01]\d|2[0-3]):[0-5]\d$/;
  for (const [s, c] of Object.entries(TIMES)) {
    assert.match(s, /^[a-z0-9-]+$/); assert.ok(c.name && c.note, s); assert.doesNotMatch(c.note, /[–—!]/, s);
    for (const [a, b] of Object.entries(c.move || {})) assert.ok(T.test(a) && T.test(b) && a !== b, s);
    for (const [t, n] of c.add || []) assert.ok(T.test(t) && n && !/[<>&]/.test(n), s);
  }
});
