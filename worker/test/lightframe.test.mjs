// FareHarbor booking stays on the ride page (Dec 7 2026): Lightframe on wider screens, our own full-screen sheet on
// phones. Run: node test/lightframe.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
const src = readFileSync(new URL("../src/trains.js", import.meta.url), "utf8");
const lf0 = src.slice(src.indexOf("var TR_LF = `") + 13, src.indexOf("`;", src.indexOf("var TR_LF = `")));
import { BK_TRACK } from "../src/bktrack.js";
// evaluated as the template literal it is, so escapes come out as the Worker serves them
const lf = new Function("BK_TRACK", "return `" + lf0 + "`")(BK_TRACK);
const js = lf.match(/<script id="rtt-lf-js"[^>]*>([\s\S]*?)<\/script>/)[1];
const HREF = "https://fareharbor.com/embeds/book/arkansasandmissourirailroad/items/632542/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd";
const page = (w, touch) => {
  const dom = new JSDOM(`<!doctype html><body><div data-tr-ride="ar-vanburen"></div><a id="b" data-tix-go href="${HREF}" target="_blank">Book</a></body>`, { runScripts: "outside-only", url: "https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express-pajama-train-van-buren" });
  const win = dom.window, ev = []; if (touch) Object.defineProperty(win.navigator, "maxTouchPoints", { value: 5 }); Object.defineProperty(win, "innerWidth", { value: w }); win.matchMedia = (q) => ({ matches: w >= 761 && /min-width:761px/.test(q) }); win.gtag = (...a) => { ev.push(a); if (a[0] === "get") a[3](a[2] === "client_id" ? "111.222" : "333"); };
  win.eval(js); return { win, doc: win.document, ev };
};
// phone: the booking opens in a sheet on the page, with the tracking, and closes back to the ride
{ const { win, doc, ev } = page(390);
  const a = doc.getElementById("b"), click = new win.MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(click);
  assert.ok(click.defaultPrevented, "the link does not leave the page");
  const sh = doc.getElementById("rtt-fhm"); assert.ok(sh && !sh.hidden);
  const src = new URL(sh.querySelector("iframe").getAttribute("src"));
  for (const [k, v] of new URL(HREF).searchParams) assert.equal(src.searchParams.get(k), v, "referral tag " + k + " kept");
  assert.equal(src.searchParams.get("g4"), "yes"); assert.ok(src.searchParams.get("back").startsWith("https://www.rallytakesthetrain.com/christmas-train-rides/"));
  assert.equal(src.searchParams.get("ga4t"), "G-XZGK9M350Q,111.222__333;", "GA4 linked like FareHarbor's Lightframe");
  assert.ok(!sh.querySelector(".rtt-fhm__ld").hidden, "loading state shows until FareHarbor's page is in");
  assert.ok(doc.querySelector('link[rel="preconnect"][href="https://fareharbor.com"]'));
  assert.equal(sh.querySelector(".rtt-fhm__nt").getAttribute("href"), HREF);
  assert.ok(ev.some((e) => e[1] === "train_ticket_click" && e[2].lightframe === "phone_sheet" && e[2].from === "hero" && e[2].ride === "ar-vanburen"));
  sh.querySelector(".rtt-fhm__x").dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
  assert.ok(sh.hidden && doc.documentElement.style.overflow === "");
  console.log("ok   phone: FareHarbor opens in the sheet and closes back to the ride"); }
