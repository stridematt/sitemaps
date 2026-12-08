// The Viator banner on individual event pages (src/viator-banner.js). Run: node test/viatorbanner.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { viatorBannerAdd, vbIsEventPage, vbPageFacts, vbNearest, vbByName, vbDestUrl, VB_JS, VB_CSS, VB_PARTNER, VB_CAMPAIGN } from "../src/viator-banner.js";

const DESTS = JSON.parse(readFileSync(new URL("../../tools/offers/viator-destinations.json", import.meta.url), "utf8")).destinations;
const plain = (x) => JSON.parse(JSON.stringify(x));   // objects made inside jsdom belong to another realm
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok", name); };

const eventPage = (o = {}) => `<!doctype html><html lang="${o.htmlLang || "en-US"}"${o.htmlClass ? ` class="${o.htmlClass}"` : ""}><head><title>x</title></head><body>
<div class="rvx-gated" data-ke-lang="${o.lang || "en"}" data-ke-country="${o.cc === undefined ? "US" : o.cc}" data-ke-state="${o.state === undefined ? "UT" : o.state}">
<article class="rvx" id="rvx" data-city="${o.city === undefined ? "Draper" : o.city}"${o.noEv ? "" : ` data-ev='{"slug":"x"}'`}>
<div class="rvx-hero"><a class="rvx-cta" href="https://host.example/">See dates and details</a></div>
<section class="rvx-list"><h2 id="rvx-name">Event</h2><button class="rvx-share">Share</button></section>
<section class="rvx-sec rvx-quick"><h2 id="h-quick">Quick answers</h2></section>
</article></div></body></html>`;
const cityPage = `<html lang="en-US"><body><div class="rtt-city"><section class="rtt-pe-ride"></section><section class="rtt-pe-ride"></section></div></body></html>`;

await t("an event page is article#rvx with exactly one event card", () => {
  assert.equal(vbIsEventPage(eventPage()), true);
  assert.equal(vbIsEventPage(cityPage), false);
  assert.equal(vbIsEventPage(eventPage().replace('<section class="rvx-sec', '<section class="rvx-list"></section><section class="rvx-sec')), false);
  assert.equal(vbIsEventPage(eventPage().replace('id="rvx"', 'id="other"')), false);
  assert.equal(vbIsEventPage(""), false);
});

await t("the page's own city, state and country", () => {
  assert.deepEqual(vbPageFacts(eventPage({ city: "Coeur d&#39;Alene", state: "id", cc: "us" })), { city: "Coeur d'Alene", state: "ID", cc: "US" });
  assert.deepEqual(vbPageFacts(cityPage), { city: "", state: "", cc: "" });
});

await t("the nearest destination within 40 km, same country, name first, then a CITY", () => {
  const slc = vbNearest(DESTS, 40.5247, -111.8638, "Draper", "US");   // Draper, UT
  assert.equal(slc && slc.name, "Salt Lake City");
  assert.equal(vbNearest(DESTS, 40.7128, -74.006, "New York City", "US").id, "687");
  assert.equal(vbNearest(DESTS, 48.8566, 2.3522, "Paris", "FR").id, "479");
  // nothing within 40 km (mid Atlantic), no coordinates, 0,0 and out-of-range values
  assert.equal(vbNearest(DESTS, 40, -40, "x", ""), null);
  assert.equal(vbNearest(DESTS, null, undefined, "x", "US"), null);
  assert.equal(vbNearest(DESTS, 0, 0, "x", ""), null);
  assert.equal(vbNearest(DESTS, 400, 10, "x", ""), null);
  assert.equal(vbNearest(null, 40.7, -74, "x", "US"), null);
  // never across a border when the page names its country
  const list = [{ id: "1", name: "Detroit", type: "CITY", lat: 42.33, lng: -83.05, cc: "US" }, { id: "2", name: "Windsor", type: "TOWN", lat: 42.31, lng: -83.03, cc: "CA" }];
  assert.equal(vbNearest(list, 42.3, -83.02, "Windsor", "CA").id, "2");
  assert.equal(vbNearest([list[0]], 42.3, -83.02, "Windsor", "CA"), null);
  assert.equal(vbNearest(list, 42.3, -83.02, "Tecumseh", "").id, "1");   // no country on the page: a CITY before a TOWN
  // an exact name wins over a closer place
  const two = [{ id: "5", name: "Big City", type: "CITY", lat: 10, lng: 10, cc: "US" }, { id: "6", name: "Small Town", type: "TOWN", lat: 10.2, lng: 10.2, cc: "US" }];
  assert.equal(vbNearest(two, 10.01, 10.01, "small town", "US").id, "6");
  // a row without a numeric id is never picked
  assert.equal(vbNearest([{ id: "x1", name: "A", type: "CITY", lat: 1, lng: 1 }], 1, 1, "A", ""), null);
});

