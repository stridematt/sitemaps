// FareHarbor booking links (Dec 8 2026): the Lightframe overlay and phone sheet are gone; every FareHarbor booking link
// opens FareHarbor in a new tab with the referral tags and sends one GA4 event, fareharbor_paid_click.
// Run: node test/lightframe.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
const src = readFileSync(new URL("../src/trains.js", import.meta.url), "utf8");
const k0 = src.indexOf("var TR_FH_TRACK = `") + 19, lf0 = src.slice(k0, src.indexOf("`;", k0));
// evaluated as the template literal it is, so escapes come out as the Worker serves them
const lf = new Function("return `" + lf0 + "`")();
const js = lf.match(/<script id="rtt-lf-js"[^>]*>([\s\S]*?)<\/script>/)[1];
const HREF = "https://fareharbor.com/embeds/book/arkansasandmissourirailroad/items/632542/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd";
const page = (w) => {
  const dom = new JSDOM(`<!doctype html><body><h1>Holiday Express</h1><div data-tr-ride="ar-vanburen"></div><a id="b" data-tix-go href="${HREF}">Book</a><a id="c" data-buy-go="hub_finder" data-ride="co-leadville" data-name="Holiday Express at Leadville" href="${HREF}" class="rtt-fhlf">Book instantly</a><a id="o" href="https://example.com/x">Other</a></body>`, { runScripts: "outside-only", url: "https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express" });
  const win = dom.window, ev = []; Object.defineProperty(win, "innerWidth", { value: w }); win.gtag = (...a) => ev.push(a);
  win.eval(js); return { win, doc: win.document, ev };
};
for (const w of [390, 810, 1200]) {
  const { win, doc, ev } = page(w);
  const a = doc.getElementById("b"), c = doc.getElementById("c"), o = doc.getElementById("o");
  for (const x of [a, c]) { assert.equal(x.getAttribute("target"), "_blank", "new tab"); assert.match(x.getAttribute("rel"), /noopener/); assert.match(x.getAttribute("rel"), /sponsored/); assert.ok(x.hasAttribute("data-ke-skip"), "no email pop-up"); assert.ok(x.hasAttribute("data-no-rbo"), "no Boarding pass pop-up"); }
  assert.equal(o.getAttribute("target"), null, "other links left alone");
  const click = new win.MouseEvent("click", { bubbles: true, cancelable: true }); a.dispatchEvent(click);
  assert.ok(!click.defaultPrevented, "the browser opens the link");
  assert.equal(a.getAttribute("href"), HREF, "referral tags untouched");
  const e1 = ev.filter((e) => e[1] === "fareharbor_paid_click");
  assert.equal(e1.length, 1); assert.equal(e1[0][2].from, "hero"); assert.equal(e1[0][2].ride, "ar-vanburen"); assert.equal(e1[0][2].partner, "arkansasandmissourirailroad"); assert.equal(e1[0][2].item_name, "Holiday Express");
  assert.ok(!ev.some((e) => /train_ticket_click|train_lightframe_open/.test(e[1])), "no old events");
  assert.ok(!doc.getElementById("rtt-fhm") && ![...doc.querySelectorAll("script")].some((s) => /embeds\/api/.test(s.src)), "no overlay");
  await new Promise((r) => setTimeout(r, 900));
  c.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
  const e2 = ev.filter((e) => e[1] === "fareharbor_paid_click")[1]; assert.equal(e2[2].from, "hub_finder"); assert.equal(e2[2].ride, "co-leadville"); assert.equal(e2[2].item_name, "Holiday Express at Leadville");
  // a link added later gets the new tab too
  const d = doc.createElement("a"); d.href = HREF; doc.body.appendChild(d); await new Promise((r) => setTimeout(r, 20)); assert.equal(d.getAttribute("target"), "_blank");
}
console.log("ok   FareHarbor links open in a new tab and send fareharbor_paid_click (phone, tablet, desktop)");
// every page through the Worker: FareHarbor links get the new tab and the tracker once
{ const { TR_FH_TRACK } = await import("../src/trains.js"); assert.ok(TR_FH_TRACK.includes("fareharbor_paid_click"));
  const ix = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  assert.match(ix, /el\.setAttribute\("target", "_blank"\)/); assert.match(ix, /el\.setAttribute\("data-no-rbo", ""\)/); assert.match(ix, /end\.before\(TR_FH_TRACK/);
  console.log("ok   the Worker adds the new tab and the tracker to any page with a FareHarbor link"); }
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
  assert.equal(TR.trBuyAssetsX(`<html><head></head><body>${b}</body></html>`).includes('id="rtt-lf-js"'), true, "the click tracker comes with the button");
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
  assert.match(o, /<title>Leadville Railroad Tickets 20\d\d: Train Schedule and Fares<\/title>/);   // Dec 9 2026: the museum guides Search Console title
  assert.match(o, /<h1 class="entry-title">Leadville Railroad Tickets and Schedule: Christmas, Winter, Summer and Fall Trains on the High Line \(20\d\d\)<\/h1>/);
  { const op = MUSEUM_XMAS[path].hook || MUSEUM_XMAS[path].lead;   // Dec 9 2026: a museum with a history hook opens with it
    const head = op.slice(0, 80); assert.ok(o.includes('rtt-mx__lede">' + head) || o.includes('rtt-mx__lede">' + head.replace(/&/g, "&amp;").replace(/'/g, "&#39;")), "the opener"); }
  assert.match(o, /<p class="rtt-mx__was">Old lede\.<\/p>/, "the old lede stays as the next paragraph");
  assert.match(o, /data-buy-go="museum_card"[\s\S]*?<a class="rtt-mx__more" href="\/christmas-train-rides\/colorado\/[^"]+">Holiday Express dates and times/, "Book instantly with the ride page beside it");
  assert.match(o, /id="rtt-mxs"[\s\S]*data-buy-go="museum_sticky"[\s\S]*Book instantly/, "the sticky bar books the train by name");
  assert.ok(!o.includes('id="rtt-look-inside"') && !o.includes("rtt-mp-rally") && !o.includes('href="#rally"'), "the book sections are gone");
  assert.ok(o.includes('id="rtt-lf-js"'), "with the click tracker");
  const m = o.match(/<script id="rtt-mxs-js">([\s\S]*?)<\/script>/); assert.doesNotThrow(() => new Function(m[1]), "the sticky script parses");
  assert.equal(TR.trMuseumXmas(page, "/museums/no-such-museum", T), null);
  { // Dec 8 2026: a page with a history hook opens with it; the ticket lead stays the meta description
    const cp = "/museums/colebrookdale-railroad-boyertown-pennsylvania", oc = TR.trMuseumXmas(page, cp, T);
    if (oc) {
      const lede = (oc.match(/<p class="rtt-post__lede rtt-mx__lede">([\s\S]*?)<\/p>/) || [])[1] || "";
      console.log("     opener:", lede);
      assert.match(lede, /^Pennsylvania(&#39;|&#x27;|')s iron industry was born in this valley\./, "hook first");
      assert.ok(!lede.includes("tickets from Boyertown"), "not the ticket lead");
      assert.ok(/<meta name="description" content="Colebrookdale Railroad tickets for 20\d\d: every Christmas, dinner and Secret Valley train/.test(oc), "hand-written description");
      // the ride pages own the event searches: no "Boyertown Christmas" or train names in this page's title, H1 or description
      const seo = [(oc.match(/<title>([\s\S]*?)<\/title>/) || [])[1], (oc.match(/<h1 class="entry-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/) || [])[1], (oc.match(/<meta name="description" content="([^"]*)"/) || [])[1]].join(" | ");
      assert.match(seo, /^Colebrookdale Railroad Tickets 20\d\d: Christmas Trains \| Colebrookdale Railroad Tickets and Schedule/, seo);
      assert.ok(!/Boyertown Christmas|Polar Bear|Night Before|Santa/i.test(seo), "no ride page queries: " + seo);
    }
  }
  for (const [p, v] of Object.entries(MUSEUM_XMAS)) { assert.ok(v.titles.some((x) => x.replace("{year}", "2026").length <= 60), p); assert.ok(!/[\u2013\u2014!]|magical/i.test([...v.titles, v.h1, v.lead].join(" ")), p + " copy rules"); for (const id of v.rides) assert.ok(D.trains.some((t) => t.id === id), id); }
  // Dec 8 2026: Northern Central Railway of York, search title from Search Console ('new freedom train ride' leads)
  { const np = "/museums/northern-central-railway-of-york-new-freedom-pennsylvania", nx = MUSEUM_XMAS[np];
    const pg = `<html><head><title>Old</title><meta name="description" content="old"/></head><body><h1 class="entry-title">Northern Central Railway of York in New Freedom, Pennsylvania</h1><div class="rtt-post rtt-mu-page"><p class="rtt-post__lede">Old lede.</p></div></body></html>`;
    const on = TR.trMuseumXmas(pg, np, T);
    if (on) { assert.match(on, /<title>New Freedom Train Ride 20\d\d: Tickets and Schedule<\/title>/, "title leads with the train ride");
      assert.match(on, /<h1 class="entry-title">Northern Central Railway Tickets and Schedule: New Freedom Train Rides, Christmas and Steam Trains \(20\d\d\)<\/h1>/, "H1");
      const d = (/<meta name="description" content="([^"]*)"/.exec(on) || [])[1] || ""; assert.ok(d.length <= 160 && /New Freedom train ride/i.test(d) && !/\$\d/.test(d), "description: no prices"); }
    assert.ok(nx.titles.every((x) => !/\$\d/.test(x)), "no prices in the titles"); }
  // Dec 8 2026: Adirondack Railroad, search title from Search Console ('adirondack railroad' leads, Polar Express kept)
  { const ap = "/museums/adirondack-railroad-utica-new-york", ax = MUSEUM_XMAS[ap];
    const pg = `<html><head><title>Old</title><meta name="description" content="old"/></head><body><h1 class="entry-title">Adirondack Railroad in Utica, Thendara and Tupper Lake, New York</h1><div class="rtt-post rtt-mu-page"><p class="rtt-post__lede">Old lede.</p></div></body></html>`;
    const oa = TR.trMuseumXmas(pg, ap, T);
    if (oa) { const yx = (x) => new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/&/g, "(?:&|&amp;)").replace("\\{year\\}", "20\\d\\d"));   // Dec 9 2026: titles come from the museum guide's own Search Console work
      assert.match(oa, yx("<title>" + ax.titles[0] + "</title>"), "title leads with the railroad");
      assert.match(oa, yx('<h1 class="entry-title">' + ax.h1 + "</h1>"), "H1");
      const d = (/<meta name="description" content="([^"]*)"/.exec(oa) || [])[1] || ""; assert.ok(d.length <= 160 && /Adirondack Railroad/.test(d) && !/\$\d/.test(d), "description: no prices"); }
    assert.ok(ax.titles.every((x) => !/\$\d/.test(x)) && (ax.desc || ax.lead).replace("{year}", "2026").length <= 160, "no prices in the titles, the description fits"); }
  // Dec 8 2026: the title H1 by its class even when another H1 comes first; Christmas questions on the end of the FAQ
  // (page and FAQPage), and Event schema when the page has none
  { const faq = `<h2 id="faq">Leadville: <em>2 questions riders ask</em></h2><div class="rtt-post__faq"><details id="faq-1"><summary>A?</summary><p>a</p></details><details id="faq-2"><summary>B?</summary><p>b</p></details></div>`;
    const ld = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "A?" }, { "@type": "Question", name: "B?" }] }] })}</script>`;
    const p2 = page.replace("<body>", '<body><h1 class="other">Menu</h1>').replace("</head>", ld + "</head>").replace("</body>", `<nav><a href="#faq">2 questions riders ask</a></nav>${faq}</body>`);
    const o2 = TR.trMuseumXmas(p2, path, T);
    assert.match(o2, /<h1 class="other">Menu<\/h1>/, "another H1 left alone");
    assert.match(o2, /<h1 class="entry-title">Leadville Railroad Tickets and Schedule: [^<]*\(20\d\d\)<\/h1>/, "the title H1");
    assert.match(o2, /<details id="faq-2">[\s\S]*?<\/details><details id="faq-3" class="rtt-mx__faq"><summary>What is the Holiday Express schedule at Leadville Railroad for 20\d\d\?/, "schedule question after the last");
    assert.match(o2, /id="faq-6" class="rtt-mx__faq"><summary>How do I book Holiday Express tickets/, "four questions");
    assert.match(o2, /<em>6 questions riders ask<\/em>/); assert.match(o2, /href="#faq">6 questions/);
    const lds = [...o2.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const f = lds.flatMap((x) => x["@graph"] || [x]).find((x) => x["@type"] === "FAQPage"); assert.equal(f.mainEntity.length, 6, "FAQPage has the new questions");
    const ev = lds.flatMap((x) => x["@graph"] || [x]).find((x) => x["@type"] === "Event"); assert.ok(ev && ev.location["@type"] === "Place" && ev.organizer.name && ev.startDate, "Event schema");
    assert.ok(!/fareharbor\.com/.test(JSON.stringify(ev)) || /asn=fhdn/.test(JSON.stringify(ev)), "offers book through the referral link");
    assert.ok(!/[\u2013\u2014!]/.test(o2.match(/class="rtt-mx__faq"[\s\S]*<\/details>/)[0]), "copy rules");
    const o3 = TR.trMuseumXmas(p2.replace("</head>", '<script type="application/ld+json">{"@type":"Event","name":"x"}</script></head>'), path, T);
    assert.ok(o3.includes('id="rtt-mx-ld"'), "an Event with no FareHarbor item does not stop the train Events");
    const items = [...new Set([...JSON.stringify(ev).matchAll(/\/items\/(\d+)\//g)].map((m) => m[1]))];
    if (items.length) { const own = { "@type": "Event", name: "x", offers: { "@type": "Offer", url: `https://fareharbor.com/embeds/book/x/items/${items[0]}/` } };
      const o5 = TR.trMuseumXmas(p2.replace("</head>", `<script type="application/ld+json">${JSON.stringify(own)}</script></head>`), path, T);
      assert.ok(!(o5.match(/id="rtt-mx-ld"[^>]*>([\s\S]*?)<\/script>/) || ["", ""])[1].includes(`/items/${items[0]}/`), "a train the page already marks up is not repeated"); } }
  // Dec 8 2026: a museum whose Christmas train does not book instantly links to the ride page, in a card and the bar
  { const mt = T.uniq.find((t) => t.museum && !MUSEUM_XMAS[t.museum] && t.page && !t.status && TR.trDayState(t, TR.trLocal(t.tz).day) !== "ended");
    if (mt) { const pg = `<html><head><title>M</title></head><body><h1 class="entry-title">M</h1><p class="rtt-post__lede">Lede.</p><p>Verified.</p></body></html>`;
      const o4 = TR.trMuseumTrains(pg, mt.museum, T);
      assert.ok(o4, "the layer applies to " + mt.museum);
      assert.match(o4, /<p class="rtt-post__lede">Lede\.<\/p><section class="rtt-mx" id="christmas-train"/, "card under the opener, opener kept");
      assert.ok(o4.includes(`href="${mt.page}" data-mx-go="museum_card"`), "the card links to the ride page");
      assert.match(o4, /href="\/christmas-train-rides\/[^"]+" data-mx-go="museum_sticky"/, "the bar links to a ride page");
      assert.match(o4, /<span class="rtt-mxs__w">See <span class="rtt-mxs__lg">Christmas train <\/span>details<\/span>/, "the bar's words sit in one span so flex layout keeps their spaces");
      assert.ok(o4.includes("<h1 class=\"entry-title\">M</h1>") && o4.includes("<title>M</title>"), "title and H1 untouched");
      assert.ok(!/magical/i.test(o4.match(/<section class="rtt-mx"[\s\S]*?<\/section>/)[0]), "never magical");
      for (const m of o4.matchAll(/<script id="(rtt-mxs-js|rtt-mx-track)">([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new Function(m[2]), m[1]);
      assert.equal(TR.trMuseumTrains(pg, "/museums/no-such-museum", T), null); }
    // a museum whose Christmas trains have all finished keeps the card (with the 2027 alert) but gets no sticky bar
    const ended = [...new Set(T.uniq.filter((t) => t.museum && !MUSEUM_XMAS[t.museum] && t.page).map((t) => t.museum))]
      .find((m) => T.uniq.filter((t) => t.museum === m && t.page && t.status !== "cancelled" && t.status !== "postponed").every((t) => TR.trDayState(t, TR.trLocal(t.tz).day) === "ended"));
    if (ended) { const pg = `<html><head><title>M</title></head><body><p class="rtt-post__lede">Lede.</p></body></html>`;
      const o5 = TR.trMuseumTrains(pg, ended, T);
      if (o5) { assert.ok(o5.includes('id="christmas-train"'), "finished season keeps the card on " + ended);
        assert.ok(!o5.includes('id="rtt-mxs"'), "no sticky bar for a finished season on " + ended); } } }
  TR.trFh.rides = null;
  console.log("ok   museum pages: Christmas title, H1, opener, Book instantly with the ride page, sticky bar, no book sections"); }
// Dec 8 2026: the museum glance and contact panel redrawn as a timetable and a ticket, same facts and links
{ const TR = await import("../src/trains.js");
  const P = `<html><head></head><body><div class="rtt-mp-panel"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Test Railroad at a glance</p><dl><dt>Hours</dt><dd>Daily 10 to 4</dd><dt>Admission</dt><dd>Adults $10</dd><dt>Seasonal events</dt><dd>Santa Train, Pumpkin Train</dd><dt>Plan for</dt><dd>2 hours</dd><dt>Best ages</dt><dd>All ages</dd></dl><p class="rtt-mp-checked">Checked October 19, 2026.</p></div><div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list"><li><span>Address</span><a href="https://www.google.com/maps/search/?api=1&amp;query=x" target="_blank" rel="noopener">1 Main St, Town, NY 10001<span class="rtt-sr">(opens in a new tab)</span></a></li><li><span>Phone</span><a href="tel:+15551234567">(555) 123-4567</a></li><li><span>Email</span><a href="/cdn-cgi/l/email-protection#ab"><span class="__cf_email__" data-cfemail="ab">[email&#160;protected]</span></a></li><li><span>Website</span><a href="https://example.org/" target="_blank" rel="noopener">example.org</a></li></ul><p class="rtt-mu-k rtt-mp-k2">Follow Test Railroad</p><div class="rtt-mp-socs"><a class="rtt-mp-soc rtt-mp-soc--facebook" href="https://facebook.com/t" target="_blank" rel="noopener" aria-label="Test on Facebook"><svg></svg><span>Facebook</span></a></div></div></div><p>After.</p></body></html>`;
  const o = TR.trMuseumPanel(P, "/museums/adirondack-railroad-utica-new-york");
  assert.ok(o && !o.includes('class="rtt-mp-panel"') && o.includes('class="rtt-mpx"') && o.includes('id="rtt-mpx-css"'));
  for (const f of ["Daily 10 to 4", "Adults $10", "2 hours", "All ages", "Checked October 19, 2026.", "(555) 123-4567", "example.org", "data-cfemail=\"ab\"", "1 Main St", "Town, NY 10001", "aria-label=\"Test on Facebook\""]) assert.ok(o.includes(f), "kept: " + f);
  assert.match(o, /<li>Santa Train<\/li><li>Pumpkin Train<\/li>/, "seasonal events as tags");
  assert.match(o, /rtt-mpx__act--main" href="https:\/\/www\.google\.com\/maps/, "Directions first");
  assert.ok(o.includes('id="contact"') && o.includes("<p>After.</p>"), "anchor and the rest of the post kept");
  assert.equal(TR.trMuseumPanel(P, "/museums/some-other-museum"), null, "only the pages switched on");
  assert.equal(TR.trMuseumPanel("<html><body><p>No panel</p></body></html>", "/museums/adirondack-railroad-utica-new-york"), null);
  console.log("ok   museum glance and contact panel: timetable and ticket, same facts and links"); }
// Dec 8 2026: museum header with the museum's own photos (R2, credited) and breadcrumbs; the next-stop box drawn by the Worker
{ const TR = await import("../src/trains.js");
  const { readFileSync } = await import("node:fs");
  const D = JSON.parse(readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8")), T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T;
  const path = "/museums/hoosier-valley-railroad-museum-north-judson-indiana";
  const P = `<html><head><meta property="og:image" content="http://x/old.jpg"><meta property="og:image:width" content="1500"><meta name="twitter:image" content="http://x/old.jpg"></head><body><div class="blog-item-wrapper"><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large p-name" data-content-field="title">Hoosier Valley Railroad Museum: Train Rides</h1></div><div class="blog-item-meta-wrapper"><time><span>Oct 19</span></time></div></div><div class="blog-item-content-wrapper"><div class="rtt-post rtt-mp"><nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-indiana">Indiana</a></li><li><a href="/museums/train-museums-indiana#city-north-judson">North Judson</a></li><li aria-current="page">Hoosier Valley Railroad Museum</li></ol></nav><p class="rtt-post__meta"><span>North Judson, Indiana &middot; Updated December 8, 2026 &middot; 13 min read</span></p><p class="rtt-mu-badges"><span>Old status</span></p><p class="rtt-post__lede">Lede.</p><section id="trains"></section><ul class="rtt-mp-near" role="list"><li><a href="/museums/monon-connection-museum-indiana"><b>Monon Connection Museum</b><span>Monon, IN &middot; about 25 mi</span></a></li><li><a href="/museums/hesston-steam-museum-la-porte-indiana"><b>Hesston Steam Museum</b><span>La Porte, IN &middot; about 37 mi</span></a></li></ul><script type="application/ld+json">{"@graph":[{"@type":"Museum","geo":{"@type":"GeoCoordinates","latitude":41.21875,"longitude":-86.77338}}]}</script></div></div></div><script id="rtt-ns-js" type="text/javascript">(function(){})();</script><!-- Teachers: free lesson plans (links every museum guide to /for-educators) -->
<aside class="rte-teach" aria-label="Free lesson plans for teachers"><p>Old</p></aside></body></html>`;
  const h = TR.trMuseumHero(P, path, T);
  assert.ok(h && h.includes('<header class="rtt-mh rtt-mh--band"'), "header drawn (Dec 9 2026: the band, a Christmas photo first)");
  assert.ok(!h.includes("<span>Oct 19</span>") && !h.includes('class="blog-item-top-wrapper"'), "Squarespace date line gone");
  assert.match(h, /<ol><li><a href="\/">Home<\/a><\/li><li><a href="\/train-museums">Train museums<\/a><\/li><li><a href="\/museums\/train-museums-indiana">Indiana<\/a><\/li><li><a href="\/museums\/train-museums-indiana#city-north-judson">North Judson<\/a><\/li><li aria-current="page">Hoosier Valley Railroad Museum<\/li><\/ol>/, "breadcrumbs from Home down the museum hierarchy");
  assert.equal((h.match(/<h1\b/g) || []).length, 1, "one H1");
  assert.ok(h.includes(">Hoosier Valley Railroad Museum: Train Rides</h1>"), "H1 text kept");
  assert.ok(h.includes('<nav class="rtt-mp-crumb"'), "the post crumb stays for the site scripts (hidden)");
  assert.ok(!h.includes('class="rtt-post__meta"') && !h.includes("Old status"), "old date line and status tag out of the body");
  assert.ok(h.includes('<time datetime="2026-12-08">December 8, 2026</time>'));
  assert.equal((h.match(/<img src="\/rtt\/img\/museum\/hoosier-valley-xmas-car-1600\.webp"/g) || []).length, 1, "the Christmas photo from R2");
  assert.ok(h.includes('Photo courtesy of the <a href="https://www.hoosiervalley.org/"'), "credited on the page");
  assert.ok(/"creditText":"Hoosier Valley Railroad Museum"/.test(h) && h.includes('"@id":"https://www.rallytakesthetrain.com/museums/hoosier-valley-railroad-museum-north-judson-indiana#museum","image"'), "credited in the structured data, on the museum");
  assert.ok(h.includes('<meta property="og:image" content="https://www.rallytakesthetrain.com/rtt/img/museum/hoosier-valley-xmas-car-og.jpg"') && h.includes('<meta property="og:image:width" content="1200"'), "share picture is the museum photo");
  for (const m of h.matchAll(/alt="([^"]*)"/g)) assert.ok(m[1].length > 20, "every photo described");
  assert.ok(!/—|magical/i.test(h.match(/<header class="rtt-mh[ "][\s\S]*?<\/header>/)[0]), "no dashes, never magical");
  assert.equal(TR.trMuseumHero(P, "/museums/wales-west-light-railway-silverhill-alabama", T), null, "only pages with photos");
  assert.equal(TR.trMuseumHero(h, path, T), null, "once");
  const n = TR.trMuseumNextStop(h, path, T);
  assert.ok(n && n.includes('<nav class="rtt-nx2" id="rtt-ns"') && !n.includes('id="rtt-ns-js"'), "the box replaces the site script");
  assert.ok(!n.includes('class="rte-teach"') && n.includes('href="/for-educators"'), "teachers line folded in");
  assert.match(n, /<span class="rtt-nx2__mi">25<small> mi<\/small><\/span><a href="\/museums\/monon-connection-museum-indiana"><b>Monon Connection Museum<\/b><span>Monon, Indiana<\/span><\/a>/, "stations by distance");
  assert.ok(n.includes('href="/christmas-train-rides/indiana"') && !n.includes("/blog/christmas-train-ride-"), "the current Christmas train guide, not the old blog post");
  assert.ok(!n.includes("santa-trains-north-judson\"><b>"), "the museum's own train is not listed again");
  assert.equal(TR.trMuseumNextStop(P.replace(/<script id="rtt-ns-js"[\s\S]*?<\/script>/, ""), path, T), null, "no site script, no box");
  // the photo route: R2 first, then made once from the museum's file, then the museum's file itself
  const req = new Request("https://www.rallytakesthetrain.com/rtt/img/museum/hoosier-valley-depot-800.webp");
  let put = null; const r2 = { get: async () => null, put: async (k, b, o) => { put = [k, o.customMetadata.credit]; } };
  const img = { input: () => ({ transform: () => ({ output: async () => ({ response: () => new Response(new Uint8Array(900)) }) }) }) };
  const realFetch = globalThis.fetch; globalThis.fetch = async () => new Response("jpg", { status: 200 });
  try {
    const a = await TR.trMuseumPhoto("/rtt/img/museum/hoosier-valley-depot-800.webp", req, null, { TR_PHOTOS: r2, IMAGES: img });
    assert.equal(a.headers.get("x-rtt-img"), "made"); assert.deepEqual(put, ["museum/hoosier-valley-depot-800.webp", "Hoosier Valley Railroad Museum"]);
    const b = await TR.trMuseumPhoto("/rtt/img/museum/hoosier-valley-depot-800.webp", req, null, { TR_PHOTOS: { get: async () => ({ body: "x" }) } });
    assert.equal(b.headers.get("x-rtt-img"), "r2");
    const c = await TR.trMuseumPhoto("/rtt/img/museum/hoosier-valley-depot-800.webp", req, null, {});
    assert.equal(c.status, 302); assert.ok(c.headers.get("location").startsWith("https://www.hoosiervalley.org/"));
    assert.equal((await TR.trMuseumPhoto("/rtt/img/museum/not-a-photo-800.webp", req, null, {})).status, 404, "only listed photos");
    assert.equal((await TR.trMuseumPhoto("/rtt/img/museum/hoosier-valley-depot-og.webp", req, null, {})).status, 404);
  } finally { globalThis.fetch = realFetch; }
  // the museum photo route sits under /rtt/img/, so it has to be checked before the event pictures' route
  { const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8"), i = src.indexOf("du.pathname.startsWith(TR_MPHOTO_PATH)"), j = src.indexOf("du.pathname.startsWith(EXTRA_IMG_PATH)");
    assert.ok(i > 0 && j > 0 && i < j, "museum photos routed before /rtt/img/"); }
  // Dec 8 2026: the Arkansas & Missouri page uses the band header (one wide photo), so the two pages do not look alike
  { const ap = "/museums/arkansas-and-missouri-railroad-springdale";
    const A = P.replace(/Hoosier Valley Railroad Museum: Train Rides/, "Arkansas &amp; Missouri Railroad: Train Rides").replace(/train-museums-indiana/g, "train-museums-arkansas").replace(/#city-north-judson">North Judson/, "#city-springdale\">Springdale").replace(/Hoosier Valley Railroad Museum<\/li>/, "Arkansas &amp; Missouri Railroad</li>").replace("North Judson, Indiana &middot;", "Springdale, Arkansas &middot;");
    const ah = TR.trMuseumHero(A, ap, T);
    assert.ok(ah && ah.includes('class="rtt-mh rtt-mh--band"') && ah.includes('<figure class="rtt-mh__band">'), "band header");
    assert.equal((ah.match(/<header class="rtt-mh[\s\S]*?<\/header>/)[0].match(/<img /g) || []).length, 1, "one wide photo");
    assert.ok(ah.includes('Photo courtesy of the <a href="https://www.amrailroad.com/"'), "credited");
    // Dec 9 2026: a Christmas photo leads (Santa at the Holiday Express); the tunnel opens the gallery
    assert.ok(ah.includes('<meta property="og:image" content="https://www.rallytakesthetrain.com/rtt/img/museum/am-santa-og.jpg"'));
    assert.ok(/"@id":"[^"]+#photo-am-dome"/.test(ah), "photos used in the post are credited in the structured data too");
    assert.ok(ah.includes('family=Archivo'), "the band's display face");
    assert.ok(/\.rtt-mh--band \.rtt-mh__tb\{[^}]*text-align:center/.test(ah), "band title block centered");
    assert.ok(!/ 3000w/.test(ah), "srcset never claims more than is served");
    const an = TR.trMuseumNextStop(ah, ap, T); assert.ok(an && an.includes('class="rtt-nx2"'), "next-stop box on the page");
    const r = await TR.trMuseumPhoto("/rtt/img/museum/am-dome-800.webp", req, null, {}); assert.equal(r.status, 302, "post photos are on the same route"); }
  // Dec 8 2026: the Oregon Coast Scenic Railroad page leads with the Garibaldi train schedule people search for
  { const { MUSEUM_XMAS: MX } = await import("../src/museum-xmas.js"), o = MX["/museums/oregon-coast-scenic-railroad-garibaldi"];
    const t0 = o.titles.map((x) => x.replace("{year}", "2026")).find((x) => x.length <= 60);
    assert.equal(t0, "Oregon Coast Scenic Railroad 2026: Garibaldi Train Schedule", "schedule title fits");
    assert.ok(/Rockaway Beach/.test(o.h1) && /Christmas Trains/.test(o.h1) && !/Candy Cane Express/.test(o.h1), "H1 names Rockaway Beach and the Christmas trains, and leaves the train's own name to its ride page (Dec 9 rewrite)");
    assert.ok(!/\$\d/.test(o.titles.join(" ") + o.lead), "no prices in the search title or description"); }
  // Dec 8 2026: the Wilmington & Western page has no photo header yet, but gets the next-stop box and its schedule title
  { const wp = "/museums/wilmington-and-western-railroad-delaware";
    const W = P.replace(/train-museums-indiana/g, "train-museums-delaware").replace(/Hoosier Valley Railroad Museum/g, "Wilmington &amp; Western Railroad");
    { const wh = TR.trMuseumHero(W, wp, T); assert.ok(wh && wh.includes('class="rtt-mh rtt-mh--band"') && wh.includes('Photo courtesy of the <a href="https://wwrr.com/"'), "Dec 8: the railroad's own photo, credited");
      assert.ok(wh.includes('<img src="/rtt/img/museum/wwrr-2-1600.webp"'), "Dec 9: the Holiday Lights Express coaches first"); }
    const wn = TR.trMuseumNextStop(W, wp, T); assert.ok(wn && wn.includes('class="rtt-nx2"'), "next-stop box on the page");
    const { MUSEUM_XMAS } = await import("../src/museum-xmas.js"), M = MUSEUM_XMAS[wp];
    assert.ok(M.titles[0].replace("{year}", "2026").length <= 60 && /Schedule/.test(M.titles[0]) && /Schedule/.test(M.h1), "schedule leads, as people search it");
    assert.ok(!/\$|—|–|!|magical/i.test(M.titles.join(" ") + M.h1 + M.lead), "no prices, dashes or exclamation marks"); }
  // Dec 8 2026: the Colebrookdale Railroad page leads with "colebrookdale railroad tickets" and gets the next-stop box
  { const cp = "/museums/colebrookdale-railroad-boyertown-pennsylvania";
    const C = P.replace(/train-museums-indiana/g, "train-museums-pennsylvania").replace(/Hoosier Valley Railroad Museum/g, "Colebrookdale Railroad");
    { const ch = TR.trMuseumHero(C, cp, T); assert.ok(ch && ch.includes('<img src="/rtt/img/museum/cbd-2-1600.webp"') && /Christmas at the Boyertown station/.test(ch), "Dec 8: the railroad's own photo, a Christmas train first"); }
    const cn = TR.trMuseumNextStop(C, cp, T); assert.ok(cn && cn.includes('class="rtt-nx2"'), "next-stop box on the page");
    const { MUSEUM_XMAS } = await import("../src/museum-xmas.js"), M = MUSEUM_XMAS[cp];
    const t0 = M.titles.map((x) => x.replace("{year}", "2026")).find((x) => x.length <= 60);
    assert.ok(/^Colebrookdale Railroad Tickets/.test(t0) && /Tickets/.test(M.h1) && /Dinner/.test(M.h1), "tickets lead the title, dinner trains in the H1");
    assert.ok(M.lead.length <= 158, "the lead fits a description on its own");
    assert.ok(!/\$|—|–|!|magical/i.test(M.titles.join(" ") + M.h1 + M.lead), "no prices, dashes or exclamation marks"); }
  // Dec 8 2026: Cape May Seashore Lines, rebuilt post without photos yet: next-stop box. Dec 9 (batch 8): the Santa Express photo
  // leads the header, and the title answers the railroad's name with Tickets (Colebrookdale's pattern) instead of the train's name
  { const cp = "/museums/cape-may-seashore-lines-cape-may-county-new-jersey";
    const C = P.replace(/train-museums-indiana/g, "train-museums-new-jersey").replace(/Hoosier Valley Railroad Museum/g, "Cape May Seashore Lines");
    { const ch = TR.trMuseumHero(C, cp, T); assert.ok(ch && ch.includes('<img src="/rtt/img/museum/cmsl-santa-1600.webp"'), "Dec 9: the Santa Express photo first"); }
    const cn = TR.trMuseumNextStop(C, cp, T); assert.ok(cn && cn.includes('class="rtt-nx2"'), "next-stop box on the page");
    const { MUSEUM_XMAS } = await import("../src/museum-xmas.js"), M = MUSEUM_XMAS[cp];
    assert.ok(M.titles.some((t) => t.replace("{year}", "2026").length <= 60) && /^Cape May Seashore Lines Tickets/.test(M.titles[0]) && /Tickets and Schedule/.test(M.h1) && !/Santa Express/.test(M.titles[0] + M.h1), "tickets title and schedule H1, no train name");
    assert.ok(!/\$|—|–|!|magical/i.test(M.titles.join(" ") + M.h1 + M.lead), "no prices, dashes or exclamation marks"); }
  { const op = "/museums/strasburg-rail-road-pennsylvania"; const O = P.replace(/train-museums-indiana/g, "train-museums-pennsylvania");
    const on = TR.trMuseumNextStop(O, op, T); assert.ok(on && on.includes('class="rtt-nx2"'), "next-stop box on any museum guide");
    assert.equal(TR.trMuseumNextStop(O, "/museums/train-museums-pennsylvania", T), null, "not on the state lists"); }
  // Dec 8 2026: band headers for the museum pages rebuilt in the A&M design (the railroads' own photos, credited)
  { const gp = "/museums/grand-canyon-railway-williams-arizona";
    const G = P.replace(/Hoosier Valley Railroad Museum: Train Rides/, "Grand Canyon Railway: Train Rides").replace(/train-museums-indiana/g, "train-museums-arizona").replace(/#city-north-judson">North Judson/, "#city-williams\">Williams").replace(/Hoosier Valley Railroad Museum<\/li>/, "Grand Canyon Railway</li>").replace("North Judson, Indiana &middot;", "Williams, Arizona &middot;");
    const gh = TR.trMuseumHero(G, gp, T);
    assert.ok(gh && gh.includes('class="rtt-mh rtt-mh--band"'), "band header on a new museum page");
    assert.ok(gh.includes('<img src="/rtt/img/museum/gcr-2-1600.webp"') && gh.includes('Photo courtesy of the <a href="https://www.thetrain.com/"'), "the railroad's photo, credited");
    assert.ok(gh.includes('<meta property="og:image" content="https://www.rallytakesthetrain.com/rtt/img/museum/gcr-2-og.jpg"'), "share picture");
    assert.equal((gh.match(/<header class="rtt-mh[\s\S]*?<\/header>/)[0].match(/<img /g) || []).length, 1, "one wide photo");
    const seen = new Set();
    for (const [mp, H] of Object.entries(TR.MUSEUM_HERO)) {
      assert.ok(/^https:\/\//.test(H.credit.url) && H.credit.name && !/^(the |photo:)/i.test(H.credit.name), "credit: " + mp);
      assert.ok(H.photos[0].w >= 1200, "header photo at least 1200 wide: " + mp);
      for (const ph of [...H.photos, ...(H.more || [])]) {
        assert.ok(!seen.has(ph.key) && /^[a-z0-9-]+$/.test(ph.key), "unique key " + ph.key); seen.add(ph.key);
        assert.ok(ph.alt.length > 20 && ph.cap && /^https:\/\//.test(ph.src) && ph.w > 0 && ph.h > 0, "described: " + ph.key);
        assert.ok(!/—|–|!|magical/i.test(ph.alt + ph.cap), "no dashes, exclamation marks or magical: " + ph.key);
      }
    }
    assert.ok(Object.keys(TR.MUSEUM_HERO).length >= 20, "the rebuilt museum pages have headers");
    // the photo route still answers for the new photos, and still sits before the extra images route
    const r = await TR.trMuseumPhoto("/rtt/img/museum/gcr-1-800.webp", req, null, {});
    assert.equal(r.status, 302); assert.ok(r.headers.get("location").startsWith("https://www.thetrain.com/"));
    const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
    assert.ok(src.indexOf("du.pathname.startsWith(TR_MPHOTO_PATH)") < src.indexOf("du.pathname.startsWith(EXTRA_IMG_PATH)"), "museum photos routed before /rtt/img/"); }
  console.log("ok   museum header with credited R2 photos and breadcrumbs; next-stop box from the Worker"); }
console.log("9 FareHarbor and museum link tests passed");

// Dec 8 2026 (Matt: no Rally book ads on museum pages): the book sections leave every museum guide, in season or not,
// and the house promo for the book leaves PROMOS there; the kids version, the ad-free pass promo and the ads stay
{ const TR = await import("../src/trains.js"), IX = await import("../src/index.js");
  const body = `<div class="rtt-post rtt-mp"><div class="rtt-mp-top"><div class="rtt-mode"><button class="rtt-mode__b rtt-mode__b--kids">For kids</button></div><div id="rtt-kids" hidden><p class="kz-x">Rally's Train Explorer</p></div></div><nav class="rtt-mp-toc"><ol><li><a href="#story">Story</a></li><li><a href="#rally">A train book for the drive</a></li><li><a href="#faq">FAQ</a></li></ol></nav><div class="rtt-ad"><ins class="adsbygoogle"></ins></div><style>.rtt-s1 { --ink: #2b2622; } .rtt-s1__head { margin: 0; }</style><section class="rtt-s1" id="rtt-look-inside" aria-labelledby="rtt-s1-title"><h2 id="rtt-s1-title">Bring Rally along.</h2><section class="rtt-s1__inner"><p>Look inside the book</p></section></section><script>(function () { var root = document.getElementById('rtt-look-inside'); if (!root) return; })();</script><section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally"><h2 id="rally">Bring Rally along: <em>a train book for the drive</em></h2><a href="https://www.amazon.com/dp/B0BLJG8VKL">Amazon</a> <a href="https://www.barnesandnoble.com/w/rally-takes-the-train-kelsey-cecil/1151698068">Barnes &amp; Noble</a></section><section class="rtt-mp-sec" id="story"><h2>Story</h2></section><div class="rtt-mp-verified"><h3>Museum Verified</h3><p>Reviewed and approved by the museum.</p></div></div>`;
  const o = TR.trMuseumNoBook(body);
  for (const gone of ['id="rtt-look-inside"', ".rtt-s1 {", "getElementById('rtt-look-inside')", "rtt-mp-rally", 'href="#rally"', "B0BLJG8VKL", "barnesandnoble.com"]) assert.ok(!o.includes(gone), "no book promo: " + gone);
  for (const kept of ['class="rtt-mode__b rtt-mode__b--kids"', 'id="rtt-kids"', "Rally's Train Explorer", "Museum Verified", "Reviewed and approved", 'class="rtt-ad"', 'id="story"', 'href="#faq"']) assert.ok(o.includes(kept), "kept: " + kept);
  assert.equal(TR.trMuseumNoBook(o), o, "nothing else changes");
  // the served museum page, out of season too (no MUSEUM_XMAS entry): the Worker's museum step takes the book out
  const { readFileSync } = await import("node:fs");
  assert.ok(/p4 = trMuseumNextStop[\s\S]{0,200}trMuseumNoBook\(/.test(readFileSync(new URL("../src/trains.js", import.meta.url), "utf8")), "applied to every museum page");
  const promos = `<html><head></head><body><script>(function(){ var PROMOS=[ {k:'book',href:'/shop/p/author-signed-copy-rally-takes-the-train',img:'x.jpg',alt:'Rally Takes the Train book cover',h:'The picture book behind this site',s:'Signed by the author.',g:'Get a signed copy'}, {k:'pass',href:'/ad-free',img:'y.png',alt:'',h:'Hide every ad for $1',s:'Pay once.',g:'Remove the ads'} ]; })();</script></body></html>`;
  const mu = IX.siteDietOnly(promos, "/museums/grand-canyon-railway-williams-arizona");
  assert.ok(mu.includes("var PROMOS=[") && mu.includes("k:'pass'") && mu.includes("/ad-free"), "the ad-free pass promo stays on museum pages");
  assert.ok(!mu.includes("k:'book'") && !mu.includes("author-signed-copy"), "no book promo on museum pages");
  const other = IX.siteDietOnly(promos, "/christmas-events/some-page");
  assert.ok(other.includes("k:'book'"), "other pages unchanged");
  console.log("ok   museum pages: no Rally book promos (flip book, Bring Rally along, book cards, house promo); kids, verified, ads and pass kept"); }

// Dec 8 2026 (Matt: no Rally book store links on museum pages): the footer's "Buy on Amazon" and "Get a Signed Copy"
// buttons and the header menu's "Signed Copy" item (desktop and phone) leave every /museums/ page; the rest of the
// footer and menu stays, and other pages keep them. Markup copied from the live site chrome on Dec 8.
{ const TR = await import("../src/trains.js");
  const D = JSON.parse(readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8"));
  TR.trState.data = D; TR.trState.ix = TR.trIndex(D, null); TR.trState.at = Date.now();
  const header = `<header data-test="header" id="header" class="black header theme-col--primary"><div class="header-announcement-bar-wrapper"><a href="#page" class="header-skip-link sqs-button-element--primary">Skip to Content</a><div class="header-inner container--fluid"><div class="header-display-desktop"><div class="header-title-nav-wrapper"><div class="header-nav"><div class="header-nav-wrapper"><nav class="header-nav-list">
    <div class="header-nav-item header-nav-item--external">
      <a href="/train-museums" data-animation-role="header-element">Train Museums</a>
    </div>
    <div class="header-nav-item header-nav-item--collection">
      <a
        href="/blog"
        data-animation-role="header-element"
      >
        Blog
      </a>
    </div>
    <div class="header-nav-item header-nav-item--external">
      <a href="/best-christmas-gifts-for-kids"  data-animation-role="header-element">Christmas Gifts For Kids</a>
    </div>
    <div class="header-nav-item header-nav-item--external">
      <a href="/shop/p/author-signed-copy-rally-takes-the-train"  data-animation-role="header-element">Signed Copy</a>
    </div>
  </nav></div></div></div><div class="header-actions"><a class="user-accounts-text-link header-nav-item" href="#" data-animation-role="header-element"><span class="unauth">Login</span><span class="auth">Account</span></a></div></div></div>
  <div class="header-menu header-menu--folder-list"><div class="header-menu-nav"><nav class="header-menu-nav-list"><div data-folder="root" class="header-menu-nav-folder"><div class="header-menu-nav-folder-content"><div class="header-menu-nav-wrapper">
          <div class="container header-menu-nav-item header-menu-nav-item--external">
            <a href="/train-museums" >Train Museums</a>
          </div>
          <div class="container header-menu-nav-item header-menu-nav-item--collection">
            <a href="/blog" >
              <div class="header-menu-nav-item-content">
                Blog
              </div>
            </a>
          </div>
          <div class="container header-menu-nav-item header-menu-nav-item--external">
            <a href="/best-christmas-gifts-for-kids" >Christmas Gifts For Kids</a>
          </div>
          <div class="container header-menu-nav-item header-menu-nav-item--external">
            <a href="/shop/p/author-signed-copy-rally-takes-the-train" >Signed Copy</a>
          </div>
  </div></div></div></nav></div></div></header>`;
  const footer = `<footer class="rtt-ft" aria-label="Site footer">
  <div class="rtt-ft__brand">
    <div>
      <a class="rtt-ft__logo" href="/" aria-label="Rally Takes the Train home" data-a="a_logo"><img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto/v1791351264/Untitled_design_2.png" alt="Rally Takes the Train" width="400" height="200" loading="lazy"></a>
      <p class="rtt-ft__by" data-t="by">Written by <b>Kelsey Lizee Cecil</b> and illustrated by <b>Leslie Dunn</b>. For ages 0 to 8, with 5 stars on Amazon.</p>
      <p class="rtt-ft__buy">
        <a class="rtt-ft__btn" data-k="amazon" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener" data-ke-skip="" data-no-rbo="" data-aff-ng="kr"><span data-t="amazon">Buy on Amazon</span><span data-t="newtab" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (opens in a new tab)</span></a>
        <a class="rtt-ft__btn rtt-ft__btn--alt" data-k="signed" href="/shop/p/author-signed-copy-rally-takes-the-train">Get a Signed Copy</a>
      </p>
    </div>
    <div class="rtt-ft__aside"><p class="rtt-ft__hello"><a href="/cdn-cgi/l/email-protection#1"><span data-t="hello">Say hello</span></a></p></div>
  </div>
  <nav class="rtt-ft__top" aria-label="Footer" data-a="a_nav"><div class="rtt-ft__col"><h2 id="rtt-ft-book" data-t="h_book">The book</h2><ul class="rtt-ft__nav" aria-labelledby="rtt-ft-book">
    <li><a data-k="corgi" href="/corgi-childrens-book">Corgi Children's Book</a></li>
    <li><a data-k="shop" href="/shop">The Rally Shop</a></li>
  </ul></div></nav>
  <div class="rtt-ft__bottom"><p class="rtt-ft__legal"><a data-k="returns" href="/returns">Returns</a><a data-k="privacy" href="/privacy">Privacy</a></p></div>
</footer>`;
  const css = `<style>#header .header-nav-item--external > a[href*="author-signed-copy"]{display:inline-flex !important}</style>`;
  const js = `<script>var href = ''; var signed = href.indexOf('/shop/p/author-signed-copy-rally-takes-the-train') > -1; var L={"amazon":"Bei Amazon kaufen","signed":"Signiertes Exemplar"};</script>`;
  const cta = `<div class="rtt-post__cta"><img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_200/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="76" height="76" loading="lazy"><p><b>A train story for the ride home</b>Rally Takes the Train is a five-minute rhyming picture book. $16.99 on Amazon, for ages 0 to 8.</p><a class="rtt-post__btn" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener" data-ke-skip="" data-no-rbo="" data-aff-ng="kr">Buy on Amazon <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg><span class="rtt-sr">(opens in a new tab)</span></a></div>`;
  const gate = `<template id="ke-gate-tpl"><div class="ke-gate" id="ke-gate" role="dialog" aria-modal="true" hidden><div class="ke-gate__card"><div id="ke-gate-ask">
      <form class="ke-gate__opt" id="ke-gate-form" novalidate><input class="ke-gate__in" id="ke-gate-email" name="email" type="email">
        <label class="ke-gate__vol" id="ke-gate-vol" for="ke-gate-volcb" hidden><input type="checkbox" id="ke-gate-volcb" name="volunteer" value="yes"><span><b>Interested in volunteering?</b></span></label>
        <input class="ke-gate__in ke-gate__in--city" id="ke-gate-city" name="city" type="text"><button class="ke-gate__btn ke-gate__btn--go" type="submit" id="ke-gate-submit">Get notifications</button></form>
      <section class="kgb-s1 ke-gate__book" id="ke-gate-book" aria-labelledby="ke-gate-bh" hidden><h3 class="ke-gate__bh" id="ke-gate-bh">Take a look inside Rally Takes the Train</h3><div class="kgb-s1__stage"><template id="kgb-pages"><figure class="kgb-pg" data-page="1" data-key="morning"><img src="https://www.rallytakesthetrain.com/s/s7jv2pvcp2jv8nz1ar0c840zb32lpa" alt="Watercolor page"></figure></template><div class="kgb-book" data-book tabindex="0"></div></div></section>
      <div class="ke-gate__gift" id="ke-gate-gift"><h3 class="ke-gate__gh" data-k="gh">What happens in the book</h3>
        <div class="ke-gate__stores" id="ke-gate-stores" hidden><p class="ke-gate__sk">Choose your store</p><ul class="ke-gate__sg">
            <li><a class="ke-gate__st" data-store="kindle" href="https://www.amazon.com/Rally-Takes-Train-Kelsey-Cecil-ebook/dp/B0HN8Z34LP" target="_blank" rel="noopener" data-ke-skip="" data-no-rbo="" data-aff-ng="kr"><b>Kindle</b><small>Free with Kindle Unlimited</small><span class="rtt-sr"> (opens in a new tab)</span></a></li>
            <li><a class="ke-gate__st ke-gate__st--top" data-store="amazon" href="https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL" target="_blank" rel="noopener"><b>Amazon</b><small>Paperback, fast shipping</small></a></li>
            <li><a class="ke-gate__st" data-store="barnes-noble" href="https://www.barnesandnoble.com/w/rally-takes-the-train-kelsey-cecil/1151834534?ean=9798182928151" target="_blank" rel="noopener"><b>Barnes &amp; Noble</b><small>Paperback</small></a></li>
            <li><a class="ke-gate__st" data-store="kobo" href="https://www.kobo.com/us/en/ebook/rally-takes-the-train" target="_blank" rel="noopener"><b>Kobo</b><small>Ebook</small></a></li>
            <li><a class="ke-gate__st" data-store="apple-books" href="https://books.apple.com/us/book/rally-takes-the-train/id6823739522" target="_blank" rel="noopener"><b>Apple Books</b><small>Ebook for iPhone and iPad</small></a></li>
            <li><a class="ke-gate__st" data-store="google-books" href="https://books.google.com/books/about/Rally_Takes_the_Train.html?id=y05-zwEACAAJ" target="_blank" rel="noopener"><b>Google Books</b><small>Ebook</small></a></li>
          </ul></div>
        <a class="ke-gate__btn ke-gate__btn--amz" id="ke-gate-amz" href="https://www.amazon.com/gp/aws/cart/add.html?ASIN.1=B0BLJG8VKL&amp;Quantity.1=1" target="_blank" rel="noopener">Add Rally Takes the Train to your Amazon cart<span class="rtt-sr"> (opens in a new tab)</span></a>
        <a class="ke-gate__btn ke-gate__btn--ghost" id="ke-gate-apple" href="#" target="_blank" rel="noopener" hidden>Get the ebook on Apple Books</a></div>
      <section class="ke-gate__story" id="ke-gate-story"><h3 class="ke-gate__sh" id="ke-gate-sh">A book my mom dreamed up. I wrote it for her.</h3></section></div>
    <div class="ke-gate__ok" id="ke-gate-ok" hidden><a class="ke-gate__btn ke-gate__btn--go" id="ke-gate-continue" href="#">Open the event page</a></div></div></div></template>`;
  const body = `<div class="rtt-post rtt-mp"><section class="rtt-mp-sec" id="story"><h2>Story</h2></section>${cta}<div class="rtt-mp-verified"><h3>Museum Verified</h3></div><div class="rtt-ad"><ins class="adsbygoogle"></ins></div><nav class="rtt-nx2" id="rtt-ns">Next stop</nav></div>`;
  const page = `<!doctype html><html><head>${css}</head><body>${header}<main id="page">${body}</main>${footer}${gate}${js}</body></html>`;
  const store = /href="https:\/\/www\.amazon\.com\/dp\/B0BLJG8VKL"|>Get a Signed Copy<|>Signed Copy<|<p class="rtt-ft__buy">/;
  const serve = async (path) => {
    const res = new Response(page, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
    return (await TR.trainsLayer(new Request("https://www.rallytakesthetrain.com" + path), res, null, {})).text();
  };
  for (const mp of ["/museums/arkansas-and-missouri-railroad-springdale", "/museums/train-museums-pennsylvania", "/museums/wales-west-light-railway-silverhill-alabama"]) {
    const o = await serve(mp);
    assert.ok(!store.test(o), "no store links: " + mp);
    assert.ok(!/<a\b[^>]*author-signed-copy/.test(o) && !/<a\b[^>]*amazon\.com/.test(o), "no store anchors left: " + mp);
    const dom = new JSDOM(o).window.document;
    assert.deepEqual([...dom.querySelectorAll(".header-nav-list .header-nav-item a")].map((a) => a.getAttribute("href")), ["/train-museums", "/blog", "/best-christmas-gifts-for-kids"], "desktop menu keeps every other item: " + mp);
    assert.deepEqual([...dom.querySelectorAll(".header-menu-nav-wrapper .header-menu-nav-item a")].map((a) => a.getAttribute("href")), ["/train-museums", "/blog", "/best-christmas-gifts-for-kids"], "phone menu keeps every other item: " + mp);
    assert.equal(dom.querySelectorAll(".header-nav-list > div").length, 3, "no empty menu item left: " + mp);
    assert.ok(dom.querySelector(".user-accounts-text-link"), "login link kept");
    const ft = dom.querySelector("footer.rtt-ft");
    assert.ok(!ft.querySelector(".rtt-ft__buy") && !ft.querySelector(".rtt-ft__btn"), "footer button row gone, no gap: " + mp);
    for (const k of ["corgi", "shop", "returns", "privacy"]) assert.ok(ft.querySelector(`a[data-k="${k}"]`), "footer link kept: " + k);
    assert.ok(ft.querySelector(".rtt-ft__by") && ft.querySelector(".rtt-ft__logo") && ft.querySelector(".rtt-ft__hello a"), "rest of the footer brand block kept");
    for (const kept of ['id="story"', "Museum Verified", 'class="rtt-ad"', 'class="rtt-nx2"', 'a[href*="author-signed-copy"]{display', "Signiertes Exemplar"]) assert.ok(o.includes(kept), "kept: " + kept);
    assert.equal((o.match(/id="rtt-mu-nostore"/g) || []).length, 1, "one menu guard script");
    assert.ok(!dom.querySelector(".rtt-post__cta") && !o.includes("A train story for the ride home"), "book box with Buy on Amazon gone from the post body: " + mp);
    const g = dom.getElementById("ke-gate-tpl").content;
    assert.equal(g.querySelectorAll(".ke-gate__st").length, 0, "gate store tiles gone");
    assert.ok(!/barnesandnoble|kobo\.com|books\.apple|books\.google|amazon\.com\/Rally/.test(o), "no store links in the gate");
    for (const id of ["ke-gate", "ke-gate-form", "ke-gate-email", "ke-gate-city", "ke-gate-volcb", "ke-gate-submit", "ke-gate-ok", "ke-gate-continue", "ke-gate-story", "ke-gate-book", "ke-gate-gift", "ke-gate-stores", "ke-gate-amz", "ke-gate-apple", "kgb-pages"]) assert.ok(g.querySelector("#" + id) || (id === "ke-gate" && g.firstElementChild.id === id), "gate element the site script uses stays: " + id);
    const gcss = dom.getElementById("rtt-mu-nobook-gate");
    assert.ok(gcss && gcss.parentNode === dom.head && /#ke-gate #ke-gate-book,#ke-gate #ke-gate-gift,#ke-gate #ke-gate-amz/.test(gcss.textContent) && /display:none!important/.test(gcss.textContent), "book preview, book offer and Amazon cart button never show");
    assert.ok(!/#ke-gate-(form|ask|ok|story|vol)\b/.test(gcss.textContent), "the form, volunteer box, thank-you screen and story still show");
    assert.equal(TR.trMuseumNoStore(o), o, "runs once: " + mp);
    const lds = [...o.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    for (const b of lds) { JSON.parse(b); assert.ok(!/amazon\.[a-z.]+\//i.test(b), "no Amazon in structured data: " + mp); }
  }
  // structured data: Amazon leaves sameAs, the Amazon edition node and its references go, everything else stays
  { const ld = { "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": "#org", sameAs: ["https://www.amazon.com/dp/B0BLJG8VKL", "https://www.facebook.com/rallytakesthetrain"] },
      { "@type": "Book", "@id": "#book", sameAs: ["https://www.wikidata.org/wiki/Q1", "https://www.amazon.com/dp/B0BLJG8VKL", "https://www.barnesandnoble.com/w/x"], workExample: [{ "@id": "#edition-paperback-amazon" }, { "@id": "#edition-paperback-barnes-noble" }] },
      { "@type": "Book", "@id": "#edition-paperback-amazon", url: "https://www.amazon.com/dp/B0BLJG8VKL" },
      { "@type": "Book", "@id": "#edition-paperback-barnes-noble", url: "https://www.barnesandnoble.com/w/x" },
      { "@type": "Person", "@id": "#kelsey", sameAs: ["https://www.amazon.com/stores/author/B0BLKPR1XR"] } ] };
    const h = `<head><script type="application/ld+json">${JSON.stringify(ld)}</script><script type="application/ld+json">{"@type":"Museum","name":"A"}</script><script type="application/ld+json">{bad amazon.com/x</script></head>`;
    const o = TR.trNoAmazonLd(h), g = JSON.parse(o.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1])["@graph"];
    assert.deepEqual(g.map((n) => n["@id"]), ["#org", "#book", "#edition-paperback-barnes-noble", "#kelsey"], "Amazon edition node gone, the rest kept");
    assert.deepEqual(g[0].sameAs, ["https://www.facebook.com/rallytakesthetrain"]);
    assert.deepEqual(g[1].sameAs, ["https://www.wikidata.org/wiki/Q1", "https://www.barnesandnoble.com/w/x"]);
    assert.deepEqual(g[1].workExample, [{ "@id": "#edition-paperback-barnes-noble" }], "reference to the Amazon edition gone");
    assert.ok(!("sameAs" in g[3]), "an all-Amazon sameAs list is dropped, not left empty");
    assert.ok(o.includes('{"@type":"Museum","name":"A"}') && o.includes("{bad amazon.com/x"), "blocks without Amazon, or that do not parse, are left as they were");
    assert.equal(TR.trNoAmazonLd(o), o, "runs once");
  }
  // the "We're sorry about the ads" house card: off the upgraded (A&M) museum pages, kept elsewhere
  { const hs = '<script data-cfasync="false">(function(){var p=location.pathname,d=document.documentElement;if(p==="/")return;d.classList.add("rtt-ha-ftop");var S="";})();</script>';
    const up = TR.trMuseumNoStore(`<html><head>${hs}</head><body><div class="rtt-post amx-page"></div></body></html>`);
    assert.ok(!up.includes('d.classList.add("rtt-ha-ftop")') && up.includes("if(p===\"/\")return;return;var S"), "header script exits before the house card");
    assert.ok(up.includes('<style id="rtt-mu-nohouse">.rtt-house-ad{display:none!important}</style></head>'), "card hidden as a backstop");
    assert.equal(TR.trMuseumNoStore(up), up, "runs once");
    const old = TR.trMuseumNoStore(`<html><head>${hs}</head><body><div class="rtt-post"></div></body></html>`);
    assert.ok(old.includes('d.classList.add("rtt-ha-ftop")') && !old.includes("rtt-mu-nohouse"), "pages not yet upgraded keep it");
  }
  // kids coloring card: the Rally book watercolor goes, a railroad photo stays
  { const book = '<div class="kz-rally"><img src="https://res.cloudinary.com/x/v1/Rally_Takes_The_Train_Page_10.png" alt="Watercolor" width="300" height="300"><div><h2>Color the trains</h2></div></div>';
    const rail = '<div class="kz-rally"><img src="https://cdn.example.com/caboose.jpg" alt="A red caboose"><div><h2>Color the trains</h2></div></div>';
    const o = TR.trMuseumNoStore(`<html><head></head><body>${book}${rail}</body></html>`);
    assert.ok(!/Rally_Takes_The_Train/.test(o), "book watercolor gone");
    assert.ok(o.includes('<div class="kz-rally" style="grid-template-columns:minmax(0,1fr)"><div><h2>Color the trains</h2>'), "card keeps its words, full width");
    assert.ok(o.includes("caboose.jpg"), "railroad photo kept");
    assert.equal(TR.trMuseumNoStore(o), o, "runs once");
  }
  // upgraded museum pages: sections fold (Christmas open), teasers, quick nav, nothing dropped from the HTML
  { const sec = (id, h, p, extra = "") => `<section class="rtt-mp-sec amx${extra}" id="${id}"${id === "story" ? ' data-teaser="A boy sold his toy trains to save the line."' : ""}><h2 id="${id}-h">${h}</h2><p>${p}</p><p>More words here about the trains and the people who run them every weekend.</p></section>`;
    const h = `<html><head></head><body><div class="rtt-post amx-page"><nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">Christmas</a></li><li><a href="#story">A very long section label that will not fit</a></li><li><a href="#faq">Questions</a></li></ol></nav>`
      + sec("christmas", "Santa trains", "Santa rides every car on the Polar Bear Express this December.", " amx-trips amx-xmas")
      + sec("story", "The story", "Not long ago the old engine sat rusting in the yard.")
      + sec("before", "Know before you go", "306 East Emma Avenue is the depot. Park in the free lot beside the station.")
      + `<h2 id="faq">Questions</h2><div class="rtt-post__faq"><details id="faq-1"><summary>Q</summary><p>A</p></details></div></div></body></html>`;
    const o = TR.trMuseumFold(h);
    const folds = [...o.matchAll(/<details class="rtt-mf" data-mf="([^"]*)"( open)?>/g)];
    assert.deepEqual(folds.map((m) => [m[1], !!m[2]]), [["christmas", true], ["story", false], ["before", false]], "three folds, Christmas open");
    assert.ok(o.includes('<summary class="rtt-mf__s"><h2 id="story-h">The story</h2><span class="rtt-mf__t">A boy sold his toy trains to save the line.</span>'), "own teaser first, h2 kept as h2");
    assert.ok(/data-mf="before"[\s\S]*?<span class="rtt-mf__t">More words here about the trains/.test(o), "a paragraph that opens with a street address is not the teaser");
    for (const x of ["Santa rides every car", "Not long ago the old engine", "More words here", 'id="faq-1"', 'id="story"', 'id="story-h"']) assert.ok(o.includes(x), "kept in the HTML: " + x);
    assert.ok(o.includes('<nav class="rtt-qn"') && !o.includes("rtt-post__toc") && o.includes('data-qn="story">History</a>') && o.includes('data-qn="faq">Questions</a>'), "quick nav with short labels");
    assert.ok(o.includes('id="rtt-mf-css"') && o.includes('id="rtt-mf-js"'), "styles and script added once");
    assert.equal(TR.trMuseumFold(o), o, "runs once");
    assert.equal(TR.trMuseumFold(h.replace("amx-page", "")), h.replace("amx-page", ""), "only on upgraded pages");
  }
  // the passport, coloring book and share buttons move into the new contact card, ids kept
  { const g = '<div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Test Railroad at a glance</p><dl><dt>Hours</dt><dd>Weekends</dd><dt>Admission</dt><dd>$10</dd><dt>Best ages</dt><dd>All ages</dd></dl></div>';
    const c = '<div class="rtt-mp-contact" id="contact"><ul class="rtt-mp-contact__list"><li><span>Phone</span><a href="tel:+15550000000">(555) 000-0000</a></li></ul><div class="rtt-mp-acts"><a class="rtt-mp-act" href="https://rail.example/">Museum website</a></div></div>';
    const row = '<p class="rtt-mp-row"><button type="button" class="rtt-mu-pass" data-pass="ST:test">We have been here</button><a class="rtt-mp-cb" id="coloringbooks" href="/s/x.pdf">Free coloring book</a><span class="rtt-hx-share"><button type="button" class="rtt-hx-share__btn" data-share>Send it</button></span></p>';
    const o = TR.trMuseumPanel2(`<html><head></head><body><div class="rtt-post amx-page"><div class="rtt-mp-panel">${g}${c}</div>${row}</div></body></html>`, "/museums/test", null);
    assert.ok(!o.includes('class="rtt-mp-row"'), "row removed from its old spot");
    const k = o.indexOf('<div class="rtt-mp2__keep">'), ci = o.indexOf('id="contact"');
    assert.ok(k > ci && o.indexOf('id="coloringbooks"') > k && o.includes('data-pass="ST:test"') && o.includes("data-share"), "buttons inside the contact card, ids and hooks kept");
  }
  // the guard script removes a Signed Copy item that a menu swap adds after load
  { const o = await serve("/museums/arkansas-and-missouri-railroad-springdale");
    const w = new JSDOM(o, { runScripts: "dangerously" }).window;
    w.document.querySelector(".header-nav-list").insertAdjacentHTML("beforeend", '<div class="header-nav-item header-nav-item--external"><a href="/shop/p/author-signed-copy-rally-takes-the-train">Signed Copy</a></div>');
    await new Promise((r) => setTimeout(r, 20));
    assert.ok(!w.document.querySelector('#header a[href*="author-signed-copy"]'), "swapped-in Signed Copy removed");
    assert.equal(w.document.querySelectorAll(".header-nav-list > div").length, 3, "other items stay"); w.close(); }
  // other pages keep all three
  for (const op of ["/our-story", "/christmas-events-for-kids"]) {
    const o = await serve(op);
    assert.ok(o.includes('href="https://www.amazon.com/dp/B0BLJG8VKL"') && o.includes(">Get a Signed Copy<") && (o.match(/>Signed Copy</g) || []).length === 2 && o.includes('<p class="rtt-ft__buy">'), "kept on " + op);
    assert.ok(!o.includes("rtt-mu-nostore") && !o.includes("rtt-mu-nobook-gate"), "no guard script or gate style on " + op);
    assert.ok(o.includes('class="rtt-post__cta"') && (o.match(/class="ke-gate__st[ "]/g) || []).length === 6, "post book box and gate stores kept on " + op);
  }  // the redrawn panel on A&M pages: glance and contact replaced, wrapper and the rest kept, every contact row kept
  { const glance = '<div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Test Railroad at a glance</p><dl><dt>Hours</dt><dd>Weekends</dd><dt>Admission</dt><dd>$10</dd><dt>Seasonal events</dt><dd>Santa Train (one hour, Santa aboard); Pumpkin Train (fall); Easter Train (spring)</dd><dt>Plan for</dt><dd>2 hours</dd><dt>Best ages</dt><dd>All ages</dd></dl><p class="rtt-mp-checked">Checked December 8, 2026.</p></div>';
    const contact = '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list"><li><span>Address</span><a href="https://maps.example/x" target="_blank" rel="noopener">1 Main St, Town, ST 00000</a></li><li><span>Phone</span><a href="tel:+15550000000">(555) 000-0000</a></li><li><span>Also</span><a href="tel:+15551111111">(555) 111-1111</a></li><li><span>Website</span><a href="https://rail.example/" target="_blank" rel="noopener">rail.example</a></li></ul><div class="rtt-mp-acts"><a class="rtt-mp-act" href="https://rail.example/">Museum website</a></div>';
    for (const close of ["</div>", ""]) {
      const h = `<html><head></head><body><div class="rtt-post amx-page"><section><div class="rtt-mp-panel amx-glance">${glance}${contact}${close}<section id="people"><h2>People</h2></section></div></section></div></body></html>`;
      const o = TR.trMuseumPanel2(h, "/museums/test-railroad", null);
      assert.ok(o && o.includes('class="rtt-mp2"') && o.includes("Plan your visit to Test Railroad"), "panel redrawn: " + (close || "no closing div"));
      assert.ok(o.includes('class="rtt-mp-panel amx-glance"') && o.includes('id="people"') && o.includes('id="contact"'), "wrapper, following section and #contact kept");
      for (const x of ["tel:+15550000000", "tel:+15551111111", "rail.example", "Weekends", "Checked December 8, 2026."]) assert.ok(o.includes(x), "kept: " + x);
      assert.ok(o.includes('<ul class="rtt-mp2__ev" role="list"><li><b>Santa Train</b><span>one hour, Santa aboard</span></li>'), "seasonal events as a list");
      assert.ok(!o.includes("rtt-mp-glance") && !o.includes('class="rtt-mp-contact"'), "old blocks gone");
      assert.equal(TR.trMuseumPanel2(o, "/museums/test-railroad", null), null, "runs once");
    }
    assert.equal(TR.trMuseumPanel2(`<div class="rtt-mp-panel">${glance}${contact}</div></div>`, "/museums/test-railroad", null), null, "only on A&M pages");
  }

  { // Dec 8 2026: the two closing blocks are redrawn in the A&M design on upgraded pages only
    const xl = '<section class="rtt-xl" style="--xl-min:280px" aria-labelledby="rtt-xl-h"><p class="rtt-xl__eyebrow">Keep exploring</p><h2 class="rtt-xl__h" id="rtt-xl-h">More family train guides from Rally</h2><ul class="rtt-xl__grid"><li><a class="rtt-xl__card" href="/train-museums"><span class="rtt-xl__tag">Directory</span><span class="rtt-xl__t">Railway Museum Directory</span><span class="rtt-xl__d">650 museums.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li></ul></section>';
    const nx = '<nav class="rtt-nx2" id="rtt-ns" aria-labelledby="rtt-nx2-h" data-ke-skip><h2 class="rtt-nx2__h" id="rtt-nx2-h">Next stops from Town</h2></nav>';
    const h = `<html><head></head><body><div class="rtt-post amx-page"></div>${xl}${nx}</body></html>`;
    const o = TR.trMuseumTail(h);
    assert.ok(o.includes('class="rtt-xl rtt-amxt"') && o.includes('class="rtt-nx2 rtt-amxt"') && o.includes('id="rtt-amxt-css"'), "both blocks marked and styled");
    for (const x of ['class="rtt-xl__eyebrow"', 'class="rtt-xl__tag"', 'class="rtt-xl__go"']) assert.ok(!o.includes(x), "dropped: " + x);
    for (const x of ['href="/train-museums"', "Railway Museum Directory", "650 museums.", "Next stops from Town", 'id="rtt-ns"']) assert.ok(o.includes(x), "kept: " + x);
    assert.equal(TR.trMuseumTail(o), o, "runs once");
    const plain = h.replace("amx-page", "");
    assert.equal(TR.trMuseumTail(plain), plain, "only on upgraded pages");
  }

  console.log("ok   museum pages: no Buy on Amazon / Get a Signed Copy in the footer, no Signed Copy in the header menu, no book box, no gate book preview or stores; other pages keep them"); }
