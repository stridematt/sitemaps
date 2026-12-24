// German church pages in the New York design (src/kirchen-page.js)
import test from "node:test";
import assert from "node:assert/strict";
import { kirchenLayer, renderKirche, PAGES } from "../src/kirchen-page.js";
const S = "kirche-bredenfelde-woldegk-ot-bredenfelde-de", P = "/kirchen-in-deutschland/" + S;
const HOUSE = '<!-- Rally house ad, site-wide (restored) --><script>house()</script><!-- /Rally house ad, site-wide -->';
const link = `<a href="${P}" data-church="Kirche Bredenfelde"><b>Kirche Bredenfelde</b><span><time datetime="2026-12-24T16:30:00+01:00">16:30 Uhr</time> Christvesper</span></a>`;
const page = `<html><head><title>Old</title><meta name="description" content="old">${HOUSE}</head><body><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large">Old</h1></div></div><div class="blog-item-content e-content"><div class="cev2" data-cev-church="x"><div class="ch">16:30 Uhr in Bredenfelde<ins class="adsbygoogle"></ins></div></div></div><section class="blog-item-comments"></section></body></html>`;

test("the page is replaced whole: new title, one h1, no house ad, no AdSense", () => {
  const o = kirchenLayer(page, P);
  assert.match(o, new RegExp("<title>" + PAGES[S].title)); assert.equal((o.match(/<h1/g) || []).length, 1);
  assert.doesNotMatch(o, /house\(\)|adsbygoogle|class="cev2"|undefined|NaN/);
  assert.equal(kirchenLayer(o, P), o, "a second pass changes nothing");
});
test("at least five Mediavine slots, never two side by side, one edge wrapper", () => {
  const b = renderKirche(S).block, slot = /<aside class="rtt-ad rtt-ad--mv mv-ad-slot"[^>]*><\/aside>/g;
  assert.ok(b.match(slot).length >= 5); assert.doesNotMatch(b, /<\/aside>\s*<aside/);
  assert.equal((b.match(/class="[^"]*mv-dual-edge/g) || []).length, 1);
});
test("16:30 is in Hinrichshagen, in the text and in the structured data", () => {
  const b = renderKirche(S).block, g = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(b)[1])["@graph"];
  const ev = g.filter((n) => n["@type"] === "Event");
  assert.deepEqual(ev.map((e) => [e.startDate.slice(0, 16), e.location.name]), [["2026-12-24T14:00", "Kirche Cantnitz"], ["2026-12-24T16:30", "Kirche Hinrichshagen"], ["2026-12-31T16:00", "Gemeindehaus Bredenfelde"], ["2027-01-03T17:00", "Kirche Krumbeck"]]);
  assert.match(b, /DTSTART%3A20261224T153000Z/);
  assert.ok(PAGES[S].title.length <= 60 && PAGES[S].description.length <= 180);
});
test("pages that link here name the right church; other pages are left alone", () => {
  const o = kirchenLayer(link + " Kirche Bredenfelde um 16:30 Uhr", "/kirchen-in-deutschland/dorfkirche-kreckow-gro-miltzow-ot-kreckow-de");
  assert.match(o, /Christvesper in der Kirche Hinrichshagen/); assert.match(o, /Kirche Hinrichshagen \(Gemeinde Bredenfelde\) um 16:30 Uhr/);
  assert.equal(kirchenLayer(page, "/kirchen-in-deutschland/andere-kirche-de"), page);
  assert.equal(kirchenLayer(link, "/churches/x"), link);
});
test("voice: no dashes as punctuation, no exclamation marks", () => {
  const txt = renderKirche(S).block.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(txt, /[–—!]/);
});