await t("without coordinates: the one destination with the same name, state and country", () => {
  assert.equal(vbByName(DESTS, "New York City", "NY", "US").id, "687");
  assert.equal(vbByName(DESTS, "London", "", "GB").id, "737");
  assert.equal(vbByName(DESTS, "London", "ON", "CA").id, "50648");
  assert.equal(vbByName(DESTS, "London", "", ""), null);            // no country on the page: no pick
  assert.equal(vbByName(DESTS, "Nowhere Special", "UT", "US"), null);
  assert.equal(vbByName(DESTS, "Salt Lake City", "NY", "US"), null);   // the same name in another state is another place
});

await t("a destination's address", () => {
  assert.equal(vbDestUrl({ id: "5200", name: "Salt Lake City" }), "https://www.viator.com/Salt-Lake-City/d5200-ttd");
  assert.equal(vbDestUrl({ id: "9", name: "Québec City & Area" }), "https://www.viator.com/Quebec-City-Area/d9-ttd");
  assert.equal(vbDestUrl({ id: "9", name: "東京" }), "https://www.viator.com/things-to-do/d9-ttd");
  assert.equal(vbDestUrl({ id: "9; drop", name: "x" }), "");
  assert.equal(vbDestUrl(null), "");
});

await t("added once before </body>, only on an individual event page", () => {
  const src = eventPage();
  const o = viatorBannerAdd(src, DESTS, { name: "Draper", lat: 40.5247, lng: -111.8638 });
  assert.ok(o.includes('<script id="rtt-vb-js" data-vd="5200" data-vu="https://www.viator.com/Salt-Lake-City/d5200-ttd">'));
  assert.ok(o.includes('id="rtt-vb-css"'));
  assert.ok(o.indexOf('id="rtt-vb-js"') > o.indexOf("</article>") && o.indexOf('id="rtt-vb-js"') < o.lastIndexOf("</body>"));
  assert.equal(viatorBannerAdd(o, DESTS, null), o);
  assert.equal(o.replace(VB_CSS, "").replace(/<script id="rtt-vb-js"[^>]*>[\s\S]*?<\/script>/, ""), src);   // nothing else on the page changes
  assert.equal(viatorBannerAdd(cityPage, DESTS, { lat: 40.5, lng: -111.8 }), cityPage);
  assert.equal(viatorBannerAdd("", DESTS, null), "");
  // no place from the database: the page's own city name decides, or no destination at all
  assert.ok(viatorBannerAdd(eventPage({ city: "New York City", state: "NY" }), DESTS, null).includes('data-vd="687"'));
  assert.ok(viatorBannerAdd(eventPage({ city: "Draper" }), DESTS, null).includes('<script id="rtt-vb-js">'));
  assert.ok(viatorBannerAdd(eventPage(), null, { lat: 40.5, lng: -111.8 }).includes('<script id="rtt-vb-js">'));
});

await t("the script is valid, has no template characters and keeps the site's voice", () => {
  new Function(VB_JS);
  assert.ok(!/<\/script/i.test(VB_JS) && !VB_JS.includes("`") && !VB_JS.includes("${"));
  assert.ok(VB_JS.includes('PID="' + VB_PARTNER + '"') && VB_JS.includes('CAMPAIGN="' + VB_CAMPAIGN + '"'));
  const T = VB_JS.slice(VB_JS.indexOf("var T={"), VB_JS.indexOf("var ART="));
  assert.ok(!/[–—!]| - /.test(T), "no dashes or exclamation marks in the banner's words");
  assert.ok(!/magical/i.test(T));
});

