import assert from "node:assert/strict";
import { globeIndex, liveFor, liveCardHtml, liveLinks, livePage, pagePlace, liveGifts, LIVE_GIFTS_ON, LIVE_GIFTS_OFF_HTML, findRowHtml, homeFind, HOME_FIND_ON, homeLine, LIVE_AD_HTML, LIVE_AD_GIFTS } from "../src/livelink.js";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };
const G = globeIndex({ cities: [
  { hub: "encinitas-ca", city: "Encinitas", lat: 33.04, lng: -117.29, n: 3 }, { hub: "del-mar-ca", city: "Del Mar", lat: 32.96, lng: -117.27, n: 5 },
  { hub: "coronado-ca", city: "Coronado", lat: 32.69, lng: -117.18, n: 6 }, { hub: null, city: "Bergheim", lat: 50.96, lng: 6.64, n: 8 }, { hub: "empty-ca", city: "Empty", lat: 33.1, lng: -117.3, n: 0 }] });
t("index keeps cities with a hub and videos", () => { assert.equal(G.list.length, 3); assert.ok(!G.by.has("empty-ca")); });
t("own city first, then the event slug's city, then the closest within 40 miles", () => {
  assert.deepEqual(liveFor(G, { slug: "encinitas-ca" }), { hub: "encinitas-ca", city: "Encinitas", n: 3, near: false, mi: 0 });
  assert.equal(liveFor(G, { evslug: "lightscape-encinitas-ca" }).hub, "encinitas-ca");
  assert.equal(liveFor(G, { slug: "solana-beach-ca", lat: 32.99, lng: -117.27 }).hub, "del-mar-ca");
  const far = liveFor(G, { slug: "chula-vista-ca", lat: 32.64, lng: -117.08 }); assert.equal(far.hub, "coronado-ca"); assert.ok(far.near && far.mi > 3);
  assert.equal(liveFor(G, { slug: "boise-id", lat: 43.6, lng: -116.2 }), null);
});
t("card words: in the city, or near it with the city and distance", () => {
  const a = liveCardHtml(liveFor(G, { slug: "encinitas-ca" }), "Encinitas", "city_top");
  assert.match(a, /Watch Christmas happen live in Encinitas/); assert.match(a, /href="\/christmas-live-around-the-world\?city=encinitas-ca"/); assert.match(a, /3 videos/);
  const b = liveCardHtml(liveFor(G, { slug: "chula-vista-ca", lat: 32.64, lng: -117.08 }), "Chula Vista", "city_top");
  assert.match(b, /Watch Christmas happen live near Chula Vista/); assert.match(b, /In Coronado, \d+ mi away/);
  assert.ok(!/[—–!]|magical/i.test(a + b));
});
t("every Christmas Live link opens on the city", () => {
  const o = liveLinks('<a href="/christmas-live-around-the-world">a</a><a href="https://www.rallytakesthetrain.com/christmas-live-around-the-world/">b</a><a href="/christmas-live-around-the-world?x=1">c</a>', { hub: "del-mar-ca" });
  assert.equal((o.match(/\?city=del-mar-ca/g) || []).length, 2); assert.ok(o.includes("?x=1"));
});
t("city page: the find row under the title (after the lede when there is no title), links rewritten; event page: the row in the hero; other languages and other pages untouched", () => {
  const city = `<html lang="en-US"><head></head><body><div class="rtt-post"><p class="rtt-post__lede">Lede</p></div><section class="rtt-ag" data-city="Encinitas"></section><a href="/christmas-live-around-the-world">x</a></body></html>`;
  const o = livePage(city, "/christmas-events/encinitas-ca", G);
  assert.ok(o.indexOf('class="rtt-find"') > o.indexOf("Lede")); assert.ok(o.includes('?city=encinitas-ca">x')); assert.ok(o.includes('id="rtt-find-css"')); assert.equal(livePage(o, "/christmas-events/encinitas-ca", G), o);
  const titled = city.replace('<div class="rtt-post">', '<h1 class="entry-title entry-title--large p-name">Christmas in Encinitas</h1><div class="rtt-post">');
  const ot = livePage(titled, "/christmas-events/encinitas-ca", G);
  assert.match(ot, /<\/h1><div class="rtt-find" role="search" aria-label="Search Christmas in Encinitas">/, "right under the title");
  assert.match(ot, /<a class="rtt-find__q" href="\/christmas-events-for-kids\?q=Encinitas" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="Encinitas" data-rtt-ss-how="city_top"/, "a real link first, the search sheet with script");
  assert.match(ot, /<a class="rtt-find__live" href="\/christmas-live-around-the-world\?city=encinitas-ca" data-rtt-live-cta="city_top" data-rtt-live-hub="encinitas-ca" data-rtt-live-city="Encinitas" data-rtt-live-n="\d+"[^>]*aria-label="Watch Christmas live in Encinitas, \d+ videos, on Christmas Live">/);
  assert.ok(!ot.includes('class="rtt-golive"'), "the row replaces the card");
  assert.ok(!ot.includes('id="rtt-golive-css"'), "and the card's styles stay off the page");
  assert.match(findRowHtml({ hub: "new-york-ny", city: "New York", n: 20 }, "New York City", "city_top"), /<b>New York<\/b>/, "the shorter name when the longer only adds to it");
  const ev = `<html lang="en-US"><head></head><body><article class="rvx" id="rvx" data-city="San Diego"><div class="rvx-hero"><p class="rvx-micro">m</p></div></article></body></html>`;
  const e = livePage(ev, "/christmas-events/lightscape-encinitas-ca", G); assert.match(e, /<p class="rvx-micro">m<\/p><div class="rtt-find"[^]*?data-rtt-live-cta="event_top"/); assert.match(e, /Watch Christmas live in Encinitas/);
  const e2 = livePage(ev, "/christmas-events/holiday-parade-on-highway-101-ca", G, { name: "San Marcos", lat: 33.14, lng: -117.17 }); assert.match(e2, /Search <\/span><b>San Marcos<\/b>/); assert.match(e2, /data-rtt-live-city="Encinitas" data-rtt-live-n="\d+" data-rtt-live-mi="\d+"/, "the nearest city with videos, and how far");
  assert.equal(livePage(city.replace('lang="en-US"', 'lang="de-DE"'), "/christmas-events/encinitas-ca", G), city.replace('lang="en-US"', 'lang="de-DE"'));
  const state = `<html lang="en-US"><head></head><body><p class="rtt-post__lede">x</p></body></html>`; assert.equal(livePage(state, "/christmas-events/california", G), state);
});
t("page place: event pages never take the metro name", () => { const q = pagePlace('<article id="rvx" data-city="San Diego"></article>', "/christmas-events/lightscape-encinitas-ca"); assert.equal(q.name, undefined); assert.equal(q.evslug, "lightscape-encinitas-ca"); });
t("rows: each event's Watch live opens on its own town; the rest on the page's city; today-and-this-weekend pages too", () => {
  const G2 = globeIndex({ cities: [{ hub: "houston-tx", city: "Houston", lat: 29.76, lng: -95.37, n: 2 }, { hub: "pasadena-tx", city: "Pasadena", lat: 29.69, lng: -95.2, n: 4 }] });
  const wk = `<html lang="en-US"><head></head><body><a href="/christmas-live-around-the-world">nav</a><div class="rtt-ag rtt-wk" data-wk-page data-city="Houston"><p class="rtt-ag__sum">Sum</p>`
    + `<a class="rtt-ag__row" href="/christmas-events/santa-breakfast-pasadena-tx">Breakfast</a><a class="rtt-ag__w" href="/christmas-live-around-the-world" data-md-live data-mode="live">Watch live</a>`
    + `<a class="rtt-ag__row" href="/christmas-events/zoo-lights-houston-tx">Zoo</a><a class="rtt-ag__w" href="/christmas-live-around-the-world" data-md-live data-mode="live">Watch live</a>`
    + `<a class="rtt-ag__row" href="/christmas-events/parade-katy-tx">Katy</a><a class="rtt-mdl rtt-mdl--preview" href="/christmas-live-around-the-world" data-md-live>Preview</a></div></body></html>`;
  const o = livePage(wk, "/christmas-events/houston-tx/this-weekend", G2);
  assert.match(o, /\?city=houston-tx">nav/); assert.match(o, /\?city=pasadena-tx" data-md-live data-mode="live">Watch live/);
  assert.equal((o.match(/\?city=houston-tx" data-md-live data-mode="live">Watch live/g) || []).length, 1);
  assert.match(o, /\?city=houston-tx" data-md-live>Preview/);   // Katy has no videos: the page's city
  assert.match(o, /<p class="rtt-ag__sum">Sum<\/p><div class="rtt-find"[^]*?data-rtt-live-cta="today_top"/);
});
t("home page: the find band at the start of the first section's content, once, with its styles", () => {
  const home = `<html lang="en-US"><head></head><body><main><article id="page-regions"><section class="region"><section data-test="page-section" class="page-section"><div class="section-background"></div><div class="content-wrapper"><div
      class="content"
    ><div data-fluid-engine="true">Book</div></div></div></section></section></article></main></body></html>`;
  const o = homeFind(home, { events: 30207, cities: 3526, countries: 111 }, true);
  assert.equal(HOME_FIND_ON, false, "off since Dec 28 2026, Christmas is over");
  assert.equal(homeFind(home, null), home, "off: the page is untouched");
  assert.match(o, /30,000\+ Christmas events in 3,500\+ cities and 111 countries<span class="rtt-fb__x">, plus Christmas trains and experiences to book<\/span>\./);
  assert.equal(homeLine(null), "Christmas events, Christmas trains and experiences to book, around the world.", "no numbers when the counts are missing");
  assert.ok(o.indexOf('class="rtt-fb"') > o.indexOf('class="content"') && o.indexOf('class="rtt-fb"') < o.indexOf("Book"), "above the book, inside the section");
  assert.match(o, /<section class="rtt-fb" aria-labelledby="rtt-fb-h">/); assert.match(o, /<h2 class="rtt-fb__h" id="rtt-fb-h">Find Christmas <em>near you<\/em><\/h2>/);
  assert.match(o, /<div class="rtt-find" role="search"[^>]*><a class="rtt-find__q" href="\/christmas-events-for-kids" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="home_top"/);
  assert.match(o, /class="rtt-find__live" href="\/christmas-live-around-the-world\?utm_source=site/);
  assert.equal((o.match(/<li><a href=/g) || []).length, 5, "five popular links");
  assert.ok(o.includes('id="rtt-find-css"') && o.includes('id="rtt-fb-css"'));
  assert.equal(homeFind(o, null, true), o, "once");
  assert.equal(homeFind("<html><body>x</body></html>", null, true), "<html><body>x</body></html>", "only where the page has its sections");
});
t("Christmas Live: the gift guide card takes the top ad slot, once, in the page's HTML", () => {
  const pg = `<html lang="en-US"><head></head><body><header id="rlg-top"><h1>Watch Christmas Live</h1></header>\n\n<div class="rally-globe" data-mode="full"></div></body></html>`;
  const o = liveGifts(pg, true);
  assert.match(o, /<\/header>\n<style id="rtt-live-gifts-css">[\s\S]*<aside id="rtt-live-gifts"[\s\S]*<\/script>\n\n<div class="rally-globe"/, "between the header and the globe");
  assert.match(o, /aside\.rtt-ad\.rtt-ad--top,#rtt-live-gifts-js\+:not\(\.rally-globe\),[^{]*\{display:none!important\}/, "the top ad slot is hidden on this page, by class and by position");
  assert.equal((o.match(/data-lg="\d+"/g) || []).length, 10, "an age button for 1 to 10");
  assert.ok(o.includes('href="/best-christmas-gifts-for-kids?q=gifts&amp;age=7" data-lg="7"') && o.includes('href="/best-christmas-gifts-for-kids" data-lg="all"'));
  assert.match(o, /html\.rtt-adfree #rtt-live-gifts\{display:none\}/, "pass holders do not see it");
  assert.equal(liveGifts(o, true), o, "once");
  assert.equal(liveGifts("<html><body><p>x</p></body></html>", true), "<html><body><p>x</p></body></html>", "no header: untouched");
});
// Dec 11 2026 (Matt): the guides' Audible card. Dec 12 2026 (Matt: "take the two ads at top and put them between the two
// main sections"): liveGifts no longer adds it at the top; liveBelow puts it after Matt's story (test/livebelow.test.mjs).
// Here the block is checked on its own, after the gift card and the globe.
{
  const { JSDOM } = await import("jsdom");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pg = `<html lang="en-US"><head></head><body><header id="rlg-top"><h1>Watch Christmas Live</h1></header>\n\n<div class="rally-globe" data-mode="full"></div></body></html>`;
  assert.ok(!liveGifts(pg, true).includes('id="rtt-live-ad"'), "no longer at the top of the page");
  // the Amazon cards are tested on their own here; the Google spot after the gift card has its test in livebelow.test.mjs
  const o = liveGifts(pg, true).replace(LIVE_AD_GIFTS, "").replace("</body>", LIVE_AD_HTML + "</body>");
  t("Christmas Live: the Audible and Prime cards, one block, named by their visible words", () => {
    assert.match(o, /<style id="rtt-live-ad-css">[\s\S]*?<\/style>\n<aside class="rtt-ad rtt-ad--lf" id="rtt-live-ad" aria-label="Amazon deals: Audible and a free Prime trial"><a class="rtt-au" data-book-ad="audible" href="https:\/\/www\.amazon\.com\/hz\/audible\/mlp\?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener">/);
    assert.equal(o.split('id="rtt-live-ad"').length, 2, "once");
    assert.ok(!/adsbygoogle|8923300643/.test(LIVE_AD_HTML), "the Amazon cards hold no Google ad (Dec 12 2026: the Google unit is back as its own spot after the gift card)");
    assert.equal((o.match(/href="https:\/\/www\.amazon\.com\/hz\/audible\/mlp\?tag=rallytakesthe-20"/g) || []).length, 1, "the link carries tag=rallytakesthe-20 and nothing else");
    assert.ok(!/3 months/.test(o), "the old offer is gone");
    assert.match(o, /aside\.rtt-ad--lf\{display:block;box-sizing:border-box;max-width:900px;[^}]*margin:0 auto 22px;[^}]*\}@media\(max-width:759px\)\{aside\.rtt-ad--lf\{margin:0 12px 18px\}\}/, "as wide as the gift card: 900px, 12px in under 760px");
    assert.match(o, /#rtt-live-gifts\{box-sizing:border-box;max-width:900px;/, "the gift card it matches");
    assert.match(o, /<a class="rtt-pr" data-book-ad="prime_trial" href="https:\/\/www\.amazon\.com\/prime\?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener"[^>]*>[\s\S]*?Try Amazon Prime <em>free<\/em>[\s\S]*?Start your free trial[\s\S]*?<\/a><p class="rtt-bk__d">As an Amazon Associate/, "Prime free trial card under the Audible card, before the one disclosure");
    assert.equal((o.match(/href="https:\/\/www\.amazon\.com\/prime\?tag=rallytakesthe-20"/g) || []).length, 1, "the Prime link carries tag=rallytakesthe-20 and nothing else");
    assert.match(o, /Driving out to see the lights\? Make it <em>story time<\/em>[\s\S]*<b>4 months of Audible Standard for \$0\.99 a month<\/b> \+ \$20 Audible bonus[\s\S]*Biggest deal of the season is now even better: save over 80% plus a \$20 Audible bonus\.[\s\S]*Claim the \$0\.99 deal/, "the guides' words");
    assert.match(o, /<p class="rtt-bk__d">As an Amazon Associate we earn from qualifying purchases\.<\/p><\/aside>\n<script data-cfasync="false" id="rtt-live-ad-js">/, "the disclosure, then the script");
    assert.match(o, /html\.rtt-adfree aside\.rtt-ad--lf,html\.rtt-kids-mode aside\.rtt-ad--lf/, "hidden for pass holders and the kids view");
    assert.ok(!/class="rtt-ad rtt-ad--(top|live|city)/.test(o), "not a class the site's ad code fills");
    assert.ok(!/font:\d+ 11(\.\d+)?px/.test(o.slice(o.indexOf('id="rtt-live-ad-css"'), o.indexOf('id="rtt-live-ad-js"'))), "no label under 12px");
  });
  let cb = null;
  const dom = new JSDOM(o, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-live-around-the-world",
    beforeParse(w) { w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p && p.format, p && p.ctx]); w.__cbs = []; w.IntersectionObserver = function (f, op) { w.__cbs.push(f); cb = (x) => w.__cbs.forEach((g) => g(x)); w.__io = op; this.observe = () => {}; this.disconnect = () => {}; }; } });
  await sleep(100); const w = dom.window, d = w.document; cb = (x) => w.__cbs.forEach((g) => g(x));
  t("Christmas Live: the Audible card counts the days, and sends the guides' view and click events", () => {
    assert.equal(d.getElementById("rtt-live-ad").nextElementSibling.id, "rtt-live-ad-js");
    assert.equal(d.getElementById("rtt-live-gifts-js").nextElementSibling.className, "rally-globe", "nothing new between the gift card's script and the globe");
    const k = Math.ceil((new Date(new Date().getFullYear(), 11, 25) - new Date()) / 864e5), cd = d.getElementById("rtt-live-ad-d").textContent;
    if (k > 0 && k <= 45) assert.match(cd, /^ · \d+ days? to Christmas$/); else assert.equal(cd, "");
    assert.ok(!(w.__ev || []).length, "no view before it is on screen");
    cb([{ isIntersecting: true }]); cb([{ isIntersecting: true }]);
    assert.deepEqual(w.__ev, [["amazon_ad_view", "audible", "live"], ["amazon_ad_view", "prime_trial", "live"]], "one view per card");
    d.querySelector("#rtt-live-ad a.rtt-au").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    d.querySelector("#rtt-live-ad a.rtt-pr").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    assert.deepEqual(w.__ev.slice(2), [["amazon_ad_click", "audible", "live"], ["amazon_ad_click", "prime_trial", "live"]]);
    assert.equal(w.__io.threshold, 0.5);
  });
}
{
  // Dec 18 2026: the gift card above the globe is off for now; the banner rule, the ad slot and the marker stay
  assert.equal(LIVE_GIFTS_ON, false);
  const pg = '<html><body><header id="rlg-top"><h1>x</h1></header><div class="rally-globe"></div></body></html>';
  const o = liveGifts(pg);
  assert.ok(!o.includes('id="rtt-live-gifts"') && !o.includes('How old are they?'), 'no gift card');
  assert.ok(o.includes(LIVE_GIFTS_OFF_HTML) && o.indexOf('id="rtt-live-ad1"') < o.indexOf('id="rtt-live-gifts-js"') && o.indexOf('id="rtt-live-gifts-js"') < o.indexOf('class="rally-globe"'));
  assert.ok(o.includes('aside.rtt-ad.rtt-ad--top,#rtt-live-gifts-js+:not(.rally-globe)'), 'the old banner above the globe stays hidden');
  assert.equal(liveGifts(o), o, 'once'); assert.equal(liveGifts(liveGifts(pg, true)), liveGifts(pg, true), 'and never both');
  console.log('ok   Christmas Live: the gift card above the globe is off');
}
console.log(n, "live link tests passed");