// wide screen: no sheet; FareHarbor's Lightframe script is requested
{ const { doc } = page(1200);
  assert.ok(!doc.getElementById("rtt-fhm"));
  assert.ok([...doc.querySelectorAll("script")].some((s) => /fareharbor\.com\/embeds\/api\/v1\//.test(s.src)));
  console.log("ok   wide: FareHarbor Lightframe"); }
// tablet (touch, 810 px): FareHarbor's Lightframe would replace the page here, so it gets the sheet, referral tags intact
{ const { win, doc, ev } = page(810, true);
  const a = doc.getElementById("b"), click = new win.MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(click);
  assert.ok(click.defaultPrevented);
  const sh = doc.getElementById("rtt-fhm"); assert.ok(sh && !sh.hidden);
  assert.equal(new URL(sh.querySelector("iframe").getAttribute("src")).searchParams.get("asn-ref"), "rallytakesthetrain-usd");
  assert.ok(ev.some((e) => e[1] === "train_ticket_click" && e[2].lightframe === "phone_sheet"));
  console.log("ok   tablet: touch screen under 1100 px gets the sheet"); }
// wide touch screen (1180 px iPad landscape, touch laptops): FareHarbor's Lightframe
{ const { doc } = page(1180, true); assert.ok(!doc.getElementById("rtt-fhm")); console.log("ok   wide touch: FareHarbor Lightframe"); }
// every page: a FareHarbor booking link without Rally's referral tags gets them (fhTag in index.js); tagged links and
// other links are left alone
{ const { fhTag } = await import("../src/index.js");
  const u = new URL(fhTag("https://fareharbor.com/embeds/book/colebrookdalerailroad/items/559601/calendar/?ref=https%3A%2F%2Fcolebrookdalerailroad.com&flow=123"));
  assert.equal(u.searchParams.get("asn"), "fhdn"); assert.equal(u.searchParams.get("asn-ref"), "rallytakesthetrain-usd"); assert.equal(u.searchParams.get("ref"), "rallytakesthetrain-usd");
  assert.equal(u.searchParams.get("flow"), "123"); assert.equal(u.pathname, "/embeds/book/colebrookdalerailroad/items/559601/calendar/");
  assert.equal(fhTag(HREF), null, "already tagged: unchanged");
  assert.equal(fhTag("https://fareharbor.com/"), null); assert.equal(fhTag("https://example.com/embeds/book/x/"), null);
  console.log("ok   untagged FareHarbor links anywhere get the referral tags"); }
// Book instantly (Dec 7 2026): list pages put a referral booking button beside FareHarbor rides that still have seats
{ const TR = await import("../src/trains.js");
  const D = JSON.parse(readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8")), T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T;
  const day = "2026-12-07", fh = T.uniq.find((t) => t.fhdn && t.book && TR.trCmpStateX(t, day)[2] === "open"), non = T.uniq.find((t) => !t.fhdn);
  const b = TR.trBookBtn(fh, day, "list_row");
  assert.match(b, /^<a class="rtt-bi" href="https:\/\/fareharbor\.com\/embeds\/book\/[^"]*asn=fhdn[^"]*asn-ref=rallytakesthetrain-usd/);
  assert.match(b, /data-buy-go="list_row"/); assert.match(b, /Book<span class="rtt-bi__x"> instantly<\/span>/);
  assert.equal(TR.trBookBtn(non, day, "x"), "", "not a FareHarbor ride: no button");
  assert.equal(TR.trBookBtn({ ...fh, sold_out: true }, day, "x"), "", "sold out: no button");
  assert.equal(TR.trBookBtn({ ...fh, status: "cancelled" }, day, "x"), "", "cancelled: no button");
  assert.match(TR.trRowX(fh, day), /<li data-tr="[^"]+" data-bi[\s\S]*class="rtt-bi"/);
  assert.equal(TR.trBuyAssetsX(`<html><head></head><body>${b}</body></html>`).includes('id="rtt-lf-js"'), true, "the overlay script comes with the button");
  const kept = TR.trNoOutboundX(`<main><ul class="rtt-tr__list">${TR.trRowX(fh, day)}</ul><a href="${fh.book_direct || "https://example-railroad.com/tickets"}">railroad</a></main>`, T.list);
  assert.match(kept, /class="rtt-bi"[^>]*href="https:\/\/fareharbor\.com|href="https:\/\/fareharbor\.com[^"]*"[^>]*data-buy-go="list_row"/, "the hub and guide link clean-up keeps the Book instantly link");
  console.log("ok   Book instantly buttons on list pages"); }
// FareHarbor's referral channel decides (Dec 7 2026): seats there = Book instantly; seats only on the railroad's own
// channel = the railroad's page, no button; none anywhere = sold out with the 2027 alert gate
{ const TR = await import("../src/trains.js");
  const D = JSON.parse(readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8"));
  const now = Date.now();
  TR.trFh.rides = { "co-leadville": { at: now, fh: 30 }, "co-georgetown-night": { at: now, fh: 0, dir: 7 }, "co-golden": { at: now, fh: 0, dir: 0 }, "co-antonito": { at: now - 7 * 36e5, fh: 0, dir: 0 } };
  const T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T;
  const g = (id) => T.byId.get(id), day = TR.trLocal("America/Denver").day;
  assert.ok(TR.trBookBtn(g("co-leadville"), day, "x"), "seats through Rally's link: Book instantly");
  const gn = g("co-georgetown-night");
  assert.equal(TR.trBookBtn(gn, day, "x"), "", "seats only on the railroad's own page: no Book instantly");
  assert.ok(!gn.fhdn && !/asn=fhdn/.test(gn.book) && gn.fh_block, "and it books on the railroad's own page");
  const go = g("co-golden"); assert.equal(TR.trBookBtn(go, day, "x"), "");
  const so = TR.trSoldBtn(go, day, "list_row"); assert.match(so, /data-tr-alert="list_row"/); assert.match(so, /Sold out for 2026 · Get 2027 alerts/);
  assert.match(TR.trRowX(go, day), /data-so[\s\S]*class="rtt-so"/, "the list row carries the alert button");
  const page = TR.trBuyAssetsX(`<html><head></head><body>${so}</body></html>`);
  assert.ok(page.includes('id="rtt-tr-gate-css"') && page.includes('id="rtt-so-js"'), "the alert gate comes with it");
  assert.ok(TR.trBookBtn(g("co-antonito"), day, "x") || g("co-antonito").sold_out !== true, "a check older than six hours is ignored");
  TR.trFh.rides = null;
  console.log("ok   FareHarbor availability decides Book instantly, the railroad's page or the 2027 alert"); }
// Dec 7 2026: the scripts as the Worker serves them (template literals evaluated) must parse; an unescaped regex in
// the booking tracker broke the Lightframe on every page for two hours
{ const TR = await import("../src/trains.js");
  const page = TR.trBuyAssetsX('<html><head></head><body><a href="https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn" data-buy-go="x">b</a><button data-tr-alert="x">s</button></body></html>');
  for (const id of ["rtt-lf-js", "rtt-buy-js", "rtt-so-js"]) { const m = page.match(new RegExp(`<script id="${id}"[^>]*>([\\s\\S]*?)<\\/script>`)); assert.ok(m, id); assert.doesNotThrow(() => new Function(m[1]), id + " parses"); }
  console.log("ok   the served booking scripts parse"); }
// Museum pages of railroads whose Christmas train books instantly (Dec 8 2026): title, H1, opener, the Book instantly
// card with a button to the ride's page beside it, the sticky bar, and the book sections gone
{ const TR = await import("../src/trains.js");
  const { MUSEUM_XMAS } = await import("../src/museum-xmas.js");
  const D = JSON.parse(readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8"));
  TR.trFh.rides = { "co-leadville": { at: Date.now(), fh: 30 } };
  const T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T;
  const path = "/museums/leadville-colorado-and-southern-railroad";
  const page = `<html><head><title>Old</title><meta name="description" content="old"/></head><body><h1 class="entry-title">Leadville, Colorado &amp; Southern Railroad, Colorado</h1><div class="rtt-post rtt-mu-page"><nav class="rtt-post__toc"><ol><li><a href="#story">Story</a></li><li><a href="#rally">A train book for the drive</a></li></ol></nav><p class="rtt-post__lede">Old lede.</p><style>.rtt-s1{}</style><section class="rtt-s1" id="rtt-look-inside"><h2>Bring Rally along.</h2></section><section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally"><h2 id="rally">Bring Rally along</h2></section><section id="story"><h2>Story</h2></section></div></body></html>`;
  const o = TR.trMuseumXmas(page, path, T);
  assert.ok(o, "the layer applies");
  assert.match(o, /<title>Leadville Train Tickets 20\d\d: Holiday Express<\/title>/);
  assert.match(o, /<h1 class="entry-title">Leadville, Colorado &amp; Southern Railroad: Holiday Express \(20\d\d\)<\/h1>/);
  assert.ok(o.includes(MUSEUM_XMAS[path].lead.replace(/&/g, "&amp;").replace(/'/g, "&#39;")) || o.includes(MUSEUM_XMAS[path].lead), "the opener");
  assert.match(o, /<p class="rtt-mx__was">Old lede\.<\/p>/, "the old lede stays as the next paragraph");
  assert.match(o, /data-buy-go="museum_card"[\s\S]*?<a class="rtt-mx__more" href="\/christmas-train-rides\/colorado\/[^"]+">Holiday Express dates and times/, "Book instantly with the ride page beside it");
  assert.match(o, /id="rtt-mxs"[\s\S]*data-buy-go="museum_sticky"[\s\S]*Book instantly/, "the sticky bar books the train by name");
  assert.ok(!o.includes('id="rtt-look-inside"') && !o.includes("rtt-mp-rally") && !o.includes('href="#rally"'), "the book sections are gone");
  assert.ok(o.includes('id="rtt-lf-js"'), "with the booking overlay");
  const m = o.match(/<script id="rtt-mxs-js">([\s\S]*?)<\/script>/); assert.doesNotThrow(() => new Function(m[1]), "the sticky script parses");
  assert.equal(TR.trMuseumXmas(page, "/museums/no-such-museum", T), null);
  for (const [p, v] of Object.entries(MUSEUM_XMAS)) { assert.ok(v.titles.some((x) => x.replace("{year}", "2026").length <= 60), p); assert.ok(!/[\u2013\u2014!]|magical/i.test([...v.titles, v.h1, v.lead].join(" ")), p + " copy rules"); for (const id of v.rides) assert.ok(D.trains.some((t) => t.id === id), id); }
  // Dec 8 2026: the title H1 by its class even when another H1 comes first; Christmas questions on the end of the FAQ
  // (page and FAQPage), and Event schema when the page has none
  { const faq = `<h2 id="faq">Leadville: <em>2 questions riders ask</em></h2><div class="rtt-post__faq"><details id="faq-1"><summary>A?</summary><p>a</p></details><details id="faq-2"><summary>B?</summary><p>b</p></details></div>`;
    const ld = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "A?" }, { "@type": "Question", name: "B?" }] }] })}</script>`;
    const p2 = page.replace("<body>", '<body><h1 class="other">Menu</h1>').replace("</head>", ld + "</head>").replace("</body>", `<nav><a href="#faq">2 questions riders ask</a></nav>${faq}</body>`);
    const o2 = TR.trMuseumXmas(p2, path, T);
    assert.match(o2, /<h1 class="other">Menu<\/h1>/, "another H1 left alone");
    assert.match(o2, /<h1 class="entry-title">Leadville, Colorado &amp; Southern Railroad: Holiday Express \(20\d\d\)<\/h1>/, "the title H1");
    assert.match(o2, /<details id="faq-2">[\s\S]*?<\/details><details id="faq-3" class="rtt-mx__faq"><summary>What is the Holiday Express schedule at Leadville Railroad for 20\d\d\?/, "schedule question after the last");
    assert.match(o2, /id="faq-6" class="rtt-mx__faq"><summary>How do I book Holiday Express tickets/, "four questions");
    assert.match(o2, /<em>6 questions riders ask<\/em>/); assert.match(o2, /href="#faq">6 questions/);
    const lds = [...o2.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const f = lds.flatMap((x) => x["@graph"] || [x]).find((x) => x["@type"] === "FAQPage"); assert.equal(f.mainEntity.length, 6, "FAQPage has the new questions");
    const ev = lds.flatMap((x) => x["@graph"] || [x]).find((x) => x["@type"] === "Event"); assert.ok(ev && ev.location["@type"] === "Place" && ev.organizer.name && ev.startDate, "Event schema");
    assert.ok(!/fareharbor\.com/.test(JSON.stringify(ev)) || /asn=fhdn/.test(JSON.stringify(ev)), "offers book through the referral link");
    assert.ok(!/[\u2013\u2014!]/.test(o2.match(/class="rtt-mx__faq"[\s\S]*<\/details>/)[0]), "copy rules");
    const o3 = TR.trMuseumXmas(p2.replace("</head>", '<script type="application/ld+json">{"@type":"Event","name":"x"}</script></head>'), path, T);
    assert.ok(!o3.includes('id="rtt-mx-ld"'), "a page with its own Event schema keeps it"); }
  // Dec 8 2026: a museum whose Christmas train does not book instantly links to the ride page, in a card and the bar
  { const mt = T.uniq.find((t) => t.museum && !MUSEUM_XMAS[t.museum] && t.page && !t.status && TR.trDayState(t, TR.trLocal(t.tz).day) !== "ended");
    if (mt) { const pg = `<html><head><title>M</title></head><body><h1 class="entry-title">M</h1><p class="rtt-post__lede">Lede.</p><p>Verified.</p></body></html>`;
      const o4 = TR.trMuseumTrains(pg, mt.museum, T);
      assert.ok(o4, "the layer applies to " + mt.museum);
      assert.match(o4, /<p class="rtt-post__lede">Lede\.<\/p><section class="rtt-mx" id="christmas-train"/, "card under the opener, opener kept");
      assert.ok(o4.includes(`href="${mt.page}" data-mx-go="museum_card"`), "the card links to the ride page");
      assert.match(o4, /href="\/christmas-train-rides\/[^"]+" data-mx-go="museum_sticky"/, "the bar links to a ride page");
      assert.match(o4, /See <span class="rtt-mxs__lg">Christmas train <\/span>details/);
      assert.ok(o4.includes("<h1 class=\"entry-title\">M</h1>") && o4.includes("<title>M</title>"), "title and H1 untouched");
      assert.ok(!/magical/i.test(o4.match(/<section class="rtt-mx"[\s\S]*?<\/section>/)[0]), "never magical");
      for (const m of o4.matchAll(/<script id="(rtt-mxs-js|rtt-mx-track)">([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new Function(m[2]), m[1]);
      assert.equal(TR.trMuseumTrains(pg, "/museums/no-such-museum", T), null); } }
  TR.trFh.rides = null;
  console.log("ok   museum pages: Christmas title, H1, opener, Book instantly with the ride page, sticky bar, no book sections"); }
console.log("9 lightframe tests passed");