/* What Viator's banners.js does (read Dec 8 2026): every div[data-id=viator-banner] gets a sponsored link built from its data-* values. */
function viatorScript(w) {
  w.document.querySelectorAll("div[data-id=viator-banner]").forEach((e) => {
    const s = e.dataset, u = new URL(s.url), v = `${s.bannerSelection}_${s.bannerWidth}x${s.bannerHeight}_version1`;
    u.searchParams.set("mcid", "42383"); u.searchParams.set("medium", "banner"); u.searchParams.set("medium_version", v); u.searchParams.set("pid", s.partnerId); if (s.campaign) u.searchParams.set("campaign", s.campaign);
    e.innerHTML = `<a href="${u.toString().replace(/&/g, "&amp;")}" rel="sponsored" target="_blank"><img src="https://partners.vtrcdn.com/static/images/banners/${s.bannerLanguage}/${s.bannerSelection}/${s.bannerWidth}x${s.bannerHeight}_version1.jpg" alt="x" style="max-width: 100%"/></a>`;
  });
}
/* an event page in a browser: the Worker's output run in jsdom, with a stand-in for IntersectionObserver and gtag */
function open(o = {}, place) {
  const html = viatorBannerAdd(eventPage(o), o.dests === undefined ? DESTS : o.dests, place === undefined ? null : place);
  const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events/" + (o.slug || "winter-lights-draper-ut"),
    beforeParse(w) {
      w.__io = []; w.__ga = [];
      w.IntersectionObserver = class { constructor(cb, opt) { this.cb = cb; this.opt = opt || {}; this.els = []; w.__io.push(this); } observe(e) { this.els.push(e); } disconnect() { this.els = []; } unobserve() {} };
      w.gtag = (...a) => { w.__ga.push(a); };
      w.matchMedia = (q) => ({ matches: !!o.mobile && /max-width:767px/.test(q) });
      if (o.before) o.before(w);
    } });
  const w = dom.window, d = w.document;
  const io = (pick) => w.__io.find(pick);
  return { w, d,
    box: () => d.querySelector("aside.rtt-vb"),
    tag: () => d.querySelector("script[src*='vtrcdn']"),
    near: () => { const x = io((i) => i.opt.rootMargin); x.cb(x.els.map((e) => ({ isIntersecting: true, target: e }))); },
    viator: () => { viatorScript(w); d.querySelector("script[src*='vtrcdn']").onload(); },
    seen: () => { const x = io((i) => i.opt.threshold === 0.5); x.cb(x.els.map((e) => ({ isIntersecting: true, target: e }))); },
    link: () => d.querySelector("aside.rtt-vb a[href]") };
}

await t("under the event card, above Quick answers; nothing loads until it is near the screen", () => {
  const p = open({}, { name: "Draper", lat: 40.5247, lng: -111.8638 });
  const a = p.box(); assert.ok(a);
  assert.equal(a.previousElementSibling.className, "rvx-list"); assert.equal(a.nextElementSibling.className, "rvx-sec rvx-quick");
  assert.equal(p.d.querySelectorAll("aside.rtt-vb").length, 1);
  assert.equal(p.tag(), null);
  const b = a.querySelector("div[data-id=viator-banner]");
  assert.equal(b.getAttribute("data-partner-id"), "P00336553"); assert.equal(b.getAttribute("data-banner-width"), "728"); assert.equal(b.getAttribute("data-banner-height"), "90");
  assert.equal(b.getAttribute("data-banner-selection"), "banner2"); assert.equal(b.getAttribute("data-banner-language"), "en"); assert.equal(b.getAttribute("data-campaign"), "rally-event-banner");
  assert.equal(b.getAttribute("data-url"), "https://www.viator.com/Salt-Lake-City/d5200-ttd");
  assert.equal(a.querySelector(".rtt-vb__k").textContent, "Make it a day out · tours and activities nearby");
  assert.match(a.querySelector(".rtt-vb__d").textContent, /^Ad · Rally may earn a commission/);
  p.near();
  assert.equal(p.tag().getAttribute("src"), "https://partners.vtrcdn.com/static/scripts/banners/banners.js");
  assert.equal(p.d.querySelectorAll("script[src*='vtrcdn']").length, 1);
});

await t("the link is Viator's own, to the event's destination, and a click reaches Google Analytics", () => {
  const p = open({}, { name: "Draper", lat: 40.5247, lng: -111.8638 }); p.near(); p.viator();
  const l = p.link(), u = new URL(l.href);
  assert.equal(u.origin + u.pathname, "https://www.viator.com/Salt-Lake-City/d5200-ttd");
  assert.equal(u.searchParams.get("pid"), "P00336553"); assert.equal(u.searchParams.get("mcid"), "42383"); assert.equal(u.searchParams.get("medium"), "banner");
  assert.equal(u.searchParams.get("medium_version"), "banner2_728x90_version1"); assert.equal(u.searchParams.get("campaign"), "rally-event-banner");
  assert.equal(l.rel, "sponsored noopener"); assert.equal(l.target, "_blank");
  const im = l.querySelector("img"); assert.equal(im.getAttribute("width"), "728"); assert.equal(im.getAttribute("height"), "90"); assert.match(im.alt, /^Viator: tours and activities nearby \(opens in a new tab\)$/);
  assert.equal(p.w.__ga.length, 0);
  p.seen(); assert.equal(p.w.__ga.length, 1);
  assert.deepEqual(plain(p.w.__ga[0]), ["event", "viator_banner_view", { placement: "event_page", banner_size: "728x90", city: "Draper", link_kind: "destination", viator_destination: "5200", event_slug: "winter-lights-draper-ut", page_lang: "en", page_path: "/christmas-events/winter-lights-draper-ut" }]);
  l.addEventListener("click", (e) => e.preventDefault());
  l.dispatchEvent(new p.w.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(p.w.__ga.length, 2);
  assert.equal(p.w.__ga[1][1], "viator_banner_click");
  assert.deepEqual(plain(p.w.__ga[1][2]), { transport_type: "beacon", placement: "event_page", banner_size: "728x90", city: "Draper", link_kind: "destination", viator_destination: "5200", event_slug: "winter-lights-draper-ut", page_lang: "en", page_path: "/christmas-events/winter-lights-draper-ut" });
  // a middle click (new tab) counts, a right click does not
  l.dispatchEvent(new p.w.MouseEvent("auxclick", { bubbles: true, button: 1 })); assert.equal(p.w.__ga.length, 3);
  l.dispatchEvent(new p.w.MouseEvent("auxclick", { bubbles: true, button: 2 })); assert.equal(p.w.__ga.length, 3);
});

await t("without gtag the events go to the dataLayer", () => {
  const p = open({ before: (w) => { w.gtag = undefined; } }, null); p.near(); p.viator();
  const l = p.link(); l.addEventListener("click", (e) => e.preventDefault()); l.dispatchEvent(new p.w.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(p.w.dataLayer.length, 1); assert.equal(p.w.dataLayer[0].event, "viator_banner_click"); assert.equal(p.w.dataLayer[0].link_kind, "search");
});

await t("phones get the 300x250", () => {
  const p = open({ mobile: true }, null); const b = p.box().querySelector("div[data-id=viator-banner]");
  assert.equal(b.getAttribute("data-banner-width"), "300"); assert.equal(b.getAttribute("data-banner-height"), "250");
  p.near(); p.viator(); assert.equal(new URL(p.link().href).searchParams.get("medium_version"), "banner2_300x250_version1");
});

await t("no destination: a Viator search for the city, or Viator's home page", () => {
  const s = (o) => open(Object.assign({ dests: [] }, o), null).box().querySelector("div[data-id=viator-banner]").getAttribute("data-url");
  assert.equal(s({ city: "Draper", state: "UT", cc: "US" }), "https://www.viator.com/searchResults/all?text=Draper%2C%20UT");
  assert.equal(s({ city: "Strasbourg", state: "", cc: "FR" }), "https://www.viator.com/searchResults/all?text=Strasbourg%2C%20France");
  assert.equal(s({ city: "Draper", state: "", cc: "" }), "https://www.viator.com/searchResults/all?text=Draper");
  assert.equal(s({ city: "Springfield 2", state: "IL", cc: "US" }), "https://www.viator.com/");   // a template slip in the city name
  assert.equal(s({ city: "", state: "IL", cc: "US" }), "https://www.viator.com/");
});

await t("the words follow the page's language; the art does where Viator has it", () => {
  const fr = open({ lang: "fr", cc: "FR", state: "", city: "Paris" }, { name: "Paris", lat: 48.8566, lng: 2.3522 }), fb = fr.box();
  assert.equal(fb.querySelector(".rtt-vb__k").textContent, "Prolongez la sortie · visites et activités à proximité");
  assert.match(fb.querySelector(".rtt-vb__d").textContent, /^Publicité · /);
  assert.equal(fb.querySelector("div[data-id=viator-banner]").getAttribute("data-banner-language"), "fr");
  assert.equal(fb.querySelector("div[data-id=viator-banner]").getAttribute("data-url"), "https://www.viator.com/Paris/d479-ttd");
  const nl = open({ lang: "nl", cc: "NL", state: "", city: "Zzz" }, null).box();
  assert.match(nl.querySelector(".rtt-vb__d").textContent, /^Advertentie · /); assert.equal(nl.querySelector("div[data-id=viator-banner]").getAttribute("data-banner-language"), "en");
  const ja = open({ lang: "ja", cc: "JP", state: "", city: "Zzz" }, null).box();
  assert.match(ja.querySelector(".rtt-vb__d").textContent, /^Ad · /);
  for (const lang of ["de", "es", "it", "pt"]) assert.equal(open({ lang, cc: "", state: "", city: "Zzz" }, null).box().querySelector("div[data-id=viator-banner]").getAttribute("data-banner-language"), lang);
});

await t("pass holders and the kids view never get it, and Viator's script is never asked for", () => {
  const stay = (o) => { const p = open(o, { lat: 40.5247, lng: -111.8638 }); assert.equal(p.box(), null); assert.equal(p.tag(), null); assert.equal(p.w.__io.length, 0); };
  stay({ htmlClass: "rtt-adfree" });
  stay({ htmlClass: "x rtt-kids-mode" });
  stay({ before: (w) => { w.rttNoAds = true; } });
  stay({ before: (w) => { w.localStorage.setItem("rtt-adfree", "1"); } });
  stay({ before: (w) => { w.rttAdGate = () => {}; } });   // the site's ad gate never opens (a member, or the kids view)
  // the gate opens later: the banner goes in then
  let run = null; const p = open({ before: (w) => { w.rttAdGate = (f) => { run = f; }; } }, null);
  assert.equal(p.box(), null); run(); assert.ok(p.box()); run(); assert.equal(p.d.querySelectorAll("aside.rtt-vb").length, 1);
  assert.ok(VB_CSS.includes("html.rtt-adfree .rtt-vb,html.rtt-kids-mode .rtt-vb{display:none!important}"));
});

await t("an ad blocker leaves no empty box", () => {
  const p = open({}, null); p.near(); assert.ok(p.box()); p.tag().onerror(); assert.equal(p.box(), null);
  const q = open({}, null); q.near(); q.tag().onload(); assert.equal(q.box(), null);   // the script ran but drew nothing
});

await t("a page that is not one event gets nothing", () => {
  const p = open({ noEv: true }, null); assert.equal(p.box(), null); assert.equal(p.w.__io.length, 0);
  const dom = new JSDOM(`<html><body><article class="rvx" id="rvx" data-ev="{}"><div><section class="rvx-list"></section></div></article><script id="rtt-vb-js">${VB_JS}</script></body></html>`, { runScripts: "dangerously" });
  assert.equal(dom.window.document.querySelector("aside.rtt-vb"), null);   // the card must be the article's own child
});

console.log(n, "viator banner tests passed");
